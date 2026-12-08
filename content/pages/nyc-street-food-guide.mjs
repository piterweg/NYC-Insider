import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "nyc-street-food-guide.html",
  navSection: "food",
  bodyClass: "page-inner",
  title: "NYC Street Food Guide: What to Eat and Where",
  description:
    "A practical New York street food guide: halal carts, tacos, dumplings, arepas and the neighbourhoods where the best cheap food is, with prices and ordering tips.",
  priority: "0.85",
  changefreq: "monthly",
  ogImage: "assets/img/flushing-main-street.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "NYC street food guide: what to eat and where",
      description: "A practical guide to New York street food and the neighbourhoods worth eating in.",
      author: { "@type": "Organization", name: "NYCTrove" },
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
    },
  ],
  render: () => `
${pageHero({
  image: img("flushing-main-street.webp"),
  alt: "Main Street in Flushing, Queens",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "food.html", label: "Food and drink" },
    { href: "nyc-street-food-guide.html", label: "Street food" },
  ],
  eyebrowText: "Food",
  title: "New York street food, without the guesswork",
  lead: "The best cheap food in New York is rarely in Midtown. It is on Roosevelt Avenue, in Flushing, under the Manhattan Bridge and along the Brighton Beach boardwalk.",
  meta: metaItems("$5–15 plates", "Cash useful", "Borough food crawl", "Checked December 2026"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Where to go", title: "Five areas worth a food crawl", lead: "" })}
    ${table({
      caption: "New York street food by neighbourhood",
      head: ["Area", "What to eat", "Why go"],
      rows: [
        ["Jackson Heights, Queens", "Tacos, arepas, momos, Indian sweets", "The most diverse food strip in the city; Roosevelt Avenue"],
        ["Flushing, Queens", "Dumplings, noodles, bubble tea", "A full Chinatown with better food than Midtown"],
        ["Sunset Park, Brooklyn", "Tacos, tortas, Chinese bakeries", "Two food worlds on one avenue"],
        ["Lower Manhattan Chinatown", "Dumplings, noodles, pork buns", "Classic and busy; go early"],
        ["Brighton Beach, Brooklyn", "Pierogi, blini, Georgian breads", "A different New York on the boardwalk"],
      ],
    })}
    <p class="small muted" style="margin-top:1rem">Vendors change; check recent reviews and local opening hours before a long trip.</p>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "The classics", title: "What to order first", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "Halal chicken over rice", text: "The New York lunch: chicken or lamb, yellow rice, white sauce and hot sauce. Expect $8–12 and a queue at lunch.", dark: false })}
      ${callout({ icon: "◆", title: "Tacos and arepas", text: "Go where the queue is local and the menu is short. Three tacos is usually enough for a snack.", dark: false })}
      ${callout({ icon: "◆", title: "Dumplings", text: "Flushing and Chinatown: fried or steamed, cheap by the dozen. Cash is often easier.", dark: false })}
      ${callout({ icon: "◆", title: "One sit-down meal", text: "Street food is the crawl; pick one restaurant for a proper plate rather than eating every course standing up.", dark: false })}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Practical", title: "How to eat well and cheaply", lead: "" })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Carry cash</h4><p>Many carts and small bakeries are cash-first; cards are increasingly common but not guaranteed.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Eat at peak hours</h4><p>Street food is freshest when the queue is moving. Avoid the dead hour before closing.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Order small, order twice</h4><p>Two small plates from different vendors beat one large portion from the first cart you see.</p></div></li>
      <li><span class="feature-list__num">04</span><div><h4>Check the health grade</h4><p>New York posts letter grades; a visible A is a reasonable signal, not a guarantee.</p></div></li>
      <li><span class="feature-list__num">05</span><div><h4>Use the subway</h4><p>Jackson Heights, Flushing and Sunset Park are all reachable; do not try to drive between them at lunch.</p></div></li>
      <li><span class="feature-list__num">06</span><div><h4>Go with a local if you can</h4><p>A food tour or a friend who knows the block will save you from the average and find the good cart.</p></div></li>
    </ul>
    <p style="margin-top:1.2rem"><a class="btn" href="food.html">All food guides</a> <a class="btn btn--outline" href="cheap-eats-nyc.html" style="margin-left:.6rem">Cheap eats</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Street food questions", lead: "" })}
    ${faq([
      { q: "Is New York street food safe?", a: "<p>Generally yes. Choose busy vendors with visible health grades and food cooked to order; avoid lukewarm food sitting out.</p>" },
      { q: "How much should I spend?", a: "<p>A street food crawl of three or four small plates usually costs $20–30 per person. A single halal plate is $8–12.</p>" },
      { q: "Where is the best street food?", a: "<p>Jackson Heights and Flushing for variety, Chinatown for dumplings, Brighton Beach for Eastern European food.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Cheap eats, neighbourhood food crawls and the places worth the subway ride.", source: "nyc-street-food" })}
  </div>
</section>

${pageNav({ prev: { href: "food.html", label: "Food and drink" }, next: { href: "cheap-eats-nyc.html", label: "Cheap eats" } })}
`,
};
