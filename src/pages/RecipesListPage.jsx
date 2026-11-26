import React from 'react';
import SEOHead from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { INITIAL_RECIPES } from '../data/initialRecipes';
import { getCleanRecipeTitle, getCleanRecipeDescription } from '../data/recipeI18n';
import ListingSeoSection from '../components/ListingSeoSection';
import { RECIPES_HUB_SEO } from '../data/listingSeoContent';
import { generateFaqPageJsonLd } from '../utils/schemaGenerator';

export default function RecipesListPage({ recipes = [], onSelectRecipe }) {
  const { currentLang } = useLanguage();
  const isHi = currentLang === 'hi';
  const safeRecipes = (Array.isArray(recipes) && recipes.length > 0) ? recipes : INITIAL_RECIPES;
  const seoData = isHi ? RECIPES_HUB_SEO.hi : RECIPES_HUB_SEO.en;

  return (
    <div className="space-y-6">
      <SEOHead
        title={isHi ? "सभी भारतीय रेसिपीज़ — ज़ायका प्रामाणिक कुकिंग" : "All Authentic Indian Recipes — Traditional Curries, Biryani & Sweets"}
        description={isHi ? "ज़ायका की 100+ प्रामाणिक भारतीय रेसिपीज़ की सूची लाइव कुकिंग टाइमर और सटीक सामग्री माप के साथ।" : "Browse 100+ authentic Indian recipes step by step. Complete measurements, cooking timers, ingredient cost calculators, and traditional regional cooking techniques."}
        canonical={isHi ? "/hi/recipes" : "/recipes"}
        breadcrumbs={[
          { name: isHi ? 'होम' : 'Home', item: isHi ? '/hi' : '/' },
          { name: isHi ? 'रेसिपीज़' : 'Recipes', item: isHi ? '/hi/recipes' : '/recipes' }
        ]}
        schema={generateFaqPageJsonLd(seoData.faqs)}
      />
      <div className="flex items-center justify-between border-b border-brand-border dark:border-brand-darkBorder pb-4">
        <div>
          <h1 className="text-2xl font-black text-brand-charcoal dark:text-white">
            {isHi ? "सभी प्रामाणिक भारतीय रेसिपीज़" : "All Authentic Indian Recipes"}
          </h1>
          <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-0.5">
            {isHi ? "पारंपरिक क्षेत्रीय करी, शाही बिरयानी, मिठाइयाँ और रोटियों की सरल व सटीक विधि।" : "Explore traditional regional curries, biryanis, sweets, and breads."}
          </p>
        </div>
        <span className="text-xs font-bold text-[#9A3412] bg-[#FCEEE3] px-3 py-1 rounded-full">
          {isHi ? `${safeRecipes.length} पकवान` : `${safeRecipes.length} Dishes`}
        </span>
      </div>
      <h2 className="sr-only">{isHi ? "प्रामाणिक भारतीय व्यंजनों की सूची" : "Catalog of Authentic Indian Dishes"}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
        {safeRecipes.map((rec) => {
          const title = getCleanRecipeTitle(rec, isHi ? 'hi' : 'en') || rec.title;
          const desc = getCleanRecipeDescription(rec, isHi ? 'hi' : 'en') || rec.description;
          const totalTime = (rec.prep_time_mins || 15) + (rec.cook_time_mins || 30);

          return (
            <div 
              key={rec.id}
              onClick={() => onSelectRecipe(rec)}
              className="bg-white dark:bg-brand-darkCard rounded-2xl overflow-hidden border border-brand-border dark:border-brand-darkBorder shadow-warm hover:shadow-warm-hover cursor-pointer transition p-4 flex flex-col justify-between group"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl mb-3 bg-[#FCEEE3] dark:bg-neutral-800">
                <img 
                  src={rec.image_url} 
                  alt={`${title} — ${rec.cuisine_region || 'Indian'}`}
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
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C2410C] dark:text-orange-400">{rec.cuisine_region}</span>
                <h3 className="text-sm font-bold text-brand-charcoal dark:text-white line-clamp-1 mt-0.5 group-hover:text-[#C2410C] transition">{title}</h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-300 line-clamp-2 mt-1">{desc}</p>
              </div>
              <div className="flex items-center justify-between pt-3 mt-3 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-400">
                <span>⏱️ {totalTime} {isHi ? 'मिनट' : 'mins'}</span>
                <span className="font-bold text-[#C2410C] dark:text-orange-400">{isHi ? 'विधि देखें →' : 'View Recipe →'}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Deep Culinary Overview & Visible FAQs (350+ words, <20% overlap) */}
      <ListingSeoSection seoData={seoData} isHi={isHi} />
    </div>
  );
}

