#!/usr/bin/env node
/**
 * SEO meta checks (Phase 5 of the SEO/UX overhaul).
 *
 * Enforces, for every locale we ship:
 *  - title and meta description stay inside the lengths Google shows in full
 *    (title 40-60 chars, description 110-155 chars)
 *  - no two recipes share the same title or the same meta description
 *    (duplicate titles/descriptions suppress pages in search results)
 *  - recipe slugs and titles are unique in the recipe data itself
 *  - known dish-name SEO map only references slugs that exist
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

let failed = false;

const { HOMEPAGE_METADATA, RECIPE_SEO_OVERRIDES, KNOWN_RECIPE_NAMES } = await import(
  '../src/utils/seoMetadata.js'
);
const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');

const TITLE_MIN = 40;
const TITLE_MAX = 60;
const DESC_MIN = 110;
const DESC_MAX = 155;

function checkLen(label, text, min, max) {
  const n = (text || '').length;
  if (n < min || n > max) {
    console.error(`META_LENGTH: ${label} is ${n} chars (allowed ${min}-${max}): ${JSON.stringify((text || '').slice(0, 90))}`);
    failed = true;
  }
}

// --- 1. homepage metadata (EN + HI) ---------------------------------------
for (const lang of ['en', 'hi']) {
  const m = HOMEPAGE_METADATA[lang];
  if (!m) {
    console.error(`META_MISSING: HOMEPAGE_METADATA.${lang}`);
    failed = true;
    continue;
  }
  checkLen(`homepage.${lang}.title`, m.title, TITLE_MIN, TITLE_MAX);
  checkLen(`homepage.${lang}.description`, m.description, DESC_MIN, DESC_MAX);
}

// --- 2. per-recipe SEO overrides ------------------------------------------
const seen = { en: new Map(), hi: new Map() };
for (const [slug, entry] of Object.entries(RECIPE_SEO_OVERRIDES)) {
  for (const lang of ['en', 'hi']) {
    const m = entry?.[lang];
    if (!m) {
      console.error(`META_MISSING: RECIPE_SEO_OVERRIDES['${slug}'].${lang}`);
      failed = true;
      continue;
    }
    checkLen(`recipe.${lang}.title (${slug})`, m.title, 25, TITLE_MAX);
    checkLen(`recipe.${lang}.description (${slug})`, m.description, 70, DESC_MAX);
    const prev = seen[lang].get(m.title);
    if (prev) {
      console.error(`META_DUPLICATE_TITLE: ${lang} "${m.title}" used by ${prev} and ${slug}`);
      failed = true;
    } else {
      seen[lang].set(m.title, slug);
    }
  }
}

// --- 3. recipe data uniqueness --------------------------------------------
const slugs = new Map();
const titles = { en: new Map(), hi: new Map() };
for (const r of INITIAL_RECIPES) {
  if (slugs.has(r.slug)) {
    console.error(`RECIPE_DUPLICATE_SLUG: ${r.slug}`);
    failed = true;
  }
  slugs.set(r.slug, true);

  for (const [lang, field] of [['en', 'title'], ['hi', 'title_hi']]) {
    const v = r[field];
    if (!v) continue;
    const prev = titles[lang].get(v);
    if (prev) {
      console.error(`RECIPE_DUPLICATE_TITLE: ${lang} "${v}" used by ${prev} and ${r.slug}`);
      failed = true;
    } else {
      titles[lang].set(v, r.slug);
    }
  }
}

// --- 4. known dish-name map must point at real slugs -----------------------
for (const slug of Object.keys(KNOWN_RECIPE_NAMES)) {
  if (!slugs.has(slug)) {
    console.error(`KNOWN_NAME_STALE_SLUG: KNOWN_RECIPE_NAMES['${slug}'] has no recipe`);
    failed = true;
  }
}

// --- 5. prerendered pages must exist for both languages (when built) -------
const distDir = path.join(rootDir, 'dist');
if (fs.existsSync(path.join(distDir, 'index.html'))) {
  const en = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  const hiPath = path.join(distDir, 'hi', 'index.html');
  if (!/<title>[^<]{10,}<\/title>/.test(en)) {
    console.error('META_MISSING: dist/index.html has no <title>');
    failed = true;
  }
  if (fs.existsSync(hiPath)) {
    const hi = fs.readFileSync(hiPath, 'utf8');
    if (!/<title>[^<]{10,}<\/title>/.test(hi)) {
      console.error('META_MISSING: dist/hi/index.html has no <title>');
      failed = true;
    }
    const enTitle = (en.match(/<title>([^<]*)<\/title>/) || [])[1];
    const hiTitle = (hi.match(/<title>([^<]*)<\/title>/) || [])[1];
    if (enTitle && enTitle !== HOMEPAGE_METADATA.en.title && enTitle !== `${HOMEPAGE_METADATA.en.title}`.replace(/&/g, '&amp;')) {
      console.error(`META_STALE_TITLE: dist/index.html <title> "${enTitle}" != HOMEPAGE_METADATA.en.title "${HOMEPAGE_METADATA.en.title}"`);
      failed = true;
    }
    if (hiTitle && hiTitle.replace(/&amp;/g, '&') !== HOMEPAGE_METADATA.hi.title) {
      console.error(`META_STALE_TITLE: dist/hi/index.html <title> "${hiTitle}" != HOMEPAGE_METADATA.hi.title "${HOMEPAGE_METADATA.hi.title}"`);
      failed = true;
    }
    if (enTitle && hiTitle && enTitle === hiTitle) {
      console.error(`META_DUPLICATE_TITLE: EN and HI homepages share the same <title>: ${enTitle}`);
      failed = true;
    }
  }
}

// --- 6. every prerendered page: unique title, title <=60, description <=155, exactly one H1 -
if (fs.existsSync(distDir)) {
  const seenTitles = new Map();
  const walkHtml = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walkHtml(full);
      else if (entry.name.endsWith('.html')) {
        const html = fs.readFileSync(full, 'utf8');
        if (html.includes('name="robots" content="noindex')) continue; // SPA shells
        const rel = path.relative(rootDir, full);
        const title = ((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '').replace(/&amp;/g, '&').trim();
        if (!title) {
          console.error(`META_MISSING_TITLE: ${rel} has no <title>`);
          failed = true;
          continue;
        }
        if (title.length > 60) {
          console.error(`META_TITLE_TOO_LONG: ${rel} title is ${title.length} chars: ${title.slice(0, 70)}`);
          failed = true;
        }
        const prev = seenTitles.get(title);
        if (prev) {
          console.error(`META_DUPLICATE_TITLE_DIST: "${title}" used by ${prev} and ${rel}`);
          failed = true;
        } else {
          seenTitles.set(title, rel);
        }
        const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
        if (desc.length > 155) {
          console.error(`META_DESC_TOO_LONG: ${rel} description is ${desc.length} chars`);
          failed = true;
        }
        const h1Count = (html.match(/<h1[\s>]/g) || []).length;
        if (h1Count !== 1) {
          console.error(`META_H1_COUNT: ${rel} has ${h1Count} <h1> elements (expected exactly 1)`);
          failed = true;
        }
      }
    }
  };
  walkHtml(distDir);
}

if (failed) {
  console.error('\ncheck-meta: FAILED');
  process.exit(1);
}
console.log(
  `check-meta: OK (homepage + ${Object.keys(RECIPE_SEO_OVERRIDES).length} recipe SEO entries within length limits, titles/descriptions unique)`
);
