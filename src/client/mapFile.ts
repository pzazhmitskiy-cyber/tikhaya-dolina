import { parseTiledMap, type MapDef } from '../rules/tiled';
import { tilesets } from '../data';

/**
 * Проверка карты без сборки: перетащите файл .tmj из Tiled прямо на страницу игры,
 * и долина перезапустится уже с ним. Карта держится до закрытия вкладки.
 * Если меняли и набор тайлов, перетащите .tsj вместе с картой.
 */
const KEY = 'tiled-map-override';

interface Saved {
  name: string;
  map: string;
  tilesets: Record<string, string>;
}

/** Карта, перетащенная в эту вкладку, или null. Ошибка — текстом для журнала. */
export function droppedMap(): { name: string; map: MapDef } | { name: string; error: string } | null {
  const raw = sessionStorage.getItem(KEY);
  if (!raw) return null;
  const s = JSON.parse(raw) as Saved;
  try {
    const ts = { ...tilesets };
    for (const [n, t] of Object.entries(s.tilesets)) ts[n] = JSON.parse(t);
    return { name: s.name, map: parseTiledMap(JSON.parse(s.map), ts) };
  } catch (e) {
    sessionStorage.removeItem(KEY);
    return { name: s.name, error: e instanceof Error ? e.message : String(e) };
  }
}

export function forgetDroppedMap(): void {
  sessionStorage.removeItem(KEY);
}

/** Слушать перетаскивание файлов на страницу. */
export function listenForMapDrop(): void {
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('drop', async (e) => {
    e.preventDefault();
    const files = [...(e.dataTransfer?.files ?? [])];
    const map = files.find((f) => /\.(tmj|json)$/i.test(f.name));
    if (!map) return;
    const ts: Record<string, string> = {};
    for (const f of files) if (/\.tsj$/i.test(f.name)) ts[f.name] = await f.text();
    const saved: Saved = { name: map.name, map: await map.text(), tilesets: ts };
    sessionStorage.setItem(KEY, JSON.stringify(saved));
    location.reload();
  });
}
