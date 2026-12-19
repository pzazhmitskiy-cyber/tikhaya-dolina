import { SLOT_NAMES, type Game, type GameEvent } from '../rules/game';
import { SLOTS } from '../rules/equipment';
import type { ItemDef } from '../rules/types';
import { plural } from '../rules/text';

const $ = (id: string) => document.getElementById(id)!;
const MAX_LOG = 7;

/** Вес без лишних нулей: 12, 12.5, 0.2. */
const kg = (w: number) => String(Math.round(w * 10) / 10);

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

function mini(text: string, title: string, onClick: () => void): HTMLButtonElement {
  const b = el('button', 'mini', text);
  b.type = 'button';
  b.title = title;
  b.addEventListener('click', onClick);
  return b;
}

/** HTML-интерфейс вокруг поля: здоровье, журнал, быстрые слоты, персонаж и снаряжение, сумка, ремесло, навыки. */
export class Hud {
  private lines: { text: string; tone: string }[] = [];
  private sig = '';
  private buttons: { el: HTMLButtonElement; enabled: () => boolean }[] = [];

  constructor(
    private game: Game,
    restart: () => void,
  ) {
    this.setupRestart(restart);
    const craft = $('craft');
    let lastSkill = '';
    for (const r of game.availableRecipes()) {
      // Подзаголовок над рецептами каждого навыка: «Плотничество», «Кузнечное дело», «Алхимия».
      if (r.skill !== lastSkill) {
        lastSkill = r.skill;
        const h = document.createElement('h3');
        h.textContent = game.data.skills.find((s) => s.id === r.skill)?.name ?? r.skill;
        craft.appendChild(h);
      }
      const res = game.item(r.result);
      const needs = Object.entries(r.needs)
        .map(([id, n]) => {
          const it = game.item(id);
          return `${n} ${it.forms ? plural(n, it.forms) : it.name.toLowerCase()}`;
        })
        .join(', ');
      this.addButton(craft, res.name, needs, () => game.craft(r.id), () => game.canCraft(r.id));
    }

    addEventListener('keydown', (e) => {
      // По коду клавиши, чтобы цифры работали в любой раскладке.
      const d = /^(?:Digit|Numpad)([1-9])$/.exec(e.code);
      if (d) game.useQuick(Number(d[1]) - 1);
      if (e.key === 'Escape') game.cancel();
    });
  }

  /** «Начать заново»: первый клик спрашивает, второй стирает прогресс. */
  private setupRestart(restart: () => void) {
    const b = $('restart') as HTMLButtonElement;
    const [title, hint] = [b.querySelector('span')!, b.querySelector('small')!];
    let armed = false;
    let timer = 0;
    const reset = () => {
      armed = false;
      b.classList.remove('danger');
      title.textContent = 'Начать заново';
      hint.textContent = 'сотрёт прогресс';
    };
    b.addEventListener('click', () => {
      if (armed) return restart();
      armed = true;
      b.classList.add('danger');
      title.textContent = 'Точно? Нажмите ещё раз';
      hint.textContent = 'навыки и сумка пропадут';
      clearTimeout(timer);
      timer = window.setTimeout(reset, 4000);
    });
  }

  private addButton(parent: HTMLElement, title: string, hint: string, onClick: () => void, enabled: () => boolean) {
    const b = document.createElement('button');
    b.className = 'btn';
    const s = document.createElement('span');
    s.textContent = title;
    const sm = document.createElement('small');
    sm.textContent = hint;
    b.append(s, sm);
    b.addEventListener('click', onClick);
    parent.appendChild(b);
    this.buttons.push({ el: b, enabled });
  }

  /** Новые записи журнала. */
  onEvents(events: GameEvent[]): void {
    let changed = false;
    for (const e of events)
      if (e.type === 'log') {
        this.lines.push({ text: e.text, tone: e.tone });
        changed = true;
      }
    if (!changed) return;
    while (this.lines.length > MAX_LOG) this.lines.shift();
    const el = $('log');
    el.replaceChildren(
      ...this.lines.map((l) => {
        const li = document.createElement('li');
        li.textContent = l.text;
        if (l.tone) li.className = l.tone;
        return li;
      }),
    );
  }

  /** Вызывается каждый кадр; панель перерисовывается, только если что-то поменялось. */
  update(): void {
    const g = this.game;
    const p = g.player;
    $('hpt').textContent = `${Math.max(0, p.hp)} / ${p.maxHp}`;
    ($('hpb') as HTMLElement).style.width = `${Math.max(0, (p.hp / p.maxHp) * 100)}%`;

    const load = g.load();
    const sig = JSON.stringify([g.inv, g.gold, g.equip, g.skills, g.quick, load]);
    if (sig === this.sig) return;
    this.sig = sig;

    const row = (a: string, b: string | number) => {
      const d = el('div', 'row');
      d.append(el('span', '', a), el('b', '', String(b)));
      return d;
    };
    this.renderChar(load);
    this.renderBag();
    this.renderQuick();

    $('skills').replaceChildren(
      ...g.usedSkills().map((id) => {
        const def = g.data.skills.find((s) => s.id === id)!;
        const v = g.skills[id];
        const wrap = document.createElement('div');
        wrap.className = 'sk';
        const bar = document.createElement('div');
        bar.className = 'bar';
        const fill = document.createElement('i');
        fill.style.width = `${v}%`;
        bar.appendChild(fill);
        wrap.append(row(def.name, v.toFixed(1)), bar);
        return wrap;
      }),
    );

    for (const b of this.buttons) b.el.disabled = !b.enabled();
  }

  /** Персонаж: золото, вес сумки, итог снаряжения и слоты. */
  private renderChar(load: 'ok' | 'slow' | 'stuck'): void {
    const g = this.game;
    const row = (a: string, b: string | number) => {
      const d = el('div', 'row');
      d.append(el('span', '', a), el('b', '', String(b)));
      return d;
    };
    const w = g.weight();
    const lim = g.weightLimit();
    const wrap = el('div', `weight ${load}`);
    const bar = el('div', 'bar');
    const fill = el('i');
    fill.style.width = `${Math.min(100, (w / lim) * 100)}%`;
    bar.appendChild(fill);
    wrap.append(row('Вес сумки', `${kg(w)} / ${kg(lim)}`), bar);
    if (load !== 'ok')
      wrap.append(el('p', 'note', load === 'slow' ? 'Перегруз: вы идёте медленнее.' : 'Слишком тяжело: не сдвинуться. Выбросьте что-нибудь.'));

    const gear = g.gear();
    const stats = el('p', 'note', `Урон ${gear.dmg[0]}–${gear.dmg[1]} · броня ${gear.armor} · блок ${Math.round(gear.block * 100)}%`);

    const slots = SLOTS.map((slot) => {
      const id = g.equip[slot];
      const d = el('div', 'slot');
      const name = el('div', 'slot-name');
      name.append(el('small', '', SLOT_NAMES[slot]), el('span', id ? '' : 'empty', id ? g.item(id).name : 'пусто'));
      d.append(name);
      if (id) d.append(mini('Снять', 'Убрать в сумку', () => g.unequip(slot)));
      return d;
    });
    const names = g.data.balance.stats.names;
    $('char').replaceChildren(row('Золото', g.gold), row(names.str, g.stats.str), wrap, stats, ...slots);
  }

  /** Сумка: всё, что несёт герой, кроме надетого. */
  private renderBag(): void {
    const g = this.game;
    const got = g.obtainableItems();
    const shown = (it: ItemDef) =>
      (g.inv[it.id] ?? 0) > 0 || ((it.type === 'resource' || it.type === 'consumable') && got.has(it.id));
    const rows = g.data.items.filter(shown).map((it) => {
      const n = g.inv[it.id] ?? 0;
      const d = el('div', `bag-row${n ? '' : ' none'}`);
      // «Зелья лечения» во множественном числе, как в прототипе.
      const label = it.type === 'consumable' && it.forms ? it.forms[1][0].toUpperCase() + it.forms[1].slice(1) : it.name;
      const name = el('div', 'bag-name');
      name.append(el('span', '', label), el('small', '', n ? `вес ${kg(it.weight * n)}` : ''));
      const acts = el('div', 'acts');
      if (n && it.slot) acts.append(mini('Надеть', SLOT_NAMES[it.slot], () => g.equipItem(it.id)));
      if (it.type === 'consumable') {
        const at = g.quick.slice(0, g.quickCount()).indexOf(it.id);
        if (at >= 0) acts.append(el('small', 'in-slot', `слот ${at + 1}`));
        else acts.append(mini('В слот', 'Поставить в быстрый слот', () => g.assignQuick(it.id)));
      }
      if (n) acts.append(mini('Бросить', 'Выбросить всю стопку на землю', () => g.dropItem(it.id)));
      d.append(name, el('b', '', String(n)), acts);
      return d;
    });
    $('bag').replaceChildren(...rows);
  }

  /** Быстрые слоты над полем: сколько открыто поясом, столько и видно. */
  private renderQuick(): void {
    const g = this.game;
    const slots = g.quick.slice(0, g.quickCount()).map((id, i) => {
      const n = id ? (g.inv[id] ?? 0) : 0;
      const d = el('div', `qs${id && n ? '' : ' off'}`);
      const b = el('button', 'qs-use');
      b.type = 'button';
      b.title = id ? `${g.item(id).name}: клавиша ${i + 1}` : 'Пустой слот: поставьте сюда расходник из сумки';
      b.append(el('b', 'qs-key', String(i + 1)), el('span', 'qs-name', id ? g.item(id).name : 'пусто'));
      if (id) b.append(el('span', 'qs-n', String(n)));
      b.addEventListener('click', () => g.useQuick(i));
      d.append(b);
      if (id) d.append(mini('×', 'Освободить слот', () => g.clearQuick(i)));
      return d;
    });
    $('quick').replaceChildren(...slots);
  }
}
