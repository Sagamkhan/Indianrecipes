import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getTotalMins } from '../utils/recipeTime.js';

/**
 * Neutral placeholder card when no real recipe photo is available.
 * Uses existing theme colors (#F97316 family). No stock photo.
 */
export default function RecipeImagePlaceholder({ recipe, className = '', aspectRatio = 'aspect-4/3' }) {
  const { getRecipeTitle, currentLang } = useLanguage() || {};
  const title = getRecipeTitle ? getRecipeTitle(recipe) : (recipe?.title || 'Recipe');
  const titleHi = recipe?.title_hi || '';
  const category = recipe?.category_label || recipe?.cuisine_region || '';
  const mins = getTotalMins(recipe);
  const diff = recipe?.difficulty || '';

  return (
    <div
      className={`${aspectRatio} ${className} w-full overflow-hidden rounded-t-3xl bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 dark:from-neutral-800 dark:via-neutral-850 dark:to-neutral-800 border-b border-orange-100 dark:border-neutral-700 flex flex-col items-center justify-center p-4 text-center`}
      role="img"
      aria-label={`${title} — photo coming soon`}
    >
      <div className="max-w-full space-y-2">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#C2410C] dark:text-orange-300">
          {category || (currentLang === 'hi' ? 'रेसिपी' : 'Recipe')}
        </p>
        <p className="text-sm sm:text-base font-black text-neutral-800 dark:text-neutral-100 leading-snug line-clamp-3">
          {title}
        </p>
        {currentLang === 'hi' && titleHi ? (
          <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2">{titleHi}</p>
        ) : null}
        <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] text-neutral-600 dark:text-neutral-400 pt-1">
          {mins > 0 ? <span>{mins} min</span> : null}
          {diff ? <span>• {diff}</span> : null}
        </div>
        <p className="text-[10px] font-semibold text-[#9A3412] dark:text-orange-400/90 pt-2">
          {currentLang === 'hi' ? 'फ़ोटो जल्द आ रही है' : 'Photo coming soon'}
        </p>
        {/* TODO(author): add real home-kitchen photo for this recipe and set image_url to /images/recipes/{slug}.webp */}
      </div>
    </div>
  );
}
