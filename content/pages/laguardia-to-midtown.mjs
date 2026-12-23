import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "laguardia-to-midtown.html",
  navSection: "plan",
  bodyClass: "page-inner",
  title: "LaGuardia to Midtown, New York: Q70, Subway or Taxi",
  description:
    "How to get from LaGuardia to Midtown Manhattan: the free Q70 bus, the M60, subway connections, LIRR from Woodside, taxi times and current fares.",
  priority: "0.9",
  changefreq: "monthly",
  ogImage: "assets/img/manhattan-skyline.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "How to get from LaGuardia to Midtown Manhattan",
      description: "LaGuardia to Midtown transport options, fares and times, checked December 2026.",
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
          name: "Is the Q70 bus from LaGuardia free?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The LaGuardia Link Q70 is free to board. You pay only the subway fare of $3 if you continue by subway.",
          },
        },
        {
          "@type": "Question",
          name: "How long does it take to get from LaGuardia to Midtown?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "About 45–60 minutes by Q70 and subway, depending on the connection and traffic. A taxi takes roughly 25–45 minutes.",
          },
        },
      ],
    },
  ],
  render: () => `
${pageHero({
  image: img("manhattan-skyline.webp"),
  alt: "The Manhattan skyline at golden hour",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "getting-around.html", label: "Getting around" },
    { href: "laguardia-to-midtown.html", label: "LaGuardia to Midtown" },
  ],
  eyebrowText: "Airport transfer",
  title: "LaGuardia to Midtown, New York",
  lead: "LaGuardia has no direct train, but the free Q70 bus connects to the subway in about 15 minutes. Here is how to use it, when the M60 is better, and what a taxi costs.",
  meta: metaItems("Free Q70 bus", "$3 subway", "45–60 min", "Checked December 2026"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "The options", title: "LaGuardia to Midtown, side by side", lead: "LaGuardia has no rail link; buses plus subway or LIRR are the public-transit options." })}
    ${table({
      caption: "LaGuardia to Midtown transport options",
      head: ["Option", "Cost", "Time", "Best for"],
      rows: [
        ["Q70 free bus + subway", "$3", "45–60 min", "Cheapest reliable route"],
        ["Q70 + LIRR from Woodside", "$5.25 off-peak / $7.25 peak + $3 subway", "35–55 min", "Speed to Penn or Grand Central"],
        ["M60-SBS bus", "Standard local bus fare", "50–70 min", "Terminal A and Upper Manhattan"],
        ["Taxi", "Around $35–55 + extras", "25–45 min", "Groups and luggage"],
      ],
    })}
    <p class="small muted" style="margin-top:1rem">Q70 runs from Terminals B and C. If you land at Terminal A, take the airport shuttle to Terminal B first. Times vary with traffic.</p>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "Step by step", title: "The free Q70 plus subway", lead: "The best value from LaGuardia to Manhattan." })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Board the LaGuardia Link Q70</h4><p>At Terminals B and C, follow signs for public transit. The Q70 is free and runs every 8–10 minutes; luggage racks are usually available.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Get off at Jackson Heights–Roosevelt Av/74 St</h4><p>The bus runs nonstop to the subway complex, which connects to the E, F, M, R and 7 trains. The ride takes about 15 minutes in normal traffic.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Or stay on to Woodside for the LIRR</h4><p>For Penn Station or Grand Central, the Long Island Rail Road from Woodside is faster. Buy a separate LIRR ticket.</p></div></li>
      <li><span class="feature-list__num">04</span><div><h4>Tap for the subway</h4><p>The subway fare is $3. Tap a contactless card, phone, watch or OMNY card. Transfers between the bus and subway are free within two hours on the same card or device.</p></div></li>
    </ul>
    ${callout({ icon: "◆", title: "M60 is the alternative", text: "The M60-SBS stops at all terminals and connects to the subway along 125th Street and Broadway. It is useful for Upper Manhattan and Terminal A, but slower to Midtown." })}
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Practical", title: "What to know before you land", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "Allow time for traffic", text: "The Q70 has a short route but shares the road. At rush hour, a taxi may be faster; at other times the bus and subway are predictable.", dark: false })}
      ${callout({ icon: "◆", title: "Tap, do not buy a MetroCard", text: "MetroCard sales ended in January 2026. Use a contactless card, phone or OMNY card from a station vending machine.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="which-nyc-airport.html">Compare NYC airports</a> <a class="btn btn--outline" href="getting-around.html" style="margin-left:.6rem">Getting around</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "LaGuardia transfer questions", lead: "" })}
    ${faq([
      { q: "Is the Q70 bus from LaGuardia free?", a: "<p>Yes. The Q70 LaGuardia Link is free to board; you only pay the $3 subway fare if you continue by subway.</p>" },
      { q: "Does LaGuardia have a train?", a: "<p>No. Public transport uses buses to subway and LIRR connections. The Q70 to Jackson Heights is the main route to Midtown.</p>" },
      { q: "How long does the Q70 take?", a: "<p>About 15 minutes to Jackson Heights–Roosevelt Av/74 St in typical traffic, then 30–45 minutes by subway to Midtown.</p>" },
      { q: "What about Terminal A?", a: "<p>The Q70 stops at Terminals B and C. From Terminal A, take the airport shuttle to Terminal B, or use the M60 bus.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Airport tips, fare changes and the practical details that save time.", source: "laguardia-to-midtown" })}
  </div>
</section>

${pageNav({ prev: { href: "newark-airport-to-manhattan.html", label: "Newark to Manhattan" }, next: { href: "omny-vs-metrocard.html", label: "OMNY vs MetroCard" } })}
`,
};
