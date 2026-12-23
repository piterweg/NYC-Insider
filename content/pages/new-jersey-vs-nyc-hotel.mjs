import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "new-jersey-vs-nyc-hotel.html",
  navSection: "plan",
  bodyClass: "page-inner",
  title: "Is It Cheaper to Stay in New Jersey Than NYC?",
  description:
    "Staying in New Jersey vs New York City: hotel savings, PATH fares and commute times from Jersey City, Hoboken and Newark, and when the cheaper room is not cheaper.",
  priority: "0.85",
  changefreq: "monthly",
  ogImage: "assets/img/manhattan-skyline-dusk.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Is it cheaper to stay in New Jersey than NYC?",
      description: "A comparison of New Jersey and New York City hotel stays, including transport costs and commute times.",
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
          name: "Is it cheaper to stay in New Jersey than New York City?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Usually yes for Jersey City and Hoboken hotels, and sometimes for Newark. But not always once you add PATH fares, taxes and the time cost. Compare the total for your dates rather than the headline room rate.",
          },
        },
      ],
    },
  ],
  render: () => `
${pageHero({
  image: img("manhattan-skyline-dusk.webp"),
  alt: "The Manhattan skyline at dusk seen from the water",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "where-to-stay.html", label: "Where to stay" },
    { href: "new-jersey-vs-nyc-hotel.html", label: "New Jersey vs NYC" },
  ],
  eyebrowText: "Where to stay",
  title: "Is it cheaper to stay in New Jersey than New York City?",
  lead: "Sometimes yes — a Jersey City hotel can cost less than Midtown for the same dates. But add the PATH fare, the commute and the late-night gaps and the saving gets smaller.",
  meta: metaItems("Jersey City · Hoboken · Newark", "PATH from $3.25", "20–40 min commute", "Checked December 2026"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "The trade-off", title: "Savings vs time", lead: "Compare the total, not just the room rate." })}
    ${table({
      caption: "New Jersey vs New York City hotels",
      head: ["", "New Jersey (Jersey City / Hoboken)", "New York City"],
      rows: [
        ["Room rate", "Often lower, especially for chain hotels", "Higher in Midtown and on event weekends"],
        ["Commute to Midtown", "20–40 min by PATH and subway", "Walking or a short subway ride"],
        ["Transit cost", "About $3.25 per PATH ride", "Subway fare $3"],
        ["Late nights", "PATH is less frequent overnight", "Subway runs 24/7"],
        ["Best for", "Longer stays, lower budgets, waterfront views", "Short trips and late evenings"],
      ],
    })}
    <p class="small muted" style="margin-top:1rem">Rates change by date and hotel tax. Check the total including fees and the current PATH fare before booking.</p>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "Verdict", title: "When New Jersey wins — and when it does not", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "It wins if…", text: "You are staying several nights, the room saving is at least $40–60 a night and you do not mind a 25–35 minute commute each way.", dark: false })}
      ${callout({ icon: "◆", title: "It loses if…", text: "You are in New York for two nights, plan late shows or want to walk home from dinner. Two extra commutes can eat the saving.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="where-to-stay.html">Compare NYC areas</a> <a class="btn btn--outline" href="getting-around.html" style="margin-left:.6rem">Getting around</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "New Jersey hotel questions", lead: "" })}
    ${faq([
      { q: "Is it cheaper to stay in New Jersey than New York City?", a: "<p>Usually yes for Jersey City and Hoboken, and sometimes Newark. But add PATH fares and commute time; a $30 room saving can disappear over a few days.</p>" },
      { q: "How long is the commute from Jersey City?", a: "<p>About 20–35 minutes to Midtown via PATH and subway, depending on the station and connections.</p>" },
      { q: "Does PATH run all night?", a: "<p>It runs overnight but less frequently than during the day. Check the schedule for late evenings.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Where to stay, what it really costs and the trade-offs worth knowing.", source: "nj-vs-nyc-hotel" })}
  </div>
</section>

${pageNav({ prev: { href: "where-to-stay.html", label: "Where to stay" }, next: { href: "where-to-stay-brooklyn.html", label: "Stay in Brooklyn" } })}
`,
};
