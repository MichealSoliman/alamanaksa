# Technical SEO checklist

✅ = implemented and verified by build/audit · ⏳ = needs owner action · 🔁 = recurring

## Indexing & URLs
- ✅ Every URL is a real HTML file (`/path/index.html`), clean lowercase hyphenated URLs, trailing slash
- ✅ `.htaccess`: HTTPS + canonical host 301, `/index.html` → `/`, directory trailing slash, 404/500 documents
- ✅ Self-referencing HTTPS canonical on every indexable page; none on error pages
- ✅ `index, follow` on content pages; `noindex` on 404/500 only (audit checks both)
- ✅ `robots.txt` allows all and declares `sitemap.xml`
- ✅ One `sitemap.xml` with every canonical indexable URL (no error pages); `lastmod` from real content date
- ⏳ Set real `siteUrl`, then test http/https/www/non-www all 301 to one URL
- ⏳ Submit `sitemap.xml` in Search Console

## On-page
- ✅ Unique title, meta description and single H1 per page (audit: duplicates = error)
- ✅ Heading order starts with H1, no skipped levels
- ✅ Breadcrumbs (visible + BreadcrumbList) match URL depth
- ✅ Open Graph + Twitter cards on every page
- ✅ Keyword ownership map (`seo/keyword-map.csv`), no duplicate primary keywords
- ✅ No repeated paragraphs across pages (template components excluded)
- ⏳ Owner review of content accuracy (services, districts)

## Structured data
- ✅ `WebSite`, `MovingCompany` (only real fields), `WebPage`, `BreadcrumbList` on all pages
- ✅ `Service` on services/districts/routes/hub, `Article` on posts, `Blog`, `ItemList`
- ✅ `FAQPage` only where the same Q&A is visible (audit verifies). Note: Google currently shows FAQ rich results mainly for government/health sites — the markup is valid but no rich result is expected.
- ✅ No ratings, reviews, prices, geo, hours or address invented
- ⏳ After launch validate a sample in Google Rich Results Test and validator.schema.org

## Performance
- ✅ Tailwind production build, purged + minified (~28 KB raw CSS)
- ✅ One minified JS bundle (~8 KB), `defer`, no libraries; site works without JS
- ✅ Self-hosted Cairo woff2 subsets, `font-display: swap`, preload of 2 files
- ✅ Hero image eager + `fetchpriority="high"`; images have width/height
- ✅ Brotli/gzip + long cache for versioned assets (`?v=hash`), no-cache for HTML
- ⏳ Run PageSpeed Insights on the live domain; replace hero SVG with real photo (AVIF/WebP, srcset)

## Accessibility & UX
- ✅ `lang="ar" dir="rtl"`, skip link, landmarks, `aria-current`, labelled form fields
- ✅ Keyboard-accessible menu (aria-expanded, Escape), native `<details>` FAQ, visible focus ring
- ✅ 44 px touch targets, sticky mobile call/WhatsApp bar, reduced-motion support
- ✅ Tables scroll horizontally on small screens

## Trust
- ✅ About, Contact, FAQ, Privacy, Terms pages
- ⏳ Real phone/WhatsApp/email/CR, Google Business Profile, legal review, real photos (`docs/missing-business-info.md`)

## Recurring 🔁
- 🔁 `npm run check` before every upload (must be 0 errors)
- 🔁 Monthly: Search Console coverage + queries; check cannibalization item C7
- 🔁 Update `contentDate` only on real content changes
