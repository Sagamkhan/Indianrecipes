/**
 * Validates every populated Recipe Helpful Guide.
 *
 * Usage:
 *   node scripts/validate-recipe-guides.mjs
 *
 * Checks:
 *  - each populated block keeps its editable shape
 *  - commonMistakes has exactly 3 items
 *  - troubleshooting has at least 5 rows
 *  - every section stays at or under 150 words
 *  - storage has fridge/freezer windows and at least 2 reheating steps
 *
 * Exit code 1 on any error. Warnings do not fail the run.
 */

import {
  RECIPE_HELPFUL_GUIDES,
  validateRecipeGuide
} from '../src/data/recipeHelpfulGuides.js';

const MAX_WORDS = 150;
let errors = 0;
let warnings = 0;
let checked = 0;

const slugs = Object.keys(RECIPE_HELPFUL_GUIDES);

for (const slug of slugs) {
  const entry = RECIPE_HELPFUL_GUIDES[slug] || {};
  for (const lang of Object.keys(entry)) {
    const guide = entry[lang];
    const result = validateRecipeGuide(guide, { slug, lang, maxWords: MAX_WORDS });
    checked += 1;

    const counts = result.wordCounts
      ? Object.entries(result.wordCounts)
          .map(([section, words]) => `${section}=${words}`)
          .join(' • ')
      : 'no word counts';

    if (result.valid) {
      console.log(`✓ ${slug} [${lang}] — ${result.totalWords} words total | ${counts}`);
    } else {
      console.log(`✗ ${slug} [${lang}] — ${counts}`);
    }

    for (const warning of result.warnings) {
      warnings += 1;
      console.log(`  ⚠ ${warning}`);
    }
    for (const error of result.errors) {
      errors += 1;
      console.log(`  ✗ ${error}`);
    }
  }
}

console.log(
  `\nRecipe guides checked: ${checked} | Errors: ${errors} | Warnings: ${warnings}`
);

if (errors > 0) {
  process.exit(1);
}
