# شركة الأمانة لنقل العفش بالرياض — Static SEO website

Arabic (RTL) static website: HTML5 + Tailwind CSS + vanilla JavaScript. No framework, no backend, no database.
Node.js is used **only on your computer** to generate the pages. The server only receives plain files.

## Brand

Primary colour: **burgundy** (`brand` scale in `tailwind.config.js`, main `#4f1022`), accent gold/amber. Contact number: 0553943789 (call + WhatsApp).

## Project layout

The generated website sits directly in the project root (same layout as the other company sites):

```
index.html  404.html  500.html  .htaccess  robots.txt  sitemap.xml  favicon.*  site.webmanifest ...
about/  contact/  faq/  privacy-policy/  terms-and-conditions/
services/<service>/index.html          12 service pages
areas/<district>/index.html           12 Riyadh district pages
cities/riyadh-to-<city>/index.html    9 intercity route pages
blog/<article>/index.html              10 articles
assets/  css/output.css (minified) · js/main.js (minified) · js/config.js · fonts/ · images/
```

Development-only (never edit generated files; edit these and rebuild):

| Path | Purpose |
|---|---|
| `site.config.js` | **All business facts + tracking IDs.** Fill the `TODO` values. |
| `src/content/*.js` | Page text: `core.js` (home, about, legal…), `services.js`, `neighborhoods.js`, `routes.js`, `posts.js` |
| `src/templates/*.js` | HTML layout, header/footer, components, JSON-LD |
| `src/assets/` | Source CSS (`css/input.css`), JS modules, fonts, SVG images |
| `scripts/build.js` | Generates the site into the root |
| `scripts/audit.js` | SEO audit → `reports/seo-audit-report.html/.json` |
| `scripts/lib/output.js` | List of generated files/folders the build may delete and rewrite |
| `seo/` | `keyword-map.csv` (generated), `page-strategy.md`, `site-hierarchy.md` |
| `docs/` | Launch blockers, image plan, district verification, SEO checklist, page inventory |

## Commands

```bash
npm install        # once
npm run build      # generate all pages + minified CSS/JS into the project root
npm run audit      # SEO audit (exit code 1 while errors exist)
npm run check      # build + audit
npm run serve      # preview at http://localhost:8080/
```

> Do not open the HTML files by double-clicking: links are root-relative (`/services/...`) and need a server. Use `npm run serve`.

## Before launch

1. Fill every `TODO` in `site.config.js` (see `docs/missing-business-info.md`).
2. `npm run check` → must show **0 errors**. (Verified: with real values entered the audit reports 0 errors / 0 warnings.)
3. Have a lawyer review `/privacy-policy/` and `/terms-and-conditions/` (text in `src/content/core.js`).
4. Have someone who knows Riyadh confirm the district statements in `docs/neighborhood-research.md`.
5. Confirm every service in `src/content/services.js` is really offered as described.

## Deployment — Hostinger

1. Run `npm run build`.
2. hPanel → **Files → File Manager** → `public_html`.
3. Upload **only the generated files/folders**: `index.html, 404.html, 500.html, .htaccess, robots.txt, sitemap.xml, humans.txt, security.txt, ads.txt, site.webmanifest, browserconfig.xml, favicon.ico, favicon.svg, .well-known/, assets/, about/, contact/, faq/, privacy-policy/, terms-and-conditions/, services/, neighborhoods/, intercity-moving/, blog/`.
   Do **not** upload `node_modules/, src/, scripts/, seo/, docs/, reports/, package*.json, site.config.js` (the `.htaccess` blocks them anyway if uploaded by mistake).
4. File Manager hides dot-files by default; enable "show hidden files" and confirm `.htaccess` and `.well-known/` were uploaded.
5. hPanel → **Security → SSL**: install the free SSL; the `.htaccess` then forces HTTPS and the canonical host.

## Deployment — GoDaddy (cPanel / Linux hosting)

1. `npm run build`.
2. cPanel → **File Manager** → `public_html` → Settings → *Show Hidden Files*.
3. Upload the same list as above (or zip it, upload, then *Extract*).
4. cPanel → **SSL/TLS Status** → run AutoSSL. Test `http://`, `https://`, `www` and non-www: all must 301 to the single URL in `siteUrl`.

> Windows (IIS) hosting does not read `.htaccess`. Use Linux hosting.

### After every content change
`npm run check` → upload the changed folders + `assets/` + `sitemap.xml`. Change `contentDate` in `site.config.js` **only** when content really changed (it feeds sitemap `lastmod`).

## Google Search Console

1. Search Console → *Add property* → **Domain** property (recommended) → add the TXT record at your DNS provider.
   Alternative: *URL prefix* property → HTML tag method → paste the `content` value into `tracking.googleSiteVerification` → rebuild → upload.
2. *Sitemaps* → submit `https://YOUR-DOMAIN/sitemap.xml` (the only sitemap of the site).
3. *URL Inspection* → request indexing for the homepage and the services/areas/intercity/blog directories.
4. Monitor *Pages* (indexing) and *Performance → Queries*. Watch strategy item **C7** (lifting vs. lowering) in `seo/page-strategy.md`.
5. Create/verify the **Google Business Profile** with exactly the same name, phone and area as the site; add its URL to `business.sameAs`.

## Analytics & conversions (GA4 / GTM)

Configure in `site.config.js` → `tracking` (empty = nothing loads):

* **GTM (recommended):** set `gtmId: 'GTM-XXXXXXX'`. In GTM add a *GA4 Configuration* tag and *GA4 Event* tags on Custom-Event triggers.
* **GA4 only:** leave `gtmId` empty, set `ga4Id: 'G-XXXXXXXXXX'`.
* `requireConsent: true` (default) shows a consent bar; analytics load only after "موافق" (PDPL-friendly).

Events pushed to `dataLayer` (by `src/assets/js/tracking.js`), with `page_path` and `link_text`:

| Event | Fired when |
|---|---|
| `phone_click` | any `tel:` link/button |
| `whatsapp_click` | any WhatsApp link/button |
| `cta_click` | quote/booking buttons |
| `form_submit` | contact form submitted (adds `service`) |

In GA4 mark `phone_click`, `whatsapp_click`, `form_submit` as **key events (conversions)**.
If you enable a strict Content-Security-Policy later, allow `https://www.googletagmanager.com` and `https://*.google-analytics.com`.

## Contact form

Static hosting has no backend, so the form works two ways (`site.config.js` → `contactForm.endpoint`):

* **Empty (default):** submitting opens WhatsApp with the inquiry pre-filled to the business number.
* **Form service:** create a form at Formspree / Getform / Basin, put its POST URL in `endpoint`, rebuild. Submissions arrive by email; a honeypot field filters simple bots.

## Adding pages

* **Service / district / route / article:** add an object to the relevant `src/content/*.js` file (copy an existing one), give it a unique `keyword`, `title`, `description`, `h1` and genuinely different content, then `npm run check`. It is added to navigation directories, sitemaps and the keyword map automatically; the audit flags duplicate keywords/titles/H1s, thin pages, orphans and repeated paragraphs.
* **District pages:** read `seo/page-strategy.md §5` first; doorway pages hurt the whole site.
* **Retired URL:** add a 301 rule in `scripts/build.js` (`.htaccess` section 5) and rebuild.

## Real photos

See `docs/image-plan.md`. Put optimized WebP/AVIF files in `src/assets/images/...` and reference them from content; the build copies them. Use `width`/`height`, `loading="lazy"` below the fold, and never lazy-load the hero image.
