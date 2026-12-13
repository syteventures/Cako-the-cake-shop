// General cake post 6 of 12 (research 2026-12-13, topic 6). Target query: what is rasmalai cake made of.
// Not confirmed: whether rasmalai goes inside Cako's cake, whether the sponge is soaked, egg status. All go to WhatsApp.
import { ALT } from '../content.mjs';
import { cakeList } from './kit.mjs';

export default {
  shelf: 'cakes',
  slug: 'what-is-rasmalai-cake',
  date: '2026-12-13',
  order: 12,
  title: 'What Is Rasmalai Cake Made Of? | Cako Cake',
  h1: 'What is a rasmalai cake made of?',
  crumb: 'What is rasmalai cake?',
  description: `A rasmalai cake is sponge flavoured like rasmalai's saffron and cardamom milk, with cream, nuts and rasmalai on top. How it tastes and how to serve it.`,
  summary: `Sponge and cream flavoured like rasmalai's saffron milk, with nuts and rasmalai on top. What it tastes like and how to serve it.`,
  lede: `A rasmalai cake is a sponge flavoured with the sweet saffron and cardamom milk of rasmalai, layered with cream and usually topped with nuts and pieces of rasmalai. It tastes like the sweet in cake form, milky and fragrant.`,
  image: { cake: 'rasmalai', alt: ALT.rasmalai },
  related: ['anniversary-cake-ideas-pune', 'what-is-butterscotch-cake'],
  cta: { title: 'Order a rasmalai cake', text: `The order slip opens with the rasmalai cake chosen. Add the date and the time you'll collect it.`, button: 'Order the rasmalai cake', href: 'order.html#order-rasmalai' },
  faq: [
    ['What is rasmalai cake made of?', `Sponge, cream flavoured with saffron and cardamom like rasmalai's milk, nuts such as almonds or pistachios, and usually pieces of rasmalai on top.`],
    ['Is rasmalai cake veg?', `Rasmalai itself is made from milk. Whether the cake is veg depends on the sponge, so ask the bakery about egg. For ours, ask us on WhatsApp.`],
    ['Should rasmalai cake be served cold?', `Yes. Rasmalai is a chilled sweet, and the cake has cream and rasmalai on it, so keep it in the fridge until you cut it.`],
  ],
  body: `
        <h2>What is a rasmalai cake made of?</h2>
        <p>Start with rasmalai itself. It's a sweet from eastern India made of soft balls of chhena, a fresh cheese made by curdling milk, soaked in thickened sweet milk flavoured with saffron, cardamom or pistachio. <a href="https://en.wikipedia.org/wiki/Ras_malai" target="_blank" rel="noopener">Wikipedia's page on ras malai</a> has the history.</p>
        <p>A rasmalai cake takes those flavours and puts them on a sponge. Recipes such as the one on <a href="https://www.spiceupthecurry.com/rasmalai-cake/" target="_blank" rel="noopener">Spice Up The Curry</a> follow roughly this pattern:</p>
        <ul>
          <li>A plain or lightly flavoured sponge, often moistened with the saffron milk.</li>
          <li>Whipped cream flavoured with saffron and cardamom, between the layers and on the outside.</li>
          <li>Chopped almonds or pistachios, and sometimes rose petals.</li>
          <li>Pieces of rasmalai on top, and sometimes inside.</li>
        </ul>
        <p>Every bakery does its own version. Ours is described on the menu card like this:</p>
        ${cakeList(['rasmalai'])}
        <p>If you want to know whether there's rasmalai inside as well as on top, or whether the sponge is soaked, ask us on WhatsApp.</p>

        <h2>What does rasmalai cake taste like?</h2>
        <p>Milky and fragrant. Saffron and cardamom lead, with a little crunch from the nuts and the soft, spongy rasmalai on top. It's a lighter, milkier taste than a chocolate cake, and anyone who likes rasmalai at a wedding will recognise it straight away.</p>

        <h2>Is rasmalai cake veg?</h2>
        <p>Rasmalai is made from milk, and milk counts as vegetarian under India's labelling rules. The question is the sponge. A sponge made with egg is non-vegetarian under those same rules, so the answer depends on the bakery's recipe. Our post on <a href="blog/is-cake-veg-or-non-veg.html">whether cake is veg or non-veg</a> explains the rules and the green mark.</p>
        <p>Cako Cake is a vegetarian-only shop. For anything about the ingredients in our rasmalai cake, egg included, ask us on WhatsApp before you order.</p>

        <h2>Is rasmalai cake the same as a tres leches cake?</h2>
        <p>No, though they're related. A tres leches is a Latin American sponge soaked in three kinds of milk. Some rasmalai cake recipes borrow that idea and soak the sponge in saffron milk, which makes it very moist. Others keep the sponge drier and put the rasmalai flavour into the cream. Both get called rasmalai cake, so if you prefer one style, ask the bakery which way they make it.</p>

        <h2>Should rasmalai cake be served cold?</h2>
        <p>Yes. Rasmalai is a sweet you eat chilled, and the cake has cream and milk-soaked pieces on it. Keep it in the fridge until the candles, and put it back soon after cutting. In a Pune summer that matters even more. Our post on <a href="blog/how-long-cream-cake-outside-fridge-pune.html">how long a cream cake can stay out</a> has the limits.</p>

        <h2>Which occasions suit a rasmalai cake?</h2>
        <p>Family ones. It's the cake for a table with grandparents at one end and children at the other, because nearly everyone knows the flavour. On our site it's the cake we suggest for an <a href="blog/anniversary-cake-ideas-pune.html">anniversary with the whole family</a>, and it's on our festival list for Diwali and Raksha Bandhan. It works for a family birthday too.</p>
        <p>You can order it on WhatsApp or with the order slip, then collect it from our counter on Upper Kondhwa Road, Bibvewadi. We're open every day from 11 am to 12 midnight.</p>`,
};
