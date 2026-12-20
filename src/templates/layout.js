const C = require('./components.js');

/**
 * Full HTML document.
 * page: { path, title, description, body, crumbs?, schema?: [nodes], robots?, ogType?, ogImage?, noIndex? }
 */
function layout(page) {
  const { esc, abs, config, SITE } = C;
  const canonical = abs(page.path);
  const robots = page.noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1';
  const ogImage = page.ogImage || `${SITE}/assets/images/general/og-default.png`;

  const graph = [C.websiteNode(), C.businessNode()];
  if (!page.noIndex) {
    graph.push({
      '@type': page.webPageType || 'WebPage', '@id': `${canonical}#webpage`, url: canonical, name: page.title,
      description: page.description, inLanguage: 'ar-SA', isPartOf: { '@id': `${SITE}/#website` },
      ...(page.crumbs && page.crumbs.length > 1 ? { breadcrumb: { '@id': `${canonical}#breadcrumb` } } : {}),
      ...(page.updated ? { dateModified: page.updated } : {}),
    });
    if (page.crumbs && page.crumbs.length > 1) graph.push(C.breadcrumbNode(page.crumbs));
  }
  (page.schema || []).forEach((n) => graph.push(n));
  const jsonld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');

  const t = config.tracking;
  const verification = t.googleSiteVerification ? `\n<meta name="google-site-verification" content="${esc(t.googleSiteVerification)}">` : '';

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="robots" content="${robots}">
${page.noIndex ? '' : `<link rel="canonical" href="${canonical}">\n`}<meta name="theme-color" content="#4f1022">${verification}
<link rel="preload" href="/assets/fonts/cairo-arabic-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/cairo-arabic-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/output.css?v=${C.config.__buildHash || '1'}">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/images/logo/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:locale" content="ar_SA">
<meta property="og:site_name" content="${esc(C.B.name)}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${ogImage}">
<script type="application/ld+json">${jsonld}</script>
<script src="/assets/js/config.js?v=${C.config.__buildHash || '1'}" defer></script>
<script src="/assets/js/main.js?v=${C.config.__buildHash || '1'}" defer></script>
<script src="https://panel.deraalharam.com/t.js" data-site="d2d69e5ed20dc6a7" async></script>
</head>
<body>
${C.header(page.path)}
<main id="main">
${page.body}
</main>
${C.footer()}
</body>
</html>
`;
}

module.exports = { layout };
