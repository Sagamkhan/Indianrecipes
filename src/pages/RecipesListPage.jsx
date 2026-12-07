import React from 'react';
import { getRegionBadge } from '../utils/recipeLabels';
import SEOHead from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { INITIAL_RECIPES } from '../data/initialRecipes';
import { getCleanRecipeTitle, getCleanRecipeDescription } from '../data/recipeTitlesI18n';
import ListingSeoSection from '../components/ListingSeoSection';
import TrendingDiscoverySection from '../components/TrendingDiscoverySection';
import { RECIPES_HUB_SEO } from '../data/listingSeoContent';
import { generateFaqPageJsonLd, generateCollectionPageJsonLd } from '../utils/schemaGenerator';

const HUB_CATEGORY_LINKS = [
  { slug: 'biryani-rice-dishes-recipes', en: 'Biryani & Rice', hi: 'बिरयानी व पुलाव' },
  { slug: 'paneer-recipes', en: 'Paneer Recipes', hi: 'पनीर रेसिपीज़' },
  { slug: 'dal-sabzi-recipes', en: 'Dal & Sabzi', hi: 'दाल व सब्जी' },
  { slug: 'dal-lentil-recipes', en: 'Dal Tadka & Rajma', hi: 'दाल तड़का व राजमा' },
  { slug: 'street-food-chaat', en: 'Street Food & Chaat', hi: 'स्ट्रीट फूड व चाट' },
  { slug: 'vrat-fasting-recipes', en: 'Vrat & Fasting', hi: 'व्रत व फलाहारी' },
  { slug: 'mithai-sweets-recipes', en: 'Festive Mithai', hi: 'पारंपरिक मिठाइयाँ' }
];

export default function RecipesListPage({ recipes = [], onSelectRecipe, onNavigate }) {
  const { currentLang } = useLanguage();
  const isHi = currentLang === 'hi';
  const safeRecipes = (Array.isArray(recipes) && recipes.length > 0) ? recipes : INITIAL_RECIPES;
  const seoData = isHi ? RECIPES_HUB_SEO.hi : RECIPES_HUB_SEO.en;

  const pageTitle = isHi
    ? 'सभी भारतीय रेसिपीज़ — बिरयानी, पनीर व दाल | Zaayka'
    : 'All Indian Recipes — Biryani, Paneer, Dal & Sabzi | Zaayka';
  const pageDesc = isHi
    ? 'ज़ायका पर बिरयानी, पनीर, दाल तड़का व स्नैक्स की प्रामाणिक रेसिपीज़ लाइव कुकिंग टाइमर और ₹ लागत कैलकुलेटर सहित।'
    : 'Browse 35 Indian recipes—Hyderabadi Dum Biryani, Paneer, Dal Tadka & Chaat—with step timers, ₹ cost, and home-kitchen guidance.';

  const collectionSchema = generateCollectionPageJsonLd({
    title: pageTitle,
    description: pageDesc,
    url: `https://www.zaayka.in${isHi ? '/hi/recipes' : '/recipes'}`,
    recipes: safeRecipes,
    lang: currentLang
  });

  return (
    <div className="space-y-6">
      <SEOHead
        title={pageTitle}
        description={pageDesc}
        canonical={isHi ? '/hi/recipes' : '/recipes'}
        breadcrumbs={[
          { name: isHi ? 'होम' : 'Home', item: isHi ? '/hi' : '/' },
          { name: isHi ? 'रेसिपीज़' : 'Recipes', item: isHi ? '/hi/recipes' : '/recipes' }
        ]}
        schema={[collectionSchema, generateFaqPageJsonLd(seoData.faqs, currentLang)].filter(Boolean)}
      />

      <nav aria-label="Breadcrumbs" className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5 font-medium">
        <a
          href={isHi ? '/hi' : '/'}
          onClick={(e) => {
            if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0 && onNavigate) {
              e.preventDefault();
              onNavigate(isHi ? '/hi' : '/');
            }
          }}
          className="hover:text-[#C2410C] transition"
        >
          {isHi ? 'होम' : 'Home'}
        </a>
        <span>›</span>
        <span className="text-[#C2410C] dark:text-orange-400 font-semibold">{isHi ? 'सभी रेसिपीज़' : 'All Recipes'}</span>
      </nav>

      <div className="flex items-center justify-between border-b border-brand-border dark:border-brand-darkBorder pb-4">
        <div>
          <h1 className="text-2xl font-black text-brand-charcoal dark:text-white">
            {isHi ? 'सभी प्रामाणिक भारतीय रेसिपीज़' : 'All Authentic Indian Recipes'}
          </h1>
          <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-0.5">
            {isHi ? 'पारंपरिक क्षेत्रीय करी, शाही बिरयानी, दाल-सब्जी और मिठाइयाँ।' : 'Explore traditional regional curries, biryanis, dal-sabzi, street snacks, and sweets.'}
          </p>
        </div>
        <span className="text-xs font-bold text-[#9A3412] bg-[#FCEEE3] px-3 py-1 rounded-full shrink-0">
          {isHi ? `${safeRecipes.length} पकवान` : `${safeRecipes.length} Dishes`}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {HUB_CATEGORY_LINKS.map((cat) => {
          const href = isHi ? `/hi/category/${cat.slug}` : `/category/${cat.slug}`;
          return (
            <a
              key={cat.slug}
              href={href}
              onClick={(e) => {
                if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0 && onNavigate) {
                  e.preventDefault();
                  onNavigate(href);
                }
              }}
              className="px-3 py-1 rounded-full text-[11px] font-bold border bg-white dark:bg-[#1E1E1E] text-neutral-700 dark:text-neutral-300 border-[#F3E5D8] dark:border-[#2E2E2E] hover:border-[#C2410C] hover:text-[#C2410C] transition"
            >
              {isHi ? cat.hi : cat.en}
            </a>
          );
        })}
      </div>

      <h2 className="sr-only">{isHi ? 'प्रामाणिक भारतीय व्यंजनों की सूची' : 'Catalog of Authentic Indian Dishes'}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
        {safeRecipes.map((rec) => {
          const title = getCleanRecipeTitle(rec, isHi ? 'hi' : 'en') || rec.title;
          const desc = getCleanRecipeDescription(rec, isHi ? 'hi' : 'en') || rec.description;
          const totalTime = (rec.prep_time_mins || 15) + (rec.cook_time_mins || 30);
          const recSlug = rec.slug || rec.id;
          const recHref = isHi ? `/hi/recipe/${recSlug}` : `/recipe/${recSlug}`;

          return (
            <a
              key={rec.id}
              href={recHref}
              onClick={(e) => {
                if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0 && onSelectRecipe) {
                  e.preventDefault();
                  onSelectRecipe(rec);
                }
              }}
              className="bg-white dark:bg-brand-darkCard rounded-2xl overflow-hidden border border-brand-border dark:border-brand-darkBorder shadow-warm hover:shadow-warm-hover cursor-pointer transition p-4 flex flex-col justify-between group"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl mb-3 bg-[#FCEEE3] dark:bg-neutral-800">
                <img 
                  src={rec.image_url?.includes('images.unsplash.com') ? `${rec.image_url.split('?')[0]}?w=400&h=250&auto=format&fit=crop&q=70` : rec.image_url} 
                  srcSet={rec.image_url?.includes('images.unsplash.com') ? `${rec.image_url.split('?')[0]}?w=400&h=250&auto=format&fit=crop&q=70 400w, ${rec.image_url.split('?')[0]}?w=600&h=375&auto=format&fit=crop&q=72 600w` : undefined}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 380px"
                  alt={`${title} — ${getRegionBadge(rec)}`}
                  width="400"
                  height="250"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C2410C] dark:text-orange-400">{getRegionBadge(rec)}</span>
                <h3 className="text-sm font-bold text-brand-charcoal dark:text-white line-clamp-1 mt-0.5 group-hover:text-[#C2410C] transition">{title}</h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-300 line-clamp-2 mt-1">{desc}</p>
              </div>
              <div className="flex items-center justify-between pt-3 mt-3 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-400">
                <span>⏱️ {totalTime} {isHi ? 'मिनट' : 'mins'}</span>
                <span className="font-bold text-[#C2410C] dark:text-orange-400">View Step-by-Step Recipe →</span>
              </div>
            </a>
          );
        })}
      </div>

      {/* Popular & Trending Recipe Discovery */}
      <TrendingDiscoverySection onNavigate={onNavigate} />

      {/* Deep Culinary Overview & Visible FAQs (350+ words, <20% overlap) */}
      <ListingSeoSection seoData={seoData} isHi={isHi} />
    </div>
  );
}

