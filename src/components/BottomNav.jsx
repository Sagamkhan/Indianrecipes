import React from 'react';
import { Home, ChefHat, Calendar, Heart, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function BottomNav({ activeTab, setActiveTab }) {
  const { t } = useLanguage();

  const navItems = [
    { id: 'home', label: t('navHome', 'Home'), icon: Home },
    { id: 'kitchen', label: t('navKitchen', 'Kitchen'), icon: ChefHat },
    { id: 'festivals', label: t('navFestivals', 'Festivals'), icon: Calendar },
    { id: 'family', label: t('navFamily', 'Favorites'), icon: Heart },
    { id: 'profile', label: t('navProfile', 'Profile'), icon: User }
  ];

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 bg-white/95 dark:bg-spice-darkCard/95 backdrop-blur-lg border-t border-orange-100 dark:border-spice-darkBorder md:hidden shadow-lg safe-area-bottom">
      <div className="flex items-center justify-around h-16 px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center justify-center flex-1 h-full py-1 transition-all ${
                isActive 
                  ? 'text-zaayka-600 dark:text-zaayka-400 font-bold scale-105' 
                  : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-zaayka-600 dark:bg-zaayka-400 rounded-full" />
                )}
              </div>
              <span className="text-[10px] mt-1 tracking-tight truncate max-w-[58px]">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
