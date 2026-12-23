import { pageHero, sectionHead, table, callout, faq, newsletter, pageNav, img, metaItems, btn } from "../components.mjs";

export default {
  path: "top-of-the-rock-vs-summit-one-vanderbilt.html",
  navSection: "attractions",
  bodyClass: "page-inner",
  title: "Top of the Rock vs SUMMIT One Vanderbilt in New York",
  description:
    "Top of the Rock or SUMMIT One Vanderbilt? Compare the classic Empire State view, the mirrored art installation, prices from $42–44 and which deck suits your trip.",
  priority: "0.9",
  changefreq: "monthly",
  ogImage: "assets/img/manhattan-skyline-night.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Top of the Rock vs SUMMIT One Vanderbilt: which deck?",
      description: "A comparison of Top of the Rock and SUMMIT One Vanderbilt in New York.",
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
          name: "Should I choose Top of the Rock or SUMMIT One Vanderbilt?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Choose Top of the Rock for the classic skyline view including the Empire State Building. Choose SUMMIT for the mirrored art installation and glass ledges. Both cost roughly $42–44 for the basic adult ticket.",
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
    { href: "attractions.html", label: "Attractions" },
    { href: "top-of-the-rock-vs-summit-one-vanderbilt.html", label: "Top of the Rock vs SUMMIT" },
  ],
  eyebrowText: "Observation decks",
  title: "Top of the Rock or SUMMIT One Vanderbilt in New York?",
  lead: "One is the classic postcard: the Empire State Building in front of you from Rockefeller Center. The other is a mirrored art installation with glass ledges. They cost about the same.",
  meta: metaItems("From $42 vs $44", "Midtown", "Timed tickets", "Checked December 2026"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Side by side", title: "Two different kinds of view", lead: "Adult starting prices checked December 2026; dynamic pricing can make both higher at sunset." })}
    ${table({
      caption: "Top of the Rock vs SUMMIT One Vanderbilt",
      head: ["", "Top of the Rock", "SUMMIT One Vanderbilt"],
      rows: [
        ["Adult from", "$42", "$44–62"],
        ["Location", "Rockefeller Center, Midtown", "Grand Central area, Midtown"],
        ["The view", "Empire State Building and the classic skyline", "Wide views with mirrors and glass ledges"],
        ["The experience", "Outdoor decks, straightforward", "Immersive art installation, mirrored rooms"],
        ["In CityPASS?", "Yes", "No"],
        ["Best for", "The classic New York photo", "Something more unusual and photo-led"],
      ],
    })}
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "Verdict", title: "Pick by what you want from the photo", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "Choose Top of the Rock if…", text: "You want the classic view with the Empire State Building in frame, an outdoor deck and a straightforward visit. It is also included in CityPASS.", dark: false })}
      ${callout({ icon: "◆", title: "Choose SUMMIT if…", text: "You want mirrors, glass ledges and an art-installation experience. Skip it if you prefer a traditional observation deck or want the Empire State in your photo.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="best-observation-deck-nyc.html">Compare all five decks</a> <a class="btn btn--outline" href="passes.html" style="margin-left:.6rem">Pass comparison</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "Top of the Rock vs SUMMIT questions", lead: "" })}
    ${faq([
      { q: "Should I choose Top of the Rock or SUMMIT One Vanderbilt?", a: "<p>Top of the Rock for the classic skyline including the Empire State Building; SUMMIT for the mirrored art installation. Both cost about $42–44 for the basic ticket.</p>" },
      { q: "Is SUMMIT included in CityPASS?", a: "<p>No. CityPASS includes Top of the Rock, not SUMMIT. Check the current pass inclusions before buying.</p>" },
      { q: "Which is better at sunset?", a: "<p>Both are popular at sunset and charge more for peak slots. Top of the Rock is the classic sunset view; SUMMIT is busier and more of a scene.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Deck price changes, quiet hours and the views worth booking.", source: "top-vs-summit" })}
  </div>
</section>

${pageNav({ prev: { href: "best-observation-deck-nyc.html", label: "Best observation deck" }, next: { href: "summit-one-vanderbilt.html", label: "SUMMIT guide" } })}
`,
};
