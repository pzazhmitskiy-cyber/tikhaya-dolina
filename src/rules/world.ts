import type { WorldDef, Balance } from './types';
import { cheb, randInt, seeded, type Rng } from './random';

/** Тип клетки: трава, вода, тропа, мост. */
export type Ground = 'grass' | 'water' | 'path' | 'bridge';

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

export interface Rock {
  kind: 'rock';
  x: number;
  y: number;
}

export interface Cell {
  ground: Ground;
  /** Что стоит на клетке и мешает пройти. */
  obj: Tree | Rock | 'house' | null;
  /** Оттенок травы/тропы 0..1 — только для отрисовки. */
  shade: number;
  /** Цветы на траве (номер цвета) — только для отрисовки. */
  flower: number | null;
}

export interface World {
  size: number;
  cells: Cell[][];
  trees: Tree[];
  rocks: Rock[];
}

const FLOWER_CHANCE = 0.08;

/**
 * Собирает долину. Раскладка (река, дороги, деревья) зависит только от seed,
 * поэтому у всех игроков одна и та же карта. Пока это временная карта из прототипа;
 * на этапе 1 её заменит карта из Tiled.
 */
export function generateWorld(def: WorldDef, balance: Balance, rng: Rng): World {
  const R = seeded(def.seed);
  const N = def.size;
  const cells: Cell[][] = [];
  for (let y = 0; y < N; y++) {
    cells[y] = [];
    for (let x = 0; x < N; x++) {
      const shade = R();
      const flower = R() < FLOWER_CHANCE ? Math.floor(R() * 4) : null;
      cells[y][x] = { ground: 'grass', obj: null, shade, flower };
    }
  }
  // Река с изгибами.
  for (let y = 0; y < N; y++) {
    const rx = 20 + Math.round(1.6 * Math.sin(y / 3.2));
    cells[y][rx].ground = 'water';
    cells[y][rx + 1].ground = 'water';
  }
  // Тропы и мост.
  for (let y = 8; y <= 12; y++) cells[y][7].ground = 'path';
  for (let x = 5; x < N - 1; x++) {
    const c = cells[12][x];
    c.ground = c.ground === 'water' ? 'bridge' : 'path';
  }
  for (let y = 12; y < N - 1; y++) {
    const c = cells[y][12];
    if (c.ground !== 'water') c.ground = 'path';
  }
  // Дом.
  for (let y = def.house.y[0]; y <= def.house.y[1]; y++)
    for (let x = def.house.x[0]; x <= def.house.x[1]; x++) cells[y][x].obj = 'house';

  const inB = (x: number, y: number) => x >= 0 && y >= 0 && x < N && y < N;
  const trees: Tree[] = [];
  const rocks: Rock[] = [];
  const [spX, spY] = def.player_spawn;
  const T = def.trees;
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const c = cells[y][x];
      if (c.ground !== 'grass' || c.obj) continue;
      let nearPath = false;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const q = inB(x + dx, y + dy) && cells[y + dy][x + dx];
          if (q && (q.ground === 'path' || q.ground === 'bridge' || q.obj === 'house')) nearPath = true;
        }
      if (cheb(x, y, spX, spY) < T.clear_radius || nearPath) continue;
      const edge = x <= 1 || y <= 1 || x >= N - 2 || y >= N - 2;
      const r = R();
      if (edge ? r < T.edge_chance : r < T.inner_chance) {
        const max = randInt(rng, balance.lumber.tree_logs[0], balance.lumber.tree_logs[1]);
        const look = Math.floor(R() * 4);
        const scale = 0.85 + R() * 0.3;
        const t: Tree = { kind: 'tree', id: trees.length, x, y, logs: max, max, regrow: 0, look, scale };
        c.obj = t;
        trees.push(t);
      } else if (!edge && r < T.inner_chance + T.rock_chance) {
        const k: Rock = { kind: 'rock', x, y };
        c.obj = k;
        rocks.push(k);
      }
    }
  return { size: N, cells, trees, rocks };
}

export function inBounds(w: World, x: number, y: number): boolean {
  return x >= 0 && y >= 0 && x < w.size && y < w.size;
}

/** Можно ли встать на клетку: не вода и ничего не стоит. */
export function isFree(w: World, x: number, y: number): boolean {
  return inBounds(w, x, y) && w.cells[y][x].ground !== 'water' && !w.cells[y][x].obj;
}
