#!/usr/bin/env node
/**
 * Local SEO audit over the generated site (project root). Run after `npm run build`.
 * Outputs reports/seo-audit-report.json and reports/seo-audit-report.html.
 * Errors = must fix before launch. Warnings = review. Passing does NOT mean "SEO-perfect".
 */
const fs = require('fs');
const path = require('path');
const config = require('../site.config.js');

const ROOT = path.resolve(__dirname, '..');
const OUT = require('./lib/output.js');
const DIST = ROOT; // generated site lives in the project root
const SITE = config.siteUrl.replace(/\/$/, '');
if (!fs.existsSync(path.join(DIST, 'index.html'))) { console.error('index.html not found — run `npm run build` first.'); process.exit(1); }

const issues = [];
const err = (check, page, msg) => issues.push({ level: 'error', check, page, msg });
const warn = (check, page, msg) => issues.push({ level: 'warning', check, page, msg });

/* ------------------------------------------------------------ load pages */
function walk(dir, out = []) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) walk(p, out); else if (f.name.endsWith('.html')) out.push(p);
  }
  return out;
}
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const text = (s) => decode(String(s).replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const urlPathOf = (file) => {
  const rel = '/' + path.relative(DIST, file).split(path.sep).join('/');
  return rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel;
};

const htmlFiles = [...['index.html', '404.html', '500.html'].map((f) => path.join(DIST, f)), ...OUT.PAGE_DIRS.flatMap((d) => walk(path.join(DIST, d)))];
const pages = htmlFiles.map((file) => {
  const html = fs.readFileSync(file, 'utf8');
  const urlPath = urlPathOf(file);
  const head = html.split('</head>')[0];
  const main = (html.split('<main id="main">')[1] || '').split('</main>')[0];
  const get = (re) => { const m = head.match(re); return m ? decode(m[1]) : null; };
  const robots = get(/<meta name="robots" content="([^"]*)"/) || '';
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  return {
    file, urlPath, html, main,
    title: get(/<title>([\s\S]*?)<\/title>/),
    description: get(/<meta name="description" content="([^"]*)"/),
    canonical: get(/<link rel="canonical" href="([^"]*)"/),
    robots, noindex: /noindex/i.test(robots),
    h1s: [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => text(m[1])),
    headings: [...main.matchAll(/<h([1-6])[^>]*>/g)].map((m) => Number(m[1])),
    links: [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]),
    mainLinks: [...main.matchAll(/\shref="([^"]+)"/g)].map((m) => m[1]),
    imgs: [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]),
    ld,
    words: text(main).split(' ').filter(Boolean).length,
    lang: (html.match(/<html[^>]*lang="([^"]+)"/) || [])[1],
    dir: (html.match(/<html[^>]*dir="([^"]+)"/) || [])[1],
  };
});
const isError = (p) => /^\/(404|500)\.html$/.test(p.urlPath);
const indexable = pages.filter((p) => !isError(p));
const byPath = new Map(pages.map((p) => [p.urlPath, p]));

/* ------------------------------------------------------------ 1–9 metadata */
const dupCheck = (field, check, label) => {
  const map = new Map();
  for (const p of indexable) {
    const v = p[field];
    if (!v) continue;
    if (!map.has(v)) map.set(v, []);
    map.get(v).push(p.urlPath);
  }
  for (const [v, list] of map) if (list.length > 1) err(check, list.join(', '), `Duplicate ${label}: "${v}"`);
};
for (const p of pages) {
  if (!p.title) err('missing-title', p.urlPath, 'Missing <title>');
  else if (p.title.length > 65) warn('title-length', p.urlPath, `Title is ${p.title.length} chars (may be truncated): "${p.title}"`);
  if (!p.description) err('missing-description', p.urlPath, 'Missing meta description');
  else if (!isError(p) && (p.description.length < 70 || p.description.length > 160)) warn('description-length', p.urlPath, `Description is ${p.description.length} chars (aim 70–160)`);
  if (p.h1s.length === 0) err('missing-h1', p.urlPath, 'Missing H1');
  if (p.h1s.length > 1) err('multiple-h1', p.urlPath, `${p.h1s.length} H1 elements`);
  if (p.lang !== 'ar' || p.dir !== 'rtl') err('html-lang-dir', p.urlPath, `<html> lang/dir = ${p.lang}/${p.dir}`);
  const ids = [...p.html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dupIds = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dupIds.length) err('duplicate-id', p.urlPath, `Duplicate id(s): ${[...new Set(dupIds)].join(', ')}`);
}
dupCheck('title', 'duplicate-title', 'title');
dupCheck('description', 'duplicate-description', 'meta description');
{
  const map = new Map();
  indexable.forEach((p) => p.h1s.forEach((h) => { if (!map.has(h)) map.set(h, []); map.get(h).push(p.urlPath); }));
  for (const [h, list] of map) if (list.length > 1) err('duplicate-h1', list.join(', '), `Duplicate H1: "${h}"`);
}
for (const p of indexable) {
  const expected = SITE + p.urlPath;
  if (!p.canonical) err('missing-canonical', p.urlPath, 'Missing canonical');
  else {
    if (p.canonical !== expected) err('canonical-mismatch', p.urlPath, `Canonical ${p.canonical} ≠ ${expected}`);
    if (!p.canonical.startsWith('https://')) err('canonical-https', p.urlPath, 'Canonical is not HTTPS');
  }
}
dupCheck('canonical', 'duplicate-canonical', 'canonical');

/* ------------------------------------------------------------ 10 broken internal links */
const exists = (u) => {
  const clean = u.split('#')[0].split('?')[0];
  if (clean === '' ) return true;
  const fsPath = path.join(DIST, decodeURIComponent(clean));
  if (clean.endsWith('/')) return fs.existsSync(path.join(fsPath, 'index.html'));
  return fs.existsSync(fsPath);
};
for (const p of pages) {
  for (const l of p.links) {
    if (/^(https?:|mailto:|tel:|data:)/.test(l)) {
      if (l.startsWith(SITE)) { if (!exists(l.slice(SITE.length) || '/')) err('broken-link', p.urlPath, `Broken absolute link ${l}`); }
      continue;
    }
    if (l.startsWith('#')) {
      if (l.length > 1 && !p.html.includes(`id="${l.slice(1)}"`)) err('broken-anchor', p.urlPath, `Anchor ${l} has no target`);
      continue;
    }
    if (!l.startsWith('/')) { warn('relative-link', p.urlPath, `Relative URL ${l}`); continue; }
    if (!exists(l)) err('broken-link', p.urlPath, `Broken internal link ${l}`);
    else if (!l.includes('.') && !l.endsWith('/') && !l.includes('?')) warn('no-trailing-slash', p.urlPath, `Link ${l} lacks trailing slash (causes a redirect)`);
    if (/index\.html/.test(l)) warn('index-html-link', p.urlPath, `Link to ${l} — use the clean directory URL`);
  }
}

/* ------------------------------------------------------------ 11 images */
for (const p of pages) for (const img of p.imgs) {
  if (!/\salt="/.test(img)) err('missing-alt', p.urlPath, `Image without alt: ${img.slice(0, 90)}`);
  if (!/\swidth="\d+"/.test(img) || !/\sheight="\d+"/.test(img)) warn('img-dimensions', p.urlPath, `Image without width/height: ${img.slice(0, 90)}`);
}

/* ------------------------------------------------------------ 12 sitemap */
const smXml = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
const smList = [...smXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const smUrls = new Set(smList);
if (smList.length !== smUrls.size) err('sitemap-duplicate', '/sitemap.xml', 'sitemap.xml lists the same URL more than once');
for (const p of indexable) if (!smUrls.has(SITE + p.urlPath)) err('missing-from-sitemap', p.urlPath, 'Indexable page missing from sitemap.xml');
for (const u of smUrls) {
  const pg = byPath.get(u.replace(SITE, ''));
  if (!pg) err('sitemap-invalid-url', u, 'Sitemap URL has no page (would 404)');
  else if (pg.noindex) err('sitemap-noindex', u, 'Sitemap lists a noindex page');
}
for (const extra of fs.readdirSync(DIST).filter((f) => /^sitemap.+.xml$/.test(f))) warn('sitemap-extra', extra, 'Unexpected extra sitemap file (site uses one sitemap.xml)');
{
  const robots = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8');
  if (!/Sitemap:\s*https:\/\//.test(robots)) err('robots', '/robots.txt', 'robots.txt does not declare the sitemap');
  if (/Disallow:\s*\/\s*$/m.test(robots)) err('robots', '/robots.txt', 'robots.txt blocks the whole site');
}

/* ------------------------------------------------------------ 13 structured data */
const faqQuestions = new Map(); // question text -> pages (duplicate-question check)
for (const p of pages) {
  if (isError(p)) continue;
  if (!p.ld.length) { err('missing-structured-data', p.urlPath, 'No JSON-LD'); continue; }
  let graph = [];
  for (const raw of p.ld) {
    try { const j = JSON.parse(raw); graph = graph.concat(j['@graph'] || [j]); } catch (e) { err('invalid-structured-data', p.urlPath, `JSON-LD parse error: ${e.message}`); }
  }
  const types = graph.map((n) => n['@type']).flat();
  const need = ['WebSite', 'Organization'];
  if (p.urlPath !== '/') need.push('BreadcrumbList');
  if (/^\/services\/.+\/$/.test(p.urlPath) || /^\/neighborhoods\/.+\/$/.test(p.urlPath) || /^\/intercity-moving\/.+\/$/.test(p.urlPath)) need.push('Service');
  if (/^\/blog\/.+\/$/.test(p.urlPath)) need.push('Article');
  for (const t of need) if (!types.includes(t)) err('missing-structured-data', p.urlPath, `Missing ${t} in JSON-LD`);
  if (types.filter((t) => t === 'FAQPage').length > 1) err('structured-data-conflict', p.urlPath, 'More than one FAQPage node');
  const blob = JSON.stringify(graph);
  if (/TODO|example\.com\/?"?:/.test(blob.replace(/https:\/\/www\.example\.com/g, ''))) err('structured-data-placeholder', p.urlPath, 'Placeholder value inside JSON-LD');
  for (const forbidden of ['aggregateRating', 'review', 'priceRange', 'geo', 'openingHoursSpecification']) {
    if (blob.includes(`"${forbidden}"`)) warn('structured-data-unverified', p.urlPath, `JSON-LD contains "${forbidden}" — confirm it is real, verifiable data`);
  }
  // FAQ markup must match visible FAQ content
  const faqNode = graph.find((n) => n['@type'] === 'FAQPage');
  if (faqNode) {
    const squash = (s) => decode(String(s)).replace(/\s+/g, '');
    const visible = squash(text(p.html));
    for (const q of faqNode.mainEntity) {
      if (!text(p.html).includes(q.name)) err('faq-mismatch', p.urlPath, `FAQ schema question not visible on page: ${q.name}`);
      const ans = q.acceptedAnswer && q.acceptedAnswer.text || '';
      if (!visible.includes(squash(ans))) err('faq-mismatch', p.urlPath, `FAQ schema answer not visible on page: ${q.name}`);
      const words = ans.trim().split(/\s+/).length;
      if (words > 40) warn('faq-answer-long', p.urlPath, `FAQ answer has ${words} words (keep ≤ 40 for a short, quotable answer): ${q.name}`);
      if (!faqQuestions.has(q.name)) faqQuestions.set(q.name, []);
      faqQuestions.get(q.name).push(p.urlPath);
    }
  }
}
for (const [q, list] of faqQuestions) if (list.length > 1) warn('faq-duplicate-question', list.join(', '), `Same FAQ question on ${list.length} pages: ${q}`);

/* ------------------------------------------------------------ 14 noindex */
for (const p of pages) {
  if (isError(p) && !p.noindex) err('noindex', p.urlPath, 'Error page must be noindex');
  if (!isError(p) && p.noindex) err('noindex', p.urlPath, 'Content page is noindex by mistake');
}

/* ------------------------------------------------------------ 15 thin content */
const minWords = (p) => {
  if (/^\/(privacy-policy|terms-and-conditions|contact)\/$/.test(p.urlPath)) return 150;
  if (/^\/(services|areas|cities|blog)\/$/.test(p.urlPath)) return 150;
  if (/^\/blog\/.+/.test(p.urlPath)) return 500;
  return 300;
};
for (const p of indexable) if (p.words < minWords(p)) warn('thin-content', p.urlPath, `${p.words} words in <main> (threshold ${minWords(p)})`);

/* ------------------------------------------------------------ 16 orphans (contextual links from <main> of OTHER pages) */
const inboundMain = new Map(indexable.map((p) => [p.urlPath, new Set()]));
const inboundAny = new Map(indexable.map((p) => [p.urlPath, new Set()]));
for (const p of indexable) {
  for (const l of p.mainLinks) { const k = l.split('#')[0]; if (inboundMain.has(k) && k !== p.urlPath) inboundMain.get(k).add(p.urlPath); }
  for (const l of p.links) { const k = l.split('#')[0]; if (inboundAny.has(k) && k !== p.urlPath) inboundAny.get(k).add(p.urlPath); }
}
for (const p of indexable) {
  if (p.urlPath === '/') continue;
  if (inboundAny.get(p.urlPath).size === 0) err('orphan-page', p.urlPath, 'No internal links point to this page');
  else if (inboundMain.get(p.urlPath).size === 0) warn('weakly-linked', p.urlPath, 'Only linked from header/footer — add a contextual link');
}

/* ------------------------------------------------------------ 17 keyword assignment */
const kmPath = path.join(ROOT, 'seo', 'keyword-map.csv');
if (fs.existsSync(kmPath)) {
  const lines = fs.readFileSync(kmPath, 'utf8').replace(/^﻿/, '').split(/\r?\n/).slice(1);
  const parse = (line) => [...line.matchAll(/"((?:[^"]|"")*)"/g)].map((m) => m[1].replace(/""/g, '"'));
  const kw = new Map();
  for (const l of lines) {
    const [url, , primary, secondary] = parse(l);
    if (!primary) { err('missing-primary-keyword', url, 'No primary keyword assigned'); continue; }
    const k = primary.trim();
    if (!kw.has(k)) kw.set(k, []);
    kw.get(k).push(url);
    // secondary keywords must not be another page's primary keyword
    for (const s of (secondary || '').split(' | ').filter(Boolean)) kw.has(`2:${s}`) || kw.set(`2:${s}`, []), kw.get(`2:${s}`).push(url);
  }
  for (const [k, urls] of kw) {
    if (!k.startsWith('2:') && urls.length > 1) err('duplicate-primary-keyword', urls.join(', '), `Primary keyword "${k}" assigned to ${urls.length} pages`);
    if (k.startsWith('2:') && kw.has(k.slice(2))) {
      const owners = kw.get(k.slice(2));
      const others = urls.filter((u) => !owners.includes(u));
      if (others.length) warn('keyword-overlap', others.join(', '), `Secondary keyword "${k.slice(2)}" is the primary keyword of ${owners.join(', ')}`);
    }
  }
} else err('keyword-map', 'seo/keyword-map.csv', 'Keyword map missing');

/* ------------------------------------------------------------ 18 hierarchy */
for (const p of pages) {
  if (p.headings[0] !== 1) err('heading-order', p.urlPath, 'First heading in <main> is not the H1');
  for (let i = 1; i < p.headings.length; i++) if (p.headings[i] > p.headings[i - 1] + 1) { warn('heading-skip', p.urlPath, `Heading jumps H${p.headings[i - 1]} → H${p.headings[i]}`); break; }
  if (isError(p) || p.urlPath === '/') continue;
  const depth = p.urlPath.split('/').filter(Boolean).length;
  const crumbs = (p.html.match(/<nav aria-label="مسار التنقل"[\s\S]*?<\/nav>/) || [''])[0];
  const items = (crumbs.match(/<li/g) || []).length;
  if (items !== depth + 1) err('breadcrumb-depth', p.urlPath, `Breadcrumb has ${items} items, URL depth implies ${depth + 1}`);
  // parent directory must exist and be linked from the breadcrumb
  if (depth > 1) {
    const parent = '/' + p.urlPath.split('/').filter(Boolean).slice(0, -1).join('/') + '/';
    if (!byPath.has(parent)) err('hierarchy', p.urlPath, `Parent ${parent} does not exist`);
    else if (!crumbs.includes(`href="${parent}"`)) err('hierarchy', p.urlPath, `Breadcrumb does not link to parent ${parent}`);
  }
}

/* ------------------------------------------------------------ extra: duplicate paragraphs & placeholders */
{
  const map = new Map();
  for (const p of indexable) {
    const own = p.main.replace(/<!--shared-->[\s\S]*?<!--\/shared-->/g, '');
    const blocks = new Set([...own.matchAll(/<(p|li|td)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/g)].map((m) => text(m[2])).filter((t) => t.length >= 60));
    for (const b of blocks) { if (!map.has(b)) map.set(b, []); map.get(b).push(p.urlPath); }
  }
  for (const [b, list] of map) if (list.length > 1) warn('duplicate-paragraph', list.join(', '), `Same text on ${list.length} pages: "${b.slice(0, 90)}…"`);
}
for (const p of pages) {
  const visible = text(p.html.split('<body>')[1] || '');
  const hits = (visible.match(/\[TODO[^\]]*\]|TODO_[A-Z_]+/g) || []);
  const hrefHits = (p.html.match(/(?:href|content)="[^"]*TODO[^"]*"/g) || []);
  if (hits.length || hrefHits.length) err('placeholder', p.urlPath, `Placeholder business data on page: ${[...new Set([...hits, ...hrefHits.map((h) => h.slice(0, 60))])].slice(0, 4).join(' ; ')}`);
}
if (/example\.com/.test(SITE)) err('placeholder', 'site.config.js', 'siteUrl is still example.com — canonicals, sitemaps and OG URLs are wrong until replaced');
if (config.business.hasOwnStorage === null) warn('placeholder', 'site.config.js', 'business.hasOwnStorage unknown — confirm storage facility details before launch');

/* ------------------------------------------------------------ report */
const errors = issues.filter((i) => i.level === 'error');
const warnings = issues.filter((i) => i.level === 'warning');
const byCheck = (list) => list.reduce((a, i) => ((a[i.check] = (a[i.check] || 0) + 1), a), {});
const report = {
  generated: new Date().toISOString(), site: SITE, pagesScanned: pages.length, indexablePages: indexable.length,
  summary: { errors: errors.length, warnings: warnings.length, errorsByCheck: byCheck(errors), warningsByCheck: byCheck(warnings) },
  note: 'Automated checks cover technical basics only. They do not prove content quality, search intent match or ranking potential.',
  pages: indexable.map((p) => ({ url: p.urlPath, title: p.title, words: p.words, inboundContextualLinks: inboundMain.get(p.urlPath)?.size ?? 0 })),
  issues,
};
fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'reports', 'seo-audit-report.json'), JSON.stringify(report, null, 2));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const rowsHtml = (list) => list.map((i) => `<tr><td>${esc(i.check)}</td><td dir="ltr">${esc(i.page)}</td><td>${esc(i.msg)}</td></tr>`).join('');
fs.writeFileSync(path.join(ROOT, 'reports', 'seo-audit-report.html'), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>SEO audit — ${esc(SITE)}</title>
<style>body{font:15px/1.5 system-ui,Segoe UI,Tahoma,sans-serif;margin:2rem;color:#1e293b}h1{margin:0}table{border-collapse:collapse;width:100%;margin:1rem 0 2rem}td,th{border:1px solid #cbd5e1;padding:.4rem .6rem;text-align:left;vertical-align:top}th{background:#4f1022;color:#fff}.e{color:#b91c1c}.w{color:#b45309}.ok{color:#15803d}.box{display:inline-block;padding:.6rem 1rem;border-radius:.5rem;background:#f1f5f9;margin-right:.5rem}</style></head><body>
<h1>SEO audit report</h1><p>${esc(report.generated)} · ${esc(SITE)} · ${pages.length} HTML files (${indexable.length} indexable)</p>
<p><span class="box e"><b>${errors.length}</b> errors</span><span class="box w"><b>${warnings.length}</b> warnings</span></p>
<p><em>${esc(report.note)}</em></p>
<h2 class="e">Errors</h2>${errors.length ? `<table><tr><th>Check</th><th>Page</th><th>Detail</th></tr>${rowsHtml(errors)}</table>` : '<p class="ok">None.</p>'}
<h2 class="w">Warnings</h2>${warnings.length ? `<table><tr><th>Check</th><th>Page</th><th>Detail</th></tr>${rowsHtml(warnings)}</table>` : '<p class="ok">None.</p>'}
<h2>Pages</h2><table><tr><th>URL</th><th>Title</th><th>Words in main</th><th>Contextual inbound links</th></tr>${report.pages.map((p) => `<tr><td dir="ltr">${esc(p.url)}</td><td dir="rtl">${esc(p.title)}</td><td>${p.words}</td><td>${p.inboundContextualLinks}</td></tr>`).join('')}</table>
</body></html>`);

console.log(`SEO audit: ${pages.length} files · ${errors.length} errors · ${warnings.length} warnings`);
for (const [k, v] of Object.entries(byCheck(errors))) console.log(`  ✖ ${k}: ${v}`);
for (const [k, v] of Object.entries(byCheck(warnings))) console.log(`  ⚠ ${k}: ${v}`);
console.log('Report: reports/seo-audit-report.html');
process.exitCode = errors.length ? 1 : 0;
