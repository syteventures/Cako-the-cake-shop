// Blog post 2 (plan item 20). Delivery is not confirmed (owner question 2), so the post says to ask on WhatsApp first.
import { PHONE_TEXT } from '../content.mjs';

export default {
  shelf: 'shop',
  slug: 'midnight-birthday-cake-pune',
  date: '2026-12-13',
  order: 2, // plan item 20, post 2
  title: 'Midnight Birthday Cake in Pune, Open Till 12 | Cako Cake',
  h1: 'Midnight birthday cake in Pune: how to get one before 12',
  crumb: 'Midnight birthday cake',
  description: 'Need a cake for a midnight birthday in Pune? Cako Cake in Bibvewadi is open every day till 12 midnight. Order on WhatsApp, then collect it before 12.',
  summary: 'We’re open till 12 every day. How to time the order so the cake is home before the candles.',
  lede: 'A midnight birthday means the cake has to be in the house before 12. Our counter on Upper Kondhwa Road stays open until 12 midnight every day, so a late plan can still work.',
  image: { shop: 'sign-lamp', alt: 'The red Cako sign glowing inside a white arch under a pendant lamp at Cako Cake' },
  related: ['birthday-cake-bibvewadi', 'order-cake-on-whatsapp'],
  cta: { title: 'Plan a midnight cake', text: 'The order slip opens WhatsApp with the occasion already filled in. Add the cake and the time you want to collect it.', button: 'Plan a midnight cake', href: 'order.html?occasion=midnight' },
  faq: [
    ['What time does Cako Cake close?', 'At 12 midnight, every day. We open at 11 am.'],
    ['Is everything at Cako Cake vegetarian?', 'Yes. Cako Cake is a vegetarian-only cake shop.'],
    ['Can you deliver the cake at midnight?', 'Ask us on WhatsApp before you plan on it. We’ll tell you what we can do for your address and time.'],
    ['How do I order?', `Message us on WhatsApp at ${PHONE_TEXT}, or fill in the order slip on our Order page. We reply with the price and the time the cake will be ready.`],
  ],
  body: `
        <h2>Order in the evening, collect before 12</h2>
        <p>The easy way is to sort the cake out earlier in the day and collect it late.</p>
        <ol>
          <li>Pick a cake on our <a href="cakes.html">Cakes page</a>. Screenshot it if that’s easier than typing the name.</li>
          <li>Send it to us on WhatsApp with the date and the time you want to collect it. If you’d like a name on top, ask in the same message.</li>
          <li>We reply with the price and the time the cake will be ready.</li>
          <li>Come to the shop on Upper Kondhwa Road and pick it up. Leave enough time to get home before 12.</li>
        </ol>
        <p>The order slip on our <a href="order.html?occasion=midnight">Order page</a> does steps 1 and 2 for you. It opens WhatsApp with your order already typed out.</p>

        <h2>Decided at 11 pm?</h2>
        <p>We’re open until 12, so come by. If you have a particular cake in mind, message us first and we’ll tell you whether it’s on the counter, so you don’t make the trip for nothing.</p>

        <h2>What about delivery?</h2>
        <p>If you want the cake brought to the house, ask us on WhatsApp before you plan the surprise around it. Tell us the address and the time, and we’ll give you a straight answer.</p>

        <h2>A few cakes for a late birthday</h2>
        <p>Our site pairs the midnight surprise with the <a href="cakes.html#cake-black-forest">black forest</a>, the <a href="cakes.html#cake-choco-zebra">choco zebra</a> and the <a href="cakes.html#cake-dark-chocolate-flake">dark chocolate flake</a>. All three are chocolate, and all of them are vegetarian, like everything we make. Our <a href="blog/birthday-cake-bibvewadi.html">birthday cakes post</a> has more.</p>`,
};
