import React, { useMemo } from 'react';
import { Sparkles, Calendar, Clock, Heart, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { useRecipes } from '../context/RecipeContext';
import { findFestivalBySlug, getFestivalFilteredRecipes } from '../data/festivals';
import { getFestivalMetadata } from '../utils/seoMetadata';
import ListingSeoSection from '../components/ListingSeoSection';
import { FESTIVAL_DETAIL_SEO } from '../data/listingSeoContent';
import { generateFaqPageJsonLd } from '../utils/schemaGenerator';
import { getCookMins } from '../utils/recipeTime.js';

export default function FestivalDetailPage({
  currentRoute,
  recipes = [],
  onSelectRecipe,
  onNavigate
}) {
  const { currentLang } = useLanguage();
  const { isRecipeSaved, toggleSaveRecipe } = useRecipes();
  const isHi = currentLang === 'hi';

  // 1. Resolve raw slug from currentRoute (e.g. /festival/navratri-durga-puja-special-recipes)
  const cleanRoute = (currentRoute || '')
    .replace(/^#\/?/, '/')
    .split('?')[0]
    .split('#')[0]
    .trim();

  const rawSlug = cleanRoute
    .replace(/^\/hi/, '')
    .replace('/festival/', '')
    .replace(/\/+$/, '');

  // 2. Lookup festival definition or create dynamic fallback
  const festival = useMemo(() => {
    return findFestivalBySlug(rawSlug);
  }, [rawSlug]);

  // 3. Strictly filter recipes belonging to this specific festival
  const displayRecipes = useMemo(() => {
    return getFestivalFilteredRecipes(festival, recipes);
  }, [festival, recipes]);

  // 4. Unique dynamic metadata & self-referencing canonical
  const meta = useMemo(() => {
    return getFestivalMetadata(festival, isHi ? 'hi' : 'en');
  }, [festival, isHi]);

  const cleanFestName = (isHi && festival.name_hi ? festival.name_hi : festival.name).split('(')[0].trim();
  const desc = isHi && festival.description_hi ? festival.description_hi : festival.description;
  const significance = isHi && festival.significance_hi ? festival.significance_hi : festival.significance;
  const dishes = festival.traditional_dishes || [];

  // Match exact URL permalink for self-referencing canonical
  const canonicalPath = isHi
    ? `/hi/festival/${festival.slug}-special-recipes`
    : `/festival/${festival.slug}-special-recipes`;

  const h1 = isHi
    ? `${cleanFestName} स्पेशल रेसिपीज़ 2026 — पारंपरिक पकवान एवं मिठाइयाँ`
    : `${cleanFestName} Special Recipes 2026 — Traditional Festive Feasts & Sweets`;

  const festKey = festival.slug || festival.id || rawSlug;
  const rawSeo = FESTIVAL_DETAIL_SEO[festKey] || FESTIVAL_DETAIL_SEO[rawSlug.replace(/-special-recipes$/, '')];
  const seoData = rawSeo ? (isHi ? rawSeo.hi : rawSeo.en) : null;

  const handleBackToFestivals = () => {
    if (onNavigate) {
      onNavigate(isHi ? '/hi/festivals' : '/festivals');
    }
  };

  return (
    <div className="space-y-8 pb-16 max-w-7xl mx-auto px-4 sm:px-6">
      {/* 100% Unique Dynamic SEO Head Manager */}
      <SEOHead
        title={meta.title}
        description={meta.description}
        canonical={canonicalPath}
        ogImage={displayRecipes[0]?.image_url || meta.ogImage}
        ogType="website"
        breadcrumbs={[
          { name: isHi ? 'होम' : 'Home', item: isHi ? '/hi' : '/' },
          { name: isHi ? 'त्योहार' : 'Festivals', item: isHi ? '/hi/festivals' : '/festivals' },
          { name: cleanFestName, item: canonicalPath }
        ]}
        schema={seoData?.faqs ? generateFaqPageJsonLd(seoData.faqs, isHi ? 'hi' : 'en') : null}
      />

      {/* Navigation & Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-b border-[#F3E5D8] dark:border-[#2E2219] pb-4">
        <nav aria-label="Breadcrumb" className="text-xs text-neutral-600 dark:text-neutral-400 flex items-center gap-1.5 font-medium">
          <button onClick={() => onNavigate && onNavigate(isHi ? '/hi' : '/')} className="hover:underline hover:text-[#C2410C]">
            {isHi ? 'होम' : 'Home'}
          </button>
          <span>›</span>
          <button onClick={handleBackToFestivals} className="hover:underline hover:text-[#C2410C]">
            {isHi ? 'त्योहार' : 'Festivals'}
          </button>
          <span>›</span>
          <span className="text-[#C2410C] dark:text-orange-400 font-bold">{cleanFestName}</span>
        </nav>

        <button
          onClick={handleBackToFestivals}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C] dark:text-orange-400 hover:text-[#9A3412] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isHi ? 'सभी त्योहार एवं कैलेंडर देखें' : 'View Festival Calendar 2026'}</span>
        </button>
      </div>

      {/* Festival Hero Banner (NO generic calendar widget) */}
      <section className="bg-white dark:bg-[#1C1510] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2219] p-6 sm:p-8 space-y-4 shadow-warm">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-block px-3 py-1 rounded-full bg-[#FCEEE3] text-[#9A3412] text-xs font-bold tracking-wide">
            🎉 {festival.date_display || (isHi ? 'पारंपरिक पावन उत्सव' : 'Auspicious Festive Day')}
          </span>
          <span className="text-xs font-medium text-neutral-500">
            {festival.month_name}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-[#1F2937] dark:text-white tracking-tight leading-tight">
          {h1}
        </h1>

        <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl">
          {desc}
        </p>

        {significance && (
          <div className="bg-[#FFFDF9] dark:bg-[#251D17] border border-[#F3E5D8] dark:border-amber-900/30 rounded-xl p-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <strong className="text-[#C2410C] dark:text-orange-400">
              {isHi ? 'त्योहार का महत्व एवं परंपरा: ' : 'Cultural Significance & Culinary Traditions: '}
            </strong>
            {significance}
          </div>
        )}

        {dishes.length > 0 && (
          <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-neutral-800 dark:text-neutral-200">
              {isHi ? 'पारंपरिक पकवान:' : 'Signature Festive Dishes:'}
            </span>
            {dishes.map((dish, i) => (
              <span
                key={i}
                className="bg-[#FCEEE3] text-[#9A3412] px-2.5 py-1 rounded-full text-[11px] font-bold"
              >
                {dish}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Strictly Filtered Recipe Catalog Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#F3E5D8] dark:border-[#2E2219] pb-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white">
              {isHi
                ? `${cleanFestName} के लिए खास प्रामाणिक व्यंजन`
                : `Featured Authentic ${cleanFestName} Recipes`}
            </h2>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5">
              {displayRecipes.length} {isHi ? 'रसोई में परखे गए प्रामाणिक पकवान' : 'Kitchen-Tested Authentic Festive Dishes'}
            </p>
          </div>

          <button
            onClick={() => onNavigate && onNavigate(isHi ? '/hi/recipes' : '/recipes')}
            className="text-xs font-bold text-[#C2410C] hover:text-[#9A3412] hover:underline cursor-pointer"
          >
            {isHi ? 'सभी 26+ रेसिपीज़ देखें →' : 'View All 26+ Recipes →'}
          </button>
        </div>

        {displayRecipes.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-[#1C1510] rounded-2xl border border-[#F3E5D8] p-6 space-y-3">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {isHi ? 'इस त्योहार के लिए रेसिपी जल्द जोड़ी जा रही हैं।' : 'Recipes for this festival are being prepared by our kitchen team.'}
            </p>
            <button
              onClick={handleBackToFestivals}
              className="px-4 py-2 rounded-xl bg-[#C2410C] text-white text-xs font-bold hover:bg-[#9A3412] transition"
            >
              {isHi ? 'त्योहार कैलेंडर पर वापस जाएं' : 'Return to Festival Calendar'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayRecipes.map(recipe => {
              const isSaved = isRecipeSaved(recipe.id);
              const recipeTitle = isHi && recipe.title_hi ? recipe.title_hi : recipe.title;
              return (
                <article
                  key={recipe.id}
                  onClick={() => onSelectRecipe && onSelectRecipe(recipe)}
                  className="bg-white dark:bg-[#1E1E1E] rounded-2xl overflow-hidden border border-[#F3E5D8] dark:border-[#2E2219] p-4 cursor-pointer hover:-translate-y-1 hover:shadow-lg transition flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-orange-50">
                      <img
                        src={recipe.image_url?.includes('images.unsplash.com') ? `${recipe.image_url.split('?')[0]}?w=400&h=250&auto=format&fit=crop&q=70` : recipe.image_url}
                        srcSet={recipe.image_url?.includes('images.unsplash.com') ? `${recipe.image_url.split('?')[0]}?w=400&h=250&auto=format&fit=crop&q=70 400w, ${recipe.image_url.split('?')[0]}?w=600&h=375&auto=format&fit=crop&q=72 600w` : undefined}
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 380px"
                        alt={recipeTitle}
                        width="400"
                        height="250"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        decoding="async"
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSaveRecipe(recipe.id);
                        }}
                        className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 dark:bg-neutral-900/90 backdrop-blur-xs flex items-center justify-center shadow-md text-rose-500 hover:scale-110 active:scale-90 transition cursor-pointer"
                        title={isSaved ? 'Remove from favorites' : 'Save to favorites'}
                        aria-label={isSaved ? 'Remove from favorites' : 'Save to favorites'}
                      >
                        <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : 'text-neutral-600'}`} />
                      </button>
                    </div>

                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-semibold bg-[#FCEEE3] text-[#9A3412] mb-1.5">
                        {recipe.cuisine_region || (isHi ? 'भारतीय पारंपरिक' : 'Indian Festive')}
                      </span>
                      <h3 className="font-extrabold text-sm text-[#1F2937] dark:text-white line-clamp-1 group-hover:text-[#C2410C] transition">
                        {recipeTitle}
                      </h3>
                      <p className="text-xs text-neutral-600 dark:text-neutral-300 line-clamp-2 mt-1 leading-relaxed">
                        {recipe.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs font-bold text-[#C2410C] dark:text-orange-400">
                    <span className="group-hover:underline">
                      {isHi ? 'रेसिपी देखें →' : 'View Recipe →'}
                    </span>
                    <span className="text-neutral-500 dark:text-neutral-400 font-normal text-[11px]">
                      ⏱️ {getCookMins(recipe)} {isHi ? 'मिनट' : 'mins'}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Bespoke Festival Culinary Overview & Visible FAQs (350+ words, <20% overlap) */}
      {seoData && <ListingSeoSection seoData={seoData} isHi={isHi} />}
    </div>
  );
}

