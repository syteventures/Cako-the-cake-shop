// General cake post 3 of 12 (research 2026-12-13, topic 3). Target query: is cake veg or non veg.
// Egg status of Cako's own cakes is NOT confirmed (owner check 1). This post must not say or imply they are eggless:
// every Cako ingredient question goes to WhatsApp, as FAQ F2 does.
import { ALT } from '../content.mjs';

export default {
  shelf: 'cakes',
  slug: 'is-cake-veg-or-non-veg',
  date: '2026-12-13',
  order: 9,
  title: 'Is Cake Veg or Non-Veg? Egg, Eggless, Green Mark | Cako Cake',
  h1: 'Is cake veg or non-veg? Egg, eggless and the green mark',
  crumb: 'Is cake veg or non-veg?',
  description: `Under Indian food rules, a cake made with egg is non-vegetarian. What the green and brown marks mean, how eggless cakes differ, and how to check.`,
  summary: `A cake with egg counts as non-veg under FSSAI rules. The green and brown marks, eggless vs vegan, and how to ask a bakery.`,
  lede: `It depends on the egg. Under India's food labelling rules, a cake made with egg is non-vegetarian, and a cake made without egg or any other animal part is vegetarian, even when it has milk, butter or cream in it.`,
  image: { cake: 'counter', alt: ALT.counter },
  related: ['black-forest-vs-chocolate-truffle', 'order-cake-on-whatsapp'],
  cta: { title: 'Ask before you order', text: `Send us the cake you like on WhatsApp and ask about anything in it, egg included.`, button: 'Ask on WhatsApp' },
  faq: [
    ['Is cake veg or non-veg?', `A cake made with egg is non-vegetarian under FSSAI's labelling rules. A cake with no egg and no other animal part is vegetarian, even with milk and butter in it.`],
    ['What does the green dot on a cake box mean?', `A filled green circle inside a green square means vegetarian. A filled brown triangle inside a brown square means non-vegetarian.`],
    ['Is eggless cake vegan?', `Not always. Eggless cakes often have milk, butter, cream or condensed milk, which a vegan diet leaves out.`],
    ['Are Cako Cake cakes eggless?', `We're a vegetarian-only cake shop. For any question about ingredients, including egg, ask us on WhatsApp before you order.`],
  ],
  body: `
        <h2>Is cake veg or non-veg?</h2>
        <p>In India the answer comes down to egg. The FSSAI (Labelling and Display) Regulations, 2020 define non-vegetarian food as food that contains a whole animal or any part of one, and the definition names eggs. Milk and milk products are treated as vegetarian. You can read the wording in the <a href="https://fssai.gov.in/upload/uploadfiles/files/Compendium_Labelling_Display_04_01_2022.pdf" target="_blank" rel="noopener">FSSAI labelling regulations (PDF)</a>.</p>
        <p>So a sponge made with eggs is non-veg by that rule. A sponge made without egg, with cream and butter on top, is veg. The flavour doesn't decide it. A black forest, a pineapple or a rasmalai cake can be either, depending on how the bakery makes it.</p>

        <h2>What does the green dot (and the brown triangle) on a cake box mean?</h2>
        <p>These are the marks on packaged food in India:</p>
        <ul>
          <li>Vegetarian: a green filled circle inside a green square.</li>
          <li>Non-vegetarian: a brown filled triangle inside a brown square.</li>
        </ul>
        <p>Some websites say a cake with egg carries a "red dot". That's wrong: the 2020 regulations use the brown triangle, as you can see in the <a href="https://fssai.gov.in/docs/whatsnew/gazette/5fd87c6a0f6adGazette_Notification_Labelling_Display_14_12_2020.pdf" target="_blank" rel="noopener">2020 gazette notification (PDF)</a>. The marks are meant for packaged food. A cake cut and boxed at a bakery counter may not carry one, so ask the shop.</p>

        <h2>Does eggless cake taste different from egg cake?</h2>
        <p>A little, sometimes. Egg helps a sponge rise and hold together, so an eggless sponge made with a different recipe can feel slightly denser or softer. Under a layer of cream and fruit it's hard to tell. For someone who doesn't eat egg, that small change in texture is an easy trade.</p>

        <h2>What replaces egg in an eggless cake?</h2>
        <p>Recipes vary. Common swaps in Indian eggless baking are curd, condensed milk, milk with a little vinegar or lemon juice, and baking soda and baking powder for the rise. Each bakery has its own recipe, so the only way to know what's in a particular cake is to ask the people who made it.</p>

        <h2>Is eggless the same as vegan?</h2>
        <p>No. Eggless only means there's no egg. Most eggless cakes still have milk, butter, cream or condensed milk, and a vegan diet leaves all of those out. Under the FSSAI definition above, a cake with milk and no egg is vegetarian, but it is not vegan.</p>

        <h2>How do I check if a bakery cake is eggless?</h2>
        <ol>
          <li>On packaged cake, look for the green or brown mark on the box.</li>
          <li>At a counter, ask the shop directly whether that cake has egg. Ask about the sponge and the cream separately, because they are made separately.</li>
          <li>Ask before you pay, and before the cake is boxed with someone's name on it.</li>
        </ol>
        <p>A bakery should give you a straight answer. If it can't, pick another cake or another shop.</p>

        <h2>Asking us</h2>
        <p>Cako Cake is a vegetarian-only cake shop on Upper Kondhwa Road, Bibvewadi. If you want to know exactly what goes into one of our cakes, egg included, send us the cake name on WhatsApp before you order and we'll answer for that cake. The full list is on our <a href="cakes.html">Cakes page</a>, with a description of each one.</p>`,
};
