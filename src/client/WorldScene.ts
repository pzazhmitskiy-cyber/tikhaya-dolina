import Phaser from 'phaser';
import { targetPos, type Game, type GameEvent, type FloatKind, type Mob, type Pile } from '../rules/game';
import type { Herb, Rock, Tree } from '../rules/world';

import { SPRITE_RES, iso, tileAt } from './iso';
import { makeGround, makeHerb, makeRock, makeSack, makeSlime, makeStump, makeTrees, type Anchored } from './textures';
import knightUrl from '../../art/sprites/colonist.png';
import houseUrl from '../../art/sprites/townhall.png';
import treeRed from '../../art/sprites/tree_red.png';
import treePurple from '../../art/sprites/tree_purple.png';
import treeTeal from '../../art/sprites/tree_teal.png';
import treeOchre from '../../art/sprites/tree_ochre.png';

const FLOAT_COLORS: Record<FloatKind, string> = {
  loot: '#f0a53d',
  hit: '#ffd84d',
  miss: '#dddddd',
  hurt: '#ff6b6b',
  block: '#8fd3ff',
  heal: '#9be37a',
  drop: '#ffb070',
};
/** Цвет слизня по виду монстра (только внешний вид). */
const MOB_COLORS: Record<string, string> = { slime: '#8a5cd6', fire_slime: '#d1384a' };
const SWING_TIME = 0.3;

interface MobView {
  mob: Mob;
  body: Phaser.GameObjects.Image;
  shadow: Phaser.GameObjects.Ellipse;
  label: Phaser.GameObjects.Text;
  barBg: Phaser.GameObjects.Rectangle;
  bar: Phaser.GameObjects.Rectangle;
  bob: number;
}
interface PileView {
  img: Phaser.GameObjects.Image;
  label: Phaser.GameObjects.Text;
  sig: string;
}
interface TreeView {
  tree: Tree;
  img: Phaser.GameObjects.Image;
  full: Anchored;
  stump: Anchored;
}

/** Отрисовка мира. Правил здесь нет: только картинка состояния Game и передача кликов. */
export class WorldScene extends Phaser.Scene {
  private time_ = 0;
  private trees: TreeView[] = [];
  private veins: { rock: Rock; img: Phaser.GameObjects.Image; full: Anchored; empty: Anchored }[] = [];
  private herbs: { herb: Herb; img: Phaser.GameObjects.Image }[] = [];
  private mobs: MobView[] = [];
  private piles = new Map<number, PileView>();
  private sack!: Anchored;
  private knight!: Phaser.GameObjects.Image;
  private knightShadow!: Phaser.GameObjects.Ellipse;
  private nameLabel!: Phaser.GameObjects.Text;
  private waves!: Phaser.GameObjects.Graphics;
  private overlay!: Phaser.GameObjects.Graphics;
  private swingG!: Phaser.GameObjects.Graphics;
  private swing = 0;
  private marker: { x: number; y: number; t: number } | null = null;
  private floats: { text: Phaser.GameObjects.Text; x: number; y: number; a: number }[] = [];
  private water: [number, number][] = [];

  constructor(
    private game_: Game,
    private onFrame: (events: GameEvent[]) => void,
  ) {
    super('world');
  }

  preload() {
    this.load.image('knight', knightUrl);
    this.load.image('house', houseUrl);
    this.load.image('tree_red', treeRed);
    this.load.image('tree_purple', treePurple);
    this.load.image('tree_teal', treeTeal);
    this.load.image('tree_ochre', treeOchre);
  }

  private label(text: string, color: string): Phaser.GameObjects.Text {
    const t = this.add
      .text(0, 0, text, {
        fontFamily: '"Alegreya Sans", sans-serif',
        fontStyle: 'bold',
        fontSize: '12px',
        color,
        stroke: '#1b1410',
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0.8)
      .setResolution(2);
    t.texture.setFilter(Phaser.Textures.FilterMode.LINEAR);
    return t;
  }

  create() {
    const g = this.game_;
    const w = g.world;

    for (const piece of makeGround(this, w)) this.add.image(piece.x, piece.y, piece.key).setOrigin(0, 0).setDepth(-100);
    for (let y = 0; y < w.size; y++)
      for (let x = 0; x < w.size; x++) if (w.cells[y][x].ground === 'water') this.water.push([x, y]);
    this.waves = this.add.graphics().setDepth(-99);
    this.overlay = this.add.graphics().setDepth(-98);

    const trees = makeTrees(this);
    const stump = makeStump(this);
    for (const t of w.trees) {
      const [sx, sy] = iso(t.x, t.y);
      this.add.ellipse(sx, sy + 2, 40, 16, 0x000000, 0.22).setDepth(-97);
      const full = trees[t.look];
      const img = this.add.image(sx, sy, full.key).setDepth(t.x + t.y);
      this.trees.push({ tree: t, img, full, stump });
    }
    const rock = makeRock(this);
    const ore = makeRock(this, true);
    for (const k of w.rocks) {
      const [sx, sy] = iso(k.x, k.y);
      this.add.ellipse(sx, sy + 2, 32, 12, 0x000000, 0.22).setDepth(-97);
      const a = k.ore ? ore : rock;
      const img = this.add.image(sx, sy, a.key).setOrigin(a.ox, a.oy).setDepth(k.x + k.y);
      if (k.ore) this.veins.push({ rock: k, img, full: ore, empty: rock });
    }
    const herb = makeHerb(this);
    for (const h of w.herbs) {
      const [sx, sy] = iso(h.x, h.y);
      const img = this.add.image(sx, sy, herb.key).setOrigin(herb.ox, herb.oy).setDepth(h.x + h.y - 0.5);
      this.herbs.push({ herb: h, img });
    }

    // Дома: ратуша low poly на 3×3 клетки, нижний угол фундамента — в нижнем углу участка.
    this.textures.get('house').setFilter(Phaser.Textures.FilterMode.LINEAR);
    for (const { area: h } of g.data.map.houses) {
      const [bx, by] = iso(h.x[1] + 0.5, h.y[1] + 0.5);
      this.add
        .image(Math.round(bx), Math.round(by), 'house')
        .setOrigin(0.62, 0.95)
        .setScale(1 / SPRITE_RES.house)
        .setDepth(h.x[1] + h.y[1] + 1.9);
    }

    for (const m of g.mobs) {
      const look = makeSlimeFor(this, m);
      const body = this.add.image(0, 0, look.key).setOrigin(look.ox, look.oy);
      const shadow = this.add.ellipse(0, 0, 30, 10, 0x000000, 0.25).setDepth(-97);
      const label = this.label(m.def.name, m.def.aggro_radius ? '#ff9a9a' : '#e2d2ff');
      const barBg = this.add.rectangle(0, 0, 32, 4, 0x5a1f1f).setOrigin(0, 0);
      const bar = this.add.rectangle(0, 0, 32, 4, 0xe5484d).setOrigin(0, 0);
      this.mobs.push({ mob: m, body, shadow, label, barBg, bar, bob: Math.random() * 6 });
    }

    this.sack = makeSack(this);

    const kn = this.textures.get('knight').getSourceImage();
    this.knightShadow = this.add.ellipse(0, 0, 28, 10, 0x000000, 0.28).setDepth(-97);
    this.textures.get('knight').setFilter(Phaser.Textures.FilterMode.LINEAR);
    this.knight = this.add
      .image(0, 0, 'knight')
      .setOrigin(0.42, (kn.height - 9) / kn.height)
      .setScale(1 / SPRITE_RES.hero);
    this.swingG = this.add.graphics();
    this.nameLabel = this.label(g.data.balance.player.name, '#ffffff');

    this.cameras.main.setBackgroundColor('#1b2a2e');
    this.scale.on('resize', () => this.fitZoom());
    this.fitZoom();
    this.input.on('pointerdown', (p: Phaser.Input.Pointer) => this.click(p));
  }

  private fitZoom() {
    // Размер холста уже умножен на масштаб экрана, поэтому и камеру умножаем на него.
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    this.cameras.main.setZoom((this.scale.width / dpr < 600 ? 0.85 : 1.15) * dpr);
  }

  /** Клик: монстр → атаковать, кучка вещей → поднять, дерево → рубить, жила → копать, травы → собирать, земля → идти. */
  private click(pointer: Phaser.Input.Pointer) {
    const g = this.game_;
    const { x: wx, y: wy } = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
    let best: Mob | null = null;
    let bk = -1;
    for (const m of g.mobs) {
      if (m.dead) continue;
      const [sx, sy] = iso(m.x, m.y);
      if (Math.hypot(wx - sx, wy - (sy - 12)) < 22 && m.x + m.y > bk) {
        best = m;
        bk = m.x + m.y;
      }
    }
    if (best) return g.attack(best.id);
    let bp: Pile | null = null;
    bk = -1;
    for (const q of g.piles) {
      const [sx, sy] = iso(q.x, q.y);
      if (Math.hypot(wx - sx, wy - (sy - 8)) < 16 && q.x + q.y > bk) {
        bp = q;
        bk = q.x + q.y;
      }
    }
    if (bp) return g.pickUp(bp.id);
    let bt: Tree | null = null;
    bk = -1;
    for (const t of g.world.trees) {
      const [sx, sy] = iso(t.x, t.y);
      const hit = t.logs > 0 ? Math.hypot(wx - sx, wy - (sy - 42 * t.scale)) < 28 * t.scale : Math.hypot(wx - sx, wy - sy) < 14;
      if (hit && t.x + t.y > bk) {
        bt = t;
        bk = t.x + t.y;
      }
    }
    if (bt) return g.chop(bt.id);
    let br: Rock | null = null;
    bk = -1;
    for (const k of g.world.rocks) {
      const [sx, sy] = iso(k.x, k.y);
      if (Math.hypot(wx - sx, wy - (sy - 7)) < 18 && k.x + k.y > bk) {
        br = k;
        bk = k.x + k.y;
      }
    }
    if (br) return g.mine(br.id);
    const [tx, ty] = tileAt(wx, wy);
    const h = g.world.cells[ty]?.[tx]?.herb;
    if (h && h.left > 0) return g.pick(h.id);
    g.walkTo(tx, ty);
  }

  update(_t: number, deltaMs: number) {
    const dt = Math.min(0.05, deltaMs / 1000);
    this.time_ += dt;
    const g = this.game_;
    g.update(dt);
    const events = g.drainEvents();
    for (const e of events) {
      if (e.type === 'swing') this.swing = SWING_TIME;
      else if (e.type === 'marker') this.marker = { x: e.x, y: e.y, t: 0.7 };
      else if (e.type === 'float') this.addFloat(e.x, e.y, e.text, FLOAT_COLORS[e.kind]);
    }
    this.onFrame(events);
    this.draw(dt);
  }

  private addFloat(x: number, y: number, text: string, color: string) {
    const t = this.label(text, color).setDepth(1000);
    this.floats.push({ text: t, x, y, a: 0 });
  }

  private draw(dt: number) {
    const g = this.game_;
    const p = g.player;
    const [px, py] = iso(p.x, p.y);
    this.cameras.main.centerOn(px, py - 24);

    // Рябь на воде — только около камеры.
    const view = this.cameras.main.worldView;
    this.waves.clear();
    for (const [x, y] of this.water) {
      const [sx, sy] = iso(x, y);
      if (sx < view.x - 40 || sx > view.right + 40 || sy < view.y - 20 || sy > view.bottom + 20) continue;
      const s = Math.sin(this.time_ * 2 + x * 0.9 + y * 0.6);
      this.waves.lineStyle(2, 0xbfe9fb, 0.25 + 0.25 * s);
      const pts: Phaser.Math.Vector2[] = [];
      for (let i = 0; i <= 6; i++) {
        const k = i / 6;
        // Квадратичная кривая (sx-12,sy-2) → (sx,sy-6) → (sx+12,sy-2).
        const bx = (1 - k) * (1 - k) * -12 + 2 * (1 - k) * k * 0 + k * k * 12;
        const by = (1 - k) * (1 - k) * -2 + 2 * (1 - k) * k * -6 + k * k * -2;
        pts.push(new Phaser.Math.Vector2(sx + bx + s * 4, sy + by));
      }
      this.waves.strokePoints(pts);
    }

    // Метка клика и кольцо вокруг цели.
    this.overlay.clear();
    if (this.marker && this.marker.t > 0) {
      this.marker.t -= dt;
      const [sx, sy] = iso(this.marker.x, this.marker.y);
      this.overlay.lineStyle(2, 0xffd84d, Math.max(0, this.marker.t / 0.7));
      this.overlay.strokePoints(
        [
          new Phaser.Math.Vector2(sx, sy - 16.5),
          new Phaser.Math.Vector2(sx + 32.5, sy),
          new Phaser.Math.Vector2(sx, sy + 16.5),
          new Phaser.Math.Vector2(sx - 32.5, sy),
        ],
        true,
      );
    }
    const tg = g.target;
    if (tg) {
      const o = targetPos(tg);
      const [sx, sy] = iso(o.x, o.y);
      this.overlay.lineStyle(2, 0xffd84d, 1);
      this.overlay.strokeEllipse(sx, sy + 1, 44, 20);
    }

    // Деревья: целое или пень.
    for (const v of this.trees) {
      const a = v.tree.logs > 0 ? v.full : v.stump;
      if (v.img.texture.key !== a.key) v.img.setTexture(a.key);
      v.img.setOrigin(a.ox, a.oy).setScale(v.tree.logs > 0 ? v.tree.scale / SPRITE_RES.tree : 1);
    }

    // Жилы: пустая выглядит как простой валун. Собранные травы прячутся.
    for (const v of this.veins) {
      const a = v.rock.left > 0 ? v.full : v.empty;
      if (v.img.texture.key !== a.key) v.img.setTexture(a.key).setOrigin(a.ox, a.oy);
    }
    for (const v of this.herbs) v.img.setVisible(v.herb.left > 0);

    this.drawPiles();

    // Монстры.
    for (const v of this.mobs) {
      const m = v.mob;
      const vis = !m.dead;
      v.body.setVisible(vis);
      v.shadow.setVisible(vis);
      const tgt = tg?.kind === 'mob' && tg.mob === m;
      const showBar = vis && (tgt || m.aggro || m.hp < m.def.hp);
      v.label.setVisible(showBar);
      v.barBg.setVisible(showBar);
      v.bar.setVisible(showBar);
      if (!vis) continue;
      v.bob += dt * (m.path.length ? 10 : 4);
      const s = 1 + Math.sin(v.bob) * 0.09;
      const [sx, sy] = iso(m.x, m.y);
      const d = m.x + m.y + 0.01;
      v.body.setPosition(sx, sy).setScale(2 - s, s).setDepth(d);
      v.shadow.setPosition(sx, sy + 2);
      if (showBar) {
        v.label.setPosition(sx, sy - 42).setDepth(d + 0.005);
        v.barBg.setPosition(sx - 16, sy - 36).setDepth(d + 0.005);
        v.bar.setPosition(sx - 16, sy - 36).setDepth(d + 0.006);
        v.bar.width = (32 * Math.max(0, m.hp)) / m.def.hp;
      }
    }

    // Герой.
    const bounce = p.moving ? Math.abs(Math.sin(this.time_ * 11)) * 2.5 : 0;
    const pd = p.x + p.y + 0.02;
    this.knight
      .setPosition(Math.round(px), Math.round(py - bounce))
      .setFlipX(p.face < 0)
      .setDepth(pd);
    this.knightShadow.setPosition(px, py + 2);
    this.nameLabel.setPosition(px, py - this.knight.displayHeight - 8).setDepth(pd + 0.005);
    this.swingG.clear().setDepth(pd + 0.004);
    if (this.swing > 0) {
      this.swing = Math.max(0, this.swing - dt);
      const k = 1 - this.swing / SWING_TIME;
      this.swingG.lineStyle(3, 0xffffff, 0.9 * (1 - k));
      const cx = px + 8 * p.face;
      const cy = py - 28;
      const a0 = -1.9 + k * 1.6;
      const a1 = -0.6 + k * 1.6;
      this.swingG.beginPath();
      if (p.face > 0) this.swingG.arc(cx, cy, 24, a0, a1);
      else this.swingG.arc(cx, cy, 24, Math.PI - a1, Math.PI - a0);
      this.swingG.strokePath();
    }

    // Всплывающие надписи.
    for (const f of this.floats) {
      f.a += dt;
      const [sx, sy] = iso(f.x, f.y);
      f.text.setPosition(sx, sy - 50 - f.a * 30).setAlpha(Math.max(0, 1 - f.a));
    }
    while (this.floats.length && this.floats[0].a > 1) this.floats.shift()!.text.destroy();
  }

  /** Кучки вещей на земле: появляются, меняют подпись, исчезают. */
  private drawPiles() {
    const g = this.game_;
    const alive = new Set<number>();
    for (const q of g.piles) {
      alive.add(q.id);
      let v = this.piles.get(q.id);
      const [sx, sy] = iso(q.x, q.y);
      if (!v) {
        const img = this.add.image(sx, sy, this.sack.key).setOrigin(this.sack.ox, this.sack.oy).setDepth(q.x + q.y - 0.01);
        const label = this.label('', '#ffd9a0').setPosition(sx, sy + 14).setDepth(999);
        v = { img, label, sig: '' };
        this.piles.set(q.id, v);
      }
      const sig = JSON.stringify(q.items);
      if (sig !== v.sig) {
        v.sig = sig;
        v.label.setText(pileLabel(g, q));
      }
    }
    for (const [id, v] of this.piles)
      if (!alive.has(id)) {
        v.img.destroy();
        v.label.destroy();
        this.piles.delete(id);
      }

  }
}

/** Подпись кучки: «Брёвна: 5» или «Вещи: 3 вида». */
function pileLabel(g: Game, q: Pile): string {
  const ids = Object.keys(q.items);
  if (ids.length === 1) return `${g.item(ids[0]).name}: ${q.items[ids[0]]}`;
  return `Вещи: ${ids.length} вида`;
}

function makeSlimeFor(scene: Phaser.Scene, m: Mob): Anchored {
  const key = `mob_${m.def.id}`;
  if (scene.textures.exists(key)) {
    const t = scene.textures.get(key).getSourceImage();
    return { key, ox: 18 / t.width, oy: 29 / t.height };
  }
  return makeSlime(scene, key, MOB_COLORS[m.def.id] ?? '#8a5cd6', m.def.aggro_radius > 0);
}
