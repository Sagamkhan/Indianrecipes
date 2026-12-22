#!/usr/bin/env node
/**
 * Fails if any recipe ingredient is missing both name and name_en.
 */
import { INITIAL_RECIPES } from '../src/data/initialRecipes.js';

const failures = [];
for (const recipe of INITIAL_RECIPES) {
  const slug = recipe.slug || recipe.id || '(unknown)';
  (recipe.ingredients || []).forEach((ing, idx) => {
    const name = String(ing?.name ?? '').trim();
    const nameEn = String(ing?.name_en ?? '').trim();
    if (!name && !nameEn) {
      failures.push(`${slug}: ingredient ${idx + 1} missing name/name_en (${JSON.stringify(ing)})`);
    }
  });
}

console.log(`Recipes checked: ${INITIAL_RECIPES.length}`);
console.log(`Ingredient name failures: ${failures.length}`);
failures.forEach((f) => console.log('  FAIL: ' + f));
if (failures.length > 0) process.exitCode = 1;
else console.log('Ingredient name check passed.');
