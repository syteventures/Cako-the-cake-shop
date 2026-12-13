// Blog post 3 (plan item 20). No landmark or parking notes until the owner gives them (owner question 6).
import { DIRECTIONS } from '../data.mjs';
import { TEL, PHONE_TEXT } from '../content.mjs';

export default {
  shelf: 'shop',
  slug: 'cake-shop-upper-kondhwa-road-bibvewadi',
  date: '2026-12-13',
  order: 3, // plan item 20, post 3
  title: 'Cake Shop on Upper Kondhwa Road, Bibvewadi | Cako Cake',
  h1: 'Cake shop on Upper Kondhwa Road, Bibvewadi: how to find us',
  crumb: 'Finding the shop',
  description: 'Cako Cake is a vegetarian cake shop at Survey 658/9, Ambika Nagar, Upper Kondhwa Road, Kasat Nagar, Bibvewadi, Pune 411037. Map link and opening hours inside.',
  summary: 'The full address, the plus code for Google Maps, our hours, and what the shop looks like inside.',
  lede: 'We’re a vegetarian cake shop on Upper Kondhwa Road in Bibvewadi. You’ll also see the area spelt Bibwewadi. Below are the address and the map link, so you can find us at night too.',
  image: { shop: 'interior', alt: 'Inside Cako Cake: the red wall with white arches, shelves and the glass cake counters' },
  related: ['midnight-birthday-cake-pune', 'order-cake-on-whatsapp'],
  cta: { title: 'Coming for a particular cake?', text: 'Order it on WhatsApp first, and we’ll tell you the price and when it will be ready.', button: 'Order on WhatsApp' },
  faq: [
    ['Where is Cako Cake?', 'Survey 658/9, Ambika Nagar, Upper Kondhwa Road, Kasat Nagar, Bibvewadi (also spelt Bibwewadi), Pune 411037.'],
    ['What is Cako Cake’s plus code?', 'FV6G+C7, Pune. Paste it into Google Maps and it drops the pin on the shop.'],
    ['When is Cako Cake open?', 'Every day, from 11 am to 12 midnight.'],
    ['What is Cako Cake’s phone number?', `${PHONE_TEXT}. The same number is on WhatsApp.`],
  ],
  body: `
        <h2>The address</h2>
        <address class="post__addr">
          Cako Cake<br>
          Survey 658/9, Ambika Nagar<br>
          Upper Kondhwa Road, Kasat Nagar<br>
          Bibvewadi, Pune 411037<br>
          Maharashtra
        </address>
        <p>Phone and WhatsApp: <a href="${TEL}">${PHONE_TEXT}</a></p>

        <h2>Finding us on Google Maps</h2>
        <p>Search for Cako Cake, or paste the plus code <strong>FV6G+C7</strong> into Google Maps. Both take you to the same pin on Upper Kondhwa Road. You can also open <a href="https://maps.google.com/?cid=9271550597470120729" target="_blank" rel="noopener">our listing on Google Maps</a> or go straight to <a href="${DIRECTIONS}" target="_blank" rel="noopener">directions from where you are</a>.</p>

        <h2>What the shop looks like</h2>
        <p>Once you’re at the door, you’ll know it’s us. Inside, the wall is red, with white arches that are lit from within. Our red Cako sign hangs in one of them under a pendant lamp. The cakes sit in a glass case below the arches, and there’s a teal sofa with balloons in one corner.</p>
        <p>The <a href="gallery.html">Gallery</a> has photos of the inside, so you can see it before you come.</p>

        <h2>Opening hours</h2>
        <p>We’re open every day from 11 am to 12 midnight. The <a href="visit.html">Visit page</a> has a live clock that shows how much longer we’re open today.</p>

        <h2>Before you set off</h2>
        <p>If you’re coming for one particular cake, message us on WhatsApp first. You can order it ahead, and we’ll tell you the price and when it will be ready. Everything we sell is vegetarian. Our guide to <a href="blog/order-cake-on-whatsapp.html">ordering on WhatsApp</a> explains what to put in the message.</p>`,
};
