import type { Area } from './types';

/**
 * Чтение карты из редактора Tiled (формат JSON: .tmj + набор тайлов .tsj).
 * Здесь нет отрисовки: только перевод файла в понятное правилам описание карты,
 * поэтому этот код без изменений переедет на сервер.
 *
 * Что берём из файла:
 * - слой тайлов «земля»: трава, луг, тропа, вода, мост, песок, камень, причал;
 * - слой тайлов «объекты»: деревья, валуны, рудные жилы, травы, цветы;
 * - слои объектов: прямоугольники с классом region (область), house (дом),
 *   spawn (монстры: свойства mob и count) и точка start (где появляется герой).
 * Вид тайла задаёт его свойство kind в наборе тайлов.
 */

export type Ground = 'grass' | 'meadow' | 'path' | 'water' | 'bridge' | 'sand' | 'stone' | 'pier';
export type ThingKind = 'tree' | 'rock' | 'ore' | 'herb' | 'flowers';

const GROUNDS: Ground[] = ['grass', 'meadow', 'path', 'water', 'bridge', 'sand', 'stone', 'pier'];
const THINGS: ThingKind[] = ['tree', 'rock', 'ore', 'herb', 'flowers'];

export interface Thing {
  kind: ThingKind;
  x: number;
  y: number;
  /** Вид листвы дерева 0..3 (красный, фиолетовый, бирюзовый, охра). */
  look: number;
}

export interface MapDef {
  size: number;
  /** ground[y][x] */
  ground: Ground[][];
  things: Thing[];
  start: [number, number];
  houses: { name: string; area: Area }[];
  spawns: { name: string; mob: string; count: number; area: Area }[];
  regions: { name: string; area: Area }[];
}

/** Главные слои карты. Остальные слои (заметки дизайнера) игра пропускает. */
export const LAYER_GROUND = 'земля';
export const LAYER_THINGS = 'объекты';

interface TiledProp {
  name: string;
  value: unknown;
}
interface TiledTile {
  id: number;
  properties?: TiledProp[];
}
interface TiledTileset {
  firstgid?: number;
  source?: string;
  tiles?: TiledTile[];
}
interface TiledObject {
  name?: string;
  type?: string;
  class?: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  point?: boolean;
  properties?: TiledProp[];
}
interface TiledLayer {
  name: string;
  type: string;
  data?: number[] | string;
  encoding?: string;
  objects?: TiledObject[];
  layers?: TiledLayer[];
}
interface TiledMap {
  width: number;
  height: number;
  tileheight: number;
  orientation: string;
  infinite?: boolean;
  layers: TiledLayer[];
  tilesets: TiledTileset[];
}

/** Ошибка в файле карты: текст для дизайнера, без жаргона. */
export class MapError extends Error {}

const prop = (props: TiledProp[] | undefined, name: string) => props?.find((p) => p.name === name)?.value;

/** Имя файла без папок: «../maps/valley.tsj» → «valley.tsj». */
const baseName = (s: string) => s.split(/[\\/]/).pop() ?? s;

/**
 * Разобрать карту Tiled.
 * @param map содержимое .tmj
 * @param tilesets внешние наборы тайлов по имени файла (valley.tsj → содержимое)
 */
export function parseTiledMap(mapJson: unknown, tilesets: Record<string, unknown> = {}): MapDef {
  const map = mapJson as TiledMap;
  if (!map || !Array.isArray(map.layers)) throw new MapError('Это не карта Tiled: нет слоёв.');
  if (map.orientation !== 'isometric') throw new MapError('Карта должна быть изометрической (Map → Orientation: Isometric).');
  if (map.infinite) throw new MapError('Карта должна быть конечной: снимите галочку Infinite в свойствах карты.');
  if (map.width !== map.height) throw new MapError(`Карта должна быть квадратной, а она ${map.width}×${map.height}.`);
  const N = map.width;

  // Свойства тайлов: глобальный номер тайла → kind и look.
  const kinds = new Map<number, { kind: string; look: number }>();
  for (const ts of map.tilesets ?? []) {
    let body: TiledTileset = ts;
    if (ts.source) {
      const ext = tilesets[baseName(ts.source)] as TiledTileset | undefined;
      if (!ext) throw new MapError(`Не найден набор тайлов «${baseName(ts.source)}».`);
      body = ext;
    }
    const first = ts.firstgid ?? 1;
    for (const t of body.tiles ?? []) {
      const kind = prop(t.properties, 'kind');
      if (typeof kind === 'string') kinds.set(first + t.id, { kind, look: Number(prop(t.properties, 'look') ?? 0) });
    }
  }

  const all = flatten(map.layers);
  const tileLayer = (name: string) => {
    const l = all.find((x) => x.type === 'tilelayer' && x.name === name);
    if (!l) throw new MapError(`На карте нет слоя тайлов «${name}».`);
    if (!Array.isArray(l.data))
      throw new MapError(`Слой «${name}» сохранён в сжатом виде. В свойствах карты выберите Tile Layer Format: CSV.`);
    if (l.data.length !== N * N) throw new MapError(`Слой «${name}» не совпадает по размеру с картой.`);
    return l.data;
  };
  // Старшие биты номера — отражение тайла, нам не важны.
  const gidKind = (gid: number) => kinds.get(gid & 0x0fffffff);

  const groundData = tileLayer(LAYER_GROUND);
  const ground: Ground[][] = [];
  for (let y = 0; y < N; y++) {
    ground[y] = [];
    for (let x = 0; x < N; x++) {
      const gid = groundData[y * N + x];
      const k = gidKind(gid)?.kind;
      if (!gid) ground[y][x] = 'water'; // пустая клетка — непроходима, как вода
      else if (GROUNDS.includes(k as Ground)) ground[y][x] = k as Ground;
      else throw new MapError(`Слой «${LAYER_GROUND}», клетка ${x},${y}: тайл не похож на землю (kind=${k ?? 'нет'}).`);
    }
  }

  const things: Thing[] = [];
  const thingData = tileLayer(LAYER_THINGS);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const gid = thingData[y * N + x];
      if (!gid) continue;
      const k = gidKind(gid);
      if (!k || !THINGS.includes(k.kind as ThingKind))
        throw new MapError(`Слой «${LAYER_THINGS}», клетка ${x},${y}: неизвестный объект (kind=${k?.kind ?? 'нет'}).`);
      if (ground[y][x] === 'water') continue; // в воде ничего не стоит
      things.push({ kind: k.kind as ThingKind, x, y, look: k.look });
    }

  // Объекты: координаты в изометрии Tiled считаются в высотах клетки по обеим осям.
  const th = map.tileheight;
  const clamp = (v: number) => Math.max(0, Math.min(N - 1, v));
  const areaOf = (o: TiledObject): Area => {
    const x0 = clamp(Math.floor(o.x / th));
    const y0 = clamp(Math.floor(o.y / th));
    if (o.point || !o.width || !o.height) return { x: [x0, x0], y: [y0, y0] };
    return {
      x: [x0, clamp(Math.ceil((o.x + o.width) / th) - 1)],
      y: [y0, clamp(Math.ceil((o.y + o.height) / th) - 1)],
    };
  };

  let start: [number, number] | null = null;
  const houses: MapDef['houses'] = [];
  const spawns: MapDef['spawns'] = [];
  const regions: MapDef['regions'] = [];
  for (const l of all) {
    if (l.type !== 'objectgroup') continue;
    for (const o of l.objects ?? []) {
      const cls = o.type || o.class || '';
      const name = o.name ?? '';
      const area = areaOf(o);
      if (cls === 'start') start = [area.x[0], area.y[0]];
      else if (cls === 'house') houses.push({ name: name || 'Дом', area });
      else if (cls === 'region') regions.push({ name, area });
      else if (cls === 'spawn') {
        const mob = prop(o.properties, 'mob');
        const count = Number(prop(o.properties, 'count') ?? 1);
        if (typeof mob !== 'string' || !mob) throw new MapError(`У зоны монстров «${name}» не указано свойство mob.`);
        spawns.push({ name, mob, count, area });
      }
    }
  }
  if (!start) throw new MapError('На карте нет точки старта: добавьте точку с классом start.');

  return { size: N, ground, things, start, houses, spawns, regions };
}

function flatten(layers: TiledLayer[]): TiledLayer[] {
  return layers.flatMap((l) => (l.type === 'group' ? flatten(l.layers ?? []) : [l]));
}

/** Самая маленькая область, в которой лежит клетка (лес вокруг топи → «топь»). */
export function regionAt(map: MapDef, x: number, y: number): string | null {
  let best: { name: string; size: number } | null = null;
  for (const r of map.regions) {
    const a = r.area;
    if (x < a.x[0] || x > a.x[1] || y < a.y[0] || y > a.y[1]) continue;
    const size = (a.x[1] - a.x[0] + 1) * (a.y[1] - a.y[0] + 1);
    if (!best || size < best.size) best = { name: r.name, size };
  }
  return best?.name ?? null;
}
