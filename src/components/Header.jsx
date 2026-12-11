import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { 
  Flame, Search, Heart, Moon, Sun, Menu, X, 
  Utensils, Calendar, Refrigerator, BookOpen, Clock, Globe, Sparkles, Smartphone
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useRecipes } from '../context/RecipeContext';
import { useLanguage } from '../context/LanguageContext';
import { ZaaykaEmblem } from './ZaaykaLogo';
import { getLocalizedFestivalLabel } from '../utils/localizationFormatters';
import { stripLangPrefix, addLangPrefix } from '../utils/routes';

const LanguageSelectorModal = lazy(() => import('./LanguageSelectorModal'));

export const NAV_KEYS = [
  { id: 'home', key: 'navHome', defaultLabel: 'Home', path: '/', icon: Utensils },
  { id: 'recipes', key: 'navRecipes', defaultLabel: 'Recipes', path: '/recipes', icon: BookOpen },
  { id: 'fridge', key: 'navFridge', defaultLabel: 'My Fridge', path: '/pantry/recipes-by-ingredients', icon: Refrigerator },
  { id: 'family-favorites', key: 'navFamily', defaultLabel: 'Favorites', path: '/family-favorites', icon: Heart },
  { id: 'history', key: 'navHistory', defaultLabel: 'History', path: '/history', icon: Clock },
];

export const CATEGORY_NAV_ITEMS = [
  { id: 'paneer', labelEn: 'Paneer', labelHi: 'पनीर', path: '/category/paneer-recipes' },
  { id: 'biryani', labelEn: 'Biryani & Pulao', labelHi: 'बिरयानी और पुलाव', path: '/category/biryani-rice-dishes-recipes' },
  { id: 'dal-sabzi', labelEn: 'Dal & Sabzi', labelHi: 'दाल और सब्ज़ी', path: '/category/dal-sabzi-recipes' },
  { id: 'street-food', labelEn: 'Street Food & Snacks', labelHi: 'स्ट्रीट फूड और स्नैक्स', path: '/category/street-food-chaat' },
  { id: 'mithai', labelEn: 'Mithai & Vrat', labelHi: 'मिठाई और व्रत', path: '/category/mithai-sweets-recipes' },
  { id: 'non-veg', labelEn: 'Non-Veg', labelHi: 'नॉन-वेज', path: '/category/non-veg-curries-recipes' }
];

export const FESTIVAL_MENU_ITEMS = [
  { id: 'all', label: 'All Specials', icon: '✨', path: '/festivals' },
  { id: 'diwali', label: 'Diwali', icon: '🪔', path: '/festival/diwali-special-recipes' },
  { id: 'eid', label: 'Eid Special', icon: '🌙', path: '/festival/eid-special-recipes' },
  { id: 'holi', label: 'Holi', icon: '🎨', path: '/festival/holi-special-recipes' },
  { id: 'navratri', label: 'Navratri', icon: '🙏', path: '/festival/navratri-durga-puja-special-recipes' },
  { id: 'ganesh-chaturthi', label: 'Ganesh Utsav', icon: '🐘', path: '/festival/ganesh-chaturthi-special-recipes' },
  { id: 'pongal-makar-sankranti', label: 'Makar Sankranti', icon: '🌾', path: '/festival/pongal-makar-sankranti-special-recipes' },
  { id: 'onam', label: 'Onam Sadya', icon: '🍃', path: '/festival/onam-special-recipes' },
];

const Header = React.memo(function Header({ 
  currentRoute, 
  navigate, 
  darkMode, 
  setDarkMode, 
  onOpenSearch 
}) {
  const { user } = useAuth();
  const { savedRecipeIds } = useRecipes();
  const { languageObj, currentLang, t } = useLanguage();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [languageModalOpen, setLanguageModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);
  const [activeFestival, setActiveFestival] = useState('all');

  const localizedPath = (path) => currentLang === 'hi' ? `/hi${path}` : path;

  useEffect(() => {
    let rafId = null;
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const next = window.scrollY > 10;
        if (next !== scrolledRef.current) {
          scrolledRef.current = next;
          setScrolled(next);
        }
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // Sync active festival state from custom event or URL
  useEffect(() => {
    const handleFestivalChange = (e) => {
      if (e.detail?.categoryId) {
        setActiveFestival(e.detail.categoryId);
      }
    };
    window.addEventListener('zaayka:filter-festival', handleFestivalChange);
    return () => window.removeEventListener('zaayka:filter-festival', handleFestivalChange);
  }, []);

  const handleFestivalClick = (catId) => {
    setActiveFestival(catId);
    window.dispatchEvent(new CustomEvent('zaayka:filter-festival', { detail: { categoryId: catId } }));
    
    const isHome = currentRoute === '/' || currentRoute === '';
    if (!isHome) {
      navigate('/?festival=' + catId);
    } else {
      const el = document.getElementById('festival-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <>
      {/* =====================================================================
          Ultra-Professional 2-Row Sticky Animated Header
          Row 1: Main Header Bar (Logo, Nav Links, Right Action Icons)
          Row 2: 3D Festival & Special Day Menu Bar
         ===================================================================== */}
      <header 
        className={`sticky top-0 z-40 bg-[#FDF8F2]/98 dark:bg-[#161616]/98 border-b border-[#F3E5D8] dark:border-[#2E2E2E] transition-all duration-300 safe-area-top w-full max-w-full overflow-hidden ${
          scrolled ? 'shadow-md dark:shadow-neutral-950/40' : 'shadow-none'
        }`}
      >
        {/* ROW 1 — Clean Main Header Bar */}
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 gap-2">
            
            {/* Left: Official Zaayka brand lockup — 3D logo emblem + bold orange Poppins wordmark */}
            <div 
              onClick={() => { navigate('/'); setMobileDrawerOpen(false); }}
              className="notranslate flex items-center gap-2 sm:gap-2.5 cursor-pointer shrink-0 select-none group hover:scale-105 transition-transform duration-200"
              title="Zaayka — Authentic Indian Recipes"
            >
              <ZaaykaEmblem priority={true} className="h-8 w-8 sm:h-10 sm:w-10 object-contain drop-shadow-sm shrink-0" />
              <span className="text-xl sm:text-2xl font-black text-[#C2410C] dark:text-orange-400 tracking-tight font-sans">
                Zaayka
              </span>
            </div>

            {/* Center (Desktop): Clean navigation links (Home, Recipes, My Fridge, Favorites, History) */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2 text-xs font-semibold overflow-x-auto py-1">
              {NAV_KEYS.map((link) => {
                const isActive = (link.path === '/' && (currentRoute === '/' || currentRoute === '')) || 
                                 (link.path !== '/' && currentRoute.startsWith(link.path));
                const label = t(link.key, link.defaultLabel);
                return (
                  <button
                    key={link.id}
                    onClick={() => navigate(link.path)}
                    className={`relative px-3.5 py-2 whitespace-nowrap transition-colors duration-150 rounded-lg group cursor-pointer ${
                      isActive 
                        ? 'text-[#C2410C] dark:text-white font-bold' 
                        : 'text-neutral-700 dark:text-[#A1A1AA] hover:text-[#C2410C] dark:hover:text-[#FB923C]'
                    }`}
                  >
                    <span>{label}</span>
                    {/* Animated Sliding Orange Underline */}
                    {isActive ? (
                      <span className="absolute bottom-0 left-2 right-2 h-[2.5px] bg-[#C2410C] rounded-full transition-all duration-300" />
                    ) : (
                      <span className="absolute bottom-0 left-2 right-2 h-[2.5px] bg-transparent group-hover:bg-[#C2410C]/40 rounded-full transition-all duration-200" />
                    )}
                  </button>
                );
              })}
              <details className="relative group">
                <summary className="cursor-pointer list-none px-3.5 py-2 whitespace-nowrap rounded-lg hover:text-[#C2410C] dark:hover:text-[#FB923C] transition-colors duration-150">
                  {currentLang === 'hi' ? 'श्रेणियाँ ▾' : 'Categories ▾'}
                </summary>
                <div className="absolute left-0 top-full z-30 mt-1 w-56 rounded-xl border border-[#F3E5D8] dark:border-neutral-700 bg-white dark:bg-[#1E1E1E] p-2 shadow-lg grid gap-1">
                  {CATEGORY_NAV_ITEMS.map((cat) => {
                    const catPath = localizedPath(cat.path);
                    return (
                      <a
                        key={cat.id}
                        href={catPath}
                        onClick={(e) => { e.preventDefault(); navigate(catPath); }}
                        className="block px-2 py-1.5 rounded-lg text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:bg-[#FCEEE3] dark:hover:bg-neutral-800 hover:text-[#C2410C]"
                      >
                        {currentLang === 'hi' ? cat.labelHi : cat.labelEn}
                      </a>
                    );
                  })}
                </div>
              </details>
            </nav>

            {/* Right Controls: Search, Language, Hamburger (Mobile compact) + Heart, Dark Mode, Avatar (Desktop) */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              
              {/* Quick Search Icon Button (Desktop/Tablet — Mobile uses dedicated Bottom Nav Search) */}
              <button
                onClick={onOpenSearch}
                className="hidden md:flex w-8 h-8 sm:w-[38px] sm:h-[38px] rounded-full hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] text-neutral-700 dark:text-neutral-200 items-center justify-center transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95"
                title="Search Recipes & Spices"
                aria-label="Search"
              >
                <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              </button>

              {/* Direct Crawl-Friendly Bilingual Toggle (EN <-> Hindi) */}
              <a
                href={currentLang === 'hi' ? (stripLangPrefix(currentRoute || '/') || '/') : addLangPrefix(stripLangPrefix(currentRoute || '/') || '/', 'hi')}
                hrefLang={currentLang === 'hi' ? 'en' : 'hi'}
                data-lang-switch={currentLang === 'hi' ? 'en' : 'hi'}
                className="h-8 sm:h-[38px] px-2.5 sm:px-3 rounded-full bg-[#FCEEE3] dark:bg-orange-950/40 hover:bg-[#F9DEC9] dark:hover:bg-orange-900/50 text-[#C2410C] dark:text-orange-300 border border-[#F3E5D8] dark:border-orange-800/40 flex items-center gap-1 text-xs font-extrabold whitespace-nowrap transition-all duration-200"
                title={currentLang === 'hi' ? 'Switch to English' : 'हिंदी में पढ़ें (Zaayka Hindi)'}
              >
                <span>{currentLang === 'hi' ? 'EN' : 'हिंदी'}</span>
              </a>

              {/* Dynamic Smart Language Selector Button */}
              <button
                onClick={() => setLanguageModalOpen(true)}
                className="h-8 sm:h-[38px] px-2 sm:px-3 rounded-full hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] hover:border-orange-300 dark:hover:border-orange-500/50 text-neutral-800 dark:text-neutral-100 flex items-center gap-1 sm:gap-1.5 transition-all duration-200 cursor-pointer border border-[#F3E5D8] dark:border-[#2E2E2E] bg-white/90 dark:bg-neutral-800/90 shadow-2xs hover:shadow-xs hover:scale-102 active:scale-98"
                title={`Change Language (Current: ${languageObj.name})`}
                aria-label="Change Language"
              >
                <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C2410C] dark:text-orange-400 shrink-0 animate-gentle-bounce" />
                <span className="text-xs font-bold whitespace-nowrap truncate max-w-[65px] sm:max-w-none">
                  {languageObj.btnLabel}
                </span>
              </button>

              {/* Favorites Heart Icon (hidden on mobile, visible on tablet & desktop) */}
              <button
                onClick={() => navigate('/family-favorites')}
                className="hidden sm:flex relative w-[38px] h-[38px] rounded-full hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] text-neutral-700 dark:text-neutral-200 items-center justify-center transition-colors cursor-pointer"
                title="Favorites"
                aria-label="Favorites"
              >
                <Heart className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                {savedRecipeIds?.length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#C2410C] text-white rounded-full text-[9px] font-black flex items-center justify-center animate-heart-pop shadow-xs">
                    {savedRecipeIds.length}
                  </span>
                )}
              </button>

              {/* Dark Mode Toggle Icon (hidden on mobile, visible on tablet & desktop) */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="hidden sm:flex w-[38px] h-[38px] rounded-full hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] items-center justify-center transition-colors cursor-pointer"
                title="Toggle Dark Mode"
                aria-label="Dark Mode"
              >
                {darkMode ? (
                  <Moon className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#C2410C] dark:text-orange-400 fill-[#C2410C] dark:fill-orange-400" />
                ) : (
                  <Moon className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-neutral-600 hover:text-[#C2410C]" />
                )}
              </button>

              {/* Circular Orange User Avatar (hidden on mobile, visible on tablet & desktop) */}
              <button
                onClick={() => navigate('/history')}
                className="hidden sm:flex w-[38px] h-[38px] rounded-full bg-[#C2410C] text-white font-black text-xs sm:text-sm items-center justify-center shadow-xs hover:ring-2 hover:ring-orange-400 transition cursor-pointer select-none"
                title="User Account"
              >
                {user?.avatar_initial || 'A'}
              </button>

              {/* Mobile: Clean hamburger menu icon */}
              <button
                onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
                className="lg:hidden w-9 h-9 sm:w-[38px] sm:h-[38px] rounded-full hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] text-neutral-700 dark:text-neutral-300 flex items-center justify-center transition cursor-pointer"
                aria-label="Open Navigation Menu"
              >
                {mobileDrawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

            </div>

          </div>
        </div>

        {/* =====================================================================
            ROW 2 — 3D Festival & Special Day Menu Bar (Only on Homepage)
           ===================================================================== */}
        {(!currentRoute || currentRoute === '/' || currentRoute === '') && (
          <div className="w-full max-w-full border-t border-[#F3E5D8] dark:border-[#262626] bg-[#FFF8F1]/95 dark:bg-[#1A1A1A]/95 py-2 px-3 sm:px-6 shadow-2xs overflow-hidden">
            <div className="w-full max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto scrollbar-none scrollbar-hide py-1 flex-nowrap">
              <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#EA580C] dark:text-orange-400 shrink-0 mr-1 select-none">
                <Sparkles className="w-3.5 h-3.5 animate-sparkle text-orange-500" />
                <span>{currentLang === 'hi' ? 'विशेष व्यंजन:' : 'Specials:'}</span>
              </span>
              {FESTIVAL_MENU_ITEMS.map((item) => {
                const isActive = activeFestival === item.id;
                return (
                  <a
                    key={item.id}
                    href={currentLang === 'hi' ? (item.path === '/' ? '/hi' : `/hi${item.path}`) : item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleFestivalClick(item.id);
                    }}
                    className={`group shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer select-none ${
                      isActive
                        ? 'bg-gradient-to-r from-[#C2410C] via-[#EA580C] to-[#9A3412] text-white border border-[#C2410C] border-b-[3px] border-b-[#7C2D12] shadow-warm -translate-y-0.5 animate-pulse-glow'
                        : 'bg-gradient-to-b from-white to-[#FFF5EC] dark:from-neutral-800 dark:to-neutral-900 text-neutral-800 dark:text-neutral-200 border border-orange-200/90 dark:border-neutral-700 border-b-[3px] border-b-orange-300 dark:border-b-neutral-600 shadow-xs hover:-translate-y-1 hover:shadow-warm hover:from-orange-50 hover:to-orange-100 hover:text-[#EA580C] active:translate-y-0.5 active:border-b-0'
                    }`}
                  >
                    <span className="text-sm transition-transform duration-200 group-hover:scale-125 inline-block">{item.icon}</span>
                    <span>{getLocalizedFestivalLabel(item.id, item.label, currentLang)}</span>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          Smooth Slide-over Navigation Drawer (Mobile)
         ===================================================================== */}
      {mobileDrawerOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 lg:hidden flex justify-end animate-fade-in"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <div 
            className="w-4/5 max-w-sm h-full bg-[#FDF8F2] dark:bg-[#161616] p-6 flex flex-col justify-between shadow-2xl overflow-y-auto animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Drawer Header: Official Zaayka Logo next to close (X) button */}
              <div className="flex items-center justify-between pb-4 border-b border-[#F3E5D8] dark:border-[#2E2E2E]">
                <div 
                  onClick={() => { navigate('/'); setMobileDrawerOpen(false); }}
                  className="notranslate flex items-center gap-2.5 cursor-pointer select-none hover:scale-105 transition-transform"
                >
                  <ZaaykaEmblem className="h-8 w-auto object-contain" />
                  <span className="text-xl font-black text-[#C2410C] dark:text-orange-400 font-sans">Zaayka</span>
                </div>
                <button
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Quick Action Pill Grid: Favorites + Dark Mode */}
              <div className="grid grid-cols-2 gap-2 mt-3 mb-2">
                {/* Favorites Pill */}
                <button
                  type="button"
                  onClick={() => {
                    navigate('/family-favorites');
                    setMobileDrawerOpen(false);
                  }}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-white dark:bg-neutral-800 border border-[#F3E5D8] dark:border-neutral-700 text-xs font-bold text-neutral-800 dark:text-neutral-100 shadow-2xs hover:bg-[#FCEEE3] dark:hover:bg-neutral-700 transition cursor-pointer"
                >
                  <div className="relative">
                    <Heart className="w-4 h-4 text-[#C2410C]" />
                    {savedRecipeIds?.length > 0 && (
                      <span className="absolute -top-1.5 -right-2 w-3.5 h-3.5 bg-[#C2410C] text-white rounded-full text-[8px] font-black flex items-center justify-center">
                        {savedRecipeIds.length}
                      </span>
                    )}
                  </div>
                  <span>{t('navFamily', 'Favorites')}</span>
                </button>

                {/* Dark Mode Toggle Pill */}
                <button
                  type="button"
                  onClick={() => setDarkMode(!darkMode)}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-white dark:bg-neutral-800 border border-[#F3E5D8] dark:border-neutral-700 text-xs font-bold text-neutral-800 dark:text-neutral-100 shadow-2xs hover:bg-[#FCEEE3] dark:hover:bg-neutral-700 transition cursor-pointer"
                >
                  {darkMode ? (
                    <>
                      <Sun className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span>{currentLang === 'hi' ? 'लाइट मोड' : 'Light Mode'}</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4 text-[#C2410C]" />
                      <span>{currentLang === 'hi' ? 'डार्क मोड' : 'Dark Mode'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Mobile Drawer Quick EN <-> Hindi Switcher */}
              <a
                href={currentLang === 'hi' ? (stripLangPrefix(currentRoute || '/') || '/') : addLangPrefix(stripLangPrefix(currentRoute || '/') || '/', 'hi')}
                data-lang-switch={currentLang === 'hi' ? 'en' : 'hi'}
                onClick={() => setMobileDrawerOpen(false)}
                className="w-full flex items-center justify-between p-3 mt-3 rounded-2xl bg-[#FFF8F3] dark:bg-orange-950/30 text-[#C2410C] dark:text-orange-300 text-xs font-extrabold border border-[#F3E5D8] dark:border-orange-800/40 shadow-xs"
              >
                <span>{currentLang === 'hi' ? 'Read in English (EN)' : 'हिंदी में पढ़ें (Zaayka Hindi)'}</span>
                <span className="px-2 py-0.5 rounded-full bg-white dark:bg-neutral-900 text-[11px] border border-[#F3E5D8] dark:border-neutral-700">
                  {currentLang === 'hi' ? 'EN' : 'हिंदी'}
                </span>
              </a>

              {/* Mobile Drawer Language Button */}
              <button
                type="button"
                onClick={() => {
                  setMobileDrawerOpen(false);
                  setLanguageModalOpen(true);
                }}
                className="w-full flex items-center justify-between p-3 mt-2 mb-1 rounded-2xl bg-[#FCEEE3] dark:bg-[#2E2E2E] text-brand-charcoal dark:text-white text-xs font-bold border border-brand-border dark:border-neutral-700 shadow-xs"
              >
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-[#C2410C]" />
                  <span>{currentLang === 'hi' ? 'भाषा बदलें' : 'Language'}</span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white dark:bg-neutral-900 text-zaayka-700 dark:text-zaayka-400 font-extrabold text-[11px] shadow-xs flex items-center gap-1.5">
                  <span>{languageObj.flag}</span>
                  <span>{languageObj.btnLabel}</span>
                </span>
              </button>

              {/* Drawer Links */}
              <nav className="divide-y divide-[#F3E5D8] dark:divide-[#2E2E2E] pt-2">
                {NAV_KEYS.map((link) => {
                  const Icon = link.icon;
                  const isActive = (link.path === '/' && (currentRoute === '/' || currentRoute === '')) || 
                                   (link.path !== '/' && currentRoute.startsWith(link.path));
                  const label = t(link.key, link.defaultLabel);
                  return (
                    <button
                      key={link.id}
                      onClick={() => { navigate(link.path); setMobileDrawerOpen(false); }}
                      className={`w-full flex items-center gap-3 py-3 px-2 text-xs font-semibold rounded-xl text-left transition ${
                        isActive
                          ? 'text-[#C2410C] bg-[#FCEEE3] dark:bg-[#2E2E2E] font-bold'
                          : 'text-neutral-700 dark:text-neutral-300 hover:bg-white/60 dark:hover:bg-neutral-800/50'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-[#C2410C]' : 'text-neutral-400'}`} />
                      <span>{label}</span>
                    </button>
                  );
                })}
                <div className="pt-3 pb-1">
                  <span className="text-[11px] font-black uppercase tracking-wider text-[#EA580C] px-2">
                    {currentLang === 'hi' ? 'श्रेणियाँ' : 'Categories'}
                  </span>
                  <div className="flex flex-wrap gap-2 px-2 pt-2">
                    {CATEGORY_NAV_ITEMS.map((cat) => {
                      const catPath = localizedPath(cat.path);
                      return (
                        <a
                          key={cat.id}
                          href={catPath}
                          onClick={(e) => { e.preventDefault(); navigate(catPath); setMobileDrawerOpen(false); }}
                          className="px-3 py-1.5 rounded-full border border-orange-200 dark:border-neutral-700 text-xs font-bold text-neutral-700 dark:text-neutral-200 hover:bg-[#FCEEE3] dark:hover:bg-neutral-800"
                        >
                          {currentLang === 'hi' ? cat.labelHi : cat.labelEn}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </nav>

              {/* Install Zaayka App Permanent Button (Mobile Drawer) */}
              <div className="pt-3 pb-1">
                <button
                  type="button"
                  onClick={() => {
                    setMobileDrawerOpen(false);
                    if (typeof window !== 'undefined') {
                      if (window.__triggerZaaykaPWAInstall) {
                        window.__triggerZaaykaPWAInstall();
                      } else {
                        window.dispatchEvent(new CustomEvent('zaayka:trigger-install'));
                      }
                    }
                  }}
                  className="w-full flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r from-[#C2410C] to-[#9A3412] hover:from-[#9A3412] hover:to-[#7C2D12] text-white text-xs font-bold shadow-warm transition-all cursor-pointer active:scale-98"
                >
                  <div className="flex items-center gap-2.5">
                    <Smartphone className="w-4 h-4 text-white shrink-0" />
                    <span>📲 Install Zaayka App</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-black uppercase tracking-wider">
                    1-Tap
                  </span>
                </button>
              </div>
            </div>

            {/* Drawer Footer Info */}
            <div className="pt-4 border-t border-[#F3E5D8] dark:border-[#2E2E2E] text-[11px] text-neutral-600 dark:text-[#A1A1AA] text-center font-medium">
              Zaayka • Simple, Fresh & Delicious Indian Recipes
            </div>
          </div>
        </div>
      )}

      {/* Language Selector Modal */}
      {languageModalOpen && (
        <Suspense fallback={null}>
          <LanguageSelectorModal 
            isOpen={languageModalOpen} 
            onClose={() => setLanguageModalOpen(false)} 
          />
        </Suspense>
      )}
    </>
  );
});

export default Header;

