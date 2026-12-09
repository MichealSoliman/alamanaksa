# Missing business information (launch blockers)

Nothing below was invented. Until real values exist the build warns and the audit reports errors.
Placeholders are **never** written into structured data (JSON-LD).

## Must be supplied before launch (`site.config.js`)

| Field | Where it appears | Status |
|---|---|---|
| `siteUrl` — final domain (choose www or non-www) | canonicals, sitemaps, OG, `.htaccess` redirects | ✅ https://alamanaksa.com |
| `business.phone` | header button, mobile call bar, footer, contact page, JSON-LD | ✅ 0553943789 |
| `business.whatsapp` | all WhatsApp buttons, contact form, floating button | ✅ 0553943789 |
| `business.email` | contact page, `security.txt`, JSON-LD | ➖ none yet (2026-12-09) — line hidden, security.txt points to /contact/ |
| `business.commercialRegistration` | footer (shown only when real) | ❌ TODO |
| `business.hasOwnStorage` | storage page wording / confirmation | ✅ true (own warehouse; location/size not published) |

## Optional — only if real

| Field | Notes |
|---|---|
| `business.address` | Only if there is a real premises shown on Google Business Profile. Otherwise stay a service-area business. |
| `business.hours` | Real working hours. |
| `business.sameAs` | Real profile URLs (Google Business Profile, Instagram, X, Snapchat, TikTok). |
| Founding year, team size, fleet | Add to the About page (`src/content/core.js`, marked with a TODO comment) only if verifiable. |
| Licences / insurance / guarantees | Not mentioned anywhere. Add only with documentary proof. |
| Customer reviews | The homepage testimonials section is intentionally omitted. Add only genuine reviews with customer consent. Never add `aggregateRating` without real reviews shown on the page. |
| Named author for the blog | Articles are attributed to the company. Add a `Person` author only for a real person. |
| Prices | No prices are published. If you want ranges, they must be real and kept current. |

## Content the owner must confirm

1. Every service in `src/content/services.js` is offered exactly as described (e.g. winch lifting, kitchen installation, storage, office moves).
2. Service-area claims: "all Riyadh districts" and intercity destinations listed in `src/content/routes.js`.
3. District statements in `docs/neighborhood-research.md`.
4. Privacy policy and terms (legal review).
5. Real company photos (see `docs/image-plan.md`).
