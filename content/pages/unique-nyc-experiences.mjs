import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "unique-nyc-experiences.html",
  navSection: "things-to-do",
  bodyClass: "page-inner",
  title: "NYC Bucket List: 15 Unique New York Experiences",
  description:
    "NYC bucket list: 15 New York experiences worth planning around, from the free Staten Island Ferry to jazz, Broadway and neighbourhood food crawls.",
  priority: "0.9",
  changefreq: "monthly",
  ogImage: "assets/img/brooklyn-bridge-sunset.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "NYC bucket list: 15 unique New York experiences",
      description: "A local-shaped list of New York experiences, from free ferries to jazz basements and neighbourhood food crawls.",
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
    { href: "attractions.html", label: "Things to do" },
    { href: "unique-nyc-experiences.html", label: "Unique experiences" },
  ],
  eyebrowText: "Experiences",
  title: "The New York bucket list, without the tourist traps",
  lead: "Fifteen experiences that earn a place on a New York bucket list — the free ferry, the bridge at sunrise, the basement jazz — and the practical notes that make them work.",
  meta: metaItems("15 ideas", "Free and paid", "Local-shaped", "Checked December 2026"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Start here", title: "The experiences that earn their place", lead: "" })}
    ${table({
      caption: "New York experiences by type",
      head: ["Experience", "Why it is worth it", "Guide"],
      rows: [
        ["Staten Island Ferry at sunrise", "Free harbour crossing with Statue of Liberty views", "<a href='staten-island-ferry-guide.html'>Ferry guide</a>"],
        ["Brooklyn Bridge walk", "Best at early morning or sunset, before the crowds", "<a href='brooklyn-bridge.html'>Bridge guide</a>"],
        ["High Line to Chelsea Market", "Elevated park, architecture and food in one walk", "<a href='high-line.html'>High Line</a>"],
        ["A food crawl in Queens", "The most diverse food in the city, away from Midtown", "<a href='queens.html'>Queens guide</a>"],
        ["Jazz in the West Village", "Small rooms, late sets, no arena feeling", "<a href='west-village.html'>West Village</a>"],
        ["Broadway or off-Broadway", "The real New York night out, not a movie", "<a href='broadway-guide.html'>Broadway guide</a>"],
        ["Observation deck at the right hour", "The view is the experience; timing is everything", "<a href='best-observation-deck-nyc.html'>Decks compared</a>"],
        ["Central Park on foot", "The city disappears within ten minutes", "<a href='central-park.html'>Central Park</a>"],
        ["DUMBO and Brooklyn Bridge Park", "Skyline views and a slower Brooklyn morning", "<a href='dumbo.html'>DUMBO</a>"],
        ["A museum half-day", "The Met or MoMA, done properly rather than rushed", "<a href='met-vs-moma.html'>Met vs MoMA</a>"],
        ["The Cloisters", "Medieval art in a quiet park at the top of Manhattan", "<a href='met-museum.html'>The Met guide</a>"],
        ["Roosevelt Island Tram", "A cable car with East River views for the price of a subway ride", "<a href='manhattan.html'>Manhattan guide</a>"],
        ["Coney Island boardwalk", "The old-school seaside New York, best in summer", "<a href='brooklyn.html'>Brooklyn guide</a>"],
        ["A comedy club", "Small rooms, new material and a proper New York night", "<a href='whats-on.html'>What's on</a>"],
        ["A weekend food market", "Smorgasburg or a borough market for a cheap, good lunch", "<a href='food.html'>Food guide</a>"],
      ],
    })}
    <p class="small muted" style="margin-top:1rem">Links go to the full guides; prices and hours change, so check each operator before booking.</p>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "Free first", title: "Experiences that cost nothing", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "The ferry", text: "The Staten Island Ferry is free, runs 24 hours and passes the Statue of Liberty. Ride it as a round trip and you have seen one of the best views in New York for $0.", dark: false })}
      ${callout({ icon: "◆", title: "The streets", text: "The High Line, Brooklyn Bridge Park, Central Park and the West Village are free. The paid parts of New York are optional, not the point.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="free-things-to-do-nyc.html">All free things to do</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Make it a day", title: "Three experience-led itineraries", lead: "" })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Harbour morning</h4><p>Statue of Liberty ferry or the free Staten Island Ferry, then Lower Manhattan and the 9/11 Memorial. Book the first boat.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Brooklyn afternoon</h4><p>Walk the bridge from Manhattan, lunch in DUMBO, then Brooklyn Bridge Park for the skyline at golden hour.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Food and a show</h4><p>An early dinner in the West Village, a Broadway or off-Broadway show, then a late walk rather than a taxi.</p></div></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Experience questions", lead: "" })}
    ${faq([
      { q: "What should be on a NYC bucket list?", a: "<p>One skyline view, the free Staten Island Ferry, a walk over the Brooklyn Bridge, one proper museum and one neighbourhood food crawl. Those five cover the city better than a checklist of twenty attractions.</p>" },
      { q: "What is the most unique experience in New York?", a: "<p>The free Staten Island Ferry at sunrise is hard to beat: a working commuter boat, harbour views and the Statue of Liberty for nothing.</p>" },
      { q: "What should first-timers not miss?", a: "<p>One skyline view, one walk over a bridge, one proper museum and one neighbourhood meal. That is a better trip than a checklist of ten attractions.</p>" },
      { q: "Are these experiences good in winter?", a: "<p>Most work year-round; outdoor decks and walks are weather-dependent. Check our <a href='nyc-in-winter.html'>winter guide</a> for alternatives.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Experiences worth planning around and the small details that make them work.", source: "unique-nyc-experiences" })}
  </div>
</section>

<section class="section">
  <div class="container container--narrow">
    <div class="callout">
      <p><strong>Related guides</strong></p>
      <ul>      <li><a href="nyc-street-food-guide.html">Street food guide: where to eat cheaply</a></li>
      <li><a href="manhattan-walking-tours.html">Walking tours of Manhattan</a></li></ul>
    </div>
  </div>
</section>


${pageNav({ prev: { href: "attractions.html", label: "Attractions" }, next: { href: "free-things-to-do-nyc.html", label: "Free things to do" } })}
`,
};
