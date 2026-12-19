import type { Balance, GatherCfg, RecipeDef } from './types';

/** Шанс попасть по монстру. */
export function hitChance(sword: number, c: Balance['combat']): number {
  return c.hit_base + sword / c.hit_skill_divisor;
}

/** Прибавка к урону от навыка мечника. */
export function damageBonus(sword: number, c: Balance['combat']): number {
  return Math.floor(sword / c.dmg_bonus_skill_step);
}

/** Шанс добыть бревно, кусок руды или траву за одну попытку. */
export function gatherChance(skill: number, g: GatherCfg): number {
  return g.success_base + skill / g.success_skill_divisor;
}

/** Шанс добыть бревно за один взмах топора. */
export const chopChance = gatherChance;

/** Шанс блока щитом: свойство щита плюс навык защиты. */
export function blockChance(shieldBlock: number, defense: number, d: Balance['defense']): number {
  return shieldBlock + defense / d.block_skill_divisor;
}

/** Шанс успешно сделать вещь по рецепту. Сложнее рецепт — ниже шанс, выше навык — выше шанс. */
export function craftChance(skill: number, recipe: RecipeDef, c: Balance['crafting']): number {
  return c.success_base - recipe.difficulty / c.difficulty_divisor + skill / c.success_skill_divisor;
}
