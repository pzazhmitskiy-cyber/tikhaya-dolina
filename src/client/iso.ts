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
/** Во сколько раз картинки спрайтов крупнее, чем они видны в игре (запас под зум и экраны с высоким DPI). */
export const SPRITE_RES = { hero: 3, tree: 2, house: 2 };
/** Виды деревьев (look 0..3 на карте). ox — где по ширине картинки стоит ствол. */
export const TREE_LOOKS = [
  { key: 'tree_red', ox: 0.429 },
  { key: 'tree_purple', ox: 0.449 },
  { key: 'tree_teal', ox: 0.448 },
  { key: 'tree_ochre', ox: 0.483 },
];
