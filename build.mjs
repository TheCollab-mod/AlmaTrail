// Сборка: esbuild бандлит React-приложение в dist/ (и в один самодостаточный HTML-файл).
import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

await mkdir('dist', { recursive: true });
const result = await build({
  entryPoints: ['src/main.jsx'],
  bundle: true,
  minify: true,
  outdir: 'dist',
  entryNames: 'app',
  loader: { '.jsx': 'jsx' },
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  nodePaths: process.env.NODE_PATH ? process.env.NODE_PATH.split(':') : [],
  logLevel: 'info',
});

const head = `<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AlmaTrail</title><meta name="color-scheme" content="dark">`;
const js = await readFile('dist/app.js', 'utf8');
const css = await readFile('dist/app.css', 'utf8');

await writeFile('dist/index.html', `<!doctype html><html lang="ru"><head>${head}<link rel="stylesheet" href="app.css"></head><body><div id="root"></div><script src="app.js"></script></body></html>`);
await writeFile('dist/almatrail-single.html', `<!doctype html><html lang="ru"><head>${head}<style>${css}</style></head><body><div id="root"></div><script>${js.replace(/<\/script/gi, '<\\/script')}</script></body></html>`);
console.log('OK');
