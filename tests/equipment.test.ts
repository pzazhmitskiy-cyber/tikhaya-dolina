import { describe, expect, it } from 'vitest';
import { gameData } from '../src/data';
import { Game } from '../src/rules/game';
import { isFree } from '../src/rules/world';
import { cheb } from '../src/rules/random';
import { applySave, makeSave } from '../src/rules/save';
import { fitCount, hardLimit, loadState, speedFactor, weightLimit } from '../src/rules/equipment';
import type { GameData, ItemDef } from '../src/rules/types';

const B = gameData.balance;

function newGame(v = 0, data: GameData = gameData) {
  const r = { value: v };
  const g = new Game(data, () => r.value);
  g.drainEvents();
  return { g, r };
}

function logs(g: Game): string[] {
  return g
    .drainEvents()
    .filter((e) => e.type === 'log')
    .map((e) => (e as { text: string }).text);
}

function run(g: Game, seconds: number, step = 0.05) {
  for (let t = 0; t < seconds; t += step) g.update(step);
}

/** Убрать монстров, чтобы не мешали ходить. */
function noMobs(g: Game) {
  for (const m of g.mobs) Object.assign(m, { dead: true, respawn: 1e9 });
}

/** Данные с лишними предметами (лук, пояс-великан), которых пока нет в таблицах. */
function withItems(...extra: ItemDef[]): GameData {
  return { ...gameData, items: [...gameData.items, ...extra] };
}
const BOW: ItemDef = { id: 'bow', name: 'Лук', type: 'weapon', slot: 'right_hand', two_handed: true, dmg: [4, 7], weight: 3, npc_price: 20 };

/** Догрузить сумку брёвнами до нужного веса (брёвна весят 2). */
function loadTo(g: Game, w: number) {
  g.inv.logs = 0;
  g.inv.logs = Math.ceil((w - g.weight()) / g.item('logs').weight);
}

describe('вес сумки: расчёты', () => {
  it('предел = 40 + 2 × сила; у новичка около 100', () => {
    expect(weightLimit(30, B.bag)).toBe(B.bag.base_weight + B.bag.weight_per_str * 30);
    const { g } = newGame();
    expect(g.weightLimit()).toBe(100);
  });
  it('надетое тоже весит', () => {
    const { g } = newGame();
    const w = g.weight();
    expect(w).toBe(5 /* меч */ + 0.5 /* зелье */ + 1 /* пояс в сумке */ + 5 /* кирка */);
    g.equipItem('leather_belt');
    expect(g.weight()).toBe(w);
    g.unequip('right_hand');
    expect(g.weight()).toBe(w);
  });
  it('до предела без штрафа, до +25% медленнее, дальше стоим', () => {
    expect(loadState(100, 100, B.bag)).toBe('ok');
    expect(loadState(100.5, 100, B.bag)).toBe('slow');
    expect(loadState(125, 100, B.bag)).toBe('slow');
    expect(loadState(125.5, 100, B.bag)).toBe('stuck');
    expect(speedFactor('ok', B.bag)).toBe(1);
    expect(speedFactor('slow', B.bag)).toBe(B.bag.slow_speed_mult);
    expect(speedFactor('stuck', B.bag)).toBe(0);
  });
  it('сколько влезет до жёсткого предела', () => {
    expect(hardLimit(100, B.bag)).toBe(125);
    expect(fitCount(120, 100, B.bag, 2, 5)).toBe(2);
    expect(fitCount(125, 100, B.bag, 0.5, 3)).toBe(0);
    expect(fitCount(0, 100, B.bag, 3, 2)).toBe(2);
  });
});

describe('перегруз в игре', () => {
  it('перегруз замедляет ходьбу, и об этом пишут в журнал', () => {
    const fast = newGame().g;
    const slow = newGame().g;
    for (const g of [fast, slow]) noMobs(g);
    loadTo(slow, 110);
    run(slow, 0.05);
    expect(logs(slow)).toContain('Сумка тяжёлая: вы идёте медленнее.');
    const [sx, sy] = gameData.map.start;
    for (const g of [fast, slow]) g.walkTo(sx + 3, sy);
    run(fast, 0.5);
    run(slow, 0.5);
    const d = (g: Game) => Math.hypot(g.player.x - sx, g.player.y - sy);
    expect(d(slow) / d(fast)).toBeCloseTo(B.bag.slow_speed_mult, 1);
  });
  it('сильный перегруз — стоим, пока не выбросим', () => {
    const { g } = newGame();
    noMobs(g);
    loadTo(g, 130);
    expect(g.load()).toBe('stuck');
    const [sx, sy] = gameData.map.start;
    expect(g.walkTo(sx + 2, sy)).toBe(false);
    expect(logs(g)).toContain('Сумка слишком тяжёлая: вы не можете сдвинуться с места. Выбросьте что-нибудь.');
    g.dropItem('logs');
    expect(g.load()).toBe('ok');
    expect(g.piles).toHaveLength(1);
    expect(g.walkTo(sx + 2, sy)).toBe(true);
  });
  it('добыча, которая не влезла, падает на землю рядом', () => {
    const { g } = newGame(0);
    const m = g.mobs[0];
    for (const o of g.mobs) if (o !== m) Object.assign(o, { dead: true, respawn: 1e9 });
    g.inv.logs = 0;
    // Вес ровно у жёсткого предела: слизь (0.5) уже не влезет.
    g.inv.logs = (hardLimit(g.weightLimit(), B.bag) - g.weight()) / 2;
    expect(g.load()).toBe('slow');
    const gel = g.inv.gel;
    (g as unknown as { kill: (m: unknown) => void }).kill(m);
    expect(g.inv.gel).toBe(gel);
    expect(g.piles).toHaveLength(1);
    const p = g.piles[0];
    expect([p.x, p.y]).toEqual([Math.round(g.player.x), Math.round(g.player.y)]);
    expect(p.items.gel).toBeGreaterThan(0);
    expect(logs(g).some((t) => t.startsWith('Не влезает в сумку и падает на землю'))).toBe(true);
  });
  it('кучку можно поднять: подходим и берём, сколько влезет', () => {
    const { g } = newGame();
    noMobs(g);
    g.inv.pickaxe = 0; // ровный счёт веса: без кирки
    g.inv.logs = 10;
    g.dropItem('logs');
    expect(g.inv.logs).toBe(0);
    const [sx, sy] = gameData.map.start;
    g.walkTo(sx + 3, sy);
    run(g, 3);
    loadTo(g, 120); // влезет ещё 2 бревна (до 125)
    const before = g.inv.logs;
    g.pickUp(g.piles[0].id);
    run(g, 4);
    expect(g.inv.logs - before).toBe(2);
    expect(g.piles[0].items.logs).toBe(8);
    expect(logs(g)).toContain('Не влезает в сумку: 8 брёвен.');
    // Освободили место — забираем остаток, кучка исчезает.
    g.inv.logs = 0;
    g.pickUp(g.piles[0].id);
    run(g, 1);
    expect(g.piles).toHaveLength(0);
    expect(g.inv.logs).toBe(8);
  });
});

describe('надеть и снять', () => {
  it('надеть из сумки, прежнее уходит в сумку', () => {
    const { g } = newGame();
    g.inv.long_sword = 1;
    expect(g.equipItem('long_sword')).toBe(true);
    expect(g.equip.right_hand).toBe('long_sword');
    expect(g.inv.long_sword).toBe(0);
    expect(g.inv.short_sword).toBe(1);
    expect(logs(g)).toContain('Вы надеваете: Длинный меч. В сумку: короткий меч.');
  });
  it('нельзя надеть то, чего нет в сумке, или ресурс', () => {
    const { g } = newGame();
    expect(g.equipItem('chainmail')).toBe(false);
    g.inv.logs = 3;
    expect(g.equipItem('logs')).toBe(false);
    expect(g.equip.body).toBeNull();
  });
  it('каждая вещь — в свой слот', () => {
    const { g } = newGame();
    for (const id of ['iron_helmet', 'chainmail', 'iron_boots', 'wooden_shield', 'leather_belt']) {
      g.inv[id] = 1;
      g.equipItem(id);
    }
    expect(g.equip).toEqual({
      right_hand: 'short_sword',
      left_hand: 'wooden_shield',
      head: 'iron_helmet',
      body: 'chainmail',
      feet: 'iron_boots',
      belt: 'leather_belt',
    });
    g.unequip('body');
    expect(g.equip.body).toBeNull();
    expect(g.inv.chainmail).toBe(1);
  });
  it('двуручное занимает обе руки: щит уходит в сумку, и наоборот', () => {
    const { g } = newGame(0, withItems(BOW));
    g.inv.wooden_shield = 1;
    g.equipItem('wooden_shield');
    g.inv.bow = 1;
    g.equipItem('bow');
    expect(g.equip.right_hand).toBe('bow');
    expect(g.equip.left_hand).toBeNull();
    expect(g.inv.wooden_shield).toBe(1);
    expect(g.inv.short_sword).toBe(1);
    g.equipItem('wooden_shield');
    expect(g.equip.left_hand).toBe('wooden_shield');
    expect(g.equip.right_hand).toBeNull();
    expect(g.inv.bow).toBe(1);
  });
  it('с двуручным в руках скрафченный щит не надевается сам', () => {
    const { g } = newGame(0, withItems(BOW));
    g.inv.bow = 1;
    g.equipItem('bow');
    g.inv.boards = 5;
    g.craft('wooden_shield');
    expect(g.equip.left_hand).toBeNull();
    expect(g.inv.wooden_shield).toBe(1);
  });
});

describe('вещи работают в бою', () => {
  /** Поставить героя рядом с одним злым слизнем. */
  function duel(v: number) {
    const { g, r } = newGame(v);
    const m = g.mobs.find((x) => x.def.id === 'fire_slime')!;
    for (const o of g.mobs) if (o !== m) Object.assign(o, { dead: true, respawn: 1e9 });
    const mx = Math.round(m.x);
    const my = Math.round(m.y);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]])
      if (isFree(g.world, mx + dx, my + dy)) {
        g.teleport(mx + dx, my + dy);
        break;
      }
    expect(cheb(Math.round(g.player.x), Math.round(g.player.y), mx, my)).toBe(1);
    return { g, r, m };
  }
  it('броня со всех слотов складывается и снижает урон', () => {
    const { g } = newGame();
    for (const id of ['iron_helmet', 'chainmail', 'iron_boots', 'wooden_shield']) {
      g.inv[id] = 1;
      g.equipItem(id);
    }
    expect(g.gear().armor).toBe(1 + 3 + 1 + 1);
    expect(g.gear().block).toBe(0.2);
    expect(g.gear().dmg).toEqual([3, 6]);
  });
  it('злой слизень бьёт слабее по бронированному', () => {
    const hurt = (armor: boolean) => {
      const { g, r } = duel(0.3); // щита нет, 0.3 < шанса попадания слизня
      if (armor)
        for (const id of ['iron_helmet', 'chainmail', 'iron_boots']) {
          g.inv[id] = 1;
          g.equipItem(id);
        }
      r.value = 0.3;
      g.update(0.05);
      return B.player.hp - g.player.hp;
    };
    const bare = hurt(false);
    expect(bare).toBeGreaterThan(0);
    expect(hurt(true)).toBe(Math.max(B.combat.min_dmg, bare - 5));
  });
  it('с пустой правой рукой бьём кулаками', () => {
    const { g } = newGame();
    g.unequip('right_hand');
    expect(g.gear().dmg).toEqual(B.combat.unarmed_dmg);
  });
  it('длинный меч бьёт сильнее короткого', () => {
    const { g, m } = duel(0); // 0 — всегда попадание, урон по нижней границе
    g.inv.long_sword = 1;
    g.equipItem('long_sword');
    m.hp = 100;
    g.attack(m.id);
    g.update(0.05);
    expect(100 - m.hp).toBe(5 + Math.floor(g.skills.sword / B.combat.dmg_bonus_skill_step));
  });
});

describe('быстрые слоты', () => {
  it('без пояса 2 слота, пояса добавляют +1, +2, +3', () => {
    const { g } = newGame();
    expect(g.quickCount()).toBe(B.quick_slots.base);
    for (const [id, n] of [['leather_belt', 3], ['sturdy_belt', 4], ['master_belt', 5]] as const) {
      g.inv[id] = 1;
      g.equipItem(id);
      expect(g.quickCount()).toBe(n);
    }
  });
  it('больше 5 слотов не бывает', () => {
    const giant: ItemDef = { id: 'giant_belt', name: 'Пояс великана', type: 'belt', slot: 'belt', quick_slots: 9, weight: 1, npc_price: 1 };
    const { g } = newGame(0, withItems(giant));
    g.inv.giant_belt = 1;
    g.equipItem('giant_belt');
    expect(g.quickCount()).toBe(B.quick_slots.max);
  });
  it('на старте зелье стоит в слоте 1 и пьётся клавишей', () => {
    const { g } = newGame();
    expect(g.quick[0]).toBe('potion_heal');
    g.player.hp = 10;
    g.useQuick(0);
    expect(g.player.hp).toBe(35);
    expect(g.inv.potion_heal).toBe(0);
    // Кончились — слот не очищается.
    g.player.hp = 10;
    g.useQuick(0);
    expect(g.player.hp).toBe(10);
    expect(g.quick[0]).toBe('potion_heal');
  });
  it('в слот ставится только расходник, в первый свободный', () => {
    const { g } = newGame();
    expect(g.assignQuick('logs')).toBe(false);
    expect(g.assignQuick('potion_heal_greater')).toBe(true);
    expect(g.quick.slice(0, 2)).toEqual(['potion_heal', 'potion_heal_greater']);
    g.clearQuick(0);
    g.assignQuick('potion_heal', 1); // переставить — старое место освобождается
    expect(g.quick.slice(0, 2)).toEqual([null, 'potion_heal']);
  });
  it('все слоты заняты — подсказка', () => {
    const { g } = newGame();
    g.assignQuick('potion_heal_greater');
    g.drainEvents();
    g.clearQuick(1);
    g.quick[1] = 'potion_heal_greater';
    expect(g.assignQuick('potion_heal')).toBe(false); // уже стоит в 1-м, но свободных нет
    expect(logs(g)).toContain('Все быстрые слоты заняты. Освободите один крестиком.');
  });
  it('сняли пояс — лишние слоты прячутся, но назначение хранится', () => {
    const { g } = newGame();
    g.equipItem('leather_belt');
    g.assignQuick('potion_heal_greater', 2);
    g.unequip('belt');
    expect(g.quickCount()).toBe(2);
    g.inv.potion_heal_greater = 1;
    g.player.hp = 5;
    g.useQuick(2); // спрятанный слот не работает
    expect(g.player.hp).toBe(5);
    g.equipItem('leather_belt');
    expect(g.quick[2]).toBe('potion_heal_greater');
    g.useQuick(2);
    expect(g.player.hp).toBe(Math.min(g.player.maxHp, 5 + g.item("potion_heal_greater").heal!));
    expect(g.inv.potion_heal_greater).toBe(0);
  });
});

describe('сохранение снаряжения', () => {
  it('старое сохранение (версия 1): меч и щит по слотам, пояс выдаётся', () => {
    const { g: a } = newGame();
    const v2 = makeSave(a) as unknown as Record<string, unknown>;
    const v1 = {
      ...v2,
      v: 1,
      equip: { weapon: 'long_sword', shield: 'wooden_shield' },
      inv: { logs: 4, potion_heal: 2 },
    } as Record<string, unknown>;
    delete v1.quick;
    const { g } = newGame();
    const r = applySave(g, v1);
    expect(r.ok).toBe(true);
    expect(g.equip.right_hand).toBe('long_sword');
    expect(g.equip.left_hand).toBe('wooden_shield');
    expect(g.inv.leather_belt).toBe(1);
    expect(g.inv.logs).toBe(4);
    expect(g.quick[0]).toBe('potion_heal');
  });
  it('пояс не выдаётся второй раз', () => {
    const { g: a } = newGame();
    const v1 = { ...makeSave(a), v: 1, equip: { weapon: 'short_sword', shield: null } };
    const { g } = newGame();
    applySave(g, v1); // в сумке уже есть пояс — второй не кладём
    expect(g.inv.leather_belt).toBe(1);
    // Свежее сохранение (версия 2) с надетым поясом: в сумку не добавляется.
    a.equipItem('leather_belt');
    const { g: c } = newGame();
    applySave(c, makeSave(a));
    expect(c.equip.belt).toBe('leather_belt');
    expect(c.inv.leather_belt).toBe(0);
  });
  it('быстрые слоты: только расходники', () => {
    const { g: a } = newGame();
    const s = makeSave(a);
    s.quick = ['potion_heal', 'logs', 'nonsense', 'potion_heal_greater', null];
    const { g } = newGame();
    applySave(g, s);
    expect(g.quick).toEqual(['potion_heal', null, null, 'potion_heal_greater', null]);
  });
  it('двуручное и щит сразу — щит в сумку', () => {
    const data = withItems(BOW);
    const { g: a } = newGame(0, data);
    const s = makeSave(a);
    s.equip.right_hand = 'bow';
    s.equip.left_hand = 'wooden_shield';
    const { g } = newGame(0, data);
    applySave(g, s);
    expect(g.equip.left_hand).toBeNull();
    expect(g.inv.wooden_shield).toBe(1);
  });
});
