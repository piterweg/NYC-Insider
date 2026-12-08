import { pageHero, sectionHead, callout, faq, newsletter, pageNav, img, metaItems } from "../components.mjs";

export default {
  path: "romantic-nyc-getaway.html",
  navSection: "plan",
  bodyClass: "page-inner",
  title: "Romantic New York: 12 Ideas for Couples",
  description:
    "Twelve romantic New York ideas that are not a tourist checklist: sunset bridge walks, jazz basements, Central Park rowboats, rooftop drinks and quiet dinners.",
  priority: "0.8",
  changefreq: "monthly",
  ogImage: "assets/img/brooklyn-bridge-sunset.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Romantic New York: 12 ideas for couples",
      description: "A practical list of romantic things to do in New York, with timing and budget notes.",
      author: { "@type": "Organization", name: "NYCTrove" },
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
    },
  ],
  render: () => `
${pageHero({
  image: img("brooklyn-bridge-sunset.webp"),
  alt: "The Brooklyn Bridge at sunset",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "plan-your-trip.html", label: "Plan your trip" },
    { href: "romantic-nyc-getaway.html", label: "Romantic getaway" },
  ],
  eyebrowText: "Couples",
  title: "A romantic New York, without the clichés",
  lead: "The city is romantic in small scenes, not grand gestures: a bridge at sunset, a corner table, a jazz basement, a park bench when the light goes gold.",
  meta: metaItems("12 ideas", "Free and paid", "Year-round"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "The list", title: "Twelve ideas that actually work", lead: "" })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Walk the Brooklyn Bridge at sunset</h4><p>Start in Manhattan, finish in DUMBO for dinner. Sunrise is even quieter.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Row a boat in Central Park</h4><p>Seasonal and weather-dependent, but the classic for a reason.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Jazz in the West Village</h4><p>Small rooms, late sets. Book a table rather than standing at the bar.</p></div></li>
      <li><span class="feature-list__num">04</span><div><h4>Dinner in a neighbourhood</h4><p>Choose the West Village, Carroll Gardens or the Upper West Side over Midtown.</p></div></li>
      <li><span class="feature-list__num">05</span><div><h4>Rooftop drinks at golden hour</h4><p>Pick a bar with a view and arrive before sunset; reservations help.</p></div></li>
      <li><span class="feature-list__num">06</span><div><h4>The Staten Island Ferry at night</h4><p>Free, lit-up harbour and the Statue of Liberty. Bring a jacket.</p></div></li>
      <li><span class="feature-list__num">07</span><div><h4>A museum half-day</h4><p>The Met or MoMA, then a long lunch. Do not rush the galleries.</p></div></li>
      <li><span class="feature-list__num">08</span><div><h4>Brooklyn Bridge Park picnic</h4><p>Skyline views, grass and a bottle from a local shop.</p></div></li>
      <li><span class="feature-list__num">09</span><div><h4>A Broadway or off-Broadway show</h4><p>An evening that is actually memorable, not just expensive.</p></div></li>
      <li><span class="feature-list__num">10</span><div><h4>Walk the High Line early</h4><p>Before the crowds, then coffee in Chelsea.</p></div></li>
      <li><span class="feature-list__num">11</span><div><h4>Book a hotel with a view</h4><p>One splurge night beats a week of compromises if the view matters to you.</p></div></li>
      <li><span class="feature-list__num">12</span><div><h4>Leave an evening empty</h4><p>The best nights are the ones you did not schedule. Walk until something looks good.</p></div></li>
    </ul>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "Budget", title: "Romantic does not mean expensive", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "Free", text: "The ferry, the bridge, the park, the High Line and a walk through the West Village cost nothing.", dark: false })}
      ${callout({ icon: "◆", title: "Splurge once", text: "Pick one paid experience — a show, a deck, a dinner — and keep the rest simple.", dark: false })}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Romantic NYC questions", lead: "" })}
    ${faq([
      { q: "What is the most romantic thing to do in New York?", a: "<p>A sunset walk over the Brooklyn Bridge, dinner in DUMBO and the skyline from Brooklyn Bridge Park afterwards.</p>" },
      { q: "Is New York romantic in winter?", a: "<p>Yes, if you plan around the cold: the tree, a show, a long dinner and a walk rather than an outdoor deck.</p>" },
      { q: "How many days for a couples trip?", a: "<p>Three nights is enough for one big experience and two slow days. Five nights lets you add a day trip.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Romantic corners, quiet hours and the places worth booking.", source: "romantic-nyc-getaway" })}
  </div>
</section>

${pageNav({ prev: { href: "2-days-in-nyc.html", label: "2-day itinerary" }, next: { href: "where-to-stay.html", label: "Where to stay" } })}
`,
};
