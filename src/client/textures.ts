import Phaser from 'phaser';
import type { Cell, World } from '../rules/world';
import { FLOWERS, GRASS, LEAF_FALLBACK, LEAVES, MEADOW, OUT, STONE, iso } from './iso';

type Ctx = CanvasRenderingContext2D;

function dia(c: Ctx, sx: number, sy: number) {
  c.beginPath();
  c.moveTo(sx, sy - 16.5);
  c.lineTo(sx + 32.5, sy);
  c.lineTo(sx, sy + 16.5);
  c.lineTo(sx - 32.5, sy);
  c.closePath();
}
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

function planks(c: Ctx, sx: number, sy: number, fill: string, line: string) {
  c.fillStyle = fill;
  c.fill();
  c.strokeStyle = line;
  c.lineWidth = 1.5;
  for (let k = -2; k <= 2; k++) {
    const px = sx + k * 6.4;
    const py = sy + k * 3.2;
    c.beginPath();
    c.moveTo(px + 13, py - 6.5);
    c.lineTo(px - 13, py + 6.5);
    c.stroke();
  }
}

function blades(c: Ctx, sx: number, sy: number, color: string) {
  c.strokeStyle = color;
  c.lineWidth = 1.5;
  c.beginPath();
  c.moveTo(sx - 4, sy + 2);
  c.lineTo(sx - 6, sy - 4);
  c.moveTo(sx, sy + 2);
  c.lineTo(sx, sy - 5);
  c.moveTo(sx + 4, sy + 2);
  c.lineTo(sx + 6, sy - 4);
  c.stroke();
}

function drawCell(c: Ctx, x: number, y: number, g: Cell) {
  const [sx, sy] = iso(x, y);
  dia(c, sx, sy);
  switch (g.ground) {
    case 'water':
      c.fillStyle = '#2f8fb3';
      c.fill();
      break;
    case 'bridge':
      planks(c, sx, sy, '#8b5a2b', '#6b4220');
      break;
    case 'pier':
      planks(c, sx, sy, '#a06a36', '#74481f');
      break;
    case 'path':
      c.fillStyle = g.shade > 0.5 ? '#cdb184' : '#c4a679';
      c.fill();
      ell(c, sx - 9, sy - 2, 7, 3.5, '#b09468');
      ell(c, sx + 8, sy + 3, 6, 3, '#b09468');
      ell(c, sx + 2, sy - 7, 5, 2.5, '#b09468');
      break;
    case 'sand':
      c.fillStyle = g.shade > 0.5 ? '#e3cf98' : '#dcc68c';
      c.fill();
      circ(c, sx - 7, sy + 2, 1.2, '#c4ab6e');
      circ(c, sx + 9, sy - 2, 1.2, '#c4ab6e');
      break;
    case 'stone':
      c.fillStyle = STONE[Math.floor(g.shade * 3)];
      c.fill();
      ell(c, sx - 10, sy - 2, 5, 2.2, '#77736b');
      if (g.shade > 0.4) ell(c, sx + 8, sy + 3, 4, 1.8, '#77736b');
      break;
    case 'meadow':
      c.fillStyle = MEADOW[Math.floor(g.shade * 3)];
      c.fill();
      if (g.shade > 0.5) blades(c, sx, sy, '#8a7a2a');
      break;
    default:
      c.fillStyle = GRASS[Math.floor(g.shade * 4)];
      c.fill();
      if (g.shade > 0.7) blades(c, sx, sy, '#4f8a35');
  }
  if (g.flower !== null && !g.obj) {
    const f = FLOWERS[g.flower];
    circ(c, sx - 8, sy + 1, 2.5, f);
    circ(c, sx + 6, sy - 3, 2.5, f);
    circ(c, sx + 1, sy + 5, 2.5, f);
  }
  if (g.herb) {
    c.strokeStyle = '#3f7a2a';
    c.lineWidth = 2;
    c.beginPath();
    for (const a of [-6, 0, 6]) {
      c.moveTo(sx + a, sy + 3);
      c.lineTo(sx + a * 1.4, sy - 8);
    }
    c.stroke();
    for (const a of [-8, 0, 8]) {
      circ(c, sx + a, sy - 10, 3.5, OUT);
      circ(c, sx + a, sy - 10, 2.6, '#c99bff');
    }
  }
}

/** Дерево с кроной из текстуры листьев (4 вида). */
export function makeTrees(scene: Phaser.Scene): Anchored[] {
  return LEAVES.map((leaf, i) => {
    const img = scene.textures.exists(leaf) ? (scene.textures.get(leaf).getSourceImage() as HTMLImageElement) : null;
    return canvas(scene, `tree_${i}`, 84, 96, 42, 92, (c) => {
      const pat = img ? c.createPattern(img, 'repeat') : null;
      c.fillStyle = '#6b4226';
      c.strokeStyle = OUT;
      c.lineWidth = 2;
      c.fillRect(-4, -26, 8, 26);
      c.strokeRect(-4, -26, 8, 26);
      const cs: [number, number, number][] = [
        [0, -46, 24],
        [-15, -35, 16],
        [15, -37, 17],
        [-3, -60, 15],
      ];
      for (const [a, b, r] of cs) circ(c, a, b, r + 2, OUT);
      cs.forEach(([a, b, r], k) => {
        circ(c, a, b, r, pat ?? LEAF_FALLBACK[i]);
        if (k === 1) circ(c, a, b, r, 'rgba(0,0,0,.18)');
      });
    });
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
