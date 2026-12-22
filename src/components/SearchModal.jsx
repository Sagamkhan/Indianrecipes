import React, { useState, useEffect } from 'react';
import { Search, X, Flame, Clock, ArrowRight } from 'lucide-react';
import { useRecipes } from '../context/RecipeContext';
import { recordSearch } from '../utils/analyticsTracker';
import { getTotalMins } from '../utils/recipeTime.js';
import { getRegionBadge } from '../utils/recipeLabels';
import { ZaaykaEmblem } from './ZaaykaLogo';

export default function SearchModal({ isOpen, onClose, onSelectRecipe }) {
  const { recipes, ensureRecipes } = useRecipes();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => { if (isOpen) ensureRecipes?.(); }, [isOpen, ensureRecipes]);

  if (!isOpen) return null;

  const results = searchTerm.trim()
    ? recipes.filter(r => 
        r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.cuisine_region.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (r.ingredients || []).some(ing => (ing.name || ing.name_en || "").toLowerCase().includes(searchTerm.toLowerCase()))
      )
    : recipes.slice(0, 4);

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 p-4 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-2xl glass-modal rounded-3xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header Input */}
        <div className="flex items-center gap-3 p-4 border-b border-orange-200/45 dark:border-white/10">
          <Search className="w-5 h-5 text-zaayka-600 shrink-0" />
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search recipes by name, spice, or region (e.g. Biryani, Paneer, Dosa)..."
            className="flex-1 bg-transparent text-sm sm:text-base text-brand-charcoal dark:text-neutral-100 placeholder-neutral-400 outline-none"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="p-1 rounded-full text-neutral-400 hover:text-neutral-600 text-xs"
            >
              Clear
            </button>
          )}
          <button 
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-3 max-h-96 overflow-y-auto divide-y divide-neutral-100 dark:divide-neutral-800">
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
            {searchTerm.trim() ? `Search Results (${results.length})` : 'Popular & Trending Recipes'}
          </div>

          {results.length > 0 ? (
            results.map((recipe) => (
              <div
                key={recipe.id}
                onClick={() => { recordSearch(searchTerm || recipe.title); onSelectRecipe(recipe); onClose(); }}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-brand-peach/40 dark:hover:bg-brand-darkBorder cursor-pointer transition group"
              >
                <div className="flex items-center gap-3">
                  {recipe.image_url ? (
                    <img
                      src={recipe.image_url}
                      alt={recipe.title}
                      width="48"
                      height="48"
                      loading="lazy"
                      decoding="async"
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                  ) : (
                    <div
                      className="w-12 h-12 rounded-xl bg-[#FCEEE3] dark:bg-[#251D18] border border-orange-200/60 dark:border-neutral-800 flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <ZaaykaEmblem className="w-6 h-6" />
                    </div>
                  )}
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-brand-charcoal dark:text-neutral-100 group-hover:text-[#C2410C] transition-colors">
                      {recipe.title}
                    </div>
                    <span className="text-[11px] text-neutral-600 dark:text-neutral-400 flex items-center gap-2 mt-0.5">
                      <span>{getRegionBadge(recipe, recipe.title)}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#C2410C] dark:text-orange-400" />
                        {getTotalMins(recipe)} mins
                      </span>
                    </span>
                  </div>
                </div>

                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#C2410C] group-hover:translate-x-1 transition-all" />
              </div>
            ))
          ) : (
            <div className="py-8 text-center text-xs text-neutral-400">
              No recipes matched "{searchTerm}".
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
