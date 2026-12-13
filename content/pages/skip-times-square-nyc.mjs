import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "skip-times-square-nyc.html",
  navSection: "things-to-do",
  bodyClass: "page-inner",
  title: "Skip Times Square: Better Alternatives for a NYC Trip",
  description:
    "Times Square is worth ten minutes, not an evening. Better New York alternatives: Bryant Park, Rockefeller Center, the High Line, DUMBO and the West Village.",
  priority: "0.85",
  changefreq: "monthly",
  ogImage: "assets/img/times-square-night.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Skip Times Square: better alternatives for a New York trip",
      description: "What to do instead of Times Square, and when Times Square is actually worth it.",
      author: { "@type": "Organization", name: "NYCTrove" },
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
    },
  ],
  render: () => `
${pageHero({
  image: img("times-square-night.webp"),
  alt: "Times Square at night",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "attractions.html", label: "Things to do" },
    { href: "skip-times-square-nyc.html", label: "Skip Times Square" },
  ],
  eyebrowText: "Alternatives",
  title: "Skip Times Square: a better New York evening",
  lead: "Times Square is a crossing, not a destination. See it once, take the photo, then spend the evening somewhere with a table, a view or a story.",
  meta: metaItems("8 alternatives", "Free options", "When it is worth it"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "The alternatives", title: "Where to go instead", lead: "" })}
    ${table({
      caption: "Times Square alternatives",
      head: ["Place", "Why it is better", "Best time"],
      rows: [
        ["Bryant Park", "Lawns, chairs, a library and a calmer Midtown", "Lunchtime and summer evenings"],
        ["Rockefeller Center", "Architecture, the rink in winter and Top of the Rock", "Morning or sunset"],
        ["Grand Central Terminal", "The concourse, the ceiling and a classic New York interior", "Off-peak"],
        ["The High Line", "Elevated walk with architecture and the Hudson", "Early morning"],
        ["DUMBO", "Cobblestones, skyline views and Brooklyn Bridge Park", "Golden hour"],
        ["West Village", "Brownstones, small restaurants and jazz basements", "Evening"],
        ["Central Park", "The city disappears within ten minutes", "Morning"],
        ["Brooklyn Bridge", "The walk is the attraction, not the photo stop", "Sunrise or sunset"],
      ],
    })}
    <p class="small muted" style="margin-top:1rem">All of these are free to visit unless you add a paid attraction such as Top of the Rock.</p>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "Be fair to it", title: "When Times Square is worth it", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "First-timers", text: "See it once at night, from the pedestrian plaza, and then leave. Ten minutes is enough; you do not need to eat there.", dark: false })}
      ${callout({ icon: "◆", title: "Before a show", text: "If your theatre is nearby, Times Square is convenient for a pre-show walk. Book dinner a few blocks away.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="broadway-guide.html">Plan a Broadway night</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Practical", title: "How to spend the evening instead", lead: "" })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Pick one neighbourhood</h4><p>West Village for dinner and jazz, DUMBO for the bridge at sunset, or the Upper West Side for a museum and a walk.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Book one table</h4><p>One good dinner beats three mediocre tourist-menu meals. Reserve a week ahead for weekends.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Walk the last mile</h4><p>The best New York evenings are on foot. Leave the subway one stop early and walk.</p></div></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Times Square questions", lead: "" })}
    ${faq([
      { q: "Is Times Square worth visiting?", a: "<p>Once, briefly, at night. It is not worth planning a meal or an evening around.</p>" },
      { q: "Is it safe at night?", a: "<p>It is busy and well lit, but pickpocketing happens in crowds. Keep your phone and wallet close.</p>" },
      { q: "What should I do instead on a first night?", a: "<p>Walk the Brooklyn Bridge at sunset, eat in DUMBO or the West Village, and leave Times Square for a ten-minute photo stop.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Neighbourhood ideas and the places worth walking to.", source: "skip-times-square" })}
  </div>
</section>

${pageNav({ prev: { href: "attractions.html", label: "Attractions" }, next: { href: "free-things-to-do-nyc.html", label: "Free things to do" } })}
`,
};
