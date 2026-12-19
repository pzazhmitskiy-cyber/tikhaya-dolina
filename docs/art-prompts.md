# Промпты Midjourney для графики

Готовые промпты: копировать целиком и вставлять в Midjourney. Стиль и правила обработки — в `docs/art.md`, здесь только сами промпты.

## Как пользоваться
- **Один промпт — один объект.** Все промпты просят белый однотонный фон, чтобы объект легко вырезать.
- **Единый стиль.** В каждом промпте уже стоит `--sref` на наши референсы (рыцарь и площадь из `art/source/`) с силой `--sw 100`. Если картинки выходят слишком похожими на референс, снизьте до `--sw 60`.
- **Светлые объекты** (сталь, кости, лёд): если белый фон сливается с объектом, замените в промпте `plain flat solid white background` на `plain flat solid dark teal background`.
- **Тот же персонаж в других ракурсах:** выберите удачного рыцаря, нажмите на него и добавьте в конец `--oref <ссылка на картинку> --ow 100`. Так держится лицо, доспех и цвета.
- **Иконки** генерируются крупно, а потом уменьшаются до 32×32. Мелкие детали пропадут, поэтому промпты просят простую форму.
- **Тайлы земли** Midjourney делает с плохими стыками. Используйте их как образец цвета и фактуры, а финальный тайл чистите вручную (см. `docs/art.md`).
- После генерации: вырезать фон → уменьшить до размера → урезать палитру до 16–24 цветов → почистить в Aseprite.

Размеры в игре: герой и NPC ~60–80 px в высоту, дом на 3×3 тайла, иконка 32×32, тайл земли 2:1 (ромб).

## 0. Референсы стиля (сначала выбрать стиль)

Без `--sref`: эти промпты как раз нужны, чтобы сделать новые референсы. Для каждого стиля пара: колонист и кусок Первого Причала. Удачную пару кладём в `art/source/` вместо `knight.png` и `town.png`, и все промпты ниже подхватят новый стиль.

### 1. Хай-бит пиксель-арт (как сейчас, но чище)
**Колонист**
```
a young colonist settler in a burgundy hooded cloak, ochre linen shirt, teal scarf, leather boots, iron hatchet on the shoulder, travel satchel, full body, standing, isometric 3/4 top-down view, cozy autumn fantasy, palette of burgundy, purple, teal and ochre, readable silhouette, plain flat solid white background, hi-bit pixel art, crisp pixels, flat shading, bold dark brown outline, limited 24-color palette, no dithering --ar 1:1 --v 7 --raw --stylize 50 --no scenery, text, realistic, photo
```
**Первый Причал**
```
a small colonial harbor village at a river mouth in an endless autumn, wooden pier with a moored galleon, half-timbered cottages with red tiled roofs, a stone town hall with a bell tower, striped market stalls, cobblestone square, golden and crimson maple trees, teal river, isometric 3/4 top-down view, cozy autumn fantasy, palette of burgundy, purple, teal and ochre, hi-bit pixel art, crisp pixels, flat shading, bold dark brown outline, limited 24-color palette, no dithering --ar 16:9 --v 7 --raw --stylize 50 --no text, letters, realistic, photo
```

### 2. Ретро-пиксель 16 бит (крупнее пиксель, проще)
**Колонист**
```
a young colonist settler in a burgundy hooded cloak, ochre linen shirt, teal scarf, leather boots, iron hatchet on the shoulder, travel satchel, full body, standing, isometric 3/4 top-down view, cozy autumn fantasy, palette of burgundy, purple, teal and ochre, readable silhouette, plain flat solid white background, 16-bit retro pixel art, chunky large pixels, very simple shapes, limited 16-color palette, bold dark outline --ar 1:1 --v 7 --raw --stylize 30 --no scenery, text, realistic, photo
```
**Первый Причал**
```
a small colonial harbor village at a river mouth in an endless autumn, wooden pier with a moored galleon, half-timbered cottages with red tiled roofs, a stone town hall with a bell tower, striped market stalls, cobblestone square, golden and crimson maple trees, teal river, isometric 3/4 top-down view, cozy autumn fantasy, palette of burgundy, purple, teal and ochre, 16-bit retro pixel art, chunky large pixels, very simple shapes, limited 16-color palette, bold dark outline --ar 16:9 --v 7 --raw --stylize 30 --no text, letters, realistic, photo
```

### 3. Рисованный мультяшный (ручная покраска)
**Колонист**
```
a young colonist settler in a burgundy hooded cloak, ochre linen shirt, teal scarf, leather boots, iron hatchet on the shoulder, travel satchel, full body, standing, isometric 3/4 top-down view, cozy autumn fantasy, palette of burgundy, purple, teal and ochre, readable silhouette, plain flat solid white background, hand-painted stylized cartoon game art, painterly brush texture, chunky exaggerated proportions, warm rim light, soft dark outline --ar 1:1 --v 7 --stylize 150 --no scenery, text, realistic, photo
```
**Первый Причал**
```
a small colonial harbor village at a river mouth in an endless autumn, wooden pier with a moored galleon, half-timbered cottages with red tiled roofs, a stone town hall with a bell tower, striped market stalls, cobblestone square, golden and crimson maple trees, teal river, isometric 3/4 top-down view, cozy autumn fantasy, palette of burgundy, purple, teal and ochre, hand-painted stylized cartoon game art, painterly brush texture, chunky exaggerated proportions, warm rim light, soft dark outline --ar 16:9 --v 7 --stylize 150 --no text, letters, realistic, photo
```

### 4. Плоский cel-shading с толстым контуром
**Колонист**
```
a young colonist settler in a burgundy hooded cloak, ochre linen shirt, teal scarf, leather boots, iron hatchet on the shoulder, travel satchel, full body, standing, isometric 3/4 top-down view, cozy autumn fantasy, palette of burgundy, purple, teal and ochre, readable silhouette, plain flat solid white background, flat cel-shaded cartoon game art, clean vector-like shapes, two-tone shading, thick dark outline, bright cozy colors --ar 1:1 --v 7 --stylize 100 --no scenery, text, realistic, photo
```
**Первый Причал**
```
a small colonial harbor village at a river mouth in an endless autumn, wooden pier with a moored galleon, half-timbered cottages with red tiled roofs, a stone town hall with a bell tower, striped market stalls, cobblestone square, golden and crimson maple trees, teal river, isometric 3/4 top-down view, cozy autumn fantasy, palette of burgundy, purple, teal and ochre, flat cel-shaded cartoon game art, clean vector-like shapes, two-tone shading, thick dark outline, bright cozy colors --ar 16:9 --v 7 --stylize 100 --no text, letters, realistic, photo
```

### 5. Мягкая акварель, как книжка-сказка
**Колонист**
```
a young colonist settler in a burgundy hooded cloak, ochre linen shirt, teal scarf, leather boots, iron hatchet on the shoulder, travel satchel, full body, standing, isometric 3/4 top-down view, cozy autumn fantasy, palette of burgundy, purple, teal and ochre, readable silhouette, plain flat solid white background, soft watercolor storybook illustration, gentle ink linework, paper texture, muted warm colors, cozy and calm --ar 1:1 --v 7 --stylize 200 --no scenery, text, realistic, photo
```
**Первый Причал**
```
a small colonial harbor village at a river mouth in an endless autumn, wooden pier with a moored galleon, half-timbered cottages with red tiled roofs, a stone town hall with a bell tower, striped market stalls, cobblestone square, golden and crimson maple trees, teal river, isometric 3/4 top-down view, cozy autumn fantasy, palette of burgundy, purple, teal and ochre, soft watercolor storybook illustration, gentle ink linework, paper texture, muted warm colors, cozy and calm --ar 16:9 --v 7 --stylize 200 --no text, letters, realistic, photo
```

### 6. Игрушечная диорама (мягкое 3D, глина)
**Колонист**
```
a young colonist settler in a burgundy hooded cloak, ochre linen shirt, teal scarf, leather boots, iron hatchet on the shoulder, travel satchel, full body, standing, isometric 3/4 top-down view, cozy autumn fantasy, palette of burgundy, purple, teal and ochre, readable silhouette, plain flat solid white background, cute miniature toy diorama, soft clay and felt look, rounded chunky shapes, soft studio lighting, tilt-shift --ar 1:1 --v 7 --stylize 150 --no scenery, text, realistic, photo
```
**Первый Причал**
```
a small colonial harbor village at a river mouth in an endless autumn, wooden pier with a moored galleon, half-timbered cottages with red tiled roofs, a stone town hall with a bell tower, striped market stalls, cobblestone square, golden and crimson maple trees, teal river, isometric 3/4 top-down view, cozy autumn fantasy, palette of burgundy, purple, teal and ochre, cute miniature toy diorama, soft clay and felt look, rounded chunky shapes, soft studio lighting, tilt-shift --ar 16:9 --v 7 --stylize 150 --no text, letters, realistic, photo
```

## 1. Герой (рыцарь)

Основа — рыцарь из `art/source/knight.png`: шлем с забралом и бордовым плюмажем, бирюзовые наплечники, бордовый шарф, круглый деревянный щит, короткий меч.

**Рыцарь, вид спереди**
```
64x64 pixel art game sprite of a chubby cute knight in a round steel helmet with visor and a big burgundy plume, teal pauldrons with brass rims, burgundy scarf, round wooden shield, short sword, standing idle, facing the viewer, front view, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Рыцарь, вид сбоку**
```
64x64 pixel art game sprite of a chubby cute knight in a round steel helmet with visor and a big burgundy plume, teal pauldrons with brass rims, burgundy scarf, round wooden shield, short sword, standing idle, side view, facing right, profile, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Рыцарь, вид сзади**
```
64x64 pixel art game sprite of a chubby cute knight in a round steel helmet with visor and a big burgundy plume, teal pauldrons with brass rims, burgundy scarf, round wooden shield, short sword, standing idle, back view, facing away from the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Рыцарь, лист ракурсов (спереди, сбоку, сзади)**
```
character turnaround sheet of a chubby cute knight in a round steel helmet with visor and a big burgundy plume, teal pauldrons with brass rims, burgundy scarf, round wooden shield, short sword, front, side and back views in a row, same character, same proportions, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Рыцарь, лист анимаций (стоит, идёт, бьёт)**
```
sprite sheet of a chubby cute knight in a round steel helmet with visor and a big burgundy plume, teal pauldrons with brass rims, burgundy scarf, round wooden shield, short sword, isometric 3/4 view facing down-right, row of poses: idle, walking step 1, walking step 2, sword swing wind-up, sword swing hit, blocking with shield, same character, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Рыцарь с топором (рубка леса)**
```
64x64 pixel art game sprite of a chubby cute knight in a round steel helmet with visor and a big burgundy plume, teal pauldrons with brass rims, burgundy scarf, round wooden shield, swinging an iron hatchet, chopping pose, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Рыцарь с киркой (горное дело)**
```
64x64 pixel art game sprite of a chubby cute knight in a round steel helmet with visor and a big burgundy plume, teal pauldrons with brass rims, burgundy scarf, round wooden shield, swinging an iron pickaxe, mining pose, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Рыцарь лежит без сознания (смерть)**
```
64x64 pixel art game sprite of a chubby cute knight in a round steel helmet with visor and a big burgundy plume, teal pauldrons with brass rims, burgundy scarf, round wooden shield, short sword, lying on his back knocked out, little dizzy stars above the helmet, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```


## 2. Колонисты (варианты внешности игрока)

Игроки — колонисты первой волны, без классов. Это просто разные лица и одежда, снаряжение потом рисуется отдельно.

**Колонист в простой одежде**
```
64x64 pixel art game sprite of a young colonist settler in a plain ochre linen shirt, brown trousers, leather boots and a burgundy hooded cloak, travel satchel, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Колонистка в простой одежде**
```
64x64 pixel art game sprite of a young female colonist settler with a braid, teal dress with ochre apron, leather boots, small backpack, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Колонист-лесоруб**
```
64x64 pixel art game sprite of a bearded stocky lumberjack colonist in a burgundy plaid shirt and wool cap, iron hatchet on his shoulder, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Колонистка-травница**
```
64x64 pixel art game sprite of a cheerful herbalist colonist girl in a purple shawl and straw hat, wicker basket of red herbs, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```


## 3. NPC Первого Причала

Имена и роли из черновика лора (`docs/lore.md` на ветке `leagues`). Если лор поменяется, поменяйте описание, стиль останется.

**Губернатор Эдмунд Карр (ратуша)**
```
64x64 pixel art game sprite of a tired middle-aged colonial governor, gray sideburns, burgundy coat with gold buttons, tricorn hat, holding a rolled royal decree, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Капитан Мэйв Солонка (корабль)**
```
64x64 pixel art game sprite of a weathered cheerful female ship captain, teal long coat, burgundy bandana, tricorn hat with a feather, spyglass in hand, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Агент Тобиас Грош (торговец)**
```
64x64 pixel art game sprite of a plump smiling merchant in a purple waistcoat and ochre shirt, round spectacles, coin purse and ledger book, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Сестра Ирма (лекарь, часовня)**
```
64x64 pixel art game sprite of a kind elderly nun healer in a teal and cream habit, holding a lantern and a book of letters, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Сыч (старый картограф)**
```
64x64 pixel art game sprite of an eccentric old cartographer with wild white hair and a big owl-like pair of goggles, patched purple robe, rolled maps under his arm, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Кузнец (учитель кузнечного дела)**
```
64x64 pixel art game sprite of a burly blacksmith with a short red beard, leather apron, rolled up sleeves, holding a hammer and tongs, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Плотник (учитель плотничества)**
```
64x64 pixel art game sprite of a lanky carpenter with a pencil behind the ear, ochre tunic, tool belt with a saw and a mallet, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Алхимик (учитель алхимии)**
```
64x64 pixel art game sprite of a young alchemist in a teal robe with many pouches, round glasses, holding a bubbling purple potion flask, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```


## 4. Коренные народы

**Листвянин (лесной народ)**
```
64x64 pixel art game sprite of a slender forest folk native, skin with faint bark patterns, long hair braided with autumn leaves, cloak of red maple leaves, carved wooden staff, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Старейшина Шепчущая Ольха**
```
64x64 pixel art game sprite of an ancient forest folk elder woman, hair like dry golden leaves, robe of moss and bark, amber pendant, gnarled staff, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Каменник (горный клан)**
```
64x64 pixel art game sprite of a short stocky mountain clan miner, gray stony skin, thick braided beard, iron helmet with a candle, big pickaxe, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Вождь Грумм Тяжёлая Рука**
```
64x64 pixel art game sprite of a huge stocky mountain clan chieftain, gray stony skin, beard braided with iron rings, one enormous stone gauntlet, fur mantle, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```


## 5. Монстры

Сейчас в игре: слизень (`slime`) и огненный слизень (`fire_slime`). По лору — болотный и янтарный студни.

**Слизень / болотный студень**
```
48x48 pixel art game sprite of a cute round swamp jelly slime monster, translucent murky teal-green jelly, two big dumb eyes, bits of moss and a tiny leaf floating inside, idle bounce, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Огненный слизень / янтарный студень**
```
48x48 pixel art game sprite of a cute angry amber jelly slime monster, glowing orange amber jelly with warm inner light, small ember sparks, frowning eyes, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Слизни, лист анимаций**
```
sprite sheet of a cute round teal jelly slime monster, row of frames: idle, squash, jump up, land, attack lunge, splat defeated, same creature, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

На будущее (по лору: волки и медведи у Смолокурни и Медвежьего Брода, разбойники):

**Лесной волк**
```
64x64 pixel art game sprite of a scruffy autumn forest wolf, rusty orange fur with darker back, yellow eyes, low growling stance, side view facing right, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Бурый медведь**
```
64x64 pixel art game sprite of a big fluffy brown bear with a cozy round shape, standing on four legs, grumpy face, side view facing right, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Разбойник-беглец**
```
64x64 pixel art game sprite of a ragged runaway bandit in a patched purple hood and burgundy scarf over his face, rusty cleaver, facing the viewer, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, small full-body character, readable silhouette, low detail, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```


## 6. Здания

Дом в игре занимает 3×3 тайла. Вход во всех постройках — справа (как у `art/sprites/house.png`).

**Дом колониста**
```
single isometric pixel art colonist cottage, red tiled roof, half-timbered walls, stone base, wooden door, small chimney with smoke, entrance on the right side, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Ратуша губернатора**
```
single isometric pixel art colonial town hall, two stories, stone ground floor, timber upper floor, burgundy roof with a small bell tower, royal teal banner over the door, entrance on the right side, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Кузница**
```
single isometric pixel art blacksmith forge building, stone walls, open front with a glowing furnace inside, anvil under a wooden awning, tall stone chimney, entrance on the right side, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Мастерская плотника**
```
single isometric pixel art carpenter workshop, wooden barn-like building, open side with a sawhorse, stacked planks against the wall, ochre roof, entrance on the right side, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Хижина алхимика**
```
single isometric pixel art alchemist hut, crooked purple roof, round window glowing teal, drying herb bundles under the eaves, small bubbling cauldron by the door, entrance on the right side, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Лавка торговца**
```
single isometric pixel art market stall, wooden counter with crates, sacks and barrels, striped burgundy and ochre awning, entrance on the right side, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Склад**
```
single isometric pixel art colonial wooden warehouse, wide double doors, barrels and crates stacked outside, dark teal roof, entrance on the right side, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Часовня**
```
single isometric pixel art small stone chapel, pointed roof with a little bell, round stained glass window in purple and teal, lantern by the door, entrance on the right side, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Будка картографа**
```
single isometric pixel art tiny wooden booth by a gate, a big painted map pinned on the side, spyglass on the roof, crooked chimney, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Причал (кусок пристани)**
```
single isometric pixel art wooden pier segment on stilts, weathered planks, rope posts, a lantern pole, coil of rope, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Маяк**
```
single isometric pixel art small stone lighthouse with a red and cream striped top and warm light, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Частокол (секция стены)**
```
single isometric pixel art palisade wall segment, sharpened log stakes tied with rope, straight diagonal piece, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Ворота частокола**
```
single isometric pixel art palisade gate, two wooden doors between log towers, small lantern on top, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Галеон «Королевская милость»**
```
single isometric pixel art cozy cartoon galleon ship, three masts, burgundy and cream sails with a royal crest, teal hull trim, side view three-quarters, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 75 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```


## 7. Предметы обстановки и станки

**Наковальня**
```
single isometric pixel art iron anvil on a tree stump, hammer leaning on it, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Плавильная печь**
```
single isometric pixel art small stone smelting furnace, glowing orange mouth, bellows on the side, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Верстак плотника**
```
single isometric pixel art carpenter workbench, saw, mallet and wood shavings on top, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Котёл алхимика**
```
single isometric pixel art alchemy cauldron on a small fire, bubbling teal liquid, glass flasks beside it, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Сундук**
```
single isometric pixel art wooden chest with iron bands and a brass lock, closed, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Бочки и ящики**
```
single isometric pixel art small pile of two barrels and a wooden crate, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Колодец**
```
single isometric pixel art stone well with a little wooden roof and a bucket, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Указатель**
```
single isometric pixel art wooden signpost with three blank arrow boards, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Доска объявлений**
```
single isometric pixel art wooden notice board with pinned blank papers and a small roof, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Костёр форпоста**
```
single isometric pixel art campfire in a ring of stones, warm flames, logs stacked nearby, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Фонарь на столбе**
```
single isometric pixel art wooden lamp post with a warm glowing lantern, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```


## 8. Деревья и природа

Цвета крон как у готовых листьев в `art/sprites/` (красный, оранжевый, фиолетовый, бирюзовый).

**Дерево, красная крона**
```
single isometric pixel art tree, round fluffy crimson red autumn canopy, short brown trunk, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Дерево, золотая крона (Золотой лес)**
```
single isometric pixel art tree, round fluffy golden ochre autumn canopy, short brown trunk, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Дерево, оранжевая крона**
```
single isometric pixel art tree, round fluffy bright orange autumn canopy, short brown trunk, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Дерево, фиолетовая крона**
```
single isometric pixel art tree, round fluffy plum purple autumn canopy, short brown trunk, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Дерево, бирюзовая крона**
```
single isometric pixel art tree, round fluffy deep teal autumn canopy, short brown trunk, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Ель**
```
single isometric pixel art dark teal fir tree, layered chunky branches, small trunk, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Берёза с золотой листвой**
```
single isometric pixel art slender birch tree, white trunk with black marks, sparse golden leaves, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Сухое болотное дерево (Туманная топь)**
```
single isometric pixel art crooked dead swamp tree, twisted dark branches, hanging gray moss, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Куст**
```
single isometric pixel art round autumn bush, burgundy and orange leaves, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Пень**
```
single isometric pixel art tree stump with visible rings and a small mushroom, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Валун**
```
single isometric pixel art large mossy gray boulder, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Камыши и кочка (Туманная топь)**
```
single isometric pixel art clump of swamp reeds and cattails on a small mossy hummock, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Грибы**
```
single isometric pixel art cluster of three cute mushrooms with burgundy caps and cream spots, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Цветы луга (Травяной луг)**
```
single isometric pixel art small patch of meadow flowers, purple, ochre and cream blossoms, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```


## 9. Ресурсы на карте

**Железная жила (Каменистый склон)**
```
single isometric pixel art gray rock outcrop with rusty orange iron ore veins and a few shiny nuggets, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Истощённая жила**
```
single isometric pixel art cracked gray rock outcrop, broken and empty, pebbles around, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Кровохлёбка (куст травы)**
```
single isometric pixel art herb plant, bloodwort with dark burgundy round flower heads on thin green stems, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```

**Срубленное дерево (брёвна на земле)**
```
single isometric pixel art small pile of three cut logs with bark, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, single object, centered, zoomed out, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no scenery, ground, grass, cast shadow, text, frame, 3d render, realistic, intricate details, gradient
```


## 10. Иконки предметов (32×32)

По одному предмету из `data/items.json`. Генерировать крупно, уменьшать до 32×32.

**Брёвна**
```
32x32 pixel art inventory icon of three stacked wooden logs with bark, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Доски**
```
32x32 pixel art inventory icon of a small stack of three planed wooden boards, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Железная руда**
```
32x32 pixel art inventory icon of a chunk of gray rock with rusty orange iron ore, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Железный слиток**
```
32x32 pixel art inventory icon of a single iron ingot bar, steel gray with a light highlight, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Кровохлёбка**
```
32x32 pixel art inventory icon of a bundle of bloodwort herb with dark burgundy round flower heads tied with string, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Слизь**
```
32x32 pixel art inventory icon of a blob of teal jelly slime in a small glass jar, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Зелье лечения**
```
32x32 pixel art inventory icon of a small round glass potion bottle with red liquid and a cork, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Большое зелье лечения**
```
32x32 pixel art inventory icon of a large round glass potion bottle with deep burgundy glowing liquid, cork tied with gold string, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Короткий меч**
```
32x32 pixel art inventory icon of a short iron sword with a brown leather grip, diagonal, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Длинный меч**
```
32x32 pixel art inventory icon of a long iron sword with a brass crossguard, diagonal, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Топор**
```
32x32 pixel art inventory icon of an iron hatchet with a wooden handle, diagonal, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Кирка**
```
32x32 pixel art inventory icon of an iron pickaxe with a wooden handle, diagonal, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Деревянный щит**
```
32x32 pixel art inventory icon of a round wooden shield made of planks, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Окованный щит**
```
32x32 pixel art inventory icon of a round wooden shield with iron bands and a central iron boss, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Железный шлем**
```
32x32 pixel art inventory icon of a round steel knight helmet with a visor, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Кольчуга**
```
32x32 pixel art inventory icon of a chainmail shirt, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Железные сапоги**
```
32x32 pixel art inventory icon of a pair of iron armored boots, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Золото (монеты)**
```
32x32 pixel art inventory icon of a small pile of gold coins, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```

**Грамота на участок**
```
32x32 pixel art inventory icon of a rolled parchment land charter with a burgundy wax seal, hi-bit pixel art, slight 3/4 angle, cozy autumn fantasy, chunky readable shape, flat shading, bold dark brown outline, limited 16-color palette, fills most of the frame, single object, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, frame, border, background pattern, hand, 3d render, realistic
```


## 11. Тайлы земли

Ромб 2:1. Как образец фактуры и цвета, стыки чистить вручную.

**Трава**
```
single isometric 2:1 diamond floor tile of autumn grass, olive green #6fa646 with a few fallen orange leaves, hi-bit pixel art, top-down isometric, cozy autumn palette, flat shading, seamless texture, no objects on it, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 30 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no characters, trees, buildings, text, 3d render, realistic
```

**Луг (Травяной луг)**
```
single isometric 2:1 diamond floor tile of lush meadow grass #7db552 with tiny flowers, hi-bit pixel art, top-down isometric, cozy autumn palette, flat shading, seamless texture, no objects on it, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 30 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no characters, trees, buildings, text, 3d render, realistic
```

**Тропа**
```
single isometric 2:1 diamond floor tile of packed brown dirt path with small pebbles, hi-bit pixel art, top-down isometric, cozy autumn palette, flat shading, seamless texture, no objects on it, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 30 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no characters, trees, buildings, text, 3d render, realistic
```

**Песок (берег)**
```
single isometric 2:1 diamond floor tile of warm sand beach, hi-bit pixel art, top-down isometric, cozy autumn palette, flat shading, seamless texture, no objects on it, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 30 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no characters, trees, buildings, text, 3d render, realistic
```

**Вода**
```
single isometric 2:1 diamond floor tile of calm teal blue water #2f8fb3 with small light ripples, hi-bit pixel art, top-down isometric, cozy autumn palette, flat shading, seamless texture, no objects on it, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 30 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no characters, trees, buildings, text, 3d render, realistic
```

**Болото (Туманная топь)**
```
single isometric 2:1 diamond floor tile of murky swamp mud with dark green puddles, hi-bit pixel art, top-down isometric, cozy autumn palette, flat shading, seamless texture, no objects on it, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 30 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no characters, trees, buildings, text, 3d render, realistic
```

**Камень (Каменистый склон)**
```
single isometric 2:1 diamond floor tile of rocky gray stone ground with cracks, hi-bit pixel art, top-down isometric, cozy autumn palette, flat shading, seamless texture, no objects on it, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 30 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no characters, trees, buildings, text, 3d render, realistic
```

**Мостовая (площадь Причала)**
```
single isometric 2:1 diamond floor tile of cobblestone pavement, hi-bit pixel art, top-down isometric, cozy autumn palette, flat shading, seamless texture, no objects on it, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 30 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no characters, trees, buildings, text, 3d render, realistic
```

**Доски моста и причала**
```
single isometric 2:1 diamond floor tile of weathered wooden planks, hi-bit pixel art, top-down isometric, cozy autumn palette, flat shading, seamless texture, no objects on it, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 30 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no characters, trees, buildings, text, 3d render, realistic
```


## 12. Интерфейс

**Рамка окна**
```
empty rectangular window panel frame, ornate corners, game UI asset, hi-bit pixel art, dark carved wood #3d2b1f with gold trim #c9a15c, cream parchment #f3e6c8 accents, cozy autumn fantasy, flat front view, crisp pixels, bold dark outline, single element, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, letters, numbers, characters, scenery, 3d render, realistic
```

**Кнопка**
```
empty rectangular button, three states side by side: normal, hover, pressed, game UI asset, hi-bit pixel art, dark carved wood #3d2b1f with gold trim #c9a15c, cream parchment #f3e6c8 accents, cozy autumn fantasy, flat front view, crisp pixels, bold dark outline, single element, centered, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, letters, numbers, characters, scenery, 3d render, realistic
```

**Ячейка инвентаря**
```
empty square inventory slot, inset dark wood, gold corner rivets, game UI asset, hi-bit pixel art, dark carved wood #3d2b1f with gold trim #c9a15c, cream parchment #f3e6c8 accents, cozy autumn fantasy, flat front view, crisp pixels, bold dark outline, single element, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, letters, numbers, characters, scenery, 3d render, realistic
```

**Полоски здоровья и выносливости**
```
set of empty horizontal bars: health bar with burgundy fill, stamina bar with teal fill, ornate gold end caps, game UI asset, hi-bit pixel art, dark carved wood #3d2b1f with gold trim #c9a15c, cream parchment #f3e6c8 accents, cozy autumn fantasy, flat front view, crisp pixels, bold dark outline, single element, centered, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, letters, numbers, characters, scenery, 3d render, realistic
```

**Свиток журнала**
```
open parchment scroll panel for a message log, rolled wooden ends, game UI asset, hi-bit pixel art, dark carved wood #3d2b1f with gold trim #c9a15c, cream parchment #f3e6c8 accents, cozy autumn fantasy, flat front view, crisp pixels, bold dark outline, single element, centered, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, letters, numbers, characters, scenery, 3d render, realistic
```

**Курсор и рука**
```
set of small game cursors: gauntlet pointing hand, sword attack cursor, hatchet cursor, pickaxe cursor, game UI asset, hi-bit pixel art, dark carved wood #3d2b1f with gold trim #c9a15c, cream parchment #f3e6c8 accents, cozy autumn fantasy, flat front view, crisp pixels, bold dark outline, single element, centered, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, letters, numbers, characters, scenery, 3d render, realistic
```

**Иконки навыков (лист)**
```
sheet of 8 round skill icons in gold rims: sword, shield, pickaxe, hatchet, herb leaf, anvil and hammer, saw, potion flask, game UI asset, hi-bit pixel art, dark carved wood #3d2b1f with gold trim #c9a15c, cream parchment #f3e6c8 accents, cozy autumn fantasy, flat front view, crisp pixels, bold dark outline, single element, centered, plain flat solid white background --ar 16:9 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, letters, numbers, characters, scenery, 3d render, realistic
```

**Рамка мини-карты**
```
round minimap frame with a compass rose on top, game UI asset, hi-bit pixel art, dark carved wood #3d2b1f with gold trim #c9a15c, cream parchment #f3e6c8 accents, cozy autumn fantasy, flat front view, crisp pixels, bold dark outline, single element, centered, plain flat solid white background --ar 1:1 --v 7 --raw --stylize 50 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100 --no text, letters, numbers, characters, scenery, 3d render, realistic
```


## 13. Концепты зон (для настроения, не для вырезания)

Эти картинки — образцы атмосферы. Удачные можно добавить в `--sref`.

**Первый Причал**
```
isometric pixel art scene of a small colonial harbor village at a river mouth, wooden pier with a galleon, town hall, market stalls, cobblestone square, autumn trees, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, wide view, game environment concept --ar 16:9 --v 7 --raw --stylize 100 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100
```

**Золотой лес**
```
isometric pixel art scene of a dense golden autumn forest, ochre and orange canopies, a narrow dirt path, sunbeams, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, wide view, game environment concept --ar 16:9 --v 7 --raw --stylize 100 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100
```

**Туманная топь**
```
isometric pixel art scene of a misty swamp, crooked dead trees, reeds, dark water, teal jelly slimes, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, wide view, game environment concept --ar 16:9 --v 7 --raw --stylize 100 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100
```

**Травяной луг**
```
isometric pixel art scene of a wide grassy meadow with flowers and a few lone trees, gentle hills, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, wide view, game environment concept --ar 16:9 --v 7 --raw --stylize 100 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100
```

**Каменистый склон**
```
isometric pixel art scene of a rocky hillside across a wooden bridge, gray boulders with rusty iron ore veins, fir trees, a small mine entrance, hi-bit pixel art, isometric 3/4 top-down view, cozy autumn fantasy, chunky readable shapes, flat shading, bold dark brown outline, limited palette of burgundy, purple, teal and ochre, wide view, game environment concept --ar 16:9 --v 7 --raw --stylize 100 --sref https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/knight.png https://raw.githubusercontent.com/pzazhmitskiy-cyber/tikhaya-dolina/main/art/source/town.png --sw 100
```
