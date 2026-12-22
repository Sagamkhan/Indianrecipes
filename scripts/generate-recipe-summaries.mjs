#!/usr/bin/env node
/**
 * Generates src/data/recipeSummaries.js — lightweight per-recipe summaries
 * (scalar/card fields only, NO ingredients/steps/articles) so list surfaces
 * and the homepage don't download the full ~1MB recipe-data chunk upfront
 * (Kami #10, mobile speed). The full data still loads in the background via
 * RecipeContext.ensureRecipes().
 *
 * Run after editing src/data/initialRecipes.js:
 *   node scripts/generate-recipe-summaries.mjs
 * Sync is enforced by scripts/check-count.js (SUMMARY_STALE).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const rootDir = path.resolve(path.dirname(__filename), '..');

const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');

const SUMMARY_FIELDS = [
  'id', 'slug', 'date_published', 'date_modified',
  'title', 'title_hi', 'title_ur', 'description', 'description_hi',
  'cuisine_region', 'dietary_type', 'dietary_tags', 'category_label',
  'difficulty', 'prep_time_mins', 'cook_time_mins', 'cook_time_display',
  'servings', 'calories', 'protein_g', 'carbs_g', 'fat_g', 'fiber_g',
  'featured_today', 'festival_tags', 'image_url', 'og_image_url', 'image_alt', 'image_alt_hi', 'image_placeholder',
  'image_is_ai', 'substitution_tip'
];

const summaries = INITIAL_RECIPES.map((recipe) => {
  const out = {};
  for (const field of SUMMARY_FIELDS) {
    if (field in recipe && recipe[field] !== undefined) out[field] = recipe[field];
  }
  return out;
});

const body = `// GENERATED FILE — do not edit by hand.
// Lightweight per-recipe summaries (no ingredients/steps/articles) so list
// pages and the homepage don't download the full recipe-data chunk upfront.
// Regenerate after editing src/data/initialRecipes.js:
//   node scripts/generate-recipe-summaries.mjs
// Sync is enforced by scripts/check-count.js.
export const RECIPE_SUMMARY_FIELDS = ${JSON.stringify(SUMMARY_FIELDS)};

export const RECIPE_SUMMARIES = ${JSON.stringify(summaries, null, 1)};
`;

const target = path.join(rootDir, 'src/data/recipeSummaries.js');
fs.writeFileSync(target, body, 'utf8');
console.log(`generate-recipe-summaries: wrote ${target} (${summaries.length} summaries, ${(body.length / 1024).toFixed(1)} KB)`);
