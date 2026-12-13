// 404 page. Cloudflare Pages serves 404.html (with status 404) for any path that has no file, instead of the home page.
// noindex, no canonical. Styles: the shared inner-page hero (20-pages.css) and .nf in 47-content.css.
import { icon } from './data.mjs';
import { WA_ORDER } from './content.mjs';
import { page } from './shell.mjs';

export default page({
  file: '404.html',
  title: 'Page not found | Cako Cake',
  description: 'This page is not on the Cako Cake website. See the cakes or order on WhatsApp from our shop on Upper Kondhwa Road, Bibvewadi.',
  robots: 'noindex, follow',
  bodyClass: 'page-404',
  body: `
  <section class="ihero nf" id="nf-top" data-ground="night" aria-labelledby="nf-title">
    <div class="ihero__glow nf__glow" aria-hidden="true"></div>
    <div class="wrap">
      <h1 class="display-l nf__title" id="nf-title">We can’t find that page</h1>
      <p class="lede nf__lede">The link may be old, or there’s a typo in the address. The shop is still open every day from 11 am to 12 midnight.</p>
      <p class="nf__links">
        <a class="btn btn--primary" href="index.html">Go to the home page</a>
        <a class="link" href="cakes.html">See the cakes</a>
        <a class="link" href="visit.html">Hours and directions</a>
        <a class="link" href="${WA_ORDER}" target="_blank" rel="noopener">${icon('b-whatsapp', 1)} Order on WhatsApp</a>
      </p>
    </div>
  </section>`,
});
