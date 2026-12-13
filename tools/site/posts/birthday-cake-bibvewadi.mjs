// Blog post 4 (plan item 20). Names on cakes (F7) and serving sizes (F8) are not confirmed, so both are "ask us".
import { FEATURED } from '../data.mjs';
import { cakeList } from './kit.mjs';

export default {
  shelf: 'shop',
  slug: 'birthday-cake-bibvewadi',
  date: '2026-12-13',
  order: 4, // plan item 20, post 4
  title: 'Birthday Cake Ideas in Bibvewadi, Pune | Cako Cake',
  h1: 'Birthday cakes in Bibvewadi: eight cakes from our counter',
  crumb: 'Birthday cakes',
  description: 'Birthday cakes from Cako Cake, a vegetarian cake shop on Upper Kondhwa Road, Bibvewadi, Pune. Here are eight of our cakes and what goes into each one.',
  summary: 'Eight of our cakes with what goes into each one, plus how to ask for a name on top.',
  lede: 'These are the eight cakes we show first on our Cakes page. Every one of them is vegetarian, and you can order any of them on WhatsApp for a birthday in Bibvewadi or nearby.',
  image: { shop: 'candy-cakes', alt: 'A chocolate cake, a red heart cake and a yellow cake from Cako Cake on a table of coloured sweets' },
  related: ['order-cake-on-whatsapp', 'midnight-birthday-cake-pune'],
  cta: { title: 'Plan a birthday cake', text: 'Pick the cake on the order slip, add the date and the time, and send it on WhatsApp. We reply with the price and when it will be ready.', button: 'Plan a birthday cake', href: 'order.html?occasion=birthday' },
  body: `
        <h2>The cakes</h2>
        <p>Under each name is what goes into the cake. Tap “Order this cake” and the order slip opens with that cake already chosen.</p>
        ${cakeList(FEATURED)}
        <p>There are fourteen more on the <a href="cakes.html">Cakes page</a>, from mango to caramel nut.</p>

        <h2>Picking one for the birthday person</h2>
        <p>If the birthday person loves chocolate, start with the chocolate truffle or the black forest. If they’d rather have fruit, the pineapple cake is fresh cream with pineapple and glazed cherries. When the whole family is sharing, the rasmalai cake is a safe choice, with saffron cream and almond slivers on top.</p>

        <h2>For a kids’ party</h2>
        <p>The butterfly celebration cake has pink strawberry cream and golden butterflies. The vanilla sprinkle cake has chocolate lace and sprinkles. If your child wants a theme, ask us on WhatsApp about theme cakes and send a photo of what they have in mind.</p>

        <h2>A name on top</h2>
        <p>If you want a name or a short message written on the cake, ask when you order. Type it exactly as it should read, so there’s no confusion about spelling.</p>

        <h2>Which size?</h2>
        <p>Tell us how many people are coming and we’ll suggest a size. The price depends on the cake and the size, and we send it on WhatsApp for each order.</p>

        <h2>How to order</h2>
        <p>Message us on WhatsApp, or use the order slip on the <a href="order.html?occasion=birthday">Order page</a>. Our post on <a href="blog/order-cake-on-whatsapp.html">ordering on WhatsApp</a> has an example message you can copy. If the birthday starts at midnight, read <a href="blog/midnight-birthday-cake-pune.html">how to get a cake before 12</a>.</p>`,
};
