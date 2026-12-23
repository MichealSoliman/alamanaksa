/**
 * Notify IndexNow engines (Bing, Yandex, Seznam, Naver...) about changed URLs.
 * Run AFTER the files are live on the server (the engine fetches <key>.txt to verify).
 *
 *   node scripts/indexnow.js /prices/ /services/apartment-moving/   # specific paths or full URLs
 *   node scripts/indexnow.js --all                                  # every URL in sitemap.xml
 *
 * The key is read from .indexnow-key (created by the build) and is never printed.
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const config = require('../site.config.js');

const ROOT = path.resolve(__dirname, '..');
const SITE = config.siteUrl.replace(/\/$/, '');
const host = new URL(SITE).host;
const key = fs.readFileSync(path.join(ROOT, '.indexnow-key'), 'utf8').trim();

let args = process.argv.slice(2);
let urls;
if (args.includes('--all')) {
  const xml = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
} else {
  urls = args.map((a) => (a.startsWith('http') ? a : SITE + (a.startsWith('/') ? a : '/' + a)));
}
urls = [...new Set(urls)].filter((u) => new URL(u).host === host);
if (!urls.length) { console.error('No URLs. Pass paths or --all.'); process.exit(1); }

const body = JSON.stringify({ host, key, keyLocation: `${SITE}/${key}.txt`, urlList: urls.slice(0, 10000) });
const req = https.request('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(body) },
}, (res) => {
  let out = '';
  res.on('data', (d) => (out += d));
  res.on('end', () => {
    // 200 = accepted, 202 = accepted (key validation pending), 403 = key file not found/invalid, 422 = URL/host mismatch
    console.log(`IndexNow: HTTP ${res.statusCode} for ${urls.length} URL(s)`);
    if (res.statusCode >= 300) { console.log(out.slice(0, 300).replaceAll(key, '<key>')); process.exit(1); }
  });
});
req.on('error', (e) => { console.error('IndexNow request failed:', e.message); process.exit(1); });
req.end(body);
