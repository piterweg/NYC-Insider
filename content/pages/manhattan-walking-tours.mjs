import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "manhattan-walking-tours.html",
  navSection: "things-to-do",
  bodyClass: "page-inner",
  title: "Walking Tours of Manhattan: Guided vs Self-Guided",
  description:
    "How to choose a Manhattan walking tour: free tip-based tours, paid guides and self-guided routes through the Village, Lower Manhattan, Central Park and Harlem.",
  priority: "0.8",
  changefreq: "monthly",
  ogImage: "assets/img/west-village.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "New York walking tours of Manhattan: guided vs self-guided",
      description: "A practical guide to walking tours in Manhattan and how to choose one.",
      author: { "@type": "Organization", name: "NYCTrove" },
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
    },
  ],
  render: () => `
${pageHero({
  image: img("west-village.webp"),
  alt: "A street in the West Village",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "attractions.html", label: "Things to do" },
    { href: "manhattan-walking-tours.html", label: "Walking tours" },
  ],
  eyebrowText: "Walks",
  title: "New York walking tours of Manhattan",
  lead: "A good walking tour is the cheapest way to understand a neighbourhood. A bad one is a slow queue with facts. Here is how to choose, and where to walk without a guide.",
  meta: metaItems("Free and paid", "2–3 hours", "Tip-based tours", "Check the route"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "The options", title: "Guided, tip-based or self-guided", lead: "" })}
    ${table({
      caption: "Manhattan walking tour types",
      head: ["Type", "Typical cost", "Best for", "Watch out for"],
      rows: [
        ["Tip-based walking tour", "Free to join; tip $10–20", "First-timers wanting an overview", "Large groups and a sales pitch at the end"],
        ["Paid small-group tour", "$30–60 per person", "Specific history, food or architecture", "Book direct; check the guide, not just the route"],
        ["Private guide", "$150+ per group", "Families and custom interests", "Confirm duration and entry fees"],
        ["Self-guided", "Free", "Slow travellers and repeat visitors", "You need a route and a map offline"],
      ],
    })}
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "Routes", title: "Four walks that work without a guide", lead: "" })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>West Village</h4><p>Brownstones, Bleecker Street, the Stonewall area and a late lunch. Two hours at an easy pace. <a href="west-village.html">West Village guide</a></p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Lower Manhattan</h4><p>Battery Park, the 9/11 Memorial, Wall Street and the waterfront. Start early; it gets busy by 11am. <a href="9-11-memorial.html">9/11 Memorial</a></p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Central Park south</h4><p>Grand Army Plaza, the Pond, Bethesda Terrace and the Bow Bridge. A loop, not a through-walk. <a href="central-park.html">Central Park guide</a></p></div></li>
      <li><span class="feature-list__num">04</span><div><h4>Harlem</h4><p>125th Street, the Apollo area and brownstone side streets. Go with a guide if you want the history. <a href="harlem.html">Harlem guide</a></p></div></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Practical", title: "How to pick a good tour", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "Check the group size", text: "Under 15 people is a tour; 40 people is a moving lecture. Ask before booking.", dark: false })}
      ${callout({ icon: "◆", title: "Check what is included", text: "Entry fees, food tastings and subway fares are often extra. Read the fine print.", dark: false })}
      ${callout({ icon: "◆", title: "Tip the guide", text: "On tip-based tours, $10–20 per person is normal for a good two-hour walk.", dark: false })}
      ${callout({ icon: "◆", title: "Wear the right shoes", text: "Two hours on pavement is more than it sounds. Comfort beats style.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="unique-nyc-experiences.html">More experiences</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Walking tour questions", lead: "" })}
    ${faq([
      { q: "Are free walking tours really free?", a: "<p>You join for free and tip the guide at the end. Budget $10–20 per person for a good tour.</p>" },
      { q: "How long is a Manhattan walking tour?", a: "<p>Most run two to three hours and cover one neighbourhood, not the whole island.</p>" },
      { q: "Do I need to book?", a: "<p>Tip-based tours usually accept walk-ups; paid and private tours should be booked ahead.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Walks, neighbourhoods and the places worth slowing down for.", source: "manhattan-walking-tours" })}
  </div>
</section>

${pageNav({ prev: { href: "attractions.html", label: "Attractions" }, next: { href: "unique-nyc-experiences.html", label: "Unique experiences" } })}
`,
};
