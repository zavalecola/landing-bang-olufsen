# Bang & Olufsen Landing

Адаптивний лендінг за макетом Figma «v2 B&O» у трьох ширинах (320, 744, 1260). Збірка на Vite, Pug і SCSS, без JavaScript і без сторонніх UI-бібліотек.

**Демо:** [https://zavalecola.github.io/landing-bang-olufsen/](https://zavalecola.github.io/landing-bang-olufsen/)

**Макет:** [Figma — BOSE New Version, сторінка v2 B&O](https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6817-383&t=jOC5cAYocFZeRauq-0)

## Вимоги до середовища

- Node.js LTS (не нижче 20)
- npm

## Команди

| Команда           | Що робить                                                            |
| ----------------- | -------------------------------------------------------------------- |
| `npm install`     | встановлює залежності та налаштовує husky                            |
| `npm run dev`     | запускає dev-сервер Vite                                             |
| `npm run build`   | збирає сайт у `dist/`                                                |
| `npm run preview` | локально показує зібраний `dist/`                                    |
| `npm run icons`   | збирає SVG-спрайт із `src/assets/icons/` у `src/includes/sprite.svg` |
| `npm run images`  | генерує AVIF, WebP і JPEG з `images-src/` у `src/assets/images/`     |
| `npm run format`  | форматує проєкт Prettier                                             |
| `npm run lint`    | перевіряє SCSS (Stylelint) і форматування (Prettier)                 |

## Структура проєкту

```
landing-bang-olufsen/
├── .github/
│   └── workflows/
│       └── deploy.yml          # збірка та публікація на GitHub Pages
├── .husky/
│   └── pre-commit              # запускає lint-staged перед комітом
├── docs/                       # скриншоти для README
│   ├── pixel-perfect-320.png
│   ├── pixel-perfect-744.png
│   ├── pixel-perfect-1260.png
│   ├── validator.png
│   ├── pagespeed-mobile.png
│   └── pagespeed-desktop.png
├── images-src/                 # вихідні фото з Figma (img1 … img11) для npm run images
├── scripts/
│   ├── images.mjs              # AVIF, WebP, JPEG у кількох ширинах (sharp)
│   └── sprite.mjs              # збирає SVG-спрайт з src/assets/icons
├── src/
│   ├── assets/
│   │   ├── icons/              # SVG з Figma: logo, icon-phone, icon-burger,
│   │   │                       #   icon-burger-hover, icon-close
│   │   └── images/             # згенеровані зображення (hero-main, product-*,
│   │                           #   speakers-*, earphones-*, smart-home-*, feature-timeless)
│   ├── components/             # секції сторінки (Pug)
│   │   ├── header.pug
│   │   ├── menu.pug
│   │   ├── hero.pug
│   │   ├── recommended.pug
│   │   ├── categories.pug
│   │   ├── feature.pug
│   │   └── contact-us.pug
│   ├── data/                   # дані сторінки
│   │   ├── index.pug           # підключає всі дані
│   │   ├── site.pug            # назва, опис, контакти, шрифти
│   │   ├── products.pug        # картки товарів і кадрування фото
│   │   └── categories.pug      # категорії та кадрування фото
│   ├── includes/
│   │   ├── meta.pug            # charset, viewport
│   │   ├── fonts.pug           # підключення шрифтів
│   │   └── sprite.svg          # SVG-спрайт (генерується npm run icons)
│   ├── layouts/
│   │   └── main.pug            # базовий макет
│   ├── mixins/
│   │   ├── index.pug
│   │   ├── picture.pug         # <picture>: AVIF, WebP, JPEG, srcset
│   │   └── logo.pug            # логотип-посилання
│   ├── pages/
│   │   └── index.pug           # сторінка
│   └── styles/                 # SCSS (див. «Архітектура стилів»)
│       ├── abstracts/          # _tokens, _breakpoints, _grid, _mixins, _functions
│       ├── base/               # _reset, _typography
│       ├── layout/             # _container, _grid, _bleed, _bar, _header, _footer
│       ├── modules/            # BEM-блоки: _button, _field, _section-title, _logo,
│       │                       #   _icon-button, _header, _menu, _hero, _product-card,
│       │                       #   _category, _contacts, _recommended, _categories,
│       │                       #   _feature, _contact-us
│       ├── state/              # _hidden, _visually-hidden
│       ├── theme/              # _root (токени як CSS custom properties)
│       └── main.scss           # точка входу
├── .browserslistrc             # цільові браузери для Autoprefixer
├── .gitignore
├── .lintstagedrc.json          # що перевіряє lint-staged
├── .prettierignore
├── .prettierrc
├── .stylelintrc.json           # правила Stylelint (БЕМ, SMACSS)
├── package.json
├── package-lock.json
├── postcss.config.js           # Autoprefixer
├── README.md
└── vite.config.js              # Vite + Pug (vituum)

```

## Робочий процес і інструменти

- **Vite + Pug (vituum)** — збирання сторінки з шаблонів, dev-сервер із HMR.
- **SCSS** — препроцесор стилів, лише `@use` / `@forward`.
- **PostCSS + Autoprefixer + Browserslist** — вендорні префікси за `.browserslistrc`.
- **sharp** — оптимізація зображень: AVIF, WebP і JPEG-fallback, кілька ширин з урахуванням 2x.
- **Prettier** (з плагіном для Pug) і **Stylelint** (`stylelint-config-standard-scss`) — єдиний стиль коду; Stylelint додатково перевіряє, що кожен клас відповідає БЕМ.
- **husky + lint-staged** — перед кожним комітом перевіряються і форматуються змінені файли.
- Повідомлення комітів — за [Conventional Commits](https://www.conventionalcommits.org/uk/v1.0.0/) (`feat:`, `fix:`, `style:`, `docs:`, `chore:`).
- Без JavaScript: у `dist/index.html` немає власних скриптів. Меню та стани елементів реалізовані засобами HTML і CSS: меню відкривається псевдокласом `:target` (`#menu`), закривається посиланням `#close` або переходом по пункту меню.

## Модульна сітка

| Ширина | Колонки | Колонка | Gutter | Margin |
| ------ | ------- | ------- | ------ | ------ |
| 320    | 2       | 130px   | 20px   | 20px   |
| 744    | 6       | 80px    | 24px   | 72px   |
| 1260   | 12      | 63px    | 24px   | 120px  |

Контент на 1260 має ширину 1020px (`--container-max-width`), далі сторінка центрується. Кількість колонок, gutter і поля задані токенами в `abstracts/_tokens.scss` (map `$layout`), виводяться в `:root` як CSS custom properties (`--grid-columns`, `--grid-gutter`, `--container-padding`) і змінюються на брейкпоінтах 744 і 1260 лише через міксин `mq()` (mobile first).

### Блок `.l-grid`

Сітка — окремий перевикористовуваний layout-блок на CSS Grid: `grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr))`, `column-gap: var(--grid-gutter)`. Поля та `max-width` дає міксин `page-width` (його ж використовує `.l-container` для контенту без сітки).

```pug
section.recommended
  .l-grid.recommended__grid
    h2.recommended__title ...
    article.product-card.recommended__item ...
```

### Розміщення по колонках

Елементи не мають ширин у пікселях: їх розміщує **батьківський блок** через мікс (`product-card recommended__item`) міксином `columns($base, $md, $lg)`:

```scss
.recommended__item {
  @include columns(span 2, span 6, span 4); // 320 / 744 / 1260
}
```

Значення звірені з фреймами Figma (Bose відрізняється, правильним є макет B&O):

| Елемент                             | 320 (2 кол.) | 744 (6 кол.) | 1260 (12 кол.) |
| ----------------------------------- | ------------ | ------------ | -------------- |
| Заголовок секції                    | 2            | 5            | 6              |
| Заголовок hero                      | 2            | 4            | 5              |
| Картка товару (`recommended__item`) | 2            | 6            | 4 (×3 в ряд)   |
| Фото категорії (`categories__item`) | 1 + 1        | 3 + 3        | 6 + 6          |
| Кнопка «View all»                   | 2            | 6            | 4              |
| Заголовок «Timeless»                | 2            | 1–3          | 1–6            |
| Текст «Timeless»                    | 2 (під ним)  | 4–6          | 8–12           |
| Форма                               | 2            | 6            | 1–6            |
| Контакти                            | 2            | 4            | 8–12           |

У B&O галерея категорій симетрична (половини ряду), на відміну від асиметричної 8 + 4 / 4 + 8 у Bose.

### Повноширинні елементи

Hero та банер «Timeless» лежать у `<main>` поза сіткою (`.l-bleed`, `width: 100%`) і виходять на всю ширину viewport. Їхній текст усередині знову вирівнюється за власним `.l-grid`.

### Режим налагодження сітки

- Одна сітка: `<div class="l-grid l-grid--debug">`.
- Усі сітки сторінки: `<body class="has-grid-debug">` (клас можна додати в DevTools).

Колонки підсвічуються через `repeating-linear-gradient`; для звірки з макетом на 320 / 744 / 1260 колонки мають збігатися з фреймами Grid у Figma.

## Дизайн-токени

Усі токени зібрані в `src/styles/abstracts/_tokens.scss` як SCSS map-и та автоматично перетворюються на CSS custom properties в `base/_root.scss`.

**Кольори**

| Токен                 | Значення  | Призначення                                     |
| --------------------- | --------- | ----------------------------------------------- |
| `--color-ink`         | `#1b2129` | основний текст, заголовки, кнопка hover/pressed |
| `--color-accent`      | `#f98921` | кнопка default                                  |
| `--color-surface`     | `#f9f9f9` | фон полів і фото-плиток                         |
| `--color-cream`       | `#fcfaef` | фон блока «Timeless…»                           |
| `--color-placeholder` | `#7e7e83` | placeholder у полях                             |
| `--color-label`       | `#9393a3` | підписи в контактах                             |
| `--color-contact`     | `#191919` | значення в контактах                            |
| `--color-white`       | `#fff`    | фон сторінки, текст на темному                  |

**Типографіка** — гарнітура Manrope, накреслення 400 і 700, `font-display: swap`.

| Роль             | Розмір (320 / 744 / 1260) | Накреслення | Міжряддя | Letter-spacing |
| ---------------- | ------------------------- | ----------- | -------- | -------------- |
| Заголовок hero   | 36 / 48 / 56px            | 700         | 1        | —              |
| Заголовок секції | 32 / 40 / 48px            | 700         | 48px     | —              |
| Підзаголовок     | 24px                      | 700         | 1.4      | —              |
| Назва товару     | 18px                      | 700         | 1.4      | —              |
| Основний текст   | 16px                      | 400         | 1.4      | 0.15px         |
| Ціна, кнопка     | 16px                      | 700         | 1.4      | —              |
| Поля, підписи    | 14px                      | 400         | 1.4      | 0.15px         |

**Інше**

- Радіуси: кнопки та поля — 8px (`--radius-control`), фото товарів — 4px (`--radius-card`).
- Висота шапки: 72px (320), 96px (744, 1260).
- Розмір іконок: 24px (320), 32px (744, 1260).
- Брейкпоінти: 744px (`md`), 1260px (`lg`).

## Архітектура стилів

Іменування класів — **BEM**, організація файлів і порядок каскаду — **SMACSS**. Один BEM-блок — один SCSS-partial.

```
src/styles/
├── abstracts/   # змінні, map-и токенів, функції, міксини — CSS не генерують
├── base/        # reset, html, body, типографіка (лише селектори елементів)
├── layout/      # l-container, l-grid, l-header, l-footer — великі області сторінки
├── modules/     # BEM-блоки: button, field, section-title, product-card, ...
├── state/       # is-visually-hidden, is-hidden, ... — глобальні стани
├── theme/       # :root — токени як CSS custom properties, кольорові теми
└── main.scss    # єдина точка входу
```

### Правила іменування

| Що              | Формат                                   | Приклад                       |
| --------------- | ---------------------------------------- | ----------------------------- |
| Блок            | `block`                                  | `.product-card`               |
| Елемент         | `block__element`                         | `.product-card__price`        |
| Модифікатор     | `block--modifier`, `block__el--modifier` | `.field__control--textarea`   |
| Layout (SMACSS) | префікс `l-`                             | `.l-container`, `.l-grid`     |
| Стан (SMACSS)   | префікс `is-` / `has-`                   | `.is-hidden`, `.menu.is-open` |

Назви — малими літерами, слова через дефіс. Іменування перевіряє Stylelint (`selector-class-pattern`), який приймає БЕМ, `l-*` та `is-*` / `has-*`.

### Порядок каскаду

`base → layout → modules → state → theme` (порядок `@use` у `main.scss`):

1. **base** — найнижча специфічність: стилі елементів (`html`, `body`, `a`, `img`). Жодного класу.
2. **layout** — розмітка сторінки: контейнер, сітка, шапка, підвал.
3. **modules** — самодостатні BEM-блоки. Блок не залежить від місця, де він стоїть.
4. **state** — стани мають перевизначати модулі, тому йдуть після них. Стани, що стосуються лише одного модуля, описуємо в самому модулі (`.menu.is-open`), глобальні — у `state/`.
5. **theme** — токени як CSS custom properties та кольорові теми.

### Загальні правила

- Жодних `id` у селекторах, жодних селекторів за тегами всередині блоків (`.card h3`), вкладеність не більше 3, без `!important`.
- У `base/` немає класів.
- Блок не задає власних зовнішніх відступів і позиціонування: це робить батьківський блок через мікс (`class="product-card recommended__item"`).
- Значення (кольори, шрифти, відступи, радіуси) беруться з токенів `abstracts/_tokens.scss`, а не пишуться вручну.
- Перевірка: `npm run lint` (Stylelint з правилами `selector-class-pattern`, `selector-max-id`, `selector-max-type` для layout/modules/state, `selector-max-class` для base, `max-nesting-depth`, `declaration-no-important`).

## Декомпозиція на БЕМ-блоки

- `logo` — логотип-посилання (`__image`), 152×16 на 320 і 228×24 на 744 / 1260
- `header` — шапка (layout `l-header` + `l-bar`): `__logo`, `__actions`
- `icon-button` — кнопка-іконка: `--phone` (при hover показує номер), `--burger` (при hover змінює іконку), `__icon`, `__icon--default`, `__icon--hover`, `__label`
- `menu` — оверлей-меню без JS (через `:target`): `__grid`, `__body`, `__list`, `__link`, `__phone`, `__cta`
- `hero` — перший екран: `__image`, `__title`
- `section-title` — заголовок секції (Recommended, Sound. Vision. It's your pick., Contact us)
- `recommended`, `categories`, `feature`, `contact-us` — секції: розміщують дочірні блоки по колонках сітки
- `product-card` — картка товару: `__image`, `__name`, `__text`, `__price` (три однакові картки)
- `category` — категорія з двома фото: `__image`, `__title` (Portable speakers, Earphones, Smart Home)
- `button` — кнопка; стани default / hover / pressed через `:hover` і `:active`
- `feature` — блок «Timeless, for 50 years and counting»: `__image`, `__title`, `__text`
- `form` — форма зворотного зв'язку: `__field`, `__submit`
- `field` — поле вводу: `__label`, `__control`, `__control--textarea`; стани default / hover / focus / filled
- `contacts` — контакти: `__item`, `__label`, `__value` (телефон, email, адреса)
- `picture` — адаптивне зображення (AVIF, WebP, JPEG-fallback)

Елементи, однакові за виглядом, оформлені як один блок із модифікаторами, а не як окремі блоки.

## Архітектура Pug

- `layouts/main.pug` — базовий макет із блоками `meta`, `title`, `styles`, `content`. Сторінка `pages/index.pug` успадковує його через `extends`, додає SEO та Open Graph теги через `append meta`, а preload шрифту — через `prepend styles`.
- Секції сторінки — окремі файли в `components/`, підключені через `include`.
- Повторюваний вміст (товари, категорії, пункти меню, контакти) лежить у `data/` і виводиться через `each`.
- Міксини в `mixins/`: `+picture` генерує `<picture>` з AVIF, WebP і JPEG-fallback та `loading="lazy"` для всіх зображень, крім першого екрана.

## Зображення та ресурси

- Іконки та логотип — SVG з Figma в `src/assets/icons/` (`logo`, `icon-phone`, `icon-burger`, `icon-burger-hover`, `icon-close`). `npm run icons` збирає їх у спрайт `src/includes/sprite.svg` і замінює кольори на `currentColor`; в розмітці вони підключаються через `<svg><use href="#icon-…"></use></svg>`, колір задається CSS.
- Фото кладуться в `images-src/`, далі `npm run images` створює AVIF, WebP та JPEG у ширинах з урахуванням 2x.
- Hero та банер «Timeless» кадруються за фреймами Image logic: `object-fit: cover` + `object-position: center` (на 1260 — FILL WIDTH з центруванням по вертикалі, на 744 і 320 — FILL HEIGHT з центруванням по горизонталі; у макеті центр кадру збігається з центром фото). Висота блоків фіксована (hero 568 / 993 / 720px, банер 200 / 400 / 460px). Фоном через CSS зображення не підключаються, тому зберігаються `<picture>`, `srcset` і `alt`.

## Стани та форма

| Елемент         | default                              | hover                              | pressed / focus                      | інше                                |
| --------------- | ------------------------------------ | ---------------------------------- | ------------------------------------ | ----------------------------------- |
| Кнопка          | `#f98921`                            | `#1b2129`                          | `:active` `#010810`                  | текст білий, bold 16px              |
| Поле вводу      | фон `#f9f9f9`, placeholder `#7e7e83` | рамка 1px `#dbdbdb`                | `:focus-visible` рамка 2px `#f98921` | заповнене: текст `#1b2129`          |
| Телефон у шапці | іконка                               | з'являється номер зліва від іконки | `:focus-visible` те саме             | Inter Bold 12px, 2px letter-spacing |
| Бургер          | burger                               | burger-hover                       | `:focus-visible` те саме             | у меню — іконка «закрити»           |

Рамки полів зроблені через `inset box-shadow`, тому розміри не змінюються. Для решти інтерактивних елементів єдиний `:focus-visible`: контур 2px `#f98921` з відступом 2px (колір рамки focus у макеті).

Форма контактів: кожне поле має `label` (візуально прихований), правильні `type`, `name`, `autocomplete` і `required`; валідація — засобами HTML, стилі помилки — `:user-invalid` (контур `#d4351c`; кольору помилки в макеті немає, обрано самостійно). Телефон і email — посилання `tel:` та `mailto:`.

## Pixel perfect

Накладання макета Figma на верстку (непрозорість 50%) у трьох ширинах. Відхилення розмірів, відступів і позицій блоків не перевищує 5px.

| 320                                              | 744                                              | 1260                                               |
| ------------------------------------------------ | ------------------------------------------------ | -------------------------------------------------- |
| ![Накладання на 320](docs/pixel-perfect-320.png) | ![Накладання на 744](docs/pixel-perfect-744.png) | ![Накладання на 1260](docs/pixel-perfect-1260.png) |

### Відомий нюанс скриншотів

На частині скриншотів не відображаються або некоректно розміщені деякі фото (картки товарів і галерея категорій). Це не помилка верстки: усі зображення існують, мають правильні шляхи й коректно показуються на сторінці. Причина в тому, що на всіх зображеннях, окрім hero, стоїть `loading="lazy"` (правильна практика для швидкості сторінки), і знімок усієї сторінки робиться без прокручування, тож нижні фото в цей момент ще не завантажені або посунуті. Положення та розміри блоків на накладанні від цього не залежать, бо для кожного фото зарезервовано місце заздалегідь (атрибути `width` / `height` та `aspect-ratio`). Такий самий нюанс діє і на текст в Hero (Your senses. Set free.) і "Sound. Vision.
It’s your pick. ".

## Якість

Перевірено опубліковану сторінку: https://sofiadovhan.github.io/landing-bang-olufsen/

### W3C Validator

Перевірка за адресою сторінки на [validator.w3.org](https://validator.w3.org/): **<0> помилок**, <N> попереджень.

![Результат W3C Validator](docs/validator.png)

Попереджень немає

### PageSpeed Insights

Перевірка на [pagespeed.web.dev](https://pagespeed.web.dev/) за адресою сторінки.

| Показник       | Mobile | Desktop |
| -------------- | ------ | ------- |
| Performance    | <96>   | <100>   |
| Accessibility  | <95>   | <95>    |
| Best Practices | <100>  | <100>   |
| SEO            | <100>  | <100>   |

| Mobile                                                   | Desktop                                                    |
| -------------------------------------------------------- | ---------------------------------------------------------- |
| ![PageSpeed Insights, Mobile](docs/pagespeed-mobile.png) | ![PageSpeed Insights, Desktop](docs/pagespeed-desktop.png) |

### Що зроблено для якості

- **Зображення:** AVIF, WebP та JPEG-fallback через `<picture>`, кілька ширин у `srcset` з атрибутом `sizes`, `width` і `height` у кожного `<img>` (без стрибків макета, CLS).
- **LCP:** hero-зображення має `fetchpriority="high"` і не має `loading="lazy"`; решта зображень завантажується відкладено (`loading="lazy"`, `decoding="async"`).
- **Шрифти:** лише потрібні накреслення (Manrope 400 і 700, Inter 700), `display=swap`, `preconnect` до Google Fonts.
- **Без JavaScript:** у `dist/index.html` немає власних скриптів; іконки — SVG-спрайт, меню — на чистому CSS.
- **Семантика та доступність:** `lang="en"`, `<title>`, `meta description`, один `<h1>`, ієрархія заголовків, `alt` у зображень, `label` у кожного поля форми, `aria-label` у кнопках-іконках, видимий `:focus-visible`.
- **Форма:** правильні `type`, `name`, `autocomplete`, `required`; валідація засобами HTML.

## Перевірка якості

- Валідність HTML: [validator.w3.org](https://validator.w3.org/)
- Продуктивність, доступність, SEO: Lighthouse (Chrome DevTools)
- Відповідність макету: порівняння на ширинах 320, 744 і 1260
- Без JavaScript: у `dist/index.html` немає тегів `<script>`
