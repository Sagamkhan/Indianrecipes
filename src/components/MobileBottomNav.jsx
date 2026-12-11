import React from 'react';
import { Utensils, BookOpen, Refrigerator, Heart, Search, Sparkles } from 'lucide-react';
import { useRecipes } from '../context/RecipeContext';
import { useLanguage } from '../context/LanguageContext';
import { prefetchRouteForPath } from '../utils/prefetchRoutes';

export default function MobileBottomNav({ currentRoute, navigate, onOpenSearch }) {
  const { savedRecipeIds = [] } = useRecipes() || {};
  const { t } = useLanguage() || { t: (k, def) => def };

  const tabs = [
    {
      id: 'home',
      label: t('navHome', 'Home'),
      path: '/',
      icon: Utensils,
      isActive: currentRoute === '/' || currentRoute === ''
    },
    {
      id: 'recipes',
      label: t('navRecipes', 'Recipes'),
      path: '/recipes',
      icon: BookOpen,
      isActive: currentRoute.startsWith('/recipes') || currentRoute.startsWith('/categories')
    },
    {
      id: 'fridge',
      label: t('navFridge', 'My Fridge'),
      path: '/pantry/recipes-by-ingredients',
      icon: Refrigerator,
      badge: 'Zero-Waste',
      isActive: currentRoute.startsWith('/pantry') || currentRoute.startsWith('/fridge')
    },
    {
      id: 'favorites',
      label: t('navFamily', 'Favorites'),
      path: '/family-favorites',
      icon: Heart,
      badgeCount: savedRecipeIds.length,
      isActive: currentRoute.startsWith('/family-favorites')
    },
    {
      id: 'search',
      label: t('search', 'Search'),
      isAction: true,
      icon: Search,
      onClick: onOpenSearch,
      isActive: false
    }
  ];

  return (
    <nav 
      aria-label="Mobile Android App Navigation"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden h-16 glass-bar border-t flex items-center justify-around px-2 pb-[env(safe-area-inset-bottom)] transition-all select-none"
    >
      <div className="flex items-center justify-around w-full max-w-md mx-auto h-full">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = tab.isActive;

          return (
            <button
              key={tab.id}
              type="button"
              onTouchStart={() => tab.path && prefetchRouteForPath(tab.path)}
              onPointerEnter={() => tab.path && prefetchRouteForPath(tab.path)}
              onClick={() => {
                if (tab.isAction) {
                  tab.onClick && tab.onClick();
                } else {
                  navigate(tab.path);
                }
              }}
              className={`relative flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-2xl transition-all duration-150 cursor-pointer active:scale-90 ${
                active 
                  ? 'text-[#C2410C] dark:text-orange-400 font-bold' 
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
              }`}
            >
              {/* Active Tab Frosted Pill */}
              <div className={`relative flex items-center justify-center w-11 h-8 rounded-xl transition-colors duration-150 ${
                active ? 'bg-orange-500/15 dark:bg-orange-400/15 border border-orange-400/30 shadow-2xs' : 'bg-transparent'
              }`}>
                <Icon className={`w-6 h-6 transition-transform duration-150 ${
                  active ? 'scale-105 stroke-[2.4] text-[#C2410C] dark:text-orange-400' : 'stroke-[1.9]'
                }`} />

                {/* Live Badge for Fridge tab */}
                {tab.badge && !active && (
                  <span className="absolute 0 top-0.5 right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white dark:border-[#161616] animate-pulse" />
                )}

                {/* Badge Count for Favorites tab */}
                {tab.badgeCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-4.5 px-1 bg-[#C2410C] text-white rounded-full text-[10px] font-black flex items-center justify-center border-2 border-white dark:border-[#161616] shadow-xs">
                    {tab.badgeCount > 99 ? '99+' : tab.badgeCount}
                  </span>
                )}
              </div>

              {/* Tab Title Label (text-[11px] font-medium) */}
              <span className={`text-[11px] tracking-tight mt-0.5 whitespace-nowrap transition-all ${
                active ? 'font-bold text-[#C2410C] dark:text-orange-400' : 'font-medium'
              }`}>
                {tab.label}
              </span>

              {/* Active Animated Micro Dot */}
              {active && (
                <span className="absolute bottom-0.5 w-3.5 h-0.5 bg-[#C2410C] dark:bg-orange-400 rounded-full animate-fade-in" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
