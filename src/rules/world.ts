import type { WorldDef, Balance } from './types';
import { randInt, seeded, type Rng } from './random';

import type { MapDef, Ground } from './tiled';
export type { Ground } from './tiled';

export interface Tree {
  kind: 'tree';
  id: number;
  x: number;
  y: number;
  logs: number;
  max: number;
  /** Сколько секунд осталось до того, как пень снова станет деревом. */
  regrow: number;
  /** Вид листвы 0..3 (красный, фиолетовый, бирюзовый, охра) — только для отрисовки. */
  look: number;
  /** Размер кроны — только для отрисовки. */
  scale: number;
}

/** Добываемое место, которое иссякает и со временем восстанавливается: рудная жила, куст трав. */
export interface Node {
  id: number;
  x: number;
  y: number;
  /** Сколько ещё можно добыть. */
  left: number;
  max: number;
  /** Сколько секунд осталось до восстановления. */
  regrow: number;
}

export interface Rock extends Node {
  kind: 'rock';
  /** Рудная жила. У простого валуна left и max равны 0. */
  ore: boolean;
}

/** Травы на клетке. Не мешают пройти. */
export interface Herb extends Node {
  kind: 'herb';
}

export interface House {
  kind: 'house';
  name: string;
}

export interface Cell {
  ground: Ground;
  /** Что стоит на клетке и мешает пройти. */
  obj: Tree | Rock | House | null;
  /** Оттенок травы/тропы 0..1 — только для отрисовки. */
  shade: number;
  /** Цветы на траве (номер цвета) — только для отрисовки. */
  flower: number | null;
  /** Травы на клетке. Не мешают пройти. */
  herb: Herb | null;
}

export interface World {
  size: number;
  cells: Cell[][];
  trees: Tree[];
  rocks: Rock[];
  herbs: Herb[];
}

/**
 * Собирает долину из карты Tiled. Раскладку целиком задаёт карта;
 * seed влияет только на мелочи внешнего вида (оттенок травы, цвет цветов, размер крон),
 * поэтому у всех игроков картинка одинаковая.
 */
export function buildWorld(map: MapDef, def: WorldDef, balance: Balance, rng: Rng): World {
  const R = seeded(def.seed);
  const N = map.size;
  const cells: Cell[][] = [];
  for (let y = 0; y < N; y++) {
    cells[y] = [];
    for (let x = 0; x < N; x++) cells[y][x] = { ground: map.ground[y][x], obj: null, shade: R(), flower: null, herb: null };
  }
  for (const h of map.houses) {
    const obj: House = { kind: 'house', name: h.name };
    for (let y = h.area.y[0]; y <= h.area.y[1]; y++) for (let x = h.area.x[0]; x <= h.area.x[1]; x++) cells[y][x].obj = obj;
  }
  const trees: Tree[] = [];
  const rocks: Rock[] = [];
  const herbs: Herb[] = [];
  for (const t of map.things) {
    const c = cells[t.y][t.x];
    if (c.obj) continue; // дом важнее
    if (t.kind === 'tree') {
      const max = randInt(rng, balance.lumber.tree_logs[0], balance.lumber.tree_logs[1]);
      const tree: Tree = { kind: 'tree', id: trees.length, x: t.x, y: t.y, logs: max, max, regrow: 0, look: t.look % 4, scale: 0.85 + R() * 0.3 };
      c.obj = tree;
      trees.push(tree);
    } else if (t.kind === 'rock' || t.kind === 'ore') {
      const ore = t.kind === 'ore';
      const max = ore ? randInt(rng, balance.mining.vein_ore[0], balance.mining.vein_ore[1]) : 0;
      const k: Rock = { kind: 'rock', id: rocks.length, x: t.x, y: t.y, ore, left: max, max, regrow: 0 };
      c.obj = k;
      rocks.push(k);
    } else if (t.kind === 'herb') {
      const max = randInt(rng, balance.herbalism.bush_herbs[0], balance.herbalism.bush_herbs[1]);
      const h: Herb = { kind: 'herb', id: herbs.length, x: t.x, y: t.y, left: max, max, regrow: 0 };
      c.herb = h;
      herbs.push(h);
    }
    else c.flower = Math.floor(R() * 4);
  }
  return { size: N, cells, trees, rocks, herbs };
}

export function inBounds(w: World, x: number, y: number): boolean {
  return x >= 0 && y >= 0 && x < w.size && y < w.size;
}

/** Можно ли встать на клетку: не вода и ничего не стоит. */
export function isFree(w: World, x: number, y: number): boolean {
  return inBounds(w, x, y) && w.cells[y][x].ground !== 'water' && !w.cells[y][x].obj;
}
