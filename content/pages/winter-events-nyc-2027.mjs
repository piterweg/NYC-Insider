import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "winter-events-nyc-2027.html",
  navSection: "whats-on",
  bodyClass: "page-inner",
  title: "Winter Events in NYC 2027: January and February",
  description:
    "The dates that matter in New York in January and February 2027: MLK weekend, Restaurant Week, Lunar New Year, Valentine's Day and Presidents' Day.",
  priority: "0.8",
  changefreq: "weekly",
  ogImage: "assets/img/central-park-bow-bridge.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Winter events in NYC 2027: January and February",
      description: "A practical calendar of fixed winter dates in New York for 2027.",
      author: { "@type": "Organization", name: "NYCTrove" },
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
    },
  ],
  render: () => `
${pageHero({
  image: img("central-park-bow-bridge.webp"),
  alt: "Bow Bridge in Central Park in winter light",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "whats-on.html", label: "What's on" },
    { href: "winter-events-nyc-2027.html", label: "Winter events 2027" },
  ],
  eyebrowText: "January–February 2027",
  title: "Winter events in New York, 2027",
  lead: "January and February are the quietest months — until a long weekend arrives. These are the fixed dates worth planning around, plus what to book before prices rise.",
  meta: metaItems("Fixed dates", "Long weekends", "Booking advice", "Checked December 2026"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "The calendar", title: "Dates that matter", lead: "Holiday dates are fixed; festival dates can move, so check the organiser before booking around them." })}
    ${table({
      caption: "Winter 2027 dates in New York",
      head: ["Date", "What happens", "What to do"],
      rows: [
        ["1 January", "New Year's Day", "Quiet streets; many restaurants closed. Book nothing ambitious."],
        ["18 January", "Martin Luther King Jr. Day", "Long weekend, parades and museum programming; book hotels early."],
        ["Late January–mid February", "NYC Restaurant Week", "Prix-fixe menus; reservations go fast. Dates are announced by NYC & Company."],
        ["6 February", "Lunar New Year", "Chinatown, Flushing and Sunset Park; expect crowds and street closures."],
        ["14 February", "Valentine's Day (Sunday)", "Fixed menus and sold-out sunset slots; book the one meal that matters."],
        ["15 February", "Presidents' Day", "School-break long weekend; museums and attractions are busier."],
      ],
    })}
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "What changes", title: "Three things visitors get wrong", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "The tree is gone by mid-January", text: "Rockefeller Center's tree is on view through mid-January, not all winter. Plan the tree for early January at the latest.", dark: false })}
      ${callout({ icon: "◆", title: "Bryant Park closes early January", text: "The Winter Village rink and market are a December thing. Do not plan a February trip around them.", dark: false })}
      ${callout({ icon: "◆", title: "Long weekends are not quiet", text: "MLK and Presidents' Day are busy: book hotels and timed museum entry before the week of travel.", dark: false })}
      ${callout({ icon: "◆", title: "February is cheap until Valentine's", text: "Hotel prices are low for most of the month, then spike for Valentine's weekend and Presidents' Day.", dark: false })}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Plan", title: "What to book first", lead: "" })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Restaurant Week tables</h4><p>Book the moment reservations open; the best rooms fill in days.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Valentine's dinner</h4><p>If 14 February matters, reserve weeks ahead and expect a fixed menu.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Museum timed entry</h4><p>Long weekends and school breaks fill the popular slots; book the first hour.</p></div></li>
      <li><span class="feature-list__num">04</span><div><h4>Hotels for long weekends</h4><p>MLK and Presidents' Day are the two price spikes of the season.</p></div></li>
    </ul>
    <p style="margin-top:1.2rem"><a class="btn" href="nyc-in-january.html">January guide</a> <a class="btn btn--outline" href="nyc-in-february.html" style="margin-left:.6rem">February guide</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Winter event questions", lead: "" })}
    ${faq([
      { q: "When is Restaurant Week in 2027?", a: "<p>It usually runs from late January to mid-February. NYC & Company announces the exact dates; book as soon as they open.</p>" },
      { q: "Is January or February quieter?", a: "<p>Both are quiet outside long weekends. February has Valentine's and Presidents' Day; January has MLK weekend.</p>" },
      { q: "Can I still see the Rockefeller tree in February?", a: "<p>No. It is on view through mid-January; by February the plaza is back to normal.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Dates worth planning around and what to book before it sells out.", source: "winter-events-2027" })}
  </div>
</section>

${pageNav({ prev: { href: "whats-on.html", label: "What's on" }, next: { href: "lunar-new-year-nyc-2027.html", label: "Lunar New Year" } })}
`,
};
