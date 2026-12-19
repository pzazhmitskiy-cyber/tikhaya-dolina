import type { Game } from '../rules/game';
import { clearSave, readSave, writeSave, SAVE_KEY, type SaveStorage } from '../rules/save';

/** Как часто сохранять сам, в секундах. Техническая настройка, не баланс. */
const AUTOSAVE_S = 5;

/** localStorage, а если браузер его не даёт (приватный режим) — пустышка. */
function browserStore(): SaveStorage | null {
  try {
    const s = window.localStorage;
    s.setItem(SAVE_KEY + ':probe', '1');
    s.removeItem(SAVE_KEY + ':probe');
    return s;
  } catch {
    return null;
  }
}

/**
 * Подключает сохранение к игре: загружает прогресс при старте,
 * сохраняет раз в несколько секунд и при закрытии вкладки.
 * Возвращает функцию «начать заново».
 */
export function setupSaving(game: Game): { restart: () => void } {
  const store = browserStore();
  if (!store) {
    game.log('Браузер не даёт сохранять: прогресс пропадёт при перезагрузке.', 'bad');
    return { restart: () => location.reload() };
  }

  const res = readSave(store, game);
  if (res.ok) {
    game.log('С возвращением! Прогресс восстановлен.', 'sys');
    if (res.notes.length) console.info('Сохранение поправлено:', res.notes);
  } else if (res.reason !== 'empty') {
    // Не выбрасываем непонятное сохранение молча: откладываем копию.
    const old = store.getItem(SAVE_KEY);
    if (old !== null) store.setItem(SAVE_KEY + ':backup', old);
    game.log('Старое сохранение не подошло к этой версии игры. Начинаем заново.', 'bad');
  }

  let enabled = true;
  const save = () => {
    if (!enabled) return;
    try {
      writeSave(store, game);
    } catch {
      /* место кончилось и т. п. — попробуем в следующий раз */
    }
  };
  setInterval(save, AUTOSAVE_S * 1000);
  addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') save();
  });

  return {
    restart: () => {
      enabled = false;
      clearSave(store);
      location.reload();
    },
  };
}
