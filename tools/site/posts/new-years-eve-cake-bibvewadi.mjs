// Blog post 1 (plan item 20). 31 December hours are not confirmed (owner question 7), so the post asks readers to check on WhatsApp.
import { cakeList } from './kit.mjs';

export default {
  shelf: 'shop',
  featured: true,
  slug: 'new-years-eve-cake-bibvewadi',
  date: '2026-12-13',
  order: 1, // plan item 20, post 1
  title: 'New Year’s Eve Cake in Bibvewadi, Pune | Cako Cake',
  h1: 'New Year’s Eve cake in Bibvewadi: get it before midnight',
  crumb: 'New Year’s Eve cake',
  description: 'A New Year’s Eve cake from Cako Cake on Upper Kondhwa Road, Bibvewadi. How to order ahead on WhatsApp, and which of our cakes suit a party.',
  summary: 'How to order ahead for 31 December, and which of our cakes suit a party.',
  lede: 'Festival weeks are busy at our counter, and New Year’s Eve is the last one of the year. A little planning means you walk in, pick up the cake, and get home before 12.',
  image: { shop: 'display-2', alt: 'The lit glass case at Cako Cake with rows of cakes' },
  related: ['midnight-birthday-cake-pune', 'order-cake-on-whatsapp'],
  cta: { title: 'Order your New Year’s cake', text: 'Fill in the order slip and it opens WhatsApp with your order typed out. We reply with the price and the time it will be ready.', button: 'Plan a festival cake', href: 'order.html?occasion=festival' },
  body: `
        <h2>Are you open late on 31 December?</h2>
        <p>Cako Cake is open every day from 11 am to 12 midnight. For New Year’s Eve, send us a WhatsApp message to check the hours for that night before you plan around them. It takes a minute, and you won’t be standing at a closed shutter at 11:45.</p>

        <h2>Message us early in the week</h2>
        <p>Don’t leave the order for the evening of the 31st. Message us a few days before with the date, the cake you want and roughly how many people will be eating it. We reply with the price and the time the cake will be ready, and we’ll tell you how much notice that cake needs.</p>
        <p>Not sure about the size? Send the number of guests and ask us. We don’t put prices on the website, because they depend on the cake and the size.</p>

        <h2>Cakes that work for a party</h2>
        <p>A few from the counter that suit a party. Each one is on our <a href="cakes.html">Cakes page</a> with a bigger photo.</p>
        ${cakeList(['rasmalai', 'fruit-and-nut', 'white-forest', 'black-forest'])}

        <h2>Picking it up</h2>
        <p>The shop is at Survey 658/9, Ambika Nagar, Upper Kondhwa Road, Kasat Nagar, Bibvewadi. Inside, look for the red wall with lit white arches and the red Cako sign. If you ordered on WhatsApp, come at the time we gave you and the cake will be waiting.</p>
        <p>Want it brought to your door instead? Ask us on WhatsApp before you count on it, and we’ll tell you what we can do that night.</p>

        <h2>Everyone at the table can eat it</h2>
        <p>Everything at Cako Cake is vegetarian, so you don’t have to check with each guest. If someone needs to know about egg in a particular cake, ask us on WhatsApp before you order.</p>
        <p>If the party is really a birthday that happens to fall on New Year’s Eve, our post on <a href="blog/midnight-birthday-cake-pune.html">midnight birthday cakes</a> covers the timing. The <a href="visit.html">Visit page</a> has the map and shows whether we’re open right now.</p>`,
};
