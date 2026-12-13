// Shared pieces for the blog posts (tools/site/posts/*.mjs) and the blog pages (tools/site/blog.mjs).
import fs from 'node:fs';
import { bySlug } from '../data.mjs';
import { ALT } from '../content.mjs';

// Licensed stock photos (Unsplash / Pexels) for guide topics no Cako photo can show, e.g. cutting or carrying a cake.
// stock.json: { "<name>": { w, h, source, page, by, byUrl } }; files are public/assets/img/blog/<name>-800.webp and -1600.webp.
const STOCK_FILE = new URL('./stock.json', import.meta.url);
export const STOCK = fs.existsSync(STOCK_FILE) ? JSON.parse(fs.readFileSync(STOCK_FILE, 'utf8')) : {};

// image sets: shop photos are 800/1600 wide (4:5, interior 3:2), cake photos 480/900 (4:5), stock 800/1600 (3:2)
const SHOP_SIZE = { interior: [800, 533] };
const set = ({ shop, cake, stock }) => (stock ? [800, 1600, 'blog', stock, STOCK[stock] ? [STOCK[stock].w, STOCK[stock].h] : [1600, 1067]]
  : shop ? [800, 1600, 'shop', shop, SHOP_SIZE[shop] || [800, 1000]]
    : [480, 900, 'cakes', cake, [900, 1125]]);
// landscape images get a landscape frame; everything else is 4:5
export const isWide = (img) => { const [, , , , [w, h]] = set(img); return w > h; };
export const pic = (img, sizes, { eager = false } = {}) => {
  const [a, b, dir, name, [w, h]] = set(img);
  const pos = img.pos ? ` style="object-position:${img.pos}"` : '';
  return `<img src="assets/img/${dir}/${name}-${a}.webp" srcset="assets/img/${dir}/${name}-${a}.webp ${a}w, assets/img/${dir}/${name}-${b}.webp ${b}w" sizes="${sizes}" width="${w}" height="${h}" alt="${img.alt}"${pos} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};
// the photo credit a stock image needs; empty for Cako's own photos
export const credit = (img) => {
  const s = img.stock && STOCK[img.stock];
  return s ? `<figcaption class="credit">Photo: <a href="${s.byUrl}" target="_blank" rel="noopener">${s.by}</a> on <a href="${s.page}" target="_blank" rel="noopener">${s.source}</a></figcaption>` : '';
};
// a short list of cakes with the photo, the name and the site's own description; "Order this cake" pre-selects it on the slip
export const cakeList = (slugs) => `<ul class="pcakes" role="list">${slugs.map((s) => `
          <li class="pcakes__item">${pic({ cake: s, alt: ALT[s] }, '96px')}<div><h3 class="pcakes__name">${bySlug[s][1]}</h3><p class="pcakes__desc">${bySlug[s][3]}.</p><a class="pcakes__link" href="order.html#order-${s}">Order this cake</a></div></li>`).join('')}
        </ul>`;
