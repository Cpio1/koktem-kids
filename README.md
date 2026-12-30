# «Көктем» бөбекжай балабақшасы — сайт

Статический сайт на Next.js (App Router), TypeScript, Tailwind CSS и Framer Motion. Языки: казахский (основной) и русский.

## Запуск

```bash
npm ci
npm run dev        # разработка: http://localhost:3000
npm run build      # готовый сайт в папке out/
npm run preview    # просмотр out/: http://localhost:4173
npm run typecheck  # проверка типов
```

Нужен Node.js 22 или новее.

## Что где менять

| Что | Где |
| --- | --- |
| Телефоны, адрес, Instagram | `data/site.ts` (русский адрес — `contact.address` в `data/translations.ts`) |
| Ссылка на документы | `documentsUrl` в `data/site.ts` |
| Тексты на двух языках | `data/translations.ts` |
| Группы | `data/groups.ts` |
| Кружки | `data/clubs.ts` |
| Порядок пунктов меню | `data/sections.ts` |
| Цвета, размеры, режимы для слабовидящих | `app/globals.css` |
| Иллюстрации | `scripts/illustrations/` → `npm run illustrations` |

Раздел «Үйірмелер» появляется вместе с пунктом меню, когда заполнены его данные. Раздел «Құжаттар» виден всегда: пока `documentsUrl` пуст, кнопка в нём неактивна.

## Фотографии и видео

Положите файлы в папки и выполните `npm run build` (или перезапустите `npm run dev`). Регистр и расширение не важны: JPG, JPEG, PNG, WEBP, AVIF; для галереи ещё MP4 и WEBM.

| Файл | Где появится |
| --- | --- |
| `public/images/main-page.*` | главный экран, вместо нарисованного здания |
| `public/images/main-page2.*` | раздел «Біз туралы» |
| `public/images/gallery/image1.*`, `image2.*`, … | галерея, в порядке номеров |
| `public/videos/image9.mp4` | видео в той же галерее |
| `public/images/food/*` | раздел «Тамақтану», первые три фото |
| `public/images/groups/balapan.*`, `balausa.*` | карточки групп |

Лёгкие WebP-копии создаются автоматически, оригиналы на сайт не попадают. Формат HEIC (iPhone) браузеры не показывают — сохраните такие снимки как JPG.

## Публикация на GitHub Pages

1. Отправьте проект в ветку `main` репозитория на GitHub.
2. Откройте **Settings → Pages → Source** и выберите **GitHub Actions**.
3. Сайт собирается при каждом push в `main`; запустить вручную можно на вкладке **Actions**.

Адрес и подпапка определяются автоматически. Чтобы подключить свой домен, укажите его в **Settings → Pages → Custom domain** и запустите workflow ещё раз: пути, sitemap и Open Graph перестроятся.
