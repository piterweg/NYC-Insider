import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "jfk-to-manhattan.html",
  navSection: "plan",
  bodyClass: "page-inner",
  title: "JFK to Manhattan, New York: AirTrain, Subway or Taxi",
  description:
    "How to get from JFK to Manhattan: AirTrain plus subway, LIRR, taxi and rideshare, with current fares, journey times and the fastest option for each terminal.",
  priority: "0.9",
  changefreq: "monthly",
  ogImage: "assets/img/manhattan-skyline-dusk.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "How to get from JFK to Manhattan",
      description: "JFK to Manhattan transport options, fares and times, checked December 2026.",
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
          name: "What is the cheapest way from JFK to Manhattan?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The AirTrain plus the subway costs $11.75: $8.75 for the AirTrain and $3 for the subway. Take the AirTrain to Jamaica and the E train, or to Howard Beach and the A train.",
          },
        },
        {
          "@type": "Question",
          name: "How long does it take to get from JFK to Manhattan?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "About 50–60 minutes to Midtown by AirTrain and subway, around 30–40 minutes by AirTrain and LIRR to Penn Station, and 45–75 minutes by taxi depending on traffic.",
          },
        },
      ],
    },
  ],
  render: () => `
${pageHero({
  image: img("manhattan-skyline-dusk.webp"),
  alt: "The Manhattan skyline from the water at dusk",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "getting-around.html", label: "Getting around" },
    { href: "jfk-to-manhattan.html", label: "JFK to Manhattan" },
  ],
  eyebrowText: "Airport transfer",
  title: "How to get from JFK to Manhattan, New York",
  lead: "Four real options: AirTrain plus subway, AirTrain plus LIRR, a yellow cab or a rideshare. Here is what each costs and how long it takes, with current fares.",
  meta: metaItems("From $11.75", "50–60 min by subway", "AirTrain 24/7", "Checked December 2026"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "The options", title: "JFK to Manhattan, side by side", lead: "Fares for most adult riders; child and reduced fares are lower." })}
    ${table({
      caption: "JFK to Manhattan transport options",
      head: ["Option", "Cost", "Time", "Best for"],
      rows: [
        ["AirTrain + subway", "$11.75", "50–60 min to Midtown", "Cheapest reliable route, 24/7"],
        ["AirTrain + LIRR", "$14 off-peak / $16 peak", "30–40 min to Penn", "Speed and a seat"],
        ["Yellow cab", "$70 flat + tolls and tip", "45–75 min", "Groups, luggage, late night"],
        ["Rideshare", "Varies; usually higher than a cab", "45–75 min", "Door-to-door convenience"],
      ],
    })}
    <p class="small muted" style="margin-top:1rem">AirTrain fare is $8.75 and the subway fare is $3. LIRR from Jamaica is $5.25 off-peak or $7.25 peak. Check the MTA before travelling.</p>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "Step by step", title: "AirTrain plus subway", lead: "The cheapest route, and the one that runs around the clock." })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Take the AirTrain to Jamaica or Howard Beach</h4><p>From every terminal, follow signs to the AirTrain. For Midtown, Jamaica and the E train is usually the simplest; Howard Beach connects to the A train.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Pay the AirTrain fare</h4><p>Tap a contactless card, phone, watch or OMNY card at the AirTrain turnstiles. The $8.75 fare is on top of your subway fare, and unlimited passes do not cover it.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Take the subway into Manhattan</h4><p>At Jamaica, take the E train; at Howard Beach, take the A train. The subway fare is $3 and you can tap the same card or device.</p></div></li>
      <li><span class="feature-list__num">04</span><div><h4>Allow extra time at night</h4><p>The subway runs overnight, but some trains run local. Plan for a slower trip late at night.</p></div></li>
    </ul>
    ${callout({ icon: "◆", title: "LIRR is faster, but costs more", text: "From Jamaica, the Long Island Rail Road reaches Penn Station or Grand Central in about 20 minutes. Add the $5.25–$7.25 LIRR fare to the $8.75 AirTrain fare." })}
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Practical", title: "What to know before you land", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "Tap, do not queue", text: "Use a contactless card or phone for the AirTrain and subway. An OMNY card can be bought at station vending machines if you prefer cash.", dark: false })}
      ${callout({ icon: "◆", title: "Taxi flat fare", text: "Yellow cabs from JFK to Manhattan use a flat fare plus tolls and tip. Join the official taxi rank; ignore anyone offering a ride inside the terminal.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="which-nyc-airport.html">Compare NYC airports</a> <a class="btn btn--outline" href="getting-around.html" style="margin-left:.6rem">Getting around</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "JFK transfer questions", lead: "" })}
    ${faq([
      { q: "What is the cheapest way from JFK to Manhattan?", a: "<p>AirTrain plus subway: $11.75 in total, with the AirTrain to Jamaica and the E train, or to Howard Beach and the A train.</p>" },
      { q: "Is the AirTrain included in the subway fare?", a: "<p>No. The $8.75 AirTrain fare is added to the $3 subway fare. Unlimited subway passes do not cover the AirTrain.</p>" },
      { q: "How long does the subway take from JFK?", a: "<p>About 50–60 minutes to Midtown, plus waiting time. The LIRR route is faster at about 30–40 minutes.</p>" },
      { q: "Does the AirTrain run at night?", a: "<p>Yes, the AirTrain and the subway run 24 hours, though some subway services are slower overnight.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Airport tips, fare changes and the practical details that save time.", source: "jfk-to-manhattan" })}
  </div>
</section>

${pageNav({ prev: { href: "which-nyc-airport.html", label: "Which airport?" }, next: { href: "newark-airport-to-manhattan.html", label: "Newark to Manhattan" } })}
`,
};
