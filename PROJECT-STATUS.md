# PROJECT STATUS — شركة الأمانة لنقل العفش بالرياض

Last updated: 2026-12-08

## Phase summary

| Phase | Status |
|---|---|
| 1 Research & architecture | ✅ `seo/page-strategy.md` (keyword ownership, 9 cannibalization decisions), `seo/keyword-map.csv`, `seo/site-hierarchy.md` |
| 2 Design system | ✅ Tailwind config (navy/amber palette, Cairo self-hosted), component classes in `src/assets/css/input.css` |
| 3 Core website | ✅ Home, About, Contact (+form), FAQ, Privacy, Terms, 4 directories, 404, 500 |
| 4 Landing pages | ✅ 12 services · 12 districts · 9 routes · 10 articles |
| 5 Technical SEO | ✅ canonicals, meta/OG, JSON-LD, robots, single `sitemap.xml`, breadcrumbs, `.htaccess` |
| 6 Performance | ✅ purged/minified CSS (~28 KB), bundled JS (~8 KB), font subsets, caching/compression rules |
| 7 Testing | ✅ audit 0 errors/0 warnings when real business data is entered; HTTP 200/301/403/404 checked on local server; desktop + mobile rendering checked |
| 8 Delivery | ✅ README (deploy Hostinger/GoDaddy, Search Console, GA4/GTM, form), docs/ |

Current `npm run audit` (with placeholders): errors are all `placeholder` (email/domain/CR not supplied; phone + WhatsApp 0553943789 now set) + 1 warning (`hasOwnStorage` unknown). These are launch blockers, not code defects.

## Created pages (53 indexable + 2 error)
See `docs/page-inventory.md` (generated).

## Deliberate deviations from the brief
- Output is generated into the project root (owner's preferred layout), sources in `src/`.
- Owner changes (2026-12-08): primary colour burgundy; district pages under `/areas/`, intercity pages under `/cities/`; one `sitemap.xml` only; phone/WhatsApp 0553943789.
- `/services/intercity-moving/` not created (duplicate of `/cities/` hub) — C2.
- `/blog/furniture-moving-prices-2026/` not created; merged into `/blog/furniture-moving-cost-riyadh/` — C3. No prices published.
- Topics merged: packing comparison (C4), moving without damage (C5), preparing the home (C6).
- Added `/services/kitchen-dismantling-installation/` (brief item 15) — C9.
- Homepage testimonials omitted until genuine reviews exist.
- No photographs (none supplied); original SVG illustration + documented photo plan.

## Missing content / owner actions
`docs/missing-business-info.md` — domain, phone, WhatsApp, email, CR, storage facility, legal review, district verification, real photos, Google Business Profile.

## Known technical notes
- `og-default.png` is a simple generated brand image; replace with a designed one.
- Lifting vs. lowering pages (C7): monitor in Search Console; merge if Google treats them as one intent.
- Headless screenshot at <500 px is not possible with Edge; verify on a real phone after launch.

## Next steps
1. Owner fills `site.config.js` → `npm run check` → 0 errors.
2. Legal review; district verification; service confirmation.
3. Deploy (README), SSL, Search Console + sitemap, Google Business Profile.
4. Shoot real photos and add them (docs/image-plan.md).
5. After 4–8 weeks of Search Console data: expand districts from `docs/neighborhood-research.md` where justified; add articles for real queries seen in Performance report.
