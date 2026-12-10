import React from 'react';
import { Clock, Users, Heart, ChefHat, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRecipes } from '../context/RecipeContext';
import { useLanguage } from '../context/LanguageContext';
import OptimizedImage from './OptimizedImage';
import RecipeImagePlaceholder from './RecipeImagePlaceholder';
import { getRegionBadge } from '../utils/recipeLabels';
import { getTotalMins } from '../utils/recipeTime.js';
import { recipeImageAlt } from '../utils/dishThumbnail.js';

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
  const regionBadge = getRegionBadge(recipe);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={{ y: -5 }}
      className="group rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 bg-white/85 dark:bg-spice-darkCard/80 backdrop-blur-sm border border-white/60 dark:border-white/10 shadow-sm hover:shadow-warm-lg"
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
          <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-bold text-white tracking-wide shadow-xs">
            {regionBadge}
          </span>
          {recipe.featured_today && (
            <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-[10px] font-black text-white flex items-center gap-1 shadow-xs animate-pulse">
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
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-200 active:scale-90 cursor-pointer shadow-xs ${
            isSaved 
              ? 'bg-rose-500 text-white shadow-md' 
              : 'bg-black/40 hover:bg-black/60 text-white hover:text-rose-400'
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
            className={`w-5 h-5 rounded-md border-2 bg-white/95 backdrop-blur-xs flex items-center justify-center shrink-0 shadow-xs ${diet.color}`}
            title={diet.label}
          >
            <div className={`w-2.5 h-2.5 rounded-full ${diet.dot}`} />
          </div>
        </div>
      </div>

      {/* Details Body */}
      <div className="p-4 flex flex-col justify-between flex-1">
        
        <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed mb-3">
          {recipe.description}
        </p>

        {/* Metrics Row */}
        <div className="flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400 pt-2 border-t border-neutral-100 dark:border-neutral-800">
          <span className="flex items-center gap-1 font-medium">
            <Clock className="w-3.5 h-3.5 text-zaayka-600" />
            {getTotalMins(recipe)} {t('mins', 'mins')}
          </span>
          <span className="flex items-center gap-1 font-medium">
            <Users className="w-3.5 h-3.5 text-amber-500" />
            {recipe.servings} {t('servings', 'servings')}
          </span>
          <span className="font-semibold text-zaayka-700 dark:text-zaayka-400">
            {recipe.difficulty}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-3.5">
          <motion.button
            onClick={() => onSelectRecipe(recipe)}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.1 }}
            className="py-2 px-3 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:border-orange-300 dark:hover:border-orange-500/50 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-800 dark:text-neutral-200 transition-all duration-200 text-center cursor-pointer"
          >
            {t('viewStepByStep', 'View Step-by-Step Recipe →')}
          </motion.button>
          <motion.button
            onClick={() => openCookingMode(recipe)}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.1 }}
            className="py-2 px-3 rounded-xl bg-gradient-to-r from-zaayka-600 to-orange-500 hover:from-zaayka-700 hover:to-orange-600 text-white text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 shadow-warm hover:shadow-warm-lg hover-shine-sweep cursor-pointer"
          >
            <ChefHat className="w-3.5 h-3.5" />
            <span>Cook Mode</span>
          </motion.button>
        </div>

      </div>

    </motion.div>
  );
});

export default RecipeCard;
