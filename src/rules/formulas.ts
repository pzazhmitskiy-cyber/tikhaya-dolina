import type { Balance, RecipeDef } from './types';

/** Шанс попасть по монстру. */
export function hitChance(sword: number, c: Balance['combat']): number {
  return c.hit_base + sword / c.hit_skill_divisor;
}

/** Прибавка к урону от навыка мечника. */
export function damageBonus(sword: number, c: Balance['combat']): number {
  return Math.floor(sword / c.dmg_bonus_skill_step);
}

/** Шанс добыть бревно за один взмах топора. */
export function chopChance(lumber: number, l: Balance['lumber']): number {
  return l.success_base + lumber / l.success_skill_divisor;
}

/** Шанс успешно сделать вещь по рецепту. Сложнее рецепт — ниже шанс, выше навык — выше шанс. */
export function craftChance(skill: number, recipe: RecipeDef, c: Balance['crafting']): number {
  return c.success_base - recipe.difficulty / c.difficulty_divisor + skill / c.success_skill_divisor;
}
