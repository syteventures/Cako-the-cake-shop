// General cake post 4 of 12 (research 2026-12-13, topic 4). Target query: black forest vs chocolate truffle.
// Cako's cake descriptions are the site's own (data.mjs). "Dutch truffle" is not defined as fact (research: assumption).
import { ALT } from '../content.mjs';
import { cakeList } from './kit.mjs';

export default {
  shelf: 'cakes',
  slug: 'black-forest-vs-chocolate-truffle',
  date: '2026-12-13',
  order: 10,
  title: 'Black Forest vs Chocolate Truffle Cake | Cako Cake',
  h1: `Black forest vs chocolate truffle: what's the difference?`,
  crumb: 'Black forest vs truffle',
  description: `Black forest is chocolate sponge with whipped cream and cherries. Chocolate truffle is sponge covered in ganache. How they taste, and which to pick.`,
  summary: `Black forest is light, with cream and cherries. Truffle is dense ganache all the way through. How to choose between them.`,
  lede: `A black forest cake is chocolate sponge layered with whipped cream and cherries. A chocolate truffle cake is chocolate sponge filled and covered with ganache, which is chocolate melted into cream. Black forest is lighter and fruity, and truffle is richer and all chocolate.`,
  image: { cake: 'chocolate-truffle', alt: ALT['chocolate-truffle'] },
  related: ['black-forest-vs-white-forest-cake', 'birthday-cake-bibvewadi'],
  cta: { title: 'Pick your chocolate cake', text: `Send us the one you want on WhatsApp with the date and the time you'll collect it.`, button: 'Order on WhatsApp' },
  faq: [
    ['What is the difference between black forest and chocolate truffle?', `Black forest is chocolate sponge with whipped cream and cherries. Chocolate truffle is chocolate sponge covered in ganache, a mix of chocolate and cream, so it's denser and richer.`],
    ['Why is it called a truffle cake?', `It's named after the chocolate truffle, a ball of ganache. That sweet got its name because it looks like the truffle mushroom.`],
    ['Which is better for a birthday, black forest or truffle?', `Black forest suits a mixed crowd and anyone who finds chocolate heavy. Truffle suits chocolate lovers, and people usually take thinner slices of it.`],
  ],
  body: `
        <h2>What is the difference between black forest and chocolate truffle?</h2>
        <p>The coating and the filling. A <a href="https://en.wikipedia.org/wiki/Black_Forest_gateau" target="_blank" rel="noopener">black forest</a> is layers of chocolate sponge with whipped cream and cherries, finished with chocolate shavings. A chocolate truffle cake uses <a href="https://en.wikipedia.org/wiki/Ganache" target="_blank" rel="noopener">ganache</a>, which is chocolate and cream melted together, for the filling and the outside.</p>
        <table>
          <thead><tr><th scope="col"></th><th scope="col">Black forest</th><th scope="col">Chocolate truffle</th></tr></thead>
          <tbody>
            <tr><th scope="row">Covering</th><td>Whipped cream and chocolate shavings</td><td>Ganache</td></tr>
            <tr><th scope="row">Taste</th><td>Chocolate with cream and cherry</td><td>Mostly chocolate, deeper and richer</td></tr>
            <tr><th scope="row">Texture</th><td>Light and soft</td><td>Dense and smooth</td></tr>
            <tr><th scope="row">Slices</th><td>People take bigger ones</td><td>People take thinner ones</td></tr>
          </tbody>
        </table>
        <p>Here is how our menu card describes the two:</p>
        ${cakeList(['black-forest', 'chocolate-truffle'])}
        <p>As you can see, our truffle has cherries on top too. If you want to know how the inside is layered, ask us on WhatsApp.</p>

        <h2>Why is it called a truffle cake?</h2>
        <p>The name comes from the <a href="https://en.wikipedia.org/wiki/Chocolate_truffle" target="_blank" rel="noopener">chocolate truffle</a>, a small ball of ganache usually rolled in cocoa. That sweet was named after the truffle mushroom, which it looks like. A truffle cake has no mushroom in it. It's a cake built around the same ganache that goes into the sweet.</p>

        <h2>Is a truffle cake the same as a chocolate cake?</h2>
        <p>Not quite. "Chocolate cake" on a menu can mean almost any chocolate sponge, often with a chocolate-flavoured whipped cream. A truffle cake is specifically a ganache cake, so it's heavier and more intense. If you liked a chocolate cake but found it a bit light, a truffle is the next step up.</p>

        <h2>What is a Dutch truffle cake?</h2>
        <p>Bakeries use the name in different ways. It's often linked to <a href="https://en.wikipedia.org/wiki/Dutch_process_chocolate" target="_blank" rel="noopener">Dutch-process cocoa</a>, which is treated with an alkali so it tastes milder and looks darker. On a cake menu, though, the name doesn't promise any fixed recipe. If you see "Dutch truffle" at a bakery, ask them what makes theirs different from their regular truffle. We don't list a Dutch truffle on our Cakes page.</p>

        <h2>Which is better for a birthday, black forest or truffle?</h2>
        <p>It depends on who's eating it.</p>
        <p>Pick black forest when the guests are a mix of ages, when some people find chocolate heavy, or after a big meal. The cream and cherries keep it light. It's on our list for a <a href="blog/midnight-birthday-cake-pune.html">midnight birthday</a>.</p>
        <p>Pick truffle for the chocolate lovers in the family, or when you want a cake to go a bit further. It's on our birthday shortlist along with the black forest and the butterscotch. People tend to cut thinner slices of something this rich. Our <a href="blog/how-much-cake-per-person-kg-guide.html">cake size guide</a> has more on servings.</p>
        <p>We have two more dark chocolate cakes if neither one feels right. The <a href="cakes.html#cake-choco-zebra">choco zebra</a> is dark ganache piped with a white web, and the <a href="cakes.html#cake-dark-chocolate-flake">dark chocolate flake</a> is covered in dark chocolate flakes. For a white chocolate version of the black forest, read our post on <a href="blog/black-forest-vs-white-forest-cake.html">black forest vs white forest</a>.</p>

        <h2>Which one handles heat better?</h2>
        <p>Neither likes a warm room. Whipped cream softens quickly. Ganache sets firm in the fridge but turns soft and glossy when it warms up. Both cakes belong in the fridge until it's time to cut, and both should go back in soon after. Our post on <a href="blog/how-long-cream-cake-outside-fridge-pune.html">how long a cream cake can stay out in Pune</a> has the food-safety limits.</p>`,
};
