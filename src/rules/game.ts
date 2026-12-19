import type { GameData, GatherCfg, ItemDef, MobDef, RecipeDef, Area } from './types';
import { cheb, randInt, type Rng } from './random';
import { buildWorld, isFree, inBounds, type World, type Tree, type Rock, type Herb } from './world';
import { regionAt } from './tiled';
import { findPath, type Step } from './path';
import { tryGain } from './skills';
import { blockChance, chopChance, craftChance, damageBonus, gatherChance, hitChance } from './formulas';
import { plural } from './text';

/** Оттенок записи в журнале. */
export type LogTone = '' | 'good' | 'bad' | 'skill' | 'sys';
/** Что за всплывающая надпись над героем или монстром. */
export type FloatKind = 'loot' | 'hit' | 'miss' | 'hurt' | 'block' | 'heal';

export type GameEvent =
  | { type: 'log'; text: string; tone: LogTone }
  | { type: 'float'; x: number; y: number; text: string; kind: FloatKind }
  | { type: 'swing' }
  | { type: 'marker'; x: number; y: number };

interface Walker {
  x: number;
  y: number;
  path: Step[];
  /** 1 — смотрит вправо, -1 — влево. */
  face: number;
}

export interface Player extends Walker {
  hp: number;
  maxHp: number;
  /** Сколько ждать до следующего удара или взмаха топора. */
  cd: number;
  repath: number;
  regen: number;
  moving: boolean;
}

export interface Mob extends Walker {
  id: number;
  def: MobDef;
  area: Area;
  hp: number;
  dead: boolean;
  aggro: boolean;
  cd: number;
  repath: number;
  idle: number;
  respawn: number;
}

export type Target =
  | { kind: 'mob'; mob: Mob }
  | { kind: 'tree'; tree: Tree }
  | { kind: 'rock'; rock: Rock }
  | { kind: 'herb'; herb: Herb }
  | null;

/** Клетка, к которой идёт герой: монстр, дерево, жила или травы. */
export function targetPos(t: Exclude<Target, null>): { x: number; y: number } {
  return t.kind === 'mob' ? t.mob : t.kind === 'tree' ? t.tree : t.kind === 'rock' ? t.rock : t.herb;
}

/** Тексты горного дела и сбора трав. */
const GATHER_TEXT = {
  rock: {
    ok: 'Вы откалываете кусок руды.',
    fail: 'Кирка высекает искры, но руда не поддаётся.',
    empty: 'Жила иссякла. Руда нарастёт со временем.',
    wait: 'Жила пуста. Руда нарастёт со временем.',
  },
  herb: {
    ok: 'Вы срываете траву и кладёте в сумку.',
    fail: 'Стебель сломался, трава испорчена.',
    empty: 'Здесь больше нечего собирать. Травы отрастут.',
    wait: 'Травы здесь уже собраны. Скоро отрастут.',
  },
};

const GOLD_FORMS: [string, string, string] = ['золото', 'золота', 'золота'];

/**
 * Состояние одиночной игры и все её правила. Ничего не знает про отрисовку:
 * клиент шлёт намерения (walkTo, attack, chop, craft, useItem, cancel),
 * вызывает update(dt) и рисует то, что видит в состоянии и событиях.
 */
export class Game {
  readonly world: World;
  readonly player: Player;
  readonly mobs: Mob[] = [];
  readonly skills: Record<string, number> = {};
  readonly inv: Record<string, number> = {};
  gold = 0;
  /** Область карты, где сейчас герой («Первый Причал», «Золотой лес»…). */
  region: string | null = null;
  readonly equip: { weapon: string; shield: string | null };
  target: Target = null;

  private events: GameEvent[] = [];
  private items: Record<string, ItemDef> = {};
  private recipes: Record<string, RecipeDef> = {};

  constructor(
    readonly data: GameData,
    private rng: Rng = Math.random,
  ) {
    for (const it of data.items) this.items[it.id] = it;
    for (const r of data.recipes) this.recipes[r.id] = r;
    for (const s of data.skills) this.skills[s.id] = s.start;
    for (const it of data.items) if (it.type === 'resource' || it.type === 'consumable') this.inv[it.id] = 0;
    for (const [id, n] of Object.entries(data.balance.player.start_items)) this.inv[id] = (this.inv[id] ?? 0) + n;
    this.equip = { weapon: data.balance.player.weapon, shield: null };

    this.world = buildWorld(data.map, data.world, data.balance, rng);
    const [sx, sy] = data.map.start;
    const hp = data.balance.player.hp;
    this.player = { x: sx, y: sy, path: [], face: 1, hp, maxHp: hp, cd: 0, repath: 0, regen: 0, moving: false };

    const mobDefs: Record<string, MobDef> = {};
    for (const m of data.mobs) mobDefs[m.id] = m;
    for (const sp of data.map.spawns) {
      const def = mobDefs[sp.mob];
      if (!def) throw new Error(`Зона «${sp.name}» на карте: нет монстра «${sp.mob}» в data/mobs.json`);
      for (let i = 0; i < sp.count; i++) {
        const m = { id: this.mobs.length, def, area: sp.area, face: 1 } as Mob;
        this.respawnMob(m);
        this.mobs.push(m);
      }
    }
  }

  item(id: string): ItemDef {
    const it = this.items[id];
    if (!it) throw new Error(`Нет предмета «${id}» в data/items.json`);
    return it;
  }

  /** Забрать накопившиеся события (журнал, всплывающие цифры) для отрисовки. */
  drainEvents(): GameEvent[] {
    const e = this.events;
    this.events = [];
    return e;
  }

  log(text: string, tone: LogTone = ''): void {
    this.events.push({ type: 'log', text, tone });
  }

  private float(e: { x: number; y: number }, text: string, kind: FloatKind): void {
    this.events.push({ type: 'float', x: e.x, y: e.y, text, kind });
  }

  private count(id: string, n: number): string {
    if (id === 'gold') return `${n} ${plural(n, GOLD_FORMS)}`;
    const it = this.item(id);
    return `${n} ${it.forms ? plural(n, it.forms) : it.name.toLowerCase()}`;
  }

  // ---------- Намерения игрока ----------

  /** Идти на клетку. Возвращает true, если путь найден. */
  walkTo(tx: number, ty: number): boolean {
    if (!inBounds(this.world, tx, ty)) return false;
    const obj = this.world.cells[ty][tx].obj;
    if (obj?.kind === 'house') {
      this.log(`${obj.name}. Внутрь пока нельзя.`, 'sys');
      return false;
    }
    if (!isFree(this.world, tx, ty)) return false;
    this.target = null;
    const p = this.player;
    const path = findPath(this.world, Math.round(p.x), Math.round(p.y), (x, y) => x === tx && y === ty, tx, ty);
    if (!path) return false;
    p.path = path;
    this.events.push({ type: 'marker', x: tx, y: ty });
    return true;
  }

  attack(mobId: number): void {
    const m = this.mobs[mobId];
    if (!m || m.dead) return;
    this.target = { kind: 'mob', mob: m };
    this.player.path = [];
    this.player.repath = 0;
    this.log(`Вы атакуете: ${m.def.name}.`, 'sys');
  }

  chop(treeId: number): void {
    const t = this.world.trees[treeId];
    if (!t) return;
    if (t.logs <= 0) {
      this.log('Пень. Дерево скоро отрастёт.', 'sys');
      return;
    }
    this.target = { kind: 'tree', tree: t };
    this.player.path = [];
  }

  /** Копать руду в жиле. Нужна кирка. */
  mine(rockId: number): void {
    const k = this.world.rocks[rockId];
    if (!k) return;
    if (!k.ore) {
      this.log('Простой валун, руды в нём нет.', 'sys');
      return;
    }
    const tool = this.data.balance.mining.tool;
    if (tool && !this.hasTool(tool)) {
      this.log(`Нужен инструмент: ${this.item(tool).name.toLowerCase()}.`, 'sys');
      return;
    }
    if (k.left <= 0) {
      this.log(GATHER_TEXT.rock.wait, 'sys');
      return;
    }
    this.target = { kind: 'rock', rock: k };
    this.player.path = [];
  }

  /** Собирать травы на клетке. */
  pick(herbId: number): void {
    const h = this.world.herbs[herbId];
    if (!h) return;
    if (h.left <= 0) {
      this.log(GATHER_TEXT.herb.wait, 'sys');
      return;
    }
    this.target = { kind: 'herb', herb: h };
    this.player.path = [];
  }

  /**
   * Есть ли у героя инструмент: в сумке или в руке.
   * Когда появятся слоты снаряжения, проверку руки поправить здесь.
   */
  hasTool(id: string): boolean {
    return (this.inv[id] ?? 0) > 0 || this.equip.weapon === id;
  }

  cancel(): void {
    this.target = null;
    this.player.path = [];
  }

  canCraft(recipeId: string): boolean {
    const r = this.recipes[recipeId];
    return !!r && Object.entries(r.needs).every(([id, n]) => (this.inv[id] ?? 0) >= n);
  }

  craft(recipeId: string): void {
    const r = this.recipes[recipeId];
    if (!r || !this.canCraft(recipeId)) return;
    const skill = this.skills[r.skill] ?? 0;
    if (this.rng() < craftChance(skill, r, this.data.balance.crafting)) {
      for (const [id, n] of Object.entries(r.needs)) this.inv[id] -= n;
      const res = this.item(r.result);
      if (res.type === 'shield' || res.type === 'weapon') {
        const slot = res.type;
        if (this.equip[slot] === res.id) {
          this.gold += res.npc_price;
          this.log(
            `${res.name} у вас уже есть. Вы продаёте новый проезжему торговцу за ${this.count('gold', res.npc_price)}.`,
            'good',
          );
        } else {
          this.equip[slot] = res.id;
          this.log(r.msg_success, 'good');
        }
      } else {
        this.inv[res.id] = (this.inv[res.id] ?? 0) + (r.count ?? 1);
        this.log(r.msg_success, 'good');
      }
    } else {
      const lost: string[] = [];
      for (const [id, n] of Object.entries(r.fail_loss)) {
        this.inv[id] -= n;
        lost.push(this.count(id, n));
      }
      this.log(`${r.msg_fail} Пропало: ${lost.join(', ')}.`, 'bad');
    }
    this.useSkill(r.skill);
  }

  canUse(itemId: string): boolean {
    return (this.inv[itemId] ?? 0) > 0;
  }

  /** Выпить зелье и т. п. */
  useItem(itemId: string): void {
    const it = this.items[itemId];
    if (!it || !this.canUse(itemId) || !it.heal) return;
    const p = this.player;
    if (p.hp >= p.maxHp) {
      this.log('Вы и так здоровы.', 'sys');
      return;
    }
    this.inv[itemId]--;
    p.hp = Math.min(p.maxHp, p.hp + it.heal);
    this.float(p, `+${it.heal}`, 'heal');
    this.log('Вы выпиваете зелье. Раны затягиваются.', 'good');
  }

  // ---------- Ход времени ----------

  update(dt: number): void {
    this.updatePlayer(dt);
    this.updateRegion();
    for (const m of this.mobs) this.updateMob(m, dt);
    for (const t of this.world.trees)
      if (t.logs <= 0) {
        t.regrow -= dt;
        if (t.regrow <= 0) t.logs = t.max;
      }
    for (const n of [...this.world.rocks, ...this.world.herbs])
      if (n.max > 0 && n.left <= 0) {
        n.regrow -= dt;
        if (n.regrow <= 0) n.left = n.max;
      }
  }

  /** Вошли в новую область карты — пишем её название в журнал. */
  private updateRegion(): void {
    const r = regionAt(this.data.map, Math.round(this.player.x), Math.round(this.player.y));
    if (r === this.region) return;
    this.region = r;
    if (r) this.log(`Вы входите: ${r}.`, 'sys');
  }

  private useSkill(id: string): void {
    const def = this.data.skills.find((s) => s.id === id);
    const res = tryGain(this.skills[id] ?? 0, this.data.balance.skill_gain, this.rng);
    if (!res.inc) return;
    this.skills[id] = res.value;
    this.log(`Навык «${def?.name ?? id}» вырос на ${res.inc}. Теперь ${res.value.toFixed(1)}.`, 'skill');
  }

  private step(e: Walker, dt: number, speed: number): boolean {
    if (!e.path.length) return false;
    const [tx, ty] = e.path[0];
    const dx = tx - e.x;
    const dy = ty - e.y;
    const d = Math.hypot(dx, dy);
    const s = speed * dt;
    if (Math.abs(dx - dy) > 0.01) e.face = dx - dy > 0 ? 1 : -1;
    if (d <= s) {
      e.x = tx;
      e.y = ty;
      e.path.shift();
    } else {
      e.x += (dx / d) * s;
      e.y += (dy / d) * s;
    }
    return true;
  }

  private updatePlayer(dt: number): void {
    const p = this.player;
    const B = this.data.balance;
    p.cd -= dt;
    p.repath -= dt;
    if (p.hp < p.maxHp) {
      p.regen += dt;
      if (p.regen > B.player.regen_every_s) {
        p.regen = 0;
        p.hp = Math.min(p.maxHp, p.hp + B.player.regen_amount);
      }
    }
    const tg = this.target;
    if (tg) {
      const gone =
        (tg.kind === 'mob' && tg.mob.dead) ||
        (tg.kind === 'tree' && tg.tree.logs <= 0) ||
        (tg.kind === 'rock' && tg.rock.left <= 0) ||
        (tg.kind === 'herb' && tg.herb.left <= 0);
      if (gone) this.target = null;
      else {
        const o = targetPos(tg);
        const tx = Math.round(o.x);
        const ty = Math.round(o.y);
        const px = Math.round(p.x);
        const py = Math.round(p.y);
        const near = cheb(tx, ty, px, py) <= 1;
        if (near && !p.path.length) {
          p.face = tx - ty - (px - py) >= 0 ? 1 : -1;
          if (p.cd <= 0) {
            if (tg.kind === 'mob') this.hit(tg.mob);
            else if (tg.kind === 'tree') this.chopOnce(tg.tree);
            else if (tg.kind === 'rock') this.gatherOnce('rock', tg.rock);
            else this.gatherOnce('herb', tg.herb);
          }
        } else if (!p.path.length || (tg.kind === 'mob' && p.repath <= 0)) {
          p.repath = 0.5;
          const r = findPath(this.world, px, py, (x, y) => cheb(x, y, tx, ty) <= 1 && !(x === tx && y === ty), tx, ty);
          if (r === null) {
            this.log('Туда не пройти.', 'sys');
            this.target = null;
          } else p.path = r;
        }
      }
    }
    p.moving = this.step(p, dt, B.player.speed);
  }

  private chopOnce(t: Tree): void {
    const L = this.data.balance.lumber;
    const p = this.player;
    p.cd = L.chop_cd;
    this.events.push({ type: 'swing' });
    if (this.rng() < chopChance(this.skills[L.skill] ?? 0, L)) {
      this.give(L.item, 1);
      t.logs--;
      this.log('Вы кладёте бревно в сумку.', 'good');
      this.float(p, `+${this.count(L.item, 1)}`, 'loot');
    } else this.log('Вы рубите дерево, но годного бревна не выходит.');
    this.useSkill(L.skill);
    if (t.logs <= 0) {
      this.log('Здесь больше нет годной древесины.', 'sys');
      t.regrow = L.tree_regrow_s;
      this.target = null;
    }
  }

  /** Один удар киркой по жиле или одна попытка сорвать траву. */
  private gatherOnce(kind: 'rock' | 'herb', n: Rock | Herb): void {
    const B = this.data.balance;
    const cfg: GatherCfg = kind === 'rock' ? B.mining : B.herbalism;
    const T = GATHER_TEXT[kind];
    const p = this.player;
    if (cfg.tool && !this.hasTool(cfg.tool)) {
      this.log(`Нужен инструмент: ${this.item(cfg.tool).name.toLowerCase()}.`, 'sys');
      this.target = null;
      return;
    }
    p.cd = kind === 'rock' ? B.mining.dig_cd : B.herbalism.pick_cd;
    if (kind === 'rock') this.events.push({ type: 'swing' });
    if (this.rng() < gatherChance(this.skills[cfg.skill] ?? 0, cfg)) {
      this.give(cfg.item, 1);
      n.left--;
      this.log(T.ok, 'good');
      this.float(p, `+${this.count(cfg.item, 1)}`, 'loot');
    } else this.log(T.fail);
    this.useSkill(cfg.skill);
    if (n.left <= 0) {
      this.log(T.empty, 'sys');
      n.regrow = kind === 'rock' ? B.mining.vein_regrow_s : B.herbalism.bush_regrow_s;
      this.target = null;
    }
  }

  /** Положить добычу в сумку. */
  private give(id: string, n: number): void {
    this.inv[id] = (this.inv[id] ?? 0) + n;
  }

  private hit(m: Mob): void {
    const C = this.data.balance.combat;
    const p = this.player;
    p.cd = C.attack_cd;
    this.events.push({ type: 'swing' });
    m.aggro = true;
    const sword = this.skills[C.skill] ?? 0;
    if (this.rng() < hitChance(sword, C)) {
      const w = this.item(this.equip.weapon).dmg ?? [1, 1];
      const d = randInt(this.rng, w[0], w[1]) + damageBonus(sword, C);
      m.hp -= d;
      this.float(m, `-${d}`, 'hit');
      if (m.hp <= 0) this.kill(m);
    } else this.float(m, 'мимо', 'miss');
    this.useSkill(C.skill);
  }

  private kill(m: Mob): void {
    m.dead = true;
    m.respawn = m.def.respawn_s;
    this.target = null;
    const got: string[] = [];
    for (const [id, v] of Object.entries(m.def.loot)) {
      const n = Array.isArray(v) ? randInt(this.rng, v[0], v[1]) : v;
      if (id === 'gold') this.gold += n;
      else this.inv[id] = (this.inv[id] ?? 0) + n;
      got.push(this.count(id, n));
    }
    this.log(`Вы победили: ${m.def.name}. Добыча: ${got.join(', ')}.`, 'good');
  }

  private bite(m: Mob): void {
    const C = this.data.balance.combat;
    const p = this.player;
    m.cd = m.def.attack_cd;
    if (this.rng() < C.mob_hit_chance) {
      const sh = this.equip.shield ? this.item(this.equip.shield) : null;
      if (sh) {
        const D = this.data.balance.defense;
        const blocked = this.rng() < blockChance(sh.block ?? 0, this.skills[D.skill] ?? 0, D);
        // Навык защиты растёт от каждой попытки закрыться щитом.
        this.useSkill(D.skill);
        if (blocked) {
          this.log('Вы блокируете удар щитом.', 'sys');
          this.float(p, 'блок', 'block');
          return;
        }
      }
      const d = Math.max(C.min_dmg, randInt(this.rng, m.def.dmg[0], m.def.dmg[1]) - (sh?.armor ?? 0));
      p.hp -= d;
      this.float(p, `-${d}`, 'hurt');
      p.regen = 0;
      if (p.hp <= 0) this.die();
    } else this.float(p, 'мимо', 'miss');
  }

  private die(): void {
    const P = this.data.balance.player;
    const p = this.player;
    const lost = Object.entries(P.death_keep_share).map(([id, share]) => {
      const it = this.item(id);
      return `${share === 0.5 ? 'Половина' : 'Часть'} ${it.forms ? it.forms[2] : it.name.toLowerCase()} потеряна.`;
    });
    this.log(`Вы погибли... и очнулись у своего дома. ${lost.join(' ')}`, 'bad');
    p.hp = p.maxHp;
    [p.x, p.y] = this.data.map.start;
    p.path = [];
    this.target = null;
    for (const [id, share] of Object.entries(P.death_keep_share)) this.inv[id] = Math.floor((this.inv[id] ?? 0) * share);
    for (const m of this.mobs) {
      m.aggro = false;
      m.path = [];
    }
  }

  private respawnMob(m: Mob): void {
    const a = m.area;
    const p = this.player;
    const minD = this.data.balance.mob_ai.spawn_min_distance;
    const ok = (cx: number, cy: number) => isFree(this.world, cx, cy) && cheb(cx, cy, Math.round(p.x), Math.round(p.y)) > minD;
    let x = a.x[0];
    let y = a.y[0];
    let found = false;
    for (let i = 0; i < 300 && !found; i++) {
      const cx = randInt(this.rng, a.x[0], a.x[1]);
      const cy = randInt(this.rng, a.y[0], a.y[1]);
      if (ok(cx, cy)) [x, y, found] = [cx, cy, true];
    }
    // Не повезло со случайными клетками (зона почти вся в лесу) — берём первую свободную.
    for (let cy = a.y[0]; cy <= a.y[1] && !found; cy++)
      for (let cx = a.x[0]; cx <= a.x[1] && !found; cx++) if (ok(cx, cy)) [x, y, found] = [cx, cy, true];
    Object.assign(m, { x, y, hp: m.def.hp, dead: false, aggro: false, path: [], cd: 0, repath: 0, respawn: 0, idle: this.rng() * 3 });
  }

  private updateMob(m: Mob, dt: number): void {
    const AI = this.data.balance.mob_ai;
    if (m.dead) {
      m.respawn -= dt;
      if (m.respawn <= 0) this.respawnMob(m);
      return;
    }
    m.cd -= dt;
    m.repath -= dt;
    m.idle -= dt;
    const p = this.player;
    const px = Math.round(p.x);
    const py = Math.round(p.y);
    const mx = Math.round(m.x);
    const my = Math.round(m.y);
    const d = cheb(px, py, mx, my);
    if (!m.aggro && m.def.aggro_radius && d <= m.def.aggro_radius) {
      m.aggro = true;
      this.log(`${m.def.name} замечает вас!`, 'bad');
    }
    if (m.aggro && d > AI.forget_distance) {
      m.aggro = false;
      m.path = [];
    }
    if (m.aggro) {
      if (d <= 1 && !m.path.length) {
        if (m.cd <= 0) this.bite(m);
      } else if (m.repath <= 0) {
        m.repath = AI.repath_s;
        m.path = findPath(this.world, mx, my, (x, y) => cheb(x, y, px, py) <= 1, px, py) ?? [];
      }
    } else if (m.idle <= 0 && !m.path.length) {
      m.idle = AI.idle_s[0] + this.rng() * (AI.idle_s[1] - AI.idle_s[0]);
      const s = AI.wander_step;
      const nx = mx + randInt(this.rng, -s, s);
      const ny = my + randInt(this.rng, -s, s);
      const a = m.area;
      if (isFree(this.world, nx, ny) && nx >= a.x[0] && nx <= a.x[1] && ny >= a.y[0] && ny <= a.y[1])
        m.path = findPath(this.world, mx, my, (x, y) => x === nx && y === ny, nx, ny) ?? [];
    }
    this.step(m, dt, m.aggro ? AI.chase_speed : AI.walk_speed);
  }

  /**
   * Предметы, которые в нынешнем мире можно раздобыть: стартовые, добыча с монстров,
   * брёвна с деревьев, руда из жил, травы и всё, что из этого крафтится.
   */
  obtainableItems(): Set<string> {
    const B = this.data.balance;
    const got = new Set<string>([B.lumber.item, ...Object.keys(B.player.start_items)]);
    if (this.world.rocks.some((k) => k.ore)) got.add(B.mining.item);
    if (this.world.herbs.length) got.add(B.herbalism.item);
    for (const m of this.data.mobs) for (const id of Object.keys(m.loot)) if (id !== 'gold') got.add(id);
    for (let changed = true; changed; ) {
      changed = false;
      for (const r of this.data.recipes)
        if (!got.has(r.result) && Object.keys(r.needs).every((id) => got.has(id))) {
          got.add(r.result);
          changed = true;
        }
    }
    return got;
  }

  /** Рецепты, для которых в нынешнем мире можно собрать материалы (их показываем в панели ремесла). */
  availableRecipes(): RecipeDef[] {
    const got = this.obtainableItems();
    return this.data.recipes.filter((r) => Object.keys(r.needs).every((id) => got.has(id)));
  }

  /** Навыки, которые сейчас где-то используются (их показываем в панели). */
  usedSkills(): string[] {
    const B = this.data.balance;
    const used = new Set([B.combat.skill, B.defense.skill, B.lumber.skill, ...this.availableRecipes().map((r) => r.skill)]);
    if (this.world.rocks.some((k) => k.ore)) used.add(B.mining.skill);
    if (this.world.herbs.length) used.add(B.herbalism.skill);
    return this.data.skills.filter((s) => used.has(s.id)).map((s) => s.id);
  }

  /** Тестовый помощник: поставить героя на клетку. */
  teleport(x: number, y: number): void {
    this.player.x = x;
    this.player.y = y;
    this.player.path = [];
  }
}
