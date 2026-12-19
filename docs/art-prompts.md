# Промпты Midjourney для графики

Готовые промпты: копировать целиком и вставлять в Midjourney. Стиль и правила упрощения — в `docs/art.md`.

## Стиль
Low poly с плоской заливкой граней, изометрия 3/4, осенняя палитра (бордовый, бирюзовый, охра, тёмно-синий). Образцы: `art/source/colonist.png` и `art/source/diorama.png`.

## Как пользоваться
- **Один промпт — один объект** на белом фоне, чтобы легко вырезать.
- **Единый стиль.** В каждом промпте стоит `--sref` на оба образца (`--sw 80`). Если выходит слишком похоже на колониста или диораму, снизьте до `--sw 50`. Ссылки начнут работать, когда этот PR сольют в main; до этого загрузите две картинки в Midjourney и подставьте свои ссылки.
- **Упрощение.** В конце каждого промпта `--no`-список убирает текстуры, торчащую траву и мелочи. Если деталей всё равно много, добавьте в начало `minimalist` и поставьте `--stylize 0`.
- **Тот же колонист.** В промптах героя уже стоит `--oref` на `colonist.png`, так держатся лицо, пропорции и цвета.
- **Светлые объекты.** Если белый фон сливается с объектом, замените `plain flat solid white background` на `plain flat solid dark teal background`.
- **Листы частей и брони** Midjourney делает неточно: это образец, резать и подгонять части лучше вручную (см. `docs/art.md`).

Размеры в игре: герой и NPC ~60–80 px в высоту, дом на 3×3 тайла, иконка 32×32, тайл земли 2:1 (ромб).


## 1. Герой-колонист

Основа — `colonist.png`: бордовый капюшон и короткий плащ до пояса, бирюзовый шарф, охристая туника, тёмные штаны, коричневые сапоги, топор.

**Колонист, вид спереди**
```
a young colonist settler, burgundy hood, teal scarf, short burgundy cloak to the waist, ochre tunic, dark trousers, brown boots, holding an iron hatchet, standing idle, front view, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --oref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png --ow 100 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Колонист, вид сбоку**
```
a young colonist settler, burgundy hood, teal scarf, short burgundy cloak to the waist, ochre tunic, dark trousers, brown boots, holding an iron hatchet, standing idle, side view, profile facing right, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --oref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png --ow 100 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Колонист, вид сзади**
```
a young colonist settler, burgundy hood, teal scarf, short burgundy cloak to the waist, ochre tunic, dark trousers, brown boots, holding an iron hatchet, standing idle, back view, facing away, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --oref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png --ow 100 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Колонист, лист ракурсов**
```
character turnaround sheet of a young colonist settler, burgundy hood, teal scarf, short burgundy cloak to the waist, ochre tunic, dark trousers, brown boots, front view, side view and back view in a row, same character, same proportions, each item isolated with space between, no overlap, front view, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --oref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png --ow 100 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Колонист, позы (идёт, бьёт, рубит, лежит)**
```
pose sheet of a young colonist settler, burgundy hood, teal scarf, short burgundy cloak to the waist, ochre tunic, dark trousers, brown boots, row of poses: walking, sword swing, chopping with a hatchet, mining with a pickaxe, blocking with a shield, lying knocked out, same character, each item isolated with space between, no overlap, front view, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --oref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png --ow 100 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```


## 2. Части тела и броня для скелетной анимации

Базовое тело одно для всех, броня — слоями поверх, по слотам снаряжения. Каждый лист — в одном ракурсе; для бока и спины замените `front view` на `side view` или `back view`.

**Базовое тело, части (спереди)**
```
character parts sheet for 2D cutout skeletal animation, the same simple colonist body split into separate parts laid out apart: head without hair, torso, pelvis, upper arm, forearm, hand, thigh, shin, foot, plain dark navy underclothes, no armor, each item isolated with space between, no overlap, front view, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --oref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png --ow 100 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Голова: волосы и лица**
```
sheet of separate heads for a 2D cutout game character, same head shape, different simple hairstyles and faces: short brown hair, red braid, bald with beard, blond bob, gray old man, front view, each item isolated with space between, no overlap, front view, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Голова: шапки и шлемы**
```
equipment sheet of separate headgear for a 2D cutout game character: burgundy hood, wool cap, straw hat, leather cap, round iron helmet with visor, iron helmet with burgundy plume, each item isolated with space between, no overlap, front view, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Тело: одежда и доспехи**
```
equipment sheet of separate torso pieces for a 2D cutout game character, each split into torso and two sleeves: ochre tunic, teal shirt, leather vest, chainmail shirt, iron plate chest armor, each item isolated with space between, no overlap, front view, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Тело: плащи**
```
equipment sheet of separate cloaks for a 2D cutout game character: short burgundy cloak to the waist, long teal travel cloak, purple mantle with gold clasp, each item isolated with space between, no overlap, front view, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Ноги и обувь**
```
equipment sheet of separate leg pieces for a 2D cutout game character, each split into thigh, shin and foot: dark trousers, leather trousers, iron greaves, brown boots, iron boots, each item isolated with space between, no overlap, front view, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Оружие и инструменты**
```
equipment sheet of separate hand-held items for a 2D game character, all at the same scale, pointing up: short iron sword, long iron sword with brass guard, iron hatchet, iron pickaxe, wooden staff, each item isolated with space between, no overlap, front view, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Щиты**
```
equipment sheet of separate shields for a 2D game character, all at the same scale: round wooden plank shield, round wooden shield with iron bands and boss, kite shield painted burgundy and teal, each item isolated with space between, no overlap, front view, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```


## 3. Колонисты (варианты внешности игрока)

Игроки — колонисты первой волны, без классов. Это просто разные лица и одежда, снаряжение потом рисуется отдельно.

**Колонист в простой одежде**
```
a young colonist settler in a plain ochre linen shirt, brown trousers, leather boots and a burgundy hooded cloak, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Колонистка в простой одежде**
```
a young female colonist settler with a braid, teal dress with ochre apron, leather boots, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Колонист-лесоруб**
```
a bearded stocky lumberjack colonist in a burgundy shirt and wool cap, iron hatchet on his shoulder, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Колонистка-травница**
```
a cheerful herbalist colonist girl in a purple shawl and straw hat, wicker basket of red herbs, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```


## 4. NPC Первого Причала

Имена и роли из черновика лора (`docs/lore.md` на ветке `leagues`). Если лор поменяется, поменяйте описание, стиль останется.

**Губернатор Эдмунд Карр (ратуша)**
```
a tired middle-aged colonial governor, gray sideburns, burgundy coat with gold buttons, tricorn hat, holding a rolled royal decree, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Капитан Мэйв Солонка (корабль)**
```
a weathered cheerful female ship captain, teal long coat, burgundy bandana, tricorn hat with a feather, spyglass in hand, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Агент Тобиас Грош (торговец)**
```
a plump smiling merchant in a purple waistcoat and ochre shirt, round spectacles, coin purse and ledger book, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Сестра Ирма (лекарь, часовня)**
```
a kind elderly nun healer in a teal and cream habit, holding a lantern and a book of letters, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Сыч (старый картограф)**
```
an eccentric old cartographer with wild white hair and a big owl-like pair of goggles, patched purple robe, rolled maps under his arm, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Кузнец (учитель кузнечного дела)**
```
a burly blacksmith with a short red beard, leather apron, rolled up sleeves, holding a hammer and tongs, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Плотник (учитель плотничества)**
```
a lanky carpenter with a pencil behind the ear, ochre tunic, tool belt with a saw and a mallet, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Алхимик (учитель алхимии)**
```
a young alchemist in a teal robe with many pouches, round glasses, holding a bubbling purple potion flask, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```


## 5. Коренные народы

**Листвянин (лесной народ)**
```
a slender forest folk native, bark-brown skin, long hair braided with autumn leaves, cloak of red maple leaves, carved wooden staff, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Старейшина Шепчущая Ольха**
```
an ancient forest folk elder woman, hair like dry golden leaves, robe of moss and bark, amber pendant, gnarled staff, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Каменник (горный клан)**
```
a short stocky mountain clan miner, gray stony skin, big blocky beard, iron helmet with a candle, big pickaxe, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Вождь Грумм Тяжёлая Рука**
```
a huge stocky mountain clan chieftain, gray stony skin, big blocky beard with iron rings, one enormous stone gauntlet, fur mantle, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```


## 6. Монстры

Сейчас в игре: слизень (`slime`) и огненный слизень (`fire_slime`). По лору — болотный и янтарный студни.

**Слизень / болотный студень**
```
a cute round swamp jelly slime monster, translucent murky teal-green jelly, two big dumb eyes, idle bounce, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Огненный слизень / янтарный студень**
```
a cute angry amber jelly slime monster, glowing orange amber jelly with warm inner light, small ember sparks, frowning eyes, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Слизни, лист анимаций**
```
sprite sheet of a cute round teal jelly slime monster, row of frames: idle, squash, jump up, land, attack lunge, splat defeated, same creature, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

На будущее (по лору: волки и медведи у Смолокурни и Медвежьего Брода, разбойники):

**Лесной волк**
```
a scruffy autumn forest wolf, rusty orange fur with darker back, yellow eyes, low growling stance, side view facing right, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Бурый медведь**
```
a big fluffy brown bear with a cozy round shape, standing on four legs, grumpy face, side view facing right, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```

**Разбойник-беглец**
```
a ragged runaway bandit in a purple hood and burgundy scarf over his face, rusty cleaver, facing the viewer, simple game character, full body, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 2:3 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo, backpack, straps, belts, torn edges
```


## 7. Здания

Дом в игре занимает 3×3 тайла. Вход во всех постройках — справа. Стены и крыши гладкие, без рисунка досок и черепицы.

**Дом колониста**
```
single isometric low poly colonist cottage, red roof, timber walls, stone base, wooden door, small chimney with smoke, entrance on the right side, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Ратуша губернатора**
```
single isometric low poly colonial town hall, two stories, stone ground floor, timber upper floor, burgundy roof with a small bell tower, royal teal banner over the door, entrance on the right side, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Кузница**
```
single isometric low poly blacksmith forge building, stone walls, open front with a glowing furnace inside, anvil under a wooden awning, tall stone chimney, entrance on the right side, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Мастерская плотника**
```
single isometric low poly carpenter workshop, wooden barn-like building, open side with a sawhorse, stacked planks against the wall, ochre roof, entrance on the right side, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Хижина алхимика**
```
single isometric low poly alchemist hut, crooked purple roof, round window glowing teal, drying herb bundles under the eaves, small bubbling cauldron by the door, entrance on the right side, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Лавка торговца**
```
single isometric low poly market stall, wooden counter with crates, sacks and barrels, striped burgundy and ochre awning, entrance on the right side, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Склад**
```
single isometric low poly colonial wooden warehouse, wide double doors, barrels and crates stacked outside, dark teal roof, entrance on the right side, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Часовня**
```
single isometric low poly small stone chapel, pointed roof with a little bell, round stained glass window in purple and teal, lantern by the door, entrance on the right side, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Будка картографа**
```
single isometric low poly tiny wooden booth by a gate, a big painted map pinned on the side, spyglass on the roof, crooked chimney, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Причал (кусок пристани)**
```
single isometric low poly wooden pier segment on stilts, weathered planks, rope posts, a lantern pole, coil of rope, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Маяк**
```
single isometric low poly small stone lighthouse with a red and cream striped top and warm light, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Частокол (секция стены)**
```
single isometric low poly palisade wall segment, sharpened log stakes tied with rope, straight diagonal piece, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Ворота частокола**
```
single isometric low poly palisade gate, two wooden doors between log towers, small lantern on top, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Галеон «Королевская милость»**
```
single isometric low poly cozy cartoon galleon ship, three masts, burgundy and cream sails with a royal crest, teal hull trim, side view three-quarters, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```


## 8. Предметы обстановки и станки

**Наковальня**
```
single isometric low poly iron anvil on a tree stump, hammer leaning on it, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Плавильная печь**
```
single isometric low poly small stone smelting furnace, glowing orange mouth, bellows on the side, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Верстак плотника**
```
single isometric low poly carpenter workbench, saw, mallet and wood shavings on top, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Котёл алхимика**
```
single isometric low poly alchemy cauldron on a small fire, bubbling teal liquid, glass flasks beside it, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Сундук**
```
single isometric low poly wooden chest with iron bands and a brass lock, closed, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Бочки и ящики**
```
single isometric low poly small pile of two barrels and a wooden crate, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Колодец**
```
single isometric low poly stone well with a little wooden roof and a bucket, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Указатель**
```
single isometric low poly wooden signpost with three blank arrow boards, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Доска объявлений**
```
single isometric low poly wooden notice board with pinned blank papers and a small roof, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Костёр форпоста**
```
single isometric low poly campfire in a ring of stones, warm flames, logs stacked nearby, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Фонарь на столбе**
```
single isometric low poly wooden lamp post with a warm glowing lantern, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```


## 9. Деревья и природа

Крона — крупные грани, как у дерева на `diorama.png`. Без торчащей травы у корней.

**Дерево, красная крона**
```
single isometric low poly tree, round fluffy crimson red autumn canopy, short brown trunk, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Дерево, золотая крона (Золотой лес)**
```
single isometric low poly tree, round fluffy golden ochre autumn canopy, short brown trunk, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Дерево, оранжевая крона**
```
single isometric low poly tree, round fluffy bright orange autumn canopy, short brown trunk, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Дерево, фиолетовая крона**
```
single isometric low poly tree, round fluffy plum purple autumn canopy, short brown trunk, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Дерево, бирюзовая крона**
```
single isometric low poly tree, round fluffy deep teal autumn canopy, short brown trunk, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Ель**
```
single isometric low poly dark teal fir tree, layered chunky branches, small trunk, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Берёза с золотой листвой**
```
single isometric low poly slender birch tree, white trunk with black marks, sparse golden leaves, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Сухое болотное дерево (Туманная топь)**
```
single isometric low poly crooked dead swamp tree, twisted dark branches, hanging gray moss, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Куст**
```
single isometric low poly round autumn bush, burgundy and orange leaves, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Пень**
```
single isometric low poly tree stump with visible rings and a small mushroom, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Валун**
```
single isometric low poly large mossy gray boulder, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Камыши и кочка (Туманная топь)**
```
single isometric low poly clump of swamp reeds and cattails on a small mossy hummock, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Грибы**
```
single isometric low poly cluster of three cute mushrooms with burgundy caps and cream spots, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Цветы луга (Травяной луг)**
```
single isometric low poly small patch of meadow flowers, purple, ochre and cream blossoms, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```


## 10. Ресурсы на карте

**Железная жила (Каменистый склон)**
```
single isometric low poly gray rock outcrop with rusty orange iron ore veins and a few shiny nuggets, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Истощённая жила**
```
single isometric low poly cracked gray rock outcrop, broken and empty, pebbles around, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Кровохлёбка (куст травы)**
```
single isometric low poly herb plant, bloodwort with dark burgundy round flower heads on thin green stems, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```

**Срубленное дерево (брёвна на земле)**
```
single isometric low poly small pile of three cut logs with bark, low poly flat-shaded stylized game art, large flat color blocks, simple clean shapes, minimal details, readable silhouette at small size, isometric 3/4 view, cozy autumn fantasy, palette of burgundy, teal, ochre and dark navy, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no scenery, ground, grass blades, cast shadow, textures, wood grain, cobblestones, bricks, clutter, tiny ornaments, text, labels, realistic, photo
```


## 11. Иконки предметов (32×32)

По одному предмету из `data/items.json`. Генерировать крупно, уменьшать до 32×32: форма должна читаться и в маленьком размере.

**Брёвна**
```
inventory icon of three stacked wooden logs with bark, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Доски**
```
inventory icon of a small stack of three planed wooden boards, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Железная руда**
```
inventory icon of a chunk of gray rock with rusty orange iron ore, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Железный слиток**
```
inventory icon of a single iron ingot bar, steel gray with a light highlight, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Кровохлёбка**
```
inventory icon of a bundle of bloodwort herb with dark burgundy round flower heads tied with string, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Слизь**
```
inventory icon of a blob of teal jelly slime in a small glass jar, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Зелье лечения**
```
inventory icon of a small round glass potion bottle with red liquid and a cork, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Большое зелье лечения**
```
inventory icon of a large round glass potion bottle with deep burgundy glowing liquid, cork tied with gold string, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Короткий меч**
```
inventory icon of a short iron sword with a brown leather grip, diagonal, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Длинный меч**
```
inventory icon of a long iron sword with a brass crossguard, diagonal, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Топор**
```
inventory icon of an iron hatchet with a wooden handle, diagonal, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Кирка**
```
inventory icon of an iron pickaxe with a wooden handle, diagonal, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Деревянный щит**
```
inventory icon of a round wooden shield made of planks, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Окованный щит**
```
inventory icon of a round wooden shield with iron bands and a central iron boss, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Железный шлем**
```
inventory icon of a round steel helmet with a visor, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Кольчуга**
```
inventory icon of a chainmail shirt, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Железные сапоги**
```
inventory icon of a pair of iron armored boots, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Золото (монеты)**
```
inventory icon of a small pile of gold coins, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```

**Грамота на участок**
```
inventory icon of a rolled parchment land charter with a burgundy wax seal, low poly flat-shaded stylized game art, large flat color blocks, very simple chunky shape, slight 3/4 angle, palette of burgundy, teal, ochre and dark navy, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, frame, border, hand, textures, tiny details, realistic, photo
```


## 12. Тайлы земли

Ромб 2:1, ровный цвет с парой крупных граней. Это образец цвета; итоговые тайлы со стыками чистить вручную.

**Трава**
```
single isometric 2:1 diamond ground tile of autumn grass, olive green #6fa646 with a few fallen orange leaves, flat top surface only, no side walls, low poly flat-shaded, one main color with a few large soft facets, no texture pattern, no objects, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 0 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no grass blades, stones, planks pattern, cliff, island edge, characters, text, realistic
```

**Луг (Травяной луг)**
```
single isometric 2:1 diamond ground tile of lush meadow grass #7db552 with tiny flowers, flat top surface only, no side walls, low poly flat-shaded, one main color with a few large soft facets, no texture pattern, no objects, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 0 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no grass blades, stones, planks pattern, cliff, island edge, characters, text, realistic
```

**Тропа**
```
single isometric 2:1 diamond ground tile of packed brown dirt path with small pebbles, flat top surface only, no side walls, low poly flat-shaded, one main color with a few large soft facets, no texture pattern, no objects, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 0 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no grass blades, stones, planks pattern, cliff, island edge, characters, text, realistic
```

**Песок (берег)**
```
single isometric 2:1 diamond ground tile of warm sand beach, flat top surface only, no side walls, low poly flat-shaded, one main color with a few large soft facets, no texture pattern, no objects, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 0 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no grass blades, stones, planks pattern, cliff, island edge, characters, text, realistic
```

**Вода**
```
single isometric 2:1 diamond ground tile of calm teal blue water #2f8fb3 with small light ripples, flat top surface only, no side walls, low poly flat-shaded, one main color with a few large soft facets, no texture pattern, no objects, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 0 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no grass blades, stones, planks pattern, cliff, island edge, characters, text, realistic
```

**Болото (Туманная топь)**
```
single isometric 2:1 diamond ground tile of murky swamp mud with dark green puddles, flat top surface only, no side walls, low poly flat-shaded, one main color with a few large soft facets, no texture pattern, no objects, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 0 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no grass blades, stones, planks pattern, cliff, island edge, characters, text, realistic
```

**Камень (Каменистый склон)**
```
single isometric 2:1 diamond ground tile of rocky gray stone ground with cracks, flat top surface only, no side walls, low poly flat-shaded, one main color with a few large soft facets, no texture pattern, no objects, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 0 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no grass blades, stones, planks pattern, cliff, island edge, characters, text, realistic
```

**Мостовая (площадь Причала)**
```
single isometric 2:1 diamond ground tile of town square pavement, smooth light stone, flat top surface only, no side walls, low poly flat-shaded, one main color with a few large soft facets, no texture pattern, no objects, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 0 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no grass blades, stones, planks pattern, cliff, island edge, characters, text, realistic
```

**Доски моста и причала**
```
single isometric 2:1 diamond ground tile of wooden bridge deck, smooth light brown, flat top surface only, no side walls, low poly flat-shaded, one main color with a few large soft facets, no texture pattern, no objects, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 0 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no grass blades, stones, planks pattern, cliff, island edge, characters, text, realistic
```


## 13. Интерфейс

**Рамка окна**
```
empty rectangular window panel frame, ornate corners, game UI asset, simple flat stylized, dark wood #3d2b1f with gold trim #c9a15c, cream #f3e6c8 accents, large flat shapes, clean edges, low poly facets, flat front view, single element, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, letters, numbers, characters, scenery, ornate filigree, realistic, photo
```

**Кнопка**
```
empty rectangular button, three states side by side: normal, hover, pressed, game UI asset, simple flat stylized, dark wood #3d2b1f with gold trim #c9a15c, cream #f3e6c8 accents, large flat shapes, clean edges, low poly facets, flat front view, single element, centered, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, letters, numbers, characters, scenery, ornate filigree, realistic, photo
```

**Ячейка инвентаря**
```
empty square inventory slot, inset dark wood, gold corner rivets, game UI asset, simple flat stylized, dark wood #3d2b1f with gold trim #c9a15c, cream #f3e6c8 accents, large flat shapes, clean edges, low poly facets, flat front view, single element, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, letters, numbers, characters, scenery, ornate filigree, realistic, photo
```

**Полоски здоровья и выносливости**
```
set of empty horizontal bars: health bar with burgundy fill, stamina bar with teal fill, ornate gold end caps, game UI asset, simple flat stylized, dark wood #3d2b1f with gold trim #c9a15c, cream #f3e6c8 accents, large flat shapes, clean edges, low poly facets, flat front view, single element, centered, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, letters, numbers, characters, scenery, ornate filigree, realistic, photo
```

**Свиток журнала**
```
open parchment scroll panel for a message log, rolled wooden ends, game UI asset, simple flat stylized, dark wood #3d2b1f with gold trim #c9a15c, cream #f3e6c8 accents, large flat shapes, clean edges, low poly facets, flat front view, single element, centered, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, letters, numbers, characters, scenery, ornate filigree, realistic, photo
```

**Курсор и рука**
```
set of small game cursors: gauntlet pointing hand, sword attack cursor, hatchet cursor, pickaxe cursor, game UI asset, simple flat stylized, dark wood #3d2b1f with gold trim #c9a15c, cream #f3e6c8 accents, large flat shapes, clean edges, low poly facets, flat front view, single element, centered, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, letters, numbers, characters, scenery, ornate filigree, realistic, photo
```

**Иконки навыков (лист)**
```
sheet of 8 round skill icons in gold rims: sword, shield, pickaxe, hatchet, herb leaf, anvil and hammer, saw, potion flask, game UI asset, simple flat stylized, dark wood #3d2b1f with gold trim #c9a15c, cream #f3e6c8 accents, large flat shapes, clean edges, low poly facets, flat front view, single element, centered, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, letters, numbers, characters, scenery, ornate filigree, realistic, photo
```

**Рамка мини-карты**
```
round minimap frame with a compass rose on top, game UI asset, simple flat stylized, dark wood #3d2b1f with gold trim #c9a15c, cream #f3e6c8 accents, large flat shapes, clean edges, low poly facets, flat front view, single element, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 25 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no text, letters, numbers, characters, scenery, ornate filigree, realistic, photo
```


## 14. Концепты зон (для настроения, не для вырезания)

Сплошной мир без краёв-«островов», камера близко, мало объектов. Удачные картинки можно добавить в `--sref`.

**Первый Причал**
```
simple low poly isometric game scene, a small colonial harbor at a river mouth, a wooden pier with a moored sailing ship, two timber cottages with red roofs, a small town hall, one market stall, flat stone square, two autumn maple trees, the hooded colonist with a teal scarf walking on the square, continuous world without edges, few objects, lots of empty space, large flat color areas, no textures, simple geometric shapes, minimal details, clean readable game art, isometric 3/4 top-down view, close camera, soft warm light, palette of burgundy, teal, ochre and dark navy --ar 16:9 --v 7 --raw --stylize 0 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no floating island, cliff edge, grass blades, cobblestones, planks texture, bricks, clutter, text, UI, realistic, photo
```

**Золотой лес**
```
simple low poly isometric game scene, a dense golden autumn forest, ochre and orange canopies, a narrow dirt path, sunbeams, continuous world without edges, few objects, lots of empty space, large flat color areas, no textures, simple geometric shapes, minimal details, clean readable game art, isometric 3/4 top-down view, close camera, soft warm light, palette of burgundy, teal, ochre and dark navy --ar 16:9 --v 7 --raw --stylize 0 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no floating island, cliff edge, grass blades, cobblestones, planks texture, bricks, clutter, text, UI, realistic, photo
```

**Туманная топь**
```
simple low poly isometric game scene, a misty swamp, crooked dead trees, reeds, dark water, teal jelly slimes, continuous world without edges, few objects, lots of empty space, large flat color areas, no textures, simple geometric shapes, minimal details, clean readable game art, isometric 3/4 top-down view, close camera, soft warm light, palette of burgundy, teal, ochre and dark navy --ar 16:9 --v 7 --raw --stylize 0 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no floating island, cliff edge, grass blades, cobblestones, planks texture, bricks, clutter, text, UI, realistic, photo
```

**Травяной луг**
```
simple low poly isometric game scene, a wide grassy meadow with flowers and a few lone trees, gentle hills, continuous world without edges, few objects, lots of empty space, large flat color areas, no textures, simple geometric shapes, minimal details, clean readable game art, isometric 3/4 top-down view, close camera, soft warm light, palette of burgundy, teal, ochre and dark navy --ar 16:9 --v 7 --raw --stylize 0 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no floating island, cliff edge, grass blades, cobblestones, planks texture, bricks, clutter, text, UI, realistic, photo
```

**Каменистый склон**
```
simple low poly isometric game scene, a rocky hillside across a wooden bridge, gray boulders with rusty iron ore veins, fir trees, a small mine entrance, continuous world without edges, few objects, lots of empty space, large flat color areas, no textures, simple geometric shapes, minimal details, clean readable game art, isometric 3/4 top-down view, close camera, soft warm light, palette of burgundy, teal, ochre and dark navy --ar 16:9 --v 7 --raw --stylize 0 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/colonist.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/diorama.png --sw 80 --no floating island, cliff edge, grass blades, cobblestones, planks texture, bricks, clutter, text, UI, realistic, photo
```
