// Template for a new blog post. Files starting with "_" are skipped, so this one is never built.
// To add a post: copy this file to tools/site/posts/<slug>.mjs (the file name must equal `slug`), fill it in,
// then run `npm run pages`. The hub, the related-post cards, sitemap.xml (with lastmod), llms.txt, the BlogPosting
// and BreadcrumbList schema and the Vite build inputs all pick the new file up on their own.
// Rules: confirmed facts only. No prices, ratings, review counts or awards. Anything the owner has not confirmed
// (delivery, sizes, egg, storage, special-day hours) is written as "ask us on WhatsApp".
import { cakeList } from './kit.mjs'; // optional: cakeList(['rasmalai', 'black-forest']) renders cakes with photo, name, description

export default {
  shelf: 'cakes', // cakes | plan | shop (the hub section)
  slug: 'my-new-post',                // URL: https://cako-cake.in/blog/my-new-post
  date: '2026-12-13',                 // datePublished (YYYY-MM-DD); newest posts are listed first on the hub
  // modified: '2027-01-10',          // optional dateModified (also the sitemap lastmod)
  // order: 1,                        // optional tie-break when two posts share a date (lower first)
  title: 'Title Tag Under 60 Characters | Cako Cake',   // <title>, 30 to 60 characters
  h1: 'The heading people see on the page',
  crumb: 'Short breadcrumb name',     // optional; defaults to h1
  description: 'Meta description, 120 to 160 characters, saying what the reader gets from the post.',
  summary: 'One or two sentences for the hub card and llms.txt.',
  lede: 'The opening paragraph under the heading.',
  image: { cake: 'black-forest', alt: 'What the photo actually shows' }, // or { shop: 'interior', alt: '...' } (public/assets/img/shop/<name>-800|1600.webp)
  related: ['order-cake-on-whatsapp', 'birthday-cake-bibvewadi'], // slugs of other posts, shown as cards at the end
  cta: { title: 'Order a cake', text: 'One line above the button.', button: 'Order on WhatsApp' }, // add href: 'order.html?occasion=birthday' to link to the order slip instead of WhatsApp
  // faq: [['Question?', 'Answer.']],  // optional: shown on the page and added as FAQPage schema
  body: `
        <h2>First section</h2>
        <p>Text. Link to other pages with relative file names: <a href="cakes.html">Cakes</a>, <a href="order.html">Order</a>,
        <a href="visit.html">Visit</a>, <a href="blog/order-cake-on-whatsapp.html">another post</a>. The build turns them into clean URLs.</p>`,
};
