/**
 * Global site configuration.
 * Change the base URL once the site has a production domain.
 */
export const site = {
  name: "NYCTrove",
  tagline: "The Ultimate New York City Guide",
  description:
    "NYCTrove is an independent New York City travel guide: curated itineraries, neighbourhood guides for all five boroughs, honest advice on passes and tickets, and practical tips from people who actually live here.",
  baseUrl: "https://nyctrove.com",
  email: "hello@nyctrove.com",
  year: 2026,
  published: "2026-11-02",
  logo: "assets/img/logo-512.png",

  // Primary navigation. `id` is used to highlight the current section.
  nav: [
    {
      id: "itineraries",
      label: "Itineraries",
      href: "itineraries.html",
      sub: [
        { label: "1 day in NYC", href: "1-day-in-nyc.html" },
        { label: "2 days in NYC", href: "2-days-in-nyc.html" },
        { label: "3 days in NYC", href: "3-days-in-nyc.html" },
        { label: "5 days in NYC", href: "5-days-in-nyc.html" },
        { label: "7 days in NYC", href: "7-days-in-nyc.html" },
        { label: "Day trips", href: "day-trips.html" },
      ],
    },
    {
      id: "boroughs",
      label: "Boroughs",
      href: "boroughs.html",
      sub: [
        { label: "Manhattan", href: "manhattan.html" },
        { label: "Brooklyn", href: "brooklyn.html" },
        { label: "Queens", href: "queens.html" },
        { label: "The Bronx", href: "bronx.html" },
        { label: "Staten Island", href: "staten-island.html" },
      ],
    },
    {
      id: "attractions",
      label: "Things to Do",
      href: "attractions.html",
      sub: [
        { label: "Attractions", href: "attractions.html" },
        { label: "Unique experiences", href: "unique-nyc-experiences.html" },
        { label: "Food & drink", href: "food.html" },
        { label: "Free things to do", href: "free-things-to-do-nyc.html" },
        { label: "Broadway", href: "broadway-guide.html" },
        { label: "Observation decks", href: "best-observation-deck-nyc.html" },
      ],
    },
    {
      id: "passes",
      label: "Passes",
      href: "passes.html",
      sub: [
        { label: "Compare passes", href: "passes.html" },
        { label: "Is CityPASS worth it?", href: "is-citypass-worth-it.html" },
        { label: "Is the New York Pass worth it?", href: "is-the-new-york-pass-worth-it.html" },
        { label: "Budget guide", href: "budget.html" },
      ],
    },
    {
      id: "plan",
      label: "Plan Your Trip",
      href: "plan-your-trip.html",
      sub: [
        { label: "When to visit", href: "when-to-visit.html" },
        { label: "Weather", href: "weather.html" },
        { label: "Getting around", href: "getting-around.html" },
        { label: "Where to stay", href: "where-to-stay.html" },
        { label: "Interactive map", href: "map.html" },
      ],
    },
    { id: "journal", label: "Journal", href: "journal.html" },
  ],

  // Footer columns
  footer: [
    {
      title: "Plan",
      links: [
        { label: "Itineraries", href: "itineraries.html" },
        { label: "When to Visit", href: "when-to-visit.html" },
        { label: "Weather", href: "weather.html" },
        { label: "Getting Around", href: "getting-around.html" },
        { label: "Where to Stay", href: "where-to-stay.html" },
        { label: "Interactive Map", href: "map.html" },
      ],
    },
    {
      title: "Explore",
      links: [
        { label: "Manhattan", href: "manhattan.html" },
        { label: "Brooklyn", href: "brooklyn.html" },
        { label: "Queens", href: "queens.html" },
        { label: "The Bronx", href: "bronx.html" },
        { label: "Staten Island", href: "staten-island.html" },
        { label: "Neighbourhoods", href: "neighbourhoods.html" },
      ],
    },
    {
      title: "Things to Do",
      links: [
        { label: "Attractions", href: "attractions.html" },
        { label: "Food & Drink", href: "food.html" },
        { label: "Free Things", href: "free-things-to-do-nyc.html" },
        { label: "Broadway", href: "broadway-guide.html" },
        { label: "Passes & Tickets", href: "passes.html" },
        { label: "Day Trips", href: "day-trips.html" },
      ],
    },
    {
      title: "Seasonal",
      links: [
        { label: "Spring", href: "spring-in-nyc.html" },
        { label: "Summer", href: "summer-in-nyc.html" },
        { label: "Fall", href: "fall-in-nyc.html" },
        { label: "Winter", href: "nyc-in-winter.html" },
        { label: "Christmas", href: "christmas-in-nyc.html" },
        { label: "What's On", href: "whats-on.html" },
      ],
    },
    {
      title: "NYCTrove",
      links: [
        { label: "About", href: "about.html" },
        { label: "Editorial Standards", href: "editorial.html" },
        { label: "Contact", href: "contact.html" },
        { label: "Journal", href: "journal.html" },
        { label: "Privacy", href: "privacy.html" },
        { label: "Terms", href: "terms.html" },
      ],
    },
  ],

  social: [],
};
