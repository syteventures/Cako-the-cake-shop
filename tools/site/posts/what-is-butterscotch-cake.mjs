// General cake post 12 of 12 (research 2026-12-13, topic 12). Target query: what is butterscotch cake made of.
// The menu card (data.mjs) says the butterscotch cake has almonds. Which other nuts are used is NOT confirmed,
// so every allergy question goes to WhatsApp.
import { ALT } from '../content.mjs';
import { cakeList } from './kit.mjs';

export default {
  shelf: 'cakes',
  slug: 'what-is-butterscotch-cake',
  date: '2026-12-13',
  order: 18,
  title: 'What Is Butterscotch Cake Made Of? | Cako Cake',
  h1: 'What is butterscotch cake? Butterscotch vs caramel',
  crumb: 'What is butterscotch cake?',
  description: `An Indian butterscotch cake is usually vanilla sponge with butterscotch cream and a crunchy nut praline. How butterscotch differs from caramel and toffee.`,
  summary: `Vanilla sponge, butterscotch cream and a nut crunch. The difference between butterscotch, caramel and toffee, and the nut question.`,
  lede: `Butterscotch is made by cooking brown sugar with butter, and caramel by cooking white sugar. An Indian bakery butterscotch cake is usually a vanilla sponge with butterscotch-flavoured whipped cream and a crunchy nut praline, so it usually has nuts in it.`,
  image: { cake: 'butterscotch', alt: ALT.butterscotch },
  related: ['what-is-rasmalai-cake', 'birthday-cake-bibvewadi'],
  cta: { title: 'Order a butterscotch cake', text: `The order slip opens with the butterscotch cake chosen. Add the date, the time, and any allergy question.`, button: 'Order the butterscotch cake', href: 'order.html#order-butterscotch' },
  faq: [
    ['What is butterscotch cake made of?', `Usually a vanilla sponge, whipped cream flavoured with butterscotch, and a crunchy praline of caramelised sugar and nuts.`],
    ['Does butterscotch cake have nuts?', `Usually, yes. The crunch is normally made with nuts. Our menu card lists almonds on our butterscotch cake. For any allergy, ask us on WhatsApp before you order.`],
    ['What is the difference between butterscotch and caramel?', `Butterscotch is cooked from brown sugar and butter. Caramel is cooked from white sugar, often with cream or butter added.`],
  ],
  body: `
        <h2>What is a butterscotch cake made of?</h2>
        <p>In an Indian bakery, a butterscotch cake usually has three parts:</p>
        <ul>
          <li>A soft vanilla sponge.</li>
          <li>Whipped cream flavoured with butterscotch, often with a caramel sauce drizzled through it.</li>
          <li>A crunchy praline, which is sugar cooked to a caramel with nuts stirred in, then cooled and broken into bits.</li>
        </ul>
        <p>The food blog <a href="https://floursandfrostings.com/praline-and-cream-cake-butterscotch-cake/" target="_blank" rel="noopener">Flours &amp; Frostings</a> points out that the Indian bakery butterscotch cake is really a praline-and-cream cake, with the flavour coming from the cream and the crunch. <a href="https://simpleindianrecipes.com/Home/Butterscotch-Cake.aspx" target="_blank" rel="noopener">Simple Indian Recipes</a> has a home version built the same way.</p>
        <p>Here are ours, as the menu card describes them:</p>
        ${cakeList(['butterscotch', 'caramel-nut'])}

        <h2>What is the crunch on a butterscotch cake?</h2>
        <p>Praline. Sugar is melted until it turns golden, nuts go in, and the mix is poured out to set hard. Once it's cold it gets broken or crushed and pressed onto the sides and top of the cake. The crunch is what makes a butterscotch cake different from a plain cream cake.</p>

        <h2>Butterscotch vs caramel vs toffee: what's the difference?</h2>
        <p>All three are cooked sugar. What changes is the sugar and how long it cooks. <a href="https://www.thekitchn.com/what-is-butterscotch-23457968" target="_blank" rel="noopener">The Kitchn</a> and <a href="https://www.seriouseats.com/caramel-vs-butterscotch-vs-toffee-11828566" target="_blank" rel="noopener">Serious Eats</a> both explain it:</p>
        <table>
          <thead><tr><th scope="col"></th><th scope="col">Made from</th><th scope="col">Taste</th></tr></thead>
          <tbody>
            <tr><th scope="row">Butterscotch</th><td>Brown sugar cooked with butter</td><td>Buttery, with a molasses note from the brown sugar</td></tr>
            <tr><th scope="row">Caramel</th><td>White sugar cooked until golden, often with cream or butter</td><td>Deeper, slightly bitter at the edges</td></tr>
            <tr><th scope="row">Toffee</th><td>Sugar and butter cooked longer, until it sets hard</td><td>Rich and crunchy</td></tr>
          </tbody>
        </table>
        <p>On a cake menu, the names get mixed up. A "butterscotch" cake might use caramel, and a "caramel" cake might be topped with something close to praline. Read the description on the menu, and if you're still unsure, ask the shop what's in it.</p>

        <h2>Does butterscotch cake have nuts?</h2>
        <p>Usually, yes. The crunch on most butterscotch cakes is a nut praline, and the nuts are often almonds or cashews. Our own butterscotch cake is described on the menu card as "caramel cream with butterscotch crunch and almonds", and our <a href="cakes.html#cake-caramel-nut">caramel nut</a> cake is topped with caramelised nuts.</p>
        <p>If anyone eating the cake has a nut allergy, don't go by a description on a website, ours included. Ask us on WhatsApp about allergens before you order, tell us who the cake is for, and say whether the allergy is to all nuts or to one kind. A cake without a nut crunch, like our <a href="cakes.html#cake-pineapple">pineapple</a> or <a href="cakes.html#cake-black-forest">black forest</a>, may be a better choice, but ask about those too.</p>

        <h2>Is butterscotch cake veg?</h2>
        <p>Butterscotch, cream and praline are made from sugar, butter, cream and nuts, all of which count as vegetarian under India's labelling rules. The sponge decides it: a sponge made with egg is non-vegetarian under the same rules. Our post on <a href="blog/is-cake-veg-or-non-veg.html">whether cake is veg or non-veg</a> has the details. For our butterscotch cake, ask us on WhatsApp about egg before you order.</p>

        <h2>Butterscotch or black forest for a birthday?</h2>
        <p>They suit different tables. Butterscotch is sweet and crunchy, with no chocolate at all. Black forest is for the chocolate side of the family. Both are on our birthday shortlist. If you're stuck, our <a href="blog/black-forest-vs-white-forest-cake.html">black forest vs white forest post</a> and our <a href="blog/birthday-cake-bibvewadi.html">birthday cakes post</a> may help you decide.</p>
        <p>Order on WhatsApp or with the slip on our <a href="order.html#order-butterscotch">Order page</a>, and collect from our counter on Upper Kondhwa Road, Bibvewadi. We're open every day from 11 am to 12 midnight.</p>`,
};
