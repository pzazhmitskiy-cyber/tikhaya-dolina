import type { Balance, ItemDef, Range, Slot } from './types';

/**
 * Снаряжение и сумка: чистые расчёты без состояния игры.
 * См. «Снаряжение» в docs/gdd.md. Все числа приходят из data/*.json.
 */

/** Слоты в порядке показа в панели персонажа. */
export const SLOTS: readonly Slot[] = ['right_hand', 'left_hand', 'head', 'body', 'feet', 'belt'];

export type Equip = Record<Slot, string | null>;

export function emptyEquip(): Equip {
  return { right_hand: null, left_hand: null, head: null, body: null, feet: null, belt: null };
}

type ItemOf = (id: string) => ItemDef;

/** Сколько быстрых слотов открыто: база плюс пояс, но не больше максимума. */
export function quickSlotCount(equip: Equip, item: ItemOf, q: Balance['quick_slots']): number {
  const belt = equip.belt ? (item(equip.belt).quick_slots ?? 0) : 0;
  return Math.min(q.max, q.base + belt);
}

export interface GearStats {
  /** Урон того, что в правой руке (или кулаков). */
  dmg: Range;
  /** Шанс блока щитом (0..1). */
  block: number;
  /** Сколько урона снимает броня за каждый пропущенный удар: сумма по всем надетым вещам. */
  armor: number;
}

export function gearStats(equip: Equip, item: ItemOf, unarmed: Range): GearStats {
  let armor = 0;
  for (const s of SLOTS) if (equip[s]) armor += item(equip[s]!).armor ?? 0;
  const right = equip.right_hand ? item(equip.right_hand) : null;
  const left = equip.left_hand ? item(equip.left_hand) : null;
  return { dmg: right?.dmg ?? unarmed, block: left?.block ?? 0, armor };
}

/** Общий вес: всё в сумке плюс всё надетое. */
export function carriedWeight(inv: Record<string, number>, equip: Equip, item: ItemOf): number {
  let w = 0;
  for (const [id, n] of Object.entries(inv)) if (n > 0) w += item(id).weight * n;
  for (const s of SLOTS) if (equip[s]) w += item(equip[s]!).weight;
  // Веса дробные (0.2, 0.5): округляем, чтобы не копились хвосты вроде 12.000000001.
  return Math.round(w * 100) / 100;
}

/** Предел веса без штрафа. */
export function weightLimit(str: number, bag: Balance['bag']): number {
  return bag.base_weight + bag.weight_per_str * str;
}

/** Больше этого нести нельзя: сверх него добыча падает на землю, а герой стоит. */
export function hardLimit(limit: number, bag: Balance['bag']): number {
  return limit * (1 + bag.slow_overload_share);
}

/** ok — без штрафа, slow — медленнее, stuck — не сдвинуться. */
export type Load = 'ok' | 'slow' | 'stuck';

const EPS = 1e-6;

export function loadState(weight: number, limit: number, bag: Balance['bag']): Load {
  if (weight <= limit + EPS) return 'ok';
  if (weight <= hardLimit(limit, bag) + EPS) return 'slow';
  return 'stuck';
}

/** Во сколько раз меняется скорость ходьбы. */
export function speedFactor(load: Load, bag: Balance['bag']): number {
  return load === 'ok' ? 1 : load === 'slow' ? bag.slow_speed_mult : 0;
}

/** Сколько штук весом w ещё влезет, чтобы не превысить жёсткий предел. */
export function fitCount(weight: number, limit: number, bag: Balance['bag'], w: number, n: number): number {
  if (w <= 0) return n;
  const room = hardLimit(limit, bag) - weight;
  return Math.max(0, Math.min(n, Math.floor(room / w + EPS)));
}
