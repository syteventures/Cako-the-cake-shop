// Blog post 7 (plan item 20). Goes out before 14 February. Cake descriptions are the site's own (tools/site/data.mjs).
import { pic } from './kit.mjs';
import { ALT } from '../content.mjs';

const fig = (slug) => `<figure class="post__cake framed">${pic({ cake: slug, alt: ALT[slug] }, '(min-width: 800px) 360px, 60vw')}</figure>`;

export default {
  shelf: 'shop',
  slug: 'anniversary-cake-ideas-pune',
  date: '2026-12-13',
  order: 7, // plan item 20, post 7
  title: 'Anniversary and Valentine’s Day Cakes in Pune | Cako Cake',
  h1: 'Anniversary and Valentine’s cakes: red velvet heart or rasmalai?',
  crumb: 'Anniversary cakes',
  description: 'Two anniversary cakes from Cako Cake in Bibvewadi, Pune: the red velvet heart for two and the rasmalai cake for the family. Order on WhatsApp, collect by 12.',
  summary: 'A red velvet heart for two, or a rasmalai cake for the whole family. What’s in each, and how to order.',
  lede: 'Our anniversary advice is short. Get a red velvet heart if it’s just the two of you, or a rasmalai cake if the whole family is coming. Both are vegetarian, like everything at Cako Cake.',
  image: { cake: 'red-velvet-heart', alt: ALT['red-velvet-heart'] },
  related: ['midnight-birthday-cake-pune', 'order-cake-on-whatsapp'],
  cta: { title: 'Plan an anniversary cake', text: 'The order slip opens with the occasion set to anniversary and “Happy Anniversary” as the wish. Change it to whatever you want written.', button: 'Plan an anniversary cake', href: 'order.html?occasion=anniversary' },
  body: `
        <h2>The red velvet heart</h2>
        <p>Red velvet sponge with cream cheese cream, shaped like a heart and finished with chocolate hearts. It’s the one we suggest for two people, whether that’s an anniversary dinner or Valentine’s Day.</p>
        ${fig('red-velvet-heart-2')}
        <p>It’s on the <a href="cakes.html#cake-red-velvet-heart">Cakes page</a> too. To order one straight away, <a href="order.html#order-red-velvet-heart">open the order slip with the red velvet heart chosen</a>.</p>

        <h2>The rasmalai cake</h2>
        <p>Saffron cream, almond slivers and rasmalai on top. This is the cake for an anniversary where the whole family is at the table.</p>
        ${fig('rasmalai')}
        <p><a href="order.html#order-rasmalai">Order the rasmalai cake</a>, or look at it on the <a href="cakes.html#cake-rasmalai">Cakes page</a> first.</p>

        <h2>If neither feels right</h2>
        <p>The almond white chocolate cake is white chocolate, almonds and cream. It’s on the anniversary shortlist on our home page too. For anything else, look through all twenty-two cakes on the <a href="cakes.html">Cakes page</a>, or message us a photo of what you have in mind.</p>

        <h2>Valentine’s Day</h2>
        <p>In 2027, 14 February is a Sunday. We’re open every day from 11 am to 12 midnight. Message us on WhatsApp a few days early with the cake and the time you’ll collect it.</p>

        <h2>Planning a late surprise</h2>
        <p>If you want to bring the cake out at midnight, collect it from Upper Kondhwa Road before 12. Our post on <a href="blog/midnight-birthday-cake-pune.html">midnight cakes</a> walks through the timing, and the <a href="blog/order-cake-on-whatsapp.html">WhatsApp ordering guide</a> has an example message.</p>`,
};
