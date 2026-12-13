// Shared pieces for the blog posts (tools/site/posts/*.mjs) and the blog pages (tools/site/blog.mjs).
import { bySlug } from '../data.mjs';
import { ALT } from '../content.mjs';

// image sets: shop photos are 800/1600 wide (4:5, interior 3:2), cake photos 480/900 (4:5)
const SHOP_SIZE = { interior: [800, 533] };
export const pic = ({ shop, cake, alt }, sizes, { eager = false } = {}) => {
  const [a, b, dir, name] = shop ? [800, 1600, 'shop', shop] : [480, 900, 'cakes', cake];
  const [w, h] = shop ? (SHOP_SIZE[shop] || [800, 1000]) : [900, 1125];
  return `<img src="assets/img/${dir}/${name}-${a}.webp" srcset="assets/img/${dir}/${name}-${a}.webp ${a}w, assets/img/${dir}/${name}-${b}.webp ${b}w" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};
// a short list of cakes with the photo, the name and the site's own description; "Order this cake" pre-selects it on the slip
export const cakeList = (slugs) => `<ul class="pcakes" role="list">${slugs.map((s) => `
          <li class="pcakes__item">${pic({ cake: s, alt: ALT[s] }, '96px')}<div><h3 class="pcakes__name">${bySlug[s][1]}</h3><p class="pcakes__desc">${bySlug[s][3]}.</p><a class="pcakes__link" href="order.html#order-${s}">Order this cake</a></div></li>`).join('')}
        </ul>`;

