import { pageHero, sectionHead, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "nyc-safety.html",
  navSection: "plan",
  bodyClass: "page-inner",
  title: "Is New York Safe? A Practical Guide for Visitors",
  description:
    "A calm, practical guide to safety in New York: which areas are busy, how to avoid pickpocketing and scams, subway safety, late nights and the numbers to call.",
  priority: "0.85",
  changefreq: "monthly",
  ogImage: "assets/img/subway-train.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Is New York safe? A practical guide for visitors",
      description: "Practical safety advice for visitors to New York, with official sources and common-sense rules.",
      author: { "@type": "Organization", name: "NYCTrove" },
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
    },
  ],
  render: () => `
${pageHero({
  image: img("subway-train.webp"),
  alt: "A New York subway train at a platform",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "plan-your-trip.html", label: "Plan your trip" },
    { href: "nyc-safety.html", label: "Safety" },
  ],
  eyebrowText: "Practical",
  title: "Is New York safe?",
  lead: "New York is a large city with the same rules as any large city: pay attention, avoid obvious risks and do not let a headline decide your trip. Here is what actually matters day to day.",
  meta: metaItems("Official sources", "Subway", "Night", "Scams"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "The short answer", title: "Safe for a normal tourist trip", lead: "" })}
    <p>Millions of visitors move through Manhattan every year without incident. The realistic risks for a visitor are **petty theft in crowds, phone snatching, ATM and ticket scams, and getting lost late at night** — not violent crime in the areas you are likely to visit.</p>
    <p>Use the same judgement you would in London, Paris or Chicago: keep your phone in a pocket rather than your hand, do not leave bags on chairs, and avoid dark, empty streets when a lit avenue is one block away.</p>
    ${callout({ icon: "◆", title: "Official data, not vibes", text: "For current crime statistics by precinct, use the NYPD's CompStat pages. Read them by neighbourhood and time period rather than as a single city-wide number." })}
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "Day to day", title: "The risks worth managing", lead: "" })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Crowds and pickpockets</h4><p>Times Square, the subway at rush hour and major events are where phones and wallets go missing. Front pockets, zipped bags, no phone dangling.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Subway</h4><p>It is busy and generally fine. Stay aware at night, wait in the main part of the platform, and do not engage with aggressive panhandling.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Scams</h4><p>Fake CDs, “free” bracelets, costumed characters demanding tips and unofficial ticket sellers. Ignore and keep walking.</p></div></li>
      <li><span class="feature-list__num">04</span><div><h4>Late nights</h4><p>Stick to busy avenues and licensed venues; use a licensed taxi or ride-hail rather than an unmarked car.</p></div></li>
      <li><span class="feature-list__num">05</span><div><h4>Weather and heat</h4><p>Summer heat and winter cold are real risks. Carry water, plan indoor breaks and check the forecast before a long walk.</p></div></li>
      <li><span class="feature-list__num">06</span><div><h4>Emergencies</h4><p>Call 911 for emergencies, 311 for city services and non-emergency information. Keep your hotel address saved offline.</p></div></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Neighbourhoods", title: "Where to be more careful", lead: "" })}
    <p>Most visitor areas — Midtown, the West Village, SoHo, the Upper East Side, Brooklyn Heights, DUMBO — are busy and heavily policed. Be more aware in quiet industrial edges, underpopulated parks after dark and around major transport hubs late at night, where petty crime and harassment are more likely.</p>
    <p>If you are travelling alone, tell someone where you are going and share your location. If a place feels wrong, leave; that instinct is worth more than any list.</p>
    <p style="margin-top:1rem"><a class="btn" href="where-to-stay.html">Where to stay</a> <a class="btn btn--outline" href="getting-around.html" style="margin-left:.6rem">Getting around</a></p>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "Official sources", title: "Check the data yourself", lead: "" })}
    <ul>
      <li><a href="https://www.nyc.gov/site/nypd/stats/crime-statistics/crime-statistics-landing.page" rel="nofollow noopener" target="_blank">NYPD crime statistics and CompStat</a> — precinct-level data, updated weekly.</li>
      <li><a href="https://www.nyc.gov/site/nypd/index.page" rel="nofollow noopener" target="_blank">NYPD official site</a> — precinct contacts and safety notices.</li>
      <li><a href="https://portal.311.nyc.gov/" rel="nofollow noopener" target="_blank">NYC 311</a> — non-emergency city services.</li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Safety questions", lead: "" })}
    ${faq([
      { q: "Is the subway safe at night?", a: "<p>It is used by millions and generally fine, but late at night stay aware, wait in busy areas and avoid empty carriages.</p>" },
      { q: "Which areas should I avoid?", a: "<p>There is no simple list. Busy visitor areas are heavily policed; be more cautious in quiet industrial edges and empty parks after dark.</p>" },
      { q: "Is it safe to walk at night?", a: "<p>On busy avenues yes. Stick to lit, populated streets and use a licensed taxi or ride-hail if you are unsure.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Practical advice, seasonal warnings and the small details that matter.", source: "nyc-safety" })}
  </div>
</section>

<section class="section">
  <div class="container container--narrow">
    <div class="callout">
      <p><strong>Related guides</strong></p>
      <ul>      <li><a href="nyc-subway-safety.html">Is the New York City subway safe?</a></li></ul>
    </div>
  </div>
</section>


${pageNav({ prev: { href: "plan-your-trip.html", label: "Plan your trip" }, next: { href: "getting-around.html", label: "Getting around" } })}
`,
};
