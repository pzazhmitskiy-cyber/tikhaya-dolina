import { describe, expect, it } from 'vitest';
import { gameData } from '../src/data';
import { Game } from '../src/rules/game';
import { generateWorld, isFree } from '../src/rules/world';
import { findPath } from '../src/rules/path';
import { gainChance, skillStep, tryGain } from '../src/rules/skills';
import { chopChance, craftChance, hitChance, damageBonus } from '../src/rules/formulas';
import { plural } from '../src/rules/text';
import { cheb } from '../src/rules/random';

const B = gameData.balance;

/** Управляемая «случайность»: возвращает то, что положили в value. */
function fixedRng(v = 0) {
  const r = { value: v, fn: () => r.value };
  return r;
}

function newGame(v = 0) {
  const r = fixedRng(v);
  const g = new Game(gameData, r.fn);
  g.drainEvents();
  return { g, r };
}

function logs(g: Game): string[] {
  return g
    .drainEvents()
    .filter((e) => e.type === 'log')
    .map((e) => (e as { text: string }).text);
}

/** Свободная клетка ровно в d шагах от монстра. */
function standNear(g: Game, m: { x: number; y: number }, d: number) {
  const mx = Math.round(m.x);
  const my = Math.round(m.y);
  for (let dy = -d; dy <= d; dy++)
    for (let dx = -d; dx <= d; dx++)
      if (cheb(0, 0, dx, dy) === d && isFree(g.world, mx + dx, my + dy)) return g.teleport(mx + dx, my + dy);
  throw new Error('негде встать');
}

function run(g: Game, seconds: number, step = 0.05) {
  for (let t = 0; t < seconds; t += step) g.update(step);
}

describe('таблицы data/*.json согласованы', () => {
  const items = new Set(gameData.items.map((i) => i.id));
  const skills = new Set(gameData.skills.map((s) => s.id));
  it('рецепты ссылаются на существующие предметы и навыки', () => {
    for (const r of gameData.recipes) {
      expect(items.has(r.result)).toBe(true);
      expect(skills.has(r.skill)).toBe(true);
      for (const id of [...Object.keys(r.needs), ...Object.keys(r.fail_loss)]) expect(items.has(id)).toBe(true);
    }
  });
  it('добыча монстров и точки появления существуют', () => {
    const mobs = new Set(gameData.mobs.map((m) => m.id));
    for (const s of gameData.world.spawns) expect(mobs.has(s.mob)).toBe(true);
    for (const m of gameData.mobs) for (const id of Object.keys(m.loot)) expect(id === 'gold' || items.has(id)).toBe(true);
  });
  it('навыки боя и добычи есть в skills.json, добыча — в items.json', () => {
    expect(skills.has(B.combat.skill)).toBe(true);
    for (const g of [B.lumber, B.mining, B.herbalism]) {
      expect(skills.has(g.skill)).toBe(true);
      expect(items.has(g.item)).toBe(true);
    }
  });
  it('ровно 8 навыков MVP, у каждого группа и характеристика', () => {
    expect(gameData.skills.map((s) => s.name)).toEqual([
      'Мечник',
      'Защита',
      'Горное дело',
      'Рубка леса',
      'Сбор трав',
      'Кузнечное дело',
      'Плотничество',
      'Алхимия',
    ]);
    const byGroup = (g: string) => gameData.skills.filter((s) => s.group === g).map((s) => s.id);
    expect(byGroup('combat')).toEqual(['sword', 'defense']);
    expect(byGroup('gathering')).toEqual(['mining', 'lumber', 'herbalism']);
    expect(byGroup('crafting')).toEqual(['smith', 'carp', 'alch']);
    for (const s of gameData.skills) expect(Object.keys(B.stats.names)).toContain(s.stat);
  });
  it('характеристики привязаны к навыкам как в GDD', () => {
    const stat = Object.fromEntries(gameData.skills.map((s) => [s.id, s.stat]));
    for (const id of ['sword', 'defense', 'lumber', 'mining', 'smith']) expect(stat[id]).toBe('str');
    expect(stat.carp).toBe('dex');
    expect(stat.alch).toBe('int');
    expect(stat.herbalism).toBe('int');
  });
  it('у каждого предмета есть вес, у надеваемых — слот, у инструментов — навык добычи', () => {
    for (const it of gameData.items) {
      expect(it.weight).toBeGreaterThan(0);
      if (['weapon', 'tool', 'shield', 'armor'].includes(it.type)) expect(it.slot).toBeTruthy();
      if (it.type === 'tool') expect(skills.has(it.gather!)).toBe(true);
    }
  });
  it('у каждого навыка производства есть рецепты', () => {
    for (const s of gameData.skills.filter((s) => s.group === 'crafting'))
      expect(gameData.recipes.some((r) => r.skill === s.id)).toBe(true);
  });
  it('id рецептов не повторяются', () => {
    const ids = gameData.recipes.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('цепочки крафта', () => {
  it('руда → слиток → кирка', () => {
    const { g } = newGame(0);
    g.inv.iron_ore = 6;
    g.inv.boards = 1;
    for (let i = 0; i < 3; i++) g.craft('iron_ingot');
    expect(g.inv.iron_ore).toBe(0);
    expect(g.inv.iron_ingot).toBe(3);
    g.craft('pickaxe');
    expect(g.inv.pickaxe).toBe(1);
    expect(g.equip.weapon).toBe('short_sword'); // кирку не берём в руку вместо меча
  });
  it('длинный меч сразу в руку, окованный щит — на левую', () => {
    const { g } = newGame(0);
    g.inv.iron_ingot = 8;
    g.inv.boards = 5;
    g.craft('long_sword');
    expect(g.equip.weapon).toBe('long_sword');
    g.craft('banded_shield');
    expect(g.equip.shield).toBe('banded_shield');
  });
  it('травы → большое зелье лечения', () => {
    const { g } = newGame(0);
    g.inv.bloodwort = 3;
    g.inv.gel = 1;
    g.craft('potion_heal_greater');
    expect(g.inv.potion_heal_greater).toBe(1);
  });
  it('в панели только рецепты, материалы для которых уже можно добыть', () => {
    const { g } = newGame(0);
    expect(g.availableRecipes().map((r) => r.id)).toEqual(['boards', 'wooden_shield', 'potion_heal']);
    expect(g.obtainableItems().has('iron_ore')).toBe(false);
  });
});

describe('карта', () => {
  it('одинаковая при одном seed', () => {
    const a = generateWorld(gameData.world, B, () => 0.5);
    const b = generateWorld(gameData.world, B, () => 0.5);
    expect(a.trees.map((t) => [t.x, t.y])).toEqual(b.trees.map((t) => [t.x, t.y]));
    expect(a.trees.length).toBeGreaterThan(50);
  });
  it('у дома свободно, дом и вода непроходимы', () => {
    const w = generateWorld(gameData.world, B, () => 0.5);
    const [x, y] = gameData.world.player_spawn;
    expect(isFree(w, x, y)).toBe(true);
    expect(isFree(w, 5, 7)).toBe(false); // дом
    expect(w.cells[0].some((c) => c.ground === 'water')).toBe(true);
    for (const row of w.cells) for (const c of row) if (c.ground === 'water') expect(c.obj).toBeNull();
  });
});

describe('поиск пути', () => {
  const w = generateWorld(gameData.world, B, () => 0.5);
  it('доходит через мост на другой берег', () => {
    const path = findPath(w, 6, 12, (x, y) => x === 25 && y === 12, 25, 12)!;
    expect(path).not.toBeNull();
    expect(path[path.length - 1]).toEqual([25, 12]);
    for (const [x, y] of path) expect(isFree(w, x, y)).toBe(true);
    for (let i = 1; i < path.length; i++) expect(cheb(path[i - 1][0], path[i - 1][1], path[i][0], path[i][1])).toBe(1);
  });
  it('в воду пути нет', () => {
    const wx = w.cells[5].findIndex((c) => c.ground === 'water');
    expect(findPath(w, 6, 12, (x, y) => x === wx && y === 5, wx, 5)).toBeNull();
  });
});

describe('рост навыков', () => {
  const cfg = B.skill_gain;
  it('прирост +0.3 до 30, +0.2 до 60, +0.1 выше', () => {
    expect(skillStep(10, cfg)).toBe(0.3);
    expect(skillStep(30, cfg)).toBe(0.2);
    expect(skillStep(59.9, cfg)).toBe(0.2);
    expect(skillStep(60, cfg)).toBe(0.1);
  });
  it('низкий навык растёт чаще высокого', () => {
    expect(gainChance(5, cfg)).toBeGreaterThan(gainChance(90, cfg));
    expect(gainChance(5, cfg)).toBeCloseTo(0.15 + 0.95 * 0.5);
  });
  it('выше 100 не растёт', () => {
    expect(tryGain(100, cfg, () => 0)).toEqual({ inc: 0, value: 100 });
    expect(tryGain(99.95, cfg, () => 0).value).toBe(100);
  });
  it('без удачи не растёт', () => {
    expect(tryGain(5, cfg, () => 0.999).inc).toBe(0);
  });
});

describe('формулы как в прототипе', () => {
  it('шансы и урон', () => {
    expect(hitChance(30, B.combat)).toBeCloseTo(0.45 + 30 / 200);
    expect(damageBonus(30, B.combat)).toBe(2);
    expect(chopChance(10, B.lumber)).toBeCloseTo(0.35 + 10 / 160);
    const shield = gameData.recipes.find((r) => r.id === 'wooden_shield')!;
    const potion = gameData.recipes.find((r) => r.id === 'potion_heal')!;
    expect(craftChance(5, shield, B.crafting)).toBeCloseTo(0.4 + 5 / 120);
    expect(craftChance(5, potion, B.crafting)).toBeCloseTo(0.45 + 5 / 120);
  });
  it('склонение', () => {
    expect(plural(1, ['бревно', 'бревна', 'брёвен'])).toBe('бревно');
    expect(plural(3, ['бревно', 'бревна', 'брёвен'])).toBe('бревна');
    expect(plural(6, ['бревно', 'бревна', 'брёвен'])).toBe('брёвен');
    expect(plural(11, ['бревно', 'бревна', 'брёвен'])).toBe('брёвен');
    expect(plural(21, ['бревно', 'бревна', 'брёвен'])).toBe('бревно');
  });
});

describe('старт', () => {
  it('навыки, сумка и здоровье из таблиц', () => {
    const { g } = newGame();
    expect(g.skills.sword).toBe(30);
    expect(g.skills.lumber).toBe(10);
    expect(g.inv.potion_heal).toBe(1);
    expect(g.player.hp).toBe(B.player.hp);
    expect(g.mobs.length).toBe(10);
    expect(g.usedSkills()).toEqual(['sword', 'lumber', 'carp', 'alch']);
  });
});

describe('рубка', () => {
  it('герой подходит к дереву, рубит до пня, дерево отрастает', () => {
    const { g, r } = newGame(0);
    const tree = g.world.trees.find((t) => cheb(t.x, t.y, 6, 11) <= 6)!;
    g.chop(tree.id);
    run(g, 20);
    expect(g.inv.logs).toBe(tree.max);
    expect(tree.logs).toBe(0);
    expect(g.target).toBeNull();
    const text = logs(g);
    expect(text).toContain('Вы кладёте бревно в сумку.');
    expect(text).toContain('Здесь больше нет годной древесины.');
    expect(g.skills.lumber).toBeGreaterThan(10);
    g.chop(tree.id);
    expect(logs(g)).toContain('Пень. Дерево скоро отрастёт.');
    r.value = 0.99;
    run(g, B.lumber.tree_regrow_s + 1);
    expect(tree.logs).toBe(tree.max);
  });
  it('неудачный взмах не даёт бревна', () => {
    const { g } = newGame(0.99);
    const tree = g.world.trees.find((t) => cheb(t.x, t.y, 6, 11) <= 6)!;
    g.chop(tree.id);
    run(g, 10);
    expect(g.inv.logs).toBe(0);
    expect(logs(g)).toContain('Вы рубите дерево, но годного бревна не выходит.');
  });
});

describe('бой', () => {
  it('победа над слизнем даёт слизь и золото', () => {
    const { g } = newGame(0);
    const m = g.mobs.find((x) => x.def.id === 'slime')!;
    standNear(g, m, 1);
    m.path = [];
    g.attack(m.id);
    run(g, 15);
    expect(m.dead).toBe(true);
    expect(g.inv.gel).toBe(1);
    expect(g.gold).toBe(2); // при «случайности» 0 — минимум из [2, 6]
    expect(logs(g).some((t) => t.startsWith('Вы победили: Слизень. Добыча: 1 слизь, 2 золота.'))).toBe(true);
    run(g, m.def.respawn_s + 1);
    expect(m.dead).toBe(false);
    expect(m.hp).toBe(m.def.hp);
  });
  it('огненный слизень замечает героя и кусает', () => {
    const { g, r } = newGame(0);
    const m = g.mobs.find((x) => x.def.id === 'fire_slime')!;
    standNear(g, m, 2);
    r.value = 0.5; // кусает (0.5 < 0.55), щита нет
    run(g, 3);
    expect(m.aggro).toBe(true);
    expect(logs(g)).toContain('Огненный слизень замечает вас!');
    expect(g.player.hp).toBeLessThan(B.player.hp);
  });
  it('смерть: у дома, полное здоровье, половина брёвен', () => {
    const { g, r } = newGame(0);
    g.inv.logs = 7;
    const m = g.mobs.find((x) => x.def.id === 'fire_slime')!;
    standNear(g, m, 1);
    g.player.hp = 1;
    r.value = 0.5;
    run(g, 3);
    expect(g.player.hp).toBe(g.player.maxHp);
    expect([g.player.x, g.player.y]).toEqual(gameData.world.player_spawn);
    expect(g.inv.logs).toBe(3);
    expect(logs(g).some((t) => t.includes('Половина брёвен потеряна.'))).toBe(true);
  });
  it('щит блокирует и снижает урон', () => {
    const { g, r } = newGame(0);
    g.equip.shield = 'wooden_shield';
    const m = g.mobs.find((x) => x.def.id === 'fire_slime')!;
    standNear(g, m, 1);
    r.value = 0.1; // попал, но 0.1 < 0.2 — блок
    run(g, 1);
    expect(g.player.hp).toBe(B.player.hp);
    expect(logs(g)).toContain('Вы блокируете удар щитом.');
  });
});

describe('ремесло', () => {
  it('брёвна пилятся на доски: из 2 брёвен 3 доски', () => {
    const { g } = newGame(0);
    g.inv.logs = 4;
    g.craft('boards');
    expect(g.inv.logs).toBe(2);
    expect(g.inv.boards).toBe(3);
    expect(logs(g)).toContain('Вы распиливаете брёвна на доски.');
  });
  it('щит: успех экипирует, второй продаётся торговцу', () => {
    const { g } = newGame(0);
    g.inv.boards = 10;
    g.craft('wooden_shield');
    expect(g.equip.shield).toBe('wooden_shield');
    expect(g.inv.boards).toBe(5);
    g.craft('wooden_shield');
    expect(g.inv.boards).toBe(0);
    expect(g.gold).toBe(8);
    expect(g.canCraft('wooden_shield')).toBe(false);
  });
  it('провал теряет часть материалов', () => {
    const { g } = newGame(0.99);
    g.inv.boards = 5;
    g.craft('wooden_shield');
    expect(g.inv.boards).toBe(3);
    expect(g.equip.shield).toBeNull();
    expect(logs(g)).toContain('Щит треснул. Пропало: 2 доски.');
    g.inv.gel = 2;
    g.craft('potion_heal');
    expect(g.inv.gel).toBe(1);
  });
  it('зелье варится и лечит, но не при полном здоровье', () => {
    const { g } = newGame(0);
    g.inv.gel = 2;
    g.craft('potion_heal');
    expect(g.inv.potion_heal).toBe(2);
    g.useItem('potion_heal');
    expect(g.inv.potion_heal).toBe(2);
    expect(logs(g)).toContain('Вы и так здоровы.');
    g.player.hp = 10;
    g.useItem('potion_heal');
    expect(g.player.hp).toBe(35);
    expect(g.inv.potion_heal).toBe(1);
  });
  it('нет материалов — ничего не происходит', () => {
    const { g } = newGame(0);
    g.craft('wooden_shield');
    expect(g.drainEvents()).toEqual([]);
  });
});

describe('ходьба', () => {
  it('клик по дому — сообщение, по свободной клетке — идём', () => {
    const { g } = newGame(0);
    expect(g.walkTo(5, 7)).toBe(false);
    expect(logs(g)).toContain('Ваш дом. Внутрь пока нельзя.');
    expect(g.walkTo(10, 12)).toBe(true);
    run(g, 5);
    expect([g.player.x, g.player.y]).toEqual([10, 12]);
  });
  it('Esc прерывает действие', () => {
    const { g } = newGame(0);
    g.walkTo(12, 20);
    g.cancel();
    expect(g.player.path).toEqual([]);
    expect(g.target).toBeNull();
  });
});
