// The blog (plan item 20): the hub (blog/index.html) and one page per post (blog/<slug>.html).
// Posts live in tools/site/posts/<slug>.mjs, one object each. Confirmed facts only: anything the owner has not
// confirmed (delivery, sizes, egg, storage, 31 December hours) is written as "ask us on WhatsApp".
// Styles: the blog block in assets/css/src/47-content.css. Schema: BlogPosting + BreadcrumbList (+ FAQPage when a post has questions).
import { SITE, cleanPath, crumbs, part, icon } from './data.mjs';
import { WA_ORDER } from './content.mjs';
import { pic } from './posts/kit.mjs';
import { page } from './shell.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { root } from './data.mjs';

// Every tools/site/posts/<slug>.mjs is a post (kit.mjs and files starting with "_" are not). Adding a post is one new
// file there: the hub list, the related links, the sitemap, llms.txt, the schema and the Vite inputs all pick it up.
// Order on the hub: newest date first, then the optional `order` number (lower first), then the slug.
const POST_DIR = path.join(root, 'tools/site/posts');
const loaded = await Promise.all(fs.readdirSync(POST_DIR).filter((f) => f.endsWith('.mjs') && f !== 'kit.mjs' && !f.startsWith('_'))
  .map(async (f) => ({ file: f, post: (await import(pathToFileURL(path.join(POST_DIR, f)).href)).default })));
for (const { file, post } of loaded) {
  const missing = ['slug', 'date', 'title', 'h1', 'description', 'summary', 'lede', 'image', 'related', 'cta', 'body'].filter((k) => post[k] === undefined);
  if (missing.length) throw new Error(`tools/site/posts/${file}: missing ${missing.join(', ')}`);
  if (`${post.slug}.mjs` !== file) throw new Error(`tools/site/posts/${file}: slug must match the file name`);
}
export const POSTS = loaded.map((x) => x.post)
  .sort((a, b) => b.date.localeCompare(a.date) || (a.order ?? 99) - (b.order ?? 99) || a.slug.localeCompare(b.slug));
const bySlugPost = Object.fromEntries(POSTS.map((p) => [p.slug, p]));
export const postFile = (p) => `blog/${p.slug}.html`;
const HUB = 'blog/index.html';
const longDate = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const picUrl = ({ shop, cake }) => `${SITE}assets/img/${shop ? `shop/${shop}-1600` : `cakes/${cake}-900`}.webp`;

const card = (p, headTag = 'h3') => `<li class="bcard">
          <figure class="bcard__fig framed">${pic(p.image, '(min-width: 1200px) 30vw, (min-width: 768px) 45vw, 92vw')}</figure>
          <${headTag} class="bcard__t"><a href="${postFile(p)}">${p.h1}</a></${headTag}>
          <p class="bcard__d">${p.summary}</p>
          <p class="bcard__meta"><time datetime="${p.date}">${longDate(p.date)}</time></p>
        </li>`;

const crumbNav = (list) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${list.map(([name, file], i) => (i === list.length - 1
  ? `<li><span aria-current="page">${name}</span></li>`
  : `<li><a href="${file}">${name}</a></li>`)).join('')}</ol></nav>`;

const faqLd = (faq) => `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })),
})}</script>`;
const faqHtml = (faq) => `<h2 id="questions">Questions people ask us</h2>
        <div class="qa">${faq.map(([q, a]) => `
          <div class="qa__item"><h3 class="qa__q">${q}</h3><p class="qa__a">${a}</p></div>`).join('')}
        </div>`;

export function postPage(p) {
  const file = postFile(p);
  const trail = [['Home', 'index.html'], ['Blog', HUB], [p.crumb || p.h1, file]];
  const article = {
    '@context': 'https://schema.org', '@type': 'BlogPosting',
    '@id': `${SITE}${cleanPath(file)}#post`,
    headline: p.h1.replace(/&nbsp;/g, ' '), description: p.description,
    image: [picUrl(p.image)], datePublished: p.date, dateModified: p.modified || p.date, inLanguage: 'en-IN',
    author: { '@type': 'Organization', '@id': `${SITE}#bakery`, name: 'Cako Cake', url: SITE },
    publisher: { '@id': `${SITE}#bakery` },
    mainEntityOfPage: `${SITE}${cleanPath(file)}`,
    isPartOf: { '@type': 'Blog', '@id': `${SITE}blog/#blog` },
    about: { '@id': `${SITE}#bakery` },
  };
  const related = p.related.map((s) => bySlugPost[s]).filter(Boolean);
  return page({
    file,
    title: p.title,
    description: p.description,
    ogTitle: p.ogTitle || p.h1,
    ogType: 'article',
    bodyClass: 'page-post',
    jsonld: [part('jsonld.html'), `<script type="application/ld+json">${JSON.stringify(article)}</script>`, crumbs(trail), p.faq ? faqLd(p.faq) : ''].filter(Boolean).join('\n'),
    body: `
  <article class="post" aria-labelledby="post-title">
    <section class="ihero bhero" id="post-top" data-ground="night">
      <div class="ihero__glow bhero__glow" aria-hidden="true"></div>
      <div class="wrap bhero__wrap">
        ${crumbNav(trail)}
        <h1 class="display-l bhero__title" id="post-title">${p.h1}</h1>
        <p class="lede bhero__lede">${p.lede}</p>
        <p class="bhero__meta">By Cako Cake, Upper Kondhwa Road, Bibvewadi · <time datetime="${p.date}">${longDate(p.date)}</time></p>
      </div>
    </section>
    <section class="sec post__sec" data-ground="paper">
      <div class="post__wrap">
        <figure class="post__fig framed">${pic(p.image, '(min-width: 800px) 736px, 92vw', { eager: true })}</figure>
        <div class="post__body">
        ${p.body.trim()}
        ${p.faq ? faqHtml(p.faq) : ''}
        </div>
        <div class="post__cta" data-ground="night">
          <h2 class="post__cta-t">${p.cta.title}</h2>
          <p>${p.cta.text}</p>
          <p class="post__acts"><a class="btn btn--primary" href="${p.cta.href || WA_ORDER}"${p.cta.href ? '' : ' target="_blank" rel="noopener"'}>${p.cta.href ? '' : icon('b-whatsapp', 1)}<span>${p.cta.button}</span></a><a class="link" href="cakes.html">See all the cakes</a><a class="link" href="visit.html">Hours and directions</a></p>
        </div>
      </div>
    </section>
  </article>
  <section class="sec bmore" data-ground="night-2" aria-labelledby="more-title">
    <div class="wrap">
      <h2 class="h2" id="more-title">More from the blog</h2>
      <ul class="blist" role="list">
        ${related.map((r) => card(r)).join('\n        ')}
      </ul>
      <p class="bmore__all"><a class="link" href="${HUB}">All blog posts</a></p>
    </div>
  </section>`,
  });
}

export function hubPage() {
  const blog = {
    '@context': 'https://schema.org', '@type': 'Blog', '@id': `${SITE}blog/#blog`,
    name: 'The Cako Cake blog', url: `${SITE}blog/`, inLanguage: 'en-IN',
    publisher: { '@id': `${SITE}#bakery` },
    blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', '@id': `${SITE}${cleanPath(postFile(p))}#post`, headline: p.h1.replace(/&nbsp;/g, ' '), url: `${SITE}${cleanPath(postFile(p))}`, datePublished: p.date })),
  };
  const trail = [['Home', 'index.html'], ['Blog', HUB]];
  return page({
    file: HUB,
    title: 'Cako Cake Blog: Cake Shop Notes from Bibvewadi, Pune',
    description: 'Guides from Cako Cake, a vegetarian cake shop on Upper Kondhwa Road, Bibvewadi, Pune, on ordering a cake on WhatsApp and getting one before midnight.',
    ogTitle: 'The Cako Cake blog',
    bodyClass: 'page-blog',
    jsonld: [part('jsonld.html'), `<script type="application/ld+json">${JSON.stringify(blog)}</script>`, crumbs(trail)].join('\n'),
    body: `
  <section class="ihero bhero" id="blog-top" data-ground="night" aria-labelledby="blog-title">
    <div class="ihero__glow bhero__glow" aria-hidden="true"></div>
    <div class="wrap bhero__wrap">
      ${crumbNav(trail)}
      <h1 class="display-l bhero__title" id="blog-title">Notes from our cake shop in Bibvewadi</h1>
      <p class="lede bhero__lede">We’re Cako Cake, a vegetarian cake shop on Upper Kondhwa Road in Kasat Nagar, Bibvewadi. People ask us the same things on WhatsApp every week, so we wrote the answers down here.</p>
    </div>
  </section>
  <section class="sec bhub" data-ground="night-2" aria-labelledby="posts-title">
    <div class="wrap">
      <h2 class="h2" id="posts-title">Guides and cake ideas</h2>
      <ul class="blist" role="list">
        ${POSTS.map((p) => card(p)).join('\n        ')}
      </ul>
    </div>
  </section>
  <section class="sec bhub__about" data-ground="paper" aria-labelledby="about-title">
    <div class="wrap ip-grid">
      <h2 class="h2 gtext__title" id="about-title">About the shop</h2>
      <div class="gtext__body">
        <p>The shop is at Survey 658/9, Ambika Nagar, Upper Kondhwa Road, Kasat Nagar, Bibvewadi, Pune 411037. You may also see the area spelt Bibwewadi. We’re open every day from 11 am to 12 midnight, and everything we sell is vegetarian.</p>
        <p>We don’t put prices on the website. Message us on WhatsApp with the cake you like and we reply with the price and the time it will be ready. Questions about egg, sizes or delivery go in the same chat, before you order.</p>
        <p class="gtext__links"><a class="link" href="cakes.html">See the cakes</a><a class="link" href="order.html">Order a cake</a><a class="link" href="visit.html">Hours and directions</a></p>
      </div>
    </div>
  </section>`,
  });
}
