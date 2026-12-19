import { describe, expect, it } from 'vitest';
import { gameData } from '../src/data';
import { Game } from '../src/rules/game';
import { isFree } from '../src/rules/world';
import { applySave, clearSave, makeSave, readSave, writeSave, SAVE_KEY, SAVE_VERSION, type SaveStorage } from '../src/rules/save';

const newGame = () => new Game(gameData, () => 0.5);

function memStore(): SaveStorage & { data: Record<string, string> } {
  const data: Record<string, string> = {};
  return {
    data,
    getItem: (k) => data[k] ?? null,
    setItem: (k, v) => void (data[k] = v),
    removeItem: (k) => void delete data[k],
  };
}

/** Игра с «наигранным» прогрессом. */
function played(): Game {
  const g = newGame();
  g.skills.sword = 42.3;
  g.skills.lumber = 17.1;
  g.inv.logs = 7;
  g.inv.gel = 3;
  g.inv.potion_heal = 2;
  g.gold = 55;
  g.equip.left_hand = 'wooden_shield';
  g.inv.leather_belt = 0;
  g.equip.belt = 'leather_belt';
  g.quick[1] = 'potion_heal_greater';
  g.player.hp = 12;
  let spot: [number, number] | null = null;
  for (let y = 15; y < 25 && !spot; y++) for (let x = 8; x < 16 && !spot; x++) if (isFree(g.world, x, y)) spot = [x, y];
  g.teleport(...spot!);
  return g;
}

describe('сохранение прогресса', () => {
  it('всё возвращается после перезагрузки', () => {
    const a = played();
    const store = memStore();
    writeSave(store, a);
    const b = newGame();
    expect(readSave(store, b)).toEqual({ ok: true, notes: [] });
    expect(b.skills).toEqual(a.skills);
    expect(b.inv).toEqual(a.inv);
    expect(b.gold).toBe(55);
    expect(b.equip).toEqual({
      right_hand: 'short_sword',
      left_hand: 'wooden_shield',
      head: null,
      body: null,
      feet: null,
      belt: 'leather_belt',
    });
    expect(b.quick).toEqual(a.quick);
    expect([b.player.x, b.player.y, b.player.hp]).toEqual([a.player.x, a.player.y, 12]);
  });

  it('сохранение с номером версии', () => {
    expect(makeSave(played()).v).toBe(SAVE_VERSION);
  });

  it('пустое хранилище — обычный старт', () => {
    const g = newGame();
    expect(readSave(memStore(), g)).toEqual({ ok: false, reason: 'empty' });
    expect(g.inv.potion_heal).toBe(gameData.balance.player.start_items.potion_heal);
  });

  it('испорченное или слишком новое сохранение не ломает игру', () => {
    const store = memStore();
    store.setItem(SAVE_KEY, '{не json');
    expect(readSave(store, newGame())).toEqual({ ok: false, reason: 'broken' });
    expect(applySave(newGame(), { hello: 1 })).toEqual({ ok: false, reason: 'broken' });
    expect(applySave(newGame(), [1, 2])).toEqual({ ok: false, reason: 'broken' });
    const g = newGame();
    expect(applySave(g, { ...makeSave(played()), v: SAVE_VERSION + 1 })).toEqual({ ok: false, reason: 'too_new' });
    expect(g.gold).toBe(0);
  });

  it('после «начать заново» — снова старт', () => {
    const store = memStore();
    writeSave(store, played());
    clearSave(store);
    const g = newGame();
    expect(readSave(store, g).ok).toBe(false);
    expect(g.gold).toBe(0);
  });
});

describe('сохранение переживает смену таблиц и карты', () => {
  it('удалённые навыки и предметы отбрасываются, новые берутся со старта', () => {
    const s = makeSave(played()) as unknown as Record<string, Record<string, unknown>>;
    delete s.skills.lumber; // в старом сохранении навыка ещё не было
    s.skills.alchemy_old = 30; // навык убрали из таблиц
    s.inv.slime_core = 4; // предмет убрали из таблиц
    s.inv.short_sword = 1; // запасной меч в сумке — можно
    const g = newGame();
    const r = applySave(g, s);
    expect(r.ok).toBe(true);
    expect(g.skills.sword).toBe(42.3);
    expect(g.skills.lumber).toBe(gameData.skills.find((k) => k.id === 'lumber')!.start);
    expect('alchemy_old' in g.skills).toBe(false);
    expect('slime_core' in g.inv).toBe(false);
    expect(g.inv.short_sword).toBe(1);
    expect(g.inv.logs).toBe(7);
    if (r.ok) expect(r.notes.length).toBe(2);
  });

  it('сохранение без кирки получает её обратно, кованые вещи остаются', () => {
    const s = makeSave(played());
    delete s.inv.pickaxe; // сохранено до появления горного дела
    s.inv.iron_helmet = 1;
    const g = newGame();
    applySave(g, s);
    expect(g.inv.pickaxe).toBe(1);
    expect(g.inv.iron_helmet).toBe(1);
    const again = newGame();
    applySave(again, makeSave(g));
    expect(again.inv.pickaxe).toBe(1); // вторую не выдаём
  });

  it('несуществующее снаряжение заменяется стартовым', () => {
    const s = makeSave(played());
    s.equip.right_hand = 'golden_axe';
    s.equip.left_hand = 'logs';
    s.equip.head = 'wooden_shield'; // щит на голову не надеть
    const g = newGame();
    applySave(g, s);
    expect(g.equip.right_hand).toBe(gameData.balance.player.start_equip.right_hand);
    expect(g.equip.left_hand).toBeNull();
    expect(g.equip.head).toBeNull();
  });

  it('сохранение со старой карты 32×32 — герой у дома, остальное на месте', () => {
    const s = makeSave(played()) as unknown as Record<string, unknown>;
    delete s.map;
    const g = newGame();
    const r = applySave(g, s);
    expect([g.player.x, g.player.y]).toEqual(gameData.map.start);
    expect(r.ok && r.notes).toContain('карта поменялась, герой у дома');
  });

  it('место вне карты или в препятствии — герой у дома', () => {
    const [sx, sy] = gameData.map.start;
    const home = gameData.map.houses[0].area;
    for (const [x, y] of [
      [500, 500],
      [-1, 3],
      [home.x[0], home.y[0]],
    ]) {
      const s = makeSave(played());
      s.player.x = x;
      s.player.y = y;
      const g = newGame();
      applySave(g, s);
      expect([g.player.x, g.player.y]).toEqual([sx, sy]);
    }
  });

  it('странные числа приводятся в порядок', () => {
    const s = makeSave(played()) as unknown as Record<string, any>;
    s.skills.sword = 250;
    s.skills.lumber = 'много';
    s.inv.logs = -5;
    s.inv.gel = 2.7;
    s.gold = 'сто';
    s.player.hp = 9999;
    const g = newGame();
    applySave(g, s);
    expect(g.skills.sword).toBe(gameData.balance.skill_gain.max);
    expect(g.skills.lumber).toBe(gameData.skills.find((k) => k.id === 'lumber')!.start);
    expect(g.inv.logs).toBe(0);
    expect(g.inv.gel).toBe(2);
    expect(g.gold).toBe(0);
    expect(g.player.hp).toBe(g.player.maxHp);
  });

  it('потраченные стартовые вещи не возвращаются', () => {
    const a = newGame();
    a.inv.potion_heal = 0;
    const g = newGame();
    applySave(g, makeSave(a));
    expect(g.inv.potion_heal).toBe(0);
  });
});
