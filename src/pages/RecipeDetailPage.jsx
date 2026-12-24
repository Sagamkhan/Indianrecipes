import React, { useState, useEffect, useMemo, Suspense, lazy } from 'react';
import { 
  ArrowLeft, ArrowRight, Clock, Users, Flame, Heart, Share2, ChefHat, 
  CheckCircle2, Circle, Sparkles, Printer, ShieldCheck, 
  Minus, Plus, Lightbulb, AlertTriangle, Check, BookOpen, Utensils,
  HelpCircle, ChevronDown, ChevronUp, Code, Copy
} from 'lucide-react';
import { useRecipes } from '../context/RecipeContext';
import { useLanguage, useTranslatedRecipe, useTranslatedFaqs } from '../context/LanguageContext';
import { estimateIngredientCost, estimateRecipeTotalCost } from '../utils/costCalculator';
import { getRecipeFaqs } from '../utils/recipeSeoData';
import { getLocalizedRecipe, getCleanRecipeTitle, getCleanRecipeDescription } from '../data/recipeI18n';
import { getRecipeSensoryGuide, getStepSensoryCue, formatDualMeasurement } from '../data/recipeSensoryData';
import { getRecipeImageAltOptions } from '../data/recipeImageAlt';
import { recipeImageAlt } from '../utils/dishThumbnail.js';
import SEOHead from '../components/SEOHead';
import { getRecipeMetadata } from '../utils/seoMetadata';
import { generateRecipeJsonLd, generateFaqPageJsonLd } from '../utils/schemaGenerator';
import { INITIAL_RECIPES } from '../data/initialRecipes';
import { getRecipeCategoryInfo, getRelatedRecipes } from '../utils/recipeCategoryMap';
import { getRegionBadge } from '../utils/recipeLabels';
import AdSlot from '../components/AdSlot';
import RecipeImage from '../components/RecipeImage';
import NutritionTable from '../components/NutritionTable';
import RecipeReviewSection from '../components/RecipeReviewSection';
import { getApprovedReviews } from '../services/reviewService';
import RecipeVideoEmbed from '../components/RecipeVideoEmbed';
import OptimizedImage from '../components/OptimizedImage';
import RecipeHelpfulGuides from '../components/RecipeHelpfulGuides';
import { 
  formatUnit, 
  formatFlame, 
  formatCategory, 
  formatTimeDisplay, 
  formatCostPerServing, 
  cleanIngredientName 
} from '../utils/localizationFormatters';
import { getPrepMins, getCookMins, getTotalMins } from '../utils/recipeTime.js';
import { trackEvent } from '../utils/analyticsTracker';

// Code-split heavy interactive modal & review components for fast INP and high speed score
const PhotoReviewSection = lazy(() => import('../components/PhotoReviewSection'));
const PrintPreviewModal = lazy(() => import('../components/PrintPreviewModal'));

const DEFAULT_RECIPE_IMAGE = 'https://www.zaayka.in/zaayka-logo.webp';

export default function RecipeDetailPage({ recipe: initialRecipe, recipes: propRecipes = [], onBack, onNavigate }) {
  const { recipes: contextRecipes = [], toggleSaveRecipe, isRecipeSaved, openCookingMode, recipesReady, ensureRecipes } = useRecipes();
  const { t, currentLang } = useLanguage();
  const localizedBase = useMemo(() => {
    return getLocalizedRecipe(initialRecipe, currentLang) || initialRecipe;
  }, [initialRecipe, currentLang]);
  const recipe = useTranslatedRecipe(localizedBase);

  const categoryInfo = useMemo(() => {
    return getRecipeCategoryInfo(recipe, currentLang);
  }, [recipe, currentLang]);

  const seoH1Title = useMemo(() => {
    if (!recipe?.title) return 'Authentic Indian Recipe';
    const clean = recipe.title.trim();
    if (clean.length >= 20 && clean.length <= 65) return clean;
    if (clean.length < 20) {
      const candidate = `${clean} Authentic Indian Recipe`;
      if (candidate.length <= 65) return candidate;
      return `${clean} Recipe`;
    }
    return clean.slice(0, 62).trim() + '...';
  }, [recipe?.title]);

  const recipeMeta = useMemo(() => {
    return getRecipeMetadata(initialRecipe || recipe, currentLang);
  }, [initialRecipe, recipe, currentLang]);

  const heroAlt = useMemo(() => {
    const options = getRecipeImageAltOptions(recipe || initialRecipe, currentLang);
    return options[0] || seoH1Title;
  }, [recipe, initialRecipe, currentLang, seoH1Title]);

  const [servings, setServings] = useState(recipe?.servings || 4);
  const [checkedIngredients, setCheckedIngredients] = useState({});
  const [completedSteps, setCompletedSteps] = useState({});
  const [printModalOpen, setPrintModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [approvedReviews, setApprovedReviews] = useState([]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [showEmbedModal, setShowEmbedModal] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Summaries-first loading: while the full data chunk loads in the
  // background, show a loader instead of a broken summary render or a
  // premature "Not Found".
  useEffect(() => { if (!recipesReady) ensureRecipes?.(); }, [recipesReady, ensureRecipes]);

  useEffect(() => {
    if (recipe?.slug) {
      trackEvent('recipe_view', { recipe_slug: recipe.slug, category: recipe.category || '' });
    }
  }, [recipe?.slug]);

  if ((!recipe || !recipe.ingredients) && !recipesReady) {
    return (
      <div className="text-center py-24 space-y-4 font-sans">
        <h2 className="text-xl font-bold text-[#1F2937] dark:text-white">Loading recipe…</h2>
        <p className="text-xs text-neutral-500">पूरी रेसिपी लोड हो रही है…</p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="text-center py-24 space-y-4 font-sans">
        <h2 className="text-xl font-bold text-[#1F2937] dark:text-white">Recipe Not Found</h2>
        <p className="text-xs text-neutral-500">The recipe you are looking for is not available or has moved.</p>
        <button
          onClick={() => {
            if (onBack) onBack();
            else if (onNavigate) onNavigate('/recipes');
            else window.location.hash = '/recipes';
          }}
          className="px-5 py-2.5 rounded-full bg-[#F97316] text-white text-xs font-bold"
        >
          ← Browse All Recipes
        </button>
      </div>
    );
  }

  const isSaved = isRecipeSaved(recipe.id);
  const baseServings = recipe.servings || 4;
  const servingsMultiplier = servings / baseServings;
  const recipeCost = estimateRecipeTotalCost(recipe.ingredients, servings, baseServings);

  // Safe numeric parser to ensure valid numbers and prevent any "NaN"
  const parseNum = (val, def) => {
    if (typeof val === 'number' && !isNaN(val)) return val;
    if (val !== undefined && val !== null) {
      const p = parseFloat(String(val).replace(/[^0-9.]/g, ''));
      if (!isNaN(p)) return p;
    }
    return def;
  };

  const prepTimeMins = getPrepMins(recipe);
  const cookTimeMins = getCookMins(recipe);
  const totalTimeMins = prepTimeMins + cookTimeMins;
  const passiveStepMins = Math.round((recipe.steps || [])
    .filter(step => /soak|marinat|rest|dum|chill|refrigerat|rise|ferment/i.test(`${step.title_en || ''} ${step.title_hi || ''} ${step.title || ''}`))
    .reduce((sum, step) => sum + (parseNum(step.timer_seconds, 0) / 60), 0));

  const keyIngredientsList = useMemo(() => {
    return (recipe.ingredients || [])
      .slice(0, 4)
      .map(ing => {
        const raw = currentLang === 'hi' ? (ing.name_hi || ing.name) : (ing.name_en || ing.name);
        return cleanIngredientName(raw);
      })
      .filter(Boolean)
      .join(', ');
  }, [recipe.ingredients, currentLang]);

  const formatQuantity = (val) => {
    if (val === undefined || val === null) return '';
    const rounded = Math.round(val * 10) / 10;
    return rounded % 1 === 0 ? rounded.toString() : rounded.toFixed(1);
  };

  // Show temporary toast message
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Smart Navigation for Back Button
  const handleSmartBack = () => {
    if (onBack) {
      onBack();
    } else if (typeof window !== 'undefined' && window.history.length > 1) {
      window.history.back();
    } else if (onNavigate) {
      onNavigate('/');
    } else {
      window.location.hash = '/';
    }
  };

  // Dynamic Google Rich Results Recipe & FAQPage JSON-LD Schemas (100% Pure Language)
  const rawFaqs = useMemo(() => {
    return getRecipeFaqs(recipe, recipeCost, currentLang);
  }, [recipe, recipeCost, currentLang]);
  const faqs = useTranslatedFaqs(rawFaqs);

  useEffect(() => {
    let mounted = true;
    const slug = recipe?.slug || recipe?.id;
    if (!slug) return;
    getApprovedReviews(slug, currentLang).then((reviews) => {
      if (mounted) setApprovedReviews(Array.isArray(reviews) ? reviews : []);
    }).catch(() => { if (mounted) setApprovedReviews([]); });
    return () => { mounted = false; };
  }, [recipe?.slug, recipe?.id, currentLang]);

  const recipeSchema = useMemo(() => {
    return generateRecipeJsonLd(recipe, {
      servings,
      servingsMultiplier,
      lang: currentLang,
      // Keep schema `name` byte-for-byte identical to the visible H1.
      name: seoH1Title,
      approvedReviews
    });
  }, [recipe, servings, servingsMultiplier, currentLang, seoH1Title, approvedReviews]);

  const faqPageSchema = useMemo(() => {
    return generateFaqPageJsonLd(faqs, currentLang);
  }, [faqs, currentLang]);

  // Sensory guide profile (Aroma, Texture, Visual, Doneness) & Timed Steps
  const sensory = useMemo(() => {
    return getRecipeSensoryGuide(recipe?.slug || recipe?.id, currentLang);
  }, [recipe?.slug, recipe?.id, currentLang]);

  const timedStepsCount = useMemo(() => {
    return (recipe?.steps || []).filter(s => s.time_display || s.timer_seconds).length;
  }, [recipe?.steps]);

  // Optional practical guide blocks (mistakes, swaps, storage, serving, troubleshooting)
  // Loaded dynamically so the growing guide dataset stays out of the initial RecipeDetailPage chunk.
  const [helpfulGuide, setHelpfulGuide] = useState(null);
  useEffect(() => {
    let active = true;
    const inlineGuide = recipe?.helpfulGuide;
    if (inlineGuide && (inlineGuide[currentLang] || inlineGuide.en)) {
      setHelpfulGuide(inlineGuide[currentLang] || inlineGuide.en);
      return () => { active = false; };
    }
    import('../data/recipeHelpfulGuides')
      .then(({ getRecipeHelpfulGuide }) => {
        if (!active) return;
        setHelpfulGuide(getRecipeHelpfulGuide(recipe, currentLang));
      })
      .catch(() => {
        if (active) setHelpfulGuide(null);
      });
    return () => { active = false; };
  }, [recipe, currentLang]);

  // Find 4 related recipes for smart internal linking (prioritizing category and curated topic clusters)
  const relatedRecipes = useMemo(() => {
    const all = (contextRecipes && contextRecipes.length > 0)
      ? contextRecipes 
      : ((propRecipes && propRecipes.length > 0) ? propRecipes : INITIAL_RECIPES);
    return getRelatedRecipes(recipe, all, 4);
  }, [contextRecipes, propRecipes, recipe]);


  // Handle Web Share API
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${recipe.title} - Zaayka`,
          text: `Check out this authentic Indian recipe for ${recipe.title} on Zaayka!`,
          url: window.location.href,
        });
        trackEvent('share', { method: 'native_share', recipe_slug: recipe.slug || '' });
      } catch (err) {}
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        trackEvent('share', { method: 'copy_link', recipe_slug: recipe.slug || '' });
        showToast('Recipe link copied to clipboard!');
      } catch (e) {
        showToast('Link: ' + window.location.href);
      }
    }
  };

  const handleCopyLink = () => {
    const permalink = `https://www.zaayka.in/recipe/${recipe.slug || recipe.id}`;
    navigator.clipboard.writeText(permalink).then(() => {
      setCopiedLink(true);
      showToast('Recipe link copied!');
      setTimeout(() => setCopiedLink(false), 2500);
    }).catch(() => {
      showToast('Link: ' + permalink);
    });
  };

  const handleCopyEmbed = () => {
    const snippet = `<p>Recipe via <a href="https://www.zaayka.in/recipe/${recipe.slug || recipe.id}">Zaayka — Authentic Indian Recipes</a></p>`;
    navigator.clipboard.writeText(snippet).then(() => {
      setCopiedEmbed(true);
      showToast('Embed HTML copied to clipboard!');
      setTimeout(() => setCopiedEmbed(false), 2500);
    }).catch(() => {
      showToast('HTML copied');
    });
  };

  const toggleIng = (idx) => {
    setCheckedIngredients(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleStepDone = (idx) => {
    setCompletedSteps(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const totalSteps = (recipe.steps || []).length;
  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPercent = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  // Hero image preload (LCP) for recipe pages
  let preloadImageUrl = null;
  let preloadImageSrcSet = null;
  let preloadImageSizes = null;
  const heroSrc = recipe?.image_url || '';
  if (heroSrc && heroSrc.includes('images.unsplash.com')) {
    const cleanUrl = heroSrc.split('?')[0];
    preloadImageUrl = `${cleanUrl}?w=750&h=469&auto=format&fit=crop&q=75`;
    preloadImageSrcSet = [
      `${cleanUrl}?w=400&h=250&auto=format&fit=crop&q=72 400w`,
      `${cleanUrl}?w=600&h=375&auto=format&fit=crop&q=74 600w`,
      `${cleanUrl}?w=750&h=469&auto=format&fit=crop&q=75 750w`,
      `${cleanUrl}?w=900&h=563&auto=format&fit=crop&q=75 900w`,
      `${cleanUrl}?w=1200&h=750&auto=format&fit=crop&q=78 1200w`
    ].join(', ');
    preloadImageSizes = '(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 750px';
  } else if (heroSrc && typeof heroSrc === 'string' && heroSrc.trim()) {
    preloadImageUrl = heroSrc.startsWith('http') ? heroSrc : (heroSrc.startsWith('/') ? heroSrc : `/${heroSrc}`);
  }

  return (
    <article 
      dir={currentLang === 'ur' ? 'rtl' : 'ltr'}
      className={`space-y-6 sm:space-y-8 pb-16 sm:pb-20 max-w-5xl mx-auto font-sans text-[#1F2937] dark:text-neutral-100 selection:bg-[#F97316] selection:text-white pt-2 sm:pt-4 w-full max-w-full overflow-x-clip box-border ${currentLang === 'ur' ? 'text-right' : ''}`}
      itemScope 
      itemType="https://schema.org/Recipe"
    >
      {/* 100% Google Rich Results SEO Head Manager (CTR-optimized & <58 chars) */}
      <SEOHead
        title={recipeMeta.title}
        description={recipeMeta.description}
        canonical={recipeMeta.canonical}
        ogImage={recipe.image_placeholder ? DEFAULT_RECIPE_IMAGE : (recipe.og_image_url || recipeMeta.ogImage || recipe.image_url || DEFAULT_RECIPE_IMAGE)}
        ogType="article"
        publishedTime={recipe.date_published || recipe.datePublished || null}
        modifiedTime={recipe.date_modified || recipe.date_published || recipe.datePublished || null}
        preloadImage={preloadImageUrl}
        preloadImageSrcSet={preloadImageSrcSet}
        preloadImageSizes={preloadImageSizes}
        breadcrumbs={[
          { name: currentLang === 'hi' ? 'होम' : 'Home', item: currentLang === 'hi' ? '/hi' : '/' },
          { name: currentLang === 'hi' ? 'रेसिपीज़' : 'Recipes', item: currentLang === 'hi' ? '/hi/recipes' : '/recipes' },
          { name: categoryInfo.name, item: categoryInfo.url },
          { name: recipe.title, item: currentLang === 'hi' ? `/hi/recipe/${recipe.slug || recipe.id}` : `/recipe/${recipe.slug || recipe.id}` }
        ]}
        schema={[recipeSchema, faqPageSchema]}
      />

      {/* Visible Crawlable Breadcrumbs (Parent Cluster Hub linking) */}
      <nav aria-label="Breadcrumbs" className="px-3 sm:px-0 text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5 flex-wrap font-medium">
        <a 
          href={currentLang === 'hi' ? '/hi' : '/'} 
          onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate(currentLang === 'hi' ? '/hi' : '/'); } }}
          className="hover:text-[#C2410C] transition"
        >
          {currentLang === 'hi' ? 'होम' : 'Home'}
        </a>
        <span>›</span>
        <a 
          href={currentLang === 'hi' ? '/hi/recipes' : '/recipes'} 
          onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate(currentLang === 'hi' ? '/hi/recipes' : '/recipes'); } }}
          className="hover:text-[#C2410C] transition"
        >
          {currentLang === 'hi' ? 'रेसिपीज़' : 'Recipes'}
        </a>
        <span>›</span>
        <a 
          href={categoryInfo.url} 
          onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate(categoryInfo.url); } }}
          className="hover:text-[#C2410C] font-semibold text-neutral-700 dark:text-neutral-300 transition"
        >
          {categoryInfo.name}
        </a>
        <span>›</span>
        <span className="text-[#C2410C] dark:text-orange-400 font-semibold break-words min-w-0">
          {recipe.title}
        </span>
      </nav>

      {/* Sticky section jump bar: Ingredients / Nutrition / Method / Reviews */}
      <nav
        aria-label="Jump to section"
        className="sticky top-14 sm:top-16 z-30 px-3 sm:px-0 py-2 mb-1 bg-[#FDF8F2] dark:bg-[#161616] lg:bg-[#FDF8F2]/95 lg:dark:bg-[#161616]/95 lg:backdrop-blur border-b border-[#F3E5D8] dark:border-[#2E2E2E] overflow-x-auto"
      >
        <div className="flex gap-2 min-w-max">
          {[
            { id: 'ingredients', en: 'Ingredients', hi: 'सामग्री' },
            { id: 'nutrition', en: 'Nutrition & Cost', hi: 'पोषण व लागत' },
            { id: 'method', en: 'Method', hi: 'विधि' },
            { id: 'reviews', en: 'Reviews', hi: 'समीक्षाएँ' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                const el = document.getElementById(item.id);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="px-3 py-1.5 rounded-full bg-white dark:bg-neutral-800 border border-[#F3E5D8] dark:border-neutral-700 text-[11px] sm:text-xs font-bold text-neutral-700 dark:text-neutral-300 hover:border-[#C2410C] hover:text-[#C2410C] transition whitespace-nowrap cursor-pointer"
            >
              {currentLang === 'hi' ? item.hi : item.en}
            </button>
          ))}
        </div>
      </nav>

      {/* Subtle Translating Indicator Banner */}
      {recipe?._isTranslating && (
        <div 
          role="status" 
          aria-live="polite"
          className="mx-3 sm:mx-0 p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/50 flex items-center justify-between gap-3 text-xs text-amber-900 dark:text-amber-200 shadow-xs animate-pulse"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F97316] animate-ping shrink-0" />
            <span className="font-semibold">
              {currentLang === 'hi'
                ? 'पूरी रेसिपी (सामग्री, चरण, टिप्स और सावधानियां) का अनुवाद हो रहा है...'
                : currentLang === 'ur'
                ? 'پوری ریسیپی (اجزاء، مراحل، مشورے اور احتیاط) کا ترجمہ ہو رہا ہے...'
                : 'Translating full recipe (steps, tips, and ingredients)...'}
            </span>
          </div>
          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300">
            {currentLang === 'hi' ? 'कृपया प्रतीक्षा करें' : currentLang === 'ur' ? 'براہ کرم انتظار کریں' : 'Please wait'}
          </span>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#1F2937] text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2 animate-bounce-subtle border border-neutral-700">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* =========================================================================
          1. PROMINENT TOP BACK BUTTON ACTION BAR (Desktop Only — Mobile uses Floating Image Buttons)
      ========================================================================= */}
      <div className="hidden lg:flex items-center justify-between gap-3 glass-bar p-2.5 sm:p-3 rounded-2xl border">
        
        {/* Left Side: Crisp, Tappable ← Back Pill Button */}
        <button
          type="button"
          onClick={handleSmartBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill hover:border-[#F97316] text-xs font-bold text-[#1F2937] dark:text-neutral-200 hover:text-[#F97316] transition-transform duration-150 hover:-translate-x-0.5 active:scale-95 cursor-pointer"
          title="Return to previous page"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
          <span>{t('back', 'Back')}</span>
        </button>

        {/* Right Side Quick Actions: Favorite (Heart), Share, Print / PDF Card */}
        <div className="flex items-center gap-2">
          {/* Share Button */}
          <button
            onClick={handleShare}
            className="p-2 sm:px-3 sm:py-2 rounded-full glass-pill hover:border-[#F97316] text-neutral-700 dark:text-neutral-300 hover:text-[#F97316] text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
            title="Share Recipe"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">{t('share', 'Share')}</span>
          </button>

          {/* Print / PDF Card Button */}
          <button
            onClick={() => setPrintModalOpen(true)}
            className="p-2 sm:px-3 sm:py-2 rounded-full glass-pill hover:border-[#F97316] text-neutral-700 dark:text-neutral-300 hover:text-[#F97316] text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
            title="Print or Download PDF Recipe Card"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">{t('printPdf', 'Print / PDF')}</span>
          </button>

          {/* Favorite Heart Button */}
          <button
            onClick={() => {
              toggleSaveRecipe(recipe.id);
              showToast(!isSaved ? 'Saved to Family Favorites!' : 'Removed from Favorites');
            }}
            className={`p-2 sm:px-3.5 sm:py-2 rounded-full border transition flex items-center gap-1.5 cursor-pointer shadow-xs ${
              isSaved
                ? 'bg-rose-500 text-white border-rose-500 shadow-rose-200 dark:shadow-none'
                : 'glass-pill hover:border-rose-300 text-neutral-700 dark:text-neutral-300 hover:text-rose-500'
            }`}
            title={isSaved ? 'Saved in Favorites' : 'Add to Favorites'}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-white stroke-white' : ''}`} />
            <span className="hidden sm:inline text-xs font-bold">
              {isSaved ? t('saved', 'Saved') : t('favorite', 'Favorite')}
            </span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          2. COMPLETE RECIPE HERO & QUICK-SPECS OVERVIEW (Edge-to-Edge on Mobile)
      ========================================================================= */}
      <div className="glass-surface sm:rounded-3xl overflow-hidden">
        
        {/* Split Grid for Hero: Image on Top/Left, Info on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Dish Hero Image (Edge-to-Edge on mobile, full height cover on desktop) */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:flex-1 min-h-[260px] sm:min-h-[360px] overflow-hidden bg-[#FCEEE3] dark:bg-neutral-800">
              <RecipeImage
                src={recipe.image_url}
                slug={recipe.slug}
                alt={recipe.image_placeholder ? recipeImageAlt(recipe, currentLang) : heroAlt}
                priority={true}
                width={1200}
                height={750}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                containerClassName="w-full h-full min-h-[260px] sm:min-h-[360px]"
              />
              {/* Top gradient for floating buttons contrast on mobile */}
              <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/60 via-black/20 to-transparent lg:hidden pointer-events-none" />

              {/* Mobile Native App Floating Buttons (Zomato / Swiggy Style with >=48px touch targets) */}
              <button
                type="button"
                onClick={handleSmartBack}
                className="absolute top-3.5 left-3.5 z-20 min-w-[48px] min-h-[48px] rounded-full bg-black/75 text-white flex items-center justify-center shadow-md active:scale-90 transition-transform cursor-pointer lg:hidden"
                title="Back"
                aria-label="Back to previous page"
              >
                <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
              </button>

              <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-2 lg:hidden touch-row">
                <button
                  onClick={handleShare}
                  className="w-10 h-10 rounded-full bg-black/75 text-white flex items-center justify-center shadow-md active:scale-90 transition-transform cursor-pointer"
                  title="Share Recipe"
                  aria-label="Share Recipe"
                >
                  <Share2 className="w-4 h-4 stroke-[2.5]" />
                </button>

                <button
                  onClick={() => {
                    toggleSaveRecipe(recipe.id);
                    showToast(!isSaved ? 'Saved to Family Favorites!' : 'Removed from Favorites');
                  }}
                  className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md active:scale-90 transition-transform cursor-pointer ${
                    isSaved ? 'bg-rose-500 text-white' : 'bg-black/75 text-white'
                  }`}
                  title={isSaved ? 'Saved in Favorites' : 'Add to Favorites'}
                  aria-label="Favorite"
                >
                  <Heart className={`w-4 h-4 stroke-[2.5] ${isSaved ? 'fill-white' : ''}`} />
                </button>
              </div>
            </div>
            {recipe.image_is_ai === true && (
              <p className="text-xs text-neutral-500 dark:text-neutral-400 text-right px-4 py-1.5">
                {currentLang === 'hi' ? 'AI से बना चित्र' : 'AI-generated illustration'}
              </p>
            )}
          </div>

          {/* Right Column: Badges, Title, Description, Rating */}
          <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 flex flex-col justify-between space-y-4 sm:space-y-5">
            
            <div className="space-y-3.5">
              
              {/* Badges Strip */}
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={categoryInfo.url}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate(categoryInfo.url);
                    }
                  }}
                  className="px-3 py-1 rounded-full bg-[#FCEEE3] dark:bg-[#2A2A2A] text-[#F97316] text-[11px] font-extrabold uppercase tracking-wider border border-orange-200/50 dark:border-neutral-700 hover:bg-[#F97316] hover:text-white transition"
                >
                  {categoryInfo.name}
                </a>

                {(() => {
                  const isVeg = recipe.dietary_type === 'veg' || recipe.dietary_type === 'vegetarian';
                  const primaryLabel = isVeg ? t('vegetarian', 'Vegetarian') : t('nonVegetarian', 'Non-Vegetarian');
                  const seenTags = new Set([
                    String(primaryLabel).trim().toLowerCase(),
                    isVeg ? 'vegetarian' : 'non-veg',
                    isVeg ? 'शाकाहारी' : 'मांसाहारी',
                    'non-vegetarian'
                  ]);
                  const uniqueDietaryTags = (recipe.dietary_tags || []).filter((tag) => {
                    const norm = String(tag).trim().toLowerCase();
                    if (!norm || seenTags.has(norm)) return false;
                    seenTags.add(norm);
                    return true;
                  }).slice(0, 2);

                  const tagMap = {
                    'Vegetarian': t('vegetarian', 'Vegetarian'),
                    'Non-Vegetarian': t('nonVegetarian', 'Non-Vegetarian'),
                    'Vegan': t('vegan', 'Vegan'),
                    'Gluten-Free': t('glutenFree', 'Gluten-Free'),
                    'High Fiber': t('highFiber', 'High Fiber'),
                    'Dairy Free': t('dairyFree', 'Dairy Free'),
                    'High Protein': t('highProtein', 'High Protein'),
                    'Family Feast': t('familyFeast', 'Family Feast'),
                  };
                  return (
                    <>
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border flex items-center gap-1 ${
                        isVeg
                          ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 border-emerald-200'
                          : 'bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 border-rose-200'
                      }`}>
                        <span className={`w-2 h-2 rounded-full ${isVeg ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                        {primaryLabel}
                      </span>

                      {uniqueDietaryTags.map((tag, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 text-[11px] font-medium border border-neutral-200 dark:border-neutral-700">
                          {tagMap[tag] || tag}
                        </span>
                      ))}
                    </>
                  );
                })()}
              </div>

              {/* Primary Recipe Title (Strictly Single H1 for Google First-Page SEO: 20-65 chars) */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2937] dark:text-white tracking-tight leading-snug">
                {seoH1Title}
              </h1>

              {/* Author Byline & Visible Published / Updated Dates (E-E-A-T) */}
              <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 pt-0.5 flex-wrap">
                <span className="inline-flex items-center gap-1" itemProp="author" itemScope itemType="https://schema.org/Person">
                  <span>{currentLang === 'hi' ? 'द्वारा:' : 'By'}</span>
                  <a
                    href={currentLang === 'hi' ? '/hi/author/shahroz-khan' : '/author/shahroz-khan'}
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate(currentLang === 'hi' ? '/hi/author/shahroz-khan' : '/author/shahroz-khan');
                      }
                    }}
                    className="font-semibold text-[#C2410C] dark:text-orange-400 hover:underline inline-flex items-center gap-1"
                    rel="author"
                    itemProp="url"
                  >
                    <span itemProp="name">{currentLang === 'hi' ? 'शहरोज़ खान • ज़ायका पाक कला डेस्क' : 'Shahroz Khan • Zaayka Culinary Desk'}</span>
                  </a>
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <span>{currentLang === 'hi' ? 'प्रकाशित:' : 'Published:'}</span>
                  <time dateTime={recipe.date_published || '2026-11-20'}>
                    {currentLang === 'hi' && recipe.date_published
                      ? new Date(recipe.date_published + 'T00:00:00').toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' })
                      : (recipe.date_published || '2026-11-20')}
                  </time>
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <span>{currentLang === 'hi' ? 'अंतिम अपडेट:' : 'Last Updated:'}</span>
                  <time dateTime={recipe.date_modified || '2026-11-20'}>
                    {currentLang === 'hi' && recipe.date_modified
                      ? new Date(recipe.date_modified + 'T00:00:00').toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' })
                      : (recipe.date_modified || '2026-11-20')}
                  </time>
                </span>
              </div>

              {/* 2-3 Sentence Authentic Description */}
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed pt-1">
                {recipe.description}
              </p>

              {/* Festival & Region Tags */}
              {recipe.festival_tags?.length > 0 && (
                <div className="flex items-center gap-1.5 flex-wrap pt-1 text-[11px]">
                  <span className="font-bold text-neutral-400 uppercase text-[10px]">{t('auspiciousOn', 'Auspicious on:')}</span>
                  {recipe.festival_tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-semibold border border-amber-200/50">
                      ✨ {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Primary CTA Bar: "👨🍳 Start Interactive Cooking Mode (Timer + Audio) →" */}
            <div className="pt-4 border-t border-[#F3E5D8] dark:border-[#2E2E2E]">
              <button
                onClick={() => {
                  if (openCookingMode) {
                    openCookingMode(recipe);
                  } else if (onNavigate) {
                    onNavigate(`/cooking-mode/${recipe.slug || recipe.id}`);
                  } else {
                    window.location.hash = `/cooking-mode/${recipe.slug || recipe.id}`;
                  }
                }}
                className="w-full sm:w-auto h-12 px-6 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-base font-semibold shadow-warm hover:shadow-warm-hover transition transform active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
              >
                <ChefHat className="w-5 h-5 text-white shrink-0" />
                <span>{t('startCookingMode', 'Start Interactive Cooking Mode (Timer + Audio)')}</span>
                <span className="text-base">→</span>
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* =========================================================================
          4-BOX QUICK METADATA STRIP (2x2 Grid on Mobile/Tablet, 4 Cols on Desktop)
      ========================================================================= */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 px-3 sm:px-0">
        
        {/* Box 1: Prep Time */}
        <div className="p-4 rounded-2xl glass-card-interactive text-center space-y-1">
          <Clock className="w-5 h-5 text-[#F97316] mx-auto" />
          <span className="text-[10px] text-neutral-400 uppercase font-black tracking-wider block">
            {t('prepTime', 'Prep Time')}
          </span>
          <span className="text-sm sm:text-base font-extrabold text-[#1F2937] dark:text-white">
            {prepTimeMins} {t('mins', 'Mins')}
          </span>
        </div>

        {/* Box 2: Cook Time */}
        <div className="p-4 rounded-2xl glass-card-interactive text-center space-y-1">
          <Flame className="w-5 h-5 text-amber-500 mx-auto" />
          <span className="text-[10px] text-neutral-400 uppercase font-black tracking-wider block">
            {t('cookTime', 'Cook Time')}
          </span>
          <span className="text-sm sm:text-base font-extrabold text-[#1F2937] dark:text-white">
            {cookTimeMins} {t('mins', 'Mins')}
          </span>
        </div>

        {/* Box 3: Difficulty */}
        <div className="p-4 rounded-2xl glass-card-interactive text-center space-y-1">
          <ChefHat className="w-5 h-5 text-emerald-500 mx-auto" />
          <span className="text-[10px] text-neutral-400 uppercase font-black tracking-wider block">
            {t('difficulty', 'Difficulty')}
          </span>
          <span className="text-sm sm:text-base font-extrabold text-[#1F2937] dark:text-white">
            {recipe.difficulty || 'Medium'}
          </span>
        </div>

        {/* Box 4: Servings */}
        <div className="p-4 rounded-2xl glass-card-interactive text-center space-y-1">
          <Users className="w-5 h-5 text-[#F97316] mx-auto" />
          <span className="text-[10px] text-neutral-400 uppercase font-black tracking-wider block">
            {t('servings', 'Servings')}
          </span>
          <span className="text-sm sm:text-base font-extrabold text-[#1F2937] dark:text-white">
            {servings} {servings === 1 ? t('person', 'Person') : t('people', 'People')}
          </span>
        </div>

      </div>

      {/* Time breakdown: active work separated from passive soak/rest/dum timers */}
      <div className="mx-3 sm:mx-0 mt-3 rounded-2xl glass-surface p-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 space-y-2">
        <p className="font-black text-[#C2410C] dark:text-orange-400 text-sm">
          {currentLang === 'hi' ? 'समय का स्पष्ट विवरण' : 'Time breakdown'}
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          <span><strong>{currentLang === 'hi' ? 'हाथ से तैयारी:' : 'Hands-on prep:'}</strong> {prepTimeMins} {t('mins', 'min')}</span>
          <span><strong>{currentLang === 'hi' ? 'सक्रिय पकाना:' : 'Active cooking:'}</strong> {cookTimeMins} {t('mins', 'min')}</span>
          <span><strong>{currentLang === 'hi' ? 'भिगोना/आराम/दम:' : 'Soak / rest / dum:'}</strong> {passiveStepMins} {t('mins', 'min')}</span>
          <span><strong>{currentLang === 'hi' ? 'प्रकाशित कुल समय:' : 'Published total:'}</strong> {totalTimeMins} {t('mins', 'min')}</span>
        </div>
        <p className="text-[11px] leading-relaxed text-neutral-500 dark:text-neutral-400">
          {currentLang === 'hi'
            ? 'भिगोना, मैरीनेट, आराम और दम के टाइमर अलग चरणों में दिए गए हैं और वे सक्रिय पकाने के समय के साथ चल सकते हैं। प्रकाशित कुल समय तैयारी और मुख्य पकाने के चरणों पर आधारित है।'
            : 'Soaking, marinating, resting and dum timers are listed inside their own steps and can overlap with active cooking. The published total is based on the prep and main cooking stages.'}
        </p>
      </div>

      {/* =========================================================================
          NUTRITION FACTS — reusable, conditional component (renders only with
          real values; no fabricated defaults or empty 0 placeholders)
      ========================================================================= */}
      <NutritionTable
        nutrition={{
          calories: recipe.calories ?? recipe.nutrition?.calories,
          protein_g: recipe.protein_g ?? recipe.nutrition?.protein_g,
          carbs_g: recipe.carbs_g ?? recipe.nutrition?.carbs_g,
          fat_g: recipe.fat_g ?? recipe.nutrition?.fat_g,
          fiber_g: recipe.fiber_g ?? recipe.nutrition?.fiber_g
        }}
        servings={servings}
        multiplier={servingsMultiplier}
      />

      {/* =========================================================================
          FROM OUR KITCHEN: WHY THIS RECIPE WORKS & CULINARY INSIGHTS
      ========================================================================= */}
      <section className="glass-surface p-4 sm:p-6 lg:p-8 sm:rounded-3xl space-y-5">
        <div className="flex items-center justify-between border-b border-orange-200/45 dark:border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-orange-100 dark:bg-orange-950/40 text-[#F97316] flex items-center justify-center font-bold">
              <ChefHat className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-[#1F2937] dark:text-white">
                {t('whyThisWorksTitle', 'From Our Kitchen: Why This Recipe Works')}
              </h2>
              <p className="text-xs text-neutral-500">
                {t('whyThisWorksSubtitle', 'Traditional home-kitchen method, aroma cues & culinary technique')}
              </p>
            </div>
          </div>
          <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-[#FCEEE3] dark:bg-[#2A2A2A] text-[#F97316] text-[11px] font-bold border border-orange-200/50">
            {t('zaaykaVerified', 'Zaayka Kitchen Verified')}
          </span>
        </div>

        <div className="text-[15px] sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed space-y-3.5">
          <p>
            {recipe.why_this_recipe_works?.lead || (
              currentLang === 'hi' 
                ? `असली ${recipe.title} का जादू उन सुगंधित चरणों में छुपा है जो आपकी रसोई को महका देते हैं।`
                : `The magic of authentic ${recipe.title.split('(')[0].trim()} lives in the delicate sequence of aromas that unfold across your kitchen.`
            )}
          </p>
          <p>
            {recipe.why_this_recipe_works?.paragraph2 || (
              currentLang === 'hi'
                ? 'हमारे रसोई परीक्षणों में गैस चूल्हे और इंडक्शन दोनों पर इस विधि को सटीक बनाया गया है ताकि हर बार एकदम सही स्वाद मिले।'
                : 'During our kitchen trials across home gas ranges and modern induction cooktops, we fine-tuned this formula to eliminate guesswork.'
            )}
          </p>
        </div>

        {/* 3 Practical Kitchen Principles / Mistakes to Avoid */}
        <div className="pt-2 border-t border-[#F3E5D8] dark:border-[#2E2E2E] space-y-3">
          <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#C2410C] dark:text-orange-400 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" />
            <span>{t('kitchenMistakesTitle', '3 Critical Kitchen Mistakes to Avoid')}</span>
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
            {(recipe.kitchen_mistakes || []).map((mistake, mIdx) => (
              <div key={mIdx} className="p-4 rounded-2xl bg-[#FDF8F2] dark:bg-[#18120e] border border-[#F3E5D8] dark:border-[#2E2E2E] space-y-1.5">
                <span className="text-xs font-bold text-neutral-900 dark:text-white block">
                  {mistake.title}
                </span>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {mistake.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          2.4. STRUCTURED COOKING AT-A-GLANCE & SENSORY GUIDE (AEO / GEO Highlights)
      ========================================================================= */}
      <section 
        id="sensory-cooking-guide" 
        className="bg-white dark:bg-[#1C1510] border border-[#F3E5D8] dark:border-[#2E2219] p-4 sm:p-6 sm:rounded-3xl shadow-none sm:shadow-warm space-y-4"
        aria-label={currentLang === 'hi' ? 'कुकिंग सारांश एवं सुगंध-संकेत गाइड' : 'Cooking At-a-Glance & Sensory Guide'}
      >
        <div className="flex items-center justify-between border-b border-[#F3E5D8] dark:border-[#2E2219] pb-3">
          <h2 className="text-base sm:text-lg font-black text-[#1F2937] dark:text-white flex items-center gap-2">
            <span>🌿</span>
            <span>{currentLang === 'hi' ? 'कुकिंग सारांश एवं सुगंध-संकेत गाइड' : 'Cooking At-a-Glance & Sensory Guide'}</span>
          </h2>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FCEEE3] text-[#9A3412] uppercase tracking-wider">
            {timedStepsCount} {currentLang === 'hi' ? 'लाइव टाइमर' : 'Built-in Timers'}
          </span>
        </div>

        {/* Quick Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs text-center">
          <div className="bg-[#FFFDF9] dark:bg-[#251A14] p-2.5 rounded-xl border border-[#F3E5D8] dark:border-[#3E281C]">
            <span className="text-[10px] text-neutral-500 block uppercase font-bold">{currentLang === 'hi' ? 'तैयारी' : 'Prep Time'}</span>
            <span className="font-bold text-[#C2410C] dark:text-orange-400 text-sm">⏱️ {prepTimeMins}{currentLang === 'hi' ? ' मिनट' : 'm'}</span>
          </div>
          <div className="bg-[#FFFDF9] dark:bg-[#251A14] p-2.5 rounded-xl border border-[#F3E5D8] dark:border-[#3E281C]">
            <span className="text-[10px] text-neutral-500 block uppercase font-bold">{currentLang === 'hi' ? 'पकाना' : 'Cook Time'}</span>
            <span className="font-bold text-[#C2410C] dark:text-orange-400 text-sm">🍳 {cookTimeMins}{currentLang === 'hi' ? ' मिनट' : 'm'}</span>
          </div>
          <div className="bg-[#FFFDF9] dark:bg-[#251A14] p-2.5 rounded-xl border border-[#F3E5D8] dark:border-[#3E281C]">
            <span className="text-[10px] text-neutral-500 block uppercase font-bold">{currentLang === 'hi' ? 'कुल समय' : 'Total Time'}</span>
            <span className="font-bold text-[#C2410C] dark:text-orange-400 text-sm">⌛ {totalTimeMins}{currentLang === 'hi' ? ' मिनट' : 'm'}</span>
          </div>
          <div className="bg-[#FFFDF9] dark:bg-[#251A14] p-2.5 rounded-xl border border-[#F3E5D8] dark:border-[#3E281C]">
            <span className="text-[10px] text-neutral-500 block uppercase font-bold">{currentLang === 'hi' ? 'सर्विंग्स' : 'Servings'}</span>
            <span className="font-bold text-neutral-800 dark:text-neutral-200 text-sm">🍽️ {servings}{currentLang === 'hi' ? ' लोग' : 'P'}</span>
          </div>
          <div className="bg-[#FFFDF9] dark:bg-[#251A14] p-2.5 rounded-xl border border-[#F3E5D8] dark:border-[#3E281C]">
            <span className="text-[10px] text-neutral-500 block uppercase font-bold">{currentLang === 'hi' ? 'कठिनाई' : 'Difficulty'}</span>
            <span className="font-bold text-neutral-800 dark:text-neutral-200 text-sm">{recipe.difficulty || 'Medium'}</span>
          </div>
          <div className="bg-[#FFFDF9] dark:bg-[#251A14] p-2.5 rounded-xl border border-[#F3E5D8] dark:border-[#3E281C]">
            <span className="text-[10px] text-neutral-500 block uppercase font-bold">{currentLang === 'hi' ? 'स्टेप टाइमर' : 'Step Timers'}</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400 text-sm">🔔 {timedStepsCount} {currentLang === 'hi' ? 'चरण' : 'Steps'}</span>
          </div>
        </div>

        {/* Key Sensory Doneness Indicators Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
          <div className="p-3 rounded-xl bg-[#FAF5EE] dark:bg-neutral-800/40 border border-[#F3E5D8] dark:border-[#2E2219] space-y-1">
            <span className="font-bold text-[#C2410C] dark:text-orange-400 flex items-center gap-1.5">
              <span>👃</span>
              <span>{currentLang === 'hi' ? 'सुगंध का संकेत' : 'Key Aroma Profile'}</span>
            </span>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">{sensory.aroma}</p>
          </div>
          <div className="p-3 rounded-xl bg-[#FAF5EE] dark:bg-neutral-800/40 border border-[#F3E5D8] dark:border-[#2E2219] space-y-1">
            <span className="font-bold text-[#C2410C] dark:text-orange-400 flex items-center gap-1.5">
              <span>🥣</span>
              <span>{currentLang === 'hi' ? 'बनावट का संकेत' : 'Texture & Consistency'}</span>
            </span>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">{sensory.texture}</p>
          </div>
          <div className="p-3 rounded-xl bg-[#FAF5EE] dark:bg-neutral-800/40 border border-[#F3E5D8] dark:border-[#2E2219] space-y-1">
            <span className="font-bold text-[#C2410C] dark:text-orange-400 flex items-center gap-1.5">
              <span>👁️</span>
              <span>{currentLang === 'hi' ? 'रंग-रूप का संकेत' : 'Visual Doneness Milestone'}</span>
            </span>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">{sensory.visual}</p>
          </div>
          <div className="p-3 rounded-xl bg-[#FAF5EE] dark:bg-neutral-800/40 border border-[#F3E5D8] dark:border-[#2E2219] space-y-1">
            <span className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
              <span>🎯</span>
              <span>{currentLang === 'hi' ? 'पकाव की जांच (Doneness Test)' : 'Chef Doneness Verification'}</span>
            </span>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">{sensory.doneness}</p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2.5. AI-QUOTABLE QUICK DISH FACTS BOX (GEO & Voice Assist Summary)
      ========================================================================= */}
      <section 
        id="quick-dish-facts" 
        className="quick-dish-summary glass-surface p-4 sm:p-6 sm:rounded-3xl space-y-4"
        aria-label={currentLang === 'hi' ? 'त्वरित रेसिपी सारांश' : 'Quick Dish Summary'}
      >
        <div className="flex items-center justify-between gap-3 border-b border-orange-200/50 dark:border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#F97316] shrink-0" />
            <h2 className="text-base sm:text-lg font-black text-[#1F2937] dark:text-white">
              {currentLang === 'hi' ? 'त्वरित रेसिपी सारांश • मुख्य तथ्य' : 'Quick Recipe Summary • Key Facts'}
            </h2>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-100/90 dark:bg-orange-950/60 text-[#C2410C] dark:text-orange-400 uppercase tracking-wider">
            {currentLang === 'hi' ? 'मुख्य रेसिपी तथ्य' : 'Quick Recipe Facts'}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-medium">
          {currentLang === 'hi' ? (
            <>
              <strong>{recipe.title_hi || recipe.title}</strong> को तैयार करने में कुल <strong>{totalTimeMins} मिनट</strong> (तैयारी: {prepTimeMins} मिनट, पकाना: {cookTimeMins} मिनट) का समय लगता है और यह <strong>{servings} लोगों</strong> के लिए पर्याप्त है। ज़ायका की आधारभूत किराना दरों के अनुसार कुल अनुमानित सामग्री खर्च लगभग <strong>₹{recipeCost.totalCost}</strong> (यानी केवल ~<strong>₹{recipeCost.costPerPerson} प्रति व्यक्ति</strong>) आता है। इसकी तैयारी <strong>{recipe.difficulty === 'Easy' ? 'सरल' : recipe.difficulty === 'Hard' ? 'कठिन' : 'मध्यम'}</strong> श्रेणी में आती है और प्रमुख सामग्रियों में <em>{keyIngredientsList}</em> शामिल हैं।
            </>
          ) : (
            <>
              <strong>{recipe.title.split('(')[0].trim()}</strong> takes approximately <strong>{totalTimeMins} minutes</strong> in total ({prepTimeMins} mins prep, {cookTimeMins} mins cooking) and yields <strong>{servings} servings</strong>. Based on Zaayka’s baseline Indian grocery rates, the estimated total ingredient cost is approximately <strong>₹{recipeCost.totalCost}</strong> (~<strong>₹{recipeCost.costPerPerson} per serving</strong>). The difficulty level is rated <strong>{recipe.difficulty || 'Medium'}</strong>, with core ingredients featuring <em>{keyIngredientsList}</em>.
            </>
          )}
        </p>

        {/* Quick Metric Snapshot Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-xs">
          <div className="glass-pill p-2.5 rounded-xl text-center">
            <span className="text-[10px] uppercase font-bold text-neutral-500 block">{currentLang === 'hi' ? 'कुल समय' : 'Total Time'}</span>
            <span className="font-black text-[#C2410C] dark:text-orange-400 text-sm">⏱️ {totalTimeMins}{currentLang === 'hi' ? ' मिनट' : ' mins'}</span>
          </div>
          <div className="glass-pill p-2.5 rounded-xl text-center">
            <span className="text-[10px] uppercase font-bold text-neutral-500 block">{currentLang === 'hi' ? 'कुल खर्च' : 'Estimated Cost'}</span>
            <span className="font-black text-emerald-600 dark:text-emerald-400 text-sm">₹{recipeCost.totalCost} ({servings}{currentLang === 'hi' ? ' लोग' : 'P'})</span>
          </div>
          <div className="glass-pill p-2.5 rounded-xl text-center">
            <span className="text-[10px] uppercase font-bold text-neutral-500 block">{currentLang === 'hi' ? 'प्रति व्यक्ति' : 'Per Serving'}</span>
            <span className="font-black text-emerald-600 dark:text-emerald-400 text-sm">₹{recipeCost.costPerPerson} / person</span>
          </div>
          <div className="glass-pill p-2.5 rounded-xl text-center">
            <span className="text-[10px] uppercase font-bold text-neutral-500 block">{currentLang === 'hi' ? 'कठिनाई' : 'Difficulty'}</span>
            <span className="font-black text-neutral-800 dark:text-neutral-200 text-sm">📊 {recipe.difficulty || 'Medium'}</span>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. DETAILED & INTERACTIVE INGREDIENTS SECTION (With Auto-Scaler & Tips)
      ========================================================================= */}
      <div id="ingredients" className="scroll-mt-28 glass-surface p-4 sm:p-6 lg:p-8 sm:rounded-3xl space-y-6">
        
        {/* Header with Title & Servings Stepper */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-orange-200/45 dark:border-white/10 pb-5">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-[#1F2937] dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#F97316]" />
              <span>{t('ingredientsTitle', 'Ingredients & Household Pantry')}</span>
            </h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              {t('ingredientsSubtitle', 'Quantities adjust automatically as you scale servings. Tick boxes as you prep!')}
            </p>
          </div>

          {/* Servings Stepper: [-] 1 to 20 People [+] */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
              {t('servings', 'Servings')}:
            </span>
            <div className="inline-flex items-center bg-[#FCEEE3] dark:bg-[#2A2A2A] rounded-full p-1 border border-orange-200/60 dark:border-neutral-700 shadow-inner">
              <button
                onClick={() => setServings(prev => Math.max(1, prev - 1))}
                disabled={servings <= 1}
                className="w-8 h-8 rounded-full bg-white dark:bg-[#1E1E1E] text-neutral-800 dark:text-neutral-200 hover:bg-[#F97316] hover:text-white flex items-center justify-center transition shadow-xs active:scale-95 cursor-pointer font-black disabled:opacity-40 disabled:cursor-not-allowed"
                title="Decrease servings"
              >
                <Minus className="w-4 h-4 stroke-[2.5]" />
              </button>

              <span className="px-3.5 text-xs font-black text-[#F97316] font-mono min-w-[84px] text-center">
                {servings} {servings === 1 ? t('person', 'Person') : t('people', 'People')}
              </span>

              <button
                onClick={() => setServings(prev => Math.min(20, prev + 1))}
                disabled={servings >= 20}
                className="w-8 h-8 rounded-full bg-white dark:bg-[#1E1E1E] text-neutral-800 dark:text-neutral-200 hover:bg-[#F97316] hover:text-white flex items-center justify-center transition shadow-xs active:scale-95 cursor-pointer font-black disabled:opacity-40 disabled:cursor-not-allowed"
                title="Increase servings"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </div>

        {/* Substitution Tip Box */}
        {recipe.substitution_tip && (
          <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
            <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong>{t('substitutionTip', 'Substitution Tip')}:</strong> {recipe.substitution_tip}
            </div>
          </div>
        )}

        {/* Categorized Interactive Ingredients Checklist */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {(recipe.ingredients || []).map((ing, idx) => {
            const isChecked = checkedIngredients[idx];
            const rawAmount = (ing.quantity || 1) * servingsMultiplier;
            const formattedQty = formatQuantity(rawAmount);
            const estCost = estimateIngredientCost(ing, servingsMultiplier);

            return (
              <div
                key={idx}
                onClick={() => toggleIng(idx)}
                className={`flex items-center justify-between p-3.5 rounded-2xl border transition cursor-pointer select-none ${
                  isChecked
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800/50 text-neutral-400 dark:text-neutral-500 line-through'
                    : 'bg-[#FDF8F2]/60 dark:bg-[#18120e] border-[#F3E5D8] dark:border-[#2E2E2E] hover:border-orange-300 text-neutral-800 dark:text-neutral-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  {isChecked ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-neutral-400 shrink-0" />
                  )}
                  <div>
                    <span className="text-xs sm:text-sm font-semibold block leading-tight">
                      {cleanIngredientName(ing.name, currentLang)}
                    </span>
                    {ing.category && (
                      <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">
                        {formatCategory(ing.category, currentLang)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 pl-2">
                  <span className="text-xs sm:text-sm font-black text-[#F97316] font-mono text-right">
                    {formatDualMeasurement(rawAmount, ing.unit || '', currentLang)}
                  </span>
                  <span className="text-[11px] font-semibold text-neutral-500 dark:text-neutral-400 bg-white dark:bg-neutral-800 px-2 py-0.5 rounded-full border border-neutral-200/80 dark:border-neutral-700 shadow-2xs">
                    ~₹{estCost}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Nutrition & Cost Estimate H2 */}
        <h2 id="nutrition" className="scroll-mt-28 text-lg sm:text-xl font-black text-[#1F2937] dark:text-white flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-[#F97316]" />
          <span>Nutrition & Cost Estimate</span>
        </h2>

        {/* Dynamic Summary Cost Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FCEEE3] dark:bg-[#251D18] border border-orange-200 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-[#F97316]">
                {t('costEstimatorTitle', '₹ Estimated Grocery Cost')}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white dark:bg-[#1E1E1E] text-neutral-600 dark:text-neutral-300 border border-orange-200/60 font-semibold">
                {t('localMarketRates', 'Baseline Reference Rates')}
              </span>
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-2xl sm:text-3xl font-black text-[#F97316] font-mono">
                ₹{recipeCost.totalCost}
              </span>
              <span className="text-xs sm:text-sm font-bold text-neutral-700 dark:text-neutral-300">
                {formatCostPerServing(recipeCost.costPerPerson, servings, currentLang)}
              </span>
            </div>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400 italic">
              {t('costDisclaimer', "*Approx. estimate based on Zaayka's baseline grocery basket (excluding salt, water & fuel).")}
            </p>
            <a
              href={currentLang === 'hi' ? '/hi/methodology' : '/methodology'}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
                e.preventDefault();
                if (onNavigate) {
                  onNavigate('/methodology');
                } else {
                  window.location.hash = currentLang === 'hi' ? '/hi/methodology' : '/methodology';
                }
              }}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#C2410C] dark:text-orange-300 hover:underline underline-offset-2"
            >
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              {t('howIsThisCalculated', 'How is this calculated?')}
            </a>
          </div>
          <button
            onClick={() => {
              if (openCookingMode) {
                openCookingMode(recipe);
              } else if (onNavigate) {
                onNavigate(`/cooking-mode/${recipe.slug || recipe.id}`);
              } else {
                window.location.hash = `/cooking-mode/${recipe.slug || recipe.id}`;
              }
            }}
            className="self-start sm:self-center px-5 py-2.5 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-black uppercase tracking-wider shadow-warm transition cursor-pointer shrink-0 active:scale-95"
          >
            {t('cookForPeople', `Cook for ${servings} People →`).replace('{servings}', servings)}
          </button>
        </div>

        {/* Contextual Fridge & Pantry Matcher Callout (Zero-Waste Internal Link) */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-[#FFF8F3] to-[#FFF3E8] dark:from-[#251A14] dark:to-[#1E1712] border border-orange-200/80 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-100 dark:bg-orange-950/60 text-[#C2410C] dark:text-orange-400 flex items-center justify-center text-lg shrink-0">
              🧊
            </div>
            <div>
              <span className="font-bold text-neutral-900 dark:text-neutral-100 block text-xs sm:text-sm">
                {currentLang === 'hi' ? 'फ्रिज में सामग्री बची है? दूसरी डिश बनाएं!' : 'Have Leftover Ingredients? Find Matching Indian Recipes!'}
              </span>
              <span className="text-neutral-600 dark:text-neutral-300 block text-[11px] sm:text-xs">
                {currentLang === 'hi' 
                  ? 'हमारे स्मार्ट फ्रिज व पैंट्री फाइंडर से अपनी बची सब्जियों और मसालों से तुरंत नई रेसिपी खोजें।'
                  : 'Use Zaayka’s Indian Fridge & Pantry Matcher to turn whatever vegetables and staples you have into another delicious meal.'}
              </span>
            </div>
          </div>
          <a
            href={currentLang === 'hi' ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients'}
            className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold text-xs shrink-0 transition active:scale-95 shadow-xs"
          >
            <span>{currentLang === 'hi' ? 'स्मार्ट फ्रिज खोलें →' : 'Match My Fridge →'}</span>
          </a>
        </div>

      </div>

      {/* =========================================================================
          4. ULTRA-DETAILED STEP-BY-STEP METHOD (5 to 8 Deep Steps with Tips & Cautions)
      ========================================================================= */}
      <div id="method" className="scroll-mt-28 glass-surface p-4 sm:p-6 lg:p-8 sm:rounded-3xl space-y-6">
        
        {/* Method Header with Progress Bar & Rasoi Mode Action */}
        <div className="space-y-3 border-b border-orange-200/45 dark:border-white/10 pb-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg sm:text-xl font-black text-[#1F2937] dark:text-white flex items-center gap-2">
                <Flame className="w-5 h-5 text-[#F97316]" />
                <span>{t('cookingMethodTitle', 'Cooking Method')}</span>
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                {t('cookingMethodSubtitle', 'Authentic, beginner-friendly instructions with sensory cues, aroma notes, and chef cautions.')}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => {
                  if (openCookingMode) {
                    openCookingMode(recipe);
                  } else if (onNavigate) {
                    onNavigate(`/cooking-mode/${recipe.slug || recipe.id}`);
                  } else {
                    window.location.hash = `/cooking-mode/${recipe.slug || recipe.id}`;
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FCEEE3] hover:bg-[#F97316] text-[#F97316] hover:text-white border border-orange-200 dark:border-neutral-700 text-xs font-bold transition cursor-pointer shadow-xs active:scale-95"
                title="Open in Fullscreen Kitchen Rasoi Mode"
              >
                <ChefHat className="w-3.5 h-3.5" />
                <span>{t('rasoiModeBtn', 'Rasoi Mode')}</span>
                <span className="text-sm">→</span>
              </button>

              <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-neutral-200 dark:border-neutral-700">
                <span className="text-xs font-bold text-neutral-500">
                  {completedCount}/{totalSteps}
                </span>
                <span className="text-xs font-black text-[#F97316] font-mono">
                  ({progressPercent}%)
                </span>
              </div>
            </div>
          </div>

          {/* Slim Orange Reading/Cooking Progress Bar */}
          <div className="w-full bg-[#FCEEE3] dark:bg-neutral-800 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-[#F97316] h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Step Cards List */}
        <div className="space-y-6">
          {(recipe.steps || []).map((step, idx) => {
            const isDone = completedSteps[idx];

            return (
              <div 
                key={idx}
                id={`step-${step.step_number || idx + 1}`}
                className={`p-5 sm:p-6 rounded-2xl border transition-all duration-200 space-y-3.5 ${
                  isDone
                    ? 'bg-neutral-50/70 dark:bg-neutral-900/40 border-neutral-200 dark:border-neutral-800 opacity-75'
                    : 'bg-[#FDF8F2]/40 dark:bg-[#18120e]/60 border-[#F3E5D8] dark:border-[#2E2E2E] hover:border-orange-300'
                }`}
              >
                {/* Header Row: Step Badge + Title + Micro-Badges */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  
                  <div className="flex items-center gap-3">
                    {/* Solid Orange Circular Step Badge */}
                    <div className="w-8 h-8 rounded-full bg-[#C2410C] text-white flex items-center justify-center text-xs font-black shrink-0 shadow-xs">
                      {step.step_number || idx + 1}
                    </div>

                    <h3 className="text-sm sm:text-base font-black text-[#1F2937] dark:text-white leading-tight">
                      {step.title || `Cooking Phase ${idx + 1}`}
                    </h3>
                  </div>

                  {/* Soft-Peach Micro-Badges on the Right */}
                  <div className="flex items-center gap-2 ml-11 sm:ml-0">
                    {step.time_display && (
                      <time 
                        dateTime={`PT${step.timer_seconds ? Math.round(step.timer_seconds / 60) : (parseInt(step.time_display) || 5)}M`}
                        className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FCEEE3] dark:bg-[#2A2A2A] text-[#F97316] border border-orange-200/60 dark:border-neutral-700"
                      >
                        ⏱️ {currentLang === 'hi' ? 'टाइमर' : 'Timer'}: {formatTimeDisplay(step.time_display, currentLang)}
                      </time>
                    )}

                    {step.heat_level && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FCEEE3] dark:bg-[#2A2A2A] text-[#F97316] border border-orange-200/60 dark:border-neutral-700">
                        🔥 {formatFlame(step.heat_level, currentLang)}
                      </span>
                    )}
                  </div>

                </div>

                {/* Detailed Instruction Paragraph */}
                <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed pl-11 rtl:pr-11 rtl:pl-0">
                  {step.instruction}
                </p>

                {/* Inline Sensory Cue Callout Box */}
                {(() => {
                  const cue = getStepSensoryCue(step, recipe?.slug || recipe?.id, currentLang);
                  if (!cue) return null;
                  return (
                    <div className="ml-11 rtl:mr-11 rtl:ml-0 p-3 rounded-xl bg-[#FFF8F3] dark:bg-[#2A1D15] border border-[#F3E5D8] dark:border-[#3E281C] text-xs text-[#9A3412] dark:text-orange-300 flex items-start gap-2">
                      <span className="font-bold shrink-0">👁️ {currentLang === 'hi' ? 'सुगंध व बनावट संकेत' : 'Sensory Cue'}:</span>
                      <span className="leading-relaxed">{cue}</span>
                    </div>
                  );
                })()}

                {/* Inline Chef's Pro Tip Box */}
                {step.tip && (
                  <div className="ml-11 rtl:mr-11 rtl:ml-0 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/40 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <div className="leading-relaxed">
                      <strong>{t('proTip', 'Pro Tip')}:</strong> {step.tip}
                    </div>
                  </div>
                )}

                {/* Inline Chef's Caution Box */}
                {step.caution && (
                  <div className="ml-11 rtl:mr-11 rtl:ml-0 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900/40 text-xs text-rose-900 dark:text-rose-200 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    <div className="leading-relaxed">
                      <strong>{t('caution', 'Caution')}:</strong> {step.caution}
                    </div>
                  </div>
                )}

                {/* Interactive "Mark Step Done ✓" Checkbox Button */}
                <div className="pl-11 rtl:pr-11 rtl:pl-0 pt-1 flex items-center justify-between">
                  <button
                    onClick={() => toggleStepDone(idx)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                      isDone
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-white dark:bg-[#2A2A2A] hover:bg-[#FCEEE3] dark:hover:bg-[#333333] text-neutral-700 dark:text-neutral-300 border border-[#F3E5D8] dark:border-neutral-700'
                    }`}
                  >
                    <Check className={`w-3.5 h-3.5 stroke-[3] ${isDone ? 'text-white' : 'text-neutral-400'}`} />
                    <span>{isDone ? t('stepCompleted', 'Step Completed ✓') : t('markStepDone', 'Mark Step Done')}</span>
                  </button>

                  {step.timer_seconds > 0 && (
                    <span className="text-[11px] text-neutral-400 font-mono">
                      {t('targetTime', 'Target Time')}: ~{Math.round(step.timer_seconds / 60)} {t('mins', 'mins')}
                    </span>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* =========================================================================
          ABOUT THIS RECIPE — COMPLETE KITCHEN GUIDE (500+ Words Editorial)
      ========================================================================= */}
      {recipe.detailedArticle && (
        <article className="bg-white dark:bg-[#1E1E1E] p-6 sm:p-8 rounded-3xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm space-y-6 font-sans">
          {/* Header Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-orange-100 dark:bg-orange-950/40 text-[#F97316] flex items-center justify-center font-bold shadow-xs">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-black text-[#1F2937] dark:text-white tracking-tight">
                  {t('kitchenGuideTitle', 'About This Recipe — Complete Kitchen Guide')}
                </h2>
                <p className="text-xs text-neutral-500">
                  {t('kitchenGuideSubtitle', '100% Original, In-Depth Home-Cook Insights & Traditions')}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCEEE3] dark:bg-[#2A2A2A] text-[#F97316] text-[11px] font-bold border border-orange-200/50 self-start sm:self-center">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t('verifiedGuideBadge', '500+ Words Verified Guide')}</span>
            </span>
          </div>

          {typeof recipe.detailedArticle === 'object' ? (
            <div className="space-y-6 text-[15px] sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
              {/* Part 1: From Our Kitchen — Personal Story */}
              {recipe.detailedArticle.story && (
                <div className="space-y-2">
                  <h3 className="text-sm sm:text-base font-black text-[#1F2937] dark:text-white flex items-center gap-2">
                    <span className="text-base">🍛</span>
                    <span>{t('guideStoryTitle', 'From Our Kitchen — Personal Story')}</span>
                  </h3>
                  <p>{recipe.detailedArticle.story}</p>
                </div>
              )}

              {/* Part 2: What Makes This Version Authentic */}
              {recipe.detailedArticle.authenticity && (
                <div className="space-y-2">
                  <h3 className="text-sm sm:text-base font-black text-[#1F2937] dark:text-white flex items-center gap-2">
                    <span className="text-base">🌿</span>
                    <span>{t('guideAuthenticityTitle', 'What Makes This Version Authentic')}</span>
                  </h3>
                  <p>{recipe.detailedArticle.authenticity}</p>
                </div>
              )}

              {/* Part 3: Smart Ingredient Selection & Swaps */}
              {recipe.detailedArticle.ingredientsGuide && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#FDF8F2] dark:bg-[#18120e] border border-orange-200/60 dark:border-neutral-800 space-y-2">
                  <h3 className="text-sm sm:text-base font-black text-[#C2410C] dark:text-orange-300 flex items-center gap-2">
                    <span className="text-base">🛒</span>
                    <span>{t('guideIngredientsTitle', 'Smart Ingredient Selection & Swaps')}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    {recipe.detailedArticle.ingredientsGuide}
                  </p>
                </div>
              )}

              {/* Part 4: 3 Critical Kitchen Mistakes to Avoid & How to Fix Them */}
              {recipe.detailedArticle.techniqueSecrets && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFDF9] dark:bg-neutral-800/50 border border-orange-200/60 dark:border-neutral-700 space-y-2">
                  <h3 className="text-sm sm:text-base font-black text-[#C2410C] dark:text-orange-400 flex items-center gap-2">
                    <span className="text-base">⚠️</span>
                    <span>{t('guideTechniqueTitle', '3 Critical Kitchen Mistakes to Avoid & How to Fix Them')}</span>
                  </h3>
                  <div className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed whitespace-pre-line">
                    {recipe.detailedArticle.techniqueSecrets}
                  </div>
                </div>
              )}

              {/* Part 5: Best Ways to Serve, Pair & Store */}
              {recipe.detailedArticle.servingAndStorage && (
                <div className="p-4 sm:p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-2">
                  <h3 className="text-sm sm:text-base font-black text-[#1F2937] dark:text-white flex items-center gap-2">
                    <span className="text-base">🍽️</span>
                    <span>{t('guideServingTitle', 'Best Ways to Serve, Pair & Store')}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {recipe.detailedArticle.servingAndStorage}
                  </p>
                </div>
              )}
            </div>
          ) : (
            /* String format (from Admin text editor) */
            <div className="space-y-4 text-[15px] sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed whitespace-pre-line">
              {recipe.detailedArticle}
            </div>
          )}

          {/* Bottom Trust Line */}
          <div className="pt-3 border-t border-[#F3E5D8] dark:border-[#2E2E2E] flex items-center justify-between text-xs text-neutral-500 font-medium">
            <span>{t('guideFooterText', '100% Original Kitchen Guide • Written by Zaayka Culinary Team')}</span>
          </div>
        </article>
      )}

      {/* =========================================================================
          5. CHEF'S FINISHING NOTES CARD (Best Served With & Storage/Reheating)
      ========================================================================= */}
      {recipe.finishing_notes && (
        <div className="bg-white dark:bg-[#1E1E1E] p-6 sm:p-8 rounded-3xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm space-y-4">
          <h2 className="text-base sm:text-lg font-black text-[#1F2937] dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#F97316]" />
            <span>{t('finishingNotesTitle', "Chef's Finishing Notes & Storage")}</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            
            {/* Best Served With */}
            {recipe.finishing_notes.best_served_with && (
              <div className="p-4 rounded-2xl bg-[#FDF8F2] dark:bg-[#18120e] border border-[#F3E5D8] dark:border-[#2E2E2E] space-y-1.5">
                <span className="text-xs font-black uppercase text-[#F97316] tracking-wider block">
                  {t('bestServedWith', '🍽️ Best Served With')}
                </span>
                <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {recipe.finishing_notes.best_served_with}
                </p>
              </div>
            )}

            {/* Storage & Reheating */}
            {recipe.finishing_notes.storage_and_reheating && (
              <div className="p-4 rounded-2xl bg-[#FDF8F2] dark:bg-[#18120e] border border-[#F3E5D8] dark:border-[#2E2E2E] space-y-1.5">
                <span className="text-xs font-black uppercase text-amber-600 tracking-wider block">
                  {t('storageReheating', '❄️ Storage & Reheating')}
                </span>
                <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {recipe.finishing_notes.storage_and_reheating}
                </p>
              </div>
            )}

          </div>
        </div>
      )}

      {/* =========================================================================
          5b. OPTIONAL PRACTICAL GUIDE (Mistakes, Substitutions, Storage,
              Serving Suggestions & Troubleshooting) — rendered only when
              structured content exists for this recipe + language.
      ========================================================================= */}
      <RecipeHelpfulGuides guide={helpfulGuide} lang={currentLang} />

      {/* =========================================================================
          6. FREQUENTLY ASKED QUESTIONS (Google FAQPage Schema & People Also Ask)
         ========================================================================= */}
      <section className="bg-white dark:bg-[#1E1E1E] p-4 sm:p-6 lg:p-8 sm:rounded-3xl border-y sm:border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-none sm:shadow-warm space-y-4">
        <div className="flex items-center justify-between border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
          <h2 className="text-base sm:text-lg font-black text-[#1F2937] dark:text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#F97316]" />
            <span>{t('faqTitle', 'Frequently Asked Questions')} ({recipe.title.split('(')[0].trim()})</span>
          </h2>
          <span className="text-[11px] font-bold text-[#F97316] bg-[#FCEEE3] dark:bg-[#2A2A2A] px-2.5 py-1 rounded-full">
            {t('kitchenFaqBadge', 'Kitchen FAQ')}
          </span>
        </div>

        <div className="space-y-3 pt-1">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div 
                key={idx}
                className="rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] overflow-hidden bg-[#FDF8F2]/40 dark:bg-neutral-900/40 transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between p-4 text-left font-bold text-xs sm:text-sm text-[#1F2937] dark:text-white hover:text-[#F97316] transition cursor-pointer"
                >
                  <span>{faq.question || faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#F97316] shrink-0 ml-2" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-neutral-400 shrink-0 ml-2" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed border-t border-[#F3E5D8]/60 dark:border-neutral-800">
                    <p>{faq.answer || faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          SHARE & EMBED THIS RECIPE BAR (High Viral Distribution & Backlinks)
         ========================================================================= */}
      <section className="bg-white dark:bg-[#1E1E1E] p-5 sm:p-6 rounded-3xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-[#F97316]" />
            <div>
              <h2 className="text-sm sm:text-base font-black text-[#1F2937] dark:text-white">
                {t('shareEmbedTitle', 'Share & Embed This Recipe')}
              </h2>
              <p className="text-[11px] text-neutral-500">
                {t('shareEmbedSubtitle', 'Share with friends, family, or embed recipe credit on your food blog')}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {/* WhatsApp */}
          <a
            href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`Check out this authentic Indian recipe for ${recipe.title} on Zaayka: https://www.zaayka.in/recipe/${recipe.slug || recipe.id}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
            title="Share on WhatsApp"
          >
            <span>💬</span>
            <span>WhatsApp</span>
          </a>

          {/* Pinterest */}
          <a
            href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(`https://www.zaayka.in/recipe/${recipe.slug || recipe.id}`)}&media=${encodeURIComponent(recipe.image_placeholder ? DEFAULT_RECIPE_IMAGE : (recipe.og_image_url || recipe.image_url || DEFAULT_RECIPE_IMAGE))}&description=${encodeURIComponent(recipe.title)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
            title="Pin on Pinterest"
          >
            <span>📌</span>
            <span>Pinterest</span>
          </a>

          {/* Facebook */}
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://www.zaayka.in/recipe/${recipe.slug || recipe.id}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
            title="Share on Facebook"
          >
            <span>Facebook</span>
          </a>

          {/* X / Twitter */}
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Cooking authentic ${recipe.title} with @zaaykarecipes! #IndianFood #Recipe`)}&url=${encodeURIComponent(`https://www.zaayka.in/recipe/${recipe.slug || recipe.id}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
            title="Share on X"
          >
            <span>𝕏 Post</span>
          </a>

          {/* Copy Direct Link */}
          <button
            onClick={handleCopyLink}
            className="px-3.5 py-2 rounded-full bg-[#FCEEE3] dark:bg-stone-800 hover:bg-orange-200 dark:hover:bg-stone-700 text-[#C2410C] dark:text-orange-300 text-xs font-bold transition flex items-center gap-1.5 border border-orange-200 dark:border-stone-700 cursor-pointer"
            title="Copy Recipe URL"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{copiedLink ? t('copied', 'Copied!') : t('copyLink', 'Copy Link')}</span>
          </button>

          {/* Embed Snippet Toggle Button */}
          <button
            onClick={() => setShowEmbedModal(!showEmbedModal)}
            className="px-3.5 py-2 rounded-full bg-neutral-100 dark:bg-stone-800 hover:bg-neutral-200 dark:hover:bg-stone-700 text-neutral-700 dark:text-neutral-300 text-xs font-bold transition flex items-center gap-1.5 border border-neutral-200 dark:border-stone-700 cursor-pointer"
            title="Embed Credit snippet for bloggers"
          >
            <Code className="w-3.5 h-3.5" />
            <span>{showEmbedModal ? t('hideEmbedCode', 'Hide Embed Code') : t('embedRecipe', 'Embed Recipe (HTML)')}</span>
          </button>
        </div>

        {/* Bloggers Embed Code Box */}
        {showEmbedModal && (
          <div className="pt-3 border-t border-[#F3E5D8] dark:border-neutral-800 space-y-2">
            <div className="flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-400">
              <span className="font-semibold">{t('embedNotice', 'HTML Citation / Backlink Credit for Food Bloggers:')}</span>
              <button
                onClick={handleCopyEmbed}
                className="text-xs font-bold text-[#F97316] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedEmbed ? t('copiedSnippet', '✓ Copied to Clipboard!') : t('copySnippet', 'Copy Snippet')}</span>
              </button>
            </div>
            <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 font-mono text-[11px] text-neutral-800 dark:text-neutral-300 break-all select-all">
              {`<p>Recipe via <a href="https://www.zaayka.in/recipe/${recipe.slug || recipe.id}">Zaayka — Authentic Indian Recipes</a></p>`}
            </div>
          </div>
        )}
      </section>

      {/* =========================================================================
          E-E-A-T AUTHOR & CULINARY TRUST BOX (Google Search Quality Standards)
         ========================================================================= */}
      <section className="bg-white dark:bg-[#1E1E1E] p-6 sm:p-7 rounded-3xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm flex flex-col sm:flex-row items-center sm:items-start gap-5">
        <div className="relative shrink-0">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-[#F97316] p-0.5 shadow-md">
            <div className="w-full h-full rounded-full bg-white dark:bg-stone-900 flex items-center justify-center text-xl font-black text-[#F97316]">
              SK
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold shadow-xs" title="Verified Culinary Author">
            ✓
          </div>
        </div>
        <div className="flex-1 text-center sm:text-left space-y-1.5">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h2 className="text-sm sm:text-base font-black text-[#1F2937] dark:text-white">
              {t('testedByTeam', 'Written by Zaayka Kitchen Team')}
            </h2>
            <a
              href={currentLang === 'hi' ? '/hi/author/shahroz-khan' : '/author/shahroz-khan'}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(currentLang === 'hi' ? '/hi/author/shahroz-khan' : '/author/shahroz-khan');
                }
              }}
              className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FCEEE3] text-[#C2410C] dark:bg-orange-950/60 dark:text-orange-300 border border-orange-200/50 hover:underline"
            >
              {t('publishedBy', 'Published by Shahroz Khan (Kakrala, Budaun)')}
            </a>
          </div>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
            {t('authorTrustBio', 'Written and reviewed by the Zaayka Kitchen Team • Published by Shahroz Khan (Kakrala, Budaun). This recipe is developed for home kitchens and reviewed against our editorial process before publishing. Nutrition values are estimates; ₹ cost breakdowns use Zaayka’s baseline Indian grocery rates.')}
          </p>
          <p className="text-[11px] sm:text-xs text-neutral-500 dark:text-neutral-400">
            <span className="font-semibold">{currentLang === 'hi' ? 'अंतिम अपडेट:' : 'Last updated:'}</span>{' '}
            <time dateTime={recipe.date_modified || recipe.date_published || '2026-11-20'}>
              {new Date((recipe.date_modified || recipe.date_published || '2026-11-20') + 'T00:00:00').toLocaleDateString(currentLang === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: currentLang === 'hi' ? 'long' : 'short', year: 'numeric' })}
            </time>
          </p>
          <div className="pt-1 flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <a
              href={currentLang === 'hi' ? '/hi/author/shahroz-khan' : '/author/shahroz-khan'}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(currentLang === 'hi' ? '/hi/author/shahroz-khan' : '/author/shahroz-khan');
                }
              }}
              className="text-xs font-bold text-[#F97316] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>{t('meetAuthorLink', 'Meet Founder & Culinary Editor Shahroz Khan')}</span>
              <span>→</span>
            </a>
            <span className="text-neutral-300 dark:text-neutral-700">•</span>
            <a
              href={currentLang === 'hi' ? '/hi/editorial-policy' : '/editorial-policy'}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(currentLang === 'hi' ? '/hi/editorial-policy' : '/editorial-policy');
                }
              }}
              className="text-xs font-bold text-neutral-600 dark:text-neutral-400 hover:text-[#F97316] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>{t('editorialPolicyLink', 'Editorial Policy & Recipe Standards')}</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. AUTHENTIC REVIEWS (Moderated, no fake ratings)
         ========================================================================= */}
      <div id="reviews" className="scroll-mt-28">
      <RecipeReviewSection
        recipeSlug={recipe.slug || recipe.id}
        locale={currentLang === 'hi' ? 'hi' : 'en'}
        recipeTitle={seoH1Title}
        onApprovedReviewsChange={setApprovedReviews}
      />
      </div>

      {/* Social / Video (lazy, only real video IDs render; VideoObject schema only for real video URLs) */}
      <section className="bg-white dark:bg-[#1E1E1E] p-6 sm:p-7 rounded-3xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm space-y-4">
        <h2 className="text-lg sm:text-xl font-black text-[#1F2937] dark:text-white">
          {currentLang === 'hi' ? 'ज़ायका को फॉलो करें' : 'Watch & Follow Zaayka'}
        </h2>
        {recipe.youtubeVideoId ? <RecipeVideoEmbed youtubeVideoId={recipe.youtubeVideoId} title={seoH1Title} /> : null}
        <div className="flex flex-wrap gap-2 text-xs">
          <a href="https://www.youtube.com/@zaaykain" target="_blank" rel="noopener noreferrer" className="px-3 py-2 rounded-full border border-[#F3E5D8] dark:border-neutral-700 hover:border-[#C2410C]">YouTube</a>
          <a href="https://www.instagram.com/zaayka.in" target="_blank" rel="noopener noreferrer" className="px-3 py-2 rounded-full border border-[#F3E5D8] dark:border-neutral-700 hover:border-[#C2410C]">Instagram</a>
          <a href="https://www.pinterest.com/zaaykain/" target="_blank" rel="noopener noreferrer" className="px-3 py-2 rounded-full border border-[#F3E5D8] dark:border-neutral-700 hover:border-[#C2410C]">Pinterest</a>
        </div>
        <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
          {currentLang === 'hi'
            ? 'वीडियो केवल वास्तविक YouTube ID होने पर ही एम्बेड होगा। VideoObject schema केवल वास्तविक वीडियो URL पर जोड़ा जाता है।'
            : 'Video embeds render only when a real YouTube video ID exists. VideoObject schema is added only for real video URLs.'}
        </p>
      </section>

      {/* =========================================================================
          8. RELATED RECIPES YOU'LL LOVE (Smart Internal Linking for Google SEO)
         ========================================================================= */}
      {relatedRecipes.length > 0 && (
        <section className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-black text-[#1F2937] dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#F97316]" />
              <span>{t('relatedRecipesTitle', "Related Recipes You'll Love")}</span>
            </h2>
            <a
              href={currentLang === 'hi' ? '/hi/recipes' : '/recipes'}
              onClick={(e) => {
                if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return;
                e.preventDefault();
                const target = currentLang === 'hi' ? '/hi/recipes' : '/recipes';
                if (onNavigate) onNavigate(target);
                else window.location.hash = target;
              }}
              className="text-xs font-bold text-[#F97316] hover:underline"
            >
              {t('viewAllRecipes', 'View All Recipes →')}
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
            {relatedRecipes.map((rel) => {
              const relPath = `/recipe/${rel.slug || rel.id}`;
              const hrefPath = currentLang === 'hi' ? `/hi${relPath}` : relPath;
              const relTitle = getCleanRecipeTitle(rel, currentLang === 'hi' ? 'hi' : 'en') || rel.title;
              const relDesc = getCleanRecipeDescription(rel, currentLang === 'hi' ? 'hi' : 'en') || rel.description;
              return (
                <a 
                  key={rel.id}
                  href={hrefPath}
                  onClick={(e) => {
                    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return;
                    e.preventDefault();
                    if (onNavigate) onNavigate(hrefPath);
                    else window.location.hash = hrefPath;
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white dark:bg-[#1E1E1E] rounded-2xl overflow-hidden border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm hover:shadow-warm-hover cursor-pointer transition p-3.5 flex flex-col justify-between group block text-left"
                >
                  <OptimizedImage
                    src={rel.image_url || (rel.slug ? `/images/recipes/${rel.slug}.webp` : '')}
                    alt={rel.image_placeholder ? recipeImageAlt(rel, currentLang) : `${relTitle} dish`}
                    aspectRatio="aspect-[16/10]"
                    className="rounded-xl mb-2.5 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#F97316]">
                      {getRegionBadge(rel, relTitle, currentLang)}
                    </span>
                    <h3 className="text-xs font-bold text-[#1F2937] dark:text-white line-clamp-1 mt-0.5 group-hover:text-[#F97316] transition">
                      {relTitle}
                    </h3>
                    <p className="text-[11px] text-neutral-500 line-clamp-2 mt-1">
                      {relDesc}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2.5 mt-2.5 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-400 font-medium">
                    <span>⏱️ {getTotalMins(rel)} {t('mins', 'mins')}</span>
                    <span className="text-[#F97316] font-bold">{t('cookNow', 'Cook Now →')}</span>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Cluster Hub Internal Linking Strip (Biryani, Paneer, Dal & Sabzi, Snacks, Hindi Edition) */}
          <div className="pt-3 border-t border-[#F3E5D8] dark:border-[#2E2E2E] flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-neutral-600 dark:text-neutral-300 mr-1">
              {currentLang === 'hi' ? 'अन्य श्रेणियाँ:' : 'Explore Collections:'}
            </span>
            {[
              { path: '/category/biryani-rice-dishes-recipes', en: 'Biryani & Pulao', hi: 'बिरयानी व पुलाव' },
              { path: '/category/paneer-recipes', en: 'Paneer Recipes', hi: 'पनीर रेसिपीज़' },
              { path: '/category/dal-sabzi-recipes', en: 'Dal & Sabzi', hi: 'दाल व सब्जी' },
              { path: '/category/dal-lentil-recipes', en: 'Dal Tadka & Chole', hi: 'दाल तड़का व छोले' },
              { path: '/category/street-food-chaat', en: 'Samosa, Kachori & Chaat', hi: 'समोसा, कचौरी व चाट' },
              { path: '/category/vrat-fasting-recipes', en: 'Vrat & Fasting', hi: 'व्रत व फलाहारी' }
            ].map((item) => {
              const target = currentLang === 'hi' ? `/hi${item.path}` : item.path;
              return (
                <a
                  key={item.path}
                  href={target}
                  onClick={(e) => {
                    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return;
                    e.preventDefault();
                    if (onNavigate) onNavigate(target);
                    else window.location.hash = target;
                  }}
                  className="px-2.5 py-1 rounded-full bg-[#FFF8F3] dark:bg-neutral-800 border border-[#F3E5D8] dark:border-neutral-700 text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 hover:border-[#C2410C] hover:text-[#C2410C] transition"
                >
                  {currentLang === 'hi' ? item.hi : item.en}
                </a>
              );
            })}
            <a
              href={currentLang === 'hi' ? `/recipe/${recipe.slug || recipe.id}` : `/hi/recipe/${recipe.slug || recipe.id}`}
              data-lang-switch={currentLang === 'hi' ? 'en' : 'hi'}
              onClick={(e) => {
                if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return;
                e.preventDefault();
                const targetLang = currentLang === 'hi' ? 'en' : 'hi';
                const alt = currentLang === 'hi' ? `/recipe/${recipe.slug || recipe.id}` : `/hi/recipe/${recipe.slug || recipe.id}`;
                if (onNavigate) onNavigate(alt, { forceExactPath: true, targetLang });
                else window.location.hash = alt;
              }}
              className="px-2.5 py-1 rounded-full bg-[#FCEEE3] dark:bg-orange-950/40 text-[11px] font-bold text-[#C2410C] dark:text-orange-400 hover:underline"
            >
              {currentLang === 'hi' ? 'Read in English' : 'हिंदी में पढ़ें (Zaayka Hindi)'}
            </a>
          </div>
        </section>
      )}

      {/* =========================================================================
          8. REAL-TIME PHOTO REVIEW & RATING ("I Made This!")
         ========================================================================= */}
      <section id="photo-reviews" className="pt-2">
        <Suspense fallback={<div className="h-24 flex items-center justify-center text-xs text-neutral-400">Loading reviews...</div>}>
          <PhotoReviewSection
            recipeId={recipe.id || recipe.slug || 'recipe'}
            recipeSlug={recipe.slug || recipe.id}
            locale={currentLang}
            recipeTitle={recipe.title}
          />
        </Suspense>
      </section>

      {/* Clean Bottom Return Link */}
      <div className="text-center pt-4">
        <button
          type="button"
          onClick={handleSmartBack}
          className="inline-flex items-center gap-2 text-xs font-bold text-[#F97316] hover:underline min-h-[48px] px-4 transition-transform duration-150 hover:-translate-x-0.5 active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t('backToRecipes', 'Back to Recipes & Collections')}</span>
        </button>
      </div>

      {/* Print Preview Modal */}
      {printModalOpen && (
        <Suspense fallback={null}>
          <PrintPreviewModal
            isOpen={printModalOpen}
            onClose={() => setPrintModalOpen(false)}
            servings={servings}
            recipeTitle={recipe.title}
            recipeTitleHi={getCleanRecipeTitle(recipe, 'hi')}
            dishPhoto={recipe.image_url || ''}
          />
        </Suspense>
      )}

      {/* AdSlot Footer */}
      <AdSlot placement="footer" />

      {/* =========================================================================
          NATIVE MOBILE FIXED BOTTOM CTA BAR (Zomato / Swiggy / Flipkart Style)
         ========================================================================= */}
      <aside 
        aria-label="Start Cooking Action"
        className="fixed bottom-0 inset-x-0 z-40 bg-white dark:bg-[#161616] border-t border-orange-100 dark:border-neutral-800 px-3 sm:px-4 py-2.5 sm:py-3 pb-[calc(env(safe-area-inset-bottom)+12px)] shadow-[0_-4px_16px_rgba(0,0,0,0.08)] flex items-center justify-between gap-2.5 sm:gap-3 lg:hidden"
      >
        <div className="flex-1 flex flex-col min-w-0 pr-1">
          <div className="flex items-center gap-1 text-[11px] text-neutral-500 dark:text-neutral-400 font-semibold whitespace-nowrap">
            <Clock className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
            <span>{totalTimeMins} {t('mins', 'mins')}</span>
            <span>•</span>
            <span>{servings} {servings === 1 ? t('person', 'person') : t('people', 'people')}</span>
          </div>
          <span className="text-sm font-extrabold text-[#1F2937] dark:text-white leading-snug line-clamp-2 break-words">
            {currentLang === 'hi' ? (recipe.title_hi || recipe.title) : recipe.title}
          </span>
        </div>

        <button
          onClick={() => {
            if (openCookingMode) {
              openCookingMode(recipe);
            } else if (onNavigate) {
              onNavigate(`/cooking-mode/${recipe.slug || recipe.id}`);
            } else {
              window.location.hash = `/cooking-mode/${recipe.slug || recipe.id}`;
            }
          }}
          className="h-11 sm:h-12 px-3.5 sm:px-6 rounded-xl bg-gradient-to-r from-[#C2410C] to-[#9A3412] hover:from-[#9A3412] hover:to-[#7C2D12] text-white text-xs sm:text-sm font-black shadow-warm hover:shadow-warm-hover flex items-center gap-1.5 sm:gap-2 shrink-0 whitespace-nowrap active:scale-95 transition-transform cursor-pointer"
        >
          <ChefHat className="w-4 h-4 text-white shrink-0" />
          <span>{t('startCooking', 'Start Cooking')}</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </aside>

    </article>
  );
}
