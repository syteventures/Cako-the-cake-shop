// General cake post 11 of 12 (research 2026-12-13, topic 11). Target query: red velvet cake is made of.
// Not confirmed: what colours Cako's red velvet (food colour or beet), and whether the topping is real cream cheese.
// The menu-card description from data.mjs is quoted as written; anything beyond it goes to WhatsApp.
import { ALT } from '../content.mjs';
import { cakeList } from './kit.mjs';

export default {
  shelf: 'cakes',
  slug: 'what-is-red-velvet-cake-made-of',
  date: '2026-12-13',
  order: 17,
  title: 'What Is Red Velvet Cake Made Of? | Cako Cake',
  h1: 'What is red velvet cake made of? Is it chocolate?',
  crumb: 'What is red velvet cake?',
  description: `Red velvet is a soft buttermilk cake with a little cocoa and red colouring, usually with cream cheese frosting. Is it chocolate? Is there beetroot in it?`,
  summary: `A soft buttermilk sponge with a little cocoa, coloured red. Why it isn't quite chocolate cake, and where beetroot comes in.`,
  lede: `Red velvet is a soft vanilla and buttermilk cake with only a little cocoa, so it tastes faintly of cocoa with a slight tang and doesn't taste like a chocolate cake. Today the red usually comes from food colouring. Beetroot has also been used as a natural colour.`,
  image: { cake: 'red-velvet-heart-2', alt: ALT['red-velvet-heart-2'] },
  related: ['anniversary-cake-ideas-pune', 'black-forest-vs-chocolate-truffle'],
  cta: { title: 'Order a red velvet heart', text: `The order slip opens with the red velvet heart chosen. Add the date and the time you'll collect it.`, button: 'Order the red velvet heart', href: 'order.html#order-red-velvet-heart' },
  faq: [
    ['Is red velvet cake chocolate?', `Only a little. It has a small amount of cocoa, so the taste is mild cocoa with a slight tang from buttermilk. It isn't a chocolate cake coloured red.`],
    ['Is there beetroot in red velvet cake?', `Usually not today. Most red velvet gets its colour from food colouring, though some bakers use beetroot. Ask the bakery what colours theirs.`],
    ['What does red velvet taste like?', `Soft and moist, mildly sweet, with a hint of cocoa and a little tang. The cream cheese frosting adds a slightly salty, tangy richness.`],
  ],
  body: `
        <h2>What is red velvet cake made of?</h2>
        <p>A classic red velvet sponge is made with flour, sugar, butter or oil, buttermilk, a little cocoa, and red colouring. Many recipes add a spoon of vinegar too. The buttermilk and vinegar give it a light tang and a soft, fine crumb, and that texture is the "velvet". <a href="https://www.foodandwine.com/difference-between-chocolate-and-red-velvet-cake-7109793" target="_blank" rel="noopener">Food &amp; Wine</a> and <a href="https://www.tasteofhome.com/article/what-is-red-velvet-cake/" target="_blank" rel="noopener">Taste of Home</a> both explain the recipe in more detail.</p>
        <p>The usual topping is cream cheese frosting. Older recipes used a cooked milk icing instead.</p>
        <p>Ours is a heart-shaped cake, and the menu card describes it like this:</p>
        ${cakeList(['red-velvet-heart'])}
        <p>If you want to know what colours our sponge or exactly what's in the cream, ask us on WhatsApp.</p>

        <h2>Is red velvet just chocolate cake coloured red?</h2>
        <p>No. A chocolate cake has a lot of cocoa and tastes strongly of it. Red velvet has only a little, enough for a hint of cocoa in the background. Buttermilk and cream cheese do more for the taste than the cocoa does. If someone at the party wants proper chocolate, red velvet won't satisfy them. Look at our <a href="blog/black-forest-vs-chocolate-truffle.html">black forest and chocolate truffle</a> instead.</p>

        <h2>Is there beetroot in red velvet cake?</h2>
        <p>Usually not. People often search for which fruit or vegetable makes red velvet red. Most red velvet today gets its colour from food colouring.</p>
        <p>Beetroot is part of the story, though. <a href="https://www.tasteofhome.com/article/what-is-red-velvet-cake/" target="_blank" rel="noopener">Taste of Home</a> writes that some bakers used beetroot to colour and moisten cakes during World War II rationing. Some home bakers still use it for a natural colour.</p>
        <p>If it matters to you what colours a particular cake, ask the bakery that made it.</p>

        <h2>What does red velvet taste like?</h2>
        <p>Soft and moist, mildly sweet, with a faint cocoa taste and a little tang. The cream cheese frosting is the part people remember. It's rich and tangy, which keeps the cake from tasting too sweet. The taste sits somewhere between a vanilla cake and a chocolate one.</p>

        <h2>Is red velvet cake veg?</h2>
        <p>Cream cheese and buttermilk are milk products, which count as vegetarian under India's labelling rules. The question is the sponge. Many red velvet recipes use eggs, and under the same rules a cake made with egg is non-vegetarian. Our post on <a href="blog/is-cake-veg-or-non-veg.html">whether cake is veg or non-veg</a> explains the green mark and how to check. For the red velvet heart from our counter, ask us on WhatsApp about egg or anything else in it before you order.</p>

        <h2>Why is red velvet popular for anniversaries?</h2>
        <p>Mostly the colour. A red cake says romance before anyone takes a bite, and a heart shape makes the point plainer still. A heart-shaped cake also suits two people sharing it after dinner.</p>
        <p>On our site, the red velvet heart is the cake we suggest for an anniversary for two or for Valentine's Day. Our <a href="blog/anniversary-cake-ideas-pune.html">anniversary cakes post</a> compares it with the rasmalai cake for when the whole family is coming.</p>
        <p>You can order it on WhatsApp or with the slip on our <a href="order.html#order-red-velvet-heart">Order page</a>, and collect it from our counter on Upper Kondhwa Road, Bibvewadi. We're open every day from 11 am to 12 midnight.</p>`,
};
