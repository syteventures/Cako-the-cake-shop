// General cake post 10 of 12 (research 2026-12-13, topic 10). Target query: black forest vs white forest cake.
// Not confirmed: whether Cako's black forest and white forest contain alcohol, and the white forest sponge flavour. Both go to WhatsApp.
import { ALT } from '../content.mjs';
import { cakeList } from './kit.mjs';

export default {
  shelf: 'cakes',
  slug: 'black-forest-vs-white-forest-cake',
  date: '2026-12-13',
  order: 16,
  title: 'Black Forest vs White Forest Cake | Cako Cake',
  h1: `Black forest vs white forest cake: what's the difference?`,
  crumb: 'Black forest vs white forest',
  description: `White forest swaps black forest's chocolate sponge and dark shavings for vanilla sponge and white chocolate. Both keep the cream and cherries.`,
  summary: `Same cream and cherries, different chocolate. Where the name black forest comes from, and the question of alcohol.`,
  lede: `A white forest cake swaps black forest's chocolate sponge and dark chocolate shavings for a vanilla sponge and white chocolate shavings. Both keep the whipped cream and the cherries, so the difference is dark chocolate against white.`,
  image: { cake: 'white-forest', alt: ALT['white-forest'] },
  related: ['black-forest-vs-chocolate-truffle', 'midnight-birthday-cake-pune'],
  cta: { title: 'Black or white?', text: `Send us the one you want on WhatsApp with the date and the time you'll collect it.`, button: 'Order on WhatsApp' },
  faq: [
    ['What is the difference between black forest and white forest cake?', `Black forest uses chocolate sponge and dark chocolate shavings. White forest usually uses vanilla sponge and white chocolate shavings. Both have whipped cream and cherries.`],
    ['Which is sweeter, black forest or white forest?', `White forest usually tastes sweeter, because white chocolate is sweeter and milder than dark chocolate.`],
    ['Does black forest cake have alcohol?', `The German original traditionally has kirsch, a cherry brandy. Recipes vary from bakery to bakery, so ask. For our black forest and white forest, ask us on WhatsApp.`],
  ],
  body: `
        <h2>What is the difference between black forest and white forest?</h2>
        <p>The chocolate. A black forest is chocolate sponge with whipped cream and cherries, covered in dark chocolate shavings. A white forest usually uses a vanilla sponge and white chocolate shavings, with the same cream and cherries. <a href="https://yummycake.in/blog/black-forest-vs-white-forest-cake/" target="_blank" rel="noopener">Yummy Cake's comparison</a> sets out the same split.</p>
        <table>
          <thead><tr><th scope="col"></th><th scope="col">Black forest</th><th scope="col">White forest</th></tr></thead>
          <tbody>
            <tr><th scope="row">Sponge</th><td>Chocolate</td><td>Usually vanilla</td></tr>
            <tr><th scope="row">Shavings</th><td>Dark chocolate</td><td>White chocolate</td></tr>
            <tr><th scope="row">Cream and cherries</th><td>Yes</td><td>Yes</td></tr>
            <tr><th scope="row">Taste</th><td>Cocoa, a little bitter against the cream</td><td>Milky and sweet</td></tr>
          </tbody>
        </table>
        <p>Both are on our counter. Here's how our menu card describes them:</p>
        ${cakeList(['black-forest', 'white-forest'])}
        <p>If you want to know which sponge is inside our white forest, ask us on WhatsApp.</p>

        <h2>Which is sweeter?</h2>
        <p>White forest, for most people. White chocolate is made from cocoa butter, milk and sugar without the dark cocoa solids, so it's sweeter and milder than dark chocolate. On a black forest, the bitterness of the dark chocolate balances the sweet cream. On a white forest, everything leans sweet and creamy.</p>

        <h2>Why is it called black forest cake?</h2>
        <p>It's named after the German cake Schwarzwälder Kirschtorte, which translates as Black Forest cherry torte. The Black Forest is a mountain region in south-west Germany. <a href="https://en.wikipedia.org/wiki/Black_Forest_gateau" target="_blank" rel="noopener">Wikipedia's Black Forest gateau page</a> covers the different stories about how it got the name. The best known one points to kirsch, a cherry brandy from that region, which goes into the German cake.</p>
        <p>The white forest borrows the name. The "white" is the white chocolate, and there's no white forest in Germany behind it.</p>

        <h2>Does black forest cake have alcohol?</h2>
        <p>The traditional German cake does, because kirsch is part of the recipe. Bakery versions in India vary, so a black forest from one shop may be made differently from another.</p>
        <p>If alcohol matters to you, for religious or health reasons, ask before you order. For our <a href="cakes.html#cake-black-forest">black forest</a> and <a href="cakes.html#cake-white-forest">white forest</a>, ask us on WhatsApp and we'll answer for that cake. If the cake is for a children's party, add that to your message too.</p>

        <h2>Which should I pick for a birthday?</h2>
        <p>Go by who's eating it.</p>
        <ul>
          <li>Black forest suits a crowd that likes chocolate but not a heavy cake. It's one of the cakes we suggest for a <a href="blog/midnight-birthday-cake-pune.html">midnight birthday</a>.</li>
          <li>White forest suits people who find dark chocolate bitter, and children who like things sweet and creamy. It's on our festival list too.</li>
        </ul>
        <p>If the guests are split, a 1 kg cake of one and a ½ kg of the other works for a bigger party. Our <a href="blog/how-much-cake-per-person-kg-guide.html">kg per guest guide</a> helps with the sizes. For something darker and richer than either, read our post on <a href="blog/black-forest-vs-chocolate-truffle.html">black forest vs chocolate truffle</a>.</p>

        <h2>Keeping either cake fresh</h2>
        <p>Both are cream cakes with cherries, so treat them the same way. Keep the cake in the fridge until the candles, cut it cold, and put the rest back soon after. In a Pune summer that means about an hour out of the fridge at most. Our post on <a href="blog/how-long-cream-cake-outside-fridge-pune.html">how long a cream cake can stay out</a> explains why.</p>
        <p>Order on WhatsApp or with the slip on our <a href="order.html">Order page</a>, and collect from our counter on Upper Kondhwa Road, Bibvewadi, any day from 11 am to 12 midnight.</p>`,
};
