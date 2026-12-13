// Vite: multi-page static site. npm run dev / npm run build (pages are generated first by tools/build-pages.mjs).
import fs from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const page = (f) => resolve(import.meta.dirname, f);
// every generated page: the root *.html files (index, cakes, order, visit, gallery, 404) and blog/*.html
const pages = (dir) => (fs.existsSync(page(dir)) ? fs.readdirSync(page(dir)).filter((f) => f.endsWith('.html')).map((f) => (dir === '.' ? f : `${dir}/${f}`)) : []);
export default defineConfig({
  publicDir: 'public',
  server: { port: 5173, open: false },
  preview: { port: 4173 },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsInlineLimit: 0,
    rollupOptions: { input: Object.fromEntries([...pages('.'), ...pages('blog')].map((f) => [f.replace(/\.html$/, '').replace('/', '-'), page(f)])) },
  },
});
