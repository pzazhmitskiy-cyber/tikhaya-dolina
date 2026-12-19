import type { MapDef } from './tiled';
// Описания таблиц из data/*.json. Правила получают их параметром,
// поэтому тот же код потом заработает на сервере.

export type Range = [number, number];

/** Куда надевается вещь (см. «Слоты в MVP» в docs/gdd.md). */
export type Slot = 'right_hand' | 'left_hand' | 'head' | 'body' | 'feet' | 'belt';

export interface ItemDef {
  id: string;
  name: string;
  type: 'resource' | 'consumable' | 'weapon' | 'tool' | 'shield' | 'armor' | 'belt';
  /** Вес в камнях: из него складывается вес сумки. */
  weight: number;
  npc_price: number;
  forms?: [string, string, string];
  slot?: Slot;
  /** Инструмент: какой навык добычи он открывает. */
  gather?: string;
  heal?: number;
  dmg?: Range;
  block?: number;
  armor?: number;
  durability?: number;
  /** Двуручная вещь (лук, большой топор): занимает обе руки. */
  two_handed?: boolean;
  /** Пояс: сколько быстрых слотов добавляет. */
  quick_slots?: number;
}

export interface MobDef {
  id: string;
  name: string;
  hp: number;
  dmg: Range;
  aggro_radius: number;
  attack_cd: number;
  loot: Record<string, number | Range>;
  respawn_s: number;
}

export interface RecipeDef {
  id: string;
  skill: string;
  difficulty: number;
  needs: Record<string, number>;
  result: string;
  /** Сколько штук получается за раз (по умолчанию 1). */
  count?: number;
  fail_loss: Record<string, number>;
  msg_success: string;
  msg_fail: string;
}

export type SkillGroup = 'combat' | 'gathering' | 'crafting';
export type Stat = 'str' | 'dex' | 'int';

export interface SkillDef {
  id: string;
  name: string;
  /** Боевые, добыча или производство. */
  group: SkillGroup;
  /** Какую характеристику качает навык. */
  stat: Stat;
  start: number;
}

/** Общие поля любой добычи: рубки, горного дела, сбора трав. */
export interface GatherCfg {
  skill: string;
  /** Что кладётся в сумку. */
  item: string;
  /** Какой инструмент нужен (id предмета). Нет поля — можно голыми руками. */
  tool?: string;
  success_base: number;
  success_skill_divisor: number;
}

export interface Balance {
  player: {
    name: string;
    hp: number;
    speed: number;
    regen_every_s: number;
    regen_amount: number;
    /** Что надето на новом персонаже. */
    start_equip: Partial<Record<Slot, string>>;
    start_items: Record<string, number>;
    death_keep_share: Record<string, number>;
    /** Что стоит в быстрых слотах на старте. */
    start_quick: string[];
  };
  combat: {
    skill: string;
    attack_cd: number;
    hit_base: number;
    hit_skill_divisor: number;
    dmg_bonus_skill_step: number;
    mob_hit_chance: number;
    min_dmg: number;
    /** Урон кулаками, когда в правой руке пусто. */
    unarmed_dmg: Range;
  };
  lumber: GatherCfg & {
    chop_cd: number;
    tree_logs: Range;
    tree_regrow_s: number;
  };
  mining: GatherCfg & {
    dig_cd: number;
    vein_ore: Range;
    vein_regrow_s: number;
  };
  herbalism: GatherCfg & {
    pick_cd: number;
    bush_herbs: Range;
    bush_regrow_s: number;
  };
  /** Блок щитом: шанс = block щита + навык защиты / block_skill_divisor. */
  defense: {
    skill: string;
    block_skill_divisor: number;
  };
  crafting: {
    success_base: number;
    difficulty_divisor: number;
    success_skill_divisor: number;
  };
  skill_gain: {
    max: number;
    chance_min: number;
    chance_scale: number;
    steps: { below: number; inc: number }[];
    /** Общий лимит суммы навыков (пока не действует). */
    total_cap: number;
  };
  /** Характеристики: названия, стартовые значения и общий лимит суммы (лимит и рост пока не действуют). */
  stats: {
    names: Record<Stat, string>;
    total_cap: number;
    start: Record<Stat, number>;
  };
  /**
   * Сумка. Предел веса = base_weight + weight_per_str × сила.
   * Перегруз до slow_overload_share сверх предела — ходьба × slow_speed_mult, больше — стоим.
   */
  bag: {
    base_weight: number;
    weight_per_str: number;
    slow_overload_share: number;
    slow_speed_mult: number;
  };
  /** Быстрые слоты расходников: base без пояса, не больше max. */
  quick_slots: {
    base: number;
    max: number;
  };
  mob_ai: {
    walk_speed: number;
    chase_speed: number;
    forget_distance: number;
    repath_s: number;
    idle_s: Range;
    wander_step: number;
    spawn_min_distance: number;
  };
}

export interface Area {
  x: Range;
  y: Range;
}

export interface WorldDef {
  /** Влияет только на мелочи внешнего вида: оттенки травы, цвет цветов, размер крон. */
  seed: number;
}

export interface GameData {
  items: ItemDef[];
  mobs: MobDef[];
  recipes: RecipeDef[];
  skills: SkillDef[];
  balance: Balance;
  world: WorldDef;
  /** Карта долины из Tiled (data/maps/valley.tmj). */
  map: MapDef;
}
