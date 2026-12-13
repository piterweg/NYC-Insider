import { pageHero, sectionHead, callout, faq, newsletter, pageNav, img, metaItems } from "../components.mjs";

export default {
  path: "nyc-first-timer-mistakes.html",
  navSection: "plan",
  bodyClass: "page-inner",
  title: "10 New York First-Timer Mistakes to Avoid",
  description:
    "The ten mistakes that ruin a first New York trip: buying a pass too early, staying in Times Square, over-scheduling and ignoring subway distances.",
  priority: "0.85",
  changefreq: "monthly",
  ogImage: "assets/img/times-square-day.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "10 New York first-timer mistakes to avoid",
      description: "Practical mistakes first-time visitors make in New York, and what to do instead.",
      author: { "@type": "Organization", name: "NYCTrove" },
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
    },
  ],
  render: () => `
${pageHero({
  image: img("times-square-day.webp"),
  alt: "Times Square in New York during the day",
  crumbs: [
    { href: "/", label: "Home" },
    { href: "plan-your-trip.html", label: "Plan your trip" },
    { href: "nyc-first-timer-mistakes.html", label: "First-timer mistakes" },
  ],
  eyebrowText: "First trip",
  title: "Ten New York first-timer mistakes",
  lead: "Most bad first trips are not caused by bad luck. They are caused by five days of plans that looked fine on a map and feel impossible on the ground.",
  meta: metaItems("10 mistakes", "Practical fixes", "No affiliate pitch"),
})}

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "The list", title: "What to avoid, and what to do instead", lead: "" })}
    <ul class="feature-list">
      <li><span class="feature-list__num">01</span><div><h4>Buying a pass before choosing sights</h4><p>A pass is only a saving if you would have paid for the included attractions anyway. Pick the sights first, then compare. See <a href='passes.html'>passes compared</a>.</p></div></li>
      <li><span class="feature-list__num">02</span><div><h4>Staying in Times Square</h4><p>It is convenient on paper and exhausting at night. The West Village, Lower Manhattan and Brooklyn offer better mornings.</p></div></li>
      <li><span class="feature-list__num">03</span><div><h4>Planning five sights a day</h4><p>New York distances are deceptive. Two big sights and a neighbourhood is a full day; three is ambitious.</p></div></li>
      <li><span class="feature-list__num">04</span><div><h4>Booking observation decks for a fixed day</h4><p>Cloud and fog can erase the view. Keep the deck flexible and swap days if the forecast turns.</p></div></li>
      <li><span class="feature-list__num">05</span><div><h4>Forgetting that museums are closed some days</h4><p>Check opening days before you build a day around a museum. The Met, for example, closes on Wednesdays.</p></div></li>
      <li><span class="feature-list__num">06</span><div><h4>Taking taxis in Midtown traffic</h4><p>The subway is faster for most cross-town trips. Use contactless payment and walk the last block.</p></div></li>
      <li><span class="feature-list__num">07</span><div><h4>Eating in the tourist zone</h4><p>The best food is rarely on the block with the biggest signs. Walk ten minutes and the prices and quality improve.</p></div></li>
      <li><span class="feature-list__num">08</span><div><h4>Underestimating the weather</h4><p>Summer humidity and winter wind change what is comfortable. Pack for the season, not the postcard.</p></div></li>
      <li><span class="feature-list__num">09</span><div><h4>Leaving no room for nothing</h4><p>The best New York afternoons are unplanned: a park bench, a bookstore, a late lunch. Leave gaps.</p></div></li>
      <li><span class="feature-list__num">10</span><div><h4>Trying to see “everything”</h4><p>You will not. Choose one borough beyond Manhattan and go deeper instead of wider.</p></div></li>
    </ul>
  </div>
</section>

<section class="section bg-paper-2">
  <div class="container">
    ${sectionHead({ eyebrowText: "Do this instead", title: "A first trip that works", lead: "" })}
    <div class="grid grid--2">
      ${callout({ icon: "◆", title: "One anchor per day", text: "Book one thing that matters and let the rest of the day happen around it.", dark: false })}
      ${callout({ icon: "◆", title: "One neighbourhood per day", text: "Walk, eat and sit in one area rather than crossing the city four times.", dark: false })}
    </div>
    <p style="margin-top:1.2rem"><a class="btn" href="3-days-in-nyc.html">Use the 3-day plan</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrowText: "Questions", title: "First-timer questions", lead: "" })}
    ${faq([
      { q: "How many days do you need for a first New York trip?", a: "<p>Three full days is the minimum for a first visit; five is comfortable. More than that suits a slower trip or a second visit.</p>" },
      { q: "Should I stay in Manhattan?", a: "<p>Manhattan is convenient, but Brooklyn and Queens can be cheaper and calmer. Check the subway line before booking.</p>" },
      { q: "Do I need to book attractions in advance?", a: "<p>Book observation decks and popular museums for busy dates; keep the rest flexible.</p>" },
    ])}
  </div>
</section>

<section class="section">
  <div class="container">
    ${newsletter({ title: "One useful New York email a week", text: "Practical fixes, seasonal warnings and the occasional good idea.", source: "nyc-first-timer-mistakes" })}
  </div>
</section>

${pageNav({ prev: { href: "plan-your-trip.html", label: "Plan your trip" }, next: { href: "3-days-in-nyc.html", label: "3-day itinerary" } })}
`,
};
