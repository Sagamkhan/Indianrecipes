import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { Flame, Search, Star, ArrowRight, Sparkles, ChevronLeft, ChevronRight, Clock, Timer, Refrigerator, IndianRupee } from 'lucide-react';
import { useRecipes } from '../context/RecipeContext';
import { useLanguage } from '../context/LanguageContext';
import RecipeImage from '../components/RecipeImage';
import SEOHead from '../components/SEOHead';
import { HOMEPAGE_METADATA } from '../utils/seoMetadata';
import { generateWebSiteJsonLd, generateOrganizationJsonLd, generateItemListJsonLd } from '../utils/homepageSchemas';
import { getCleanRecipeTitle } from '../data/recipeTitlesI18n';
import { formatTimeDisplay } from '../utils/localizationFormatters';
import { getTotalMins } from '../utils/recipeTime.js';
import { getRegionBadge } from '../utils/recipeLabels';
import { RECIPE_COUNT } from '../data/initialRecipes';
import GlassyInteractiveStudio from '../components/GlassyInteractiveStudio';
import lazyWithRetry from '../utils/lazyWithRetry';

const ThreeDShowcase = lazyWithRetry(() => import('../components/ThreeDShowcase'));

const HomeLowerSections = lazyWithRetry(() => import('../components/HomeLowerSections'));

const HERO_TICKERS = [
  { badge: "India's 1st", icon: '🇮🇳', text: "India's 1st AI Smart Cooking & Pantry Platform" },
  { badge: '100% Tested', icon: '🔥', text: `${RECIPE_COUNT} Authentic Indian Recipes with Live Timers` },
  { badge: 'Smart Pantry', icon: '🥗', text: "What's In My Fridge: Instant Zero-Waste Cooking" },
  { badge: 'Exact Cost', icon: '₹', text: 'Live Dish Cost Calculator & Serving Auto-Scaler' }
];

const HERO_TICKERS_HI = [
  { badge: 'भारत का पहला', icon: '🇮🇳', text: 'भारत का पहला स्मार्ट भारतीय रसोई और पैंट्री प्लेटफॉर्म' },
  { badge: '100% परखी हुई', icon: '🔥', text: `${RECIPE_COUNT} प्रामाणिक भारतीय रेसिपीज़ और लाइव टाइमर` },
  { badge: 'स्मार्ट पैंट्री', icon: '🥗', text: 'फ्रिज में क्या है: बिना किसी बर्बादी के तुरंत कुकिंग' },
  { badge: 'सटीक लागत', icon: '₹', text: 'लाइव राशन लागत कैलकुलेटर और सामग्री परिवर्तक' }
];

const HERO_SLIDER_RECIPES = [
  {
    id: 'trending-1',
    slug: 'hyderabadi-dum-biryani',
    rank: '#1 Trending in India',
    rankNumber: '01',
    title: 'Hyderabadi Chicken Dum Biryani',
    shortTitle: 'Shahi Dum Biryani',
    cuisine_region: 'Hyderabadi',
    cook_time_display: '45 min',
    prep_time_mins: 35,
    cook_time_mins: 45,
    difficulty: 'Medium',
    trendBadge: '',
    image_url: '/images/recipes/hyderabadi-dum-biryani.webp',
  },
  {
    id: 'trending-2',
    slug: 'paneer-butter-masala',
    rank: '#2 Trending in India',
    rankNumber: '02',
    title: 'Shahi Paneer Butter Masala',
    shortTitle: 'Paneer Butter Masala',
    cuisine_region: 'North Indian',
    cook_time_display: '25 min',
    prep_time_mins: 15,
    cook_time_mins: 25,
    difficulty: 'Easy',
    trendBadge: '🧈 Most Loved Veg Gravy',
    image_url: '/images/recipes/paneer-butter-masala.webp',
  },
  {
    id: 'trending-3',
    slug: 'mutton-curry',
    rank: '#3 Trending in India',
    rankNumber: '03',
    title: 'Homestyle Mutton Curry (Slow-Simmered)',
    shortTitle: 'Homestyle Mutton Curry',
    cuisine_region: 'Mughlai',
    cook_time_display: '60 min',
    prep_time_mins: 30,
    cook_time_mins: 60,
    difficulty: 'Hard',
    trendBadge: '✨ Heritage Feast',
    image_url: '/images/recipes/mutton-curry.webp',
  },
  {
    id: 'trending-4',
    slug: 'butter-chicken',
    rank: '#4 Trending in India',
    rankNumber: '04',
    title: 'Butter Chicken (Murgh Makhani)',
    shortTitle: 'Butter Chicken',
    cuisine_region: 'Delhi',
    cook_time_display: '35 min',
    prep_time_mins: 20,
    cook_time_mins: 35,
    difficulty: 'Medium',
    trendBadge: '🍗 All-Time National Favorite',
    image_url: '/images/recipes/butter-chicken.webp',
  },
];

const HeroLiveTicker = React.memo(function HeroLiveTicker({ currentLang }) {
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    let tickerInterval = null;
    const startInterval = () => {
      if (tickerInterval || document.hidden) return;
      tickerInterval = setInterval(() => {
        setTickerIndex((prev) => (prev + 1) % HERO_TICKERS.length);
      }, 3200);
    };
    const stopInterval = () => {
      if (tickerInterval) {
        clearInterval(tickerInterval);
        tickerInterval = null;
      }
    };
    const onVis = () => {
      if (document.hidden) stopInterval();
      else startInterval();
    };
    const startTimer = setTimeout(startInterval, 2500);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      clearTimeout(startTimer);
      stopInterval();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const currentTickers = currentLang === 'hi' ? HERO_TICKERS_HI : HERO_TICKERS;
  const activeTicker = currentTickers[tickerIndex] || currentTickers[0];

  return (
    <div
      onClick={() => setTickerIndex((prev) => (prev + 1) % currentTickers.length)}
      className="inline-flex h-9 min-h-[36px] max-w-full items-center gap-2 px-3 py-1.5 sm:px-4 rounded-full glass-pill text-[#9A3412] dark:text-orange-300 text-xs font-black tracking-wide cursor-pointer select-none overflow-hidden hover:border-orange-300/70 transition"
      title="Click to cycle features"
    >
      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#C2410C] text-white text-[11px] font-black shrink-0 shadow-xs">
        {activeTicker.icon}
      </span>
      <span className="px-1.5 py-0.5 rounded-full bg-[#C2410C]/10 text-[#9A3412] dark:text-orange-300 text-[10px] font-extrabold uppercase tracking-wider border border-[#C2410C]/20 shrink-0 whitespace-nowrap">
        {activeTicker.badge}
      </span>
      <span className="font-bold text-[#1F2937] dark:text-neutral-100 text-[11px] sm:text-xs truncate max-w-[190px] sm:max-w-xs whitespace-nowrap">
        {activeTicker.text}
      </span>
      <Sparkles className="w-3.5 h-3.5 text-[#C2410C] shrink-0 hidden sm:inline" />
    </div>
  );
});

export default function HomePage({ onSelectRecipe, onNavigate }) {
  const { t, currentLang = 'en' } = useLanguage() || { t: (k, d) => d || k, currentLang: 'en' };
  const { recipes = [], openCookingMode } = useRecipes() || {};

  const [searchInput, setSearchInput] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [festivalDisplayCount, setFestivalDisplayCount] = useState(8);

  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [slidesReady, setSlidesReady] = useState(false);
  const [isSliderPaused, setIsSliderPaused] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const heroSectionRef = React.useRef(null);
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchEndX, setTouchEndX] = useState(null);

  useEffect(() => {
    const el = heroSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setIsHeroVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Defer off-screen carousel images so slide 0 LCP paints without competing requests
  useEffect(() => {
    const id = typeof window !== 'undefined' && 'requestIdleCallback' in window
      ? window.requestIdleCallback(() => setSlidesReady(true), { timeout: 3500 })
      : setTimeout(() => setSlidesReady(true), 2500);
    return () => {
      if (typeof window !== 'undefined' && 'cancelIdleCallback' in window) window.cancelIdleCallback(id);
      else clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    if (isSliderPaused || !isHeroVisible) return;
    let slideTimer = null;
    const startTimerFunc = () => {
      if (slideTimer || document.hidden) return;
      slideTimer = setInterval(() => {
        setSlidesReady(true);
        setHeroSlideIndex((prev) => (prev + 1) % HERO_SLIDER_RECIPES.length);
      }, 3800);
    };
    const stopTimerFunc = () => {
      if (slideTimer) {
        clearInterval(slideTimer);
        slideTimer = null;
      }
    };
    const onVis = () => {
      if (document.hidden) stopTimerFunc();
      else startTimerFunc();
    };
    const startTimer = setTimeout(startTimerFunc, 2600);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      clearTimeout(startTimer);
      stopTimerFunc();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [isSliderPaused, isHeroVisible]);

  const nextHeroSlide = () => {
    setSlidesReady(true);
    setHeroSlideIndex((prev) => (prev + 1) % HERO_SLIDER_RECIPES.length);
  };

  const prevHeroSlide = () => {
    setSlidesReady(true);
    setHeroSlideIndex((prev) => (prev - 1 + HERO_SLIDER_RECIPES.length) % HERO_SLIDER_RECIPES.length);
  };

  const handleTouchStart = (e) => setTouchStartX(e.targetTouches[0].clientX);
  const handleTouchMove = (e) => setTouchEndX(e.targetTouches[0].clientX);
  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;
    const distance = touchStartX - touchEndX;
    if (distance > 40) nextHeroSlide();
    else if (distance < -40) prevHeroSlide();
    setTouchStartX(null);
    setTouchEndX(null);
  };

  useEffect(() => {
    const handleFestivalFilter = (e) => {
      const catId = e.detail?.categoryId;
      if (catId) {
        setActiveCategory(catId);
        setFestivalDisplayCount(8);
        setSlidesReady(true);
        if (catId === 'eid') setHeroSlideIndex(2);
        else if (catId === 'all') setHeroSlideIndex(0);
        else setHeroSlideIndex(1);

        setTimeout(() => {
          document.getElementById('festival-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    };
    window.addEventListener('zaayka:filter-festival', handleFestivalFilter);

    try {
      const hash = window.location.hash || '';
      const queryStr = hash.includes('?') ? hash.split('?')[1] : window.location.search.replace(/^\?/, '');
      const params = new URLSearchParams(queryStr);
      const fest = params.get('festival');
      if (fest) {
        setActiveCategory(fest);
        setSlidesReady(true);
        if (fest === 'eid') setHeroSlideIndex(2);
        else setHeroSlideIndex(1);
        setTimeout(() => {
          document.getElementById('festival-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 250);
      }
    } catch (_) {}

    return () => window.removeEventListener('zaayka:filter-festival', handleFestivalFilter);
  }, []);

  const handleHeroSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    const found = recipes.find(
      (r) =>
        r.title.toLowerCase().includes(searchInput.toLowerCase()) ||
        r.cuisine_region?.toLowerCase().includes(searchInput.toLowerCase())
    );
    if (found) onSelectRecipe(found);
    else if (onNavigate) onNavigate('/recipes');
  };

  const resolveLiveRecipe = (card) =>
    (recipes || []).find((r) => r.slug === card.slug) || card;

  const homepageSchemas = useMemo(() => {
    return [
      generateWebSiteJsonLd(currentLang),
      generateOrganizationJsonLd(),
      generateItemListJsonLd(HERO_SLIDER_RECIPES)
    ].filter(Boolean);
  }, [currentLang]);

  return (
    <div className="space-y-8 sm:space-y-12 lg:space-y-16 pb-12 sm:pb-16 font-sans text-[#1F2937] dark:text-neutral-100 selection:bg-[#C2410C] selection:text-white w-full max-w-full overflow-hidden box-border">
      <SEOHead
        title={currentLang === 'hi' ? HOMEPAGE_METADATA.hi.title : HOMEPAGE_METADATA.en.title}
        description={currentLang === 'hi' ? HOMEPAGE_METADATA.hi.description : HOMEPAGE_METADATA.en.description}
        canonical={currentLang === 'hi' ? '/hi' : '/'}
        ogType="website"
        schema={homepageSchemas}
      />

      {/* SECTION 1: GLASSY SPLIT HERO BANNER */}
      <section ref={heroSectionRef} className="relative rounded-2xl sm:rounded-3xl overflow-hidden glass-surface p-4 sm:p-8 lg:p-10 w-full max-w-full box-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">

          {/* Left Column (Static layout to keep above-the-fold CLS at 0) */}
          <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1F2937] dark:text-white leading-tight tracking-tight">
                {t('heroHeadline', 'Indian Recipes & Dishes | Paneer, Biryani, Dal & More | Zaayka')}
              </h1>
              <p
                onClick={() => onSelectRecipe(HERO_SLIDER_RECIPES[heroSlideIndex])}
                className="text-lg sm:text-2xl font-black text-[#C2410C] dark:text-orange-400 tracking-tight inline-block cursor-pointer hover:underline"
              >
                {getCleanRecipeTitle(HERO_SLIDER_RECIPES[heroSlideIndex], currentLang)}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-xl font-normal">
              {currentLang === 'hi'
                ? 'हर चरण में स्टेप टाइमर का पालन करें, और सर्विंग अपने परिवार के अनुसार बदलें।'
                : 'Follow step timers at every stage, and adjust servings for your family.'}
            </p>

            {/* Language Switch */}
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold" aria-label="Language">
              {[{ code: 'EN', path: '/' }, { code: 'हिंदी', path: '/hi' }].map((l) => {
                const active = (currentLang === 'hi' && l.path === '/hi') || (currentLang !== 'hi' && l.path === '/');
                const target = l.path;
                return (
                  <a
                    key={l.path}
                    href={target}
                    onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; e.preventDefault(); onNavigate && onNavigate(target); }}
                    className={`px-3 py-1 rounded-full border transition ${active ? 'bg-gradient-to-r from-[#C2410C] to-[#9A3412] text-white border-orange-300/40 shadow-warm' : 'glass-pill text-neutral-700 dark:text-neutral-200 hover:border-[#C2410C] hover:text-[#C2410C]'}`}
                  >
                    {l.code}
                  </a>
                );
              })}
            </div>

            {/* Category Hubs */}
            <div className="pt-2">
              <p className="text-[11px] sm:text-xs font-bold text-neutral-600 dark:text-neutral-300 mb-2">
                {currentLang === 'hi' ? 'श्रेणी अनुसार देखें:' : 'Browse by category:'}
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { path: '/category/biryani-rice-dishes-recipes', en: 'Biryani & Rice', hi: 'बिरयानी और चावल' },
                  { path: '/category/paneer-recipes', en: 'Paneer Curries', hi: 'पनीर करी' },
                  { path: '/category/dal-sabzi-recipes', en: 'Dal & Sabzi', hi: 'दाल और सब्ज़ी' },
                  { path: '/category/street-food-chaat', en: 'Street Food & Snacks', hi: 'स्ट्रीट फूड और स्नैक्स' },
                  { path: '/category/mithai-sweets-recipes', en: 'Sweets & Desserts', hi: 'मिठाई और डेज़र्ट' },
                ].map((item) => {
                  const target = currentLang === 'hi' ? `/hi${item.path}` : item.path;
                  return (
                    <a
                      key={item.path}
                      href={target}
                      onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; e.preventDefault(); onNavigate && onNavigate(target); }}
                      className="px-3 py-1.5 rounded-full glass-pill text-[11px] font-semibold text-neutral-700 dark:text-neutral-200 hover:border-[#C2410C] hover:text-[#C2410C] transition"
                    >
                      {currentLang === 'hi' ? item.hi : item.en}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Interactive Glass Search Bar */}
            <form onSubmit={handleHeroSearchSubmit} className="pt-1 sm:pt-2 w-full max-w-full">
              <div className="w-full max-w-full flex items-center glass-pill rounded-full p-1 sm:p-1.5 shadow-md overflow-hidden focus-within:ring-2 focus-within:ring-[#C2410C]/60">
                <div className="flex items-center gap-1.5 sm:gap-2 flex-1 min-w-0 pl-2.5 sm:pl-3">
                  <Search className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-600 dark:text-neutral-300 shrink-0" />
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder={t('searchPlaceholder', 'Search recipes, ingredients...')}
                    className="min-w-0 flex-1 px-2 sm:px-3 text-xs sm:text-sm bg-transparent text-[#1F2937] dark:text-neutral-100 placeholder-neutral-600 dark:placeholder-neutral-400 outline-none font-medium"
                  />
                </div>
                <button
                  type="submit"
                  className="group shrink-0 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#C2410C] to-[#9A3412] hover:from-[#9A3412] hover:to-[#7C2D12] text-white text-xs sm:text-sm font-bold shadow-warm flex items-center gap-1 sm:gap-1.5 transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span className="sm:hidden">{t('searchBtn', 'Search')}</span>
                  <span className="hidden sm:inline">{t('searchBtnText', 'Search Recipes')}</span>
                  <ArrowRight className="w-3.5 h-3.5 hidden sm:inline group-hover:translate-x-1.5 transition-transform duration-200" />
                </button>
              </div>
            </form>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-6 pt-2 text-[#1F2937] dark:text-neutral-200">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-pill">
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-amber-500/15 dark:bg-amber-400/15 flex items-center justify-center text-[#9A3412] shrink-0">
                  <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-500 text-amber-500" />
                </div>
                <span className="text-[11px] sm:text-xs font-bold whitespace-nowrap">
                  {currentLang === 'hi' ? `${recipes.length} रेसिपीज़` : `${recipes.length} Recipes`}
                </span>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              {[
                { icon: Timer, path: '/recipes', enT: 'Live Step Timers', hiT: 'लाइव स्टेप टाइमर', enD: 'Step-by-step timers for bhunai and dum, so every stage finishes on time.', hiD: 'भुनाई और दम के लिए चरण-दर-चरण टाइमर, ताकि हर चरण समय पर पूरा हो।', enL: 'Browse recipes', hiL: 'रेसिपीज़ देखें' },
                { icon: IndianRupee, path: '/methodology', enT: '₹ Cost Calculator', hiT: '₹ लागत कैलकुलेटर', enD: 'Estimated ₹ cost per serving that scales with your serving size.', hiD: 'प्रति सर्विंग अनुमानित ₹ लागत, जो आपकी सर्विंग के अनुसार बदलती है।', enL: 'How costs are calculated', hiL: 'लागत की विधि देखें' },
                { icon: Refrigerator, path: '/pantry/recipes-by-ingredients', enT: "What's in My Fridge", hiT: 'मेरे फ्रिज में क्या है', enD: 'Select ingredients you already have and find matching recipes instantly.', hiD: 'घर में मौजूद सामग्री चुनें और तुरंत मिलती-जुलती रेसिपीज़ पाएँ।', enL: 'Find matching recipes', hiL: 'मिलती रेसिपीज़ खोजें' },
              ].map((f) => {
                const target = currentLang === 'hi' ? `/hi${f.path}` : f.path;
                const Icon = f.icon;
                return (
                  <a
                    key={f.path}
                    href={target}
                    onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; e.preventDefault(); onNavigate && onNavigate(target); }}
                    data-reveal="up"
                    className="rounded-2xl glass-card-interactive p-3.5 space-y-1 hover:-translate-y-0.5 block"
                  >
                    <span className="flex items-center gap-1.5 text-[#9A3412] dark:text-orange-300">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="text-xs font-black">{currentLang === 'hi' ? f.hiT : f.enT}</span>
                    </span>
                    <span className="block text-[11px] leading-snug text-neutral-700 dark:text-neutral-300">{currentLang === 'hi' ? f.hiD : f.enD}</span>
                    <span className="block text-[11px] font-bold text-[#9A3412] dark:text-orange-300">{currentLang === 'hi' ? f.hiL : f.enL} →</span>
                  </a>
                );
              })}
            </div>

            {/* Trending Hashtags */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-1 text-xs">
              <span className="text-neutral-700 dark:text-neutral-300 font-bold text-[11px] sm:text-xs flex items-center gap-1">
                <Flame className="w-3 h-3 text-[#C2410C] fill-[#C2410C]" />
                <span>{t('trendingLabel', 'Trending:')}</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {HERO_SLIDER_RECIPES.map((tRec, idx) => (
                  <button
                    key={tRec.id}
                    type="button"
                    onClick={() => { setSlidesReady(true); setHeroSlideIndex(idx); }}
                    className={`px-2.5 sm:px-3 py-1 rounded-full font-bold text-[11px] border transition-colors duration-200 cursor-pointer ${
                      heroSlideIndex === idx
                        ? 'bg-gradient-to-r from-[#C2410C] to-[#9A3412] text-white border-orange-300/40 shadow-warm'
                        : 'glass-pill hover:border-[#C2410C] text-[#9A3412] dark:text-orange-300'
                    }`}
                  >
                    #{idx + 1} {getCleanRecipeTitle(tRec, currentLang)}
                  </button>
                ))}
              </div>
            </div>

            <HeroLiveTicker currentLang={currentLang} />
          </div>

          {/* Right Column: Hero Showcase Carousel */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-2 sm:pt-4 lg:pt-0 w-full">
            <div className="absolute right-0 top-0 bottom-0 w-4/5 sm:w-3/4 bg-gradient-to-br from-[#EA580C]/85 to-[#9A3412]/85 rounded-3xl -rotate-3 transform translate-x-3 translate-y-3 opacity-85 hidden sm:block shadow-warm-lg pointer-events-none" />

            <div
              className="relative z-10 w-full aspect-[4/5] sm:aspect-[4/4.5] lg:aspect-[4/5] max-w-md sm:max-w-lg rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white/85 dark:border-white/15 cursor-pointer group select-none bg-[#1F2937]"
              onMouseEnter={() => setIsSliderPaused(true)}
              onMouseLeave={() => setIsSliderPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="w-full h-full flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${heroSlideIndex * 100}%)` }}
              >
                {HERO_SLIDER_RECIPES.map((recipe, index) => {
                  const liveRecipe = resolveLiveRecipe(recipe);
                  const shouldRenderImg = index === heroSlideIndex || slidesReady;

                  return (
                    <a
                      key={recipe.id}
                      href={currentLang === 'hi' ? `/hi/recipe/${recipe.slug}` : `/recipe/${recipe.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectRecipe(recipe);
                      }}
                      className="w-full h-full shrink-0 relative block"
                    >
                      {shouldRenderImg ? (
                        <RecipeImage
                          src={recipe.image_url}
                          alt={recipe.title}
                          slug={recipe.slug}
                          priority={index === 0}
                          width={400}
                          height={500}
                          className="w-full h-full object-cover"
                          containerClassName="w-full h-full"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#2B1D16]" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/25 pointer-events-none" />

                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none z-20">
                        <span className="inline-flex items-center gap-1.5 text-xs font-black px-3 py-1.5 rounded-full bg-gradient-to-r from-[#B91C1C]/90 via-[#C2410C]/90 to-[#9A3412]/90 backdrop-blur-xs text-white shadow-lg border border-white/25">
                          <Flame className="w-3.5 h-3.5 fill-white text-white" />
                          <span>{currentLang === 'hi' ? `#${index + 1} भारत में ट्रेंडिंग` : recipe.rank}</span>
                        </span>
                        <span className="text-[11px] font-black px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-xs text-amber-200 border border-white/25 shadow-xs">
                          {recipe.rankNumber} / 04
                        </span>
                      </div>

                      <div className="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4 z-20 bg-black/55 backdrop-blur-md border border-white/25 rounded-2xl p-3 sm:p-4 text-white space-y-2 shadow-2xl">
                        {(currentLang === 'hi'
                          ? (index === 0 ? '' : index === 1 ? '🧈 सबसे पसंदीदा वेज ग्रेवी' : index === 2 ? '✨ शाही दावत' : '🍗 सर्वकालिक राष्ट्रीय पसंदीदा')
                          : recipe.trendBadge) && (
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] sm:text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#C2410C]/90 text-white border border-orange-300/40 shadow-xs truncate max-w-[170px] sm:max-w-none">
                              {currentLang === 'hi'
                                ? (index === 1 ? '🧈 सबसे पसंदीदा वेज ग्रेवी' : index === 2 ? '✨ शाही दावत' : '🍗 सर्वकालिक राष्ट्रीय पसंदीदा')
                                : recipe.trendBadge}
                            </span>
                          </div>
                        )}

                        <h2 className="text-base sm:text-lg font-black leading-tight text-white line-clamp-1">
                          {getCleanRecipeTitle(liveRecipe, currentLang)}
                        </h2>

                        <div className="flex items-center justify-between text-[11px] text-neutral-200 pt-0.5">
                          <span className="flex items-center gap-1 font-medium">
                            <Clock className="w-3 h-3 text-amber-300" />
                            <span>{formatTimeDisplay(`${getTotalMins(liveRecipe)} min`, currentLang)}</span>
                          </span>
                          <span className="text-white/80">•</span>
                          <span className="font-semibold text-amber-200">
                            {getRegionBadge(liveRecipe, getCleanRecipeTitle(liveRecipe, currentLang), currentLang)}
                          </span>
                        </div>

                        <span className="w-full py-2 sm:py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#C2410C] to-[#9A3412] border border-orange-300/30 text-white text-xs sm:text-sm font-black shadow-warm flex items-center justify-center gap-1.5">
                          <span>{t('cookTrendingRecipe', 'Cook This Trending Recipe')}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); prevHeroSlide(); }}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/45 backdrop-blur-xs hover:bg-black/75 text-white flex items-center justify-center border border-white/25 shadow-md cursor-pointer transition"
                title="Previous Recipe"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); nextHeroSlide(); }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/45 backdrop-blur-xs hover:bg-black/75 text-white flex items-center justify-center border border-white/25 shadow-md cursor-pointer transition"
                title="Next Recipe"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <div className="absolute top-14 right-3.5 z-20 flex flex-col gap-1.5 pointer-events-none">
                {HERO_SLIDER_RECIPES.map((_, dotIdx) => (
                  <span
                    key={dotIdx}
                    className={`rounded-full transition-all duration-300 ${
                      heroSlideIndex === dotIdx ? 'h-5 w-1.5 bg-[#C2410C]' : 'h-1.5 w-1.5 bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1.2: LIVE 3D KITCHEN (three.js / R3F / postprocessing) */}
      <Suspense fallback={<div className="min-h-[420px] w-full" aria-hidden="true" />}>
        <ThreeDShowcase currentLang={currentLang} />
      </Suspense>

      {/* SECTION 1.5: INTERACTIVE MOOD, SURPRISE ROULETTE & GLASS AURA STUDIO (Modular & Removable) */}
      <div data-reveal="up">
        <GlassyInteractiveStudio
          recipes={recipes}
          currentLang={currentLang}
          onSelectRecipe={onSelectRecipe}
          onNavigate={onNavigate}
          onOpenCookingMode={openCookingMode}
        />
      </div>

      {/* BELOW-THE-FOLD CODE-SPLIT SECTIONS (Fridge Matcher, Festival Menu, Favorites, Discovery, Trust, About) */}
      <Suspense fallback={<div className="min-h-[1200px] w-full" aria-hidden="true" />}>
        <HomeLowerSections
          onSelectRecipe={onSelectRecipe}
          onNavigate={onNavigate}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          festivalDisplayCount={festivalDisplayCount}
          setFestivalDisplayCount={setFestivalDisplayCount}
          resolveLiveRecipe={resolveLiveRecipe}
        />
      </Suspense>
    </div>
  );
}
