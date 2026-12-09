#!/usr/bin/env node
/**
 * Build-time count check: any hard-coded recipe count in metadata or
 * reader-facing homepage text must equal the number of recipes in the data.
 * The count of record is computed from INITIAL_RECIPES - never typed by hand.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');
const { HOMEPAGE_METADATA } = await import('../src/utils/seoMetadata.js');

const computed = INITIAL_RECIPES.length;
let failed = false;

const COUNT_RES = [
  /\b(\d{2,3})\s+(?:published\s+)?recipes?\b/gi,
  /(\d{2,3})\s+प्रकाशित\s+रेसिपी/g,
];

function scanText(label, text) {
  for (const re of COUNT_RES) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(text)) !== null) {
      const n = parseInt(m[1], 10);
      if (n !== computed) {
        console.error(`COUNT_MISMATCH: ${label} hard-codes "${m[0]}" but the data has ${computed} recipes`);
        failed = true;
      }
    }
  }
}

// Homepage metadata (EN+HI)
for (const lang of ['en', 'hi']) {
  const meta = HOMEPAGE_METADATA?.[lang];
  if (meta) scanText(`HOMEPAGE_METADATA.${lang}`, `${meta.title || ''} ${meta.description || ''} ${meta.ogTitle || ''} ${meta.ogDescription || ''}`);
}

// Static index.html head
scanText('index.html', fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8'));

// Homepage source (non-comment lines only)
const homeLines = fs.readFileSync(path.join(rootDir, 'src/pages/HomePage.jsx'), 'utf8')
  .split('\n')
  .filter((l) => {
    const t = l.trim();
    return !t.startsWith('//') && !t.startsWith('/*') && !t.startsWith('*') && !t.startsWith('{/*');
  })
  .join('\n');
scanText('src/pages/HomePage.jsx', homeLines);

// Committed llms files must list every recipe in the data. They are generated
// at build time (prerender syncs them into public/); a stale committed copy
// once served 59 recipes while the data had 63. Regenerate with
// `npm run build` and commit the regenerated files when this fails.
const dataSlugs = new Set(INITIAL_RECIPES.map((r) => r.slug));
for (const rel of ['public/llms.txt', 'public/llms-full.txt']) {
  const full = path.join(rootDir, rel);
  if (!fs.existsSync(full)) {
    console.error(`LLMS_MISSING: ${rel} does not exist`);
    failed = true;
    continue;
  }
  const listed = new Set([...fs.readFileSync(full, 'utf8').matchAll(/\/recipe\/([a-z0-9-]+)/g)].map((m) => m[1]));
  for (const r of INITIAL_RECIPES) {
    if (!listed.has(r.slug)) {
      console.error(`LLMS_STALE: ${rel} has no entry for recipe "${r.slug}" (run npm run build and commit the regenerated files)`);
      failed = true;
    }
  }
  for (const slug of listed) {
    if (!dataSlugs.has(slug)) {
      console.error(`LLMS_STALE_EXTRA: ${rel} lists unknown recipe "${slug}"`);
      failed = true;
    }
  }
}

if (failed) {
  console.error('\ncheck-count: FAILED');
  process.exit(1);
}
console.log(`check-count: OK (every hard-coded recipe count matches the data: ${computed} recipes)`);
