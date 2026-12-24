import React, { useState } from 'react';
import { ChefHat, Home, Search } from 'lucide-react';
import SEOHead from '../components/SEOHead';

export default function NotFoundPage({ onNavigate }) {
  const [query, setQuery] = useState('');

  const handleNav = (path) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.href = path;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    handleNav(q ? `/recipes?q=${encodeURIComponent(q)}` : '/recipes');
  };

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-12 sm:py-16">
      {/* Strictly noindex 404 error page */}
      <SEOHead 
        title="Page Not Found (404) | Zaayka Authentic Indian Recipes" 
        description="The recipe or culinary page you are looking for does not exist or has been moved."
        noindex={true}
      />

      <div className="max-w-md w-full space-y-6">
        {/* Icon illustration */}
        <div className="relative mx-auto w-24 h-24 rounded-3xl bg-orange-100 dark:bg-orange-950/40 text-[#C2410C] dark:text-orange-300 flex items-center justify-center shadow-warm">
          <ChefHat className="w-12 h-12" />
          <span className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-[#C2410C] text-white text-[11px] font-black font-mono shadow-xs">
            404
          </span>
        </div>

        {/* Heading & Human explanation */}
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight">
            Dish Not on Today's Menu!
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
            The page or recipe link you requested isn't available or may have moved. Search our 87 tested Indian recipes or pick a popular dish below.
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex items-center gap-2 p-1.5 rounded-full bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-xs">
          <Search className="w-4 h-4 text-neutral-500 ml-3 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search biryani, paneer, dal..."
            className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm text-[#1F2937] dark:text-white outline-none px-1"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold transition cursor-pointer shrink-0"
          >
            Search
          </button>
        </form>

        {/* Popular Recipe Links */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-xs space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-300 block">
            Popular Recipes & Tools
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href="/recipe/hyderabadi-dum-biryani"
              onClick={(e) => { e.preventDefault(); handleNav('/recipe/hyderabadi-dum-biryani'); }}
              className="px-3 py-1.5 rounded-full bg-orange-50 dark:bg-stone-800 hover:bg-orange-100 text-[#C2410C] dark:text-orange-300 text-xs font-bold transition"
            >
              🍛 Hyderabadi Biryani
            </a>
            <a
              href="/recipe/paneer-butter-masala"
              onClick={(e) => { e.preventDefault(); handleNav('/recipe/paneer-butter-masala'); }}
              className="px-3 py-1.5 rounded-full bg-orange-50 dark:bg-stone-800 hover:bg-orange-100 text-[#C2410C] dark:text-orange-300 text-xs font-bold transition"
            >
              🧈 Paneer Butter Masala
            </a>
            <a
              href="/recipes"
              onClick={(e) => { e.preventDefault(); handleNav('/recipes'); }}
              className="px-3 py-1.5 rounded-full bg-orange-50 dark:bg-stone-800 hover:bg-orange-100 text-[#C2410C] dark:text-orange-300 text-xs font-bold transition"
            >
              🍲 All 87 Recipes
            </a>
            <a
              href="/pantry/recipes-by-ingredients"
              onClick={(e) => { e.preventDefault(); handleNav('/pantry/recipes-by-ingredients'); }}
              className="px-3 py-1.5 rounded-full bg-orange-50 dark:bg-stone-800 hover:bg-orange-100 text-[#C2410C] dark:text-orange-300 text-xs font-bold transition"
            >
              🧊 Smart Fridge Finder
            </a>
          </div>
        </div>

        {/* Primary Return Button */}
        <div>
          <button
            onClick={() => handleNav('/')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-bold shadow-warm hover:shadow-warm-hover transition cursor-pointer active:scale-95"
          >
            <Home className="w-4 h-4" />
            <span>Return to Zaayka Homepage</span>
          </button>
        </div>
      </div>
    </div>
  );
}
