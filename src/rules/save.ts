import type { Game } from './game';
import { isFree } from './world';
import { SLOTS } from './equipment';
import type { Slot } from './types';

/**
 * Сохранение прогресса героя: навыки, сумка, золото, снаряжение, быстрые слоты, здоровье, место.
 * Мир (деревья, монстры, кучки вещей на земле) не сохраняется: он общий и живёт своей жизнью.
 *
 * Формат с номером версии. Таблицы и карта будут меняться, поэтому чтение
 * терпимое: неизвестные навыки и предметы отбрасываются, недостающие берутся
 * со старта, место вне карты или в препятствии заменяется на точку появления.
 * Испорченное или слишком новое сохранение не ломает игру: просто новый старт.
 *
 * Код без браузера: на этапе 2 тот же формат сможет хранить сервер.
 */

export const SAVE_VERSION = 2;

export interface SaveV2 {
  v: 2;
  /** Когда сохранено (мс с 1970). Для отладки и будущего «последний вход». */
  savedAt: number;
  player: { x: number; y: number; hp: number };
  /** Размер карты, на которой стоял герой. Другая карта — место не переносим. Нет поля — старая карта 32×32. */
  map?: number;
  skills: Record<string, number>;
  inv: Record<string, number>;
  gold: number;
  /** Что надето, по слотам. */
  equip: Record<Slot, string | null>;
  /** Быстрые слоты: вид предмета или null. */
  quick: (string | null)[];
}

export type SaveData = SaveV2;

/**
 * Переходы со старых версий на новые. Когда формат поменяется:
 * поднять SAVE_VERSION и добавить сюда шаг «из N в N+1».
 */
const MIGRATIONS: Record<number, (old: Record<string, unknown>) => Record<string, unknown>> = {
  // v1: снаряжение было только «оружие» и «щит», быстрых слотов не было.
  1: (old) => {
    const e = isObj(old.equip) ? old.equip : {};
    return { ...old, v: 2, equip: { right_hand: e.weapon ?? null, left_hand: e.shield ?? null } };
  },
};

/** Снять снимок прогресса. */
export function makeSave(g: Game, now = Date.now()): SaveData {
  const p = g.player;
  return {
    v: 2,
    savedAt: now,
    player: { x: Math.round(p.x), y: Math.round(p.y), hp: p.hp },
    map: g.world.size,
    skills: { ...g.skills },
    inv: Object.fromEntries(Object.entries(g.inv).filter(([, n]) => n > 0)),
    gold: g.gold,
    equip: { ...g.equip },
    quick: [...g.quick],
  };
}

export type LoadResult =
  | { ok: true; notes: string[] }
  | { ok: false; reason: 'empty' | 'broken' | 'too_new' };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);

/** Довести сырое сохранение любой известной версии до текущей. from — с какой версии пришло. */
function upgrade(raw: unknown): { s: Record<string, unknown>; from: number } | 'broken' | 'too_new' {
  if (!isObj(raw)) return 'broken';
  let v = num(raw.v);
  if (v === null || v < 1 || !Number.isInteger(v)) return 'broken';
  if (v > SAVE_VERSION) return 'too_new';
  const from = v;
  let cur = raw;
  while (v < SAVE_VERSION) {
    const step = MIGRATIONS[v];
    if (!step) return 'broken';
    cur = step(cur);
    v++;
  }
  return { s: cur, from };
}

/**
 * Применить сохранение к только что созданной игре.
 * Принимает что угодно (то, что лежало в хранилище) и сам проверяет.
 * notes — что пришлось поправить (для отладки и тестов).
 */
export function applySave(g: Game, raw: unknown): LoadResult {
  if (raw === null || raw === undefined) return { ok: false, reason: 'empty' };
  const up = upgrade(raw);
  if (up === 'broken' || up === 'too_new') return { ok: false, reason: up };
  const s = up.s;

  const notes: string[] = [];
  const max = g.data.balance.skill_gain.max;
  const itemIds = new Map(g.data.items.map((it) => [it.id, it]));

  // Навыки: берём только те, что есть в таблице; остальные остаются стартовыми.
  if (isObj(s.skills))
    for (const [id, v] of Object.entries(s.skills)) {
      const n = num(v);
      if (!(id in g.skills)) notes.push(`навык ${id} больше не существует`);
      else if (n === null) notes.push(`навык ${id}: плохое значение`);
      else g.skills[id] = Math.min(max, Math.max(0, Math.round(n * 10) / 10));
    }

  // Сумка: сохранение заменяет стартовый набор целиком.
  if (isObj(s.inv)) {
    for (const id of Object.keys(g.inv)) g.inv[id] = 0;
    for (const [id, v] of Object.entries(s.inv)) {
      const n = num(v);
      const it = itemIds.get(id);
      if (!it) notes.push(`предмет ${id} больше не существует`);
      else if (n === null) notes.push(`предмет ${id}: плохое количество`);
      else g.inv[id] = Math.max(0, Math.floor(n));
    }
  }

  const gold = num(s.gold);
  if (gold !== null) g.gold = Math.max(0, Math.floor(gold));

  // Снаряжение: только существующие вещи для этого слота. Нет слота в сохранении — стартовое.
  if (isObj(s.equip)) {
    for (const slot of SLOTS) {
      const id = s.equip[slot];
      if (id === null) g.equip[slot] = null;
      else if (typeof id === 'string' && itemIds.get(id)?.slot === slot) g.equip[slot] = id;
      else if (id !== undefined) notes.push(`${slot}: вещи ${String(id)} нет, оставлено стартовое`);
    }
    // Двуручное и щит одновременно — щит в сумку.
    const right = g.equip.right_hand ? itemIds.get(g.equip.right_hand) : undefined;
    if (right?.two_handed && g.equip.left_hand) {
      g.inv[g.equip.left_hand] = (g.inv[g.equip.left_hand] ?? 0) + 1;
      g.equip.left_hand = null;
      notes.push('двуручное и щит сразу: щит убран в сумку');
    }
  }

  // Быстрые слоты: только расходники.
  if (Array.isArray(s.quick))
    for (let i = 0; i < g.quick.length; i++) {
      const id = s.quick[i];
      if (id === undefined || id === null) g.quick[i] = null;
      else if (typeof id === 'string' && itemIds.get(id)?.type === 'consumable') g.quick[i] = id;
      else {
        g.quick[i] = null;
        notes.push(`быстрый слот ${i + 1}: ${String(id)} не расходник`);
      }
    }

  // Сохранение старше снаряжения: стартовые вещи с поясом и т. п. выдаём, если их нет ни в сумке, ни на герое.
  if (up.from < 2)
    for (const [id, n] of Object.entries(g.data.balance.player.start_items)) {
      const it = itemIds.get(id);
      if (!it?.slot || (g.inv[id] ?? 0) > 0 || Object.values(g.equip).includes(id)) continue;
      g.inv[id] = n;
      notes.push(`выдано стартовое: ${id}`);
    }

  // Стартовые инструменты (кирка) выдаём заново, если их нет: иначе старое сохранение
  // застрянет без кирки, а выковать её не из чего. Пока инструменты не ломаются, потерять их нельзя.
  for (const [id, n] of Object.entries(g.data.balance.player.start_items))
    if (itemIds.get(id)?.type === 'tool' && !g.hasTool(id)) {
      g.inv[id] = n;
      notes.push(`выдан стартовый инструмент ${id}`);
    }

  // Место и здоровье.
  const p = g.player;
  if (isObj(s.player)) {
    const x = num(s.player.x);
    const y = num(s.player.y);
    const sameMap = s.map === g.world.size;
    if (!sameMap) notes.push('карта поменялась, герой у дома');
    else if (x !== null && y !== null && isFree(g.world, Math.round(x), Math.round(y))) {
      p.x = Math.round(x);
      p.y = Math.round(y);
    } else notes.push('место недоступно, герой у дома');
    const hp = num(s.player.hp);
    if (hp !== null) p.hp = Math.min(p.maxHp, Math.max(1, Math.round(hp)));
  }
  p.path = [];
  return { ok: true, notes };
}

/** Где хранить: в браузере это localStorage, в тестах — простой объект. */
export interface SaveStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const SAVE_KEY = 'tikhaya-dolina:save';

export function writeSave(store: SaveStorage, g: Game, now = Date.now()): void {
  store.setItem(SAVE_KEY, JSON.stringify(makeSave(g, now)));
}

/** Прочитать сохранение из хранилища и применить к игре. */
export function readSave(store: SaveStorage, g: Game): LoadResult {
  const text = store.getItem(SAVE_KEY);
  if (text === null) return { ok: false, reason: 'empty' };
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, reason: 'broken' };
  }
  return applySave(g, raw);
}

export function clearSave(store: SaveStorage): void {
  store.removeItem(SAVE_KEY);
}
