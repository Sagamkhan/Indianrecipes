// Shared helpers for labelled text thumbnails (recipes without a real photo).
// A thumbnail is typography + flat colour + a line icon in an SVG file —
// never a photograph, and its alt text always says so (image-restore spec).

export function cleanDishName(title) {
  if (!title) return '';
  let t = String(title).split('(')[0].trim();
  t = t.split(':')[0].trim();
  t = t.replace(/\s*Recipe\s*$/i, '').trim();
  t = t.replace(/\s*रेसिपी\s*$/, '').trim();
  t = t.replace(/\s+/g, ' ');
  return t;
}

export function recipeImageAlt(recipe, lang = 'en') {
  const isHi = lang === 'hi';
  if (recipe?.image_placeholder) {
    const dish = cleanDishName((isHi ? recipe.title_hi : recipe.title) || recipe.title || '');
    return isHi
      ? `${dish} का टेक्स्ट थंबनेल। अभी फ़ोटो उपलब्ध नहीं है।`
      : `Text thumbnail for ${dish}. No photo available yet.`;
  }
  if (isHi && recipe?.image_alt_hi) return recipe.image_alt_hi;
  if (recipe?.image_alt) return recipe.image_alt;
  return `${recipe?.title || 'Indian dish'} dish`;
}
