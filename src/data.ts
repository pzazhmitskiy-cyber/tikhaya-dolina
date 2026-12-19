// Все игровые числа приходят только отсюда — из таблиц data/*.json.
import items from '../data/items.json';
import mobs from '../data/mobs.json';
import recipes from '../data/recipes.json';
import skills from '../data/skills.json';
import balance from '../data/balance.json';
import world from '../data/world.json';
import type { GameData } from './rules/types';

export const gameData = { items, mobs, recipes, skills, balance, world } as unknown as GameData;
