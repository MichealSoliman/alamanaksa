/**
 * Merges expansion content ({ [slug]: { sections, faqs } }) into a list of page entries.
 * A section with `at: n` is inserted before the page's ORIGINAL section n; others are appended.
 * Throws on unknown slugs so a typo can never silently drop content.
 */
module.exports = function merge(pages, expansions) {
  const bySlug = new Map(pages.map((p) => [p.slug, p]));
  for (const [slug, extra] of Object.entries(expansions)) {
    const page = bySlug.get(slug);
    if (!page) throw new Error(`expansions: unknown slug "${slug}"`);
    const orig = page.sections || [];
    const add = extra.sections || [];
    const out = [];
    orig.forEach((s, i) => {
      add.filter((x) => x.at === i).forEach((x) => out.push(strip(x)));
      out.push(s);
    });
    add.filter((x) => x.at === undefined || x.at >= orig.length).forEach((x) => out.push(strip(x)));
    page.sections = out;
    if (extra.faqs) page.faqs = [...(page.faqs || []), ...extra.faqs];
  }
  return pages;
};

function strip({ at, ...s }) { return s; }
