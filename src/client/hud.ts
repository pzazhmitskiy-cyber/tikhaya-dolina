import type { Game, GameEvent } from '../rules/game';
import { plural } from '../rules/text';

const $ = (id: string) => document.getElementById(id)!;
const POTION = 'potion_heal';
const POTION_BIG = 'potion_heal_greater';
const MAX_LOG = 7;

/** HTML-интерфейс вокруг поля: здоровье, журнал, панель персонажа, ремесло, навыки. */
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
    const h = document.createElement('h3');
    h.textContent = 'Зелья';
    craft.appendChild(h);
    this.addButton(craft, 'Выпить зелье', 'клавиша Q', () => game.useItem(POTION), () => game.canUse(POTION));
    this.addButton(craft, 'Выпить большое зелье', 'клавиша W', () => game.useItem(POTION_BIG), () => game.canUse(POTION_BIG));

    addEventListener('keydown', (e) => {
      if (['q', 'Q', 'й', 'Й'].includes(e.key)) game.useItem(POTION);
      if (['w', 'W', 'ц', 'Ц'].includes(e.key)) game.useItem(POTION_BIG);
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

    const sig = JSON.stringify([g.inv, g.gold, g.equip, g.skills]);
    if (sig === this.sig) return;
    this.sig = sig;

    const row = (a: string, b: string | number) => {
      const d = document.createElement('div');
      d.className = 'row';
      const s = document.createElement('span');
      s.textContent = a;
      const v = document.createElement('b');
      v.textContent = String(b);
      d.append(s, v);
      return d;
    };
    const lower = (id: string | null) => (id ? g.item(id).name.toLowerCase() : 'нет');
    $('char').replaceChildren(row('Золото', g.gold), row('Оружие', lower(g.equip.weapon)), row('Щит', lower(g.equip.shield)));

    const got = g.obtainableItems();
    const bag = g.data.items.filter(
      (it) => ((it.type === 'resource' || it.type === 'consumable') && got.has(it.id)) || (g.inv[it.id] ?? 0) > 0,
    );
    $('bag').replaceChildren(
      ...bag.map((it) => {
        // «Зелья лечения» во множественном числе, как в прототипе.
        const label = it.type === 'consumable' && it.forms ? it.forms[1][0].toUpperCase() + it.forms[1].slice(1) : it.name;
        return row(label, g.inv[it.id] ?? 0);
      }),
    );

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
}
