/**
 * Single source of truth for recipe timing.
 *
 * Every card, list, detail page, FAQ, metadata block and JSON-LD schema must
 * read recipe time through these helpers so that a recipe can never show two
 * different times on two different surfaces.
 *
 * Numeric fields on the recipe (`prep_time_mins`, `cook_time_mins`) are the
 * only stored values. `cook_time_display` is a legacy string and must not be
 * used for new rendering — see scripts/check-times.js.
 */

export const DEFAULT_PREP_MINS = 15;
export const DEFAULT_COOK_MINS = 30;

function toMins(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

/** Parses legacy string fields such as `prepTime: '20 min'` / `cookTime: '15 min'`. */
function parseMinsField(value) {
  if (typeof value === 'number') return value > 0 ? value : null;
  if (typeof value !== 'string') return null;
  const m = value.match(/(\d+(?:\.\d+)?)/);
  if (!m) return null;
  const n = Number(m[1]);
  return Number.isFinite(n) && n > 0 ? n : null;
}

/** Prep minutes for a recipe (never undefined). */
export function getPrepMins(recipe) {
  return toMins(recipe?.prep_time_mins, parseMinsField(recipe?.prepTime) ?? DEFAULT_PREP_MINS);
}

/** Cook minutes for a recipe (never undefined). */
export function getCookMins(recipe) {
  return toMins(recipe?.cook_time_mins, parseMinsField(recipe?.cookTime) ?? DEFAULT_COOK_MINS);
}

/** Total minutes (prep + cook) for a recipe. This is what cards display. */
export function getTotalMins(recipe) {
  return getPrepMins(recipe) + getCookMins(recipe);
}

/** ISO-8601 duration, e.g. 45 -> "PT45M" (used by Recipe JSON-LD). */
export function toIsoDuration(mins) {
  const n = Number(mins);
  return Number.isFinite(n) && n > 0 ? `PT${Math.round(n)}M` : undefined;
}
