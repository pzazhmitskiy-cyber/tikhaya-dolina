import type { Balance } from './types';
import type { Rng } from './random';

/** Насколько вырастет навык за один удачный раз при текущем значении. */
export function skillStep(value: number, cfg: Balance['skill_gain']): number {
  for (const s of cfg.steps) if (value < s.below) return s.inc;
  return cfg.steps[cfg.steps.length - 1].inc;
}

/** Шанс, что навык вырастет после использования: чем ниже навык, тем выше шанс. */
export function gainChance(value: number, cfg: Balance['skill_gain']): number {
  return cfg.chance_min + ((cfg.max - value) / cfg.max) * cfg.chance_scale;
}

/**
 * Пробует поднять навык после использования.
 * Возвращает прибавку (0, если не вырос) и новое значение.
 */
export function tryGain(value: number, cfg: Balance['skill_gain'], rng: Rng): { inc: number; value: number } {
  if (value >= cfg.max) return { inc: 0, value };
  if (rng() >= gainChance(value, cfg)) return { inc: 0, value };
  const inc = skillStep(value, cfg);
  const next = Math.min(cfg.max, Math.round((value + inc) * 10) / 10);
  return { inc, value: next };
}
