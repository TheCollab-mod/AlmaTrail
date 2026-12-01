# AlmaTrail — сайт на React

Сайт где вы планируете походы по разным туристическим местам, сайт сделан на трёх языках: қазақша, русский, English.

## Запуск
```bash
npm install
npm run build        # соберёт dist/
npx serve dist       # или откройте dist/index.html
```
Готовая сборка уже лежит в `dist/`; `dist/almatrail-single.html` — весь сайт в одном файле, открывается двойным щелчком.

## Структура
- `src/App.jsx` — страницы, роутинг по hash, избранное, чек-лист
- `src/data.js` — маршруты (цифры ориентировочные)
- `src/i18n.js` — тексты kk / ru / en
- `src/styles.css` — стили, адаптивная вёрстка
- `build.mjs` — сборка через esbuild
