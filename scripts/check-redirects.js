#!/usr/bin/env node
/**
 * Build-time redirect check:
 *  - every 301 in public/_redirects has its EN<->HI counterpart pair
 *  - /recipe/* targets point at recipes that exist in the data
 *  - /category/* targets point at canonical category slugs
 *  - the retired category slugs from the canonicalization pass are present
 *    in BOTH public/_redirects and vercel.json
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');
const recipeSlugs = new Set(INITIAL_RECIPES.map((r) => r.slug));

const CANONICAL_CATEGORIES = new Set([
  'biryani-rice-dishes-recipes',
  'paneer-recipes',
  'vrat-fasting-recipes',
  'dal-lentil-recipes',
  'street-food-chaat',
  'mithai-sweets-recipes',
  'dal-sabzi-recipes',
  'south-indian-recipes',
  'north-indian-recipes',
  'mughlai-recipes',
  'non-veg-curries-recipes',
]);

let failed = false;

// --- parse public/_redirects ----------------------------------------------
const redirectsText = fs.readFileSync(path.join(rootDir, 'public/_redirects'), 'utf8');
const rules = [];
for (const raw of redirectsText.split('\n')) {
  const line = raw.trim();
  if (!line || line.startsWith('#')) continue;
  const parts = line.split(/\s+/);
  if (parts.length < 2) continue;
  rules.push({ source: parts[0], target: parts[1], code: parts[2] || '' });
}
const is301 = (r) => r.code.startsWith('301');
const bySource = new Map(rules.filter(is301).map((r) => [r.source, r]));

function counterpart(source) {
  if (source === '/') return '/hi';
  if (source === '/hi') return '/';
  return source.startsWith('/hi/') ? source.slice(3) : `/hi${source}`;
}
function expectedPairTarget(source, target) {
  if (/\.[a-z0-9]+$/i.test(target)) return target; // language-neutral file targets (/sitemap.xml etc.)
  const clean = target.replace(/^\/hi/, '') || '/';
  return source.startsWith('/hi') ? clean : `/hi${clean === '/' ? '' : clean}`;
}

for (const r of rules.filter(is301)) {
  if (r.source.includes('://')) continue; // protocol/host canonicalization, not a page pair
  if (r.source.startsWith('/hi/hi')) continue; // double-prefix correction rule
  if (/\.[a-z0-9]+$/i.test(r.source)) continue; // language-neutral file redirects (/sitemap-pages.xml etc.)
  const pair = bySource.get(counterpart(r.source));
  if (!pair) {
    console.error(`REDIRECT_UNPAIRED: ${r.source} (${r.code}) has no EN/HI counterpart`);
    failed = true;
    continue;
  }
  if (pair.target !== expectedPairTarget(r.source, r.target)) {
    console.error(`REDIRECT_PAIR_TARGET_MISMATCH: ${r.source} -> ${r.target} but counterpart is ${pair.source} -> ${pair.target}`);
    failed = true;
  }
  const targetPath = r.target.replace(/^\/hi/, '');
  if (targetPath.startsWith('/recipe/')) {
    const slug = targetPath.replace('/recipe/', '');
    if (!recipeSlugs.has(slug)) {
      console.error(`REDIRECT_TARGET_MISSING_RECIPE: ${r.source} -> ${r.target} (no such recipe slug)`);
      failed = true;
    }
  }
  if (targetPath.startsWith('/category/')) {
    const slug = targetPath.replace('/category/', '').replace(/\/$/, '');
    if (!CANONICAL_CATEGORIES.has(slug)) {
      console.error(`REDIRECT_TARGET_NONCANONICAL_CATEGORY: ${r.source} -> ${r.target} (category "${slug}" is not canonical)`);
      failed = true;
    }
  }
}

// --- required retired slugs (canonicalization pass, Task B5) ---------------
const REQUIRED_RETIRED = [
  '/category/paneer-curries-recipes',
  '/category/paneer-curries',
  '/category/street-food-snacks-recipes',
  '/category/street-food-snacks',
  '/category/north-indian',
  '/category/street-food-chaat-recipes',
  '/category/gujarati',
  '/recipe/gujiya',
  '/recipe/holi-gujiya',
  '/category/paneer', '/category/biryani-rice-dishes', '/category/dal-lentil',
  '/category/mithai-sweets', '/category/dal-sabzi', '/category/south-indian',
  '/category/mughlai', '/category/non-veg-curries', '/category/vrat-fasting',
  '/festival/diwali', '/festival/eid', '/festival/holi', '/festival/ganesh-chaturthi',
  '/festival/navratri-durga-puja', '/festival/pongal-makar-sankranti', '/festival/onam',
  // Kami #9: /dashboard retired (unlinked duplicate of /profile) -> /profile
  '/dashboard', '/hi/dashboard',
];
for (const src of REQUIRED_RETIRED) {
  if (!bySource.has(src)) {
    console.error(`REDIRECT_MISSING: ${src} has no 301 in public/_redirects`);
    failed = true;
  }
}

// --- vercel.json mirrors the category canonicalization ----------------------
const vercel = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'));
const vercelSources = new Set((vercel.redirects || []).map((r) => r.source));
// Every path-only 301 in _redirects must also exist in vercel.json (production
// is Vercel, which ignores _redirects) - no alias may live in only one file.
for (const r of rules.filter(is301)) {
  if (r.source.includes('://') || r.source.includes(':')) continue;
  if (!vercelSources.has(r.source)) {
    console.error(`VERCEL_REDIRECT_MISSING: ${r.source} is in public/_redirects but not in vercel.json`);
    failed = true;
  }
}
for (const src of REQUIRED_RETIRED.filter((x) => x.startsWith('/category/'))) {
  if (!vercelSources.has(src)) {
    console.error(`VERCEL_REDIRECT_MISSING: ${src} has no entry in vercel.json redirects`);
    failed = true;
  }
}

// No redirect may shadow a live recipe page (a stale alias rule would send
// readers to a different dish even though the real recipe now exists).
for (const r of rules.filter(is301)) {
  const m = r.source.match(/^\/(?:hi\/)?recipe\/([a-z0-9-]+)$/);
  if (m && recipeSlugs.has(m[1])) {
    console.error(`REDIRECT_SHADOWS_RECIPE: ${r.source} redirects to ${r.target} but recipe "${m[1]}" exists`);
    failed = true;
  }
}
for (const r of vercel.redirects || []) {
  const m = String(r.source || '').match(/^\/(?:hi\/)?recipe\/([a-z0-9-]+)$/);
  if (m && recipeSlugs.has(m[1])) {
    console.error(`VERCEL_REDIRECT_SHADOWS_RECIPE: ${r.source} redirects to ${r.destination} but recipe "${m[1]}" exists`);
    failed = true;
  }
}

if (failed) {
  console.error('\ncheck-redirects: FAILED');
  process.exit(1);
}
console.log(`check-redirects: OK (${bySource.size} paired 301s, targets exist, required retired slugs present in _redirects + vercel.json)`);
