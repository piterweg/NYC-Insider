import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "cheap-eats-near-times-square.html",
  navSection: "food",
  bodyClass: "page-inner",
  title: "Cheap Eats Near Times Square: Where to Walk",
  description:
    "Cheap food near Times Square: walk 8–10 minutes west to Hell's Kitchen, Restaurant Row and 8th Avenue for pizza, tacos and halal without the tourist-menu prices.",
  priority: "0.8",
  changefreq: "monthly",
  ogImage: "assets/img/midtown-aerial-night.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Cheap eats near Times Square: where to walk",
      description: "A practical guide to cheap food around Times Square and Hell's Kitchen.",
      author: { "@type": "Organization", name: "NYCTrove" },
      datePublished: "2026-12-23",
      dateModified: "2026-12-23",
    },
  ],
  render: () => `
${pageHero({
  image: img("midtown-aerial-night.webp"),
  alt: "Midtown Manhattan at night",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "food.html", label: "Food and drink" },
    { href: "cheap-eats-near-times-square.html", label: "Cheap eats near Times Square" },
  ],
  eyebrowText: "Cheap eats",
  title: "Cheap eats near Times Square, New York",
  lead: "The rule around Times Square is simple: walk 8–10 minutes west. The prices drop, the portions improve and you leave the tourist-menu strip behind.",
  meta: metaItems("$10–20 plates", "8–10 min walk", "Hell's Kitchen", "Checked December 2026"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Where to walk", title: "Four pockets worth trying", lead: "" })}
    ${table({
      caption: "Cheap food near Times Square",
      head: ["Area", "What to look for", "Walk"],
      rows: [
        ["Hell's Kitchen", "Pizza slices, tacos, Thai, bakeries and diners on 9th and 10th Avenues", "8–10 min west"],
        ["Restaurant Row, W 46th St", "Pre-theatre menus between 8th and 9th Avenues", "5–8 min west"],
        ["8th Avenue", "Halal carts, delis and quick counters", "Along the avenue"],
        ["Bryant Park area", "Sandwich shops and cafes for a picnic", "5–8 min east"],
      ],
    })}
    <p class="small muted" style="margin-top:1rem">Restaurants change often; use recent reviews and follow the queue of locals.</p>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "What to order", title: "Cheap and reliable", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "A slice of pizza", text: "The default New York cheap meal. A plain slice is usually the best value; expect $2–4.", dark: false })}
      ${callout({ icon: "◆", title: "Halal over rice", text: "A cart plate with chicken or lamb, rice and sauces is $8–12 and filling.", dark: false })}
      ${callout({ icon: "◆", title: "Tacos or dumplings", text: "Look for a short menu and a busy counter. Three tacos or a dozen dumplings is a cheap meal.", dark: false })}
      ${callout({ icon: "◆", title: "Bagel or deli sandwich", text: "Breakfast for under $10; a deli sandwich can cover lunch too.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="cheap-eats-nyc.html">Cheap eats across NYC</a> <a class="btn btn--outline" href="nyc-street-food-guide.html" style="margin-left:.6rem">Street food guide</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Practical", title: "How not to overpay", lead: "" })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Do not eat on the Times Square strip</h4><p>Restaurants with photo menus and hosts outside are priced for visitors. Walk one block west and the same meal is cheaper.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Lunch beats dinner</h4><p>Many restaurants have lunch specials or prix-fixe menus that are much cheaper than dinner.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Carry a little cash</h4><p>Carts and small shops often prefer cash, though cards are increasingly accepted.</p></div></li>
      <li><span class="feature-list__num">04</span><div><h4>Watch the add-ons</h4><p>Delivery fees, service charges and drinks can double the bill. Order at the counter where you can.</p></div></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Cheap eats questions", lead: "" })}
    ${faq([
      { q: "Where can I eat cheaply near Times Square?", a: "<p>Walk 8–10 minutes west to Hell's Kitchen, especially 9th and 10th Avenues, or try Restaurant Row on West 46th Street.</p>" },
      { q: "How much should I expect to pay?", a: "<p>A slice of pizza is $2–4, a halal plate $8–12 and a casual sit-down meal $15–25 before tip.</p>" },
      { q: "Is it safe to walk to Hell's Kitchen at night?", a: "<p>Yes. It is a busy residential and restaurant area; stick to the main avenues and normal city awareness.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Cheap eats, neighbourhood counters and the places worth the walk.", source: "cheap-eats-times-square" })}
  </div>
</section>

${pageNav({ prev: { href: "cheap-eats-nyc.html", label: "Cheap eats" }, next: { href: "nyc-street-food-guide.html", label: "Street food" } })}
`,
};
