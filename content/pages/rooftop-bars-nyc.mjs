import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "rooftop-bars-nyc.html",
  navSection: "food",
  bodyClass: "page-inner",
  title: "Rooftop Bars in NYC: How to Choose and Book",
  description:
    "A practical guide to New York rooftop bars: which neighbourhoods to look in, when rooftops open, reservation and dress-code rules, and how to avoid a wasted evening.",
  priority: "0.8",
  changefreq: "monthly",
  ogImage: "assets/img/midtown-aerial-night.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Rooftop bars in NYC: how to choose and book",
      description: "A practical guide to New York rooftop bars, seasons and booking rules.",
      author: { "@type": "Organization", name: "NYCTrove" },
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
    },
  ],
  render: () => `
${pageHero({
  image: img("midtown-aerial-night.webp"),
  alt: "Aerial view of Midtown Manhattan at night",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "food.html", label: "Food and drink" },
    { href: "rooftop-bars-nyc.html", label: "Rooftop bars" },
  ],
  eyebrowText: "Bars",
  title: "Rooftop bars in New York",
  lead: "The view is the product. That means weather, season and timing matter more than the cocktail list — and reservations are not optional on a weekend.",
  meta: metaItems("Year-round and seasonal", "Reservations", "Dress code", "Checked December 2026"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "First", title: "How rooftop bars actually work", lead: "" })}
    ${table({
      caption: "Rooftop bars at a glance",
      head: ["Question", "What to expect"],
      rows: [
        ["Season", "Many rooftops are seasonal (spring–autumn); some are year-round with heaters and enclosures"],
        ["Reservations", "Usually required or strongly recommended at weekends; some hold tables for walk-ins"],
        ["Minimum spend", "Common at prime sunset slots; ask before booking"],
        ["Dress code", "Smart casual is typical; no beachwear or sports kits"],
        ["Weather", "Rain or high wind can close an outdoor deck with little notice"],
        ["Prices", "Expect hotel-bar pricing: $18–25 cocktails are normal"],
      ],
    })}
    <p class="small muted" style="margin-top:1rem">Venues change names, seasons and policies. Confirm the current status on the bar's own site before you go.</p>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "By area", title: "Where to look", lead: "" })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Midtown</h4><p>Classic skyline views and hotel bars. Best for a first trip; busiest at sunset.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Williamsburg and Brooklyn Heights</h4><p>Manhattan skyline across the river; often better value and a younger crowd.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Lower East Side and SoHo</h4><p>Smaller rooftops, more bar than view. Good for a late drink rather than a sunset.</p></div></li>
      <li><span class="feature-list__num">04</span><div><h4>Meatpacking District</h4><p>Big-name hotel rooftops; expect queues and a scene.</p></div></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Shortlist", title: "Named rooftops to check", lead: "A starting shortlist, not a ranking. Confirm the current season, hours and dress code on each venue's own site before booking." })}
    ${table({
      caption: "Rooftop bars worth checking",
      head: ["Venue", "Area", "Style", "Official site"],
      rows: [
        ["230 Fifth", "Flatiron", "Large indoor/outdoor rooftop, winter igloos", "<a href='https://230-fifth.com/' rel='nofollow noopener' target='_blank'>230-fifth.com</a>"],
        ["The Skylark", "Midtown", "Indoor lounge with skyline views", "<a href='https://www.theskylarknyc.com/' rel='nofollow noopener' target='_blank'>theskylarknyc.com</a>"],
        ["Westlight", "Williamsburg", "Rooftop at The William Vale, Manhattan skyline", "<a href='https://www.thewilliamvale.com/dining/westlight/' rel='nofollow noopener' target='_blank'>thewilliamvale.com</a>"],
        ["Harriet's Rooftop", "Brooklyn Heights", "Rooftop at 1 Hotel Brooklyn Bridge", "<a href='https://www.1hotels.com/brooklyn-bridge/taste/harriets-rooftop' rel='nofollow noopener' target='_blank'>1hotels.com</a>"],
        ["Mr Purple", "Lower East Side", "Rooftop lounge with a pool and skyline views", "<a href='https://www.mrpurplenyc.com/' rel='nofollow noopener' target='_blank'>mrpurplenyc.com</a>"],
        ["Ophelia", "Midtown East", "Rooftop lounge at the Beekman Tower", "<a href='https://opheliany.getbento.com/' rel='nofollow noopener' target='_blank'>opheliany.com</a>"],
        ["Le Bain", "Meatpacking District", "Rooftop bar and club at The Standard", "<a href='https://www.standardhotels.com/new-york/features/le-bain' rel='nofollow noopener' target='_blank'>standardhotels.com</a>"],
      ],
    })}
    <p class="small muted" style="margin-top:1rem">Status checked against official sites in December 2026. Venues change names, seasons and policies; this is a shortlist, not a guarantee.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Practical", title: "How not to waste the evening", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "Go for the light, not the name", text: "Sunset slots are the most expensive and most crowded. A 4pm or 9pm table often gives the same view with less pressure.", dark: false })}
      ${callout({ icon: "◆", title: "Have a plan B", text: "If the weather turns, a hotel bar or a neighbourhood cocktail room is a better fallback than queueing in the rain.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="food.html">More food and drink guides</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Rooftop bar questions", lead: "" })}
    ${faq([
      { q: "Do I need a reservation for a rooftop bar in NYC?", a: "<p>At weekends and at sunset, yes. Many bars release tables in advance and hold a few for walk-ins; call ahead if the view matters.</p>" },
      { q: "Are rooftop bars open in winter?", a: "<p>Some are year-round with heaters and enclosures; many seasonal rooftops close. Check the venue before planning an evening around it.</p>" },
      { q: "What should I wear?", a: "<p>Smart casual. Avoid beachwear, gym clothes and flip-flops; some venues enforce a dress code.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Bars worth booking and the places that are better without a queue.", source: "rooftop-bars-nyc" })}
  </div>
</section>

${pageNav({ prev: { href: "food.html", label: "Food and drink" }, next: { href: "west-village.html", label: "West Village" } })}
`,
};
