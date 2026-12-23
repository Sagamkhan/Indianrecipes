import React, { useState, useEffect, Suspense, lazy } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { RecipeProvider, useRecipes } from './context/RecipeContext';
import { AdminProvider } from './context/AdminContext';

import Header from './components/Header';
import MobileBottomNav from './components/MobileBottomNav';
import SEOHead from './components/SEOHead';
import { ADMIN_BASE_ROUTE, verifyAdminSession } from './utils/adminAuth';
import { normalizeRoute, getActiveRoute, stripLangPrefix, addLangPrefix } from './utils/routes';
import { recordPageView, initGoogleServices } from './utils/analyticsTracker';
import { prefetchRouteForPath, warmCoreChunksOnIdle } from './utils/prefetchRoutes';
import { applyGlassAura, loadGlassAura } from './utils/glassThemeAura';
import useSmoothScroll from './hooks/useSmoothScroll';
import useScrollReveal from './hooks/useScrollReveal';
import { ShoppingBag } from 'lucide-react';

import lazyWithRetry from './utils/lazyWithRetry';

// Code-split modals and non-critical dialogs to eliminate unused initial JS
const Footer = lazyWithRetry(() => import('./components/Footer'));
const SearchModal = lazyWithRetry(() => import('./components/SearchModal'));
const GlobalTranslator = lazyWithRetry(() => import('./components/GlobalTranslator'));
const CookieConsent = lazyWithRetry(() => import('./components/CookieConsent'));
const PWAInstallPrompt = lazyWithRetry(() => import('./components/PWAInstallPrompt'));

// HomePage remains statically imported for instant first paint
import HomePage from './pages/HomePage';

// Code-split secondary routes to keep initial bundle tiny and fast
const RecipeDetailPage = lazyWithRetry(() => import('./pages/RecipeDetailPage'));
const RecipesListPage = lazyWithRetry(() => import('./pages/RecipesListPage'));
const CategoriesPage = lazyWithRetry(() => import('./pages/CategoriesPage'));
const CategoryDetailPage = lazyWithRetry(() => import('./pages/CategoryDetailPage'));
const NotFoundPage = lazyWithRetry(() => import('./pages/NotFoundPage'));

// Safe Route-Based Code Splitting via lazyWithRetry for Secondary & Heavy Routes
const CookingModeModal = lazyWithRetry(() => import('./components/CookingModeModal'));
const AdminLoginGate = lazyWithRetry(() => import('./components/AdminLoginGate'));
const LegalPage = lazyWithRetry(() => import('./pages/LegalPage'));
const MethodologyPage = lazyWithRetry(() => import('./pages/MethodologyPage'));
const GlossaryPage = lazyWithRetry(() => import('./pages/GlossaryPage'));
const CookingModePage = lazyWithRetry(() => import('./pages/CookingModePage'));
const AdminPage = lazyWithRetry(() => import('./pages/AdminPage'));
const AdminRecipeFormPage = lazyWithRetry(() => import('./pages/AdminRecipeFormPage'));
const AdminBulkUploadPage = lazyWithRetry(() => import('./pages/AdminBulkUploadPage'));
const AdminUsersPage = lazyWithRetry(() => import('./pages/AdminUsersPage'));
const KitchenPantryPage = lazyWithRetry(() => import('./pages/KitchenPantryPage'));
const FestivalCalendarPage = lazyWithRetry(() => import('./pages/FestivalCalendarPage'));
const FestivalDetailPage = lazyWithRetry(() => import('./pages/FestivalDetailPage'));
const AuthorPage = lazyWithRetry(() => import('./pages/AuthorPage'));
const FamilyPreferencesPage = lazyWithRetry(() => import('./pages/FamilyPreferencesPage'));
const ProfilePage = lazyWithRetry(() => import('./pages/ProfilePage'));
const ChangelogPage = lazyWithRetry(() => import('./pages/ChangelogPage'));
const LoginPage = lazyWithRetry(() => import('./pages/LoginPage'));

// Lightweight frosted glass skeleton loader for instant-feeling route transitions
function LightweightLoader() {
  const { currentLang } = useLanguage();
  return (
    <div className="glass-surface rounded-3xl p-6 sm:p-8 min-h-[32vh] flex flex-col items-center justify-center space-y-3 animate-pulse">
      <div className="w-9 h-9 rounded-full border-[3px] border-orange-200/80 dark:border-orange-900/50 border-t-[#C2410C] animate-spin" />
      <span className="text-xs font-bold text-[#9A3412] dark:text-orange-300 tracking-wide">
        {currentLang === 'hi' ? 'ज़ायका खुल रहा है...' : 'Opening Zaayka...'}
      </span>
    </div>
  );
}

const findRecipe = (list, slugOrId) => {
  if (!list || !slugOrId) return null;
  const clean = String(slugOrId).split('?')[0].split('#')[0].replace(/\/+$/, '').trim().toLowerCase();
  
  // 1. Direct slug or id match
  for (let i = 0; i < list.length; i++) {
    const r = list[i];
    const rSlug = String(r.slug || '').toLowerCase();
    const rId = String(r.id || '').toLowerCase();
    if (rSlug === clean || rId === clean || ('rec-' + rId) === clean || rSlug.replace(/^rec-/, '') === clean) {
      return r;
    }
  }

  // 2. Title-based slug match fallback
  for (let i = 0; i < list.length; i++) {
    const r = list[i];
    const titleSlug = (r.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    if (titleSlug === clean) {
      return r;
    }
  }

  return null;
};

function AppContent() {
  // Reveal the app after React's first commit. Until then #root is hidden by
  // the inline boot guard in index.html so the prerendered shell cannot
  // collapse and cause a large layout shift.
  useEffect(() => {
    document.documentElement.classList.remove('app-booting');
  }, []);
  // Simple, rock-solid routing that responds to both hash and pathname
  const [currentRoute, setCurrentRoute] = useState(() => getActiveRoute());

  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [checkingAdminSession, setCheckingAdminSession] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    // Default to clean White & Warm Cream Light Mode
    const adminTheme = localStorage.getItem('zaayka_admin_theme');
    if (adminTheme !== null) return adminTheme === 'dark';
    const saved = localStorage.getItem('zaayka_dark_mode');
    if (saved !== null) return saved === 'true';
    return false; // Always load in crisp, bright Light Mode by default
  });

  const { activeCookingRecipe, closeCookingMode, recipes } = useRecipes();
  const { user } = useAuth();
  const { currentLang, changeLanguage } = useLanguage();
  const coreRoute = stripLangPrefix(currentRoute);

  // Sync admin logout event across App state
  useEffect(() => {
    const onAdminLogout = () => {
      setIsAdminAuthenticated(false);
    };
    window.addEventListener('zaayka:admin-logout', onAdminLogout);
    return () => window.removeEventListener('zaayka:admin-logout', onAdminLogout);
  }, []);

  // Verify the server-signed HttpOnly cookie ONLY when visiting an admin route
  useEffect(() => {
    if (!coreRoute.startsWith(ADMIN_BASE_ROUTE)) return;
    let active = true;
    setCheckingAdminSession(true);
    verifyAdminSession()
      .then((ok) => {
        if (active) setIsAdminAuthenticated(ok);
      })
      .finally(() => {
        if (active) setCheckingAdminSession(false);
      });
    return () => {
      active = false;
    };
  }, [coreRoute]);

  // Premium motion layer: Lenis smooth scroll + GSAP scroll reveals
  useSmoothScroll();
  useScrollReveal([currentRoute]);

  // Native Android hardware back: close any open overlay first.
  useEffect(() => {
    const onHardwareBack = (event) => {
      if (searchModalOpen) {
        event.preventDefault();
        setSearchModalOpen(false);
        return;
      }
      if (submitModalOpen) {
        event.preventDefault();
        setSubmitModalOpen(false);
        return;
      }
      if (activeCookingRecipe) {
        event.preventDefault();
        closeCookingMode();
      }
    };
    window.addEventListener('zaayka:hardware-back', onHardwareBack);
    return () => window.removeEventListener('zaayka:hardware-back', onHardwareBack);
  }, [searchModalOpen, submitModalOpen, activeCookingRecipe, closeCookingMode]);

  useEffect(() => {
    localStorage.setItem('zaayka_dark_mode', darkMode);
    localStorage.setItem('zaayka_admin_theme', darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Stealth Route & Bot Blocking: Silently redirect common probe paths to Homepage
  useEffect(() => {
    const PROBE_BOT_ROUTES = ['/admin', '/wp-admin', '/wp-login.php', '/admin.php', '/panel'];
    const clean = (currentRoute || '').toLowerCase().trim();
    if (PROBE_BOT_ROUTES.includes(clean)) {
      window.location.hash = '/';
      setCurrentRoute('/');
    }
  }, [currentRoute]);

  // Initialize GA4 & Google Search Console if configured (deferred to idle time)
  useEffect(() => {
    const initDeferred = () => {
      initGoogleServices();
    };
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const handle = window.requestIdleCallback(initDeferred, { timeout: 2000 });
      return () => window.cancelIdleCallback(handle);
    } else {
      const timer = setTimeout(initDeferred, 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  // Track live page view on route transitions (deferred to idle time)
  useEffect(() => {
    const trackDeferred = () => {
      recordPageView(currentRoute);
    };
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const handle = window.requestIdleCallback(trackDeferred, { timeout: 1500 });
      return () => window.cancelIdleCallback(handle);
    } else {
      const timer = setTimeout(trackDeferred, 600);
      return () => clearTimeout(timer);
    }
  }, [currentRoute]);

  // Sync both hashchange and popstate events so every link change triggers re-render
  useEffect(() => {
    const handleLocationChange = () => {
      const path = getActiveRoute();
      setCurrentRoute(path);
      setSelectedRecipe(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  // Apply saved Glass Aura & warm highest-traffic route chunks on browser idle
  useEffect(() => {
    applyGlassAura(loadGlassAura());
    return warmCoreChunksOnIdle();
  }, []);

  // Prefetch secondary route chunks on link hover/touch before click completes
  useEffect(() => {
    const handleLinkIntent = (e) => {
      const anchor = e.target?.closest?.('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (href && (href.startsWith('/') || href.startsWith('#/'))) {
        prefetchRouteForPath(href);
      }
    };
    document.addEventListener('pointerover', handleLinkIntent, { passive: true });
    document.addEventListener('touchstart', handleLinkIntent, { passive: true });
    return () => {
      document.removeEventListener('pointerover', handleLinkIntent);
      document.removeEventListener('touchstart', handleLinkIntent);
    };
  }, []);

  // Intercept all internal <a> links across the app so they navigate cleanly
  useEffect(() => {
    const handleGlobalLinkClick = (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return;
      const anchor = e.target.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      // If internal link starting with / or #/ (skip static XML/TXT SEO files)
      if (
        href &&
        (href.startsWith('/') || href.startsWith('#/')) &&
        !anchor.target &&
        !href.startsWith('//') &&
        !href.endsWith('.xml') &&
        !href.endsWith('.txt')
      ) {
        e.preventDefault();
        const targetLang = anchor.getAttribute('data-lang-switch');
        navigate(
          href,
          targetLang ? { forceExactPath: true, targetLang } : {}
        );
      }
    };

    document.addEventListener('click', handleGlobalLinkClick);
    return () => document.removeEventListener('click', handleGlobalLinkClick);
  }, [currentLang, currentRoute]);

  const navigate = (path, options = {}) => {
    const { forceExactPath = false, targetLang } = options;
    let clean = normalizeRoute(path);
    if (targetLang) {
      changeLanguage(targetLang, false);
    }
    const effectiveLang = targetLang || currentLang;
    const isHindi = !forceExactPath && (effectiveLang === 'hi' || currentRoute.startsWith('/hi'));
    if (isHindi && !clean.startsWith('/hi') && !clean.startsWith(ADMIN_BASE_ROUTE) && !clean.startsWith('/admin')) {
      clean = addLangPrefix(clean, 'hi');
    }
    if (typeof window !== 'undefined' && window.history && window.history.pushState) {
      window.history.pushState({}, '', clean);
    } else {
      window.location.hash = clean;
    }
    setCurrentRoute(clean);
    setSelectedRecipe(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRecipe = (recipe) => {
    setSelectedRecipe(recipe);
    if (recipe?.slug || recipe?.id) {
      const isHindi = currentLang === 'hi' || currentRoute.startsWith('/hi');
      const targetSlug = recipe.slug || recipe.id;
      navigate(isHindi ? `/hi/recipe/${targetSlug}` : `/recipe/${targetSlug}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Modular clean route renderer
  const renderRouteContent = () => {
    // Direct Recipe Route: /recipe/:slug or /recipe/:id
    if (coreRoute.startsWith('/recipe/')) {
      const slugOrId = coreRoute.replace('/recipe/', '').split('?')[0].split('#')[0].replace(/\/+$/, '').trim();
      let matched = findRecipe(recipes, slugOrId);
      if (!matched && selectedRecipe) {
        const selSlug = String(selectedRecipe.slug || '').toLowerCase();
        const selId = String(selectedRecipe.id || '').toLowerCase();
        const cleanSlug = slugOrId.toLowerCase();
        if (selSlug === cleanSlug || selId === cleanSlug) {
          matched = selectedRecipe;
        }
      }
      if (!matched && recipes && recipes.length > 0) {
        matched = recipes.find(r => 
          (r.slug || '').toLowerCase().includes(slugOrId.toLowerCase()) || 
          (r.title || '').toLowerCase().includes(slugOrId.toLowerCase())
        ) || recipes[0];
      }
      return (
        <RecipeDetailPage
          recipe={matched || recipes[0]}
          recipes={recipes}
          onBack={() => {
            setSelectedRecipe(null);
            if (typeof window !== 'undefined' && window.history.length > 1) {
              window.history.back();
            } else {
              navigate('/');
            }
          }}
          onNavigate={navigate}
        />
      );
    }

    if (selectedRecipe) {
      return (
        <RecipeDetailPage
          recipe={selectedRecipe}
          recipes={recipes}
          onBack={() => {
            setSelectedRecipe(null);
            if (typeof window !== 'undefined' && window.history.length > 1) {
              window.history.back();
            } else {
              navigate('/');
            }
          }}
          onNavigate={navigate}
        />
      );
    }

    if (
      coreRoute === '/' || 
      coreRoute === '' || 
      coreRoute === '/explore' ||
      coreRoute === '/today' ||
      coreRoute === '/aaj-ki-recipe' ||
      coreRoute === '/home'
    ) {
      return (
        <HomePage
          onSelectRecipe={handleSelectRecipe}
          onNavigate={navigate}
        />
      );
    }

    if (coreRoute === '/changelog') {
      return <ChangelogPage onNavigate={navigate} />;
    }

    if (coreRoute === '/login') {
      return <LoginPage onNavigate={navigate} />;
    }

    if (coreRoute === '/history' || coreRoute === '/profile') {
      return <ProfilePage onNavigate={navigate} onSelectRecipe={handleSelectRecipe} />;
    }

    if (coreRoute === '/recipes' || coreRoute === '/all-recipes') {
      return <RecipesListPage recipes={recipes} onSelectRecipe={handleSelectRecipe} />;
    }

    if (coreRoute === '/categories') {
      return <CategoriesPage onNavigate={navigate} />;
    }

    if (
      coreRoute === '/fridge' || 
      coreRoute === '/pantry' || 
      coreRoute.startsWith('/pantry') || 
      coreRoute === '/kitchen' || 
      coreRoute === '/kitchen-pantry'
    ) {
      if (coreRoute === '/fridge' && typeof window !== 'undefined') {
        const isHi = currentLang === 'hi';
        const target = isHi ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients';
        if (window.location.hash) window.location.hash = target;
        else if (window.location.pathname.includes('/fridge')) window.history.replaceState(null, '', target);
      }
      return <KitchenPantryPage onSelectRecipe={handleSelectRecipe} />;
    }

    if (coreRoute === '/festivals' || coreRoute === '/festivals-calendar') {
      return <FestivalCalendarPage onSelectRecipe={handleSelectRecipe} onNavigate={navigate} />;
    }

    if (coreRoute.startsWith('/festival/')) {
      return (
        <FestivalDetailPage
          currentRoute={currentRoute}
          recipes={recipes}
          onSelectRecipe={handleSelectRecipe}
          onNavigate={navigate}
        />
      );
    }

    // Clean SEO-Friendly Category Permalinks: /category/:slug
    if (coreRoute.startsWith('/category/')) {
      return (
        <CategoryDetailPage
          currentRoute={coreRoute}
          recipes={recipes}
          onSelectRecipe={handleSelectRecipe}
          onNavigate={navigate}
        />
      );
    }

    if (coreRoute === '/family-favorites' || coreRoute === '/meal-plan') {
      return <FamilyPreferencesPage onSelectRecipe={handleSelectRecipe} />;
    }

    if (coreRoute === '/shop') {
      return (
        <div className="p-8 rounded-2xl bg-white dark:bg-brand-darkCard border border-brand-border dark:border-brand-darkBorder shadow-warm text-center space-y-3">
          <ShoppingBag className="w-12 h-12 text-zaayka-600 mx-auto" />
          <h2 className="text-lg font-bold text-brand-charcoal dark:text-white">Zaayka Spice & Pantry Store</h2>
          <p className="text-xs text-brand-warmGray max-w-md mx-auto">
            Curated cold-pressed oils, organic stone-ground masalas, and clay handis delivered straight from traditional artisans.
          </p>
          <button onClick={() => navigate('/recipes')} className="px-5 py-2.5 rounded-full bg-zaayka-600 text-white text-xs font-bold">
            Browse Free Recipes
          </button>
        </div>
      );
    }

    const legalRoutes = [
      '/about', '/about-us', 
      '/contact', '/contact-us', 
      '/editorial', '/editorial-policy',
      '/privacy', '/privacy-policy', 
      '/terms', '/terms-and-conditions', 
      '/disclaimer', '/return-refund-policy', '/fssai-policy', 
      '/cookie-policy', '/dmca'
    ];
    if (coreRoute === '/author/shahroz-khan' || coreRoute.startsWith('/author/')) {
      return (
        <AuthorPage
          onSelectRecipe={handleSelectRecipe}
          onNavigate={navigate}
        />
      );
    }

    if (coreRoute === '/methodology') {
      return <MethodologyPage onNavigate={navigate} />;
    }
    if (coreRoute === '/glossary' || coreRoute === '/guides' || coreRoute.startsWith('/glossary/')) {
      return <GlossaryPage onNavigate={navigate} />;
    }

    if (legalRoutes.includes(coreRoute)) {
      let pageType = coreRoute.replace('/', '');
      if (pageType === 'about-us') pageType = 'about';
      if (pageType === 'contact') pageType = 'contact-us';
      if (pageType === 'terms') pageType = 'terms-and-conditions';
      if (pageType === 'privacy') pageType = 'privacy-policy';
      if (pageType === 'editorial') pageType = 'editorial-policy';
      return <LegalPage pageType={pageType} onNavigate={navigate} />;
    }

    // Block Default /admin Path: Do NOT expose /#/admin or /admin.
    // Automatically redirect back to public Homepage (/#/)
    if (coreRoute === '/admin' || coreRoute.startsWith('/admin')) {
      if (typeof window !== 'undefined') {
        window.location.hash = '/';
      }
      return (
        <HomePage
          onSelectRecipe={handleSelectRecipe}
          onNavigate={navigate}
        />
      );
    }

    // Hidden Admin Panel URL (/zaayka-control-786/*) with Server-Verified Session Guard
    if (coreRoute.startsWith(ADMIN_BASE_ROUTE)) {
      if (checkingAdminSession && !isAdminAuthenticated) {
        return <LightweightLoader />;
      }
      if (!isAdminAuthenticated) {
        return (
          <AdminLoginGate
            onLoginSuccess={() => {
              setIsAdminAuthenticated(true);
              navigate(`${ADMIN_BASE_ROUTE}/dashboard`);
            }}
            onNavigate={navigate}
          />
        );
      }

      // Sub-route: Add New or Edit Recipe
      if (
        coreRoute === `${ADMIN_BASE_ROUTE}/recipes/new` || 
        coreRoute.startsWith(`${ADMIN_BASE_ROUTE}/recipes/edit`)
      ) {
        const editId = coreRoute.startsWith(`${ADMIN_BASE_ROUTE}/recipes/edit`)
          ? coreRoute.replace(`${ADMIN_BASE_ROUTE}/recipes/edit/`, '').replace(`${ADMIN_BASE_ROUTE}/recipes/edit`, '')
          : null;
        return (
          <AdminRecipeFormPage
            recipeId={editId}
            onNavigate={navigate}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        );
      }

      // Sub-route: Bulk Upload
      if (coreRoute === `${ADMIN_BASE_ROUTE}/bulk-upload`) {
        return (
          <AdminBulkUploadPage
            onNavigate={navigate}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        );
      }

      // Sub-route: User Management
      if (coreRoute === `${ADMIN_BASE_ROUTE}/users`) {
        return (
          <AdminUsersPage
            onNavigate={navigate}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        );
      }

      // Sub-routes: Dashboard, Recipes, AdSense, Festivals
      let initialTab = 'dashboard';
      if (coreRoute.includes('/recipes')) initialTab = 'recipes';
      else if (coreRoute.includes('/adsense')) initialTab = 'adsense';
      else if (coreRoute.includes('/festivals')) initialTab = 'festivals';

      return (
        <AdminPage
          onNavigate={navigate}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          initialTab={initialTab}
        />
      );
    }

    return (
      <NotFoundPage onNavigate={navigate} />
    );
  };

  if (coreRoute.startsWith('/cooking-mode')) {
    const rId = coreRoute.replace('/cooking-mode/', '').replace('/cooking-mode', '') || 'biryani';
    return (
      <Suspense fallback={<LightweightLoader />}>
        <CookingModePage
          recipeId={rId}
          onNavigate={navigate}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
      </Suspense>
    );
  }

  const isAdminRoute = coreRoute.startsWith(ADMIN_BASE_ROUTE) || coreRoute.startsWith('/admin');

  return (
    <div className={`min-h-screen flex flex-col w-full max-w-full overflow-x-hidden ${isAdminRoute ? '' : 'text-brand-charcoal dark:text-neutral-100'} transition-colors font-sans`}>
      {/* Protect Hidden Admin Portal globally from indexing */}
      {isAdminRoute && <SEOHead title="Zaayka Control Portal" noindex={true} />}
      
      {/* Dynamic DOM Auto-Translator (loaded only for non-English views) */}
      {currentLang !== 'en' && (
        <Suspense fallback={null}>
          <GlobalTranslator />
        </Suspense>
      )}

      {!isAdminRoute && (
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-white focus:text-[#C2410C] focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg focus:font-bold"
        >
          Skip to content
        </a>
      )}

      {/* Top Navigation Bar */}
      {!isAdminRoute && (
        <Header
          currentRoute={currentRoute}
          navigate={navigate}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onOpenSearch={() => setSearchModalOpen(true)}
        />
      )}

      {/* Main View Router */}
      <main id="main-content" tabIndex={-1} className={`flex-1 w-full ${
        isAdminRoute 
          ? '' 
          : coreRoute.startsWith('/recipe/')
            ? 'min-h-screen max-w-7xl mx-auto px-0 sm:px-4 lg:px-8 py-0 sm:py-6 lg:py-8 pb-32 lg:pb-12 box-border'
            : 'min-h-screen max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 lg:py-10 pb-24 lg:pb-0 box-border'
      }`}>
        <Suspense fallback={<LightweightLoader />}>
          {renderRouteContent()}
        </Suspense>
      </main>

      {/* Cookie Consent Banner */}
      {!isAdminRoute && (
        <Suspense fallback={null}>
          <CookieConsent />
        </Suspense>
      )}

      {/* 1-Tap Android & iOS PWA App Install Prompt */}
      {!isAdminRoute && (
        <Suspense fallback={null}>
          <PWAInstallPrompt />
        </Suspense>
      )}

      {/* Professional Google AdSense-Ready Footer */}
      {!isAdminRoute && (
        <Suspense fallback={null}>
          <Footer 
            onNavigate={navigate} 
          />
        </Suspense>
      )}

      {/* Native Android Mobile Bottom Navigation Bar (Hidden on Desktop & Recipe Detail) */}
      {!isAdminRoute && !coreRoute.startsWith('/recipe/') && (
        <MobileBottomNav
          currentRoute={currentRoute}
          navigate={navigate}
          onOpenSearch={() => setSearchModalOpen(true)}
        />
      )}

      {/* Search Modal */}
      {searchModalOpen && (
        <Suspense fallback={null}>
          <SearchModal
            isOpen={searchModalOpen}
            onClose={() => setSearchModalOpen(false)}
            onSelectRecipe={handleSelectRecipe}
          />
        </Suspense>
      )}

      {/* Fullscreen Cooking Mode */}
      {activeCookingRecipe && (
        <Suspense fallback={<LightweightLoader />}>
          <CookingModeModal
            recipe={activeCookingRecipe}
            onClose={closeCookingMode}
          />
        </Suspense>
      )}

    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <RecipeProvider>
          <AdminProvider>
            <AppContent />
          </AdminProvider>
        </RecipeProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
