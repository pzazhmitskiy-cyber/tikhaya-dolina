import { cheb } from './random';
import { isFree, type World } from './world';

export type Step = [number, number];

/**
 * Поиск пути A* по клеткам с диагоналями (срезать угол о препятствие нельзя).
 * Возвращает список шагов без стартовой клетки, либо null, если не дойти.
 */
export function findPath(
  w: World,
  sx: number,
  sy: number,
  goal: (x: number, y: number) => boolean,
  hx: number,
  hy: number,
  maxIterations = 2500,
): Step[] | null {
  const N = w.size;
  const S = N * N;
  const g = new Float32Array(S).fill(1e9);
  const from = new Int32Array(S).fill(-1);
  const closed = new Uint8Array(S);
  const h = (x: number, y: number) => cheb(x, y, hx, hy);
  const open: [number, number, number][] = [[sx, sy, h(sx, sy)]];
  g[sy * N + sx] = 0;
  let it = 0;
  while (open.length && it++ < maxIterations) {
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (open[i][2] < open[bi][2]) bi = i;
    const [x, y] = open.splice(bi, 1)[0];
    const k = y * N + x;
    if (closed[k]) continue;
    closed[k] = 1;
    if (goal(x, y)) {
      const out: Step[] = [];
      let c = k;
      while (c !== sy * N + sx) {
        out.unshift([c % N, Math.floor(c / N)]);
        c = from[c];
      }
      return out;
    }
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const nx = x + dx;
        const ny = y + dy;
        if (!isFree(w, nx, ny)) continue;
        if (dx && dy && (!isFree(w, x + dx, y) || !isFree(w, x, y + dy))) continue;
        const nk = ny * N + nx;
        const ng = g[k] + (dx && dy ? 1.414 : 1);
        if (ng < g[nk]) {
          g[nk] = ng;
          from[nk] = k;
          open.push([nx, ny, ng + h(nx, ny)]);
        }
      }
  }
  return null;
}
