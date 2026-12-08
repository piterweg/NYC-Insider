import { renderComparisonPage } from "../comparison-template.mjs";

const faqItems = [
  {
    q: "Is the New York Pass worth it?",
    a: "<p>Only if you will pay for roughly three or more attractions every day of the pass, on consecutive days. At list prices a three-day pass is $269, which is about $90 a day at the gate before you break even. For most first trips a fixed bundle such as CityPASS is cheaper.</p>",
  },
  {
    q: "How much does the New York Pass cost?",
    a: "<p>List prices for adults start at about $169 for one day and rise to about $429 for ten days: roughly $219 for two days, $269 for three, $319 for four, $359 for five and $399 for seven. Prices are dynamic and often discounted, so check the current rate.</p>",
  },
  {
    q: "Is the New York Pass the same as the Go City All-Inclusive pass?",
    a: "<p>Go City sells the New York Pass as its all-inclusive, day-based pass, so the two names describe the same style of product: one price per day-count, with entry to as many included attractions as you can fit in. Always buy from the operator's own site and check what your ticket says.</p>",
  },
  {
    q: "Do the days on a New York Pass have to be consecutive?",
    a: "<p>Yes. You choose a number of consecutive days, and each included attraction can be visited once. You can usually buy the pass in advance and activate it within a year, but once it starts the clock runs, so a rest day in the middle is paid for and wasted.</p>",
  },
  {
    q: "What is a cheaper alternative to the New York Pass?",
    a: "<p>For a first trip, CityPASS is $149 for adults (plus a $2 fee) for five attractions over nine days. Go City's Explorer pass starts at $89 for two choices and lets you pick the attractions at your own pace over 30 days. Our <a href=\"passes.html\">pass comparison</a> runs the numbers side by side.</p>",
  },
  {
    q: "Should I check the attraction list before buying?",
    a: "<p>Yes. Included attractions are subject to change, and some need a reservation even with the pass. Write down the five or six places you really want and confirm each one is on the current list before you pay.</p>",
  },
];

export default {
  path: "is-the-new-york-pass-worth-it.html",
  navSection: "passes",
  bodyClass: "page-inner",
  title: "Is the New York Pass Worth It? The Break-Even Maths",
  description:
    "Is the New York Pass worth it? List prices from $169 a day, how many paid attractions you need to break even, and when CityPASS or Go City Explorer is cheaper.",
  priority: "0.8",
  changefreq: "monthly",
  published: "2026-11-22",
  updated: "2026-11-22",
  ogImage: "assets/img/manhattan-skyline-dusk.webp",
  jsonLd: [
    {
      "@type": "Article",
      headline: "Is the New York Pass Worth It? The Break-Even Maths",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a.replace(/<[^>]+>/g, "") },
      })),
    },
  ],
  render: () =>
    renderComparisonPage({
      verifiedDate: "22 November 2026",
      verifiedScope: "Pass prices, validity rules and attraction prices",
      heroImage: "manhattan-skyline-dusk.webp",
      heroAlt: "The Manhattan skyline at dusk",
      crumbs: [
        { href: "index.html", label: "Home" },
        { href: "passes.html", label: "Passes" },
        { href: "is-the-new-york-pass-worth-it.html", label: "Is the New York Pass worth it?" },
      ],
      eyebrowText: "Pass decision guide",
      h1: "Is the New York Pass worth it?",
      lead: "The New York Pass charges by the day and lets you into as many included attractions as you can fit in. That sounds generous, but it only pays off at a pace most visitors will not keep up. Here is the break-even maths.",
      heroMeta: ["From about $169 a day", "Consecutive days only", "Each attraction once", "Prices checked November 2026"],
      verdictTitle: "The short answer",
      verdict:
        "For most first trips, no. At about $90 a day on a three-day pass you need roughly three paid attractions every single day, and the days must run back to back. The New York Pass is worth considering only if you are a fast, museum-and-deck-heavy sightseer with a packed two- or three-day plan. If you want five big sights over a week, CityPASS ($149 plus a $2 fee) or a Go City Explorer pass is usually the cheaper route.",
      facts: [
        { label: "How it works", value: "Pay per day-count (1–10 days); enter as many included attractions as you like" },
        { label: "List prices", value: "About $169 (1 day), $269 (3 days), $359 (5 days), $429 (10 days)" },
        { label: "Rules", value: "Consecutive days; each attraction once; buy anytime and activate within a year" },
        { label: "Break-even", value: "Roughly 5 to 13 paid entries at a $35 average, depending on the pass length" },
        { label: "Cheaper alternatives", value: "CityPASS $149 + $2 for five; Go City Explorer from $89 for two choices" },
      ],
      introEyebrow: "What is being compared",
      introTitle: "A day pass against paying at the gate",
      introLead:
        "The pass turns sightseeing into an all-you-can-visit ticket. The question is whether you can actually eat enough to beat the price of ordering à la carte.",
      introParagraphs: [
        "Go City sells the New York Pass as its all-inclusive, day-based product, in 1, 2, 3, 4, 5, 6, 7 and 10 day lengths with 100-plus attractions. You pick the number of days, tap in at each included attraction, and can visit each one once. Some attractions need a reservation, which the Go City app helps with.",
        "The catch is the clock. Because the days are consecutive, a slow morning, a rain-soaked afternoon or a rest day still uses up what you paid for. Entry to a deck or a museum takes one to three hours once you add queueing and travel, so three or four entries in a day is already a tiring pace.",
      ],
      introImage: "manhattan-skyline-night.webp",
      introImageAlt: "Lower Manhattan and the Brooklyn Bridge lit up at night across the water",
      tableTitle: "How many paid entries you need to break even",
      tableLead:
        "List adult prices checked in November 2026, divided by an assumed average gate price. Our attraction price list runs from about $25 for the Statue of Liberty ferry to about $50 for the pricier decks, so $35 and $45 bracket a realistic mix.",
      tableCaption: "Break-even entries for the New York Pass at $35 and $45 average gate prices",
      tableHead: ["Pass length", "List price (adult)", "Entries at $35 average", "Entries at $45 average", "Per day to break even"],
      tableRows: [
        ["<strong>1 day</strong>", "About $169", "5", "4", "About $169"],
        ["<strong>2 days</strong>", "About $219", "7", "5", "About $110"],
        ["<strong>3 days</strong>", "About $269", "8", "6", "About $90"],
        ["<strong>4 days</strong>", "About $319", "10", "8", "About $80"],
        ["<strong>5 days</strong>", "About $359", "11", "8", "About $72"],
        ["<strong>7 days</strong>", "About $399", "12", "9", "About $57"],
        ["<strong>10 days</strong>", "About $429", "13", "10", "About $43"],
      ],
      chooseTitle: "Who the New York Pass suits",
      chooseLead: "It works for a narrow kind of trip. Check yours against these.",
      choices: [
        {
          kicker: "Consider it",
          title: "A packed two- or three-day sightseer",
          text: "If your plan is three paid sights a day, such as a deck, a museum and a cruise, for two or three consecutive days, the maths can work. Write the plan down and add up the gate prices before buying.",
        },
        {
          kicker: "Consider it",
          title: "A longer stay with heavy museum days",
          text: "The longer passes lower the daily break-even to $43 to $72, but only if you actually use every day. Honest planners rarely do over seven or ten days.",
        },
        {
          kicker: "Choose CityPASS",
          title: "A first trip with a short list of big sights",
          text: "CityPASS is $149 for adults plus a $2 fee for five attractions, about $30 each, and it runs for nine days rather than consecutive days. Our <a href=\"is-citypass-worth-it.html\">CityPASS guide</a> shows when it wins.",
        },
        {
          kicker: "Choose Explorer",
          title: "A relaxed trip with a mixed list",
          text: "Go City's Explorer pass starts at $89 for two choices, tiers up to ten, and gives you 30 days after your first visit. That removes the consecutive-day pressure.",
        },
      ],
      moneyTitle: "What it costs and how to buy",
      moneyText:
        "List adult prices are about $169 for one day, $219 for two, $269 for three, $319 for four, $359 for five, $399 for seven and $429 for ten, with child rates for ages 3 to 12. These are dynamic prices, and weekend and holiday dates can run higher than weekdays.",
      bookingText:
        "Buy from the operator's own site, then check the app for reservations. CityPASS also sells a three-choice C3 pass (from $109 for adults) and an all-inclusive C-All (from $259), listed on citypass.com in November 2026, so compare those before you commit to a day-based pass.",
      official: {
        url: "https://newyorkpass.com/",
        label: "The New York Pass — official site",
      },
      tips: [
        {
          icon: "◷",
          title: "Count the days you will really sightsee",
          text: "If your plan has a rest day, a Broadway night or a slow Sunday, a consecutive-day pass is paying for time you will not use.",
        },
        {
          icon: "◆",
          title: "Confirm the big sights are on the list",
          text: "Included attractions are subject to change. Check that each of your must-sees is on the current list, and whether it needs a reservation, before you pay.",
        },
        {
          icon: "★",
          title: "Price your own itinerary",
          text: "Add up the gate prices for each day of your plan. If the total is not clearly above the pass price for that day, you do not need the pass.",
        },
      ],
      relatedTitle: "Keep planning",
      relatedLead: "The wider pass comparison and the deck guides that drive most of the maths.",
      related: [
        {
          href: "passes.html",
          image: "manhattan-skyline-dusk.webp",
          alt: "The Manhattan skyline at dusk",
          kicker: "Comparison",
          title: "NYC passes compared",
          text: "CityPASS, Go City and the New York Pass with a trip calculator.",
          meta: "Pass guide",
        },
        {
          href: "is-citypass-worth-it.html",
          image: "esb-exterior.webp",
          alt: "The Empire State Building rising above the streets of Midtown Manhattan",
          kicker: "Decision",
          title: "Is CityPASS worth it?",
          text: "The break-even maths for five attractions over nine days.",
          meta: "From $149",
        },
        {
          href: "best-observation-deck-nyc.html",
          image: "manhattan-skyline-night.webp",
          alt: "The Manhattan skyline glowing at night",
          kicker: "Comparison",
          title: "Best observation deck in NYC",
          text: "Which deck to pay for, if you only pay for one.",
          meta: "5 decks compared",
        },
      ],
      source: "is-the-new-york-pass-worth-it",
      faqTitle: "New York Pass questions",
      faq: faqItems,
      prev: { href: "is-citypass-worth-it.html", label: "Is CityPASS worth it?" },
      next: { href: "passes.html", label: "Pass comparison" },
    }),
};
