// Generates the pages (index, cakes, order, visit, gallery, 404, the blog hub and posts in blog/) plus sitemap.xml,
// robots.txt, llms.txt and the bundled stylesheet.
// Run: npm run pages. Data and helpers: tools/site/data.mjs; shell: tools/site/shell.mjs; one module per page.
// Styles: edit assets/css/src/*.css (and the component files in assets/css/parts/ listed in PARTS);
// they are joined, in file-name order, into assets/css/site.css. Never edit site.css by hand.
import fs from 'node:fs';
import { execSync } from 'node:child_process';
import path from 'node:path';
import { root, SITE, cleanPath } from './site/data.mjs';
import { NAV } from './site/shell.mjs';
import home from './site/home.mjs';
import cakes from './site/cakes.mjs';
import order from './site/order.mjs';
import visit from './site/visit.mjs';
import gallery from './site/gallery.mjs';
import notfound from './site/notfound.mjs';
import { POSTS, postFile, postPage, hubPage } from './site/blog.mjs';
import { ADDRESS, PHONE_TEXT } from './site/content.mjs';
import { lockCss } from './site/lock-css.mjs';

// component stylesheets that are part of the build (the rest of assets/css/parts is work in progress)
const PARTS = ['midnight', 'photocake', 'turntable'];

const cssDir = path.join(root, 'assets/css');
const srcCss = fs.readdirSync(path.join(cssDir, 'src')).filter((f) => f.endsWith('.css')).sort().map((f) => path.join(cssDir, 'src', f));
const partCss = PARTS.map((p) => path.join(cssDir, 'parts', `${p}.css`));
// order: the foundation (00-09), then the components, then page files (10+), so pages can adjust components
const isBase = (f) => /^0\d/.test(path.basename(f));
const ordered = [...srcCss.filter(isBase), ...partCss, ...srcCss.filter((f) => !isBase(f))];
fs.writeFileSync(path.join(cssDir, 'site.css'), lockCss(
  '/* Built by tools/build-pages.mjs from assets/css/src/*.css and assets/css/parts/. Edit those files, not this one. */\n' +
  ordered.map((f) => `\n/* ==== ${path.relative(cssDir, f).replaceAll('\\', '/')} ==== */\n${fs.readFileSync(f, 'utf8').trim()}\n`).join('')));

// asset URLs are root-absolute: Vite serves and copies public/ as is, and bundles the CSS and JS
const abs = (html) => html.replace(/(="|, )assets\//g, '$1/assets/').replace(/="(favicon\.svg|site\.webmanifest)"/g, '="/$1"');
// internal links use the clean URLs the host serves (cakes.html -> /cakes, index.html#x -> /#x), so no link takes a 308 hop
const clean = (html) => html.replace(/href="\/?((?:[a-z0-9-]+\/)*)([a-z0-9-]+)\.html/g, (_, dir, name) => `href="/${dir}${name === 'index' ? '' : name}`);
// 404.html: Cloudflare Pages answers unknown paths with it and status 404 (no more soft 404s); it is not in the sitemap
fs.mkdirSync(path.join(root, 'blog'), { recursive: true });
const BLOG = [['blog/index.html', hubPage()], ...POSTS.map((p) => [postFile(p), postPage(p)])];
// a post whose file was removed or renamed leaves no stale page behind
for (const f of fs.readdirSync(path.join(root, 'blog'))) if (f.endsWith('.html') && !BLOG.some(([x]) => x === `blog/${f}`)) fs.rmSync(path.join(root, 'blog', f));
for (const [f, html] of [['index.html', home], ['cakes.html', cakes], ['order.html', order], ['visit.html', visit], ['gallery.html', gallery], ['404.html', notfound], ...BLOG]) fs.writeFileSync(path.join(root, f), clean(abs(html)));
// sitemap: the live address with clean URLs; blog posts carry their dateModified as lastmod
// core pages: newest git commit date of the page's own module or the shared files every page is built from
const gitDate = (f) => { try { return execSync(`git log -1 --format=%cs -- "${f}"`, { cwd: root }).toString().trim(); } catch { return ''; } };
const SHARED = ['tools/site/shell.mjs', 'tools/site/content.mjs', 'tools/site/data.mjs'].map(gitDate);
const pageDate = (h) => [gitDate(`tools/site/${h === 'index.html' ? 'home' : h.replace('.html', '')}.mjs`), ...SHARED].filter(Boolean).sort().at(-1);
const urls = [...NAV.map(([h]) => [h, pageDate(h)]), ['blog/index.html', POSTS.map((p) => p.modified || p.date).sort().at(-1)], ...POSTS.map((p) => [postFile(p), p.modified || p.date])];
fs.writeFileSync(path.join(root, 'public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([h, d]) => `  <url><loc>${SITE}${cleanPath(h)}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(root, 'public/robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
// llms.txt: a plain-text summary for AI assistants, confirmed facts only (no prices, no unconfirmed services)
const llms = `# Cako Cake

> Vegetarian-only cake shop on Upper Kondhwa Road, Kasat Nagar, Bibvewadi (also spelt Bibwewadi), Pune, India. Open every day from 11 am to 12 midnight. Orders on WhatsApp.

- Name: Cako Cake (Marathi: केको केक)
- Address: ${ADDRESS}, Maharashtra, India
- Google Maps: https://maps.google.com/?cid=9271550597470120729 (plus code FV6G+C7)
- Phone and WhatsApp: ${PHONE_TEXT}
- Hours: every day, 11 am to 12 midnight
- Food: vegetarian only
- Prices: not listed on the website; the shop replies with the price on WhatsApp for each order
- Payment: ask on WhatsApp when ordering

## Pages
${NAV.map(([h, t]) => `- [${t}](${SITE}${cleanPath(h)})`).join('\n')}

## Blog
- [The Cako Cake blog](${SITE}blog/)
${POSTS.map((p) => `- [${p.h1.replace(/&nbsp;/g, ' ')}](${SITE}${cleanPath(postFile(p))}): ${p.summary}`).join('\n')}
`;
fs.writeFileSync(path.join(root, 'public/llms.txt'), llms);
console.log(`pages written: index, cakes, order, visit, gallery, 404, blog/ + ${POSTS.length} posts (+ sitemap.xml, robots.txt, llms.txt, assets/css/site.css)`);
