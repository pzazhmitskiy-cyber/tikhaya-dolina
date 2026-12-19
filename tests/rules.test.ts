import { describe, expect, it } from 'vitest';
import { gameData } from '../src/data';
import { Game } from '../src/rules/game';
import { buildWorld, isFree } from '../src/rules/world';
import { MapError, parseTiledMap, regionAt } from '../src/rules/tiled';
import valleyRaw from '../data/maps/valley.tmj?raw';
import { tilesets } from '../src/data';
import { findPath } from '../src/rules/path';
import { gainChance, skillStep, tryGain } from '../src/rules/skills';
import { blockChance, chopChance, craftChance, gatherChance, hitChance, damageBonus } from '../src/rules/formulas';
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

/** Оставить на карте одного монстра: при «случайности» 0 все из зоны стоят на одной клетке. */
function alone(g: Game, m: { id: number }) {
  for (const o of g.mobs) if (o.id !== m.id) Object.assign(o, { dead: true, respawn: 1e9 });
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

/** Ближайшее к старту дерево. */
function nearestTree(g: Game) {
  const [sx, sy] = gameData.map.start;
  return [...g.world.trees].sort((a, b) => cheb(a.x, a.y, sx, sy) - cheb(b.x, b.y, sx, sy))[0];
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
    for (const s of gameData.map.spawns) expect(mobs.has(s.mob)).toBe(true);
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
      if (['weapon', 'tool', 'shield', 'armor', 'belt'].includes(it.type)) expect(it.slot).toBeTruthy();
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
    expect(g.inv.pickaxe).toBe(2); // одна со старта, вторая выкована
    expect(g.equip.right_hand).toBe('short_sword'); // кирку не берём в руку вместо меча
  });
  it('длинный меч — в сумку (рука занята), окованный щит — сразу на пустую левую руку', () => {
    const { g } = newGame(0);
    g.inv.iron_ingot = 8;
    g.inv.boards = 5;
    g.craft('long_sword');
    expect(g.equip.right_hand).toBe('short_sword');
    expect(g.inv.long_sword).toBe(1);
    g.craft('banded_shield');
    expect(g.equip.left_hand).toBe('banded_shield');
    expect(g.inv.banded_shield).toBe(0);
  });
  it('травы → большое зелье лечения', () => {
    const { g } = newGame(0);
    g.inv.bloodwort = 3;
    g.inv.gel = 1;
    g.craft('potion_heal_greater');
    expect(g.inv.potion_heal_greater).toBe(1);
  });
  it('в панели все рецепты: руду и травы теперь можно добыть', () => {
    const { g } = newGame(0);
    expect(g.availableRecipes().map((r) => r.id)).toEqual(gameData.recipes.map((r) => r.id));
    expect(g.obtainableItems().has('iron_ore')).toBe(true);
    expect(g.obtainableItems().has('bloodwort')).toBe(true);
  });
  it('без рудных жил и трав на карте их рецептов нет', () => {
    const map = { ...gameData.map, things: gameData.map.things.filter((t) => t.kind !== 'ore' && t.kind !== 'herb') };
    const g = new Game({ ...gameData, map }, () => 0);
    expect(g.obtainableItems().has('iron_ore')).toBe(false);
    expect(g.availableRecipes().some((r) => r.id === 'potion_heal_greater')).toBe(false);
    expect(g.usedSkills()).not.toContain('mining');
    expect(g.usedSkills()).not.toContain('herbalism');
  });
});

const M = gameData.map;
const inArea = (a: { x: number[]; y: number[] }, x: number, y: number) => x >= a.x[0] && x <= a.x[1] && y >= a.y[0] && y <= a.y[1];

describe('карта из Tiled', () => {
  const w = buildWorld(M, gameData.world, B, () => 0.5);
  it('долина 64×64, на ней лес, валуны, руда и травы', () => {
    expect(M.size).toBe(64);
    expect(w.trees.length).toBeGreaterThan(300);
    expect(w.rocks.some((k) => k.ore)).toBe(true);
    expect(w.rocks.some((k) => !k.ore)).toBe(true);
    expect(w.cells.flat().some((c) => c.herb)).toBe(true);
  });
  it('области из лора на месте, старт — в Первом Причале', () => {
    const names = M.regions.map((r) => r.name);
    for (const n of ['Первый Причал', 'Золотой лес', 'Каменистый склон', 'Травяной луг', 'Туманная топь'])
      expect(names).toContain(n);
    expect(regionAt(M, ...M.start)).toBe('Первый Причал');
  });
  it('руда лежит на Каменистом склоне, травы — на лугу и в топи', () => {
    for (const k of w.rocks.filter((r) => r.ore)) expect(regionAt(M, k.x, k.y)).toBe('Каменистый склон');
    const herbs = w.cells.flatMap((row, y) => row.map((c, x) => (c.herb ? regionAt(M, x, y) : null)).filter(Boolean));
    expect(new Set(herbs)).toEqual(new Set(['Травяной луг', 'Туманная топь']));
  });
  it('старт свободен, дома и вода непроходимы, в воде ничего не стоит', () => {
    expect(isFree(w, ...M.start)).toBe(true);
    expect(M.houses.map((h) => h.name)).toContain('Ваш дом');
    for (const h of M.houses) expect(isFree(w, h.area.x[0], h.area.y[0])).toBe(false);
    for (const row of w.cells) for (const c of row) if (c.ground === 'water') expect(c.obj).toBeNull();
  });
  it('от старта можно дойти до каждой зоны монстров и каждой области', () => {
    const [sx, sy] = M.start;
    for (const z of [...M.spawns, ...M.regions]) {
      const path = findPath(w, sx, sy, (x, y) => inArea(z.area, x, y), z.area.x[0], z.area.y[0], 64 * 64);
      expect(path, z.name).not.toBeNull();
    }
  });
  it('в каждой зоне монстров хватает свободных клеток', () => {
    for (const z of M.spawns) {
      let free = 0;
      for (let y = z.area.y[0]; y <= z.area.y[1]; y++) for (let x = z.area.x[0]; x <= z.area.x[1]; x++) if (isFree(w, x, y)) free++;
      expect(free, z.name).toBeGreaterThan(z.count * 3);
    }
  });
  it('мелочи внешнего вида одинаковые при одном seed', () => {
    const b = buildWorld(M, gameData.world, B, () => 0.5);
    expect(b.trees.map((t) => t.scale)).toEqual(w.trees.map((t) => t.scale));
  });
});

describe('чтение файла Tiled', () => {
  const raw = () => JSON.parse(valleyRaw);
  it('правка тайла в файле меняет клетку в игре', () => {
    const m = raw();
    const ground = m.layers.find((l: { name: string }) => l.name === 'земля');
    const [x, y] = M.start;
    ground.data[y * 64 + x] = 4; // вода (тайл №3 набора + firstgid 1)
    expect(parseTiledMap(m, tilesets).ground[y][x]).toBe('water');
  });
  it('координаты объектов переводятся в клетки', () => {
    const m = raw();
    const zones = m.layers.find((l: { name: string }) => l.name === 'дома и старт');
    const start = zones.objects.find((o: { type: string }) => o.type === 'start');
    start.x = 10 * 32 + 5;
    start.y = 20 * 32 + 5;
    expect(parseTiledMap(m, tilesets).start).toEqual([10, 20]);
  });
  it('класс объекта понимается и в старом поле class', () => {
    const m = raw();
    for (const l of m.layers) for (const o of l.objects ?? []) [o.class, o.type] = [o.type, undefined];
    expect(parseTiledMap(m, tilesets).spawns.length).toBe(M.spawns.length);
  });
  it('понятные ошибки для дизайнера', () => {
    const noStart = raw();
    for (const l of noStart.layers) if (l.objects) l.objects = l.objects.filter((o: { type: string }) => o.type !== 'start');
    expect(() => parseTiledMap(noStart, tilesets)).toThrow('нет точки старта');
    expect(() => parseTiledMap(raw(), {})).toThrow('Не найден набор тайлов «valley.tsj»');
    const zipped = raw();
    zipped.layers[0].data = 'eJzt';
    zipped.layers[0].encoding = 'base64';
    expect(() => parseTiledMap(zipped, tilesets)).toThrow(MapError);
  });
});

describe('поиск пути', () => {
  const w = buildWorld(M, gameData.world, B, () => 0.5);
  const bridge = w.cells.flatMap((row, y) => row.map((c, x) => [x, y, c.ground] as const)).find((c) => c[2] === 'bridge')!;
  it('доходит через мост на другой берег', () => {
    const [bx, by] = bridge;
    const [sx, sy] = M.start;
    // клетка за мостом на восточном берегу
    let tx = bx + 1;
    while (w.cells[by][tx].ground === 'bridge' || w.cells[by][tx].ground === 'water') tx++;
    const path = findPath(w, sx, sy, (x, y) => x === tx && y === by, tx, by, 64 * 64)!;
    expect(path).not.toBeNull();
    expect(path.some(([x, y]) => w.cells[y][x].ground === 'bridge')).toBe(true);
    for (const [x, y] of path) expect(isFree(w, x, y)).toBe(true);
    for (let i = 1; i < path.length; i++) expect(cheb(path[i - 1][0], path[i - 1][1], path[i][0], path[i][1])).toBe(1);
  });
  it('в воду пути нет', () => {
    const [sx, sy] = M.start;
    expect(findPath(w, sx, sy, (x, y) => x === 63 && y === 63, 63, 63)).toBeNull();
  });
});

describe('области', () => {
  it('при входе в новую область её имя появляется в журнале', () => {
    const { g } = newGame(0);
    g.update(0.05);
    expect(logs(g)).toContain('Вы входите: Первый Причал.');
    const r = M.regions.find((x) => x.name === 'Каменистый склон')!;
    for (let y = r.area.y[0]; y <= r.area.y[1]; y++)
      for (let x = r.area.x[0]; x <= r.area.x[1]; x++)
        if (isFree(g.world, x, y) && regionAt(M, x, y) === r.name) {
          g.teleport(x, y);
          g.update(0.05);
          expect(logs(g)).toContain('Вы входите: Каменистый склон.');
          return;
        }
  });
  it('клик по дому пишет его название', () => {
    const { g } = newGame(0);
    const h = M.houses.find((x) => x.name === 'Склад колонии')!;
    g.walkTo(h.area.x[0], h.area.y[0]);
    expect(logs(g)).toContain('Склад колонии. Внутрь пока нельзя.');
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
    expect(g.mobs.length).toBe(M.spawns.reduce((n, z) => n + z.count, 0));
    expect(g.inv.pickaxe).toBe(1);
    expect(g.usedSkills()).toEqual(gameData.skills.map((s) => s.id)); // все 8 навыков в деле
  });
});

describe('рубка', () => {
  it('герой подходит к дереву, рубит до пня, дерево отрастает', () => {
    const { g, r } = newGame(0);
    const tree = nearestTree(g);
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
    const tree = nearestTree(g);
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
    alone(g, m);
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
    alone(g, m);
    standNear(g, m, 1);
    g.player.hp = 1;
    r.value = 0.5;
    run(g, 3);
    expect(g.player.hp).toBe(g.player.maxHp);
    expect([g.player.x, g.player.y]).toEqual(M.start);
    expect(g.inv.logs).toBe(3);
    expect(logs(g).some((t) => t.includes('Половина брёвен потеряна.'))).toBe(true);
  });
  it('щит блокирует и снижает урон', () => {
    const { g, r } = newGame(0);
    g.equip.left_hand = 'wooden_shield';
    const m = g.mobs.find((x) => x.def.id === 'fire_slime')!;
    alone(g, m);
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
  it('щит: первый сразу надевается, второй ложится в сумку', () => {
    const { g } = newGame(0);
    g.inv.boards = 10;
    g.craft('wooden_shield');
    expect(g.equip.left_hand).toBe('wooden_shield');
    expect(logs(g).slice(0, 2)).toEqual(['Вы мастерите деревянный щит.', 'Вы надеваете: Деревянный щит.']);
    expect(g.inv.boards).toBe(5);
    g.craft('wooden_shield');
    expect(g.inv.boards).toBe(0);
    expect(g.inv.wooden_shield).toBe(1);
    expect(g.gold).toBe(0);
    expect(g.canCraft('wooden_shield')).toBe(false);
  });
  it('провал теряет часть материалов', () => {
    const { g } = newGame(0.99);
    g.inv.boards = 5;
    g.craft('wooden_shield');
    expect(g.inv.boards).toBe(3);
    expect(g.equip.left_hand).toBeNull();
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
    const home = M.houses.find((h) => h.name === 'Ваш дом')!;
    expect(g.walkTo(home.area.x[0], home.area.y[0])).toBe(false);
    expect(logs(g)).toContain('Ваш дом. Внутрь пока нельзя.');
    const [sx, sy] = M.start;
    expect(g.walkTo(sx + 2, sy + 1)).toBe(true);
    run(g, 5);
    expect([g.player.x, g.player.y]).toEqual([sx + 2, sy + 1]);
  });
  it('Esc прерывает действие', () => {
    const { g } = newGame(0);
    g.walkTo(M.start[0] + 2, M.start[1] + 1);
    g.cancel();
    expect(g.player.path).toEqual([]);
    expect(g.target).toBeNull();
  });
});

/** Ближайшие к старту рудная жила и куст трав. */
function nearestOre(g: Game) {
  const [sx, sy] = gameData.map.start;
  return g.world.rocks.filter((k) => k.ore).sort((a, b) => cheb(a.x, a.y, sx, sy) - cheb(b.x, b.y, sx, sy))[0];
}
function nearestHerb(g: Game) {
  const [sx, sy] = gameData.map.start;
  return [...g.world.herbs].sort((a, b) => cheb(a.x, a.y, sx, sy) - cheb(b.x, b.y, sx, sy))[0];
}

describe('горное дело', () => {
  it('у жилы запас руды из таблицы, у простого валуна руды нет', () => {
    const { g } = newGame(0);
    for (const k of g.world.rocks) {
      if (k.ore) {
        expect(k.max).toBeGreaterThanOrEqual(B.mining.vein_ore[0]);
        expect(k.max).toBeLessThanOrEqual(B.mining.vein_ore[1]);
      } else expect(k.max).toBe(0);
    }
  });
  it('герой идёт к жиле, копает до пустой, жила восстанавливается', () => {
    const { g, r } = newGame(0);
    const k = nearestOre(g);
    standNear(g, k, 3);
    g.mine(k.id);
    expect(g.target?.kind).toBe('rock');
    run(g, 20);
    expect(g.inv.iron_ore).toBe(k.max);
    expect(k.left).toBe(0);
    expect(g.target).toBeNull();
    const text = logs(g);
    expect(text).toContain('Вы откалываете кусок руды.');
    expect(text).toContain('Жила иссякла. Руда нарастёт со временем.');
    expect(g.skills.mining).toBeGreaterThan(0);
    g.mine(k.id);
    expect(logs(g)).toContain('Жила пуста. Руда нарастёт со временем.');
    r.value = 0.99;
    run(g, B.mining.vein_regrow_s + 1);
    expect(k.left).toBe(k.max);
  });
  it('без кирки копать нельзя', () => {
    const { g } = newGame(0);
    g.inv.pickaxe = 0;
    const k = nearestOre(g);
    g.mine(k.id);
    expect(g.target).toBeNull();
    expect(logs(g)).toContain('Нужен инструмент: кирка.');
  });
  it('простой валун не копается', () => {
    const { g } = newGame(0);
    const k = g.world.rocks.find((x) => !x.ore)!;
    g.mine(k.id);
    expect(g.target).toBeNull();
    expect(logs(g)).toContain('Простой валун, руды в нём нет.');
  });
  it('неудачный удар не даёт руды, но учит', () => {
    const { g } = newGame(0.99);
    const k = nearestOre(g);
    standNear(g, k, 1);
    g.mine(k.id);
    run(g, 5);
    expect(g.inv.iron_ore).toBe(0);
    expect(k.left).toBe(k.max);
    expect(logs(g)).toContain('Кирка высекает искры, но руда не поддаётся.');
  });
  it('шанс растёт с навыком', () => {
    expect(gatherChance(0, B.mining)).toBe(B.mining.success_base);
    expect(gatherChance(80, B.mining)).toBeGreaterThan(gatherChance(20, B.mining));
  });
  it('полная цепочка: руда из жилы → слитки → шлем на голове', () => {
    const { g } = newGame(0);
    for (const k of g.world.rocks.filter((x) => x.ore).slice(0, 3)) {
      standNear(g, k, 1);
      g.mine(k.id);
      run(g, 15);
    }
    expect(g.inv.iron_ore).toBeGreaterThanOrEqual(8);
    for (let i = 0; i < 4; i++) g.craft('iron_ingot');
    expect(g.inv.iron_ingot).toBe(4);
    g.craft('iron_helmet');
    expect(g.equip.head).toBe('iron_helmet'); // голова была пустой — шлем надет сразу
    expect(g.skills.smith).toBeGreaterThan(0);
  });
});

describe('сбор трав', () => {
  it('герой собирает травы, куст пустеет и отрастает', () => {
    const { g, r } = newGame(0);
    const h = nearestHerb(g);
    expect(g.world.cells[h.y][h.x].herb).toBe(h);
    standNear(g, h, 2);
    g.pick(h.id);
    run(g, 15);
    expect(g.inv.bloodwort).toBe(h.max);
    expect(h.left).toBe(0);
    expect(g.target).toBeNull();
    const text = logs(g);
    expect(text).toContain('Вы срываете траву и кладёте в сумку.');
    expect(text).toContain('Здесь больше нечего собирать. Травы отрастут.');
    expect(g.skills.herbalism).toBeGreaterThan(0);
    g.pick(h.id);
    expect(logs(g)).toContain('Травы здесь уже собраны. Скоро отрастут.');
    r.value = 0.99;
    run(g, B.herbalism.bush_regrow_s + 1);
    expect(h.left).toBe(h.max);
  });
  it('травы не мешают пройти', () => {
    const { g } = newGame(0);
    const h = nearestHerb(g);
    expect(isFree(g.world, h.x, h.y)).toBe(true);
  });
  it('собранные травы → большое зелье лечения → лечит', () => {
    const { g } = newGame(0);
    for (const h of g.world.herbs.slice(0, 3)) {
      standNear(g, h, 1);
      g.pick(h.id);
      run(g, 10);
    }
    expect(g.inv.bloodwort).toBeGreaterThanOrEqual(3);
    g.inv.gel = 1;
    g.craft('potion_heal_greater');
    expect(g.inv.potion_heal_greater).toBe(1);
    g.player.hp = 1;
    g.useItem('potion_heal_greater');
    expect(g.player.hp).toBe(1 + g.item('potion_heal_greater').heal!);
  });
});

describe('защита', () => {
  function shieldFight(rng: number, defense: number) {
    const { g, r } = newGame(rng);
    g.equip.left_hand = 'wooden_shield';
    g.skills.defense = defense;
    const m = g.mobs.find((x) => x.def.id === 'fire_slime')!;
    alone(g, m);
    standNear(g, m, 1);
    run(g, 1);
    return { g, r };
  }
  it('навык защиты растёт от попыток блока', () => {
    const { g } = shieldFight(0, 0);
    expect(g.skills.defense).toBeGreaterThan(0);
  });
  it('без щита навык защиты не растёт', () => {
    const { g } = newGame(0);
    const m = g.mobs.find((x) => x.def.id === 'fire_slime')!;
    alone(g, m);
    standNear(g, m, 1);
    run(g, 1);
    expect(g.skills.defense).toBe(0);
    expect(g.player.hp).toBeLessThan(B.player.hp);
  });
  it('высокий навык защиты блокирует чаще', () => {
    // 0.3: щит даёт 0.2 — новичок не закрылся; мастер (0.2 + 100/400 = 0.45) закрылся.
    const novice = shieldFight(0.3, 0).g;
    expect(novice.player.hp).toBeLessThan(B.player.hp);
    const master = shieldFight(0.3, 100).g;
    expect(master.player.hp).toBe(B.player.hp);
    expect(logs(master)).toContain('Вы блокируете удар щитом.');
    expect(blockChance(0.2, 100, B.defense)).toBeCloseTo(0.45);
  });
});
