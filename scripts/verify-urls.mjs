#!/usr/bin/env node
/**
 * Verify sitemap URLs: status 200, https, www.zaayka.in, no query, canonical/hreflang sanity.
 * Usage: node scripts/verify-urls.mjs [baseUrl]
 * Default baseUrl checks local dist files by mapping URLs to dist paths (offline-ish check).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.resolve(rootDir, 'public');
const distDir = path.resolve(rootDir, 'dist');

const CANON_HOST = 'https://www.zaayka.in';

function extractLocs(xml) {
  const locs = [];
  const re = /<loc>([^<]+)<\/loc>/g;
  let m;
  while ((m = re.exec(xml)) !== null) locs.push(m[1].trim());
  return locs;
}

function readSitemaps() {
  const urls = new Set();
  const indexPath = path.join(publicDir, 'sitemap.xml');
  if (!fs.existsSync(indexPath)) {
    console.error('No public/sitemap.xml found');
    process.exit(1);
  }
  const index = fs.readFileSync(indexPath, 'utf8');
  // If index, follow children
  if (index.includes('<sitemapindex')) {
    const childFiles = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
    for (const cf of childFiles) {
      const fname = cf.replace(CANON_HOST + '/', '');
      const fp = path.join(publicDir, fname);
      if (fs.existsSync(fp)) {
        const xml = fs.readFileSync(fp, 'utf8');
        extractLocs(xml).forEach(u => urls.add(u));
      } else {
        console.warn('Missing sitemap file:', fp);
      }
    }
  } else {
    extractLocs(index).forEach(u => urls.add(u));
  }
  return [...urls].sort();
}

function urlToDistFile(url) {
  try {
    const u = new URL(url);
    if (u.origin !== 'https://www.zaayka.in') return null;
    let p = u.pathname;
    if (p === '/' || p === '') return path.join(distDir, 'index.html');
    // try path/index.html
    const idx = path.join(distDir, p.replace(/^\//, ''), 'index.html');
    if (fs.existsSync(idx)) return idx;
    // try path.html
    const html = path.join(distDir, p.replace(/^\//, '') + '.html');
    if (fs.existsSync(html)) return html;
    return null;
  } catch {
    return null;
  }
}

const urls = readSitemaps();
console.log(`Checking ${urls.length} URLs from sitemaps (offline dist check)...\n`);
let failures = 0;
for (const url of urls) {
  const issues = [];
  if (!url.startsWith('https://www.zaayka.in/')) issues.push('bad-host-or-scheme');
  if (url.includes('?')) issues.push('has-query');
  if (url !== 'https://www.zaayka.in/' && url.endsWith('/')) issues.push('trailing-slash');
  const file = urlToDistFile(url);
  if (!file) {
    issues.push('no-dist-file');
  } else {
    const html = fs.readFileSync(file, 'utf8');
    // canonical
    const canonMatch = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"[^>]*>/i);
    const canon = canonMatch ? canonMatch[1] : null;
    if (!canon) issues.push('missing-canonical');
    else if (canon !== url && !(url === 'https://www.zaayka.in/' && canon === 'https://www.zaayka.in/')) issues.push(`canonical-mismatch:${canon}`);
    // hreflang for hi pages
    if (url.includes('/hi/')) {
      if (!html.includes('hreflang="hi-IN"') || !html.includes('hreflang="en-IN"') || !html.includes('hreflang="x-default"')) {
        issues.push('missing-hreflang-set');
      }
    }
    // robots noindex check (should not be noindex for sitemap URLs)
    if (/name="robots"[^>]*content="[^"]*noindex/i.test(html)) issues.push('is-noindex');
  }
  if (issues.length > 0) {
    failures++;
    console.log(`FAIL ${url}: ${issues.join(', ')}`);
  }
}
console.log(`\nDone. Failures: ${failures}/${urls.length}`);
process.exit(failures > 0 ? 1 : 0);
