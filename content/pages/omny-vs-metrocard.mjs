import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "omny-vs-metrocard.html",
  navSection: "plan",
  bodyClass: "page-inner",
  title: "OMNY vs MetroCard: How Tourists Pay in NYC",
  description:
    "MetroCard sales ended on 1 January 2026. How OMNY works for visitors: contactless cards, the weekly cap, the $3 fare and whether you need a MetroCard.",
  priority: "0.9",
  changefreq: "monthly",
  ogImage: "assets/img/subway-train.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "OMNY vs MetroCard: how tourists pay in New York",
      description: "How OMNY and MetroCard work for visitors, fares, caps and what changed in 2026.",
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
          name: "Do tourists need a MetroCard in New York?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. MetroCard sales ended on 1 January 2026. Visitors can tap a contactless credit or debit card, phone or watch, or buy a reloadable OMNY card at a station vending machine.",
          },
        },
        {
          "@type": "Question",
          name: "What is the subway fare in New York?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The subway and local bus fare is $3 for most riders. Tapping the same card or device caps fares at $35 in a rolling seven-day period.",
          },
        },
      ],
    },
  ],
  render: () => `
${pageHero({
  image: img("subway-train.webp"),
  alt: "A New York subway train at a platform",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "getting-around.html", label: "Getting around" },
    { href: "omny-vs-metrocard.html", label: "OMNY vs MetroCard" },
  ],
  eyebrowText: "Fares",
  title: "OMNY vs MetroCard for New York visitors",
  lead: "MetroCards are on the way out: sales and refills ended on 1 January 2026. For a visitor the answer is simple — tap a contactless card or phone, or buy an OMNY card with cash.",
  meta: metaItems("$3 fare", "$35 weekly cap", "MetroCard sales ended", "Checked December 2026"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "The short answer", title: "What to use in 2026", lead: "" })}
    ${table({
      caption: "OMNY vs MetroCard for visitors",
      head: ["Question", "OMNY (tap and ride)", "MetroCard"],
      rows: [
        ["Can I buy one?", "Yes — tap a contactless card or phone, or buy an OMNY card", "No new sales or refills since 1 January 2026"],
        ["Fare", "$3 subway and local bus", "Existing card value can be spent down"],
        ["Weekly cap", "$35 with the same card or device", "No new weekly passes"],
        ["Best for visitors", "Almost everyone", "Only if you already have a valid card"],
      ],
    })}
    <p class="small muted" style="margin-top:1rem">Existing MetroCards are accepted while valid, but the MTA has not set out a long-term future for them. Do not plan a trip around buying one.</p>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "How OMNY works", title: "Tap, ride, and don't worry about passes", lead: "" })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Tap a contactless card or device</h4><p>Any contactless credit or debit card, phone or watch works at the turnstile and on buses. You do not need to create an account.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>One card or device per rider</h4><p>For the first tap on a new card, you cannot pass it back to pay for others. Use separate cards or devices for a group, or buy OMNY cards.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Transfers are free within two hours</h4><p>Tap the same card or device when moving between subway and local bus to get the free transfer.</p></div></li>
      <li><span class="feature-list__num">04</span><div><h4>The weekly cap is $35</h4><p>Tap the same card or device for every ride. Once you reach $35 in a rolling seven days, further subway and local bus rides are free.</p></div></li>
      <li><span class="feature-list__num">05</span><div><h4>Need cash? Use an OMNY card</h4><p>Buy a reloadable OMNY card for $1 at station vending machines and load it with cash or a card. A single-ride OMNY ticket costs $3.50.</p></div></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Practical", title: "What is not covered", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "AirTrain JFK", text: "The $8.75 AirTrain fare is separate from the subway, and unlimited passes do not cover it. Tap at the AirTrain turnstile.", dark: false })}
      ${callout({ icon: "◆", title: "LIRR, Metro-North and NJ Transit", text: "These are separate rail systems with their own tickets. OMNY fare capping does not apply to them.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="getting-around.html">Getting around NYC</a> <a class="btn btn--outline" href="jfk-to-manhattan.html" style="margin-left:.6rem">JFK to Manhattan</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "OMNY and MetroCard questions", lead: "" })}
    ${faq([
      { q: "Do tourists need a MetroCard in New York?", a: "<p>No. MetroCard sales ended on 1 January 2026. Tap a contactless card, phone or watch, or buy an OMNY card with cash.</p>" },
      { q: "Is OMNY more expensive than MetroCard?", a: "<p>No. The subway and local bus fare is $3, and OMNY adds a $35 weekly cap. Existing MetroCards can still be spent down.</p>" },
      { q: "Can I still use an old MetroCard?", a: "<p>If it has value and has not expired, yes. Check the MTA for the final acceptance date.</p>" },
      { q: "How do I pay for a group?", a: "<p>Use a separate card or device for each rider, or buy an OMNY card per person. After the first tap on a card, you can usually tap for up to four people on the next trip.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Fare changes, airport tips and the practical details that save money.", source: "omny-vs-metrocard" })}
  </div>
</section>

${pageNav({ prev: { href: "laguardia-to-midtown.html", label: "LaGuardia to Midtown" }, next: { href: "nyc-subway-safety.html", label: "Subway safety" } })}
`,
};
