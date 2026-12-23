import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "newark-airport-to-manhattan.html",
  navSection: "plan",
  bodyClass: "page-inner",
  title: "Newark Airport to Manhattan, New York: Train or Bus",
  description:
    "How to get from Newark Airport to Manhattan: NJ Transit and AirTrain, PATH, the 62 bus, taxi and rideshare, with current fares, times and overnight caveats.",
  priority: "0.9",
  changefreq: "monthly",
  ogImage: "assets/img/manhattan-skyline-night.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "How to get from Newark Airport to Manhattan",
      description: "Newark to Manhattan transport options, fares and times, checked December 2026.",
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
          name: "What is the cheapest way from Newark Airport to Manhattan?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "PATH to Newark Penn Station and the NJ Transit 62 bus costs $4.90 in total, but takes longer. PATH plus an NJ Transit train and the AirTrain costs $14.95.",
          },
        },
        {
          "@type": "Question",
          name: "Does NJ Transit run from Newark Airport at night?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "NJ Transit trains run roughly 5 a.m. to 1 a.m., not 24 hours. For overnight travel, use PATH and the 62 bus or a taxi.",
          },
        },
      ],
    },
  ],
  render: () => `
${pageHero({
  image: img("manhattan-skyline-night.webp"),
  alt: "The Manhattan skyline at night",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "getting-around.html", label: "Getting around" },
    { href: "newark-airport-to-manhattan.html", label: "Newark to Manhattan" },
  ],
  eyebrowText: "Airport transfer",
  title: "Newark Airport to Manhattan, New York",
  lead: "Newark looks far on a map, but the NJ Transit train gets you to Penn Station in about an hour. The catch: it does not run overnight, and the cheapest route is slower.",
  meta: metaItems("From $4.90", "About 60 min by train", "Not 24/7", "Checked December 2026"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "The options", title: "Newark to Manhattan, side by side", lead: "Fares for most adult riders; check NJ Transit and PATH for current prices." })}
    ${table({
      caption: "Newark Airport to Manhattan transport options",
      head: ["Option", "Cost", "Time", "Best for"],
      rows: [
        ["NJ Transit + AirTrain", "$16.80", "About 60 min to Penn", "The default from Midtown"],
        ["PATH + NJ Transit + AirTrain", "$14.95", "60–75 min", "Lower Manhattan and Brooklyn"],
        ["PATH + NJ Transit 62 bus", "$4.90", "90+ min", "Cheapest, slower, overnight option"],
        ["Taxi or rideshare", "$80–$120+ with tolls", "45–75 min", "Groups, luggage, late night"],
      ],
    })}
    <p class="small muted" style="margin-top:1rem">NJ Transit tickets to and from the airport include the AirTrain. AirTrain alone costs $8.50. Check current construction advisories before travelling.</p>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "Step by step", title: "NJ Transit plus AirTrain", lead: "The quickest route from Midtown Manhattan." })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Take an NJ Transit train from Penn Station</h4><p>Use a Northeast Corridor or North Jersey Coast Line train that stops at Newark Liberty International Airport Station. Look for the airplane icon on departure boards.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Keep your ticket</h4><p>You need the same ticket to board the AirTrain at the airport station. Buy it in the app or at a vending machine.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Take the AirTrain to your terminal</h4><p>The AirTrain connects the rail station with all terminals. Allow 15–20 minutes for the transfer.</p></div></li>
      <li><span class="feature-list__num">04</span><div><h4>Check the overnight gap</h4><p>NJ Transit trains run roughly 5 a.m. to 1 a.m. For overnight trips, use PATH plus the 62 bus or a taxi.</p></div></li>
    </ul>
    ${callout({ icon: "◆", title: "Weekday construction advisory", text: "AirTrain service between terminals and the rail station can be replaced by shuttle buses on weekdays from 5 a.m. to 3 p.m. Check the airport advisory before relying on the rail connection." })}
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Practical", title: "What to know before you land", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "From Lower Manhattan", text: "PATH from World Trade Center to Newark Penn Station, then an NJ Transit train to the airport, costs $14.95 including the AirTrain.", dark: false })}
      ${callout({ icon: "◆", title: "The cheapest route is slower", text: "PATH plus the 62 bus costs $4.90 but takes around 90 minutes or more. It is the best option when trains have stopped for the night.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="which-nyc-airport.html">Compare NYC airports</a> <a class="btn btn--outline" href="getting-around.html" style="margin-left:.6rem">Getting around</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Newark transfer questions", lead: "" })}
    ${faq([
      { q: "What is the cheapest way from Newark Airport to Manhattan?", a: "<p>PATH to Newark Penn Station plus the NJ Transit 62 bus: $4.90 total, but allow around 90 minutes or more.</p>" },
      { q: "Is NJ Transit 24 hours?", a: "<p>No. Trains run roughly 5 a.m. to 1 a.m. For overnight travel, use PATH plus the 62 bus or a taxi.</p>" },
      { q: "How long does the train take to Penn Station?", a: "<p>About an hour from Newark Airport, including the AirTrain transfer. Allow extra time for the shuttle-bus advisory during weekday construction hours.</p>" },
      { q: "How much is a taxi from Newark to Manhattan?", a: "<p>Expect roughly $80–$120 including tolls and tip, depending on traffic and destination. Use the official taxi rank.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Airport tips, fare changes and the practical details that save time.", source: "newark-to-manhattan" })}
  </div>
</section>

${pageNav({ prev: { href: "jfk-to-manhattan.html", label: "JFK to Manhattan" }, next: { href: "laguardia-to-midtown.html", label: "LaGuardia to Midtown" } })}
`,
};
