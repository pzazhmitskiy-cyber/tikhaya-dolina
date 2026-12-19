import Phaser from 'phaser';
import { gameData } from './data';
import { Game } from './rules/game';
import { WorldScene } from './client/WorldScene';
import { Hud } from './client/hud';
import { droppedMap, listenForMapDrop } from './client/mapFile';
import { setupSaving } from './client/saving';

async function start() {
  // Ждём шрифт, чтобы подписи над героями сразу были красивыми.
  try {
    await Promise.race([document.fonts.load('700 12px "Alegreya Sans"'), new Promise((r) => setTimeout(r, 1500))]);
  } catch {
    /* без шрифта тоже играем */
  }
  // Карта, перетащенная из Tiled на страницу, заменяет обычную до закрытия вкладки.
  const dropped = droppedMap();
  const data = dropped && 'map' in dropped ? { ...gameData, map: dropped.map } : gameData;
  listenForMapDrop();
  const game = new Game(data);
  // Для автопроверок в режиме разработки.
  if (import.meta.env.DEV) (window as unknown as { game: Game }).game = game;
  game.log('Добро пожаловать в Тихую долину.', 'sys');
  game.log('Нарубите брёвен на щит, а слизь пустите на зелья.', 'sys');
  if (dropped && 'map' in dropped) game.log(`Карта из файла «${dropped.name}». Обычная вернётся, если закрыть вкладку.`, 'good');
  if (dropped && 'error' in dropped) game.log(`Карта «${dropped.name}» не загрузилась: ${dropped.error}`, 'bad');
  const saving = setupSaving(game);
  const hud = new Hud(game, saving.restart);
  hud.onEvents(game.drainEvents());
  hud.update();

  new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    pixelArt: true,
    backgroundColor: '#1b2a2e',
    scale: { mode: Phaser.Scale.RESIZE, width: '100%', height: '100%' },
    scene: new WorldScene(game, (events) => {
      hud.onEvents(events);
      hud.update();
    }),
  });
}

start();
