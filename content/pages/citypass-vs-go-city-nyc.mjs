import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "citypass-vs-go-city-nyc.html",
  navSection: "passes",
  bodyClass: "page-inner",
  title: "CityPASS vs Go City New York: Which Pass Wins?",
  description:
    "CityPASS New York vs Go City: Explorer, Essentials and All-Inclusive. Compare 2026 prices, what each pass covers and which one is worth it for your list of sights.",
  priority: "0.9",
  changefreq: "monthly",
  ogImage: "assets/img/manhattan-skyline-dusk.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "CityPASS vs Go City New York: which pass wins?",
      description: "A practical comparison of CityPASS and Go City passes in New York.",
      author: { "@type": "Organization", name: "NYCTrove" },
      datePublished: "2026-12-23",
      dateModified: "2026-12-23",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is CityPASS or Go City better in New York?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CityPASS is better for five expensive sights. Go City Explorer is better for two to four paid attractions, and Go City All-Inclusive only pays off if you sightsee heavily every day.",
          },
        },
        {
          "@type": "Question",
          name: "Can I use CityPASS and Go City together?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can, but you would double-pay for any attraction covered by both. Pick one pass and buy the remaining tickets directly.",
          },
        },
      ],
    },
  ],
  render: () => `
${pageHero({
  image: img("manhattan-skyline-dusk.webp"),
  alt: "The Manhattan skyline at dusk",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "passes.html", label: "Passes" },
    { href: "citypass-vs-go-city-nyc.html", label: "CityPASS vs Go City" },
  ],
  eyebrowText: "Passes",
  title: "CityPASS vs Go City in New York",
  lead: "CityPASS is a fixed five-attraction bundle. Go City sells choices, a small bundle and a day pass. The right answer depends on how many paid sights you will actually visit.",
  meta: metaItems("CityPASS $151", "Explorer from $89", "All-Inclusive from $169", "Checked December 2026"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Side by side", title: "The four New York pass options", lead: "Adult starting prices from the operators, checked December 2026." })}
    ${table({
      caption: "CityPASS vs Go City New York",
      head: ["Pass", "Price", "How it works", "Best for"],
      rows: [
        ["CityPASS New York", "$149 + $2", "5 attractions from 10, 9 days", "Five expensive sights"],
        ["Go City Explorer", "from $89", "2–10 attraction choices", "Three or four paid sights"],
        ["Go City Essentials", "from $99", "1 observation deck + 2 attractions", "A deck and two museums"],
        ["Go City All-Inclusive", "from $169", "1–10 days, unlimited entry", "Heavy sightseeing days"],
      ],
    })}
    <p class="small muted" style="margin-top:1rem">Prices and inclusions change; confirm the current list before buying.</p>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "The verdict", title: "Which one wins for your trip", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "CityPASS wins for five", text: "Empire State, Top of the Rock, Edge, the 9/11 Museum and the Statue ferry cost about $181 at the gate; CityPASS is about $151.", dark: false })}
      ${callout({ icon: "◆", title: "Explorer wins for three", text: "If you only want a deck, a museum and a cruise, a two- or three-choice Explorer pass can be cheaper than a five-attraction bundle.", dark: false })}
      ${callout({ icon: "◆", title: "All-Inclusive needs a busy day", text: "At $169 for one day, the day pass only makes sense if you would pay for several sights that day. Most visitors do not.", dark: false })}
      ${callout({ icon: "◆", title: "Do not buy both", text: "You would be double-paying for any attraction covered twice. Pick one, then pay at the gate for the rest.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="passes.html">Compare all passes</a> <a class="btn btn--outline" href="is-citypass-worth-it.html" style="margin-left:.6rem">Is CityPASS worth it?</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "CityPASS vs Go City questions", lead: "" })}
    ${faq([
      { q: "Is CityPASS or Go City better in New York?", a: "<p>CityPASS for five expensive sights; Go City Explorer for two to four; All-Inclusive only for very heavy sightseeing days.</p>" },
      { q: "Which pass includes the Empire State Building?", a: "<p>CityPASS includes the Empire State Building and Top of the Rock. Check Go City's current attraction list before relying on either.</p>" },
      { q: "Can I use CityPASS and Go City together?", a: "<p>You can, but any overlap is wasted money. Choose one and buy remaining tickets direct.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Pass price changes and the occasional break-even worth knowing.", source: "citypass-vs-go-city" })}
  </div>
</section>

${pageNav({ prev: { href: "passes.html", label: "Passes compared" }, next: { href: "is-citypass-worth-it.html", label: "Is CityPASS worth it?" } })}
`,
};
