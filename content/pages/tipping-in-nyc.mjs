import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "tipping-in-nyc.html",
  navSection: "plan",
  bodyClass: "page-inner",
  title: "Tipping in NYC: How Much to Leave",
  description:
    "How much to tip in New York: restaurants, bars, taxis, hotels, tour guides and delivery, plus how to spot a service charge that is not a tip.",
  priority: "0.8",
  changefreq: "yearly",
  ogImage: "assets/img/soho-street-night.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Tipping in NYC: how much to leave",
      description: "A practical tipping guide for visitors to New York.",
      author: { "@type": "Organization", name: "NYCTrove" },
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
    },
  ],
  render: () => `
${pageHero({
  image: img("soho-street-night.webp"),
  alt: "A SoHo street at night",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "plan-your-trip.html", label: "Plan your trip" },
    { href: "tipping-in-nyc.html", label: "Tipping" },
  ],
  eyebrowText: "Money",
  title: "Tipping in New York",
  lead: "Tipping is not optional in restaurants and bars — it is how staff are paid. The rules are simple, but the service-charge line on the bill trips up a lot of visitors.",
  meta: metaItems("Restaurants", "Bars", "Taxis", "Hotels"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "The numbers", title: "What to leave", lead: "Standard ranges; tip on the pre-tax amount unless the bill says otherwise." })}
    ${table({
      caption: "Tipping in New York",
      head: ["Service", "Typical tip", "Notes"],
      rows: [
        ["Restaurant, table service", "18–20%", "20% for good service; check for a service charge first"],
        ["Bar", "$1–2 per drink, or 18–20%", "On a tab, 18–20% is normal"],
        ["Taxi", "15–20%", "Round up; add for help with bags"],
        ["Ride-hail", "Optional, 10–15%", "In-app tip is fine"],
        ["Hotel housekeeping", "$2–5 per night", "Leave cash daily, not only at checkout"],
        ["Bellhop", "$2–5 per bag", "At check-in and check-out"],
        ["Tour guide", "10–15%", "For a good tour; optional for free walking tours"],
        ["Food delivery", "15–20%", "Not the same as the delivery fee"],
        ["Coffee counter", "Optional", "$1 or nothing is fine"],
        ["Fast food", "No tip", "Counter service, no table service"],
      ],
    })}
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "The trap", title: "Service charge is not always a tip", lead: "" })}
    ${callout({ icon: "◆", title: "Read the bill", text: "Some New York restaurants add a 15–20% “administrative fee” or “service charge”. Ask whether it reaches the staff. If it does not, tip on top; if it does, you do not need to double-tip." })}
    <div class="grid grid--2" style="margin-top:1.4rem">
      ${callout({ icon: "◆", title: "Cash or card", text: "Both are fine. If you tip in cash, hand it to the server rather than leaving it on the table in a busy room.", dark: false })}
      ${callout({ icon: "◆", title: "Groups", text: "Parties of six or more often have a mandatory 18–20% service charge. Check the menu before ordering.", dark: false })}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Tipping questions", lead: "" })}
    ${faq([
      { q: "Is 15% enough in New York?", a: "<p>It is on the low side for table service. 18–20% is the normal range; 15% suggests unhappy service.</p>" },
      { q: "Do I tip if there is a service charge?", a: "<p>Ask whether the charge goes to staff. If it does, you do not need to tip again. If it is a house fee, tip on top.</p>" },
      { q: "Should I tip hotel housekeeping in cash?", a: "<p>Yes — cash daily is clearer than adding it to the final bill, because different people clean the room during a stay.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Money details, seasonal prices and the small things that add up.", source: "tipping-in-nyc" })}
  </div>
</section>

${pageNav({ prev: { href: "budget.html", label: "Budget" }, next: { href: "getting-around.html", label: "Getting around" } })}
`,
};
