import React from 'react';
import SEOHead from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { getCategoryMetadata } from '../utils/seoMetadata';

export default function CategoryDetailPage({ 
  currentRoute, 
  recipes = [], 
  onSelectRecipe, 
  onNavigate 
}) {
  const isHi = currentLang === 'hi';
  const cleanRoute = (currentRoute || '').replace(/^\/hi/, '');
  const catSlug = cleanRoute.replace('/category/', '').replace(/-recipes$/, '');
  const catName = catSlug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const cleanKeyword = catSlug.replace(/-/g, ' ');
  const filtered = recipes.filter(r => 
    (r.category_label && r.category_label.toLowerCase().includes(cleanKeyword)) ||
    (r.cuisine_region && r.cuisine_region.toLowerCase().includes(cleanKeyword)) ||
    (r.title && r.title.toLowerCase().includes(cleanKeyword))
  );
  const displayRecipes = filtered.length > 0 ? filtered : recipes;
  const catMeta = getCategoryMetadata(catSlug, currentLang);
  const canonicalPath = isHi ? `/hi/category/${catSlug}-recipes` : `/category/${catSlug}-recipes`;

  return (
    <div className="space-y-6">
      <SEOHead
        title={catMeta.title}
        description={catMeta.description}
        canonical={canonicalPath}
        ogImage={displayRecipes[0]?.image_url || catMeta.ogImage}
        ogType="website"
        breadcrumbs={[
          { name: isHi ? 'होम' : 'Home', item: isHi ? '/hi' : '/' },
          { name: isHi ? 'रेसिपीज़' : 'Recipes', item: isHi ? '/hi/recipes' : '/recipes' },
          { name: `${catName} ${isHi ? 'रेसिपीज़' : 'Recipes'}`, item: canonicalPath }
        ]}
      />
      <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-[#1F2937] dark:text-white">
            {catName} Recipes
          </h1>
          <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-0.5">
            {displayRecipes.length} Authentic Kitchen-Tested Dishes
          </p>
        </div>
        <button 
          onClick={() => onNavigate && onNavigate('/recipes')} 
          className="text-xs font-bold text-[#C2410C] hover:text-[#9A3412] hover:underline cursor-pointer"
        >
          View All Recipes →
        </button>
      </div>
      <h2 className="sr-only">Category Recipe Catalog</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayRecipes.map(rec => (
          <div
            key={rec.id}
            onClick={() => onSelectRecipe(rec)}
            className="bg-white dark:bg-[#1E1E1E] rounded-2xl overflow-hidden border border-[#F3E5D8] dark:border-[#2E2E2E] p-4 cursor-pointer hover:-translate-y-1 hover:shadow-lg transition space-y-3"
          >
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-orange-50">
              <img src={rec.image_url} alt={rec.title} className="w-full h-full object-cover" loading="lazy" />
            </div>
            <h3 className="font-extrabold text-sm text-[#1F2937] dark:text-white line-clamp-1">{rec.title}</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 line-clamp-2">{rec.description}</p>
            <div className="text-xs font-bold text-[#C2410C] dark:text-orange-400 flex items-center justify-between pt-2 border-t border-neutral-100 dark:border-neutral-800">
              <span>View Recipe →</span>
              <span className="text-neutral-600 dark:text-neutral-400 font-normal">{rec.cook_time_mins || 30} mins</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
