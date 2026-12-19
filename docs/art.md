# Арт

## Стиль
Хай-бит пиксель-арт с ручной покраской, изометрия 3/4, уютная осень.
Палитра: бордовый #b3263a, фиолетовый #6b2a86, бирюзовый #1f7f7a, охра #d98a2b; трава #6fa646–#7db552; вода #2f8fb3; тёмный контур #22150e.
Интерфейс: тёмное дерево #3d2b1f с золотой рамкой #c9a15c, текст #f3e6c8.

Референсы: `art/source/scene.png` (деревня и река), `art/source/town.png` (площадь).

## Правила для спрайтов
- Персонаж на экране ~60–80 px в высоту. Детали мельче 2–3 px читаются как шум.
- Генерировать на однотонном фоне, по одному объекту, иначе не вырезать.
- Обработка: вырезать фон → уменьшить до целевого размера → урезать палитру до 16–24 цветов без дизеринга → почистить в Aseprite.
- Тайлы земли, дорог и стен лучше рисовать или чистить вручную: Midjourney плохо держит стыки.
- В игре сглаживание выключено (пиксели чёткие).

Готовые спрайты: `art/sprites/knight.png` (70 px), `art/sprites/house.png` (на 3×3 тайла).

## Промпты Midjourney
Для единого стиля добавлять в конец: `--sref <ссылки на art/source> --sw 100`.

Шаблон персонажа:
```
64x64 pixel art game sprite of [персонаж], isometric 3/4 view, simple chunky shapes, low detail, limited 16-color palette, flat shading, bold dark outline, readable silhouette, zoomed out, small character centered, plain flat background --ar 1:1 --v 7 --raw --stylize 50 --no 3d render, realistic, intricate details, texture, scenery
```

Один и тот же герой в разных ракурсах:
```
same character, character turnaround sheet, front, side, back views, idle, walking, attacking poses, hi-bit pixel art, plain neutral background --ar 16:9 --v 7 --oref <url> --ow 100
```

Монстры (линейка):
```
bestiary sheet of cute low-level monsters: purple jelly slime, angry mushroom creature with red cap, giant fluffy rat, little goblin with rusty spoon, isometric 3/4 view, pixel art, limited palette, bold outline, lineup, plain neutral background --ar 16:9 --v 7 --raw --stylize 50
```

Дерево (по одному):
```
single isometric pixel art tree, round fluffy crimson autumn canopy, short brown trunk, bold dark outline, limited 16-color palette, centered, plain flat white background --ar 1:1 --v 7 --raw --stylize 50 --no scenery, grass, other trees
```

Дом:
```
single isometric pixel art cottage, red tiled roof, half-timbered walls, stone base, door on the right side, chimney, bold dark outline, limited palette, centered, plain flat white background --ar 1:1 --v 7 --raw --stylize 75 --no scenery, trees, grass
```

Очаг (ключевой объект поселения):
```
isometric pixel art village hearth, big stone fire pit with warm glowing embers, wooden logs stacked around, cozy autumn, bold dark outline, limited palette, centered, plain flat background --ar 1:1 --v 7 --raw --stylize 75
```

Ледяные твари Хлада:
```
cute frost monsters lineup: icy slime with snowflake eyes, frost wolf made of snow, small ice golem, isometric 3/4 view, pixel art, pale blue and white palette, bold dark outline, plain neutral background --ar 16:9 --v 7 --raw --stylize 50
```
