# Изображения проекта

Выполнено 8 генераций встроенным инструментом imagegen: 6 исходных изображений и 2 расширенных варианта первого экрана. Портрет создан по фотографии пользователя с сохранением лица, возраста и естественных пропорций тела. Изменены одежда, поза, свет и окружение. Цель: уверенный, эффектный образ пчеловода в тёмной технической куртке с золотыми акцентами.

В последнем обновлении заказчик попросил заново сгенерировать фон после точного замера. Измеренный монитор: 1920×1080, рабочая область Windows: 1920×1032. Шапка сайта: 89 CSS px. При тестовом viewport 1920×1080 под фон доступно 1920×991 px. Предыдущий фон занимал по ширине 1762.61 px, оставляя 157.39 px под размытое заполнение; на viewport 2560×1080 это заполнение достигало 797.39 px.

Созданы `hero-fullwidth.webp` (1746×901) и `hero-ultrawide.webp` (2014×781). Заданные в промптах размеры 3840×1984 и 3840×1488 инструментом не возвращены; фактическое разрешение указано честно, апскейл не применяется. Новые фото заполняют ширину целиком, отдельный размытый фон и маски на краях удалены. Соотношение сторон viewport определяет выбор фотографии через `<picture>`. Высота блока ограничена пропорциями фотографии для сохранения фигуры. На телефоне сохраняется прежний `hero-mobile.webp`.

Повторные замеры: при viewport 1920×1080 изображение и блок имеют ширину 1920 px, высота 990.78 px; при 2560×1080 — 2560×991 px. Боковое заполнение: 0 px. Точные замеры до и после, использованные промпты и имена файлов находятся в [hero-fullwidth-generation.json](hero-fullwidth-generation.json). Проверка: `node scripts/measure-hero.mjs`.

## Размеры и использование

| Изображение | Целевой размер в промпте | Фактический оригинал | Веб-версия | Назначение |
|---|---|---|---|---|
| hero | 2048 × 1152 | 1672 × 941 | 1672 × 941 | Первый экран, человек слева и место под текст справа |
| hero-fullwidth | 3840 × 1984 | 1746 × 901 | 1746 × 901 | Новый фон на всю ширину обычного монитора |
| hero-ultrawide | 3840 × 1488 | 2014 × 781 | 2014 × 781 | Новый фон для широкого монитора |
| linden | 1536 × 1536 | 1254 × 1254 | 900 × 900 | Липовый мёд |
| buckwheat | 1536 × 1536 | 1254 × 1254 | 900 × 900 | Гречишный мёд |
| comb | 1536 × 1536 | 1254 × 1254 | 900 × 900 | Сотовый мёд |
| apiary | 2048 × 1024 | 1774 × 887 | 1774 × 887 | Панорамный блок пасеки |
| gift | 1536 × 1024 | 1536 × 1024 | 1400 × 933 | Подарочный набор |

Инструмент возвращает собственные размеры, поэтому фактические разрешения задокументированы отдельно от заданных. Искусственное увеличение не применяется. Из hero получены отдельные кадры `hero-mobile.webp` (900 × 844) и `portrait.webp` (819 × 941). Все публикуемые фотографии — WebP, весь комплект изображений около 1.6 МБ. У первого экрана preload и fetchpriority, остальные фото загружаются лениво.

Готовые файлы: `dist/assets/{hero,hero-fullwidth,hero-ultrawide,hero-mobile,portrait,linden,buckwheat,comb,apiary,gift}.webp`. Локальные оригиналы: `output/imagegen/{hero,hero-fullwidth,hero-ultrawide,linden,buckwheat,comb,apiary,gift}.png`.

## Промпты

### Hero — identity-preserve

Create a premium photorealistic WEBSITE HERO PHOTOGRAPH, landscape 2048x1152. Input image 1 is a WEBSITE REFERENCE for amber/black cinematic art direction only. Input image 2 is the real young man whose facial identity and natural broad body proportions MUST be preserved very faithfully: same short brown hair, eyes, nose, lips, face shape, age. He should be instantly recognizable. Change clothing and pose: impressive confident luxury beekeeper in dark charcoal technical beekeeping jacket with subtle amber details, collar open, hood down hanging on back, arms folded low, three-quarter stance looking into camera, poised masculine confident expression, no excessive musculature. Position him at LEFT 40% of frame, waist up, head fully visible with room above. Epic but tasteful golden sun backlighting, authentic apiary and meadow in deep defocused background, very sparse bees. RIGHT 55% is rich golden honey amber atmospheric negative space for black HTML heading. Burnt near-black lower corners. Expensive editorial advertising photography, realistic skin texture, natural face not retouched plastic. NO TEXT, NO LOGOS, no UI, no collage. This is one single full bleed photograph.

### Linden — product-mockup

Premium artisan linden honey product photo for Russian brand ПЧЕЛОВОД. Square 1536x1536 high quality. One squat generous clear glass 500g honey jar full of light luminous golden linden honey, black metal lid, elegantly minimal warm ivory paper label reading ПЧЕЛОВОД in small black condensed font, ЛИПОВЫЙ МЁД larger, 500 г small. Jar centered with entire jar visible at center 65% of image. Subtle linden blossom twig at lower left, dark matte textured almost-black studio background and surface with warm directional golden light. Reflections restrained, visually delicious actual product, refined luxury food photography. NO additional text, no mockup UI, no watermark.

### Buckwheat — product-mockup

Premium artisan buckwheat honey product photo for Russian brand ПЧЕЛОВОД. Square 1536x1536 high quality. One squat generous clear glass 500g honey jar full of deep dark reddish amber buckwheat honey, black metal lid, elegantly minimal warm ivory paper label reading ПЧЕЛОВОД in small black condensed font, ГРЕЧИШНЫЙ МЁД larger, 500 г small. Jar centered with entire jar visible at center 65% of image. Small scattering buckwheat grains and tiny white blossom at lower left, dark matte textured almost-black studio background and surface with warm directional golden light. Reflections restrained, refined luxury food photography. NO additional text, no mockup UI, no watermark.

### Comb — product-mockup

Premium artisan honeycomb product photo, square 1536x1536. Two sculptural thick chunks of authentic glowing golden honeycomb stacked naturally on a small dark ceramic plate, honey glistening and a very small honey pool. Whole arrangement centered, generous dark space around the subject. Dark matte near-black background and surface, directional warm amber studio lighting, extraordinary edible texture, realistic hexagonal comb cells. Refined restrained luxury food advertising photography. No jar, NO TEXT, no logo, no people, no watermark.

### Apiary — photorealistic-natural

Panoramic high resolution 2048x1024 editorial photograph of small authentic private apiary in Russian countryside at golden sunrise, wooden hives on the left foreground among wildflowers, rolling meadow and forested hills, thin morning haze, warm sun rays, rich deep green and burnt amber color grading. Peaceful expensive cinematic landscape, real countryside not fantasy, strong depth, no people, no text, no logo, no collage. Composition suitable for full-width website banner cropping.

### Gift — product-mockup

Premium gift set of artisan honey, landscape 1536x1024 high quality photography. Open dark walnut-color kraft rigid box with three small glass jars of golden to dark amber honey, black lids, restrained cream labels reading ПЧЕЛОВОД, natural paper nesting, black ribbon. Box at left 65% filling photograph, luxury food advertising styling with honey dipper at bottom and linden sprig, warm amber light, deep almost-black matte studio background continuous into right negative space. Rich believable textures, elegant minimal packaging. No extra text, no UI, no watermark.
