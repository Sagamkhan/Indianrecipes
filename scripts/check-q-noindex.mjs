#!/usr/bin/env node
/**
 * Server-level noindex guard for query-string URLs (?q= / ?search=).
 *
 * The site is statically prerendered: /recipes and /recipes?q=x serve the
 * SAME HTML bytes, so a meta noindex for query URLs can only be applied
 * client-side (SEOHead.jsx) - crawlers that fetch the raw HTML would see
 * index,follow. The crawler-visible signal therefore has to be an HTTP
 * header, which vercel.json can attach conditionally on the query string:
 *
 *   X-Robots-Tag: noindex, nofollow   when ?q= or ?search= is present
 *
 * robots.txt must NOT disallow these URLs: a robots.txt block prevents the
 * crawler from fetching them at all, so it could never read the noindex
 * header (Google guidance: noindex, not robots.txt, to drop a URL).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

let failed = false;
const fail = (msg) => {
  console.error(`Q_NOINDEX_FAIL: ${msg}`);
  failed = true;
};

const cfg = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'));
for (const key of ['q', 'search']) {
  const ok = (cfg.headers || []).some(
    (h) =>
      (h.has || []).some((c) => c.type === 'query' && c.key === key) &&
      (h.headers || []).some(
        (x) => x.key.toLowerCase() === 'x-robots-tag' && /noindex/i.test(x.value || '')
      )
  );
  if (!ok) {
    fail(`vercel.json has no X-Robots-Tag noindex rule gated on query param "${key}"`);
  }
}

const robots = fs.readFileSync(path.join(rootDir, 'public', 'robots.txt'), 'utf8');
const disallowsQ = robots
  .split('\n')
  .some((l) => {
    const t = l.trim();
    if (!t || t.startsWith('#')) return false;
    return /^Disallow:\s*\/\*\?q=/.test(t);
  });
if (disallowsQ) {
  fail('public/robots.txt disallows /*?q= - crawlers could never fetch those URLs to see the noindex header');
}

if (!failed) {
  console.log('check-q-noindex: OK (X-Robots-Tag noindex for ?q= and ?search=, robots.txt keeps them crawlable)');
}
process.exit(failed ? 1 : 0);
