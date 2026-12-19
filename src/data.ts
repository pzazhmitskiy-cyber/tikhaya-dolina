// Все игровые числа приходят только отсюда — из таблиц data/*.json.
import items from '../data/items.json';
import mobs from '../data/mobs.json';
import recipes from '../data/recipes.json';
import skills from '../data/skills.json';
import balance from '../data/balance.json';
import world from '../data/world.json';
// Карта долины из редактора Tiled.
import valleyMap from '../data/maps/valley.tmj?raw';
import valleyTiles from '../data/maps/valley.tsj?raw';
import { parseTiledMap } from './rules/tiled';
import type { GameData } from './rules/types';

/** Наборы тайлов, которые знает игра (по имени файла). */
export const tilesets: Record<string, unknown> = { 'valley.tsj': JSON.parse(valleyTiles) };

export const gameData = {
  items,
  mobs,
  recipes,
  skills,
  balance,
  world,
  map: parseTiledMap(JSON.parse(valleyMap), tilesets),
} as unknown as GameData;
