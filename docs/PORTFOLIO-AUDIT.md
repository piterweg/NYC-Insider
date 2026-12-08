# NYCTrove portfolio audit — on-site checks

Date: 8 December 2026. Scope: all built HTML pages in the repository (119), sitemap, internal links, titles, descriptions, H1s and canonicals. This is an **on-site** audit; Search Console indexing data is not included.

## Summary

| Check | Result |
|---|---|
| Built HTML pages | 119 |
| URLs in sitemap | 115 |
| Missing titles | 0 |
| Missing meta descriptions | 0 |
| Pages without exactly one H1 | 0 |
| Duplicate titles | 0 |
| Duplicate meta descriptions | 0 |
| Canonical mismatches | 0 |
| Noindex URLs inside sitemap | 0 |
| Pages with no inbound internal link | 1 (404.html, expected) |
| Thin pages (<300 words) | 1 (`search.html`, utility page, not indexed) |

## What was fixed in this pass

- **Orphan page:** `romantic-nyc-getaway.html` had no inbound internal link. Added a link from `plan-your-trip.html`.

## Observations

1. **Sitemap vs built pages.** 119 built pages, 115 sitemap URLs. The difference is expected: `404.html`, `search.html` and utility pages are excluded from the sitemap.
2. **Titles and descriptions** are unique and within target lengths across the site.
3. **No duplicate canonicals.** Every page points at its own URL; the home page canonical is the root.
4. **No accidental noindex** on sitemap URLs.
5. **New pages are linked** from relevant existing pages (passes, month pages, attractions, planning pages).

## Recommended next checks (need Search Console)

These cannot be verified from the repository:

1. **Index coverage:** how many of the 115 sitemap URLs are indexed vs "Discovered – currently not indexed".
2. **Cannibalisation:** monthly pages (`nyc-in-*`) vs seasonal pages (`summer-in-nyc`, `fall-in-nyc`, etc.) for overlapping queries; use GSC query data to decide whether to consolidate or differentiate.
3. **Impressions vs clicks** for the new long-tail guides (experiences, first-timer mistakes, safety, tipping, solo).
4. **Core Web Vitals** in Search Console for the new pages.
5. **Sitemap submission:** confirm the latest sitemap (115 URLs) has been submitted and refreshed after this release.

## Content priorities after this audit

- Keep the monthly pages as the seasonal hub; avoid publishing near-duplicate "New York in [month]" articles.
- Expand only where there is a distinct search intent (e.g. Lunar New Year, winter events), not by repeating the monthly guide.
- Keep the 2027 seasonal pages updated as dates are confirmed by organisers.
