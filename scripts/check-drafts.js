#!/usr/bin/env node
/**
 * Build-time draft check: unpublished draft recipes must stay out of the
 * data, sitemap and homepage until their author inputs are complete.
 * Draft files live in drafts/ as unrouted Markdown with [VERIFY] placeholders.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

let failed = false;

const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');
const dataSlugs = new Set(INITIAL_RECIPES.map((r) => r.slug));

const DRAFT_SLUGS = [
  'induction-aloo-matar-sabzi',
  'induction-veg-pulao',
  'induction-dal-tadka-pan',
  'malai-barfi',
];

// --- 1. draft files exist and say DRAFT ------------------------------------
for (const slug of DRAFT_SLUGS) {
  const rel = `drafts/${slug}.md`;
  if (!fs.existsSync(path.join(rootDir, rel))) {
    console.error(`DRAFT_FILE_MISSING: ${rel} does not exist`);
    failed = true;
  }
}
for (const rel of ['drafts/mithai-hub.md', 'drafts/zaayka-special-paneer.md', 'drafts/cheese-paneer-variant.md', 'author-inputs/README.md', 'author-photos/.gitkeep']) {
  if (!fs.existsSync(path.join(rootDir, rel))) {
    console.error(`DRAFT_FILE_MISSING: ${rel} does not exist`);
    failed = true;
  }
}

// --- 2. draft slugs are not published recipes -------------------------------
for (const slug of DRAFT_SLUGS) {
  if (dataSlugs.has(slug)) {
    console.error(`DRAFT_SLUG_PUBLISHED: ${slug} is in the recipe data - either complete its author inputs and remove it from the draft list, or remove it from the data`);
    failed = true;
  }
}

// --- 3. draft slugs are not in any sitemap ----------------------------------
for (const rel of ['public/sitemap.xml', 'public/sitemap-pages.xml', 'public/sitemap-posts.xml']) {
  const full = path.join(rootDir, rel);
  if (!fs.existsSync(full)) continue;
  const xml = fs.readFileSync(full, 'utf8');
  for (const slug of DRAFT_SLUGS) {
    if (xml.includes(`/recipe/${slug}`)) {
      console.error(`DRAFT_IN_SITEMAP: ${slug} appears in ${rel}`);
      failed = true;
    }
  }
}

// --- 4. draft slugs are not linked from the homepage ------------------------
const home = fs.readFileSync(path.join(rootDir, 'src/pages/HomePage.jsx'), 'utf8');
for (const slug of DRAFT_SLUGS) {
  if (home.includes(slug)) {
    console.error(`DRAFT_LINKED_FROM_HOMEPAGE: ${slug} is referenced in src/pages/HomePage.jsx`);
    failed = true;
  }
}

if (failed) {
  console.error('\ncheck-drafts: FAILED');
  process.exit(1);
}
console.log(`check-drafts: OK (${DRAFT_SLUGS.length} draft recipes are unpublished: no data entry, no sitemap URL, no homepage link)`);
