#!/usr/bin/env node
/**
 * Static site build (development machine only — production is plain static files).
 * Output goes straight into the PROJECT ROOT (index.html, about/, services/, assets/, .htaccess ...).
 *   1. Renders every page from src/content + src/templates into <root>/<path>/index.html
 *   2. Bundles + minifies JS (esbuild), copies fonts/images, generates icons
 *   3. Writes robots.txt, a single sitemap.xml, manifest, .htaccess, security.txt, etc.
 *   4. Writes seo/keyword-map.csv and docs/page-inventory.md from the same data
 * CSS is compiled afterwards by `npm run build:css` (Tailwind scans the generated HTML).
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const esbuild = require('esbuild');

const ROOT = path.resolve(__dirname, '..');
const OUT = require('./lib/output.js');
const DIST = ROOT; // site is generated into the project root
const SRC = path.join(ROOT, 'src');
const config = require('../site.config.js');

/* ------------------------------------------------ cache-busting hash of all sources */
function hashDir(dir, h) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) hashDir(p, h); else h.update(fs.readFileSync(p));
  }
}
const h = crypto.createHash('sha1');
hashDir(SRC, h);
h.update(fs.readFileSync(path.join(ROOT, 'site.config.js')));
h.update(fs.readFileSync(path.join(ROOT, 'tailwind.config.js')));
config.__buildHash = h.digest('hex').slice(0, 10);

const { layout } = require('../src/templates/layout.js');
const { allPages } = require('../src/templates/pages.js');
const { iconPNG, ogImage, icoFromPNGs } = require('./lib/icons.js');
const C = require('../src/templates/components.js');
const services = require('../src/content/services.js');
const neighborhoods = require('../src/content/neighborhoods.js');
const regions = require('../src/content/regions.js');
const routes = require('../src/content/routes.js');
const posts = require('../src/content/posts.js');
const core = require('../src/content/core.js');

const SITE = C.SITE;
const write = (rel, data) => {
  const p = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, data);
};
const copyDir = (from, to) => {
  if (!fs.existsSync(from)) return;
  fs.mkdirSync(to, { recursive: true });
  for (const f of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, f.name), b = path.join(to, f.name);
    if (f.isDirectory()) { fs.mkdirSync(b, { recursive: true }); copyDir(a, b); } else fs.copyFileSync(a, b);
  }
};

/* ------------------------------------------------ 0. placeholder warnings */
const warnings = [];
const scan = (obj, prefix) => {
  for (const [k, v] of Object.entries(obj)) {
    if (v && typeof v === 'object' && !Array.isArray(v)) scan(v, `${prefix}${k}.`);
    else if (typeof v === 'string' && v.startsWith('TODO')) warnings.push(`${prefix}${k}`);
  }
};
scan(config, '');
if (/example\.com/.test(config.siteUrl)) warnings.push('siteUrl (still example.com)');
if (config.business.hasOwnStorage === null) warnings.push('business.hasOwnStorage (unknown)');

/* ------------------------------------------------ 1. clean + render pages */
// Remove ONLY what the build owns (see scripts/lib/output.js); sources and tooling are untouched.
for (const d of [...OUT.GENERATED_DIRS, ...OUT.LEGACY_DIRS]) fs.rmSync(path.join(ROOT, d), { recursive: true, force: true });
for (const f of OUT.GENERATED_FILES) fs.rmSync(path.join(ROOT, f), { force: true });

const pages = allPages();
const seen = new Set();
for (const p of pages) {
  if (seen.has(p.path)) throw new Error(`Duplicate page path ${p.path}`);
  seen.add(p.path);
  const html = layout(p);
  const out = p.path.endsWith('/') ? `${p.path}index.html` : p.path;
  write(out.replace(/^\//, ''), html);
}

/* ------------------------------------------------ 2. assets */
copyDir(path.join(SRC, 'assets', 'fonts'), path.join(DIST, 'assets', 'fonts'));
copyDir(path.join(SRC, 'assets', 'images'), path.join(DIST, 'assets', 'images'));
fs.copyFileSync(path.join(SRC, 'assets', 'favicon.svg'), path.join(DIST, 'favicon.svg'));

esbuild.buildSync({
  entryPoints: [path.join(SRC, 'assets', 'js', 'main.js')],
  bundle: true, minify: true, format: 'iife', target: ['es2018'], legalComments: 'none',
  outfile: path.join(DIST, 'assets', 'js', 'main.js'),
});
// Public runtime config: only non-secret values the browser needs.
const pub = {
  tracking: config.tracking,
  contactForm: config.contactForm,
  business: { whatsapp: C.isReal(config.business.whatsapp) ? config.business.whatsapp : '' },
};
write('assets/js/config.js', `window.SITE_CONFIG=${JSON.stringify(pub)};`);

write('assets/images/logo/logo-512.png', iconPNG(512));
write('assets/images/logo/icon-192.png', iconPNG(192));
write('assets/images/logo/icon-512.png', iconPNG(512));
write('assets/images/logo/icon-maskable-512.png', iconPNG(512, { maskable: true }));
write('assets/images/logo/apple-touch-icon.png', iconPNG(180, { maskable: true }));
write('assets/images/logo/mstile-150.png', iconPNG(150));
write('assets/images/general/og-default.png', ogImage());
write('favicon.ico', icoFromPNGs([{ size: 16, data: iconPNG(16) }, { size: 32, data: iconPNG(32) }, { size: 48, data: iconPNG(48) }]));

/* ------------------------------------------------ 3. crawl / platform files */
const indexable = pages.filter((p) => !p.noIndex);
const GROUPS = ['pages', 'services', 'neighborhoods', 'intercity', 'blog'];
const lastmod = (p) => p.updated || config.modifiedDate || config.contentDate;
const urlset = (list) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${list.map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${lastmod(p)}</lastmod></url>`).join('\n')}
</urlset>
`;
// One sitemap for the whole site: every canonical, indexable URL (no error pages, no redirects).
write('sitemap.xml', urlset(indexable));

write('robots.txt', `# ${config.business.nameEn}
User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);

const expires = new Date(config.contentDate); expires.setFullYear(expires.getFullYear() + 1);
// RFC 9116 accepts an https URI as Contact; use the contact page until a real email exists.
const secContact = C.isReal(config.business.email) ? `mailto:${config.business.email}` : `${SITE}/contact/`;
const security = `Contact: ${secContact}
Expires: ${expires.toISOString().replace(/\.\d+Z$/, 'Z')}
Preferred-Languages: ar, en
Canonical: ${SITE}/.well-known/security.txt
`;
write('.well-known/security.txt', security);
write('security.txt', security);

write('humans.txt', `/* TEAM */
Business: ${config.business.name}
Site: ${SITE}
Language: Arabic (ar-SA), RTL

/* SITE */
Last update: ${config.contentDate}
Standards: HTML5, CSS3, schema.org JSON-LD
Components: Tailwind CSS (build-time), vanilla JavaScript
`);

/* llms.txt (llmstxt.org proposal): a plain map of the site for AI assistants.
   Facts come only from site.config.js and the confirmed price line (seo/facts.md). */
{
  const B = config.business;
  const clean = (t) => String(t || '').split(' | ')[0].trim();
  const line = (p) => `- [${clean(p.title)}](${SITE}${p.path}): ${p.description}`;
  const byGroup = (g) => indexable.filter((p) => p.group === g);
  const sections = [
    ['الصفحات الأساسية', byGroup('pages')],
    ['الخدمات', byGroup('services')],
    ['أحياء وجهات الرياض', byGroup('neighborhoods')],
    ['النقل من الرياض إلى المدن', byGroup('intercity')],
    ['المدونة', byGroup('blog')],
  ];
  const facts = [
    `الهاتف وواتساب: ${B.phone.replace('+966', '0')}`,
    C.isReal(B.hours) ? `ساعات العمل: ${B.hours}` : null,
    'الأسعار: تبدأ من 200 ريال حسب الكمية، والسعر النهائي يتحدد في المعاينة، والمعاينة مجانية',
    'الضمان: ضمان كامل على العفش',
    'نطاق الخدمة: داخل الرياض بكل جهاتها، ومن الرياض إلى جميع مدن المملكة',
    'السيارات: دينا ودباب',
    B.hasOwnStorage ? 'التخزين: مستودع خاص بالشركة' : null,
    'لا نستخدم ونش؛ الرفع والتنزيل بدون مصعد يتم يدويًا على الدرج',
  ].filter(Boolean);
  write('llms.txt', `# ${B.name}

> شركة نقل عفش بالرياض: نقل أثاث البيوت والشقق والفلل والمكاتب داخل الرياض ومنها إلى مدن المملكة، مع التغليف والفك والتركيب والتخزين.

## بيانات الشركة
${facts.map((f) => `- ${f}`).join('\n')}
- الموقع: ${SITE}/

${sections.filter(([, l]) => l.length).map(([h, l]) => `## ${h}\n${l.map(line).join('\n')}`).join('\n\n')}
`);
}

/* IndexNow key file: <key>.txt at the root, content = key. The key lives in .indexnow-key
   (project root, not a public file); scripts/indexnow.js submits changed URLs with it. */
for (const f of fs.readdirSync(ROOT)) if (/^[a-f0-9]{32}\.txt$/.test(f)) fs.rmSync(path.join(ROOT, f));
{
  const keyFile = path.join(ROOT, '.indexnow-key');
  if (!fs.existsSync(keyFile)) fs.writeFileSync(keyFile, require('crypto').randomBytes(16).toString('hex'));
  const key = fs.readFileSync(keyFile, 'utf8').trim();
  write(`${key}.txt`, key);
}

write('ads.txt', `# This site does not sell advertising inventory. No authorized sellers are listed.
# If you later join an ad network, add its record lines here, e.g.:
# google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0
`);

write('site.webmanifest', JSON.stringify({
  name: config.business.name, short_name: config.business.shortName, lang: 'ar', dir: 'rtl',
  start_url: '/', scope: '/', display: 'browser', background_color: '#ffffff', theme_color: '#4f1022',
  icons: [
    { src: '/assets/images/logo/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/assets/images/logo/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/assets/images/logo/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}, null, 2));

write('browserconfig.xml', `<?xml version="1.0" encoding="utf-8"?>
<browserconfig><msapplication><tile><square150x150logo src="/assets/images/logo/mstile-150.png"/><TileColor>#4f1022</TileColor></tile></msapplication></browserconfig>
`);

const host = new URL(SITE).host.replace(/\./g, '\\.');
write('.htaccess', `# ==========================================================================
#  Apache config for shared hosting (Hostinger / GoDaddy cPanel).
#  Generated by scripts/build.js from site.config.js (siteUrl = ${SITE})
# ==========================================================================
Options -Indexes -MultiViews
DirectoryIndex index.html

# Development files are not part of the website. Upload only the generated files (see README);
# if the whole project folder is uploaded anyway, these rules keep the dev files private.
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteRule ^(${OUT.PRIVATE_DIRS.join('|')})(/|$) - [F,L]
</IfModule>
<FilesMatch "^(package(-lock)?\\.json|site\\.config\\.js|tailwind\\.config\\.js|postcss\\.config\\.js|README\\.md|PROJECT-STATUS\\.md|\\.gitignore|\\.indexnow-key)$">
  Require all denied
</FilesMatch>
DirectorySlash On

ErrorDocument 404 /404.html
ErrorDocument 500 /500.html

<IfModule mod_rewrite.c>
  RewriteEngine On

  # 1) Force HTTPS (also works behind a proxy/CDN that sets X-Forwarded-Proto)
  RewriteCond %{HTTPS} !=on
  RewriteCond %{HTTP:X-Forwarded-Proto} !=https
  RewriteRule ^ ${SITE}%{REQUEST_URI} [L,R=301]

  # 2) Force the canonical host (www vs non-www) defined in site.config.js
  RewriteCond %{HTTP_HOST} !^${host}$ [NC]
  RewriteRule ^ ${SITE}%{REQUEST_URI} [L,R=301]

  # 3) /path/index.html  ->  /path/   (one canonical URL per page)
  RewriteCond %{THE_REQUEST} \\s/+(.*?/)?index\\.html[\\s?] [NC]
  RewriteRule ^(.*?/)?index\\.html$ /$1 [L,R=301]

  # 4) Add trailing slash to extension-less paths that are directories
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^(.*[^/])$ /$1/ [L,R=301]

  # Error pages must not be indexed even if requested directly
  RewriteRule ^(404|500)\\.html$ - [E=NOINDEX:1]

  # 5) Redirects for retired URLs go here (keep them forever), e.g.:
  # RewriteRule ^old-page/?$ /new-page/ [L,R=301]
</IfModule>

<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=()"
  Header set X-Robots-Tag "noindex" env=NOINDEX
  # Enable HSTS only after HTTPS works on every host variant (it is hard to undo):
  # Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"

  # Long cache for fingerprinted/static assets (CSS/JS are versioned with ?v=hash)
  <FilesMatch "\\.(css|js|woff2|svg|png|ico|webp|avif|jpg|jpeg)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(html|xml|txt|webmanifest)$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>
</IfModule>

<IfModule mod_mime.c>
  AddType application/manifest+json .webmanifest
  AddType image/avif .avif
  AddType image/webp .webp
  AddType font/woff2 .woff2
  AddType image/svg+xml .svg
  AddDefaultCharset utf-8
  AddCharset utf-8 .html .css .js .xml .txt .webmanifest
</IfModule>

# Compression: Brotli where the host supports it, gzip (deflate) otherwise
<IfModule mod_brotli.c>
  AddOutputFilterByType BROTLI_COMPRESS text/html text/css text/plain text/xml application/javascript application/json application/xml application/manifest+json image/svg+xml
</IfModule>
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/plain text/xml application/javascript application/json application/xml application/manifest+json image/svg+xml
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresDefault "access plus 1 month"
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType application/xml "access plus 0 seconds"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/avif "access plus 1 year"
</IfModule>
`);

/* ------------------------------------------------ 4. SEO documentation generated from data */
const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const meta = {};
const add = (p, o) => { meta[p] = o; };
add('/', { type: 'homepage', ...pick(core.home), intent: 'commercial (choose a company)' });
add('/services/', { type: 'directory', ...pick(core.servicesIndex), intent: 'commercial (browse services)' });
add('/areas/', { type: 'directory', ...pick(core.neighborhoodsIndex), intent: 'commercial-local (browse districts)' });
add('/cities/', { type: 'hub', ...pick(core.intercityHub), intent: 'commercial (intercity)' });
add('/blog/', { type: 'directory', ...pick(core.blogIndex), intent: 'informational (browse guides)' });
for (const k of ['about', 'contact', 'faq', 'privacy', 'terms']) add(core[k].path, { type: 'trust/legal', ...pick(core[k]), intent: k === 'contact' ? 'transactional' : 'navigational / trust' });
services.forEach((s) => add(`/services/${s.slug}/`, { type: 'service', ...pick(s), intent: 'commercial (specific service)' }));
neighborhoods.forEach((n) => add(`/areas/${n.slug}/`, { type: 'neighborhood', ...pick(n), intent: 'commercial-local', note: n.rationale }));
regions.forEach((r) => add(`/areas/${r.slug}/`, { type: 'region-hub', ...pick(r), intent: 'commercial-local (region)', note: r.rationale }));
routes.forEach((r) => add(`/cities/${r.slug}/`, { type: 'intercity-route', ...pick(r), intent: 'commercial (route)', note: r.rationale }));
require('../src/content/landing.js').forEach((l) => add(l.path, { type: 'landing', ...pick(l), intent: 'commercial (compare / price)' }));
posts.forEach((p) => add(`/blog/${p.slug}/`, { type: 'blog-article', ...pick(p), intent: 'informational' }));
function pick(o) { return { keyword: o.keyword || '', secondary: o.secondary || [] }; }

const RISK = {
  '/': 'C1: shares intent with /services/furniture-moving/ — that page is re-scoped to "داخل الرياض" (move logistics). Homepage keeps the broad company terms.',
  '/services/furniture-moving/': 'C1: scoped to "نقل عفش داخل الرياض"; avoid exact-match anchors "شركة نقل عفش بالرياض" pointing here.',
  '/cities/': 'C2: owns "نقل عفش خارج الرياض"; no /services/intercity-moving/ page exists by design.',
  '/services/furniture-lifting/': 'C7: adjacent to /services/furniture-lowering/. Monitor in GSC; merge with 301 if Google ranks one URL for both.',
  '/services/furniture-lowering/': 'C7: adjacent to /services/furniture-lifting/. Monitor in GSC.',
  '/blog/furniture-lifting-guide/': 'C8: informational ("when do I need a winch"); states that the company has no crane.',
  '/blog/furniture-moving-cost-riyadh/': 'C5 (2026-12-20): re-scoped to comparing quotes; /prices/ owns price and cost keywords.',
  '/cities/riyadh-to-dammam/': 'Neighbouring destination to Khobar; differentiated (job relocation vs. gated compounds). Cross-linked.',
  '/cities/riyadh-to-khobar/': 'Neighbouring destination to Dammam; differentiated (gated compounds/permits). Cross-linked.',
  '/blog/apartment-to-apartment-moving/': 'Informational twin of /services/apartment-moving/; links to it.',
  '/blog/moving-heavy-furniture/': 'Informational twin of /services/heavy-furniture-moving/; links to it.',
  '/blog/furniture-storage-tips/': 'Informational twin of /services/furniture-storage/; links to it.',
  '/blog/how-to-pack-furniture/': 'C4: includes normal-vs-professional packing comparison. Informational twin of /services/furniture-packing/.',
  '/blog/furniture-moving-tips/': 'C5: merged "moving without damage" topic.',
  '/blog/furniture-moving-checklist/': 'C6: merged "prepare the home before the movers" topic.',
};

const rows = [];
for (const p of pages.filter((x) => !x.noIndex)) {
  const html = fs.readFileSync(path.join(DIST, p.path, 'index.html'), 'utf8');
  const mainHtml = (html.split('<main id="main">')[1] || '').split('</main>')[0];
  const h1 = strip((mainHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '');
  const h2s = [...mainHtml.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => strip(m[1]));
  const links = [...new Set([...mainHtml.matchAll(/href="(\/[^"#]*)"/g)].map((m) => m[1]))].filter((l) => l !== p.path);
  const m = meta[p.path] || {};
  rows.push({
    url: `${SITE}${p.path}`, page_type: m.type || p.group, primary_keyword: m.keyword || '',
    secondary_keywords: (m.secondary || []).join(' | '), search_intent: m.intent || '', h1, seo_title: p.title,
    meta_description: p.description, supporting_topics: h2s.slice(0, 8).join(' | '),
    internal_link_targets: links.join(' '), related_pages: links.filter((l) => l.split('/').length > 3).slice(0, 6).join(' '),
    cannibalization_notes: [RISK[p.path], m.note].filter(Boolean).join(' / '),
  });
}
const csvCell = (v) => `"${String(v).replace(/"/g, '""')}"`;
const cols = Object.keys(rows[0]);
fs.mkdirSync(path.join(ROOT, 'seo'), { recursive: true });
// UTF-8 BOM so Excel opens Arabic correctly
fs.writeFileSync(path.join(ROOT, 'seo', 'keyword-map.csv'), '\ufeff' + [cols.join(','), ...rows.map((r) => cols.map((c) => csvCell(r[c])).join(','))].join('\r\n'));

const inv = ['# Page inventory', '', `Generated by \`npm run build\` on build of ${config.contentDate}. ${indexable.length} indexable pages + 2 error pages.`, '',
  '| # | URL | Type | Primary keyword | Title |', '|---|---|---|---|---|',
  ...rows.map((r, i) => `| ${i + 1} | \`${r.url.replace(SITE, '')}\` | ${r.page_type} | ${r.primary_keyword} | ${r.seo_title} |`),
  '', 'Error pages (noindex, not in sitemaps): `/404.html`, `/500.html`.', ''];
fs.mkdirSync(path.join(ROOT, 'docs'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'docs', 'page-inventory.md'), inv.join('\n'));

/* ------------------------------------------------ done */
console.log(`✔ Built ${pages.length} pages (${indexable.length} indexable) → project root  [hash ${config.__buildHash}]`);
if (warnings.length) {
  console.log(`\n⚠ ${warnings.length} business placeholders still need real values (site.config.js):`);
  warnings.forEach((w) => console.log(`   - ${w}`));
  console.log('  These are excluded from structured data and reported by `npm run audit`.\n');
}
