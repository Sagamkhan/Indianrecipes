import React from 'react';
import SEOHead from '../components/SEOHead';
import { INITIAL_RECIPES } from '../data/initialRecipes';

export default function RecipesListPage({ recipes = [], onSelectRecipe }) {
  const safeRecipes = (Array.isArray(recipes) && recipes.length > 0) ? recipes : INITIAL_RECIPES;
  return (
    <div className="space-y-6">
      <SEOHead
        title="All Authentic Indian Recipes — Traditional Curries, Biryani & Sweets"
        description="Browse 100+ authentic Indian recipes step by step. Complete measurements, cooking timers, ingredient cost calculators, and traditional regional cooking techniques."
        canonical="/recipes"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Recipes', item: '/recipes' }
        ]}
      />
      <div className="flex items-center justify-between border-b border-brand-border dark:border-brand-darkBorder pb-4">
        <div>
          <h1 className="text-2xl font-black text-brand-charcoal dark:text-white">
            All Authentic Indian Recipes
          </h1>
          <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-0.5">
            Explore traditional regional curries, biryanis, sweets, and breads.
          </p>
        </div>
        <span className="text-xs font-bold text-[#9A3412] bg-[#FCEEE3] px-3 py-1 rounded-full">
          {safeRecipes.length} Dishes
        </span>
      </div>
      <h2 className="sr-only">Catalog of Authentic Indian Dishes</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
        {safeRecipes.map((rec) => (
          <div 
            key={rec.id}
            onClick={() => onSelectRecipe(rec)}
            className="bg-white dark:bg-brand-darkCard rounded-2xl overflow-hidden border border-brand-border dark:border-brand-darkBorder shadow-warm hover:shadow-warm-hover cursor-pointer transition p-4 flex flex-col justify-between group"
          >
            <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl mb-3 bg-[#FCEEE3] dark:bg-neutral-800">
              <img 
                src={rec.image_url} 
                alt={`${rec.title} — Authentic ${rec.cuisine_region} Recipe`}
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
              <h3 className="text-sm font-bold text-brand-charcoal dark:text-white line-clamp-1 mt-0.5 group-hover:text-[#C2410C] transition">{rec.title}</h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 line-clamp-2 mt-1">{rec.description}</p>
            </div>
            <div className="flex items-center justify-between pt-3 mt-3 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-400">
              <span>⏱️ {(rec.prep_time_mins || 15) + (rec.cook_time_mins || 30)} mins</span>
              <span className="font-bold text-[#C2410C] dark:text-orange-400">View Recipe →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
