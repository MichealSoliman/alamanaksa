/**
 * The production site is generated directly into the project root (same layout as the
 * other company sites: index.html, about/, services/, assets/, .htaccess ... next to package.json).
 * This list is the single source of truth for what the build owns and may delete/regenerate.
 * Source files live in src/ — never edit generated files by hand.
 */
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');

// Top-level folders produced by the build (page sections + compiled assets).
const GENERATED_DIRS = [
  'about', 'contact', 'faq', 'privacy-policy', 'terms-and-conditions',
  'services', 'areas', 'cities', 'blog',
  'prices', 'best-moving-company-riyadh', 'cheapest-moving-company-riyadh',
  'assets', '.well-known',
];

// Root-level files produced by the build.
const GENERATED_FILES = [
  'index.html', '404.html', '500.html', '.htaccess', 'robots.txt', 'sitemap.xml',
  // legacy split sitemaps — no longer generated, listed only so the build deletes old copies
  'sitemap-index.xml',
  'sitemap-pages.xml', 'sitemap-services.xml', 'sitemap-neighborhoods.xml', 'sitemap-intercity.xml', 'sitemap-blog.xml',
  'humans.txt', 'llms.txt', 'security.txt', 'ads.txt', 'site.webmanifest', 'browserconfig.xml', 'favicon.ico', 'favicon.svg',
];

// Page-section folders that contain HTML (everything in GENERATED_DIRS except assets/.well-known).
const PAGE_DIRS = GENERATED_DIRS.filter((d) => !['assets', '.well-known'].includes(d));

// Development-only folders/files that must never be served (blocked in .htaccess).
// old folder names (renamed to areas/ and cities/) — removed on build if present
const LEGACY_DIRS = ['neighborhoods', 'intercity-moving', 'dist'];

const PRIVATE_DIRS = ['src', 'scripts', 'node_modules', 'seo', 'docs', 'reports', 'dist'];

module.exports = { ROOT, LEGACY_DIRS, GENERATED_DIRS, GENERATED_FILES, PAGE_DIRS, PRIVATE_DIRS };
