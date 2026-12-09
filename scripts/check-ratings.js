#!/usr/bin/env node
/**
 * Build-time check: no unverified rating / review / social-proof number is
 * ever rendered, and Recipe JSON-LD only carries aggregateRating when real
 * approved reviews exist.
 *
 * Policy (see src/utils/recipeJsonLd.js):
 *  - Seeded `rating`, `reviews_count`, `reviews`, `cooked_today` fields are NOT
 *    evidence of anything. They were deleted from src/data/initialRecipes.js
 *    and from every homepage/festival fixture, and this script now fails if
 *    they ever reappear in the recipe data.
 *  - A rating may only be shown when it is computed from real, approved user
 *    reviews (RecipeReviewSection / PhotoReviewSection).
 *  - aggregateRating is emitted only with >= 5 approved reviews.
 *  - Testing-process claims ("4-stage kitchen testing", "tested & approved",
 *    trial counts, kitchen-lab narratives) are NOT evidence without documented
 *    records and must never be rendered (Task I). Honest lines that carry a
 *    "[needs real information from the author]" disclosure are exempt.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

let failed = false;

// --- 1. static scan: no rendered seeded metrics ---------------------------
const ALLOWED_FILES = new Set([
  'src/utils/recipeJsonLd.js',            // reads approvedReviews only
  'src/utils/schemaGenerator.modified.js', // unused draft, not imported
  'src/utils/analyticsTracker.js',         // site-speed label, not a recipe rating
  'src/components/RecipeReviewSection.jsx',   // real approved reviews
  'src/components/PhotoReviewSection.jsx',    // real approved photo reviews
  'src/pages/AdminPage.jsx',               // admin review moderation + metrics
  'scripts/check-ratings.js',              // this checker
]);
const FORBIDDEN = [
  { re: /\.rating\b/, label: 'rendered .rating value' },
  { re: /\.reviews_count\b/, label: 'rendered .reviews_count value' },
  { re: /\bcooked_today\b/, label: 'rendered cooked_today claim' },
  { re: /(?:^|[^.\w])reviews\s*\|\|\s*\d/, label: 'fallback review count (reviews || N)' },
  { re: /rating\s*\|\|\s*\d/, label: 'fallback rating (rating || N)' },
  // fabricated social-proof counters ("1,200+ Home Cooks", "10K+ users", ...)
  { re: /\b\d[\d,.]*\s*[KkMm]?\+?\s*(?:Home Cooks|Home Chefs|Indian Families|Families Trust|families trust|users|cooks)\b/,
    label: 'fabricated social-proof counter' },
  // unverified testing-process claims (Task I) - may only return with documented
  // evidence (per-recipe test counts / dates), never as a bare narrative.
  { re: /4-Stage Kitchen (Testing|Verification)/i, label: 'unverified 4-stage testing claim' },
  { re: /4-स्तरीय पाक परीक्षण/, label: 'unverified 4-stage testing claim (HI)' },
  { re: /4-चरणीय (रसोई|संपादकीय|पाक परीक्षण)/, label: 'unverified 4-stage process claim (HI)' },
  { re: /undergoes this rigorous 4-step testing/, label: 'unverified 4-step testing claim' },
  { re: /ककराला किचन लैब/, label: 'unverified kitchen-lab claim' },
  { re: /Tested and approved for home kitchens/, label: 'unverified tested-and-approved claim' },
  { re: /multi-round kitchen trials/i, label: 'unverified multi-round trials claim' },
  { re: /dozens of kitchen trials/i, label: 'unverified trial-count claim' },
  { re: /Utensil Trials/, label: 'unverified utensil-trials claim' },
  { re: /कम से कम तीन बार अलग-अलग आंच पर बनाकर/, label: 'unverified three-times cooking claim' },
  { re: /तीन बार पकाने का परीक्षण/, label: 'unverified three-times test claim' },
  { re: /घंटों की मेहनत, स्वाद परीक्षण/, label: 'unverified taste-testing claim' },
  { re: /We conduct our recipe development inside/, label: 'unverified recipe-development claim' },
  { re: /Home-Kitchen Tested Recipes/, label: 'unverified home-kitchen tested claim' },
  { re: /Home-kitchen tested Indian recipes/, label: 'unverified home-kitchen tested claim' },
  { re: /Tested in real kitchens/, label: 'unverified tested-in claim' },
  { re: /Cooking times are tested in our home kitchen/, label: 'unverified tested-times claim' },
];

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist') continue;
      walk(full, out);
    } else if (/\.(js|jsx|mjs|ts|tsx)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

const srcDir = path.join(rootDir, 'src');
for (const file of walk(srcDir)) {
  const rel = path.relative(rootDir, file).split(path.sep).join('/');
  if (ALLOWED_FILES.has(rel)) continue;
  fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('*') || trimmed.startsWith('//') || trimmed.startsWith('/*')) return;
    for (const { re, label } of FORBIDDEN) {
      if (re.test(line)) {
        // Admin-only tooling shows seeded demo counters for layout purposes;
        // they are never user-facing (tracked as a TODO in content/changes.csv).
        if (label === 'fabricated social-proof counter' && rel.startsWith('src/pages/Admin')) continue;
        // Honest disclosures ("... [needs real information from the author]")
        // may mention testing; only bare narrative claims are banned.
        if (/testing|tested|trial|kitchen-lab|recipe-development/.test(label) && (line.includes('[needs') || line.includes('[लेखक'))) continue;
        console.error(`UNVERIFIED_METRIC: ${rel}:${i + 1} uses ${label}: ${trimmed.slice(0, 110)}`);
        failed = true;
      }
    }
  });
}

// --- 1b. prerendered static pages must not resurrect the testing narrative -
{
  const rel = 'scripts/prerender-seo.mjs';
  const prePath = path.join(rootDir, 'scripts', 'prerender-seo.mjs');
  fs.readFileSync(prePath, 'utf8').split('\n').forEach((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('*') || trimmed.startsWith('//')) return;
    for (const { re, label } of FORBIDDEN) {
      if (!re.test(line)) continue;
      if (/testing|tested|trial|kitchen-lab|recipe-development/.test(label) && (line.includes('[needs') || line.includes('[लेखक'))) continue;
      if (/4-Stage|4-स्तरीय|4-चरणीय|trials|Trials|tested|Tested|तीन बार|किचन लैब/.test(line) || /testing|tested|trial/.test(label)) {
        console.error(`UNVERIFIED_METRIC: ${rel}:${i + 1} uses ${label}: ${trimmed.slice(0, 110)}`);
        failed = true;
      }
    }
  });
}

// --- 2. JSON-LD: aggregateRating only from real approved reviews ----------
const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');
const { buildRecipeJsonLd } = await import('../src/utils/recipeJsonLd.js');

// --- 2a. recipe data must not carry seeded rating fields ------------------
for (const r of INITIAL_RECIPES) {
  for (const field of ['rating', 'reviews_count', 'reviews', 'cooked_today']) {
    if (field in r) {
      console.error(`SEEDED_RATING_FIELD: recipe "${r.slug}" carries "${field}" in src/data/initialRecipes.js - delete it (ratings come only from approved reviews)`);
      failed = true;
    }
  }
}

const sample = INITIAL_RECIPES[0];
const makeReviews = (n) =>
  Array.from({ length: n }, (_, i) => ({
    status: 'approved', name: `Cook ${i + 1}`, rating: 5, comment: 'Tasty', createdAt: '2026-01-01',
  }));

const without = buildRecipeJsonLd(sample, { lang: 'en', servings: 4 });
if (without?.aggregateRating) {
  console.error(`JSONLD_RATING_LEAK: aggregateRating emitted with 0 approved reviews for ${sample.slug}`);
  failed = true;
}

const withFew = buildRecipeJsonLd(sample, { lang: 'en', servings: 4, approvedReviews: makeReviews(3) });
if (withFew?.aggregateRating) {
  console.error(`JSONLD_RATING_LEAK: aggregateRating emitted with only 3 approved reviews for ${sample.slug}`);
  failed = true;
}

const withMany = buildRecipeJsonLd(sample, { lang: 'en', servings: 4, approvedReviews: makeReviews(6) });
if (!withMany?.aggregateRating) {
  console.error(`JSONLD_RATING_MISSING: no aggregateRating with 6 approved reviews for ${sample.slug}`);
  failed = true;
} else if (typeof withMany.aggregateRating.ratingValue !== 'number' || withMany.aggregateRating.reviewCount !== 6) {
  console.error(`JSONLD_RATING_INVALID: ${JSON.stringify(withMany.aggregateRating)}`);
  failed = true;
}

// seeded fields must never leak into the schema
const seeded = buildRecipeJsonLd(sample, { lang: 'en', servings: 4 });
if (seeded && ('rating' in seeded || 'reviewsCount' in seeded || 'reviews_count' in seeded)) {
  console.error(`JSONLD_SEED_LEAK: seeded rating/reviews field found in schema for ${sample.slug}`);
  failed = true;
}

if (failed) {
  console.error('\ncheck-ratings: FAILED');
  process.exit(1);
}
console.log(`check-ratings: OK (${INITIAL_RECIPES.length} recipes free of seeded rating fields; no unverified ratings rendered; JSON-LD rating policy holds)`);
