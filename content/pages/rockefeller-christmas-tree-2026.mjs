import { renderSeasonalPage } from "../seasonal-template.mjs";

const path = "rockefeller-christmas-tree-2026.html";

const faq = [
  {
    q: "When is the Rockefeller Center Christmas tree lighting in 2026?",
    a: "<p>The tree is lit on Wednesday 2 December 2026 during NBC's Christmas in Rockefeller Center broadcast. The official site gives the evening window as 7 to 10pm Eastern, and the tree is lit near the end of the show, so check NBC's listings for the exact airtime.</p>",
  },
  {
    q: "Do I need tickets for the tree lighting?",
    a: "<p>There are no public tickets for the ceremony. The plaza is tightly controlled, with street closures and security, and any viewing from the surrounding streets is first come, first served. Most visitors watch the broadcast and come to see the tree on another evening.</p>",
  },
  {
    q: "How tall is this year's tree and where did it come from?",
    a: "<p>It is a 76-foot Norway spruce from a farm in West Edmeston, New York. It arrived at Rockefeller Plaza on Saturday 7 November 2026 and stands unlit until the lighting.</p>",
  },
  {
    q: "How long can I see the tree?",
    a: "<p>It normally stays up into January. For 2026–27 it was reported to be on display through 9 January 2027, so confirm the final date on the official Rockefeller Center site if your visit is close to the end.</p>",
  },
  {
    q: "When is the best time to see it without the crowds?",
    a: "<p>Crowds build from Thanksgiving weekend until Christmas Eve and are heaviest on evenings and weekends. Early mornings on weekdays are calmer, and late evenings after the shops close are quieter than the early evening rush.</p>",
  },
  {
    q: "How do I get to the tree?",
    a: "<p>The tree stands in Rockefeller Plaza, in front of 30 Rockefeller Plaza between 49th and 50th Streets. The nearest subway stations are 47-50 Sts–Rockefeller Center (B/D/F/M) and 5 Av/53 St (E/M), both a short walk away.</p>",
  },
];

export default {
  path,
  navSection: "plan",
  bodyClass: "page-inner",
  title: "Rockefeller Christmas Tree 2026: Lighting Date & Guide",
  description:
    "The 2026 Rockefeller Center Christmas tree is lit on 2 December. Lighting time, whether you need tickets, how to see it without the crowds and how to get there.",
  priority: "0.9",
  changefreq: "weekly",
  published: "2026-11-22",
  updated: "2026-11-22",
  ogImage: "assets/img/midtown-aerial-night.webp",
  jsonLd: [
    {
      "@type": "Article",
      headline: "Rockefeller Christmas Tree 2026: Lighting Date & Guide",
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
    renderSeasonalPage({
      verifiedDate: "22 November 2026",
      verifiedScope: "Lighting date, broadcast details and tree facts",
      crumbs: [
        { href: "index.html", label: "Home" },
        { href: "whats-on.html", label: "What's On" },
        { href: path, label: "Rockefeller Christmas tree" },
      ],
      heroImage: "midtown-aerial-night.webp",
      heroAlt: "Midtown Manhattan seen from above at night",
      eyebrowText: "Seasonal guide · Christmas 2026",
      h1: "The Rockefeller Center Christmas tree in New York, 2026",
      lead: "A 76-foot Norway spruce is already standing in Rockefeller Plaza and will be lit on Wednesday 2 December. Here is what the lighting really involves, whether you can watch it in person, and how to see the tree without losing an evening to the crowds.",
      heroMeta: ["Lit 2 December 2026", "Free to see", "No public tickets for the ceremony", "76-foot Norway spruce"],
      facts: [
        { label: "Lighting", value: "Wednesday 2 December 2026, during NBC's evening broadcast" },
        { label: "The tree", value: "76-foot Norway spruce from West Edmeston, New York; arrived 7 November" },
        { label: "Where", value: "Rockefeller Plaza, between 49th and 50th Streets" },
        { label: "On display", value: "Into January; reported through 9 January 2027" },
        { label: "Cost", value: "Free to see the tree; the ceremony has no public tickets" },
      ],
      introEyebrow: "The short version",
      introTitle: "Go to see the tree, not the ceremony",
      introLead:
        "The lighting is a television show, and the plaza is closed off for it. The tree is the same on any evening afterwards, and you will see far more of it on a quieter night.",
      introParagraphs: [
        "The tree arrived in Rockefeller Plaza on Saturday 7 November 2026: a 76-foot Norway spruce from a farm in West Edmeston, New York. It stands unlit while it is decorated and is switched on during NBC's Christmas in Rockefeller Center broadcast on Wednesday 2 December. The official site gives the broadcast window as 7 to 10pm Eastern, with the tree lit near the end.",
        "There are no public tickets for the ceremony itself. Viewing from the surrounding streets is first come, first served and heavily controlled, so the practical choice for most visitors is to watch on television and visit once the tree is lit. The tree is crowned by a Swarovski star set with around three million crystals, designed by Daniel Libeskind, and wrapped in tens of thousands of LED lights.",
      ],
      introImage: "fifth-avenue-cab.webp",
      introImageAlt: "A yellow taxi on Fifth Avenue in winter",
      mapId: "top-of-the-rock",
      highlightsTitle: "Three ways to see it",
      highlightsLead:
        "The same tree can be a crushing evening or a pleasant ten minutes, depending on when you go.",
      highlights: [
        {
          kicker: "01",
          title: "Before the lighting",
          text: "The tree is already in place and wrapped but unlit. Visiting before 2 December is quiet, and you can see the plaza without the barriers, though without the lights it is just a very tall spruce.",
        },
        {
          kicker: "02",
          title: "Lighting night",
          text: "Wednesday 2 December is a controlled event with street closures and security. Expect long waits and a restricted view, and treat the television broadcast as the main way to see the ceremony itself.",
        },
        {
          kicker: "03",
          title: "After the lights come on",
          text: "From 3 December the tree is lit every evening into January. Early weekday mornings are the calmest. Evenings and weekends near Christmas are the busiest of the whole season.",
        },
      ],
      planTitle: "A calm visit to the tree",
      planLead:
        "Two choices decide the visit: the time of day, and whether you pair it with something else on Fifth Avenue.",
      planSteps: [
        "Decide whether you want the ceremony or the tree. If it is the ceremony, plan to watch the NBC broadcast on 2 December, because there are no public tickets.",
        "Choose a quiet slot for the tree: a weekday morning, or a late evening after the shops close. Avoid weekend evenings in the fortnight before Christmas.",
        "Take the subway to 47-50 Sts–Rockefeller Center (B/D/F/M) or 5 Av/53 St (E/M) and walk to Rockefeller Plaza, between 49th and 50th Streets.",
        "Walk down the Channel Gardens towards the tree, then stay for ten minutes of photographs rather than an hour in the crush at the barriers.",
        "Pair it with the Fifth Avenue windows or a visit to Top of the Rock, and finish with a warm drink indoors rather than queueing at street stalls.",
      ],
      tips: [
        {
          icon: "◷",
          title: "Check the closing date late in the season",
          text: "The tree normally stays up into January and was reported to be on display through 9 January 2027. If your trip is close to the end, confirm the date on the official Rockefeller Center site.",
        },
        {
          icon: "☂",
          title: "Dress for standing in the cold",
          text: "December evenings in Midtown are cold and windy between the buildings. Wear layers, gloves and shoes you can stand in for half an hour.",
        },
        {
          icon: "◆",
          title: "Keep the rink separate",
          text: "The Rink at Rockefeller Center sits below the tree and is a separate, paid experience. Check the official site for the 2026–27 season dates and prices before you plan around it.",
        },
      ],
      localTitle: "How New Yorkers handle it",
      localTips: [
        {
          title: "See it once, early",
          text: "Locals tend to visit on a weekday morning or very late in the evening, take a few photographs and leave. The crush is at the barriers in the early evening.",
        },
        {
          title: "Walk the Fifth Avenue block",
          text: "The tree is one stop on a longer walk. Combine it with the Fifth Avenue windows and you see more with less standing around.",
        },
        {
          title: "Do not fight for the front",
          text: "The tree is tall enough to be seen from a distance, including along the Channel Gardens. You do not need to reach the barriers to get a good look or a photograph.",
        },
      ],
      localImage: "manhattan-skyline-night.webp",
      localImageAlt: "Lower Manhattan lit up at night across the East River",
      relatedTitle: "Where to go next",
      relatedLead: "The wider Christmas guide, the view from above and the rest of the winter calendar.",
      related: [
        {
          href: "christmas-in-nyc.html",
          image: "fifth-avenue-cab.webp",
          alt: "A yellow taxi on Fifth Avenue in winter",
          kicker: "December",
          title: "Christmas in New York",
          text: "Tree, windows, skating and the quiet weeks either side of the holiday.",
          meta: "8 min read",
        },
        {
          href: "top-of-the-rock.html",
          image: "skyline-window-view.webp",
          alt: "The Manhattan skyline seen through the windows of an observation deck",
          kicker: "Nearby",
          title: "Top of the Rock",
          text: "The deck at Rockefeller Center, with the Empire State Building in the view.",
          meta: "From $42",
        },
        {
          href: "whats-on.html",
          image: "midtown-aerial-night.webp",
          alt: "Midtown Manhattan seen from above at night",
          kicker: "Calendar",
          title: "What's on in New York",
          text: "The seasonal guides and the dates that shape the year.",
          meta: "Hub",
        },
      ],
      faqTitle: "Rockefeller tree questions",
      faq,
      source: "rockefeller-tree",
      prev: { href: "thanksgiving-nyc.html", label: "Thanksgiving in NYC" },
      next: { href: "christmas-in-nyc.html", label: "Christmas in NYC" },
    }),
};
