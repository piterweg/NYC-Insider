import { pageHero, sectionHead, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "solo-trip-nyc.html",
  navSection: "plan",
  bodyClass: "page-inner",
  title: "Solo Trip to New York: A Practical Guide",
  description:
    "How to plan a solo trip to New York: where to stay, eating alone, meeting people, staying safe, budgeting and a three-day plan that works without a companion.",
  priority: "0.8",
  changefreq: "monthly",
  ogImage: "assets/img/night-new-york.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Solo trip to New York: a practical guide",
      description: "Planning, safety and itinerary advice for travelling alone in New York.",
      author: { "@type": "Organization", name: "NYCTrove" },
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
    },
  ],
  render: () => `
${pageHero({
  image: img("night-new-york.webp"),
  alt: "New York at night",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "plan-your-trip.html", label: "Plan your trip" },
    { href: "solo-trip-nyc.html", label: "Solo trip" },
  ],
  eyebrowText: "Solo travel",
  title: "New York, alone",
  lead: "New York is one of the easiest cities to travel alone: you can eat at a bar, join a walk, see a show and never feel out of place. The trick is planning for company you have not met yet.",
  meta: metaItems("Where to stay", "Eating alone", "Safety", "3-day plan"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Planning", title: "What works for a solo trip", lead: "" })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Stay near a subway, not necessarily in Midtown</h4><p>Brooklyn, Queens and the Upper West Side can be cheaper and calmer. Check the line before booking.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Book one social thing a day</h4><p>A walking tour, a class, a show or a food crawl gives the day structure and a chance to talk to people.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Eat at the bar</h4><p>Bar seats are made for solo diners, and they are often the best seats in the room. No reservation needed at many places.</p></div></li>
      <li><span class="feature-list__num">04</span><div><h4>Keep evenings simple</h4><p>One neighbourhood, one dinner, one walk. Nightlife is optional; the city is enjoyable without it.</p></div></li>
      <li><span class="feature-list__num">05</span><div><h4>Share your plans</h4><p>Send a friend your hotel and rough itinerary. Use location sharing if you are out late.</p></div></li>
      <li><span class="feature-list__num">06</span><div><h4>Budget for a little flexibility</h4><p>Solo travel is easier when you can pay for a taxi or a last-minute ticket without stress.</p></div></li>
    </ul>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "Three days", title: "A solo plan that does not feel lonely", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "Day 1: orient", text: "Walk the High Line, lunch at Chelsea Market, then a sunset walk over the Brooklyn Bridge and dinner in DUMBO.", dark: false })}
      ${callout({ icon: "◆", title: "Day 2: culture", text: "The Met or MoMA in the morning, a park walk, a bar seat for dinner and a Broadway or off-Broadway show.", dark: false })}
      ${callout({ icon: "◆", title: "Day 3: go deeper", text: "Pick one borough: Queens food, Harlem jazz or Williamsburg. A walking tour is the easiest way to meet people.", dark: false })}
      ${callout({ icon: "◆", title: "Evening", text: "A bar seat, a film, a late walk on a busy avenue. You do not need a plan to enjoy New York at night.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="3-days-in-nyc.html">Full 3-day itinerary</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Safety", title: "The practical part", lead: "" })}
    <p>New York is busy and generally safe for solo visitors. Keep your phone in a pocket in crowds, stay on lit avenues at night, use licensed taxis or ride-hail, and trust your instinct if a place feels wrong. Our <a href="nyc-safety.html">safety guide</a> covers the details without the scare stories.</p>
    <p style="margin-top:1rem"><a class="btn btn--outline" href="where-to-stay.html">Where to stay</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Solo NYC questions", lead: "" })}
    ${faq([
      { q: "Is New York good for solo travel?", a: "<p>Yes. It is easy to eat alone, join tours and see shows without a companion, and the subway makes it simple to get around.</p>" },
      { q: "Where should solo travellers stay?", a: "<p>Anywhere near a subway with a lively evening scene: the Upper West Side, West Village, Williamsburg or downtown Brooklyn.</p>" },
      { q: "Is it safe for a woman travelling alone?", a: "<p>Generally yes, with the usual city precautions: busy streets at night, licensed transport, and no leaving drinks unattended.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Solo-friendly ideas, quiet hours and the places worth booking alone.", source: "solo-trip-nyc" })}
  </div>
</section>

${pageNav({ prev: { href: "plan-your-trip.html", label: "Plan your trip" }, next: { href: "where-to-stay.html", label: "Where to stay" } })}
`,
};
