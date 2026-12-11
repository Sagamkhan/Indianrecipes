import React from 'react';
import { ChefHat, ArrowLeft, Home, Compass, Sparkles } from 'lucide-react';
import SEOHead from '../components/SEOHead';

export default function NotFoundPage({ onNavigate }) {
  const handleNav = (path) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.hash = path;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
        {/* Animated Icon illustration */}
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
            The page or recipe link you requested isn't available or may have moved to a new kitchen station. Don't worry, delicious authentic dishes are just one click away.
          </p>
        </div>

        {/* Quick popular shortcut buttons */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-xs space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-300 block">
            Popular Kitchen Destinations
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => handleNav('/recipes')}
              className="px-3 py-1.5 rounded-full bg-orange-50 dark:bg-stone-800 hover:bg-orange-100 dark:hover:bg-stone-700 text-[#C2410C] dark:text-orange-300 text-xs font-bold transition cursor-pointer"
            >
              🍲 All Recipes
            </button>
            <button
              onClick={() => handleNav('/fridge')}
              className="px-3 py-1.5 rounded-full bg-orange-50 dark:bg-stone-800 hover:bg-orange-100 dark:hover:bg-stone-700 text-[#C2410C] dark:text-orange-300 text-xs font-bold transition cursor-pointer"
            >
              🧊 Smart Fridge Finder
            </button>
            <button
              onClick={() => handleNav('/festivals')}
              className="px-3 py-1.5 rounded-full bg-orange-50 dark:bg-stone-800 hover:bg-orange-100 dark:hover:bg-stone-700 text-[#C2410C] dark:text-orange-300 text-xs font-bold transition cursor-pointer"
            >
              🎉 Festival Calendar
            </button>
            <button
              onClick={() => handleNav('/about')}
              className="px-3 py-1.5 rounded-full bg-orange-50 dark:bg-stone-800 hover:bg-orange-100 dark:hover:bg-stone-700 text-neutral-700 dark:text-neutral-300 text-xs font-semibold transition cursor-pointer"
            >
              👩‍🍳 About Our Kitchen
            </button>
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
