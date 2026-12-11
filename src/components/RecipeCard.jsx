import React from 'react';
import { Clock, Users, Heart, ChefHat, Sparkles } from 'lucide-react';
import { useRecipes } from '../context/RecipeContext';
import { useLanguage } from '../context/LanguageContext';
import OptimizedImage from './OptimizedImage';
import RecipeImagePlaceholder from './RecipeImagePlaceholder';
import { getRegionBadge } from '../utils/recipeLabels';
import { getTotalMins } from '../utils/recipeTime.js';
import { recipeImageAlt } from '../utils/dishThumbnail.js';
import { prefetchRouteForPath } from '../utils/prefetchRoutes';

const RecipeCard = React.memo(function RecipeCard({ recipe, onSelectRecipe }) {
  const { toggleSaveRecipe, isRecipeSaved, openCookingMode } = useRecipes() || {};
  const { t, getRecipeTitle, currentLang } = useLanguage() || { t: (k, d) => d || k, getRecipeTitle: (r) => r?.title || '', currentLang: 'en' };

  if (!recipe) return null;

  const isSaved = (isRecipeSaved && recipe?.id) ? isRecipeSaved(recipe.id) : false;

  // Dietary symbol colors
  const getDietaryBadge = (type) => {
    switch (type) {
      case 'veg':
        return { label: 'Veg', color: 'border-emerald-600 text-emerald-600', dot: 'bg-emerald-600' };
      case 'jain':
        return { label: 'Jain/Satvik', color: 'border-amber-500 text-amber-600', dot: 'bg-amber-500' };
      case 'vegan':
        return { label: 'Vegan', color: 'border-green-500 text-green-600', dot: 'bg-green-500' };
      default:
        return { label: 'Non-Veg', color: 'border-rose-700 text-rose-700', dot: 'bg-rose-700' };
    }
  };

  const diet = getDietaryBadge(recipe?.dietary_type || 'veg');
  const displayedTitle = getRecipeTitle(recipe);
  const regionBadge = getRegionBadge(recipe, displayedTitle, currentLang);
  const prefetchRecipe = () => prefetchRouteForPath(`/recipe/${recipe.slug || recipe.id}`);

  return (
    <div
      onMouseEnter={prefetchRecipe}
      onTouchStart={prefetchRecipe}
      className="group rounded-3xl overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 glass-card-interactive"
    >
      
      {/* Top Media & Tags */}
      <div className="relative aspect-4/3 overflow-hidden cursor-pointer" onClick={() => onSelectRecipe(recipe)}>
        {!recipe.image_url && !recipe.slug ? (
          <RecipeImagePlaceholder recipe={recipe} className="group-hover:scale-[1.02] transition-transform duration-700 ease-out" />
        ) : (
          <>
            <OptimizedImage
              src={recipe.image_url || `/images/recipes/${recipe.slug}.webp`}
              fallbackSrc={recipe.slug ? `/images/recipes/${recipe.slug}.webp` : '/zaayka-logo.webp'}
              alt={recipeImageAlt(recipe, currentLang)}
              className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-300 ease-out"
              aspectRatio="aspect-4/3"
            />
            {recipe.image_placeholder ? null : (
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" />
            )}
          </>
        )}

        {/* Region & Cuisine Tag */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-xs border border-white/20 text-[10px] font-bold text-white tracking-wide shadow-xs">
            {regionBadge}
          </span>
          {recipe.featured_today && (
            <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 border border-white/25 text-[10px] font-black text-white flex items-center gap-1 shadow-xs animate-pulse">
              <Sparkles className="w-3 h-3 fill-white animate-sparkle" />
              {t('aajKiRecipe', "Today's")}
            </span>
          )}
        </div>

        {/* Save / Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleSaveRecipe(recipe.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full transition-colors duration-200 active:scale-90 cursor-pointer shadow-xs border ${
            isSaved 
              ? 'bg-rose-500 text-white border-rose-300/50 shadow-md' 
              : 'bg-black/50 backdrop-blur-xs hover:bg-black/75 border-white/25 text-white hover:text-rose-400'
          }`}
          title={isSaved ? 'Remove from favorites' : 'Save to favorites'}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
        </button>

        {/* Bottom overlay: Title & Dietary badge */}
        <div className="absolute bottom-3 inset-x-3 flex items-end justify-between">
          <div className="flex-1 mr-2">
            <h3 className="text-white text-base font-bold leading-tight drop-shadow-md line-clamp-1 group-hover:text-amber-200 transition-colors">
              {getRecipeTitle(recipe)}
            </h3>
          </div>
          {/* Traditional Indian veg/non-veg indicator square */}
          <div 
            className={`w-5 h-5 rounded-md border-2 bg-white/95 flex items-center justify-center shrink-0 shadow-xs ${diet.color}`}
            title={diet.label}
          >
            <div className={`w-2.5 h-2.5 rounded-full ${diet.dot}`} />
          </div>
        </div>
      </div>

      {/* Details Body */}
      <div className="p-4 flex flex-col justify-between flex-1">
        
        <p className="text-xs text-neutral-600 dark:text-neutral-300 line-clamp-2 leading-relaxed mb-3">
          {recipe.description}
        </p>

        {/* Metrics Row */}
        <div className="flex items-center justify-between text-[11px] text-neutral-600 dark:text-neutral-300 pt-2 border-t border-orange-200/40 dark:border-white/10">
          <span className="flex items-center gap-1 font-medium">
            <Clock className="w-3.5 h-3.5 text-[#C2410C]" />
            {getTotalMins(recipe)} {t('mins', 'mins')}
          </span>
          <span className="flex items-center gap-1 font-medium">
            <Users className="w-3.5 h-3.5 text-amber-700" />
            {recipe.servings} {t('servings', 'servings')}
          </span>
          <span className="font-semibold text-zaayka-700 dark:text-zaayka-400">
            {recipe.difficulty}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-3.5">
          <button
            type="button"
            onClick={() => onSelectRecipe(recipe)}
            className="py-2 px-3 rounded-xl glass-pill hover:border-orange-300 dark:hover:border-orange-500/50 text-xs font-semibold text-neutral-800 dark:text-neutral-200 transition-transform duration-150 active:scale-95 text-center cursor-pointer"
          >
            {t('viewStepByStep', 'View Step-by-Step Recipe →')}
          </button>
          <button
            type="button"
            onClick={() => openCookingMode(recipe)}
            className="py-2 px-3 rounded-xl bg-gradient-to-r from-zaayka-600 to-orange-500 hover:from-zaayka-700 hover:to-orange-600 text-white text-xs font-bold transition-transform duration-150 active:scale-95 flex items-center justify-center gap-1.5 shadow-warm hover:shadow-warm-lg hover-shine-sweep cursor-pointer"
          >
            <ChefHat className="w-3.5 h-3.5" />
            <span>Cook Mode</span>
          </button>
        </div>

      </div>

    </div>
  );
});

export default RecipeCard;
