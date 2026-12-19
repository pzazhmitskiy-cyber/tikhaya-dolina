import Phaser from 'phaser';
import type { Cell, World } from '../rules/world';
import { FLOWERS, GRASS, MEADOW, OUT, STONE, TREE_LOOKS, iso } from './iso';

type Ctx = CanvasRenderingContext2D;

function circ(c: Ctx, x: number, y: number, r: number, f: string | CanvasPattern) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = f;
  c.fill();
}
function ell(c: Ctx, x: number, y: number, rx: number, ry: number, f: string) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  c.fillStyle = f;
  c.fill();
}

/** Холст-текстура, где (ax, ay) — точка «ног» объекта. */
function canvas(scene: Phaser.Scene, key: string, w: number, h: number, ax: number, ay: number, draw: (c: Ctx) => void) {
  const t = scene.textures.createCanvas(key, w, h)!;
  const c = t.context;
  c.save();
  c.translate(ax, ay);
  draw(c);
  c.restore();
  t.refresh();
  return { key, ox: ax / w, oy: ay / h };
}

export interface Anchored {
  key: string;
  ox: number;
  oy: number;
}

const CHUNK = 32;

/**
 * Земля: трава, луг, тропы, мост, причал, песок, камень, дно реки.
 * Рисуется один раз кусками по 32×32 клетки (одна большая картинка не влезла бы в видеокарту).
 */
export function makeGround(scene: Phaser.Scene, w: World): { key: string; x: number; y: number }[] {
  const out: { key: string; x: number; y: number }[] = [];
  for (let cy = 0; cy < w.size; cy += CHUNK)
    for (let cx = 0; cx < w.size; cx += CHUNK) {
      const x1 = Math.min(w.size, cx + CHUNK) - 1;
      const y1 = Math.min(w.size, cy + CHUNK) - 1;
      const minX = iso(cx, y1)[0] - 34;
      const maxX = iso(x1, cy)[0] + 34;
      const minY = iso(cx, cy)[1] - 18;
      const maxY = iso(x1, y1)[1] + 18;
      const key = `ground_${cx}_${cy}`;
      const t = scene.textures.createCanvas(key, maxX - minX, maxY - minY)!;
      const c = t.context;
      c.translate(-minX, -minY);
      for (let y = cy; y <= y1; y++) for (let x = cx; x <= x1; x++) drawCell(c, x, y, w.cells[y][x]);
      t.refresh();
      out.push({ key, x: minX, y: minY });
    }
  return out;
}

type RGB = [number, number, number];
const rgb = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as RGB;
const css = ([r, g, b]: RGB, k: number) =>
  `rgb(${[r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(',')})`;

/** Детерминированный «шум» 0..1 по координатам (одинаковый при каждой загрузке). */
function hash(x: number, y: number): number {
  let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
/** Плавный шум крупного масштаба: соседние грани получают близкий оттенок, получаются большие пятна. */
function smooth(x: number, y: number, size: number): number {
  const gx = x / size, gy = y / size;
  const ix = Math.floor(gx), iy = Math.floor(gy);
  const fx = gx - ix, fy = gy - iy;
  const a = hash(ix, iy), b = hash(ix + 1, iy), c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
  return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
}

/** Цвет и сила граней для каждого вида земли. */
const GROUND_LOOK: Record<string, { base: string; spread: number }> = {
  grass: { base: GRASS[0], spread: 0.16 },
  meadow: { base: MEADOW[0], spread: 0.14 },
  path: { base: '#c9ab7e', spread: 0.08 },
  sand: { base: '#e0ca92', spread: 0.07 },
  stone: { base: STONE[0], spread: 0.12 },
  water: { base: '#2f8fb3', spread: 0.12 },
  bridge: { base: '#8b5a2b', spread: 0.05 },
  pier: { base: '#a06a36', spread: 0.05 },
};

function tri(c: Ctx, p: [number, number][], fill: string) {
  c.beginPath();
  c.moveTo(p[0][0], p[0][1]);
  c.lineTo(p[1][0], p[1][1]);
  c.lineTo(p[2][0], p[2][1]);
  c.closePath();
  c.fillStyle = fill;
  c.strokeStyle = fill;
  c.lineWidth = 1;
  c.fill();
  c.stroke(); // закрывает щели между гранями
}

/** Клетка-ромб из двух плоских граней в стиле low poly. */
function facets(c: Ctx, x: number, y: number, sx: number, sy: number, look: { base: string; spread: number }) {
  const base = rgb(look.base);
  const N: [number, number] = [sx, sy - 16.5], E: [number, number] = [sx + 32.5, sy];
  const S: [number, number] = [sx, sy + 16.5], W: [number, number] = [sx - 32.5, sy];
  const halves: [number, number, [number, number][]][] =
    hash(x * 7 + 1, y * 13 + 5) > 0.5
      ? [[x - 0.25, y + 0.25, [N, S, W]], [x + 0.25, y - 0.25, [N, E, S]]]
      : [[x - 0.25, y - 0.25, [W, N, E]], [x + 0.25, y + 0.25, [W, S, E]]];
  for (const [cx, cy, pts] of halves) {
    // крупные пятна (шаг 4 клетки), разбитые на 4 ступени + чуть-чуть своей грани
    const big = Math.floor(smooth(cx, cy, 4) * 4) / 3 - 0.5;
    const own = (hash(Math.round(cx * 4), Math.round(cy * 4) + 99) - 0.5) * 0.3;
    tri(c, pts, css(base, 1 + (big + own) * look.spread));
  }
}

function drawCell(c: Ctx, x: number, y: number, g: Cell) {
  const [sx, sy] = iso(x, y);
  facets(c, x, y, sx, sy, GROUND_LOOK[g.ground] ?? GROUND_LOOK.grass);
  if (g.ground === 'bridge' || g.ground === 'pier') {
    // две крупные доски-полосы вместо рисунка древесины
    c.strokeStyle = g.ground === 'bridge' ? '#6b4220' : '#74481f';
    c.lineWidth = 1.5;
    for (const k of [-1, 1]) {
      c.beginPath();
      c.moveTo(sx + k * 8 + 12, sy + k * 4 - 6);
      c.lineTo(sx + k * 8 - 12, sy + k * 4 + 6);
      c.stroke();
    }
  }
  if (g.flower !== null && !g.obj) {
    // маленькие плоские ромбики-цветы, без контура
    const f = FLOWERS[g.flower];
    for (const [dx, dy] of [[-8, 1], [6, -3]]) {
      c.beginPath();
      c.moveTo(sx + dx, sy + dy - 2.5);
      c.lineTo(sx + dx + 3, sy + dy);
      c.lineTo(sx + dx, sy + dy + 2.5);
      c.lineTo(sx + dx - 3, sy + dy);
      c.closePath();
      c.fillStyle = f;
      c.fill();
    }
  }
}

/** Деревья low poly из art/sprites/tree_*.png (загружены в preload). */
export function makeTrees(scene: Phaser.Scene): Anchored[] {
  return TREE_LOOKS.map(({ key, ox }) => {
    scene.textures.get(key).setFilter(Phaser.Textures.FilterMode.LINEAR);
    return { key, ox, oy: 0.97 };
  });
}

export function makeStump(scene: Phaser.Scene): Anchored {
  return canvas(scene, 'stump', 24, 14, 12, 9, (c) => {
    ell(c, 0, -3, 10, 5, '#6b4226');
    ell(c, 0, -5, 8, 4, '#c9a15c');
  });
}

/** Валун; рудная жила — валун с рыжими вкраплениями. */
export function makeRock(scene: Phaser.Scene, ore = false): Anchored {
  return canvas(scene, ore ? 'ore' : 'rock', 36, 24, 18, 20, (c) => {
    c.beginPath();
    c.ellipse(0, -6, 15, 10, 0, 0, Math.PI * 2);
    c.fillStyle = ore ? '#8c857c' : '#9a9a9a';
    c.fill();
    c.strokeStyle = OUT;
    c.lineWidth = 2;
    c.stroke();
    ell(c, -4, -10, 6, 3, '#c2c2c2');
    if (ore)
      for (const [a, b] of [[4, -8], [-6, -4], [8, -3], [-1, -12], [1, -2]]) {
        circ(c, a, b, 2.6, OUT);
        circ(c, a, b, 1.8, '#e07b2c');
      }
  });
}

/** Кустик трав (кровохлёбка): прячется, когда собран. */
export function makeHerb(scene: Phaser.Scene): Anchored {
  return canvas(scene, 'herb', 28, 22, 14, 18, (c) => {
    c.strokeStyle = '#3f7a2a';
    c.lineWidth = 2;
    c.beginPath();
    for (const a of [-6, 0, 6]) {
      c.moveTo(a, 3);
      c.lineTo(a * 1.4, -8);
    }
    c.stroke();
    for (const a of [-8, 0, 8]) {
      circ(c, a, -10, 3.5, OUT);
      circ(c, a, -10, 2.6, '#c99bff');
    }
  });
}

/** Мешок с вещами на земле (выброшенное или не влезшее в сумку). */
export function makeSack(scene: Phaser.Scene): Anchored {
  return canvas(scene, 'sack', 28, 28, 14, 24, (c) => {
    c.beginPath();
    c.moveTo(-10, 0);
    c.quadraticCurveTo(-13, -14, -4, -16);
    c.lineTo(4, -16);
    c.quadraticCurveTo(13, -14, 10, 0);
    c.closePath();
    c.fillStyle = '#b07a3c';
    c.fill();
    c.strokeStyle = OUT;
    c.lineWidth = 2;
    c.stroke();
    // Завязка и горловина.
    ell(c, 0, -17, 5, 2.5, '#8a5a2a');
    c.fillStyle = '#5b2a4e';
    c.fillRect(-5, -15, 10, 2);
    ell(c, -4, -9, 3, 2, '#d4a05e');
  });
}

/** Слизень. Злые (нападают сами) — с бровями. */
export function makeSlime(scene: Phaser.Scene, key: string, color: string, angry: boolean): Anchored {
  return canvas(scene, key, 36, 32, 18, 29, (c) => {
    c.beginPath();
    c.moveTo(-15, 0);
    c.quadraticCurveTo(-16, -26, 0, -26);
    c.quadraticCurveTo(16, -26, 15, 0);
    c.closePath();
    c.fillStyle = color;
    c.fill();
    c.strokeStyle = OUT;
    c.lineWidth = 2;
    c.stroke();
    ell(c, -6, -18, 5, 3, 'rgba(255,255,255,.45)');
    circ(c, -5, -11, 3.2, '#ffffff');
    circ(c, 5, -11, 3.2, '#ffffff');
    circ(c, -4.5, -10.5, 1.6, '#111');
    circ(c, 5.5, -10.5, 1.6, '#111');
    if (angry) {
      c.strokeStyle = OUT;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-9, -17);
      c.lineTo(-2, -14);
      c.moveTo(9, -17);
      c.lineTo(2, -14);
      c.stroke();
    }
  });
}
