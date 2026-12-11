import React, { useState, useMemo, useEffect } from 'react';
import {
  Flame, Star, ChefHat, Users, Clock, Heart,
  ArrowRight, Sparkles, Check, ChevronRight, ChevronDown, ChevronUp, Scale,
  ShieldCheck, CheckCircle2, Calendar, Utensils,
  Camera, FileText, Lock, RotateCcw
} from 'lucide-react';
import { useRecipes } from '../context/RecipeContext';
import { useLanguage } from '../context/LanguageContext';
import { INDIAN_VEGETABLES, matchRecipesByVegetables } from '../data/fridgeVegetables';
import RecipeImage from './RecipeImage';
import TrendingDiscoverySection from './TrendingDiscoverySection';
import { getCleanRecipeTitle, getCleanRecipeDescription } from '../data/recipeTitlesI18n';
import {
  formatTimeDisplay,
  formatDifficulty,
  getLocalizedFestivalLabel
} from '../utils/localizationFormatters';
import { getTotalMins } from '../utils/recipeTime.js';
import { getRegionBadge } from '../utils/recipeLabels';

const FESTIVAL_CATEGORIES = [
  { id: 'all', label: 'All Specials', icon: '✨', path: '/festivals' },
  { id: 'diwali', label: 'Diwali', icon: '🪔', path: '/festival/diwali-special-recipes' },
  { id: 'eid', label: 'Eid Special', icon: '🌙', path: '/festival/eid-special-recipes' },
  { id: 'holi', label: 'Holi', icon: '🎨', path: '/festival/holi-special-recipes' },
  { id: 'navratri', label: 'Navratri / Vrat', icon: '🙏', path: '/festival/navratri-durga-puja-special-recipes' },
  { id: 'ganesh-chaturthi', label: 'Ganesh Utsav', icon: '🐘', path: '/festival/ganesh-chaturthi-special-recipes' },
  { id: 'pongal-makar-sankranti', label: 'Makar Sankranti', icon: '🌾', path: '/festival/pongal-makar-sankranti-special-recipes' },
  { id: 'onam', label: 'Onam Sadya', icon: '🍃', path: '/festival/onam-special-recipes' },
];

const FESTIVAL_RECIPES = [
  {
    id: 'diwali-1',
    slug: 'kaju-katli',
    title: 'Silver Leaf Kaju Katli',
    category: 'diwali',
    categoryLabel: 'Diwali Special',
    prepTime: '20 min',
    cookTime: '15 min',
    difficulty: 'Easy',
    image_url: '/images/recipes/kaju-katli.webp',
    description: 'Diamond cut delicate cashew fudge infused with cardamom and topped with traditional silver vark.',
    cuisine_region: 'North Indian',
    dietary_type: 'veg',
    servings: 6,
  },
  {
    id: 'diwali-2',
    slug: 'besan-ladoo',
    title: 'Besan Ladoo Recipe (Danedar, Diwali Special)',
    category: 'diwali',
    categoryLabel: 'Diwali Special',
    prepTime: '15 min',
    cookTime: '30 min',
    difficulty: 'Easy',
    image_url: '/images/recipes/besan-ladoo.webp',
    description: 'Aromatic roasted gram flour spherical sweets flavored with green cardamom, roasted almonds, and desi ghee.',
    cuisine_region: 'North Indian',
    dietary_type: 'veg',
    servings: 8,
  },
  {
    id: 'eid-1',
    slug: 'hyderabadi-dum-biryani',
    title: 'Hyderabadi Chicken Dum Biryani',
    category: 'eid',
    categoryLabel: 'Eid Special',
    prepTime: '30 min',
    cookTime: '45 min',
    difficulty: 'Medium',
    image_url: '/images/recipes/hyderabadi-dum-biryani.webp',
    description: 'Slow-cooked layered basmati rice and marinated tender chicken sealed with dough and steamed on fragrant dum.',
    cuisine_region: 'Hyderabadi',
    dietary_type: 'non_veg',
    servings: 5,
  },
  {
    id: 'eid-2',
    slug: 'mutton-curry',
    title: 'Homestyle Mutton Curry (Slow-Simmered)',
    category: 'eid',
    categoryLabel: 'Eid Special',
    prepTime: '40 min',
    cookTime: '60 min',
    difficulty: 'Hard',
    image_url: '/images/recipes/mutton-curry.webp',
    description: 'Tender baby goat pieces cooked in aromatic spices with fragrant saffron basmati rice, golden potatoes, and meetha ittar.',
    cuisine_region: 'Kolkata',
    dietary_type: 'non_veg',
    servings: 6,
  },
  {
    id: 'holi-2',
    slug: 'delhi-style-crispy-aloo-tikki-chaat',
    title: 'Delhi Street-Style Crispy Aloo Tikki Chaat',
    category: 'holi',
    categoryLabel: 'Holi Special',
    prepTime: '30 min',
    cookTime: '20 min',
    difficulty: 'Medium',
    image_url: '/images/recipes/delhi-style-crispy-aloo-tikki-chaat.webp',
    description: 'Soft urad dal vadas soaked in whipped yogurt, topped with tangy imli chutney and roasted cumin.',
    cuisine_region: 'Delhi Street Food',
    dietary_type: 'veg',
    servings: 5,
  },
  {
    id: 'holi-3',
    slug: 'mawa-gujiya',
    title: 'Crispy Mawa Gujiya (Karanji)',
    category: 'holi',
    categoryLabel: 'Holi Special',
    prepTime: '25 min',
    cookTime: '20 min',
    difficulty: 'Medium',
    image_url: '/images/recipes/mawa-gujiya.webp',
    description: 'Festive crescent-shaped dumplings with a flaky pastry shell stuffed with roasted khoya, grated coconut, and cardamom.',
    cuisine_region: 'North Indian',
    dietary_type: 'veg',
    servings: 6,
  },
  {
    id: 'navratri-1',
    slug: 'sabudana-khichdi-navratri-vrat',
    title: 'Non-Sticky Sabudana Khichdi',
    category: 'navratri',
    categoryLabel: 'Navratri / Vrat',
    prepTime: '15 min',
    cookTime: '15 min',
    difficulty: 'Easy',
    image_url: '/images/recipes/sabudana-khichdi-navratri-vrat.webp',
    description: 'Perfect non-sticky tapioca pearls tossed with coarse roasted peanuts, boiled potatoes, green chillies, and sendha namak.',
    cuisine_region: 'Maharashtrian',
    dietary_type: 'veg',
    servings: 3,
  },
  {
    id: 'ganesh-1',
    slug: 'halwai-style-crispy-khasta-moong-dal-kachori',
    title: 'Halwai-Style Crispy Khasta Moong Dal Kachori',
    category: 'ganesh-chaturthi',
    categoryLabel: 'Ganesh Utsav',
    prepTime: '20 min',
    cookTime: '25 min',
    difficulty: 'Medium',
    image_url: '/images/recipes/halwai-style-crispy-khasta-moong-dal-kachori.webp',
    description: 'Traditional festive prasad feast featuring flaky spiced ajwain mathris and saffron-soaked sweet vermicelli feni.',
    cuisine_region: 'Punjabi',
    dietary_type: 'veg',
    servings: 4,
  },
  {
    id: 'ganesh-2',
    slug: 'aloo-gobhi-matar',
    title: 'Dhaba Style Aloo Gobhi Matar (Dry Sabzi, 35 Min)',
    category: 'ganesh-chaturthi',
    categoryLabel: 'Ganesh Utsav',
    prepTime: '15 min',
    cookTime: '25 min',
    difficulty: 'Easy',
    image_url: '/images/recipes/aloo-gobhi-matar.webp',
    description: 'Golden baby potatoes simmered in a luscious curd and cashew gravy perfumed with roasted kasuri methi and whole spices.',
    cuisine_region: 'Punjabi',
    dietary_type: 'veg',
    servings: 4,
  },
  {
    id: 'ganesh-3',
    slug: 'mysore-pak',
    title: 'Mysore Pak (Soft Ghee Sweet, Home Method)',
    category: 'ganesh-chaturthi',
    categoryLabel: 'Ganesh Utsav',
    prepTime: '15 min',
    cookTime: '20 min',
    difficulty: 'Easy',
    image_url: '/images/recipes/mysore-pak.webp',
    description: 'Classic slow-cooked ground basmati rice pudding set in chilled earthenware shikoras, scented with saffron and rose water.',
    cuisine_region: 'Awadhi',
    dietary_type: 'veg',
    servings: 4,
  },
  {
    id: 'onam-1',
    slug: 'curd-rice',
    title: 'Curd Rice Recipe (Thayir Sadam, Lunchbox Ready)',
    category: 'onam',
    categoryLabel: 'Onam Sadya',
    prepTime: '15 min',
    cookTime: '30 min',
    difficulty: 'Medium',
    image_url: '/images/recipes/curd-rice.webp',
    description: 'Creamy tempered South Indian yogurt rice with mustard seeds, curry leaves, ginger, and roasted cashews.',
    cuisine_region: 'South Indian',
    dietary_type: 'veg',
    servings: 4,
  },
  {
    id: 'onam-2',
    slug: 'veg-pulao',
    title: 'Veg Pulao Recipe (Ghee Basmati, 50 Min)',
    category: 'onam',
    categoryLabel: 'Onam Sadya',
    prepTime: '10 min',
    cookTime: '25 min',
    difficulty: 'Easy',
    image_url: '/images/recipes/veg-pulao.webp',
    description: 'Fragrant whole-spice basmati rice cooked with garden vegetables, green peas, and roasted ghee cashews.',
    cuisine_region: 'North Indian',
    dietary_type: 'veg',
    servings: 4,
  },
  {
    id: 'onam-3',
    slug: 'mix-veg-sabzi',
    title: 'Mix Veg Recipe Restaurant Style (Shahi Makhani)',
    category: 'onam',
    categoryLabel: 'Onam Sadya',
    prepTime: '25 min',
    cookTime: '35 min',
    difficulty: 'Medium',
    image_url: '/images/recipes/mix-veg-sabzi.webp',
    description: 'Restaurant-style seasonal vegetables tossed in a rich spiced onion-tomato masala with paneer cubes and kasuri methi.',
    cuisine_region: 'Punjabi',
    dietary_type: 'veg',
    servings: 4,
  },
  {
    id: 'pongal-1',
    slug: 'bhandare-wali-aloo-tamatar-sabzi-cooker',
    title: 'Bhandare Wali Aloo Tamatar Sabzi in Pressure Cooker',
    category: 'pongal-makar-sankranti',
    categoryLabel: 'Makar Sankranti & Pongal',
    prepTime: '25 min',
    cookTime: '25 min',
    difficulty: 'Medium',
    image_url: '/images/recipes/bhandare-wali-aloo-tamatar-sabzi-cooker.webp',
    description: 'Satvik no-onion no-garlic spiced potato-tomato gravy simmered in a cooker with hing, ginger, and fresh coriander.',
    cuisine_region: 'North Indian',
    dietary_type: 'veg',
    servings: 6,
  },
  {
    id: 'pongal-2',
    slug: 'royal-shahi-pulao',
    title: 'Shahi Pulao (Nawabi Saffron Rice)',
    category: 'pongal-makar-sankranti',
    categoryLabel: 'Makar Sankranti & Pongal',
    prepTime: '15 min',
    cookTime: '15 min',
    difficulty: 'Easy',
    image_url: '/images/recipes/royal-shahi-pulao.webp',
    description: 'Festive fragrant basmati rice studded with ghee-toasted almonds, pistachios, raisins, and saffron threads.',
    cuisine_region: 'North Indian',
    dietary_type: 'veg',
    servings: 4,
  },
  {
    id: 'pongal-3',
    slug: 'instant-suji-rava-uttapam-without-curd',
    title: 'Rava Uttapam Recipe Without Curd (5 Min Batter)',
    category: 'pongal-makar-sankranti',
    categoryLabel: 'Makar Sankranti & Pongal',
    prepTime: '10 min',
    cookTime: '15 min',
    difficulty: 'Easy',
    image_url: '/images/recipes/instant-suji-rava-uttapam-without-curd.webp',
    description: 'Instant crisp semolina pancakes topped with finely chopped onions, tomatoes, carrots, and green chillies—no curd required.',
    cuisine_region: 'South Indian',
    dietary_type: 'veg',
    servings: 3,
  }
];

export default function HomeLowerSections({
  onSelectRecipe,
  onNavigate,
  activeCategory,
  setActiveCategory,
  festivalDisplayCount,
  setFestivalDisplayCount,
  resolveLiveRecipe,
}) {
  const { t, currentLang = 'en' } = useLanguage() || { t: (k, d) => d || k, currentLang: 'en' };
  const {
    recipes = [],
    isRecipeSaved = () => false,
    toggleSaveRecipe = () => {},
    ensureRecipes,
  } = useRecipes() || {};

  const [poppedHeartId, setPoppedHeartId] = useState(null);
  const [fridgeDisplayCount, setFridgeDisplayCount] = useState(6);
  const [selectedFridgeVegetables, setSelectedFridgeVegetables] = useState(['potato', 'tomato', 'onion']);
  const [showAllFridgeVeggies, setShowAllFridgeVeggies] = useState(false);

  const toggleFridgeVegetable = (vegId) => {
    ensureRecipes?.().catch(() => {});
    setSelectedFridgeVegetables((prev) =>
      prev.includes(vegId) ? prev.filter((id) => id !== vegId) : [...prev, vegId]
    );
  };

  const clearAllFridgeVegetables = () => {
    setSelectedFridgeVegetables([]);
  };

  const matchedFridgeRecipes = useMemo(() => {
    return matchRecipesByVegetables(recipes, selectedFridgeVegetables);
  }, [recipes, selectedFridgeVegetables]);

  const scrollToFridgeResults = () => {
    ensureRecipes?.().catch(() => {});
    const el = document.getElementById('fridge-matching-recipes');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleHeartClick = (e, cardId) => {
    e.stopPropagation();
    toggleSaveRecipe(cardId);
    setPoppedHeartId(cardId);
    setTimeout(() => setPoppedHeartId(null), 400);
  };

  const handleCookThisRecipe = (rec) => {
    const fullRecipe = recipes.find((r) => r.slug === rec.slug || r.id === rec.id) || rec;
    onSelectRecipe(fullRecipe);
  };

  const displayedFestivalRecipes = useMemo(() => {
    if (activeCategory === 'all') return FESTIVAL_RECIPES;
    return FESTIVAL_RECIPES.filter((r) => r.category === activeCategory);
  }, [activeCategory]);

  const featuredCards = useMemo(() => [
    recipes.find((r) => r.slug === 'butter-chicken') || {
      id: 'rec-butter-chicken',
      slug: 'butter-chicken',
      title: 'Butter Chicken',
      cook_time_display: '35 min',
      difficulty: 'Medium',
      image_url: '/images/recipes/butter-chicken.webp'
    },
    recipes.find((r) => r.slug === 'paneer-butter-masala') || {
      id: 'rec-paneer-butter-masala',
      slug: 'paneer-butter-masala',
      title: 'Paneer Butter Masala',
      cook_time_display: '25 min',
      difficulty: 'Easy',
      image_url: '/images/recipes/paneer-butter-masala.webp'
    },
    recipes.find((r) => r.slug === 'veg-pulao') || {
      id: 'rec-veg-pulao',
      slug: 'veg-pulao',
      title: 'Veg Pulao',
      cook_time_display: '30 min',
      difficulty: 'Easy',
      image_url: '/images/recipes/veg-pulao.webp'
    },
    recipes.find((r) => r.slug === 'crispy-samosa') || {
      id: 'rec-crispy-samosa',
      slug: 'crispy-samosa',
      title: 'Crispy Samosa',
      cook_time_display: '35 min',
      difficulty: 'Medium',
      image_url: '/images/recipes/crispy-samosa.webp'
    }
  ], [recipes]);

  return (
    <>
      {/* SECTION 2: WHAT'S IN MY FRIDGE */}
      <section className="bg-white dark:bg-[#1E1E1E] rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm space-y-5 sm:space-y-6 w-full max-w-full box-border below-fold-section">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCEEE3] dark:bg-amber-950/40 text-[#9A3412] dark:text-orange-300 text-[11px] font-bold mb-1 shadow-sm border border-[#F5DDD0] dark:border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-[#9A3412]" />
              <span>{t('fridgeBadge', 'Smart Indian Kitchen Pantry')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white tracking-tight">
              {t('fridgeTitle', "What's in My Fridge")}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {t('fridgeSubtitle', "Select any vegetables you have at home — we'll calculate exact and matching authentic Indian dishes instantly!")}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1.5 rounded-full bg-[#FCEEE3] dark:bg-[#2A2A2A] text-[#9A3412] dark:text-orange-300 text-xs font-bold border border-[#F5DDD0] dark:border-white/10 shadow-sm">
              {currentLang === 'hi' ? `चुनी गई (${selectedFridgeVegetables.length} सब्जियां)` : `Selected (${selectedFridgeVegetables.length} veggies)`}
            </span>

            {selectedFridgeVegetables.length > 0 && (
              <button
                type="button"
                onClick={clearAllFridgeVegetables}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white dark:bg-[#2A2A2A] text-neutral-700 dark:text-neutral-300 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/30 border border-neutral-200 dark:border-neutral-700 text-xs font-semibold transition cursor-pointer"
                title="Clear selected vegetables"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t('clearAll', 'Clear All')}</span>
              </button>
            )}

            <button
              type="button"
              onClick={scrollToFridgeResults}
              className="group px-5 py-2 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold shadow-warm flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer"
            >
              <span>{currentLang === 'hi' ? `व्यंजन खोजें (${matchedFridgeRecipes.length})` : `Find Recipes (${matchedFridgeRecipes.length})`}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {INDIAN_VEGETABLES.slice(0, showAllFridgeVeggies ? INDIAN_VEGETABLES.length : 10).map((veg) => {
              const isSelected = selectedFridgeVegetables.includes(veg.id);
              return (
                <button
                  key={veg.id}
                  type="button"
                  onClick={() => toggleFridgeVegetable(veg.id)}
                  className={`min-h-[52px] px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-colors duration-200 flex items-center justify-between gap-2 border cursor-pointer select-none text-left ${
                    isSelected
                      ? 'border-[#C2410C] bg-[#FCEEE3] text-[#9A3412] dark:bg-amber-950/60 dark:text-orange-300 shadow-xs ring-1 ring-[#C2410C]'
                      : 'border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FDF8F2]/60 dark:bg-[#161616] text-[#1F2937] dark:text-neutral-300 hover:border-[#C2410C]/50'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-base shrink-0">{veg.icon}</span>
                    <div className="truncate">
                      <span className="block leading-tight truncate">
                        {currentLang === 'hi' ? veg.hindiName : veg.name}
                      </span>
                      <span className="text-[10px] text-neutral-600 dark:text-neutral-300 font-medium block">
                        {currentLang === 'hi' ? veg.name : veg.hindiName}
                      </span>
                    </div>
                  </div>

                  {isSelected ? (
                    <Check className="w-4 h-4 text-[#9A3412] dark:text-orange-300 stroke-[3] shrink-0" />
                  ) : (
                    <span className="w-3.5 h-3.5 rounded-full border border-neutral-400 dark:border-neutral-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-center pt-1">
            <button
              type="button"
              onClick={() => setShowAllFridgeVeggies((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-[#FCEEE3] dark:hover:bg-neutral-700 text-xs font-bold text-neutral-800 dark:text-neutral-200 transition cursor-pointer border border-neutral-200 dark:border-neutral-700 shadow-2xs"
            >
              <span>
                {showAllFridgeVeggies
                  ? (currentLang === 'hi' ? 'कम सब्जियां देखें' : 'Show Fewer Vegetables')
                  : (currentLang === 'hi' ? `सभी सब्जियां देखें (+${INDIAN_VEGETABLES.length - 10} और)` : `Show All Vegetables (+${INDIAN_VEGETABLES.length - 10} more)`)}
              </span>
              {showAllFridgeVeggies ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div id="fridge-matching-recipes" className="pt-5 border-t border-[#F3E5D8] dark:border-[#2E2E2E] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-base sm:text-lg font-black text-[#1F2937] dark:text-white flex items-center gap-2">
                <Utensils className="w-4 h-4 text-[#C2410C]" />
                <span>{currentLang === 'hi' ? `उपलब्ध व्यंजन (${matchedFridgeRecipes.length} व्यंजन मिले)` : `Matching Recipes (${matchedFridgeRecipes.length} Dishes Found)`}</span>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-300">
                {selectedFridgeVegetables.length > 0
                  ? (currentLang === 'hi' ? 'आपकी चुनी हुई सामग्री के आधार पर तैयार व्यंजन सूची।' : 'Dishes scored and sorted by how many of your chosen ingredients they use.')
                  : (currentLang === 'hi' ? 'तुरंत स्वादिष्ट व्यंजन देखने के लिए ऊपर से सब्जियां चुनें।' : 'Select any vegetables above to see instant matching dishes.')}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={currentLang === 'hi' ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients'}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C] hover:text-[#9A3412] dark:text-orange-400 hover:underline"
              >
                <span>{currentLang === 'hi' ? 'संपूर्ण पैंट्री मैचर खोलें' : 'Open Full Pantry Matcher'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              {matchedFridgeRecipes.length > 0 && (
                <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-200 bg-emerald-100 dark:bg-emerald-900/60 px-3 py-1 rounded-full border border-emerald-300 dark:border-emerald-700 shrink-0">
                  {currentLang === 'hi' ? '✓ पकाने के लिए तैयार' : '✓ Ready to cook'}
                </span>
              )}
            </div>
          </div>

          {matchedFridgeRecipes.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                {matchedFridgeRecipes.slice(0, fridgeDisplayCount).map((item) => {
                  const r = item.recipe;
                  const isSaved = isRecipeSaved(r.id);

                  return (
                    <a
                      key={r.id || r.slug}
                      href={currentLang === 'hi' ? `/hi/recipe/${r.slug}` : `/recipe/${r.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectRecipe(r);
                      }}
                      className="bg-white dark:bg-[#1E1E1E] rounded-2xl overflow-hidden border border-[#F3E5D8] dark:border-white/10 shadow-sm hover:shadow-warm-lg transition-transform duration-300 hover:-translate-y-1 flex flex-col justify-between group block cursor-pointer"
                    >
                      <div>
                        <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#FCEEE3] dark:bg-neutral-800">
                          <RecipeImage
                            src={r.image_url}
                            alt={r.title}
                            slug={r.slug}
                            className="w-full h-full object-cover"
                            containerClassName="w-full h-full"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                          <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5">
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-black uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                              <span>{currentLang === 'hi' ? `${item.matchCount} सब्जियां शामिल` : `Uses ${item.matchCount} veggies`}</span>
                            </span>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                toggleSaveRecipe(r.id);
                              }}
                              className={`p-1.5 rounded-full transition-colors duration-200 shadow-xs cursor-pointer ${
                                isSaved
                                  ? 'bg-[#C2410C] text-white'
                                  : 'bg-white/90 dark:bg-black/70 text-neutral-800 dark:text-neutral-200 hover:text-rose-700'
                              }`}
                              title={isSaved ? 'Saved' : 'Save'}
                              aria-label={isSaved ? 'Saved' : 'Save to Favorites'}
                            >
                              <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`} />
                            </button>
                          </div>

                          <div className="absolute bottom-2 left-2.5">
                            <span className="px-2 py-0.5 rounded-md bg-black/75 text-white text-[10px] font-bold">
                              {getRegionBadge(r, getCleanRecipeTitle(r, currentLang), currentLang)}
                            </span>
                          </div>
                        </div>

                        <div className="p-4 space-y-2.5">
                          <h3 className="text-sm font-black text-[#1F2937] dark:text-white leading-snug line-clamp-1 group-hover:text-[#C2410C] transition-colors">
                            {getCleanRecipeTitle(r, currentLang)}
                          </h3>

                          <div className="flex items-center gap-1 flex-wrap">
                            {item.matchedVeggies.map((v) => (
                              <span
                                key={v.id}
                                className="px-2 py-0.5 rounded-md bg-[#FCEEE3] dark:bg-amber-950/40 text-[#9A3412] dark:text-orange-300 text-[10px] font-bold border border-orange-200/50"
                              >
                                {v.icon} {currentLang === 'hi' ? v.hindiName : v.name}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center gap-3 text-[11px] text-neutral-600 dark:text-neutral-300 pt-1 border-t border-[#F3E5D8]/60 dark:border-[#2E2E2E]">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-[#C2410C]" />
                              {getTotalMins(r)} {currentLang === 'hi' ? 'मिनट' : 'mins'}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3 text-neutral-600 dark:text-neutral-400" />
                              {r.servings || 4} {currentLang === 'hi' ? 'लोगों के लिए' : 'Servings'}
                            </span>
                            <span className="flex items-center gap-1">
                              <ChefHat className="w-3 h-3 text-neutral-600 dark:text-neutral-400" />
                              {formatDifficulty(r.difficulty || 'Easy', currentLang)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 pt-0">
                        <span className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#C2410C] to-[#9A3412] group-hover:from-[#9A3412] group-hover:to-[#7C2D12] text-white text-xs font-bold transition-colors duration-200 shadow-warm flex items-center justify-center gap-1.5">
                          <span>{currentLang === 'hi' ? 'यह व्यंजन बनाएं' : 'Cook This Recipe'}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
              {matchedFridgeRecipes.length > fridgeDisplayCount && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setFridgeDisplayCount((prev) => prev + 6)}
                    className="px-6 py-2.5 rounded-full bg-white dark:bg-[#2A2A2A] hover:bg-[#FCEEE3] dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-100 hover:text-[#9A3412] dark:hover:text-orange-400 font-bold text-xs sm:text-sm border border-neutral-300 dark:border-neutral-700 shadow-xs transition-colors duration-200 flex items-center gap-2 cursor-pointer"
                  >
                    <span>{currentLang === 'hi' ? `और फ्रिज रेसिपीज़ देखें (${matchedFridgeRecipes.length - fridgeDisplayCount} शेष)` : `Show More Fridge Recipes (${matchedFridgeRecipes.length - fridgeDisplayCount} remaining)`}</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="p-8 rounded-2xl bg-[#FDF8F2] dark:bg-[#161616] border border-[#F3E5D8] dark:border-[#2E2E2E] text-center space-y-2">
              <span className="text-3xl block">🥗</span>
              <p className="text-sm font-bold text-neutral-800 dark:text-neutral-200">
                {selectedFridgeVegetables.length === 0
                  ? (currentLang === 'hi' ? 'कोई सब्जी नहीं चुनी गई' : 'No vegetables selected')
                  : (currentLang === 'hi' ? 'इस संयोजन के लिए कोई सटीक व्यंजन नहीं मिला' : 'No exact matches found for this combination')}
              </p>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 max-w-sm mx-auto">
                {selectedFridgeVegetables.length === 0
                  ? (currentLang === 'hi' ? 'ऊपर से 2-3 सब्जियां (जैसे आलू, प्याज, या टमाटर) चुनें और तुरंत व्यंजन देखें।' : 'Tap 2 or 3 vegetables above (like Potato, Onion, or Tomato) to instantly see delicious recipes.')
                  : (currentLang === 'hi' ? 'स्वादिष्ट व्यंजनों के लिए आलू, टमाटर या पनीर जैसी मुख्य सब्जियां चुनें।' : 'Try selecting standard Indian kitchen staples like Potato (Aloo), Tomato, or Paneer to see delicious recipe ideas.')}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE FESTIVAL & SPECIAL DAY MENU */}
      <section id="festival-section" className="space-y-6 scroll-mt-28 below-fold-section">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCEEE3] dark:bg-amber-950/40 text-[#9A3412] dark:text-orange-300 text-[11px] font-bold mb-2 shadow-sm border border-[#F5DDD0] dark:border-white/10">
              <Calendar className="w-3.5 h-3.5 text-[#9A3412]" />
              <span>{currentLang === 'hi' ? 'पारंपरिक पर्व और उत्सव के व्यंजन' : 'Authentic Festive & Occasion Dishes'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] dark:text-white tracking-tight">
              {t('festivalCalendarTitle', 'Festival & Special Day Menu')}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 mt-1 font-normal">
              {t('festivalCalendarSubtitle', 'Select any Indian festival or special occasion in the top 3D header bar to jump straight to its authentic recipe.')}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/festivals')}
            className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C] hover:text-[#9A3412] dark:text-orange-400 whitespace-nowrap transition cursor-pointer self-start sm:self-auto"
          >
            <span>{t('viewFullCalendar', 'View Full 2025–2026 Festival Calendar')}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-200" />
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
          {FESTIVAL_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <a
                key={cat.id}
                href={currentLang === 'hi' ? (cat.path === '/' ? '/hi' : `/hi${cat.path}`) : cat.path}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveCategory(cat.id);
                  setFestivalDisplayCount(8);
                  window.dispatchEvent(new CustomEvent('zaayka:filter-festival', { detail: { categoryId: cat.id } }));
                }}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition shadow-2xs ${
                  isActive
                    ? 'bg-[#C2410C] text-white shadow-warm'
                    : 'bg-white dark:bg-[#1E1E1E] text-neutral-800 dark:text-neutral-200 border border-[#F3E5D8] dark:border-[#2E2E2E] hover:border-[#C2410C]'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{getLocalizedFestivalLabel(cat.id, cat.label, currentLang)}</span>
              </a>
            );
          })}
        </div>

        {(() => {
          const currentCat = FESTIVAL_CATEGORIES.find((c) => c.id === activeCategory) || FESTIVAL_CATEGORIES[0];
          return (
            <div className="flex items-center justify-between bg-white dark:bg-[#1E1E1E] px-4 py-2.5 rounded-2xl border border-[#F3E5D8] dark:border-white/10 text-xs shadow-sm">
              <div className="flex items-center gap-2 font-bold text-[#1F2937] dark:text-neutral-200">
                <span className="text-base">{currentCat.icon}</span>
                <span>{getLocalizedFestivalLabel(currentCat.id, currentCat.label, currentLang)}</span>
                <span className="text-neutral-600 dark:text-neutral-300 font-normal">
                  ({displayedFestivalRecipes.length} {currentLang === 'hi' ? 'प्रामाणिक व्यंजन' : 'Authentic Dishes'})
                </span>
              </div>
              {activeCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('all');
                    window.dispatchEvent(new CustomEvent('zaayka:filter-festival', { detail: { categoryId: 'all' } }));
                  }}
                  className="text-xs font-bold text-[#C2410C] hover:text-[#9A3412] dark:text-orange-400 hover:underline cursor-pointer"
                >
                  {currentLang === 'hi' ? 'सभी खास व्यंजन देखें ↺' : 'Show All Specials ↺'}
                </button>
              )}
            </div>
          );
        })()}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
          {displayedFestivalRecipes.slice(0, festivalDisplayCount).map((rec) => {
            const isSaved = isRecipeSaved(rec.id);
            const isPopped = poppedHeartId === rec.id;
            const liveRecipe = resolveLiveRecipe(rec);

            return (
              <a
                key={rec.id}
                href={currentLang === 'hi' ? `/hi/recipe/${rec.slug}` : `/recipe/${rec.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleCookThisRecipe(rec);
                }}
                className="group bg-white dark:bg-[#1E1E1E] rounded-2xl overflow-hidden border border-[#F3E5D8] dark:border-white/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-transform duration-300 cursor-pointer flex flex-col justify-between block"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#FCEEE3] dark:bg-neutral-800">
                  <RecipeImage
                    src={liveRecipe.image_url || rec.image_url}
                    alt={rec.title}
                    slug={liveRecipe.slug || rec.slug}
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20 pointer-events-none" />
                  <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-white/95 dark:bg-black/85 text-[10px] font-black uppercase tracking-wider text-[#9A3412] dark:text-orange-300 shadow-sm">
                    {getLocalizedFestivalLabel(rec.category, rec.categoryLabel, currentLang)}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleHeartClick(e, rec.id);
                    }}
                    className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-colors duration-200 cursor-pointer ${
                      isSaved
                        ? 'bg-[#C2410C] text-white shadow-md'
                        : 'bg-black/60 hover:bg-black/80 text-white'
                    } ${isPopped ? 'animate-heart-pop' : ''}`}
                    title={isSaved ? 'Saved' : 'Save to Favorites'}
                    aria-label="Save to Favorites"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-white stroke-white' : 'stroke-white'}`} />
                  </button>
                </div>

                <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 space-y-3">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#1F2937] dark:text-white line-clamp-1 group-hover:text-[#C2410C] transition-colors">
                      {getCleanRecipeTitle(liveRecipe, currentLang)}
                    </h3>
                    <div className="flex items-center gap-2 mt-1.5 text-xs text-neutral-600 dark:text-neutral-300">
                      <span className="flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3 text-[#C2410C]" />
                        <span>{formatTimeDisplay(`${getTotalMins(liveRecipe)} min`, currentLang)}</span>
                      </span>
                      <span>•</span>
                      <span className="font-semibold text-[#1F2937] dark:text-neutral-200">
                        {formatDifficulty(liveRecipe.difficulty || 'Easy', currentLang)}
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-600 dark:text-neutral-300 line-clamp-2 mt-2 leading-relaxed">
                      {getCleanRecipeDescription(liveRecipe, currentLang)}
                    </p>
                  </div>

                  <div className="pt-2">
                    <span className="group/btn w-full py-2 px-3 rounded-xl bg-[#FCEEE3] dark:bg-amber-950/40 group-hover:bg-[#C2410C] group-hover:text-white text-[#9A3412] dark:text-orange-300 text-xs font-bold transition-colors duration-200 flex items-center justify-center gap-1.5 shadow-2xs">
                      <span>{currentLang === 'hi' ? 'यह व्यंजन बनाएं' : 'Cook This Recipe'}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1.5 transition-transform duration-200" />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {displayedFestivalRecipes.length > festivalDisplayCount && (
          <div className="flex justify-center pt-3">
            <button
              type="button"
              onClick={() => setFestivalDisplayCount((prev) => prev + 8)}
              className="px-6 py-2.5 rounded-full bg-white dark:bg-[#1E1E1E] hover:bg-[#FCEEE3] dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-100 hover:text-[#9A3412] dark:hover:text-orange-400 font-bold text-xs sm:text-sm border border-neutral-300 dark:border-neutral-700 shadow-xs transition-colors duration-200 flex items-center gap-2 cursor-pointer"
            >
              <span>{currentLang === 'hi' ? `और त्योहार रेसिपीज़ देखें (${displayedFestivalRecipes.length - festivalDisplayCount} शेष)` : `Show More Festival Recipes (${displayedFestivalRecipes.length - festivalDisplayCount} remaining)`}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>

      {/* SECTION 4: FAMILY FAVORITES */}
      <section className="space-y-6 below-fold-section">
        <div className="flex items-center justify-between border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white tracking-tight">
              {t('familyFavoritesTitle', 'Festival Calendar • Family Favorites')}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 mt-0.5 font-normal">
              {t('familyFavoritesSubtitle', 'Most loved by home cooks this week')}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/family-favorites')}
            className="group text-xs sm:text-sm font-bold text-[#C2410C] hover:text-[#9A3412] dark:text-orange-400 flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span className="relative">
              {t('viewAll', 'View All')}
              <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#C2410C] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
            </span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
          {featuredCards.map((card) => {
            const isSaved = isRecipeSaved(card.id);
            const isPopped = poppedHeartId === card.id;
            const cardHref = currentLang === 'hi' ? `/hi/recipe/${card.slug || card.id}` : `/recipe/${card.slug || card.id}`;

            return (
              <a
                key={card.id}
                href={cardHref}
                onClick={(e) => {
                  if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return;
                  e.preventDefault();
                  onSelectRecipe(card);
                }}
                className="group bg-white dark:bg-[#1E1E1E] rounded-2xl overflow-hidden border border-[#F3E5D8] dark:border-white/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-transform duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#FCEEE3] dark:bg-neutral-800">
                  <RecipeImage
                    src={card.image_url}
                    slug={card.slug}
                    alt={card.title}
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />

                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      handleHeartClick(e, card.id);
                    }}
                    className={`absolute top-3 left-3 z-10 p-2 rounded-full transition-colors duration-200 cursor-pointer ${
                      isSaved
                        ? 'bg-[#C2410C] text-white shadow-md'
                        : 'bg-black/60 hover:bg-black/80 text-white'
                    } ${isPopped ? 'animate-heart-pop' : ''}`}
                    title={isSaved ? 'Saved to Favorites' : 'Save to Favorites'}
                    aria-label="Save to Favorites"
                  >
                    <Heart className={`w-4 h-4 ${isSaved ? 'fill-white stroke-white' : 'stroke-white'}`} />
                  </button>
                </div>

                <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 space-y-3">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#1F2937] dark:text-white line-clamp-1 group-hover:text-[#C2410C] transition-colors">
                      {getCleanRecipeTitle(card, currentLang)}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-[#F3E5D8]/70 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-300 font-medium flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#C2410C]" />
                      <span>{formatTimeDisplay(`${getTotalMins(card)} min`, currentLang)}</span>
                      <span>•</span>
                      <span className="font-semibold text-[#1F2937] dark:text-neutral-200">
                        {formatDifficulty(card.difficulty || 'Easy', currentLang)}
                      </span>
                    </div>

                    <span className="text-[11px] font-bold text-[#C2410C] dark:text-orange-400 flex items-center gap-0.5">
                      <span>{currentLang === 'hi' ? 'देखें' : 'View'}</span>
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>

                <div className="h-0.5 w-full bg-[#C2410C] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </a>
            );
          })}
        </div>
      </section>

      {/* SECTION 4.5: TRENDING DISCOVERY */}
      <TrendingDiscoverySection onNavigate={onNavigate} className="below-fold-section" />

      {/* SECTION 5: TRUST & CREDIBILITY */}
      <section id="trust-section" className="bg-white dark:bg-[#1E1E1E] rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm space-y-6 sm:space-y-8 w-full max-w-full box-border below-fold-section">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold shadow-2xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
            <span>{t('trustBadgeVerified', '✓ Made for Home Kitchens')}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F2937] dark:text-white tracking-tight">
            {t('trustSectionTitle', 'Why Indian Families Trust Zaayka')}
          </h2>

          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
            {t('trustSectionSubtitle', 'Accurate measurements, family-friendly allergy tags, and clutter-free guidance built for home kitchens.')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          <div className="p-5 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900/60 border border-[#F3E5D8] dark:border-neutral-800 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#FCEEE3] dark:bg-neutral-800 text-[#9A3412] flex items-center justify-center shadow-xs">
              <ChefHat className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="text-sm font-bold text-[#1F2937] dark:text-white">
              {currentLang === 'hi' ? 'शेफ और गृहणियों द्वारा परखी हुई' : 'Chef & Home-Cook Verified'}
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {currentLang === 'hi' ? '57 प्रामाणिक रेसिपीज़, घरेलू रसोई के लिए चरण-दर-चरण निर्देशों के साथ।' : '57 authentic recipes with step-by-step instructions for home kitchens.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900/60 border border-[#F3E5D8] dark:border-neutral-800 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#FCEEE3] dark:bg-neutral-800 text-[#9A3412] flex items-center justify-center shadow-xs">
              <Scale className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="text-sm font-bold text-[#1F2937] dark:text-white">
              {currentLang === 'hi' ? 'स्मार्ट मात्रा परिवर्तक' : 'Smart Serving Auto-Scaler'}
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {currentLang === 'hi' ? '1 से 20 लोगों के लिए बनाएं? सामग्री की मात्रा बिना किसी अनुमान के तुरंत बदल जाती है।' : 'Cooking for 1 to 20 servings? Ingredients automatically adjust with zero guesswork.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900/60 border border-[#F3E5D8] dark:border-neutral-800 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#FCEEE3] dark:bg-neutral-800 text-[#9A3412] flex items-center justify-center shadow-xs">
              <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="text-sm font-bold text-[#1F2937] dark:text-white">
              {currentLang === 'hi' ? 'परिवार की एलर्जी और आहार सुरक्षा' : 'Family Allergy & Diet Safe'}
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {currentLang === 'hi' ? 'हर सदस्य के लिए स्पष्ट शाकाहारी, जैन, नट-फ्री और बच्चों के अनुकूल टैग्स।' : 'Clear Vegetarian, Jain, Nut-Free, and Kid-Friendly tags for every family member.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900/60 border border-[#F3E5D8] dark:border-neutral-800 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#FCEEE3] dark:bg-neutral-800 text-[#9A3412] flex items-center justify-center shadow-xs">
              <Flame className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="text-sm font-bold text-[#1F2937] dark:text-white">
              {currentLang === 'hi' ? 'विघ्न-मुक्त रसोई मोड' : 'Distraction-Free Cooking Mode'}
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {currentLang === 'hi' ? 'आवाज़ निर्देश, इनबिल्ट टाइमर और 100% विज्ञापन-मुक्त कुकिंग स्क्रीन।' : 'Voice-guided steps, built-in timers, and 100% ad-free cooking screens.'}
            </p>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#FCEEE3] dark:bg-amber-950/30 border border-[#F5DDD0] dark:border-amber-900/40">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#9A3412] dark:text-orange-300">
              <Check className="w-4 h-4 text-[#9A3412] stroke-[3]" />
              <span>{currentLang === 'hi' ? '✓ 92% परिवारों ने कहा आसान रेसिपीज़' : '✓ 92% Families Say Easy Recipes'}</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#9A3412] dark:text-orange-300">
              <Check className="w-4 h-4 text-[#9A3412] stroke-[3]" />
              <span>{currentLang === 'hi' ? '✓ 85% ने कहा बजट के अनुकूल' : '✓ 85% Say Budget-Friendly'}</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#9A3412] dark:text-orange-300">
              <Check className="w-4 h-4 text-[#9A3412] stroke-[3]" />
              <span>{currentLang === 'hi' ? '✓ 88% बच्चों को बेहद पसंद आया' : '✓ 88% Say Kids Loved It'}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-300 text-center">
            {currentLang === 'hi' ? 'घरेलू रसोइयों की राय' : 'What Home Cooks Are Saying'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 shadow-sm space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-amber-600">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                </div>
                <p className="text-xs text-neutral-700 dark:text-neutral-300 italic leading-relaxed">
                  &quot;{currentLang === 'hi' ? 'हैदराबादी दम बिरयानी की माप इतनी सटीक है कि ससुराल वालों को खुशबू और स्वाद बेहद पसंद आया। ज़ायका अब मेरी रोज़ की रसोई साथी है।' : 'The measurements for Hyderabadi Dum Biryani are so accurate! My in-laws loved the aroma and flavor. Zaayka has become my daily kitchen guide.'}&quot;
                </p>
              </div>
              <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#1F2937] dark:text-white block">Priya S.</span>
                  <span className="text-[10px] text-neutral-600 dark:text-neutral-400">{currentLang === 'hi' ? 'लखनऊ' : 'Lucknow'}</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 text-[10px] font-bold">
                  {currentLang === 'hi' ? '✓ सत्यापित घरेलू रसोइया' : '✓ Verified Home Cook'}
                </span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 shadow-sm space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-amber-600">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                </div>
                <p className="text-xs text-neutral-700 dark:text-neutral-300 italic leading-relaxed">
                  &quot;{currentLang === 'hi' ? 'रसोई मोड कमाल का फीचर है। केवल चालू चरण और उल्टी गिनती टाइमर दिखने से पहली बार मेरा तड़का नहीं जला!' : 'Cooking Mode is a lifesaver. Being able to see only the current step with a countdown timer meant I didn\'t burn the tadka for the first time!'}&quot;
                </p>
              </div>
              <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#1F2937] dark:text-white block">Rahul M.</span>
                  <span className="text-[10px] text-neutral-600 dark:text-neutral-400">{currentLang === 'hi' ? 'पुणे' : 'Pune'}</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 text-[10px] font-bold">
                  {currentLang === 'hi' ? '✓ सत्यापित घरेलू रसोइया' : '✓ Verified Home Cook'}
                </span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 shadow-sm space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-amber-600">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                </div>
                <p className="text-xs text-neutral-700 dark:text-neutral-300 italic leading-relaxed">
                  &quot;{currentLang === 'hi' ? 'सटीक मसालों के साथ असली जैन रेसिपीज़ ढूंढना बहुत मुश्किल होता था। फ्रिज फीचर से 30 सेकंड में डिनर तय हो जाता है।' : 'Finding authentic Jain recipes with exact spice balance used to be so tough. The \'What\'s in My Fridge\' feature helps me decide dinner in 30 seconds.'}&quot;
                </p>
              </div>
              <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#1F2937] dark:text-white block">Anjali K.</span>
                  <span className="text-[10px] text-neutral-600 dark:text-neutral-400">{currentLang === 'hi' ? 'जयपुर' : 'Jaipur'}</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 text-[10px] font-bold">
                  {currentLang === 'hi' ? '✓ सत्यापित घरेलू रसोइया' : '✓ Verified Home Cook'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#F3E5D8] dark:border-neutral-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center text-xs font-semibold text-neutral-600 dark:text-neutral-300">
            <div className="flex items-center justify-center gap-1.5">
              <Camera className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>{currentLang === 'hi' ? 'असली रसोई फोटो' : 'Real Kitchen Photos'}</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>{currentLang === 'hi' ? 'सटीक भारतीय माप' : 'Exact Indian Measurements'}</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>{currentLang === 'hi' ? 'मुफ्त प्रिंटेबल पीडीएफ' : 'Free Printable PDF Cards'}</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>{currentLang === 'hi' ? 'गोपनीयता-प्रथम मंच' : 'Privacy-First Platform'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: WHAT ZAAYKA OFFERS */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6 below-fold-section">
        <div className="bg-white dark:bg-[#1E1E1E] rounded-3xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm p-6 sm:p-8 space-y-5">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white">
              {currentLang === 'hi' ? 'ज़ायका क्या है?' : 'What Zaayka Offers'}
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              {currentLang === 'hi'
                ? 'ज़ायका (zaayka.in) एक द्विभाषी भारतीय कुकिंग प्लेटफ़ॉर्म है, जहाँ अंग्रेज़ी और हिंदी में घरेलू रसोई के लिए रेसिपीज़ उपलब्ध हैं। हमारा लक्ष्य है कि हर रेसिपी स्पष्ट, उपयोगी और समझने में आसान हो। चाहे आप पनीर रेसिपी, दम बिरयानी या कुकर दाल ढूंढ रहे हों, सामग्री, समय और संकेत हर रेसिपी में पहले से स्पष्ट दिए जाते हैं। हर रेसिपी में सामग्री, चरण-दर-चरण विधि, समय, सर्विंग और उपयोगी कुकिंग संकेत दिए जाते हैं ताकि आप रसोई में आत्मविश्वास के साथ खाना बना सकें।'
                : 'Zaayka (zaayka.in) is a bilingual Indian cooking platform that publishes recipes in English and Hindi for everyday home kitchens. Our goal is to make recipes clear, useful, and easy to follow. Whether you want a paneer recipe, a weekend dum biryani recipe or a quick cooker dal, each recipe lists its ingredients, timings and cues up front. Each recipe includes ingredients, step-by-step instructions, timings, servings, and practical cooking cues so home cooks can understand what to do and what to look for while cooking. The site is designed for readers who want reliable guidance without unnecessary hype.'}
            </p>
            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              {currentLang === 'hi'
                ? 'ज़ायका (zaayka.in) — शाहरोज़ खान द्वारा स्वतंत्र भारतीय घर-खाना रेसिपी, स्टेप टाइमर और सामग्री लागत गाइड। यह zaykakatadka.com या अन्य समान नाम वाली वेबसाइट/चैनलों से संबंधित नहीं है।'
                : 'Zaayka (zaayka.in) — Independent Indian Home-Cooking Recipes, Step Timers & Ingredient Cost Guides by Shahroz Khan. It is unaffiliated with zaykakatadka.com or other similarly named food websites and channels.'}
            </p>
            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              {currentLang === 'hi'
                ? 'ज़ायका पर आपको कुकिंग टाइमर, ₹ कॉस्ट अनुमान, फ्रिज-पेंट्री मैचर, और रेसिपी श्रेणियों जैसे उपयोगी टूल मिलते हैं। कॉस्ट अनुमान योजना बनाने में मदद के लिए हैं; अंतिम कीमत शहर, मौसम और दुकान के अनुसार बदल सकती है। पोषण मान अनुमानित हैं और सामग्री/ब्रांड के अनुसार अलग हो सकते हैं।'
                : 'Alongside recipes, Zaayka offers practical tools such as cooking timers, an estimated ₹ cost calculator, and a fridge-pantry recipe matcher. These tools are meant to help with planning and cooking, not to replace your judgment in the kitchen. Cost estimates are planning guides based on our documented methodology; actual grocery prices vary by city, season, and store. Nutrition values, where shown, are estimates and can vary by ingredient brand, serving size, and cooking method.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-4 rounded-2xl bg-[#FFF8F3] dark:bg-neutral-900/40 border border-[#F3E5D8] dark:border-neutral-800 space-y-2">
              <h3 className="text-base font-bold text-[#9A3412] dark:text-orange-400">{currentLang === 'hi' ? 'रेसिपीज़ कैसे लिखी और समीक्षा की जाती हैं' : 'How Recipes Are Written & Reviewed'}</h3>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {currentLang === 'hi'
                  ? 'हम रेसिपीज़ को घरेलू रसोई के लिए स्पष्ट माप, समय, आंच संकेत और संवेदी संकेतों (रंग, बनावट, खुशबू) के साथ लिखते हैं। प्रकाशित करने से पहले रेसिपी हमारी संपादकीय समीक्षा प्रक्रिया से गुजरती है। विशिष्ट परीक्षण-रन संख्या, उपकरण मॉडल और प्रति-रेसिपी अंतिम परीक्षण तिथियाँ प्रकाशित नहीं की जातीं।'
                  : 'Recipes on Zaayka are written with clear measurements, timings, heat cues, and sensory cues such as color, texture, aroma, or sound. Before publishing, recipes go through our editorial review process for clarity and completeness. We do not claim unverifiable lab tests or guaranteed outcomes. Specific test-run counts, equipment models and per-recipe test dates are not published.'}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FFF8F3] dark:bg-neutral-900/40 border border-[#F3E5D8] dark:border-neutral-800 space-y-2">
              <h3 className="text-base font-bold text-[#9A3412] dark:text-orange-400">{currentLang === 'hi' ? 'नई रेसिपीज़ कितनी बार जोड़ते हैं' : 'How Often New Recipes Are Added'}</h3>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {currentLang === 'hi'
                  ? 'हम समय-समय पर नई रेसिपीज़ और अपडेट जोड़ते हैं। कोई निश्चित प्रकाशन शेड्यूल प्रकाशित नहीं किया जाता। जब भी किसी रेसिपी में महत्वपूर्ण बदलाव होता है, हम तारीख/बदलाव रिकॉर्ड करने की प्रक्रिया का पालन करने का लक्ष्य रखते हैं।'
                  : 'We add new recipes and update existing ones over time. There is no fixed publication schedule. When a recipe is meaningfully updated, our goal is to record what changed and why through our editorial process. Readers can report corrections or feedback at hello@zaayka.in.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 border-t border-[#F3E5D8] dark:border-neutral-800 pt-4">
            <span><strong className="text-neutral-800 dark:text-neutral-200">{currentLang === 'hi' ? 'अंतिम अपडेट:' : 'Last updated:'}</strong> 7 December 2026</span>
            <span className="text-neutral-400 dark:text-neutral-600">•</span>
            <span><strong className="text-neutral-800 dark:text-neutral-200">{currentLang === 'hi' ? 'हाल की रेसिपीज़:' : 'Recent recipes:'}</strong> {currentLang === 'hi' ? `${recipes.length} प्रकाशित रेसिपीज़ (EN + HI)` : `${recipes.length} published recipes (EN + HI)`}</span>
            <span className="text-neutral-400 dark:text-neutral-600">•</span>
            <a href={currentLang === 'hi' ? '/hi/methodology' : '/methodology'} onClick={(e) => { e.preventDefault(); onNavigate && onNavigate(currentLang === 'hi' ? '/hi/methodology' : '/methodology'); }} className="text-[#C2410C] font-semibold hover:underline">{currentLang === 'hi' ? 'कॉस्ट कार्यप्रणाली देखें' : 'View cost methodology'}</a>
            <span className="text-neutral-400 dark:text-neutral-600">•</span>
            <a href={currentLang === 'hi' ? '/hi/changelog' : '/changelog'} onClick={(e) => { e.preventDefault(); onNavigate && onNavigate(currentLang === 'hi' ? '/hi/changelog' : '/changelog'); }} className="text-[#C2410C] font-semibold hover:underline">{currentLang === 'hi' ? 'परिवर्तन सूची देखें' : 'View changelog'}</a>
          </div>
        </div>
      </section>
    </>
  );
}
