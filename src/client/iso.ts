/** Половина ширины и высоты ромба-клетки в пикселях. */
export const TW = 32;
export const TH = 16;

/** Клетка мира → точка на экране (центр ромба). */
export function iso(x: number, y: number): [number, number] {
  return [(x - y) * TW, (x + y) * TH];
}

/** Точка на экране → ближайшая клетка мира. */
export function tileAt(wx: number, wy: number): [number, number] {
  return [Math.round((wx / TW + wy / TH) / 2), Math.round((wy / TH - wx / TW) / 2)];
}

/** Цвета из палитры docs/art.md и прототипа. */
export const OUT = '#22150e';
export const GRASS = ['#6fa646', '#77ad4b', '#699f42', '#7db552'];
export const MEADOW = ['#b9a84a', '#c2b052', '#ae9d43'];
export const STONE = ['#8f8a80', '#97928a', '#878278'];
export const FLOWERS = ['#ffd84d', '#ff7a7a', '#c99bff', '#ffffff'];
export const LEAVES = ['leaves_red', 'leaves_purple', 'leaves_teal', 'leaves_orange'];
export const LEAF_FALLBACK = ['#b3263a', '#6b2a86', '#1f7f7a', '#d98a2b'];
