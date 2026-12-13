// The page shell (brief section 8): head, header, phone menu, footer, phone action bar, scripts.
import fs from 'node:fs';
import path from 'node:path';
import { SITE, DIRECTIONS, icon, part, root, cleanPath } from './data.mjs';
import { WA_ORDER, TEL, PHONE_TEXT, ADDRESS, EMAIL } from './content.mjs';

export const NAV = [['index.html', 'Home'], ['cakes.html', 'Cakes'], ['order.html', 'Order'], ['visit.html', 'Visit'], ['gallery.html', 'Gallery']];
// header nav (copy deck): Cakes, Occasions, Order, Visit
const MENU = [['index.html', 'Home'], ['cakes.html', 'Cakes'], ['index.html#occasions', 'Occasions'], ['gallery.html', 'Gallery'], ['order.html', 'Order'], ['visit.html', 'Visit']];
// only the two faces used above the fold on every page (brief section 3), self-hosted (assets/css/src/00-fonts.css):
// preload the latin files the first screen uses, so text paints in the right face without waiting for the stylesheet
export const FONT_LINKS = ['playfair-display-normal-latin', 'playfair-display-italic-latin', 'dm-sans-normal-latin']
  .map((f) => `<link rel="preload" href="/assets/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('\n');

export const statusPill = (cls = '') => `<p class="status-chip${cls ? ` ${cls}` : ''}"><span class="status-chip__dot" aria-hidden="true"></span><span data-live data-open="Open till 12 tonight" data-closed="Opens at 11 am">Open 11 am to 12 midnight</span></p>`;
export const motionButton = (cls = '') => `<button class="icon-btn motion-btn${cls ? ` ${cls}` : ''}" type="button" aria-pressed="false" data-motion-toggle><span class="motion-btn__pause">${icon('i-pause', 1)}</span><span class="motion-btn__play">${icon('i-play', 1)}</span><span class="visually-hidden" data-motion-label>Pause motion</span></button>`;

export function page({ file, title, description, body, jsonld = '', preload = '', parts = [], bodyClass = '', ogTitle = '', robots = 'index, follow, max-image-preview:large', ogType = 'website' }) {
  const attr = (v) => String(v).replace(/"/g, "&quot;"); // a quote in a title or description must not end the attribute
  const current = (h) => (h === file ? ' aria-current="page"' : '');
  const nav = MENU.map(([h, t]) => `<li><a href="${h}"${current(h)}>${t}</a></li>`).join('');
  const side = (hs) => hs.map((h) => MENU.find(([x]) => x === h)).map(([h, t]) => `<li><a href="${h}"${current(h)}>${t}</a></li>`).join('');
  const url = SITE + cleanPath(file);
  return `<!doctype html>
<html lang="en-IN" class="is-open">
<head>
<meta charset="utf-8">
<script>(function(d){d.classList.add('js');try{if(localStorage.getItem('cako-motion')==='paused')d.setAttribute('data-motion','paused')}catch(e){}})(document.documentElement)</script>
<script>(function(d){try{var off=localStorage.getItem('cako-motion')==='paused'||matchMedia('(prefers-reduced-motion: reduce)').matches;if(off)return;var n=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0],t=n?n.type:'navigate',inside=false;try{inside=!!document.referrer&&new URL(document.referrer).origin===location.origin}catch(e){}if(t==='reload'||/[?&]preloader/.test(location.search)||(t==='navigate'&&!inside))d.classList.add('has-pre')}catch(e){}})(document.documentElement)</script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${attr(description)}">
<meta name="robots" content="${robots}">
${robots.startsWith('noindex') ? '' : `<link rel="canonical" href="${url}">\n`}
<meta name="theme-color" content="#211410">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="assets/icons/app/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="assets/icons/app/apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Cako Cake">
<meta property="og:locale" content="en_IN">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${attr(ogTitle || title)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:image" content="${SITE}assets/img/og-cako.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Cakes from Cako Cake, Bibvewadi, Pune.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image:alt" content="Cakes from Cako Cake, Bibvewadi, Pune.">
${FONT_LINKS}
${preload}<link rel="stylesheet" href="assets/css/site.css">
${jsonld}
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
<div class="pre" id="pre" aria-hidden="true">
  <div class="pre__door pre__door--l"></div><div class="pre__door pre__door--r"></div>
  <div class="pre__sprinkles"></div>
  <div class="pre__stage">
    <div class="pre__glow"></div>
    <div class="pre__art">
      <i class="pre__s pre__s--1"></i><i class="pre__s pre__s--2"></i><i class="pre__s pre__s--3"></i><i class="pre__s pre__s--4"></i>
      <svg class="pre__svg" viewBox="0 0 300 380" focusable="false">
        <defs>
          <linearGradient id="pre-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7BC"/><stop offset="1" stop-color="#C8903F"/></linearGradient>
          <linearGradient id="pre-cream" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFBF5"/><stop offset="1" stop-color="#F3DCC8"/></linearGradient>
        </defs>
        <path class="pre__arch pre__arch--a" pathLength="1" d="M10 372V150a140 140 0 0 1 280 0V372"/>
        <path class="pre__arch pre__arch--b" pathLength="1" d="M28 372V150a122 122 0 0 1 244 0V372"/>
        <g transform="translate(50 150)">
          <g class="pre__part pre__part--plate"><ellipse cx="100" cy="196" rx="92" ry="10" fill="url(#pre-gold)"/><rect x="88" y="198" width="24" height="14" rx="3" fill="url(#pre-gold)"/><ellipse cx="100" cy="212" rx="36" ry="5" fill="url(#pre-gold)"/></g>
          <g class="pre__part pre__part--t1"><rect x="26" y="138" width="148" height="56" rx="9" fill="url(#pre-cream)"/><path d="M26 147a9 9 0 0 1 9-9h130a9 9 0 0 1 9 9v5H26z" fill="#4A1F14"/><g fill="#4A1F14"><rect x="38" y="148" width="9" height="18" rx="4.5"/><rect x="68" y="148" width="9" height="26" rx="4.5"/><rect x="104" y="148" width="9" height="15" rx="4.5"/><rect x="136" y="148" width="9" height="23" rx="4.5"/><rect x="158" y="148" width="9" height="13" rx="4.5"/></g><g fill="#F5A3B5"><circle cx="48" cy="184" r="3.6"/><circle cx="82" cy="186" r="3.6"/><circle cx="118" cy="184" r="3.6"/><circle cx="152" cy="186" r="3.6"/></g><g fill="#F2C27A"><circle cx="65" cy="185" r="2.6"/><circle cx="100" cy="186" r="2.6"/><circle cx="135" cy="185" r="2.6"/></g></g>
          <g class="pre__part pre__part--t2"><rect x="46" y="98" width="108" height="46" rx="8" fill="url(#pre-cream)"/><path d="M46 106a8 8 0 0 1 8-8h92a8 8 0 0 1 8 8v5H46z" fill="#6B3322"/><g fill="#6B3322"><rect x="58" y="108" width="8" height="15" rx="4"/><rect x="90" y="108" width="8" height="22" rx="4"/><rect x="120" y="108" width="8" height="13" rx="4"/><rect x="138" y="108" width="8" height="18" rx="4"/></g><g fill="#F5A3B5"><circle cx="70" cy="136" r="3.2"/><circle cx="100" cy="137" r="3.2"/><circle cx="130" cy="136" r="3.2"/></g></g>
          <g class="pre__part pre__part--t3"><rect x="66" y="64" width="68" height="38" rx="7" fill="url(#pre-cream)"/><path d="M66 71a7 7 0 0 1 7-7h54a7 7 0 0 1 7 7v4H66z" fill="#4A1F14"/><g fill="#4A1F14"><rect x="77" y="72" width="8" height="14" rx="4"/><rect x="104" y="72" width="8" height="20" rx="4"/><rect x="121" y="72" width="7" height="11" rx="3.5"/></g><circle cx="100" cy="64" r="6" fill="#D7262B"/><path d="M100 58c2-5 6-7 9-7" stroke="#2E7D32" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>
          <g class="pre__part pre__part--candles"><rect x="82" y="34" width="7" height="34" rx="2" fill="#FFF8F0"/><rect x="111" y="34" width="7" height="34" rx="2" fill="#FFF8F0"/><path d="M82 44l7-4M82 53l7-4M111 44l7-4M111 53l7-4" stroke="#E58A9B" stroke-width="2.4"/></g>
          <path class="pre__flame" d="M85.5 31c-5-5-4-11 0-16 4 5 5 11 0 16z" fill="#FFB547"/>
          <path class="pre__flame pre__flame--2" d="M114.5 31c-5-5-4-11 0-16 4 5 5 11 0 16z" fill="#FFB547"/>
        </g>
      </svg>
      <div class="pre__badge"><img src="/assets/brand/cako-badge.svg" width="88" height="88" alt=""></div>
    </div>
    <p class="pre__tag"><span>Bringing</span> <span>sweetness</span> <span>to every</span> <span>occasion.</span></p>
    <div class="pre__load"><div class="pre__bar"><i class="pre__fill"></i></div><p class="pre__meta"><span>Baking</span><span class="pre__num">0</span><span>%</span></p></div>
  </div>
</div>
<a class="skip" href="#main">Skip to content</a>
${part('sprite.html')}
<header class="top" data-top>
  <div class="wrap top__bar">
    <a class="top__logo" href="index.html" aria-label="Cako Cake, home"><img src="/assets/brand/cako-badge.svg" width="44" height="44" alt=""></a>
    <nav class="nav" aria-label="Main">
      <ul class="nav__side nav__side--l">${side(['index.html', 'cakes.html', 'index.html#occasions'])}</ul>
      <a class="brand" href="index.html" aria-label="Cako Cake, home"><span class="brand__bow" aria-hidden="true"></span><img src="assets/brand/cako-badge.svg" width="76" height="76" alt=""></a>
      <ul class="nav__side nav__side--r">${side(['gallery.html', 'visit.html'])}</ul>
    </nav>
    <div class="top__right">
      <a class="btn btn--secondary btn--sm top__callnow" aria-label="Call now" href="${TEL}">${icon('i-phone')}<span>Call now</span></a>
      <a class="btn btn--primary btn--sm top__order" href="order.html"${current('order.html')}>Order a cake</a>
      <button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="menu" data-menu-open>${icon('i-menu')}<span class="visually-hidden">Menu</span></button>
    </div>
  </div>
  <span class="top__ribbon" aria-hidden="true"></span>
</header>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" tabindex="-1" hidden>
  <div class="menu__head wrap"><img src="assets/brand/cako-badge.svg" width="52" height="52" alt="" loading="lazy"><button class="icon-btn menu-btn" type="button" data-menu-close>${icon('i-x')}<span class="visually-hidden">Close menu</span></button></div>
  <nav class="menu__nav wrap" aria-label="Phone menu"><ul>${MENU.map(([h, t]) => `<li><a href="${h}"${current(h)}>${t}</a></li>`).join('')}</ul></nav>
  <div class="menu__foot wrap">
    ${statusPill()}
    <div class="menu__actions">
      <a class="btn btn--primary" href="${WA_ORDER}" target="_blank" rel="noopener">${icon('b-whatsapp', 1)}<span>WhatsApp</span></a>
      <a class="btn btn--secondary" href="${TEL}">${icon('i-phone')}<span>Call</span></a>
    </div>
  </div>
</div>
<main id="main">
${body}
</main>
<footer class="foot">
  <div class="wrap">
    <div class="foot__grid">
      <div class="foot__brand">
        <a class="foot__logo" href="index.html" aria-label="Cako Cake, home"><img src="assets/brand/cako-badge.svg" width="88" height="88" alt="" loading="lazy" decoding="async"></a>
        <p class="foot__name">Cako Cake</p>
        <address class="foot__address">
          <a href="${DIRECTIONS}" target="_blank" rel="noopener">${ADDRESS}</a>
        </address>
      </div>
      <div class="foot__col"><h2 class="foot__h">Hours</h2><p class="foot__hours"><span>Open every day</span><span>11 am to 12 midnight</span></p>${statusPill()}</div>
      <div class="foot__col"><h2 class="foot__h" id="foot-pages">Pages</h2><nav aria-labelledby="foot-pages"><ul class="foot__links"><li><a href="cakes.html">Cakes</a></li><li><a href="order.html">Order a cake</a></li><li><a href="visit.html">Visit</a></li><li><a href="blog/index.html"${current('blog/index.html')}>Blog</a></li><li><a href="${DIRECTIONS}" target="_blank" rel="noopener">Get directions</a></li></ul></nav></div>
      <div class="foot__col"><h2 class="foot__h" id="foot-contact">Contact</h2><ul class="foot__links foot__contact" aria-labelledby="foot-contact"><li class="foot__wa"><a class="btn btn--secondary" href="${TEL}">${icon('i-phone')}<span>Call now</span></a></li><li class="foot__wa"><a class="btn btn--primary" href="${WA_ORDER}" target="_blank" rel="noopener">${icon('b-whatsapp', 1)}<span>Chat on WhatsApp</span></a></li>${EMAIL ? `<li class="foot__wa"><a class="btn btn--secondary foot__mail" href="mailto:${EMAIL}">${icon('i-mail')}<span>${EMAIL}</span></a></li>` : ''}</ul></div>
    </div>
    <div class="foot__legal"><p>© ${new Date().getFullYear()} Cako Cake · Bibvewadi, Pune</p><div class="foot__tools"><a class="link" href="#main">Back to top</a><button class="motion-link" type="button" aria-pressed="false" data-motion-toggle><span data-motion-label>Pause motion</span></button></div></div>
  </div>
</footer>
<a class="wa-fab" href="${WA_ORDER}" target="_blank" rel="noopener" aria-label="Order on WhatsApp">${icon('b-whatsapp', 1)}</a>
<nav class="actionbar" aria-label="Quick actions">
  <a class="actionbar__btn actionbar__btn--wa" href="${WA_ORDER}" target="_blank" rel="noopener">${icon('b-whatsapp', 1)}<span>WhatsApp</span></a>
  <a class="actionbar__btn" href="${TEL}">${icon('i-phone')}<span>Call</span></a>
  <a class="actionbar__btn" href="${DIRECTIONS}" target="_blank" rel="noopener">${icon('i-navigation')}<span>Directions</span></a>
</nav>
<script>(function(){var d=document.documentElement,el=document.getElementById('pre');if(!el)return;if(!d.classList.contains('has-pre')){el.parentNode.removeChild(el);return}
var bar=el.querySelector('.pre__fill'),num=el.querySelector('.pre__num'),t0=performance.now(),MIN=1300,MAX=6000,loaded=document.readyState==='complete',p=0,done=false;
addEventListener('load',function(){loaded=true});
function out(){el.classList.add('pre--out');d.classList.remove('has-pre');d.classList.add('pre-leaving');setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el);d.classList.remove('pre-leaving')},850)}
var last=t0;
function tick(now){var dt=Math.min(now-last,100),t=now-t0,x=Math.min(t/MIN,1),target=(1-Math.pow(1-x,2))*.95;last=now;if((loaded&&t>=MIN)||t>=MAX)target=1;p+=(target-p)*(1-Math.exp(-dt/110));if(target===1&&p>.994)p=1;bar.style.setProperty('--p',p);num.textContent=Math.round(p*100);if(p>=1&&!done){done=true;setTimeout(out,120);return}requestAnimationFrame(tick)}
requestAnimationFrame(tick)})()</script>
<script type="module" src="/src/entries/${parts.includes('home') ? 'home' : parts.includes('gallery') ? 'gallery' : parts.includes('midnight') ? 'visit' : 'base'}.js"></script>
</body>
</html>
`;
}
