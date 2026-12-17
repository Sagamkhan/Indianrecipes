#!/usr/bin/env node
/**
 * Guards Hindi content quality/regression.
 * Fails when required Hindi fields are missing or obviously untranslated.
 */
import { INITIAL_RECIPES } from '../src/data/initialRecipes.js';

const failures = [];
const warnings = [];

for (const recipe of INITIAL_RECIPES) {
  const slug = recipe.slug || recipe.id;
  const hiTitle = (recipe.title_hi || '').trim();
  const enTitle = (recipe.title || '').trim();
  const hiDesc = (recipe.description_hi || '').trim();
  const enDesc = (recipe.description || '').trim();

  if (!hiTitle) failures.push(`${slug}: missing title_hi`);
  if (!hiDesc) failures.push(`${slug}: missing description_hi`);
  if (hiTitle && enTitle && hiTitle === enTitle) warnings.push(`${slug}: title_hi identical to English`);
  if (hiDesc && enTitle && hiDesc === enDesc) warnings.push(`${slug}: description_hi identical to title/English`);

  (recipe.steps || []).forEach((step, idx) => {
    const n = idx + 1;
    const hi = (step.instruction_hi || '').trim();
    const en = (step.instruction_en || step.instruction || '').trim();
    if (!hi) failures.push(`${slug}: step ${n} missing instruction_hi`);
    if (hi && en && hi === en) failures.push(`${slug}: step ${n} instruction_hi identical to English`);
    if (hi && hi.length < 8) warnings.push(`${slug}: step ${n} instruction_hi very short`);
  });
}

console.log(`Recipes checked: ${INITIAL_RECIPES.length}`);
console.log(`Failures: ${failures.length}`);
failures.forEach((f) => console.log('  FAIL: ' + f));
console.log(`Warnings: ${warnings.length}`);
warnings.forEach((w) => console.log('  WARN: ' + w));

if (failures.length > 0) process.exitCode = 1;
