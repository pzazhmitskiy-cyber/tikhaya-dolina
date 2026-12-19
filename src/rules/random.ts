/** Источник случайности: число от 0 (включительно) до 1. В тестах подменяется. */
export type Rng = () => number;

/** Детерминированный генератор (mulberry32), как в прототипе. */
export function seeded(seed: number): Rng {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Целое от a до b включительно. */
export function randInt(rng: Rng, a: number, b: number): number {
  return a + Math.floor(rng() * (b - a + 1));
}

/** Шахматное расстояние: сколько шагов (с диагоналями) между клетками. */
export function cheb(ax: number, ay: number, bx: number, by: number): number {
  return Math.max(Math.abs(ax - bx), Math.abs(ay - by));
}
