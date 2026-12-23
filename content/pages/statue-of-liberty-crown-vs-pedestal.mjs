import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "statue-of-liberty-crown-vs-pedestal.html",
  navSection: "attractions",
  bodyClass: "page-inner",
  title: "Statue of Liberty Crown vs Pedestal in New York",
  description:
    "Statue of Liberty crown or pedestal? What each ticket includes, how far ahead to book, the stairs and security rules, and which option suits children.",
  priority: "0.85",
  changefreq: "monthly",
  ogImage: "assets/img/statue-of-liberty-skyline.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Statue of Liberty crown vs pedestal tickets",
      description: "A practical comparison of Statue of Liberty ticket types and access.",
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
          name: "Should I book the crown or the pedestal for the Statue of Liberty?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Book the crown only if you are fit enough for a narrow spiral staircase and can reserve weeks ahead. The pedestal gives you the museum and a good view with less climbing; grounds-only is enough for a short visit.",
          },
        },
        {
          "@type": "Question",
          name: "Is the Statue of Liberty crown worth it?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For the unique view from inside the crown and the sense of climbing the statue, yes — but the windows are small and the climb is tight. If you want the best photos, the pedestal or the ferry view may suit you better.",
          },
        },
      ],
    },
  ],
  render: () => `
${pageHero({
  image: img("statue-of-liberty-skyline.webp"),
  alt: "The Statue of Liberty with the Manhattan skyline behind it",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "statue-of-liberty.html", label: "Statue of Liberty" },
    { href: "statue-of-liberty-crown-vs-pedestal.html", label: "Crown vs pedestal" },
  ],
  eyebrowText: "Tickets",
  title: "Statue of Liberty: crown or pedestal in New York?",
  lead: "Every ferry ticket includes the grounds. The pedestal adds a museum and a view; the crown adds a steep climb and the most limited tickets in New York. Here is how to choose.",
  meta: metaItems("3 ticket levels", "Crown limited", "Book ahead", "Checked December 2026"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "The levels", title: "What each ticket actually includes", lead: "All visitors take the official ferry from Battery Park or Liberty State Park; the level of access is chosen separately." })}
    ${table({
      caption: "Statue of Liberty ticket levels",
      head: ["Ticket", "What you get", "Effort", "Best for"],
      rows: [
        ["Grounds only", "Ferry, Liberty Island, Ellis Island", "Easy", "Short trips and families with young children"],
        ["Pedestal", "Grounds + pedestal museum and viewing level", "Moderate; elevator and stairs", "History and a good view without the crown climb"],
        ["Crown", "Grounds + pedestal + crown access", "Steep spiral staircase, no elevator", "Fit visitors who book early"],
      ],
    })}
    <p class="small muted" style="margin-top:1rem">Availability and prices vary by date. Book through the official ferry operator and check current security rules.</p>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "Choosing", title: "Crown or pedestal?", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "Choose the crown if…", text: "You are comfortable in tight spiral stairs, can book weeks ahead and want the view from inside the statue. Check the height and age rules for children before booking.", dark: false })}
      ${callout({ icon: "◆", title: "Choose the pedestal if…", text: "You want the museum, a strong view and a manageable climb. It is the best compromise for most first-time visitors.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="statue-of-liberty.html">Full Statue of Liberty guide</a> <a class="btn btn--outline" href="staten-island-ferry-guide.html" style="margin-left:.6rem">Free ferry views</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Practical", title: "Before you book", lead: "" })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Book the crown early</h4><p>Crown tickets are limited and sell out days or weeks ahead, especially in summer. The pedestal is easier but still worth reserving.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Expect security</h4><p>Airport-style screening applies before boarding. Leave large bags at the hotel; there are lockers at the ferry terminals for a fee.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>The crown is a climb</h4><p>It is a narrow spiral staircase with low headroom in places. It is not accessible for wheelchairs or strollers; the pedestal is the accessible option.</p></div></li>
      <li><span class="feature-list__num">04</span><div><h4>Check the child rules</h4><p>There are minimum age and height requirements for the crown. Confirm before buying a ticket for a young child.</p></div></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Crown and pedestal questions", lead: "" })}
    ${faq([
      { q: "Should I book the crown or the pedestal?", a: "<p>Crown only if you can manage a tight spiral staircase and book early; pedestal for the museum and an easier climb; grounds-only for a short visit.</p>" },
      { q: "Is the crown worth it?", a: "<p>It is a unique experience, but the windows are small. If you want wide skyline photos, the pedestal or the ferry is better value.</p>" },
      { q: "Can I buy crown tickets on the day?", a: "<p>Rarely. Crown tickets are limited and usually sell out in advance; the pedestal and grounds are more flexible.</p>" },
      { q: "Is the pedestal accessible?", a: "<p>The pedestal has an elevator and is the accessible option. The crown is not wheelchair or stroller accessible.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Ticket timing, closures and the details worth booking ahead.", source: "statue-crown-vs-pedestal" })}
  </div>
</section>

${pageNav({ prev: { href: "statue-of-liberty.html", label: "Statue of Liberty" }, next: { href: "staten-island-ferry-guide.html", label: "Staten Island Ferry" } })}
`,
};
