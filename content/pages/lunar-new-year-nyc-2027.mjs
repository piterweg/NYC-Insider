import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "lunar-new-year-nyc-2027.html",
  navSection: "whats-on",
  bodyClass: "page-inner",
  title: "Lunar New Year in NYC 2027: Date and Guide",
  description:
    "Lunar New Year falls on 6 February 2027. Where to see lion dances in Manhattan Chinatown, Flushing and Sunset Park, plus crowds, food and transit tips.",
  priority: "0.8",
  changefreq: "weekly",
  ogImage: "assets/img/flushing-main-street.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Lunar New Year in NYC 2027: date and guide",
      description: "Where to celebrate Lunar New Year in New York in 2027.",
      author: { "@type": "Organization", name: "NYCTrove" },
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "When is Lunar New Year in 2027?",
          acceptedAnswer: { "@type": "Answer", text: "Lunar New Year falls on Saturday 6 February 2027." },
        },
        {
          "@type": "Question",
          name: "Where is Lunar New Year celebrated in New York?",
          acceptedAnswer: { "@type": "Answer", text: "The main celebrations are in Manhattan Chinatown, Flushing in Queens and Sunset Park in Brooklyn, with parades and lion dances usually on the following weekend." },
        },
      ],
    },
  ],
  render: () => `
${pageHero({
  image: img("flushing-main-street.webp"),
  alt: "Main Street in Flushing, Queens",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "whats-on.html", label: "What's on" },
    { href: "lunar-new-year-nyc-2027.html", label: "Lunar New Year 2027" },
  ],
  eyebrowText: "February 2027",
  title: "Lunar New Year in New York, 2027",
  lead: "The new year falls on Saturday 6 February 2027. The biggest crowds and the best food are in Manhattan Chinatown, Flushing and Sunset Park — plan for crowds and go hungry.",
  meta: metaItems("6 February 2027", "Chinatown · Flushing · Sunset Park", "Parades TBC", "Free to watch"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "The date", title: "What happens and when", lead: "" })}
    ${table({
      caption: "Lunar New Year 2027 in NYC",
      head: ["Detail", "What to know"],
      rows: [
        ["New Year's Day", "Saturday 6 February 2027"],
        ["Main areas", "Manhattan Chinatown, Flushing (Queens), Sunset Park (Brooklyn)"],
        ["Parades and lion dances", "Usually the weekend after New Year's Day; check local schedules"],
        ["Best for food", "Flushing, then Sunset Park; Manhattan is the busiest"],
        ["Cost", "Free to watch; food and transport extra"],
      ],
    })}
    <p class="small muted" style="margin-top:1rem">Parade dates and street closures change each year. Confirm with local organisers before travelling for a specific event.</p>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "Where to go", title: "Three neighbourhoods, three experiences", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "Manhattan Chinatown", text: "The classic: Canal Street, Mott Street, lion dances and the densest crowds. Go early and expect closed streets.", dark: false })}
      ${callout({ icon: "◆", title: "Flushing", text: "The best food crawl in the city and a huge celebration. Take the 7 train to Main Street.", dark: false })}
      ${callout({ icon: "◆", title: "Sunset Park", text: "A calmer Brooklyn option with strong food and a local feel.", dark: false })}
      ${callout({ icon: "◆", title: "Beyond the parade", text: "Temples, bakeries and restaurants are the real event. Book nothing and follow the queues.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="flushing.html">Flushing guide</a> <a class="btn btn--outline" href="neighbourhoods.html" style="margin-left:.6rem">All neighbourhoods</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Practical", title: "How to do it well", lead: "" })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Go on the day, not just the parade</h4><p>New Year's Day itself is for food and family; the parade weekend is for lion dances. Both are busy in different ways.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Use the subway</h4><p>Street closures make taxis slow. Canal Street, Grand Street and Flushing–Main Street are the useful stations.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Carry cash</h4><p>Many small bakeries and restaurants are cash-friendly, especially during the busiest days.</p></div></li>
      <li><span class="feature-list__num">04</span><div><h4>Expect queues</h4><p>Popular restaurants have long waits. Eat early or late and treat the queue as part of the day.</p></div></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Lunar New Year questions", lead: "" })}
    ${faq([
      { q: "When is Lunar New Year in 2027?", a: "<p>Saturday 6 February 2027. Celebrations in New York usually continue through the following weekend.</p>" },
      { q: "Is the parade free?", a: "<p>Yes, watching is free. Food, transport and any paid events are extra.</p>" },
      { q: "Which neighbourhood is best?", a: "<p>Flushing for food, Manhattan Chinatown for the classic parade atmosphere, Sunset Park for a calmer Brooklyn version.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Seasonal events and the dates worth planning around.", source: "lunar-new-year-2027" })}
  </div>
</section>

${pageNav({ prev: { href: "nyc-in-february.html", label: "NYC in February" }, next: { href: "valentines-day-nyc.html", label: "Valentine's Day" } })}
`,
};
