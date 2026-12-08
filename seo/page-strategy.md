# SEO Page Strategy — شركة الأمانة لنقل العفش بالرياض

This document is the Phase-1 architecture decision record. The per-page keyword
assignments (URL, primary/secondary keywords, intent, H1, title, description,
internal-link targets, cannibalization notes) live in **`seo/keyword-map.csv`**,
which is generated from the same content files that build the pages
(`src/content/*.js`), so the map and the live pages cannot drift apart.
`npm run audit` re-checks the map against the built HTML.

---

## 1. Audience and search intent

| Audience | Typical query | Intent | Owning section |
|---|---|---|---|
| Household moving inside Riyadh | شركة نقل عفش بالرياض، نقل عفش الرياض | Commercial: choose a company | Homepage |
| Household needing one specific job | تغليف العفش، فك وتركيب، ونش رفع عفش | Commercial: one service | `/services/*` |
| Resident searching by district | نقل عفش حي النرجس | Commercial + local | `/areas/*` |
| Family relocating to another city | نقل عفش من الرياض إلى جدة | Commercial: route | `/cities/*` |
| Researching before booking | كم تكلفة نقل العفش، طريقة تغليف الأثاث | Informational | `/blog/*` |
| Ready to contact | رقم شركة نقل عفش | Transactional | `/contact/` + sitewide CTAs |

## 2. Keyword ownership rules (enforced by `scripts/audit.js`)

1. **Homepage** owns `شركة نقل عفش بالرياض` (+ `نقل عفش بالرياض`, `أفضل شركة نقل عفش بالرياض`, `شركة نقل أثاث بالرياض`).
2. **Each service page** owns exactly one service keyword.
3. **Each neighborhood page** owns `نقل عفش حي [الحي]`.
4. **Each route page** owns `نقل عفش من الرياض إلى [المدينة]`.
5. **Blog articles** own informational questions only — never a commercial "company" keyword.
6. No primary keyword may be assigned to two pages (audit error).

## 3. Cannibalization decisions taken in Phase 1

These deviate from the original brief on purpose; each one prevents two pages from competing for the same intent.

| # | Conflict found in the brief | Decision |
|---|---|---|
| C1 | Homepage `شركة نقل عفش بالرياض` vs. service page `/services/furniture-moving/` targeting `نقل عفش بالرياض` — near-identical intent. | Homepage owns both broad terms. `/services/furniture-moving/` is re-scoped to **`نقل عفش داخل الرياض`** (the move itself: between homes/districts inside the city). Anchor text pointing to it uses "داخل الرياض" wording. |
| C2 | `/services/intercity-moving/` vs. the `/cities/` hub — two pages for `نقل عفش خارج الرياض`. | **Not created.** The `/cities/` hub owns `نقل عفش خارج الرياض`. The services directory links to the hub. |
| C3 | Blog `furniture-moving-cost-riyadh` vs. `furniture-moving-prices-2026` — same question (how much does it cost). | **Consolidated** into `/blog/furniture-moving-cost-riyadh/` (owns `تكلفة نقل العفش بالرياض` + `أسعار نقل العفش بالرياض`). The 2026 page was never published, so no redirect is needed. Also: no real prices exist, so a "prices 2026" page would have been thin or misleading. |
| C4 | Topic "الفرق بين التغليف العادي والاحترافي" vs. "أفضل طريقة لتغليف الأثاث". | Merged as a section of `/blog/how-to-pack-furniture/`. |
| C5 | Topic "خطوات نقل العفش بدون تلف" vs. `/blog/furniture-moving-tips/`. | Same intent → one article: `/blog/furniture-moving-tips/`. |
| C6 | Topic "كيفية تجهيز المنزل قبل شركة النقل" vs. `/blog/furniture-moving-checklist/`. | Merged into the checklist article (timeline format). |
| C7 | `/services/furniture-lifting/` vs. `/services/furniture-lowering/` — same equipment, adjacent intent. | Kept separate because Saudi searchers phrase them separately (رفع vs. تنزيل). Lifting page = arriving at a new home (upper floors, balconies, roofs). Lowering page = leaving an old home (dismantling first, stairwells, protecting the building). Strong mutual links. **Monitor in Search Console**; if Google ranks one URL for both queries, merge into `/services/furniture-lifting/` with a 301. |
| C8 | `/blog/furniture-lifting-guide/` vs. `/services/furniture-lifting/`. | Blog answers "when do I need a winch and how do I prepare" (informational) and links to the service. |
| C9 | Kitchen dismantling (brief item 15) had no page. | Added `/services/kitchen-dismantling-installation/` (`فك وتركيب المطابخ بالرياض`) — a distinct, high-demand job in Saudi moves. Bedroom dismantling is covered by the dismantling service + blog guide. |

## 4. URL architecture

```
/                                   homepage (broad commercial)
/about/  /contact/  /faq/  /privacy-policy/  /terms-and-conditions/
/services/                          directory
/services/<service>/                12 service pages
/areas/                     directory grouped by sector (north/centre/east/south)
/areas/<district>/          12 published district pages
/cities/                  hub (owns نقل عفش خارج الرياض)
/cities/riyadh-to-<city>/ 9 route pages
/blog/                              directory
/blog/<article>/                    10 articles
```

All URLs are lowercase, hyphenated, trailing-slash directories served by `index.html`.
`.htaccess` 301-redirects `/x/index.html` → `/x/`, `http` → `https`, and the non-canonical host.

## 5. Neighborhood page policy (doorway-page prevention)

* Only 12 districts are published — the ones listed in the brief. Each one has a written
  rationale for why the page is useful (housing type, sector, typical moving situation).
* Local statements are limited to **broad, widely known facts** (which sector of Riyadh the
  district is in, its general residential/commercial character). No landmarks, street names,
  distances, branches, staff or warehouses are claimed.
* Each district statement that a local person should confirm is listed in
  `docs/neighborhood-research.md` under "verify before launch".
* Additional districts are listed there as **research candidates, not published**.
  Add one only when there is real service availability and something specific to say.
* "Nearby" links only connect districts in the same sector of the city.

## 6. Intercity route policy

* No distances, journey times, prices, schedules or delivery guarantees are stated.
  Every operational detail is "يُحدَّد عند تأكيد الحجز".
* Each route page is differentiated by what genuinely differs for that destination:
  climate (coastal humidity in Jeddah/Dammam/Khobar), terrain (mountain roads to Taif and Abha),
  typical reason for the move, and delivery-day coordination.

## 7. Internal linking model

See `seo/site-hierarchy.md` for the diagram. Summary:

* Header: Home · Services · Neighborhoods · Intercity · Blog · About · Contact (crawlable `<a href>`).
* Footer: all directories + key services + legal pages.
* Every leaf page: breadcrumb → parent directory → home.
* Service ↔ service: complementary services (packing ↔ storage, dismantling ↔ installation, lifting ↔ lowering).
* Service → neighborhoods: 3–4 districts where that service is a typical need (e.g. villa moving → northern districts).
* Neighborhood → furniture-moving, packing, dismantling/installation + same-sector districts + one guide.
* Route → intercity hub, packing, storage, + the long-distance guide.
* Blog → 1–3 services in context + 1–2 related articles.
* Anchors are descriptive Arabic phrases and vary; exact-match anchors are not repeated sitewide.

## 8. What the homepage deliberately does NOT do

It summarises each service in 1–2 sentences and links out. It does not reproduce service-page
content, and it does not target district or route keywords (it links to the directories instead).
