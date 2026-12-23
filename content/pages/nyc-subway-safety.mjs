import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "nyc-subway-safety.html",
  navSection: "plan",
  bodyClass: "page-inner",
  title: "Is the NYC Subway Safe? A Guide for Tourists",
  description:
    "A practical guide to subway safety in New York: platforms, trains, late nights, luggage, Help Points and when to call 911.",
  priority: "0.85",
  changefreq: "monthly",
  ogImage: "assets/img/subway-train.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Is the NYC subway safe? A guide for tourists",
      description: "Practical subway safety advice for visitors to New York.",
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
          name: "Is the New York subway safe for tourists?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes for normal tourist travel. The subway runs 24 hours and is used by millions of people. Stay aware on platforms and trains, keep valuables secure and use Help Points or 911 if something feels wrong.",
          },
        },
        {
          "@type": "Question",
          name: "Is the subway safe at night in New York?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It is generally used at night, but wait in busy, well-lit parts of the platform and avoid empty carriages. If you feel unsure, take a licensed taxi or rideshare instead.",
          },
        },
      ],
    },
  ],
  render: () => `
${pageHero({
  image: img("subway-train.webp"),
  alt: "A New York subway train at a station platform",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "getting-around.html", label: "Getting around" },
    { href: "nyc-subway-safety.html", label: "Subway safety" },
  ],
  eyebrowText: "Safety",
  title: "Is the New York City subway safe?",
  lead: "The subway is how New York moves: 472 stations, 24 hours a day. For visitors it is normal public transport — with a few rules worth knowing before your first ride.",
  meta: metaItems("24/7", "472 stations", "Help Points", "Checked December 2026"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "The short answer", title: "Yes, with ordinary city awareness", lead: "" })}
    <p>The New York City subway is used by millions of residents and visitors every week. Most trips pass without incident. The realistic risks are the same as on any busy urban transport system: pickpocketing in crowds, opportunistic phone snatching, and feeling uncomfortable in an empty carriage late at night.</p>
    ${callout({ icon: "◆", title: "You are not in a dangerous place by default", text: "Tourist-heavy stations and daytime trains are busy and well staffed. If a platform or carriage feels wrong, move to another one or wait for the next train." })}
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "On the platform", title: "Six habits that matter", lead: "" })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Stand back from the edge</h4><p>Stay behind the yellow line until the train stops. Never step onto the tracks for a dropped phone or bag — tell a station agent.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Keep your phone out of reach</h4><p>In crowds, hold it close or put it away. A phone in your hand at the door is the easiest thing to snatch.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Wait where people are</h4><p>At night, wait near the station agent or in the middle of the platform rather than at an empty end.</p></div></li>
      <li><span class="feature-list__num">04</span><div><h4>Use the Help Point</h4><p>Platform Help Point intercoms have a red button for emergencies and a green button for information.</p></div></li>
      <li><span class="feature-list__num">05</span><div><h4>Watch your bags</h4><p>Keep luggage between your feet and your backpack on your front in crowded cars. Do not leave bags on seats.</p></div></li>
      <li><span class="feature-list__num">06</span><div><h4>Know the numbers</h4><p>Call 911 for emergencies; tell a station agent or police officer if you see a problem. Non-emergency city services are 311.</p></div></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "At night", title: "Late trains, calmly", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "Stay in busy carriages", text: "The conductor is usually in the centre of the train. Board there when travelling late or with a stroller.", dark: false })}
      ${callout({ icon: "◆", title: "Have a fallback", text: "If you are unsure late at night, take a licensed taxi or rideshare. It is a reasonable choice, not a defeat.", dark: false })}
      ${callout({ icon: "◆", title: "Check service changes", text: "Overnight and weekend service changes are normal. Check the MTA app or site before a late trip.", dark: false })}
      ${callout({ icon: "◆", title: "Trust your instinct", text: "If a carriage or station feels wrong, move on. You do not need a reason.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="nyc-safety.html">Full New York safety guide</a> <a class="btn btn--outline" href="omny-vs-metrocard.html" style="margin-left:.6rem">How to pay</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Subway safety questions", lead: "" })}
    ${faq([
      { q: "Is the New York subway safe for tourists?", a: "<p>Yes for normal tourist travel. Stay aware on platforms and trains, keep valuables secure and use Help Points or 911 if something feels wrong.</p>" },
      { q: "Is the subway safe at night?", a: "<p>It is generally used at night, but wait in busy areas and avoid empty carriages. Use a licensed taxi or rideshare if you feel unsure.</p>" },
      { q: "Are there police in the subway?", a: "<p>Yes, the NYPD patrols the transit system. For current crime statistics, use the NYPD CompStat pages rather than social media anecdotes.</p>" },
      { q: "What should I do if I see a crime?", a: "<p>Tell a station agent or police officer, use a Help Point, or call 911. Do not intervene yourself.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Practical tips, service changes and the details that make a trip easier.", source: "nyc-subway-safety" })}
  </div>
</section>

${pageNav({ prev: { href: "omny-vs-metrocard.html", label: "OMNY vs MetroCard" }, next: { href: "nyc-safety.html", label: "NYC safety guide" } })}
`,
};
