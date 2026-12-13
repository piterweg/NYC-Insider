import { renderAttractionPage } from "../attraction-template.mjs";

const faq = [
  {
    q: "Is the Staten Island Ferry really free?",
    a: "<p>Yes. It is run by the New York City Department of Transportation, there are no tickets and no fares, and anyone offering to sell you a ticket is not working for the ferry.</p>",
  },
  {
    q: "Can you see the Statue of Liberty from the Staten Island Ferry?",
    a: "<p>Yes, from the water, though the boat does not stop at the island and does not get as close as the Statue City Cruises ferries. For a free view it is the best option in the city. If you want to land on Liberty Island, you need the paid ferry instead.</p>",
  },
  {
    q: "How long does the Staten Island Ferry take?",
    a: "<p>About 25 minutes each way over a route of roughly 5.2 miles. Allow about an hour for a round trip once you include walking onto the boat and the turnaround at St. George.</p>",
  },
  {
    q: "How often does it run, and does it run at night?",
    a: "<p>It runs 24 hours a day, every day. Boats leave every 15 to 20 minutes in weekday rush hours (roughly 6 to 9:30am and 3:30 to 8pm) and about every 30 minutes at other times, including weekends. Check the timetable on the official site for holidays and overnight service.</p>",
  },
  {
    q: "Do I have to get off at Staten Island?",
    a: "<p>Yes. Everyone leaves the boat at each terminal. At St. George you walk through the terminal and board the next ferry back to Manhattan, or explore Staten Island if you have time.</p>",
  },
  {
    q: "Is the Staten Island Ferry the same as NYC Ferry?",
    a: "<p>No. NYC Ferry is a separate, paid network with its own tickets, and its fare is $5.00 one way. The free boat is the Staten Island Ferry from Whitehall Terminal.</p>",
  },
];

export default {
  path: "staten-island-ferry-guide.html",
  navSection: "attractions",
  bodyClass: "page-inner",
  title: "Staten Island Ferry, New York: The Free Harbour Ride",
  description:
    "The Staten Island Ferry is free, runs 24 hours and passes the Statue of Liberty. Terminals, timetable, the best side to sit on and how to avoid ticket scams.",
  priority: "0.8",
  changefreq: "monthly",
  published: "2026-11-22",
  updated: "2026-11-22",
  ogImage: "assets/img/staten-island-ferry.webp",
  jsonLd: [
    {
      "@type": "Article",
      headline: "Staten Island Ferry Guide: The Free Harbour Ride",
    },
    {
      "@type": "TouristAttraction",
      name: "Staten Island Ferry",
      description:
        "Free passenger ferry run by the New York City Department of Transportation between Whitehall Terminal in Lower Manhattan and St. George Terminal on Staten Island.",
      url: "https://nyctrove.com/staten-island-ferry-guide.html",
      image: "https://nyctrove.com/assets/img/staten-island-ferry.webp",
      address: {
        "@type": "PostalAddress",
        streetAddress: "4 South Street",
        addressLocality: "New York",
        addressRegion: "NY",
        addressCountry: "US",
      },
      isAccessibleForFree: true,
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a.replace(/<[^>]+>/g, "") },
      })),
    },
  ],
  render: () =>
    renderAttractionPage({
      verifiedDate: "22 November 2026",
      verifiedScope: "Fares, frequency and terminal details",
      heroImage: "staten-island-ferry.webp",
      heroAlt: "The Staten Island Ferry at St. George Terminal with the Manhattan skyline across the harbour",
      crumbs: [
        { href: "index.html", label: "Home" },
        { href: "attractions.html", label: "Things to Do" },
        { href: "staten-island-ferry-guide.html", label: "Staten Island Ferry" },
      ],
      eyebrowText: "Attraction · Lower Manhattan",
      h1: "The Staten Island Ferry in New York, ridden well",
      lead: "The Staten Island Ferry is a free commuter boat that doubles as the best no-cost view of the harbour. It takes about 25 minutes each way, runs all day and all night and passes the Statue of Liberty. Here is how to ride it without the usual mistakes.",
      heroMeta: ["Free", "About 25 minutes each way", "24 hours a day", "Whitehall Terminal"],
      facts: [
        { label: "Fare", value: "Free; no tickets" },
        { label: "Route", value: "Whitehall Terminal (4 South Street) to St. George Terminal (1 Bay Street)" },
        { label: "Crossing", value: "About 25 minutes each way; about 5.2 miles" },
        { label: "Frequency", value: "Every 15–20 minutes at weekday rush hours; about every 30 minutes otherwise" },
        { label: "Operates", value: "24 hours a day, every day" },
        { label: "Nearest subway", value: "South Ferry (1); Whitehall St (R/W)" },
      ],
      mapId: "whitehall-ferry",
      introImage: "statue-of-liberty-skyline.webp",
      introImageAlt: "The Statue of Liberty with the Lower Manhattan skyline behind it",
      introEyebrow: "Free harbour ride",
      introTitle: "A commuter boat with a postcard view",
      introLead:
        "The ferry connects Lower Manhattan with St. George on Staten Island, carrying local commuters and visitors together. The ride passes the Statue of Liberty, Ellis Island and Governors Island, and gives a long look back at the Lower Manhattan skyline.",
      introParagraphs: [
        "Board at Whitehall Terminal, at the southern tip of Manhattan beside South Ferry. There are no ticket gates for the fare and no seat reservations: you walk on, pick a spot on the outer deck and ride. The boat does not stop at the Statue of Liberty, so you see it from a distance, but for a free view it is hard to beat.",
        "At St. George everyone gets off. You can walk through the terminal and board the next boat back to Manhattan, or leave the terminal to see St. George and the rest of Staten Island. Our <a href=\"staten-island.html\">Staten Island guide</a> covers what is worth the detour.",
      ],
      reasonsEyebrow: "Why go",
      reasonsTitle: "Three reasons to ride it",
      reasonsLead: "The price, the view and the hours.",
      reasons: [
        {
          title: "It is free and always running",
          text: "The ferry costs nothing and runs around the clock, so you can fit it into a morning, an evening or a jet-lagged night without checking opening hours.",
        },
        {
          title: "The best free view of the harbour",
          text: "You see the Statue of Liberty, Ellis Island and the Lower Manhattan skyline from the water, without paying for a harbour cruise.",
        },
        {
          title: "It shows you a different borough",
          text: "St. George is a short ride from Manhattan but feels like another city. The ferry is the easiest way to say you have been to all five boroughs.",
        },
      ],
      bookingTitle: "How to ride the Staten Island Ferry",
      bookingLead:
        "There is nothing to book. What matters is where you board, which side you sit on and when you go.",
      bookingSteps: [
        "Go to Whitehall Terminal at 4 South Street. The nearest subway stations are South Ferry (1) and Whitehall St (R/W).",
        "Walk on and head to the outer deck. There is no ticket and no security check for a fare, though bags may be checked.",
        "Sit on the right-hand side as you leave Manhattan for the best view of the Statue of Liberty, and on the left-hand side on the way back.",
        "Stay for the 25-minute crossing, then get off at St. George, which everyone must do.",
        "Walk through the terminal to the departure gates and board the next ferry back, or explore St. George first.",
      ],
      bookingNote:
        "The ferry is free and needs no reservation. Check the official timetable for holiday service and any changes.",
      official: {
        title: "Free, run by NYC DOT",
        text: "The Staten Island Ferry is operated by the New York City Department of Transportation. The official site has the timetable, service alerts and terminal details.",
        url: "https://www.siferry.com/",
        cta: "Check the timetable",
        note: "Official site. No ticket is needed; timetables vary by day and holiday.",
      },
      tipsTitle: "What most visitors get wrong",
      tips: [
        {
          title: "Do not pay for a ticket",
          text: "The ferry is free. If someone near the terminal tries to sell you a ticket or a cruise as the Staten Island Ferry, walk past and go to the gate.",
        },
        {
          title: "Expect to get off",
          text: "Everyone leaves the boat at each end. If you only want the ride, walk through the terminal and join the queue for the return boat straight away.",
        },
        {
          title: "Choose the time for the light",
          text: "Late afternoon into sunset gives the best light on the skyline, while mornings are calmer. Weekday rush hours are crowded with commuters but the boats run more often.",
        },
        {
          title: "Dress for the wind",
          text: "The outer deck is windy, especially in autumn and winter. Bring a layer even when it feels mild in the street.",
        },
        {
          title: "Do not confuse it with NYC Ferry",
          text: "NYC Ferry is a separate paid network, and its fare is $5.00 one way. The free boat leaves from Whitehall Terminal.",
        },
      ],
      tipsImage: "statue-of-liberty.webp",
      tipsImageAlt: "The Statue of Liberty",
      nearbyTitle: "Pair it with",
      nearbyLead: "The ferry sits at the foot of Manhattan, near the harbour's main sights.",
      nearby: [
        {
          href: "statue-of-liberty.html",
          image: "statue-of-liberty.webp",
          alt: "The Statue of Liberty",
          kicker: "Land on the island",
          title: "Statue of Liberty and Ellis Island",
          text: "The paid ferry that actually lands on Liberty Island, with the tickets that matter.",
          meta: "From $25.50",
        },
        {
          href: "staten-island.html",
          image: "staten-island-ferry.webp",
          alt: "The Staten Island Ferry at St. George Terminal",
          kicker: "Other end of the ride",
          title: "Staten Island",
          text: "What to see at St. George and across the borough.",
          meta: "Borough guide",
        },
        {
          href: "free-things-to-do-nyc.html",
          image: "brooklyn-bridge-sunset.webp",
          alt: "The Brooklyn Bridge at sunset",
          kicker: "Budget",
          title: "Free things to do in NYC",
          text: "More free views, parks and walks.",
          meta: "Free guide",
        },
      ],
      source: "staten-island-ferry-guide",
      faq,
      prev: { href: "attractions.html", label: "Things to do" },
      next: { href: "statue-of-liberty.html", label: "Statue of Liberty" },
    }),
};
