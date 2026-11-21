import React from 'react';
import { Utensils, BookOpen, Refrigerator, Heart, Search, Sparkles } from 'lucide-react';
import { useRecipes } from '../context/RecipeContext';
import { useLanguage } from '../context/LanguageContext';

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
      path: '/fridge',
      icon: Refrigerator,
      badge: 'Zero-Waste',
      isActive: currentRoute.startsWith('/fridge')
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
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 dark:bg-[#141414]/95 backdrop-blur-lg border-t border-orange-200/60 dark:border-neutral-800 shadow-[0_-4px_24px_rgba(249,115,22,0.08)] px-2 pt-1.5 pb-2 transition-all select-none"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = tab.isActive;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                if (tab.isAction) {
                  tab.onClick && tab.onClick();
                } else {
                  navigate(tab.path);
                }
              }}
              className={`relative flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-2xl transition-all duration-200 cursor-pointer active:scale-88 ${
                active 
                  ? 'text-[#F97316] font-bold' 
                  : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200'
              }`}
            >
              {/* Active Tab Background Glow */}
              <div className={`relative flex items-center justify-center w-10 h-7 rounded-xl transition-colors duration-200 ${
                active ? 'bg-orange-100/80 dark:bg-orange-950/50' : 'bg-transparent'
              }`}>
                <Icon className={`w-5 h-5 transition-transform duration-200 ${
                  active ? 'scale-110 stroke-[2.4] text-[#F97316]' : 'stroke-[1.8]'
                }`} />

                {/* Live Badge for Fridge tab */}
                {tab.badge && !active && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white dark:border-[#141414] animate-pulse" />
                )}

                {/* Badge Count for Favorites tab */}
                {tab.badgeCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 bg-[#F97316] text-white rounded-full text-[9px] font-black flex items-center justify-center border-2 border-white dark:border-[#141414] shadow-xs">
                    {tab.badgeCount > 99 ? '99+' : tab.badgeCount}
                  </span>
                )}
              </div>

              {/* Tab Title Label */}
              <span className={`text-[10px] tracking-tight mt-0.5 whitespace-nowrap transition-all ${
                active ? 'font-black text-[#F97316]' : 'font-medium'
              }`}>
                {tab.label}
              </span>

              {/* Active Animated Micro Dot */}
              {active && (
                <span className="absolute bottom-0 w-3 h-0.5 bg-[#F97316] rounded-full animate-fade-in" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
