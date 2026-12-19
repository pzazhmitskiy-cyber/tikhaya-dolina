import Phaser from 'phaser';
import type { World } from '../rules/world';
import { FLOWERS, GRASS, LEAF_FALLBACK, LEAVES, OUT, iso } from './iso';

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

/** Земля целиком: трава, тропы, мост, дно реки. Рисуется один раз. */
export function makeGround(scene: Phaser.Scene, w: World): { key: string; x: number; y: number } {
  const N = w.size;
  const minX = iso(0, N - 1)[0] - 34;
  const maxX = iso(N - 1, 0)[0] + 34;
  const maxY = iso(N - 1, N - 1)[1] + 18;
  const minY = -18;
  const t = scene.textures.createCanvas('ground', maxX - minX, maxY - minY)!;
  const c = t.context;
  c.translate(-minX, -minY);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const [sx, sy] = iso(x, y);
      const g = w.cells[y][x];
      dia(c, sx, sy);
      if (g.ground === 'water') {
        c.fillStyle = '#2f8fb3';
        c.fill();
      } else if (g.ground === 'bridge') {
        c.fillStyle = '#8b5a2b';
        c.fill();
        c.strokeStyle = '#6b4220';
        c.lineWidth = 1.5;
        for (let k = -2; k <= 2; k++) {
          const px = sx + k * 6.4;
          const py = sy + k * 3.2;
          c.beginPath();
          c.moveTo(px + 13, py - 6.5);
          c.lineTo(px - 13, py + 6.5);
          c.stroke();
        }
      } else if (g.ground === 'path') {
        c.fillStyle = g.shade > 0.5 ? '#cdb184' : '#c4a679';
        c.fill();
        ell(c, sx - 9, sy - 2, 7, 3.5, '#b09468');
        ell(c, sx + 8, sy + 3, 6, 3, '#b09468');
        ell(c, sx + 2, sy - 7, 5, 2.5, '#b09468');
      } else {
        c.fillStyle = GRASS[Math.floor(g.shade * 4)];
        c.fill();
        if (g.shade > 0.7) {
          c.strokeStyle = '#4f8a35';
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
        if (g.flower !== null && !g.obj) {
          const f = FLOWERS[g.flower];
          circ(c, sx - 8, sy + 1, 2.5, f);
          circ(c, sx + 6, sy - 3, 2.5, f);
          circ(c, sx + 1, sy + 5, 2.5, f);
        }
      }
    }
  t.refresh();
  return { key: 'ground', x: minX, y: minY };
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

export function makeRock(scene: Phaser.Scene): Anchored {
  return canvas(scene, 'rock', 36, 24, 18, 20, (c) => {
    c.beginPath();
    c.ellipse(0, -6, 15, 10, 0, 0, Math.PI * 2);
    c.fillStyle = '#9a9a9a';
    c.fill();
    c.strokeStyle = OUT;
    c.lineWidth = 2;
    c.stroke();
    ell(c, -4, -10, 6, 3, '#c2c2c2');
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
