import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "free-things-nyc-at-night.html",
  navSection: "things-to-do",
  bodyClass: "page-inner",
  title: "Free Things to Do in NYC at Night",
  description:
    "Free things to do in New York at night: the Staten Island Ferry, Brooklyn Bridge Park, Times Square, Rockefeller Center and Washington Square Park, with safety tips.",
  priority: "0.8",
  changefreq: "monthly",
  ogImage: "assets/img/night-new-york.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Free things to do in NYC at night",
      description: "A practical list of free evening activities in New York.",
      author: { "@type": "Organization", name: "NYCTrove" },
      datePublished: "2026-12-23",
      dateModified: "2026-12-23",
    },
  ],
  render: () => `
${pageHero({
  image: img("night-new-york.webp"),
  alt: "New York at night",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "free-things-to-do-nyc.html", label: "Free things" },
    { href: "free-things-nyc-at-night.html", label: "Free at night" },
  ],
  eyebrowText: "Free New York",
  title: "Free things to do in New York at night",
  lead: "The city is at its most cinematic after dark, and some of the best evening views cost nothing. These are the reliable free options, with a note on when to go.",
  meta: metaItems("Free", "Evening", "Skyline views", "Checked December 2026"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "The list", title: "Eight free evening ideas", lead: "" })}
    ${table({
      caption: "Free things to do in NYC at night",
      head: ["Idea", "Why go at night", "Tip"],
      rows: [
        ["Staten Island Ferry", "Free harbour crossing with the Statue of Liberty lit up", "Runs 24 hours; bring a jacket"],
        ["Brooklyn Bridge Park", "The Manhattan skyline at its best", "Sunset or after dark; stay in the park"],
        ["Brooklyn Bridge walk", "Walk from Manhattan to DUMBO for dinner", "Early evening is calmer than sunset"],
        ["Times Square", "The lights and the scale", "Ten minutes is enough; keep your phone close"],
        ["Rockefeller Center", "The plaza, the tree in season and the buildings", "Quietest late evening"],
        ["Washington Square Park", "The arch, the fountain and people-watching", "Busy and well lit"],
        ["DUMBO", "Cobblestones and the bridge from below", "Pair with the waterfront"],
        ["Bryant Park", "Chairs, lawn and the skyline", "Check the park's closing time"],
      ],
    })}
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "Practical", title: "Free, but still plan", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "The ferry is the best deal", text: "The Staten Island Ferry is free, runs 24 hours and passes the Statue of Liberty. Ride it round trip after dark.", dark: false })}
      ${callout({ icon: "◆", title: "Keep to busy streets", text: "Stick to lit, populated avenues and parks that stay busy. If a place feels empty, move on.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="free-things-to-do-nyc.html">All free things to do</a> <a class="btn btn--outline" href="staten-island-ferry-guide.html" style="margin-left:.6rem">Ferry guide</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Free night questions", lead: "" })}
    ${faq([
      { q: "What can I do for free in New York at night?", a: "<p>Ride the Staten Island Ferry, walk the Brooklyn Bridge at early evening, see the skyline from Brooklyn Bridge Park, or visit Times Square and Rockefeller Center.</p>" },
      { q: "Is it safe to walk at night in New York?", a: "<p>On busy, well-lit streets, generally yes. Stick to populated areas and use a licensed taxi or rideshare if you feel unsure.</p>" },
      { q: "Is the Staten Island Ferry free at night?", a: "<p>Yes. The ferry is free 24 hours a day and takes about 25 minutes each way.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Free things worth doing and the small details that save a trip.", source: "free-nyc-at-night" })}
  </div>
</section>

${pageNav({ prev: { href: "free-things-to-do-nyc.html", label: "Free things to do" }, next: { href: "staten-island-ferry-guide.html", label: "Staten Island Ferry" } })}
`,
};
