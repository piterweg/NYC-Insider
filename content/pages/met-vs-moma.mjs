import { renderComparisonPage } from "../comparison-template.mjs";

const faqItems = [
  {
    q: "Is the Met or MoMA better for a first visit to New York?",
    a: "<p>For most first-timers the Met is the safer single choice because it is broad enough to suit almost any taste. MoMA is the better choice if modern and contemporary art is the reason you are going, and it is the shorter visit.</p>",
  },
  {
    q: "How much do the Met and MoMA cost?",
    a: "<p>Adult admission is $30 at both. Over-65s pay $22 and students $17 at both. Children under 12 are free at the Met, and visitors aged 16 and under are free at MoMA. Prices can change, so confirm on each museum's site before you go.</p>",
  },
  {
    q: "Which museum is closed on Wednesdays?",
    a: "<p>The Met is closed every Wednesday, as well as on Thanksgiving, 25 December, 1 January and the first Monday in May. MoMA is open every day except Thanksgiving and Christmas, so it is the one to plan for a Wednesday.</p>",
  },
  {
    q: "Is MoMA free on Friday evenings?",
    a: "<p>Only for New York State residents. UNIQLO Friday Nights give residents free admission from 5:30 to 8:30pm, with tickets reserved in advance and proof of residency. Everyone else pays the normal $30, and Friday evening is one of the busiest times of the week.</p>",
  },
  {
    q: "Can I do the Met and MoMA on the same day?",
    a: "<p>You can, but it is a heavy day. Together they need five to seven hours of gallery time, and they are on opposite sides of Central Park's southern end. Most people enjoy both more on separate days, or pair one museum with a walk in the park.</p>",
  },
  {
    q: "Does CityPASS include the Met or MoMA?",
    a: "<p>Neither museum is among the ten attractions on the standard CityPASS list. If museums are your priority, compare the pass against paying at the door on our <a href=\"passes.html\">pass comparison</a>.</p>",
  },
];

export default {
  path: "met-vs-moma.html",
  navSection: "attractions",
  bodyClass: "page-inner",
  title: "The Met vs MoMA: Which Museum Should You Visit?",
  description:
    "The Met or MoMA in New York? Compare prices, hours, time needed, Wednesday and Friday rules and which museum suits your trip, with a clear verdict for each visitor.",
  priority: "0.8",
  changefreq: "monthly",
  published: "2026-11-22",
  updated: "2026-11-22",
  ogImage: "assets/img/met-museum.webp",
  jsonLd: [
    {
      "@type": "Article",
      headline: "The Met vs MoMA: Which Museum Should You Visit?",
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
      verifiedScope: "Admission prices, opening hours and free-entry rules",
      heroImage: "met-museum.webp",
      heroAlt: "The limestone facade of the Metropolitan Museum of Art on Fifth Avenue",
      crumbs: [
        { href: "index.html", label: "Home" },
        { href: "attractions.html", label: "Things to Do" },
        { href: "met-vs-moma.html", label: "The Met vs MoMA" },
      ],
      eyebrowText: "Museum comparison",
      h1: "The Met or MoMA in New York?",
      lead: "New York's two best-known art museums cost the same and sit a short ride apart, but they are very different visits. Here is how they compare on collection, time, hours and the rules that catch visitors out.",
      heroMeta: ["$30 adult at both", "Met closed Wednesdays", "MoMA open late Fridays", "Prices checked November 2026"],
      verdictTitle: "The short answer",
      verdict:
        "Choose the Met if you want one museum to fill half a day, with everything from ancient Egypt to European painting under one roof. Choose MoMA if you want the modern icons, such as Van Gogh's The Starry Night, Warhol's soup cans and Picasso's Demoiselles d'Avignon, in a more compact visit of about three hours. Admission is $30 for adults at both, so the real decision is time and interest, and one practical rule: the Met is closed on Wednesdays, while MoMA is open every day except Thanksgiving and Christmas.",
      facts: [
        { label: "The Met", value: "$30 adult, $22 over 65, $17 students; under 12 free" },
        { label: "MoMA", value: "$30 adult, $22 over 65, $17 students; 16 and under free" },
        { label: "Closed", value: "Met: every Wednesday, Thanksgiving, 25 Dec, 1 Jan and the first Monday in May. MoMA: Thanksgiving and 25 Dec only" },
        { label: "Late nights", value: "Met until 9pm Friday and Saturday; MoMA until 8:30pm on Fridays" },
        { label: "Time needed", value: "Met 3–4 hours; MoMA 2.5–3.5 hours" },
      ],
      introEyebrow: "What is being compared",
      introTitle: "One encyclopaedic museum, one focused one",
      introLead:
        "The Met on Fifth Avenue is the city's largest art museum and covers thousands of years of art. MoMA on West 53rd Street concentrates on modern and contemporary work and is far easier to finish in a single visit.",
      introParagraphs: [
        "At the Met the problem is choosing. The collection runs from ancient Egyptian art, including the Temple of Dendur, to European painting and beyond, so the best visits pick two or three departments and leave the rest. A single general-admission ticket also covers the Met Cloisters, the medieval branch in Fort Tryon Park, so check how long your ticket is valid before you plan an uptown trip.",
        "MoMA is easier to hold in your head. Its best-known paintings are concentrated on one main floor, and a first visit can be done in two and a half to three and a half hours. The trade-off is crowding: the most famous rooms fill quickly, particularly at weekends and on Friday evenings. MoMA PS1 in Queens is a separate museum and is free for everyone.",
      ],
      introImage: "moma-museum.webp",
      introImageAlt: "The facade of the Museum of Modern Art on West 53rd Street",
      tableTitle: "Cost, hours and timing, side by side",
      tableLead:
        "Prices are standard adult rates checked in November 2026. Both museums can change prices and hours, so confirm on the official sites.",
      tableCaption: "Comparison of the Metropolitan Museum of Art and the Museum of Modern Art",
      tableHead: ["", "The Metropolitan Museum of Art", "MoMA"],
      tableRows: [
        ["<strong>Adult admission</strong>", "$30", "$30"],
        ["<strong>Concessions</strong>", "$22 over 65; $17 students; under 12 free", "$22 over 65; $17 students; 16 and under free"],
        ["<strong>Free or pay-what-you-wish</strong>", "Pay what you wish for New York State residents, and for NY, NJ and CT students", "Free Friday evenings (5:30–8:30pm) for New York State residents only; reserve ahead"],
        ["<strong>Opening hours</strong>", "Sun–Tue and Thu 10am–5pm; Fri–Sat 10am–9pm", "Mon–Thu and Sat–Sun 10:30am–5:30pm; Fri 10:30am–8:30pm"],
        ["<strong>Closed</strong>", "Every Wednesday; Thanksgiving; 25 Dec; 1 Jan; first Monday in May", "Thanksgiving and 25 Dec"],
        ["<strong>Time needed</strong>", "3–4 hours for a selective visit", "2.5–3.5 hours"],
        ["<strong>Nearest subway</strong>", "86 St (4/5/6), then walk west to Fifth Avenue", "5 Av/53 St (E/M); 47–50 Sts–Rockefeller Center (B/D/F/M)"],
        ["<strong>Choose it if</strong>", "You want breadth and a full half day", "You want the modern highlights in a shorter visit"],
      ],
      chooseTitle: "Which one fits your trip",
      chooseLead: "Decide by the time you have and the art you would regret missing.",
      choices: [
        {
          kicker: "Choose the Met",
          title: "You have half a day and broad tastes",
          text: "It rewards a plan: pick two or three departments, take a long lunch break and stop before you are tired. On Fridays and Saturdays it stays open until 9pm, which makes an early-evening visit easier. Remember that it is closed on Wednesdays.",
        },
        {
          kicker: "Choose MoMA",
          title: "You want the modern highlights",
          text: "If Van Gogh, Picasso and Warhol are on your list, MoMA is the more efficient visit. Go on a weekday soon after the 10:30am opening, and avoid Friday evenings unless you are a New York State resident using the free tickets.",
        },
        {
          kicker: "Choose both",
          title: "You love museums and have two days",
          text: "Do them on separate days: the Met on a Thursday to Tuesday, MoMA on any day including a Wednesday. At $30 each, the pair costs about $60 at the door before any concessions.",
        },
        {
          kicker: "Neither",
          title: "You have a short trip and want something free",
          text: "Central Park is next door to the Met and costs nothing. Our <a href=\"free-things-to-do-nyc.html\">free things to do</a> guide has the museums with free or pay-what-you-wish hours.",
        },
      ],
      moneyTitle: "What it costs and how to book",
      moneyText:
        "Both museums charge $30 for adults. Concessions are $22 for over-65s and $17 for students at each, with children free at the age limits above. New York State residents have the best deal: pay-what-you-wish at the Met and free Friday evenings at MoMA.",
      bookingText:
        "Book MoMA tickets online in advance, especially for Friday evenings and weekends. At the Met, tickets are available online and at the door, and pay-what-you-wish admission for eligible visitors needs proof of residency or student status. Neither museum is part of the standard CityPASS, so compare the pass on our <a href=\"passes.html\">pass guide</a> only if you also want its other attractions.",
      official: {
        url: "https://www.moma.org/visit/",
        label: "MoMA — official visit page",
      },
      tips: [
        {
          icon: "◷",
          title: "Wednesday decides it",
          text: "If your only free day is a Wednesday, the choice is made for you: the Met is closed and MoMA is open.",
        },
        {
          icon: "◆",
          title: "Free Friday is for residents",
          text: "MoMA's free Friday evenings are limited to New York State residents, with advance tickets and proof of residency. Visitors from elsewhere should budget for the standard $30.",
        },
        {
          icon: "★",
          title: "Do not plan around the Met's roof",
          text: "The Cantor Roof Garden Bar is closed during construction of the new Tang Wing, so do not build a visit around a rooftop drink there.",
        },
      ],
      relatedTitle: "Keep planning",
      relatedLead: "The full guides to each museum, plus the pass and free-entry options.",
      related: [
        {
          href: "met-museum.html",
          image: "met-museum.webp",
          alt: "The limestone facade of the Metropolitan Museum of Art on Fifth Avenue",
          kicker: "Museum",
          title: "The Met",
          text: "Hours, tickets, the Cloisters and how to pick your galleries.",
          meta: "$30 adult",
        },
        {
          href: "moma.html",
          image: "moma-museum.webp",
          alt: "The facade of the Museum of Modern Art on West 53rd Street",
          kicker: "Museum",
          title: "MoMA",
          text: "The modern collection, Friday evenings and the quietest times to go.",
          meta: "$30 adult",
        },
        {
          href: "free-things-to-do-nyc.html",
          image: "central-park-bow-bridge.webp",
          alt: "Bow Bridge in Central Park",
          kicker: "Free",
          title: "Free things to do in NYC",
          text: "Free and pay-what-you-wish museums, parks and views.",
          meta: "Budget guide",
        },
      ],
      source: "met-vs-moma",
      faqTitle: "Met vs MoMA questions",
      faq: faqItems,
      prev: { href: "attractions.html", label: "Things to do" },
      next: { href: "moma.html", label: "MoMA" },
    }),
};
