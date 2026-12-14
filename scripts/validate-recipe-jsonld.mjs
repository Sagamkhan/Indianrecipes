/**
 * Local validation script for Zaayka Recipe JSON-LD structured data.
 *
 * Usage:
 *   node scripts/validate-recipe-jsonld.mjs
 *
 * Validates the Recipe JSON-LD produced by src/utils/recipeJsonLd.js across all
 * recipes for English and Hindi, plus the prerendered dist output.
 *
 * Checks:
 *  - valid JSON inside <script type="application/ld+json">
 *  - @context, @type, @id, name, image[], description, author, publisher
 *  - ISO 8601 durations for prepTime / cookTime / totalTime
 *  - totalTime == prepTime + cookTime
 *  - recipeYield, recipeIngredient[], recipeInstructions[], nutrition
 *  - author is a Person (real E-E-A-T author, not a placeholder)
 *  - aggregateRating only present when >= 5 approved real reviews are supplied
 *    (never derived from seeded recipe.rating / recipe.reviews_count fields)
 *  - mainEntityOfPage @type WebPage @id canonical URL
 *  - @id canonical + "#recipe"
 *  - instruction text mirrors source steps (content parity)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { INITIAL_RECIPES } from '../src/data/initialRecipes.js';
import { buildRecipeJsonLd } from '../src/utils/recipeJsonLd.js';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(repoRoot, 'dist');
const BASE_URL = 'https://www.zaayka.in';
const ISO_DURATION_RE = /^PT(\d+)M$/;

const failures = [];
const warnings = [];

function validateRecipe(recipe, locale) {
  const slug = recipe.slug || recipe.id;
  const label = `${locale}/${slug}`;
  const isHi = locale === 'hi';
  const canonical = `${BASE_URL}${isHi ? '/hi' : ''}/recipe/${slug}`;
  const h1 = isHi
    ? (recipe.title.includes('रेसिपी') || recipe.title.includes('विधि') ? recipe.title : `${recipe.title} रेसिपी बनाने की विधि`)
    : recipe.title;
  const opts = { lang: locale, servings: recipe.servings || 4, name: h1 };
  const schema = buildRecipeJsonLd(recipe, opts);

  if (!schema) { failures.push(`${label}: builder returned null`); return null; }
  if (schema['@context'] !== 'https://schema.org') failures.push(`${label}: missing @context`);
  if (schema['@type'] !== 'Recipe') failures.push(`${label}: @type is not Recipe`);
  if (schema['@id'] !== `${canonical}#recipe`) failures.push(`${label}: bad @id ${schema['@id']}`);
  if (schema.url !== canonical) failures.push(`${label}: bad url ${schema.url}`);

  const mainEntity = schema.mainEntityOfPage;
  if (!mainEntity || mainEntity['@type'] !== 'WebPage' || mainEntity['@id'] !== canonical) {
    failures.push(`${label}: bad mainEntityOfPage ${JSON.stringify(mainEntity)}`);
  }

  if (!schema.name || typeof schema.name !== 'string') failures.push(`${label}: missing name`);
  if (!schema.description || typeof schema.description !== 'string') failures.push(`${label}: missing description`);

  if (!Array.isArray(schema.image) || schema.image.length === 0) {
    if (!recipe.image_placeholder) failures.push(`${label}: image array empty`);
  } else if (recipe.image_placeholder) {
    failures.push(`${label}: thumbnail-only recipe must omit schema image`);
  } else {
    for (const img of schema.image) {
      if (typeof img !== 'string' || !/^https:\/\/.+\..+/.test(img)) failures.push(`${label}: non-absolute image ${JSON.stringify(img)}`);
    }
  }

  const author = schema.author;
  if (!author || author['@type'] !== 'Person' || !author.name) failures.push(`${label}: author is not a Person`);
  if (!author || !author.url || !author.url.startsWith('https://')) failures.push(`${label}: author.url missing/invalid`);

  const prepTime = String(schema.prepTime || '');
  const cookTime = String(schema.cookTime || '');
  const totalTime = String(schema.totalTime || '');
  const prepMatch = prepTime.match(ISO_DURATION_RE);
  const cookMatch = cookTime.match(ISO_DURATION_RE);
  const totalMatch = totalTime.match(ISO_DURATION_RE);
  for (const [key, value] of [['prepTime', prepTime], ['cookTime', cookTime], ['totalTime', totalTime]]) {
    if (!value || !value.match(ISO_DURATION_RE)) failures.push(`${label}: ${key} missing or invalid ISO 8601 (${String(value)})`);
  }
  if (prepMatch && cookMatch && totalMatch) {
    const prep = Number(prepMatch[1]);
    const cook = Number(cookMatch[1]);
    const total = Number(totalMatch[1]);
    if (total !== prep + cook) failures.push(`${label}: totalTime (${total}M) != prepTime (${prep}M) + cookTime (${cook}M)`);
  }

  if (!schema.recipeYield) failures.push(`${label}: missing recipeYield`);
  if (!Array.isArray(schema.recipeIngredient) || schema.recipeIngredient.length === 0) failures.push(`${label}: missing/empty recipeIngredient`);
  if (!Array.isArray(schema.recipeInstructions) || schema.recipeInstructions.length === 0) {
    failures.push(`${label}: missing/empty recipeInstructions`);
  } else {
    if (schema.recipeInstructions.length !== (recipe.steps || []).length) {
      failures.push(`${label}: schema has ${schema.recipeInstructions.length} steps, source has ${recipe.steps?.length || 0}`);
    }
    (recipe.steps || []).forEach((step, idx) => {
      const enSource = (step.instruction_en || step.instruction || '').trim();
      const hiSource = (step.instruction_hi || '').trim();
      const got = String(schema.recipeInstructions[idx]?.text || '').trim();

      if (isHi) {
        // Hindi schema must use the Hindi instruction source. Falling back to
        // English is a real parity bug (not a "difference" warning).
        if (!hiSource) {
          failures.push(`${label}: step ${idx + 1} missing instruction_hi (Hindi would fall back to English)`);
          return;
        }
        if (got !== hiSource) {
          failures.push(`${label}: step ${idx + 1} Hindi JSON-LD text differs from instruction_hi source`);
        }
      } else {
        if (enSource && got !== enSource) {
          failures.push(`${label}: step ${idx + 1} English JSON-LD text differs from source instruction`);
        }
      }
    });
  }

  const recipeCalories = Number(recipe.calories);
  const hasNutritionData = Number.isFinite(recipeCalories) && recipeCalories > 0;
  if (hasNutritionData && (!schema.nutrition || typeof schema.nutrition.calories !== 'string')) failures.push(`${label}: missing nutrition calories`);
  if (!hasNutritionData && schema.nutrition) failures.push(`${label}: nutrition emitted without source nutrition data`);

  const rating = schema.aggregateRating;
  // Policy: aggregateRating is emitted ONLY from >= 5 approved, real user
  // reviews passed via opts.approvedReviews — never from the seeded
  // recipe.rating / recipe.reviews_count data fields (see recipeJsonLd.js).
  // This offline run passes no approved reviews, so the schema must be clean.
  const approvedForRun = Array.isArray(opts.approvedReviews) ? opts.approvedReviews : [];
  const hasApprovedReviews = approvedForRun.filter((r) => r && r.status === 'approved').length >= 5;
  if (Boolean(rating) !== hasApprovedReviews) {
    failures.push(`${label}: aggregateRating presence mismatch (must appear only with >=5 approved reviews)`);
  }
  if (rating && (typeof rating.ratingValue !== 'number' || typeof rating.reviewCount !== 'number')) {
    failures.push(`${label}: aggregateRating numeric types invalid`);
  }
  if (rating && (recipe.rating || recipe.reviews_count)) {
    failures.push(`${label}: aggregateRating must not be derived from seeded rating/reviews_count fields`);
  }

  return schema;
}

function main() {
  const enSchemas = [];
  const hiSchemas = [];
  for (const recipe of INITIAL_RECIPES) {
    const enSchema = validateRecipe(recipe, 'en');
    const hiSchema = validateRecipe(recipe, 'hi');
    if (enSchema) enSchemas.push(enSchema);
    if (hiSchema) hiSchemas.push(hiSchema);
  }

  const distFiles = [
    'dist/recipe/hyderabadi-dum-biryani/index.html',
    'dist/hi/recipe/hyderabadi-dum-biryani/index.html'
  ];
  for (const file of distFiles) {
    const abs = path.join(repoRoot, file);
    if (!fs.existsSync(abs)) { failures.push(`dist: missing ${file}`); continue; }
    const html = fs.readFileSync(abs, 'utf8');
    const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    const parsed = scripts.map((m) => { try { return JSON.parse(m[1]); } catch { return null; } });
    const recipesFound = [];
    for (const obj of parsed) {
      const items = Array.isArray(obj) ? obj : [obj];
      for (const item of items) {
        if (item && item['@type'] === 'Recipe') recipesFound.push(item);
      }
    }
    if (recipesFound.length === 0) failures.push(`dist: no Recipe JSON-LD found in ${file}`);
    const distRecipe = recipesFound[0];
    const distSchema = validateRecipe(INITIAL_RECIPES.find((r) => r.slug === 'hyderabadi-dum-biryani'), file.includes('/hi/') ? 'hi' : 'en');
    if (distSchema && distRecipe) {
      const expectedKeys = ['@context', '@type', '@id', 'url', 'name', 'image', 'description', 'author', 'publisher', 'prepTime', 'cookTime', 'totalTime', 'recipeYield', 'recipeIngredient', 'recipeInstructions', 'nutrition'];
      const actual = JSON.parse(JSON.stringify(distRecipe));
      for (const key of expectedKeys) {
        if (!(key in actual)) failures.push(`dist: Recipe JSON-LD missing "${key}" in ${file}`);
      }
    }
  }

  console.log(`Recipes validated (source): ${INITIAL_RECIPES.length}`);
  console.log(`En schemas passed: ${enSchemas.length}, Hi schemas passed: ${hiSchemas.length}`);
  console.log(`Failures: ${failures.length}`);
  failures.forEach((f) => console.log('  FAIL: ' + f));
  console.log(`Warnings: ${warnings.length}`);
  warnings.forEach((w) => console.log('  WARN: ' + w));

  if (failures.length > 0) process.exitCode = 1;
}

main();
