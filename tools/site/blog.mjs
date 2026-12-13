// The blog (plan item 20): the hub (blog/index.html) and one page per post (blog/<slug>.html).
// Posts live in tools/site/posts/<slug>.mjs, one object each. Confirmed facts only: anything the owner has not
// confirmed (delivery, sizes, egg, storage, 31 December hours) is written as "ask us on WhatsApp".
// Styles: the blog block in assets/css/src/47-content.css. Schema: BlogPosting + BreadcrumbList (+ FAQPage when a post has questions).
import { SITE, cleanPath, crumbs, part, icon } from './data.mjs';
import { WA_ORDER } from './content.mjs';
import { pic, credit, isWide } from './posts/kit.mjs';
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

// The hub's three sections. A post names its section with `shelf`.
const SHELVES = [
  { id: 'from-the-shop', key: 'shop', name: 'Ordering from Cako', blurb: 'Where we are, when we’re open, and how to get a cake for a birthday, an anniversary or New Year’s Eve.' },
  { id: 'know-your-cakes', key: 'cakes', name: 'Know your cakes', blurb: 'What goes into the cakes people ask us about, and how to tell similar ones apart.' },
  { id: 'plan-serve-store', key: 'plan', name: 'Plan, serve and store', blurb: 'How much cake to order, how to cut it, how to get it home and how long it keeps.' },
];
const shelfOf = Object.fromEntries(SHELVES.map((s) => [s.key, s]));

for (const { file, post } of loaded) {
  const missing = ['slug', 'shelf', 'date', 'title', 'h1', 'description', 'summary', 'lede', 'image', 'related', 'cta', 'body'].filter((k) => post[k] === undefined);
  if (missing.length) throw new Error(`tools/site/posts/${file}: missing ${missing.join(', ')}`);
  if (`${post.slug}.mjs` !== file) throw new Error(`tools/site/posts/${file}: slug must match the file name`);
  if (!shelfOf[post.shelf]) throw new Error(`tools/site/posts/${file}: shelf must be one of ${Object.keys(shelfOf).join(', ')}`);
}
export const POSTS = loaded.map((x) => x.post)
  .sort((a, b) => b.date.localeCompare(a.date) || (a.order ?? 99) - (b.order ?? 99) || a.slug.localeCompare(b.slug));
const bySlugPost = Object.fromEntries(POSTS.map((p) => [p.slug, p]));
export const postFile = (p) => `blog/${p.slug}.html`;
const HUB = 'blog/index.html';
const longDate = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const plain = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
const minutes = (p) => Math.max(2, Math.round((plain(p.lede + p.body).split(/\s+/).filter(Boolean).length + (p.faq || []).flat().join(' ').split(/\s+/).length) / 220));
const readTime = (p) => `${minutes(p)} min read`;
const shelfLink = (p) => `${HUB}#${shelfOf[p.shelf].id}`;

const picUrl = ({ shop, cake, stock }) => `${SITE}assets/img/${stock ? `blog/${stock}-1600` : shop ? `shop/${shop}-1600` : `cakes/${cake}-900`}.webp`;

// hub and "keep reading": a photo card; shelves: a compact row (thumbnail, title, summary, read time)
const card = (p) => `<li class="bcard">
          <figure class="bcard__fig framed">${pic(p.image, '(min-width: 1200px) 26vw, (min-width: 768px) 30vw, 92vw')}</figure>
          <h3 class="bcard__t"><a href="${postFile(p)}">${p.h1}</a></h3>
          <p class="bcard__d">${p.summary}</p>
          <p class="bcard__meta">${readTime(p)}</p>
        </li>`;
const row = (p) => `<li class="brow">
            <figure class="brow__fig">${pic(p.image, '120px')}</figure>
            <div class="brow__text">
              <h3 class="brow__t"><a href="${postFile(p)}">${p.h1}</a></h3>
              <p class="brow__d">${p.summary}</p>
              <p class="brow__meta">${readTime(p)}</p>
            </div>
          </li>`;

const crumbNav = (list) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${list.map(([name, file], i) => (i === list.length - 1
  ? `<li><span aria-current="page">${name}</span></li>`
  : `<li><a href="${file}">${name}</a></li>`)).join('')}</ol></nav>`;

const faqLd = (faq) => `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })),
})}</script>`;
const faqHtml = (faq) => `<section class="post__faq" aria-labelledby="questions">
          <h2 id="questions">Questions people ask us</h2>
          <div class="qa">${faq.map(([q, a]) => `
            <div class="qa__item"><h3 class="qa__q">${q}</h3><p class="qa__a">${a}</p></div>`).join('')}
          </div>
        </section>`;

// give every h2 in a post body an id, and list them for "In this guide"
const slugify = (s) => plain(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
const withIds = (body) => {
  const toc = [];
  const html = body.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, inner) => {
    let id = slugify(inner); while (toc.some((t) => t.id === id)) id += '-2';
    toc.push({ id, text: plain(inner).replace(/\s+/g, ' ').trim() });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html, toc };
};
const tocList = (toc) => `<ol class="toc__list" role="list">${toc.map((t) => `<li><a href="#${t.id}">${t.text}</a></li>`).join('')}</ol>`;

export function postPage(p) {
  const file = postFile(p);
  const shelf = shelfOf[p.shelf];
  const trail = [['Home', 'index.html'], ['Blog', HUB], [p.crumb || p.h1, file]];
  const article = {
    '@context': 'https://schema.org', '@type': 'BlogPosting',
    '@id': `${SITE}${cleanPath(file)}#post`,
    headline: p.h1.replace(/&nbsp;/g, ' '), description: p.description,
    image: [picUrl(p.image)], datePublished: p.date, dateModified: p.modified || p.date, inLanguage: 'en-IN',
    articleSection: shelf.name, timeRequired: `PT${minutes(p)}M`,
    author: { '@type': 'Organization', '@id': `${SITE}#bakery`, name: 'Cako Cake', url: SITE },
    publisher: { '@id': `${SITE}#bakery` },
    mainEntityOfPage: `${SITE}${cleanPath(file)}`,
    isPartOf: { '@type': 'Blog', '@id': `${SITE}blog/#blog` },
    about: { '@id': `${SITE}#bakery` },
  };
  const { html: bodyHtml, toc: bodyToc } = withIds(p.body.trim());
  const toc = p.faq ? [...bodyToc, { id: 'questions', text: 'Questions people ask us' }] : bodyToc;
  // keep reading: the post's own picks first, then the newest posts from the same section
  const more = [...p.related.map((s) => bySlugPost[s]).filter(Boolean), ...POSTS.filter((x) => x.shelf === p.shelf)]
    .filter((x, i, a) => x.slug !== p.slug && a.indexOf(x) === i).slice(0, 3);
  const wide = isWide(p.image);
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
    <header class="ihero bhero bhero--post${wide ? ' bhero--wide' : ''}" id="post-top" data-ground="night">
      <div class="ihero__glow bhero__glow" aria-hidden="true"></div>
      <div class="wrap bhero__grid">
        <div class="bhero__copy">
          ${crumbNav(trail)}
          <p class="bhero__shelf"><a href="${shelfLink(p)}">${shelf.name}</a></p>
          <h1 class="display-l bhero__title" id="post-title">${p.h1}</h1>
          <p class="lede bhero__dek">${p.summary}</p>
          <p class="bhero__meta"><span>By Cako Cake, Bibvewadi</span><time datetime="${p.date}">${longDate(p.date)}</time><span>${readTime(p)}</span></p>
        </div>
        <figure class="bhero__fig"><div class="bhero__photo framed">${pic(p.image, wide ? '(min-width: 1200px) 50vw, 92vw' : '(min-width: 1200px) 34vw, (min-width: 768px) 60vw, 92vw', { eager: true })}</div>${credit(p.image)}</figure>
      </div>
    </header>
    <section class="sec post__sec" data-ground="paper">
      <div class="wrap post__grid">
        <aside class="post__side" aria-label="In this guide">
          <div class="toc">
            <p class="toc__t">In this guide</p>
            ${tocList(toc)}
            <p class="toc__acts"><a class="link" href="${p.cta.href || WA_ORDER}"${p.cta.href ? '' : ' target="_blank" rel="noopener"'}>${p.cta.button}</a><a class="link" href="${HUB}">All guides</a></p>
          </div>
        </aside>
        <div class="post__main">
          <div class="post__answer">
            <h2 class="post__answer-t">The short answer</h2>
            <p>${p.lede}</p>
          </div>
          <details class="toc toc--fold">
            <summary class="toc__t">In this guide</summary>
            ${tocList(toc)}
          </details>
          <div class="post__body">
          ${bodyHtml}
          </div>
          ${p.faq ? faqHtml(p.faq) : ''}
          <div class="post__cta" data-ground="night">
            <h2 class="post__cta-t">${p.cta.title}</h2>
            <p>${p.cta.text}</p>
            <p class="post__acts"><a class="btn btn--primary" href="${p.cta.href || WA_ORDER}"${p.cta.href ? '' : ' target="_blank" rel="noopener"'}>${p.cta.href ? '' : icon('b-whatsapp', 1)}<span>${p.cta.button}</span></a><a class="link" href="cakes.html">See all the cakes</a><a class="link" href="visit.html">Hours and directions</a></p>
          </div>
        </div>
      </div>
    </section>
  </article>
  <section class="sec bmore" data-ground="night-2" aria-labelledby="more-title">
    <div class="wrap">
      <div class="bmore__head">
        <h2 class="h2" id="more-title">Keep reading</h2>
        <a class="link" href="${HUB}">All guides</a>
      </div>
      <ul class="blist" role="list">
        ${more.map(card).join('\n        ')}
      </ul>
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
  const lead = POSTS.find((p) => p.featured) || POSTS[0];
  const grounds = ['paper-2', 'paper', 'night-2'];
  const shelves = SHELVES.map((s, i) => {
    const list = POSTS.filter((p) => p.shelf === s.key && p !== lead);
    return `
  <section class="sec bshelf" id="${s.id}" data-ground="${grounds[i]}" aria-labelledby="${s.id}-title">
    <div class="wrap bshelf__grid">
      <div class="bshelf__head">
        <h2 class="h2 bshelf__title" id="${s.id}-title">${s.name}</h2>
        <p class="bshelf__blurb">${s.blurb}</p>
      </div>
      <ul class="brows" role="list">
          ${list.map(row).join('\n          ')}
      </ul>
    </div>
  </section>`;
  }).join('');
  return page({
    file: HUB,
    title: 'Cako Cake Blog: Cake Guides from Bibvewadi, Pune',
    description: 'Cake guides from Cako Cake, a vegetarian cake shop on Upper Kondhwa Road, Bibvewadi, Pune: cake types, how much to order, cutting, carrying and ordering on WhatsApp.',
    ogTitle: 'The Cako Cake blog',
    bodyClass: 'page-blog',
    jsonld: [part('jsonld.html'), `<script type="application/ld+json">${JSON.stringify(blog)}</script>`, crumbs(trail)].join('\n'),
    body: `
  <section class="ihero bhero bhero--hub" id="blog-top" data-ground="night" aria-labelledby="blog-title">
    <div class="ihero__glow bhero__glow" aria-hidden="true"></div>
    <div class="wrap bhero__grid">
      <div class="bhero__copy">
        ${crumbNav(trail)}
        <h1 class="display-l bhero__title" id="blog-title">Notes from our cake shop in Bibvewadi</h1>
        <p class="lede bhero__dek">We’re Cako Cake, a vegetarian cake shop on Upper Kondhwa Road. People ask us the same things on WhatsApp every week, so we wrote the answers down.</p>
      </div>
      <nav class="bindex" aria-label="Blog sections">
        <ul role="list">${SHELVES.map((s) => `
          <li><a href="#${s.id}"><span class="bindex__name">${s.name}</span><span class="bindex__n">${POSTS.filter((p) => p.shelf === s.key).length} guides</span></a></li>`).join('')}
        </ul>
      </nav>
    </div>
  </section>
  <section class="sec bfeat" data-ground="paper" aria-labelledby="feat-title">
    <div class="wrap bfeat__grid">
      <figure class="bfeat__fig framed">${pic(lead.image, '(min-width: 1200px) 44vw, 92vw', { eager: true })}</figure>
      <div class="bfeat__text">
        <p class="bfeat__shelf"><a href="${shelfLink(lead)}">${shelfOf[lead.shelf].name}</a></p>
        <h2 class="h2 bfeat__title" id="feat-title"><a href="${postFile(lead)}">${lead.h1}</a></h2>
        <p class="lede bfeat__d">${lead.summary}</p>
        <p class="bfeat__meta">${readTime(lead)}</p>
        <p><a class="btn btn--primary" href="${postFile(lead)}"><span>Read the guide</span></a></p>
      </div>
    </div>
  </section>${shelves}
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
