// Blog post 6 (plan item 20). Payment (F9) and prices (F14) are answered as the site answers them: ask on WhatsApp.
import { PHONE_TEXT, WA_CUSTOM } from '../content.mjs';

export default {
  shelf: 'shop',
  slug: 'order-cake-on-whatsapp',
  date: '2026-12-13',
  order: 6, // plan item 20, post 6
  title: 'How to Order a Cake on WhatsApp in Pune | Cako Cake',
  h1: 'How to order a cake on WhatsApp from Cako Cake',
  crumb: 'Order on WhatsApp',
  description: 'Order a cake from Cako Cake in Bibvewadi, Pune on WhatsApp: send the cake, the date and the time, get the price and the ready time, then collect it.',
  summary: 'What to put in the message, with an example you can copy.',
  lede: `You can order any of our cakes on WhatsApp. The number is ${PHONE_TEXT}, the same one you call. Send the details below and we can reply with a price straight away.`,
  image: { shop: 'cakes-table', alt: 'Three cakes from Cako Cake seen from above on a table of coloured sweets' },
  related: ['birthday-cake-bibvewadi', 'cake-shop-upper-kondhwa-road-bibvewadi'],
  cta: { title: 'Ready to order?', text: 'Open WhatsApp with a greeting already typed, then add the cake, the date and the time.', button: 'Order on WhatsApp' },
  faq: [
    ['How much does a cake cost at Cako Cake?', 'We don’t list prices on the website. Send us the cake you like on WhatsApp and we reply with the price.'],
    ['How do I pay?', 'Ask us on WhatsApp when you order, and we’ll tell you how.'],
  ],
  body: `
        <h2>What to put in the message</h2>
        <ul>
          <li>The cake. Use the name from our <a href="cakes.html">Cakes page</a>, or send a screenshot of it.</li>
          <li>The date, and the time you want to collect it.</li>
          <li>Roughly how many people will eat it, so we can talk about the size.</li>
          <li>A name or a message for the top, if you’d like one. Ask in the same message.</li>
          <li>For a custom cake, a reference photo of what you have in mind.</li>
        </ul>

        <h2>An example you can copy</h2>
        <p class="post__msg">Hello Cako, I’d like to order a cake.<br>
Cake: Black forest<br>
Date: this Saturday, around 8 pm<br>
People: about 10<br>
Name on top: Riya</p>
        <p>That’s all we need. Change the details and send it.</p>

        <h2>Or use the order slip</h2>
        <p>The <a href="order.html">Order page</a> has an order slip. Choose the cake and fill in the date and the time. When you press send, it opens WhatsApp with the whole order typed out, so you only have to hit send again.</p>

        <h2>What we send back</h2>
        <p>We reply with the price and the time the cake will be ready. If there’s anything to sort out, such as the size or a design, we do it in the same chat. Then you collect the cake from the shop on Upper Kondhwa Road, Bibvewadi. If you’d like it delivered, ask us in the chat first.</p>

        <h2>Custom cakes</h2>
        <p>For something that isn’t on the Cakes page, <a href="${WA_CUSTOM}" target="_blank" rel="noopener">start a custom cake message</a>. It opens WhatsApp with space for the date, the number of people and the flavour. Send a reference photo after it.</p>

        <h2>Prices and payment</h2>
        <p>We don’t put prices on the website, because they depend on the cake and the size. Every order gets its price in our reply. Ask us about payment in the same chat.</p>`,
};
