import React, { useMemo, useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Shuffle,
  Clock,
  ArrowRight,
  ChefHat,
  Palette,
  Flame,
  Zap,
  Crown,
  Utensils,
  Leaf,
} from 'lucide-react';
import RecipeImage from './RecipeImage';
import { getCleanRecipeTitle } from '../data/recipeTitlesI18n';
import { getTotalMins } from '../utils/recipeTime.js';
import { getRegionBadge } from '../utils/recipeLabels';
import { formatTimeDisplay } from '../utils/localizationFormatters';
import { prefetchRouteForPath } from '../utils/prefetchRoutes';
import {
  GLASS_AURA_LIST,
  applyGlassAura,
  loadGlassAura,
} from '../utils/glassThemeAura';

const MOODS = [
  {
    id: 'quick',
    icon: Zap,
    emoji: '⚡',
    en: 'Quick (≤25m)',
    hi: 'झटपट (25 मिनट के अंदर)',
    taglineEn: 'Fast home recipes when you want hot food fast',
    taglineHi: 'कम समय में तैयार होने वाले स्वादिष्ट घरेलू व्यंजन',
    match: (r) => getTotalMins(r) > 0 && getTotalMins(r) <= 28,
  },
  {
    id: 'royal',
    icon: Crown,
    emoji: '👑',
    en: 'Shahi & Royal',
    hi: 'शाही दावत',
    taglineEn: 'Weekend feasts, dum biryanis & rich restaurant gravies',
    taglineHi: 'वीकेंड दावत, दम बिरयानी और रिच शाही ग्रेवी',
    match: (r) => /biryani|butter|shahi|mutton|korma|rogan|malai/i.test(`${r.slug} ${r.title}`),
  },
  {
    id: 'street',
    icon: Flame,
    emoji: '🌶️',
    en: 'Street & Snacks',
    hi: 'चाट और स्नैक्स',
    taglineEn: 'Crispy chaat, samosas, poha & evening chai favorites',
    taglineHi: 'चटपटी चाट, समोसा, पोहा और शाम की चाय के स्नैक्स',
    match: (r) => /chaat|samosa|tikki|poha|pakora|cheela|pulao|vada|dosa|bhalla|pav/i.test(`${r.slug} ${r.title}`),
  },
  {
    id: 'comfort',
    icon: Utensils,
    emoji: '🍲',
    en: 'Ghar Ka Khana',
    hi: 'घर का खाना',
    taglineEn: 'Everyday dal, rajma, aloo-gobhi & soul-warming bowls',
    taglineHi: 'रोज़ाना की दाल, राजमा-चावल और घर की सब्ज़ी',
    match: (r) => /dal|rajma|chawal|khichdi|aloo|sabzi|paneer|chole/i.test(`${r.slug} ${r.title}`),
  },
  {
    id: 'mithai',
    icon: Sparkles,
    emoji: '🪔',
    en: 'Mithai & Sweet',
    hi: 'मिठाई और मीठा',
    taglineEn: 'Festive sweets, barfi, kheer & halwa made pure at home',
    taglineHi: 'त्योहारों की शुद्ध बर्फी, खीर, लड्डू और हलवा',
    match: (r) => /barfi|ladoo|gulab|kheer|halwa|modak|phirni|rasmalai|gujiya|khurma|thandai|feni/i.test(`${r.slug} ${r.title}`),
  },
  {
    id: 'healthy',
    icon: Leaf,
    emoji: '🥗',
    en: 'Light & Easy',
    hi: 'हल्का व सरल',
    taglineEn: 'Simple veg meals with balanced spices & easy prep',
    taglineHi: 'हल्के मसालों वाली आसान और संतुलित वेज रेसिपीज़',
    match: (r) => (r.dietary_type === 'veg' || r.dietary_type === 'vegan') && r.difficulty === 'Easy',
  },
];

export default function GlassyInteractiveStudio({
  recipes = [],
  currentLang = 'en',
  onSelectRecipe,
  onNavigate,
  onOpenCookingMode,
}) {
  const isHi = currentLang === 'hi';
  const [activeMoodId, setActiveMoodId] = useState('royal');
  const [activeAuraId, setActiveAuraId] = useState(() => loadGlassAura());
  const [surpriseDish, setSurpriseDish] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const spinTimerRef = useRef(null);

  useEffect(() => {
    applyGlassAura(activeAuraId);
  }, [activeAuraId]);

  useEffect(() => {
    return () => {
      if (spinTimerRef.current) clearInterval(spinTimerRef.current);
    };
  }, []);

  const activeMood = useMemo(
    () => MOODS.find((m) => m.id === activeMoodId) || MOODS[0],
    [activeMoodId]
  );

  const curatedDishes = useMemo(() => {
    if (!Array.isArray(recipes) || recipes.length === 0) return [];
    const matched = recipes.filter(activeMood.match);
    const pool = matched.length >= 4 ? matched : [...matched, ...recipes];
    const unique = [];
    const seen = new Set();
    for (const r of pool) {
      const key = r.slug || r.id;
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(r);
      }
      if (unique.length >= 4) break;
    }
    return unique;
  }, [recipes, activeMood]);

  const handleSurpriseSpin = () => {
    if (!recipes || recipes.length === 0 || isSpinning) return;
    setIsSpinning(true);
    let ticks = 0;
    const maxTicks = 6;

    if (spinTimerRef.current) clearInterval(spinTimerRef.current);
    spinTimerRef.current = setInterval(() => {
      ticks += 1;
      const pick = recipes[Math.floor(Math.random() * recipes.length)];
      setSurpriseDish(pick);
      if (ticks >= maxTicks) {
        clearInterval(spinTimerRef.current);
        spinTimerRef.current = null;
        setIsSpinning(false);
      }
    }, 65);
  };

  const handleAuraSelect = (auraId) => {
    const applied = applyGlassAura(auraId);
    setActiveAuraId(applied);
  };

  if (!recipes || recipes.length === 0) return null;

  return (
    <section
      aria-label={isHi ? 'आज क्या बनाएं इंटरैक्टिव स्टूडियो' : 'Interactive Craving & Mood Glass Studio'}
      className="glass-surface rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 space-y-5 w-full max-w-full box-border relative overflow-hidden"
    >
      {/* Top Studio Header + Surprise Roulette + Glass Aura Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-orange-200/45 dark:border-white/10 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-pill text-[#9A3412] dark:text-orange-300 text-[11px] font-black tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-[#C2410C] dark:text-orange-400" />
            <span>{isHi ? 'ज़ायका क्रविंग स्टूडियो' : 'Zaayka Craving Studio'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white tracking-tight">
            {isHi ? 'आज खाने में क्या बनाने का मन है?' : 'What Are You Craving Right Now?'}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
            {isHi ? activeMood.taglineHi : activeMood.taglineEn}
          </p>
        </div>

        {/* Right Controls: Glass Aura Glow Switcher + Surprise Me Roulette Button */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* 4-Swatch Live Glass Aura Pill */}
          <div
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full glass-pill"
            aria-label={isHi ? 'ग्लास रंग थीम बदलें' : 'Switch Glass Glow Aura'}
          >
            <Palette className="w-3.5 h-3.5 text-[#C2410C] dark:text-orange-300 ml-0.5 mr-0.5 shrink-0" />
            {GLASS_AURA_LIST.map((aura) => {
              const selected = activeAuraId === aura.id;
              return (
                <button
                  key={aura.id}
                  type="button"
                  onClick={() => handleAuraSelect(aura.id)}
                  title={isHi ? aura.labelHi : aura.labelEn}
                  aria-label={isHi ? aura.labelHi : aura.labelEn}
                  aria-pressed={selected}
                  style={{ backgroundColor: aura.swatch }}
                  className={`no-touch-enforce w-5 h-5 sm:w-6 sm:h-6 rounded-full transition-transform cursor-pointer border-2 ${
                    selected
                      ? 'scale-115 border-white dark:border-neutral-900 ring-2 ring-[#C2410C] dark:ring-orange-400'
                      : 'border-white/70 dark:border-white/20 opacity-80 hover:opacity-100 hover:scale-105'
                  }`}
                />
              );
            })}
          </div>

          {/* Interactive Surprise Me Button */}
          <button
            type="button"
            onClick={handleSurpriseSpin}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-[#C2410C] to-[#EA580C] hover:from-[#9A3412] hover:to-[#C2410C] text-white text-xs sm:text-sm font-black shadow-warm flex items-center gap-2 transition-transform duration-150 active:scale-95 cursor-pointer hover-shine-sweep"
          >
            <Shuffle className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
            <span>{isHi ? 'किस्मत से डिश चुनें ✨' : 'Surprise Me ✨'}</span>
          </button>
        </div>
      </div>

      {/* Surprise Pick Frosted Spotlight Banner (Appears smoothly on Roulette Tap) */}
      {surpriseDish && (
        <div className="rounded-2xl glass-card-interactive p-3.5 sm:p-4 border-orange-300/70 dark:border-orange-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-up">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-16 h-12 sm:w-20 sm:h-14 rounded-xl overflow-hidden shrink-0 border border-white/60 dark:border-white/15 bg-[#FCEEE3]">
              <RecipeImage
                src={surpriseDish.image_url}
                slug={surpriseDish.slug}
                alt={getCleanRecipeTitle(surpriseDish, currentLang)}
                width={120}
                height={90}
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
            </div>
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-[#C2410C] dark:text-orange-300">
                <Sparkles className="w-3 h-3" />
                {isSpinning
                  ? (isHi ? 'चुन रहे हैं...' : 'Spinning Kitchen...')
                  : (isHi ? 'आज की सरप्राइज़ डिश' : "Chef's Surprise Pick")}
              </span>
              <h3 className="text-sm sm:text-base font-black text-[#1F2937] dark:text-white truncate">
                {getCleanRecipeTitle(surpriseDish, currentLang)}
              </h3>
              <p className="text-[11px] text-neutral-600 dark:text-neutral-300">
                {getRegionBadge(surpriseDish, getCleanRecipeTitle(surpriseDish, currentLang), currentLang)} • {formatTimeDisplay(`${getTotalMins(surpriseDish)} min`, currentLang)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenCookingMode && (
              <button
                type="button"
                onClick={() => onOpenCookingMode(surpriseDish)}
                className="px-3.5 py-2 rounded-xl glass-pill text-xs font-bold text-[#9A3412] dark:text-orange-300 hover:border-[#C2410C] flex items-center gap-1.5 cursor-pointer"
              >
                <ChefHat className="w-3.5 h-3.5" />
                <span>{isHi ? 'कुक मोड' : 'Cook Mode'}</span>
              </button>
            )}
            <a
              href={isHi ? `/hi/recipe/${surpriseDish.slug}` : `/recipe/${surpriseDish.slug}`}
              onClick={(e) => {
                if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0 && onSelectRecipe) {
                  e.preventDefault();
                  onSelectRecipe(surpriseDish);
                }
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C2410C] to-[#9A3412] text-white text-xs font-black shadow-warm flex items-center gap-1.5"
            >
              <span>{isHi ? 'रेसिपी खोलें' : 'Cook Now'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      {/* 6 Tactile Frosted Mood Chips */}
      <div
        role="tablist"
        aria-label={isHi ? 'स्वाद और मूड श्रेणियां' : 'Cooking mood categories'}
        className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1"
      >
        {MOODS.map((mood) => {
          const isActive = activeMoodId === mood.id;
          return (
            <button
              key={mood.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveMoodId(mood.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-[#C2410C] to-[#9A3412] text-white shadow-warm border border-orange-300/40 scale-[1.02]'
                  : 'glass-pill text-neutral-800 dark:text-neutral-200 hover:border-[#C2410C]/60 hover:text-[#9A3412] dark:hover:text-orange-300'
              }`}
            >
              <span>{mood.emoji}</span>
              <span>{isHi ? mood.hi : mood.en}</span>
            </button>
          );
        })}
      </div>

      {/* 4 Curated Glass Recipe Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {curatedDishes.map((rec) => {
          const recSlug = rec.slug || rec.id;
          const recHref = isHi ? `/hi/recipe/${recSlug}` : `/recipe/${recSlug}`;
          const recTitle = getCleanRecipeTitle(rec, currentLang);
          const totalMins = getTotalMins(rec);

          return (
            <a
              key={recSlug}
              href={recHref}
              onMouseEnter={() => prefetchRouteForPath(recHref)}
              onTouchStart={() => prefetchRouteForPath(recHref)}
              onClick={(e) => {
                if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0 && onSelectRecipe) {
                  e.preventDefault();
                  onSelectRecipe(rec);
                }
              }}
              className="group glass-card-interactive rounded-2xl overflow-hidden hover:-translate-y-1 flex flex-col justify-between cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#FCEEE3] dark:bg-neutral-800">
                <RecipeImage
                  src={rec.image_url}
                  slug={rec.slug}
                  alt={recTitle}
                  width={360}
                  height={225}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  containerClassName="w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/50 backdrop-blur-xs border border-white/20 text-[10px] font-bold text-white">
                  {getRegionBadge(rec, recTitle, currentLang)}
                </span>
                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-xs border border-white/20 text-[10px] font-bold text-amber-200 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatTimeDisplay(`${totalMins} min`, currentLang)}
                </span>
              </div>

              <div className="p-3.5 space-y-2">
                <h3 className="text-sm font-extrabold text-[#1F2937] dark:text-white line-clamp-1 group-hover:text-[#C2410C] dark:group-hover:text-orange-400 transition-colors">
                  {recTitle}
                </h3>
                <div className="flex items-center justify-between text-[11px] font-bold text-[#C2410C] dark:text-orange-400 pt-1 border-t border-orange-200/40 dark:border-white/10">
                  <span>{isHi ? 'स्टेप-बाय-स्टेप देखें' : 'Open Recipe'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </a>
          );
        })}
      </div>

      {/* Bottom Quick-Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
        <span className="text-neutral-600 dark:text-neutral-300 font-medium">
          {isHi
            ? `${recipes.length} प्रामाणिक रेसिपीज़ • लाइव टाइमर और ₹ लागत सहित`
            : `${recipes.length} authentic recipes • Live timers & ₹ cost guide`}
        </span>
        <div className="flex items-center gap-2">
          <a
            href={isHi ? '/hi/recipes' : '/recipes'}
            onClick={(e) => {
              if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0 && onNavigate) {
                e.preventDefault();
                onNavigate(isHi ? '/hi/recipes' : '/recipes');
              }
            }}
            className="px-3.5 py-1.5 rounded-full glass-pill font-bold text-[#9A3412] dark:text-orange-300 hover:border-[#C2410C] transition"
          >
            {isHi ? 'सभी रेसिपीज़ देखें →' : 'Browse All Recipes →'}
          </a>
        </div>
      </div>
    </section>
  );
}
