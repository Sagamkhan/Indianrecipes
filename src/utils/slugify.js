/**
 * Universal SEO Permalink & Slugify Utility for Zaayka (zaayka.in)
 * Generates clean, lowercase, hyphenated, keyword-rich URLs for recipes, categories, and festivals.
 */

export function slugify(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    .toLowerCase()
    .trim()
    .replace(/\(.*?\)/g, '') // remove parenthetical text like (Cashew Fudge)
    .replace(/[^\w\s-]/g, '') // remove special characters & emojis
    .replace(/[\s_-]+/g, '-') // convert spaces & underscores into hyphens
    .replace(/^-+|-+$/g, ''); // trim leading and trailing hyphens
}

/**
 * Ensures recipe slug is keyword-rich and ends with clean keywords if desired
 */
export function getRecipePermalink(recipe) {
  if (!recipe) return '/recipes';
  const slug = recipe.slug || slugify(recipe.title || recipe.name) || recipe.id;
  return `/recipe/${slug}`;
}

/**
 * Category permalink generator
 * e.g. "Paneer & Veg Curries" -> "/category/paneer-veg-curries"
 */
export function getCategoryPermalink(categoryName) {
  if (!categoryName) return '/recipes';
  const clean = slugify(categoryName).replace(/-recipes$/, '');
  return `/category/${clean}-recipes`;
}

/**
 * Festival permalink generator
 * e.g. "Diwali" -> "/festival/diwali-special-recipes"
 */
export function getFestivalPermalink(festivalIdOrName) {
  if (!festivalIdOrName) return '/festivals';
  const clean = slugify(festivalIdOrName);
  return clean.includes('recipe') || clean.includes('special')
    ? `/festival/${clean}`
    : `/festival/${clean}-special-recipes`;
}
