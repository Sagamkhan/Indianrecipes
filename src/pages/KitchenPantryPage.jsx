import React, { useState, useMemo } from 'react';
import { 
  Refrigerator, ChefHat, Check, CheckCircle2, RotateCcw, 
  Info, Star, Clock, Users, ArrowRight, Sparkles, Filter, AlertCircle,
  Search, ChevronDown, ChevronUp
} from 'lucide-react';
import { useRecipes } from '../context/RecipeContext';
import { useLanguage } from '../context/LanguageContext';
import { INDIAN_VEGETABLES, matchRecipesByVegetables } from '../data/fridgeVegetables';
import { getCleanRecipeTitle, getCleanRecipeDescription } from '../data/recipeI18n';
import RecipeImage from '../components/RecipeImage';
import SEOHead from '../components/SEOHead';
import ListingSeoSection from '../components/ListingSeoSection';
import { PANTRY_TOOL_SEO } from '../data/listingSeoContent';
import { generateFaqPageJsonLd, generateWebApplicationJsonLd } from '../utils/schemaGenerator';

const DEFAULT_RECIPE_IMAGE = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80';

export default function KitchenPantryPage({ onSelectRecipe }) {
  const { recipes } = useRecipes();
  const { t, currentLang } = useLanguage();
  const isHi = currentLang === 'hi';

  // Selected vegetables state: starts with 6 popular essentials
  const [selectedVegIds, setSelectedVegIds] = useState([
    'potato', 'onion', 'tomato', 'paneer', 'green_peas', 'cauliflower'
  ]);

  // Search input for quick filtering among 23 veggies
  const [searchVegQuery, setSearchVegQuery] = useState('');
  // Filter Chips State for matching recipes
  const [activeChip, setActiveChip] = useState('all'); // 'all', 'quick', 'veg'
  // Expand/collapse toggle for vegetables list
  const [showAllVeggies, setShowAllVeggies] = useState(false);

  // Toggle single vegetable selection
  const toggleVegetable = (id) => {
    setSelectedVegIds(prev => 
      prev.includes(id) ? prev.filter(vId => vId !== id) : [...prev, id]
    );
  };

  // Select all 23 items
  const handleSelectAll = () => {
    setSelectedVegIds(INDIAN_VEGETABLES.map(v => v.id));
  };

  // Reset to popular items
  const handleResetToPopular = () => {
    setSelectedVegIds(INDIAN_VEGETABLES.filter(v => v.popular).map(v => v.id));
    setActiveChip('all');
    setSearchVegQuery('');
  };

  // Filtered vegetable items by search input
  const displayedVegetables = useMemo(() => {
    let list = INDIAN_VEGETABLES;
    if (searchVegQuery.trim()) {
      const q = searchVegQuery.toLowerCase().trim();
      return list.filter(v => 
        v.name.toLowerCase().includes(q) || 
        v.hindiName.toLowerCase().includes(q)
      );
    }
    if (!showAllVeggies) {
      return list.slice(0, 10);
    }
    return list;
  }, [searchVegQuery, showAllVeggies]);

  // Calculate dynamic matching for each recipe from global recipe catalog
  const matchedRecipes = useMemo(() => {
    const rawMatches = matchRecipesByVegetables(recipes, selectedVegIds);

    // Apply quick filter chips
    return rawMatches.filter(item => {
      const r = item.recipe;
      if (activeChip === 'quick') {
        const totalTime = (r.prep_time_mins || 15) + (r.cook_time_mins || 20);
        return totalTime <= 30;
      }
      if (activeChip === 'veg') {
        return r.dietary_type === 'veg';
      }
      return true;
    });
  }, [recipes, selectedVegIds, activeChip]);

  // Selected count
  const selectedCount = selectedVegIds.length;
  const totalCount = INDIAN_VEGETABLES.length;

  // Dynamic Indian Rupee (₹) cost calculation based on selected items
  const dynamicCost = useMemo(() => {
    const baseSum = selectedCount * 14;
    const low = Math.max(40, Math.round(baseSum * 0.8));
    const high = Math.max(70, Math.round(baseSum * 1.3));
    return `₹${low}–₹${high}`;
  }, [selectedCount]);

  // Handle View Recipe
  const handleViewRecipe = (recipe) => {
    if (onSelectRecipe) {
      onSelectRecipe(recipe);
    } else {
      const targetSlug = recipe.slug || recipe.id;
      window.location.hash = isHi ? `/hi/recipe/${targetSlug}` : `/recipe/${targetSlug}`;
    }
  };

  const canonicalPath = isHi ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients';
  const seoData = isHi ? PANTRY_TOOL_SEO.hi : PANTRY_TOOL_SEO.en;
  const webAppSchema = useMemo(() => generateWebApplicationJsonLd(isHi ? 'hi' : 'en'), [isHi]);
  const faqSchema = useMemo(() => generateFaqPageJsonLd(seoData.faqs, isHi ? 'hi' : 'en'), [seoData, isHi]);

  return (
    <div className="space-y-8 pb-16 max-w-7xl mx-auto px-4 sm:px-6">
      {/* 100% Google Rich Results SEO Head Manager */}
      <SEOHead
        title={isHi ? "फ्रिज में रखी सामग्री से भारतीय रेसिपी खोजें (Ingredient Matcher) | ज़ायका" : "Indian Fridge & Pantry Ingredient Matcher – Find Recipes by Ingredients | Zaayka"}
        description={isHi ? "अपने फ्रिज में रखी सब्जियों और मसालों से बनाएं स्वादिष्ट भारतीय रेसिपी। जीरो-वेस्ट कुकिंग, लाइव टाइमर और सटीक सामग्री माप के साथ।" : "Match Indian recipes using available fridge vegetables and pantry staples. Find delicious curries, sabzis, and rice dishes with step-by-step cooking timers."}
        canonical={canonicalPath}
        breadcrumbs={[
          { name: isHi ? 'होम' : 'Home', item: isHi ? '/hi' : '/' },
          { name: isHi ? 'स्मार्ट पैंट्री' : 'Smart Pantry', item: canonicalPath }
        ]}
        schema={[webAppSchema, faqSchema]}
      />
      
      {/* 1. Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-2 pt-2">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 dark:text-white tracking-tight">
          {isHi ? "फ्रिज में रखी सामग्री से भारतीय रेसिपी खोजें (Ingredient Matcher)" : "Indian Fridge & Pantry Ingredient Matcher – Find Recipes by Ingredients"}
        </h1>
        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-medium">
          {isHi ? (
            <><strong className="text-[#C2410C] font-bold">{matchedRecipes.length} प्रामाणिक रेसिपीज़ उपलब्ध</strong> आपकी चुनी हुई सामग्री से • बिना बाजार जाए तुरंत बनाएं!</>
          ) : (
            <><strong className="text-[#C2410C] font-bold">{matchedRecipes.length} authentic recipes found</strong> from your selected kitchen ingredients • Cook right now with zero grocery runs!</>
          )}
        </p>
      </div>

      {/* 2. Two-Column Layout (Left: 23 Vegetables Selector | Right: Filtered Recipes) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* =========================================================================
            LEFT COLUMN — 23 INDIAN VEGETABLES & STAPLES CARD
        ========================================================================= */}
        <div className="lg:col-span-5 xl:col-span-5">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-[20px] border border-[#F2E8DC] dark:border-neutral-800 shadow-md shadow-orange-950/5 overflow-hidden transition-all duration-200">
            
            {/* Card Header: Solid orange bar with fridge icon and {X}/23 Selected badge */}
            <div className="w-full bg-[#C2410C] text-white px-5 sm:px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-xs">
                  <Refrigerator className="w-4 h-4 text-white stroke-[2.5]" />
                </div>
                <div>
                  <h2 className="text-sm sm:text-base font-extrabold tracking-tight text-white leading-tight">
                    {isHi ? "भारतीय किचन पैंट्री" : "Indian Kitchen Pantry"}
                  </h2>
                  <p className="text-[10px] sm:text-[11px] text-orange-100 font-medium">
                    {isHi ? "मेरे फ्रिज में क्या है" : "What's in My Fridge"}
                  </p>
                </div>
              </div>

              {/* White pill badge showing "X/23 Selected" */}
              <span className="text-xs font-black px-3 py-1 rounded-full bg-white text-[#C2410C] shadow-xs select-none">
                {isHi ? `${selectedCount}/${totalCount} चुनी गईं` : `${selectedCount}/${totalCount} Selected`}
              </span>
            </div>

            {/* Card Body */}
            <div className="p-5 sm:p-6 space-y-4">
              
              {/* Search Bar for 23 Vegetables */}
              <div className="relative">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchVegQuery}
                  onChange={(e) => setSearchVegQuery(e.target.value)}
                  placeholder={isHi ? "आलू, प्याज, भिंडी, पनीर खोजें..." : "Search potato, bhindi, paneer..."}
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-800 dark:text-neutral-200 placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-[#C2410C]"
                />
              </div>

              {/* Available Ingredients Heading & Subtext */}
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-2">
                <div>
                  <h3 className="text-sm font-extrabold text-neutral-800 dark:text-neutral-100">
                    {isHi ? "सब्जियां एवं सामग्री" : "Vegetables & Staples"}
                  </h3>
                  <p className="text-[11px] text-neutral-600 dark:text-neutral-300 font-medium">
                    {isHi
                      ? (selectedCount === totalCount ? 'सभी 23 सामग्री चुनी गईं' : `${totalCount} में से ${selectedCount} सामग्री चुनी गईं`)
                      : (selectedCount === totalCount ? 'All 23 staples selected' : `${selectedCount} of ${totalCount} items selected`)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {selectedCount < totalCount ? (
                    <button
                      onClick={handleSelectAll}
                      className="text-xs font-bold text-[#C2410C] hover:underline cursor-pointer"
                    >
                      {isHi ? 'सभी चुनें' : 'Select All'}
                    </button>
                  ) : (
                    <button
                      onClick={handleResetToPopular}
                      className="text-xs font-bold text-neutral-500 hover:text-rose-500 cursor-pointer"
                    >
                      {isHi ? 'रीसेट' : 'Reset'}
                    </button>
                  )}
                </div>
              </div>

              {/* Toggleable Vegetable Rows */}
              <div className="space-y-1.5 max-h-[380px] overflow-y-auto pr-1">
                {displayedVegetables.map((veg) => {
                  const isChecked = selectedVegIds.includes(veg.id);
                  return (
                    <div
                      key={veg.id}
                      onClick={() => toggleVegetable(veg.id)}
                      className={`rounded-xl p-2.5 flex items-center justify-between cursor-pointer select-none transition border ${
                        isChecked
                          ? 'bg-[#FAF5EE] dark:bg-neutral-800/80 border-[#EFE5D8] dark:border-neutral-700/80 hover:bg-[#F5ECE0]'
                          : 'bg-white dark:bg-neutral-900 border-neutral-200/60 dark:border-neutral-800 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {/* Orange Square Checkbox */}
                        <div className={`w-4 h-4 rounded-[4px] flex items-center justify-center transition-all ${
                          isChecked
                            ? 'bg-[#C2410C] text-white shadow-xs'
                            : 'border-2 border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900'
                        }`}>
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>

                        {/* Food Icon & Ingredient Name */}
                        <div className="flex items-center gap-2">
                          <span className="text-base leading-none" role="img" aria-label={veg.name}>
                            {veg.icon}
                          </span>
                          <div>
                            <span className="text-xs font-bold text-neutral-800 dark:text-neutral-100">
                              {isHi ? veg.hindiName : veg.name}
                            </span>
                            <span className="text-[10px] text-neutral-600 dark:text-neutral-300 ml-1.5 font-normal">
                              ({isHi ? veg.name : veg.hindiName})
                            </span>
                          </div>
                        </div>
                      </div>

                      <span className="text-[10px] font-semibold text-neutral-600 dark:text-neutral-300">
                        {isChecked ? (isHi ? 'शामिल ✓' : 'Ready ✓') : (isHi ? '+ जोड़ें' : '+ Add')}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Show All / Show Fewer Toggle (When not searching) */}
              {!searchVegQuery && (
                <div className="flex items-center justify-center pt-1 border-t border-neutral-100 dark:border-neutral-800">
                  <button
                    type="button"
                    onClick={() => setShowAllVeggies(prev => !prev)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-[#FCEEE3] text-xs font-bold text-neutral-700 dark:text-neutral-200 transition cursor-pointer"
                  >
                    <span>
                      {showAllVeggies 
                        ? (isHi ? 'प्रमुख 10 सामग्री दिखाएं' : 'Show Top 10 Essentials') 
                        : (isHi ? `सभी 23 सब्जियां देखें (+${INDIAN_VEGETABLES.length - 10} और)` : `Show All 23 Vegetables (+${INDIAN_VEGETABLES.length - 10} more)`)}
                    </span>
                    {showAllVeggies ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              )}

              {/* Cost Estimate Box: Soft peach/beige (#FCEEE3) in Indian Rupees ₹ */}
              <div className="bg-[#FCEEE3] dark:bg-amber-950/30 border border-[#F5DDD0] dark:border-amber-900/40 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black uppercase tracking-wider text-[#7C2D12] dark:text-amber-300 flex items-center gap-1">
                    <span>₹</span> {isHi ? "सामग्री राशन लागत अनुमान" : "Grocery Cost Estimate"}
                  </span>
                  <span className="text-[10px] font-bold text-neutral-500 dark:text-neutral-400">
                    {isHi ? "आधारभूत किराना सूची" : "Baseline Grocery Index"}
                  </span>
                </div>

                <div className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white leading-tight font-mono">
                  {selectedCount === totalCount
                    ? (isHi ? '₹140–₹220 • 4 लोगों के लिए' : '₹140–₹220 • For 4 people')
                    : (isHi ? `${dynamicCost} • 4 लोगों के लिए` : `${dynamicCost} • For 4 people`)}
                </div>

                <p className="text-[11px] text-neutral-600 dark:text-neutral-400 leading-snug">
                  {isHi ? "अनुमानित राशन खर्च • ज़ायका की आधारभूत किराना दरों पर आधारित" : "Estimated grocery cost • Based on Zaayka’s baseline Indian grocery rates"}
                </p>

                {/* Savings Pill */}
                <div className="pt-1.5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-300/80 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold shadow-2xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 stroke-[2.5]" />
                    <span>{isHi ? "बचत: रेस्टोरेंट की तुलना में ~₹120 की बचत • शून्य भोजन बर्बादी" : "Save: ~₹120 vs restaurant dining • Zero food waste"}</span>
                  </div>
                </div>
              </div>

              {/* Action Button & Auto-Refresh Note */}
              <div className="space-y-2 pt-1">
                <button
                  onClick={handleResetToPopular}
                  className="w-full bg-[#C2410C] hover:bg-[#9A3412] active:scale-[0.99] text-white font-bold py-3 px-4 rounded-xl shadow-xs transition flex items-center justify-center gap-2 text-xs sm:text-sm cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 stroke-[2.5]" />
                  <span>{isHi ? "लोकप्रिय बुनियादी सामग्री पर रीसेट करें" : "Reset to Popular Staples"}</span>
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-500 dark:text-neutral-400 text-center font-medium">
                  <Info className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                  <span>{isHi ? "लाइव सिंक: हर क्लिक पर रेसिपी लिस्ट तुरंत अपडेट होती है" : "Instant sync: Recipe list updates with every tap"}</span>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* =========================================================================
            RIGHT COLUMN — FILTERED RECIPES CARD
        ========================================================================= */}
        <div className="lg:col-span-7 xl:col-span-7">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-[20px] border border-[#F2E8DC] dark:border-neutral-800 shadow-md shadow-orange-950/5 overflow-hidden transition-all duration-200">
            
            {/* Card Header: Solid orange bar with chef-hat icon and "{X} recipes found" badge */}
            <div className="w-full bg-[#C2410C] text-white px-5 sm:px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-xs">
                  <ChefHat className="w-4 h-4 text-white stroke-[2.5]" />
                </div>
                <div>
                  <h2 className="text-sm sm:text-base font-extrabold tracking-tight text-white leading-tight">
                    {isHi ? "बनने वाली रेसिपीज़" : "Matching Recipes"}
                  </h2>
                  <p className="text-[10px] sm:text-[11px] text-orange-100 font-medium">
                    {isHi ? "आपकी सामग्री से तुरंत बनने के लिए तैयार" : "Ready to Cook with Your Ingredients"}
                  </p>
                </div>
              </div>

              {/* White pill badge showing "X recipes found" */}
              <span className="text-xs font-black px-3 py-1 rounded-full bg-white text-[#C2410C] shadow-xs select-none">
                {isHi ? `${matchedRecipes.length} रेसिपीज़ मिलीं` : `${matchedRecipes.length} recipes found`}
              </span>
            </div>

            {/* Card Body */}
            <div className="p-5 sm:p-6 space-y-4">
              
              {/* Quick Filter Pills Row */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                <button
                  onClick={() => setActiveChip('all')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition shrink-0 shadow-xs cursor-pointer ${
                    activeChip === 'all'
                      ? 'bg-[#C2410C] text-white'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200'
                  }`}
                >
                  {isHi ? `सभी मैच (${matchedRecipes.length})` : `All Matches (${matchedRecipes.length})`}
                </button>

                <button
                  onClick={() => setActiveChip(activeChip === 'quick' ? 'all' : 'quick')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition shrink-0 cursor-pointer ${
                    activeChip === 'quick'
                      ? 'bg-[#C2410C] text-white font-bold shadow-xs'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200'
                  }`}
                >
                  {isHi ? "⚡ 30 मिनट से कम" : "Quick Under 30 Mins"}
                </button>

                <button
                  onClick={() => setActiveChip(activeChip === 'veg' ? 'all' : 'veg')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition shrink-0 cursor-pointer ${
                    activeChip === 'veg'
                      ? 'bg-[#C2410C] text-white font-bold shadow-xs'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200'
                  }`}
                >
                  {isHi ? "🌱 शुद्ध शाकाहारी" : "Pure Vegetarian"}
                </button>
              </div>

              {/* Matched Recipe Cards List */}
              <div className="space-y-3.5">
                {matchedRecipes.length === 0 ? (
                  <div className="p-8 text-center rounded-2xl bg-[#FAF5EE] dark:bg-neutral-800/40 border border-[#EFE5D8] dark:border-neutral-700/60 space-y-2">
                    <AlertCircle className="w-8 h-8 text-[#C2410C] dark:text-orange-400 mx-auto" />
                    <p className="text-sm font-bold text-neutral-800 dark:text-neutral-200">
                      {isHi ? "कोई मैचिंग रेसिपी नहीं मिली" : "No matching recipes found"}
                    </p>
                    <p className="text-xs text-neutral-600 dark:text-neutral-300 max-w-sm mx-auto">
                      {isHi ? "बाईं ओर से और सब्जियां (जैसे आलू, प्याज, टमाटर या पनीर) चुनें ताकि स्वादिष्ट भारतीय रेसिपीज़ अनलॉक हों!" : "Try selecting more vegetables on the left (like Potato, Onion, Tomato, or Paneer) to unlock delicious Indian meals!"}
                    </p>
                    <button
                      onClick={handleResetToPopular}
                      className="mt-2 text-xs font-bold text-[#C2410C] hover:text-[#9A3412] hover:underline cursor-pointer"
                    >
                      {isHi ? "लोकप्रिय सामग्री पर रीसेट करें →" : "Reset to popular essentials →"}
                    </button>
                  </div>
                ) : (
                  matchedRecipes.map((item) => {
                    const recipe = item.recipe;
                    const recipeTitle = getCleanRecipeTitle(recipe, isHi ? 'hi' : 'en') || recipe.title;
                    const totalTime = (recipe.prep_time_mins || 15) + (recipe.cook_time_mins || 20);

                    return (
                      <div
                        key={recipe.id || recipe.slug}
                        className="bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 hover:border-orange-200 dark:hover:border-neutral-700 p-3 sm:p-4 shadow-xs hover:shadow-warm transition flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4"
                      >
                        {/* Left: Square rounded food photo with Zaayka branded fallback */}
                        <RecipeImage
                          src={recipe.image_url}
                          alt={recipeTitle}
                          className="w-full h-full object-cover"
                          containerClassName="w-full sm:w-28 sm:h-28 md:w-32 md:h-32 h-44 rounded-2xl shrink-0 border border-neutral-100 dark:border-neutral-700/60 shadow-xs"
                        />

                        {/* Content details */}
                        <div className="flex-1 min-w-0 space-y-2 w-full">
                          
                          {/* Top Row: Title + Green pill badge */}
                          <div className="flex items-start sm:items-center justify-between gap-2 flex-wrap">
                            <h3 className="text-base font-black text-neutral-900 dark:text-white tracking-tight">
                              {recipeTitle}
                            </h3>

                            {/* Green Pill Badge: "Uses X of your veggies ✓" */}
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[11px] font-bold shrink-0 shadow-2xs">
                              <span>{isHi ? `${item.matchCount} सब्जियां शामिल` : `Uses ${item.matchCount} veggies`}</span>
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                          </div>

                          {/* Serving & Time line */}
                          <div className="flex items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-[#C2410C] dark:text-orange-400" />
                              {totalTime} {isHi ? 'मिनट' : 'mins'}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3.5 h-3.5 text-neutral-400" />
                              {isHi ? `${recipe.servings || 4} लोग` : `Serves ${recipe.servings || 4}`}
                            </span>
                            <span>•</span>
                            <span className="capitalize">{recipe.difficulty || 'Medium'}</span>
                          </div>

                          {/* Matched Veggies Strip */}
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {item.matchedVeggies.map((v) => (
                              <span
                                key={v.id}
                                className="px-2 py-0.5 rounded-md bg-[#FCEEE3] dark:bg-amber-950/40 text-[#C2410C] dark:text-orange-300 text-[10px] font-bold border border-orange-200/50"
                              >
                                {v.icon} {isHi ? v.hindiName : v.name}
                              </span>
                            ))}
                          </div>

                          {/* Bottom Row: Rating + "View Recipe →" button */}
                          <div className="flex items-center justify-between pt-2 border-t border-neutral-100 dark:border-neutral-800/80">
                            <div className="flex items-center gap-1.5 text-xs text-neutral-600 dark:text-neutral-300 font-semibold">
                              <span className="flex items-center text-amber-500 font-bold">
                                {recipe.rating || 4.8} ★
                              </span>
                              <span className="text-neutral-300 dark:text-neutral-600">•</span>
                              <span className="text-neutral-500 dark:text-neutral-400 font-medium">
                                {recipe.category_label || recipe.cuisine_region || 'Indian Classic'}
                              </span>
                            </div>

                            {/* Soft-peach "View Recipe →" button */}
                            <button
                              onClick={() => handleViewRecipe(recipe)}
                              className="px-4 py-1.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold transition flex items-center gap-1 active:scale-95 shadow-xs cursor-pointer"
                            >
                              <span>{isHi ? "विधि देखें" : "Cook Recipe"}</span>
                              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                            </button>
                          </div>

                        </div>
                      </div>
                    );
                  })
                )}
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* How It Works Section (Step-by-Step Fact Guide) */}
      <section className="bg-white dark:bg-[#1E1E1E] border border-[#F2E8DC] dark:border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="border-b border-[#F2E8DC] dark:border-neutral-800 pb-3">
          <h2 className="text-lg sm:text-xl font-black text-neutral-900 dark:text-white">
            {isHi ? "स्मार्ट फ्रिज व पैंट्री फाइंडर कैसे काम करता है?" : "How Zaayka's Indian Fridge & Pantry Matcher Works"}
          </h2>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
            {isHi ? "बिना बाज़ार गए अपने घर में उपलब्ध सब्जियों से पौष्टिक और स्वादिष्ट भोजन तैयार करने के 3 आसान कदम:" : "Three simple steps to transform vegetables and pantry staples into authentic home-cooked meals:"}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-neutral-600 dark:text-neutral-300">
          <div className="space-y-2 p-4 rounded-2xl bg-[#FFFDF9] dark:bg-[#251A14] border border-[#F3E5D8] dark:border-[#3E281C]">
            <div className="w-8 h-8 rounded-full bg-[#C2410C] text-white flex items-center justify-center font-black text-sm">1</div>
            <h3 className="font-bold text-sm text-[#1F2937] dark:text-white">{isHi ? "1. फ्रिज व पैंट्री सामग्री चुनें" : "1. Select Fridge & Pantry Items"}</h3>
            <p className="leading-relaxed">
              {isHi 
                ? "अपनी रसोई, फ्रिज या सब्जी की टोकरी में उपलब्ध 2 या अधिक सामग्री (जैसे आलू, प्याज, टमाटर, पनीर, दही, या बची हुई सामग्री) पर टिक करें।"
                : "Check off 2 or more vegetables, dairy items, or pantry staples currently in your refrigerator (such as potatoes, onions, tomatoes, spinach, or paneer)."}
            </p>
          </div>
          <div className="space-y-2 p-4 rounded-2xl bg-[#FFFDF9] dark:bg-[#251A14] border border-[#F3E5D8] dark:border-[#3E281C]">
            <div className="w-8 h-8 rounded-full bg-[#C2410C] text-white flex items-center justify-center font-black text-sm">2</div>
            <h3 className="font-bold text-sm text-[#1F2937] dark:text-white">{isHi ? "2. स्मार्ट भारतीय रेसिपी मैचिंग" : "2. Instant Recipe Compatibility"}</h3>
            <p className="leading-relaxed">
              {isHi
                ? "हमारा कलिनरी एल्गोरिदम तुरंत 100% परखी हुई भारतीय रेसिपीज को स्कोर करता है और अधिकतम मैच होने वाले व्यंजनों को सबसे ऊपर दिखाता है।"
                : "Our culinary engine scores authentic Indian dishes against your selection, prioritizing meals you can prepare immediately without extra grocery runs."}
            </p>
          </div>
          <div className="space-y-2 p-4 rounded-2xl bg-[#FFFDF9] dark:bg-[#251A14] border border-[#F3E5D8] dark:border-[#3E281C]">
            <div className="w-8 h-8 rounded-full bg-[#C2410C] text-white flex items-center justify-center font-black text-sm">3</div>
            <h3 className="font-bold text-sm text-[#1F2937] dark:text-white">{isHi ? "3. लाइव टाइमर के साथ पकाएं" : "3. Cook with Step Timers"}</h3>
            <p className="leading-relaxed">
              {isHi
                ? "स्टेप-बाय-स्टेप निर्देशों, सटीक मसालों के माप और लाइव कुकिंग टाइमर के साथ प्रामाणिक स्वाद बनाएं ताकि कोई भी मसाला जले नहीं।"
                : "Follow kitchen-tested step instructions with integrated countdown timers and sensory doneness cues so your spices never scorch."}
            </p>
          </div>
        </div>
      </section>

      {/* Popular Indian Fridge Ingredient Combinations (Semantic Crawlable Internal Links) */}
      <section className="bg-white dark:bg-[#1E1E1E] border border-[#F2E8DC] dark:border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="border-b border-[#F2E8DC] dark:border-neutral-800 pb-3">
          <h2 className="text-lg sm:text-xl font-black text-neutral-900 dark:text-white">
            {isHi ? "लोकप्रिय भारतीय फ्रिज सामग्री संयोजन (Popular Fridge Combos)" : "Popular Indian Fridge Ingredient Combinations"}
          </h2>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
            {isHi ? "अक्सर भारतीय घरों के फ्रिज में उपलब्ध रहने वाली आम सामग्रियों से बनने वाले प्रामाणिक व्यंजन:" : "Quick culinary inspiration for common ingredient pairings found in Indian home kitchens:"}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Combo 1: Aloo + Matar + Tomato */}
          <div className="bg-[#FFFDF9] dark:bg-[#251A14] rounded-2xl border border-[#F3E5D8] dark:border-[#3E281C] p-4 space-y-3">
            <span className="inline-block px-2.5 py-1 rounded text-xs font-bold bg-[#FCEEE3] text-[#9A3412]">
              🥔 {isHi ? 'आलू + मटर + टमाटर' : 'Aloo + Matar + Tomato'}
            </span>
            <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">{isHi ? 'बनने वाले लोकप्रिय व्यंजन:' : 'Matching Dishes on Zaayka:'}</h3>
            <div className="space-y-2">
              <a href={isHi ? '/hi/recipe/aloo-gobhi-matar' : '/recipe/aloo-gobhi-matar'} className="p-2.5 rounded-xl border border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-[#1E1E1E] hover:border-[#C2410C] transition flex items-center justify-between group">
                <span className="font-bold text-xs group-hover:text-[#C2410C] text-neutral-800 dark:text-neutral-200">{isHi ? 'आलू गोभी मटर' : 'Aloo Gobhi Matar'}</span>
                <span className="text-[11px] text-neutral-500">⏱️ 25m →</span>
              </a>
              <a href={isHi ? '/hi/recipe/bhandare-wali-aloo-tamatar-sabzi-cooker' : '/recipe/bhandare-wali-aloo-tamatar-sabzi-cooker'} className="p-2.5 rounded-xl border border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-[#1E1E1E] hover:border-[#C2410C] transition flex items-center justify-between group">
                <span className="font-bold text-xs group-hover:text-[#C2410C] text-neutral-800 dark:text-neutral-200">{isHi ? 'भंडारे वाली आलू टमाटर सब्जी' : 'Bhandare Wali Aloo Tamatar'}</span>
                <span className="text-[11px] text-neutral-500">⏱️ 20m →</span>
              </a>
            </div>
          </div>

          {/* Combo 2: Paneer + Capsicum + Onion */}
          <div className="bg-[#FFFDF9] dark:bg-[#251A14] rounded-2xl border border-[#F3E5D8] dark:border-[#3E281C] p-4 space-y-3">
            <span className="inline-block px-2.5 py-1 rounded text-xs font-bold bg-[#FCEEE3] text-[#9A3412]">
              🧀 {isHi ? 'पनीर + शिमला मिर्च + प्याज' : 'Paneer + Capsicum + Onion'}
            </span>
            <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">{isHi ? 'बनने वाले लोकप्रिय व्यंजन:' : 'Matching Dishes on Zaayka:'}</h3>
            <div className="space-y-2">
              <a href={isHi ? '/hi/recipe/paneer-butter-masala' : '/recipe/paneer-butter-masala'} className="p-2.5 rounded-xl border border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-[#1E1E1E] hover:border-[#C2410C] transition flex items-center justify-between group">
                <span className="font-bold text-xs group-hover:text-[#C2410C] text-neutral-800 dark:text-neutral-200">{isHi ? 'शाही पनीर बटर मसाला' : 'Paneer Butter Masala'}</span>
                <span className="text-[11px] text-neutral-500">⏱️ 40m →</span>
              </a>
              <a href={isHi ? '/hi/recipe/bina-oven-tandoori-paneer-tikka-on-tawa' : '/recipe/bina-oven-tandoori-paneer-tikka-on-tawa'} className="p-2.5 rounded-xl border border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-[#1E1E1E] hover:border-[#C2410C] transition flex items-center justify-between group">
                <span className="font-bold text-xs group-hover:text-[#C2410C] text-neutral-800 dark:text-neutral-200">{isHi ? 'तवा तंदूरी पनीर टिक्का' : 'Tandoori Paneer Tikka (Tawa)'}</span>
                <span className="text-[11px] text-neutral-500">⏱️ 25m →</span>
              </a>
            </div>
          </div>

          {/* Combo 3: Besan + Curd (Dahi) */}
          <div className="bg-[#FFFDF9] dark:bg-[#251A14] rounded-2xl border border-[#F3E5D8] dark:border-[#3E281C] p-4 space-y-3">
            <span className="inline-block px-2.5 py-1 rounded text-xs font-bold bg-[#FCEEE3] text-[#9A3412]">
              🥣 {isHi ? 'बेसन + दही' : 'Besan + Curd (Dahi)'}
            </span>
            <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">{isHi ? 'बनने वाले लोकप्रिय व्यंजन:' : 'Matching Dishes on Zaayka:'}</h3>
            <div className="space-y-2">
              <a href={isHi ? '/hi/recipe/10-minute-paneer-stuffed-besan-cheela' : '/recipe/10-minute-paneer-stuffed-besan-cheela'} className="p-2.5 rounded-xl border border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-[#1E1E1E] hover:border-[#C2410C] transition flex items-center justify-between group">
                <span className="font-bold text-xs group-hover:text-[#C2410C] text-neutral-800 dark:text-neutral-200">{isHi ? 'पनीर स्टफ्ड बेसन चीला' : 'Paneer Stuffed Besan Cheela'}</span>
                <span className="text-[11px] text-neutral-500">⏱️ 15m →</span>
              </a>
              <a href={isHi ? '/hi/recipe/besan-ladoo' : '/recipe/besan-ladoo'} className="p-2.5 rounded-xl border border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-[#1E1E1E] hover:border-[#C2410C] transition flex items-center justify-between group">
                <span className="font-bold text-xs group-hover:text-[#C2410C] text-neutral-800 dark:text-neutral-200">{isHi ? 'दानेदार बेसन लड्डू' : 'Ghee Roasted Besan Ladoo'}</span>
                <span className="text-[11px] text-neutral-500">⏱️ 30m →</span>
              </a>
            </div>
          </div>

          {/* Combo 4: Leftover Cooked Rice + Mixed Veggies */}
          <div className="bg-[#FFFDF9] dark:bg-[#251A14] rounded-2xl border border-[#F3E5D8] dark:border-[#3E281C] p-4 space-y-3">
            <span className="inline-block px-2.5 py-1 rounded text-xs font-bold bg-[#FCEEE3] text-[#9A3412]">
              🍚 {isHi ? 'बचे चावल + मिक्स वेज' : 'Leftover Rice + Mixed Veggies'}
            </span>
            <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">{isHi ? 'बनने वाले लोकप्रिय व्यंजन:' : 'Matching Dishes on Zaayka:'}</h3>
            <div className="space-y-2">
              <a href={isHi ? '/hi/recipe/mumbai-street-style-tawa-pulao-leftover-rice' : '/recipe/mumbai-street-style-tawa-pulao-leftover-rice'} className="p-2.5 rounded-xl border border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-[#1E1E1E] hover:border-[#C2410C] transition flex items-center justify-between group">
                <span className="font-bold text-xs group-hover:text-[#C2410C] text-neutral-800 dark:text-neutral-200">{isHi ? 'मुंबई स्ट्रीट स्टाइल तवा पुलाव' : 'Mumbai Street Tawa Pulao'}</span>
                <span className="text-[11px] text-neutral-500">⏱️ 20m →</span>
              </a>
              <a href={isHi ? '/hi/recipe/veg-pulao' : '/recipe/veg-pulao'} className="p-2.5 rounded-xl border border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-[#1E1E1E] hover:border-[#C2410C] transition flex items-center justify-between group">
                <span className="font-bold text-xs group-hover:text-[#C2410C] text-neutral-800 dark:text-neutral-200">{isHi ? 'शाही वेज पुलाव' : 'Royal Vegetable Pulao'}</span>
                <span className="text-[11px] text-neutral-500">⏱️ 30m →</span>
              </a>
            </div>
          </div>

          {/* Combo 5: Bread + Boiled Potato */}
          <div className="bg-[#FFFDF9] dark:bg-[#251A14] rounded-2xl border border-[#F3E5D8] dark:border-[#3E281C] p-4 space-y-3">
            <span className="inline-block px-2.5 py-1 rounded text-xs font-bold bg-[#FCEEE3] text-[#9A3412]">
              🥪 {isHi ? 'ब्रेड + उबले आलू' : 'Bread + Boiled Potato'}
            </span>
            <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">{isHi ? 'बनने वाले लोकप्रिय व्यंजन:' : 'Matching Dishes on Zaayka:'}</h3>
            <div className="space-y-2">
              <a href={isHi ? '/hi/recipe/delhi-style-crispy-aloo-tikki-chaat' : '/recipe/delhi-style-crispy-aloo-tikki-chaat'} className="p-2.5 rounded-xl border border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-[#1E1E1E] hover:border-[#C2410C] transition flex items-center justify-between group">
                <span className="font-bold text-xs group-hover:text-[#C2410C] text-neutral-800 dark:text-neutral-200">{isHi ? 'दिल्ली स्टाइल कुरकुरी आलू टिक्की' : 'Delhi Style Aloo Tikki Chaat'}</span>
                <span className="text-[11px] text-neutral-500">⏱️ 25m →</span>
              </a>
              <a href={isHi ? '/hi/recipe/crispy-samosa' : '/recipe/crispy-samosa'} className="p-2.5 rounded-xl border border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-[#1E1E1E] hover:border-[#C2410C] transition flex items-center justify-between group">
                <span className="font-bold text-xs group-hover:text-[#C2410C] text-neutral-800 dark:text-neutral-200">{isHi ? 'कुरकुरा पंजाबी समोसा' : 'Crispy Punjabi Samosa'}</span>
                <span className="text-[11px] text-neutral-500">⏱️ 35m →</span>
              </a>
            </div>
          </div>

          {/* Combo 6: Spinach (Palak) + Paneer / Dal */}
          <div className="bg-[#FFFDF9] dark:bg-[#251A14] rounded-2xl border border-[#F3E5D8] dark:border-[#3E281C] p-4 space-y-3">
            <span className="inline-block px-2.5 py-1 rounded text-xs font-bold bg-[#FCEEE3] text-[#9A3412]">
              🥬 {isHi ? 'पालक + पनीर / दाल' : 'Spinach (Palak) + Paneer/Dal'}
            </span>
            <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">{isHi ? 'बनने वाले लोकप्रिय व्यंजन:' : 'Matching Dishes on Zaayka:'}</h3>
            <div className="space-y-2">
              <a href={isHi ? '/hi/recipe/palak-paneer' : '/recipe/palak-paneer'} className="p-2.5 rounded-xl border border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-[#1E1E1E] hover:border-[#C2410C] transition flex items-center justify-between group">
                <span className="font-bold text-xs group-hover:text-[#C2410C] text-neutral-800 dark:text-neutral-200">{isHi ? 'लहसुनी पालक पनीर' : 'Restaurant Style Palak Paneer'}</span>
                <span className="text-[11px] text-neutral-500">⏱️ 30m →</span>
              </a>
              <a href={isHi ? '/hi/recipe/dhaba-style-yellow-dal-tadka-15-mins' : '/recipe/dhaba-style-yellow-dal-tadka-15-mins'} className="p-2.5 rounded-xl border border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-[#1E1E1E] hover:border-[#C2410C] transition flex items-center justify-between group">
                <span className="font-bold text-xs group-hover:text-[#C2410C] text-neutral-800 dark:text-neutral-200">{isHi ? 'ढाबा स्टाइल पीली दाल तड़का' : 'Dhaba Style Dal Tadka'}</span>
                <span className="text-[11px] text-neutral-500">⏱️ 15m →</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* In-Depth Smart Pantry Tool Overview & Visible FAQs (350+ words, <20% overlap) */}
      <ListingSeoSection seoData={seoData} isHi={isHi} />

    </div>
  );
}

