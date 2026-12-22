import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { RECIPE_SUMMARIES } from '../data/recipeSummaries';

const RecipeContext = createContext();

const RECIPE_SEED_VERSION = '2026-12-10-photos-v1';

function mergeCanonicalFields(savedList, canonicalList) {
  if (!Array.isArray(savedList) || !Array.isArray(canonicalList)) return canonicalList;
  const bySlug = new Map(canonicalList.map(r => [r.slug, r]));
  const byId = new Map(canonicalList.map(r => [r.id, r]));

  const updatedSaved = savedList.map(item => {
    const fresh = (item?.slug && bySlug.get(item.slug)) || (item?.id && byId.get(item.id));
    if (!fresh) return item;
    const staleImage = !item.image_url || item.image_url.includes('/images/thumbnails/') || item.image_url.includes('images.unsplash.com');
    return {
      ...item,
      image_url: staleImage ? fresh.image_url : item.image_url,
      og_image_url: fresh.og_image_url || item.og_image_url,
      image_alt: fresh.image_alt || item.image_alt,
      image_alt_hi: fresh.image_alt_hi || item.image_alt_hi,
      image_placeholder: fresh.image_placeholder
    };
  });

  // Ensure any newly added canonical recipes are included too
  const existingKeys = new Set(updatedSaved.flatMap(r => [r.slug, r.id].filter(Boolean)));
  const missingCanonical = canonicalList.filter(r => !existingKeys.has(r.slug) && !existingKeys.has(r.id));
  return [...updatedSaved, ...missingCanonical];
}

export function RecipeProvider({ children }) {
  // Summaries-first loading (mobile speed): list surfaces render
  // from RECIPE_SUMMARIES; full data loads in background via ensureRecipes().
  // Always refresh built-in photo fields from canonical catalog so stale
  // localStorage entries from older builds never leave blank thumbnails.
  const savedFullRef = useRef(undefined);
  if (savedFullRef.current === undefined) {
    savedFullRef.current = null;
    try {
      const savedVersion = localStorage.getItem('zaayka_recipes_version');
      const saved = localStorage.getItem('zaayka_recipes_v3');
      if (saved && savedVersion === RECIPE_SEED_VERSION) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= RECIPE_SUMMARIES.length && parsed.some((r) => Array.isArray(r.ingredients))) {
          savedFullRef.current = mergeCanonicalFields(parsed, RECIPE_SUMMARIES);
        }
      }
    } catch (e) {}
  }

  const [recipes, setRecipes] = useState(() => savedFullRef.current || RECIPE_SUMMARIES);
  const [recipesReady, setRecipesReady] = useState(() => Boolean(savedFullRef.current));
  const fullLoadPromiseRef = useRef(null);

  const ensureRecipes = useCallback(() => {
    if (fullLoadPromiseRef.current) return fullLoadPromiseRef.current;
    fullLoadPromiseRef.current = import('../data/initialRecipes')
      .then((mod) => {
        const full = mod.INITIAL_RECIPES;
        let merged = full;
        // Cleanly merge user additions with new detailed INITIAL_RECIPES
        try {
          const oldSaved = localStorage.getItem('zaayka_recipes');
          if (oldSaved) {
            const oldParsed = JSON.parse(oldSaved);
            if (Array.isArray(oldParsed)) {
              const customUserRecipes = oldParsed.filter(oldR => !full.some(initR => initR.slug === oldR.slug || initR.id === oldR.id));
              merged = [...full, ...customUserRecipes];
            }
          }
          localStorage.setItem('zaayka_recipes_version', RECIPE_SEED_VERSION);
        } catch (e) {}
        setRecipes(merged);
        setRecipesReady(true);
        return merged;
      })
      .catch((e) => { fullLoadPromiseRef.current = null; throw e; });
    return fullLoadPromiseRef.current;
  }, []);

  // Full recipe details load on-demand via ensureRecipes() when opening recipe details, cooking mode, search, or pantry matching.

  const [savedRecipeIds, setSavedRecipeIds] = useState(() => {
    const saved = localStorage.getItem('zaayka_saved_ids');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return ['rec-1', 'rec-butter-chicken', 'rec-paneer-butter-masala']; }
    }
    return ['rec-1', 'rec-butter-chicken', 'rec-paneer-butter-masala']; // initial sample saved
  });

  const [familyMealPlans, setFamilyMealPlans] = useState(() => {
    const saved = localStorage.getItem('zaayka_meal_plans');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [
      { id: 'mp-1', day: 'Monday', mealType: 'dinner', recipeId: 'rec-paneer-butter-masala', dishName: 'Shahi Paneer Butter Masala', note: 'Mom & Kids favorite' },
      { id: 'mp-2', day: 'Wednesday', mealType: 'breakfast', recipeId: 'rec-curd-rice', dishName: 'Traditional Curd Rice', note: 'Cooling & gut-friendly' },
      { id: 'mp-3', day: 'Sunday', mealType: 'lunch', recipeId: 'rec-1', dishName: 'The Fragrant Biryani (Hyderabadi Dum Biryani)', note: 'Sunday family gathering' }
    ];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDietaryFilter, setSelectedDietaryFilter] = useState('all'); // 'all', 'veg', 'non_veg', 'jain', 'kids'
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedPantryIngredients, setSelectedPantryIngredients] = useState([
    'Tomatoes', 'Paneer', 'Butter', 'Garam Masala' // Default pre-selection for instant fun preview
  ]);
  const [activeCookingRecipe, setActiveCookingRecipe] = useState(null);

  // Persist only FULL data — never overwrite a saved full list with summaries.
  useEffect(() => {
    if (recipesReady) {
      localStorage.setItem('zaayka_recipes_v3', JSON.stringify(recipes));
    }
  }, [recipes, recipesReady]);

  useEffect(() => {
    localStorage.setItem('zaayka_saved_ids', JSON.stringify(savedRecipeIds));
  }, [savedRecipeIds]);

  useEffect(() => {
    localStorage.setItem('zaayka_meal_plans', JSON.stringify(familyMealPlans));
  }, [familyMealPlans]);

  const toggleSaveRecipe = (id) => {
    setSavedRecipeIds(prev => {
      const saving = !prev.includes(id);
      if (saving) {
        import('../utils/analyticsTracker').then(({ trackEvent }) => {
          trackEvent('save_recipe', { recipe_id: String(id) });
        }).catch(() => {});
      }
      return saving ? [...prev, id] : prev.filter(item => item !== id);
    });
  };

  const isRecipeSaved = (id) => savedRecipeIds.includes(id);

  const addMealPlan = (plan) => {
    const newEntry = { id: 'mp-' + Date.now(), ...plan };
    setFamilyMealPlans(prev => [...prev, newEntry]);
  };

  const removeMealPlan = (id) => {
    setFamilyMealPlans(prev => prev.filter(p => p.id !== id));
  };

  const togglePantryIngredient = (name) => {
    setSelectedPantryIngredients(prev =>
      prev.includes(name) ? prev.filter(i => i !== name) : [...prev, name]
    );
  };

  const clearPantryIngredients = () => setSelectedPantryIngredients([]);

  const openCookingMode = (recipe) => setActiveCookingRecipe(recipe);
  const closeCookingMode = () => setActiveCookingRecipe(null);

  // Smart Recipe Match Calculator for "Mere Ghar Me Jo Hai"
  const calculateRecipeMatch = (recipe, selectedIngs) => {
    if (!recipe.ingredients || recipe.ingredients.length === 0) return { matchPercent: 0, matchedCount: 0, totalCount: 0, missing: [] };
    
    const recipeIngNames = recipe.ingredients.map(ing => (ing.name || ing.name_en || "").toLowerCase());
    const selectedNormalized = selectedIngs.map(i => i.toLowerCase());

    const matched = [];
    const missing = [];

    recipe.ingredients.forEach(ing => {
      const ingNameLower = (ing.name || ing.name_en || "").toLowerCase();
      // Match substring or full name
      const hasMatch = selectedNormalized.some(sel => 
        ingNameLower.includes(sel) || sel.includes(ingNameLower.split(' ')[0])
      );
      if (hasMatch) {
        matched.push(ing);
      } else {
        missing.push(ing);
      }
    });

    const matchPercent = Math.round((matched.length / recipe.ingredients.length) * 100);
    return {
      matchPercent,
      matchedCount: matched.length,
      totalCount: recipe.ingredients.length,
      missing
    };
  };

  // Filtered recipes
  const filteredRecipes = recipes.filter(rec => {
    // Search filter
    const matchesSearch = !searchQuery || 
      rec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (rec.title_hi && rec.title_hi.includes(searchQuery)) ||
      (rec.title_ur && rec.title_ur.includes(searchQuery)) ||
      rec.cuisine_region.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (rec.ingredients || []).some(ing => (ing.name || ing.name_en || "").toLowerCase().includes(searchQuery.toLowerCase()));

    // Dietary filter
    let matchesDiet = true;
    if (selectedDietaryFilter === 'veg') matchesDiet = rec.dietary_type === 'veg' || rec.dietary_type === 'jain' || rec.dietary_type === 'vegan';
    else if (selectedDietaryFilter === 'non_veg') matchesDiet = rec.dietary_type === 'non_veg';
    else if (selectedDietaryFilter === 'jain') matchesDiet = rec.dietary_type === 'jain';
    else if (selectedDietaryFilter === 'kids') matchesDiet = rec.difficulty === 'Easy' && rec.dietary_type !== 'non_veg';

    // Regional filter
    const matchesRegion = selectedRegion === 'All' || rec.cuisine_region.toLowerCase().includes(selectedRegion.toLowerCase());

    return matchesSearch && matchesDiet && matchesRegion;
  });

  const todayRecipe = recipes.find(r => r.featured_today) || recipes[0];

  return (
    <RecipeContext.Provider value={{
      recipes,
      recipesReady,
      ensureRecipes,
      setRecipes,
      filteredRecipes,
      todayRecipe,
      savedRecipeIds,
      toggleSaveRecipe,
      isRecipeSaved,
      familyMealPlans,
      addMealPlan,
      removeMealPlan,
      searchQuery,
      setSearchQuery,
      selectedDietaryFilter,
      setSelectedDietaryFilter,
      selectedRegion,
      setSelectedRegion,
      selectedPantryIngredients,
      togglePantryIngredient,
      clearPantryIngredients,
      calculateRecipeMatch,
      activeCookingRecipe,
      openCookingMode,
      closeCookingMode
    }}>
      {children}
    </RecipeContext.Provider>
  );
}

export const useRecipes = () => useContext(RecipeContext);
