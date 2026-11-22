import React, { useState, useEffect, Suspense, lazy } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { RecipeProvider, useRecipes } from './context/RecipeContext';
import { AdminProvider } from './context/AdminContext';

import Header from './components/Header';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';
import GlobalTranslator from './components/GlobalTranslator';
import CookieConsent from './components/CookieConsent';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import MobileBottomNav from './components/MobileBottomNav';
import SEOHead from './components/SEOHead';
import { ADMIN_BASE_ROUTE, isZaaykaAdminAuthenticated } from './utils/adminAuth';
import { normalizeRoute, getActiveRoute } from './utils/routes';
import { recordPageView, initGoogleServices } from './utils/analyticsTracker';
import { ShoppingBag } from 'lucide-react';

// HomePage remains statically imported for instant first paint
import HomePage from './pages/HomePage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import RecipesListPage from './pages/RecipesListPage';
import CategoriesPage from './pages/CategoriesPage';
import CategoryDetailPage from './pages/CategoryDetailPage';
import NotFoundPage from './pages/NotFoundPage';

// Safe Route-Based Code Splitting via React.lazy() for Secondary & Heavy Routes
const CookingModeModal = lazy(() => import('./components/CookingModeModal'));
const AdminLoginGate = lazy(() => import('./components/AdminLoginGate'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const CookingModePage = lazy(() => import('./pages/CookingModePage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const AdminRecipeFormPage = lazy(() => import('./pages/AdminRecipeFormPage'));
const AdminBulkUploadPage = lazy(() => import('./pages/AdminBulkUploadPage'));
const AdminUsersPage = lazy(() => import('./pages/AdminUsersPage'));
const KitchenPantryPage = lazy(() => import('./pages/KitchenPantryPage'));
const FestivalCalendarPage = lazy(() => import('./pages/FestivalCalendarPage'));
const FamilyPreferencesPage = lazy(() => import('./pages/FamilyPreferencesPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));

// Lightweight & sleek warm loader for Suspense fallback
function LightweightLoader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[35vh] py-12 space-y-3">
      <div className="w-8 h-8 border-3 border-orange-200 border-t-[#F97316] rounded-full animate-spin" />
      <span className="text-xs font-semibold text-neutral-500 tracking-wide">Loading Zaayka...</span>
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
  // Simple, rock-solid routing that responds to both hash and pathname
  const [currentRoute, setCurrentRoute] = useState(() => getActiveRoute());

  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    return isZaaykaAdminAuthenticated();
  });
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

  // Initialize GA4 & Google Search Console if configured
  useEffect(() => {
    initGoogleServices();
  }, []);

  // Track live page view on route transitions
  useEffect(() => {
    recordPageView(currentRoute);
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

  // Intercept all internal <a> links across the app so they navigate cleanly
  useEffect(() => {
    const handleGlobalLinkClick = (e) => {
      const anchor = e.target.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      // If internal link starting with / or #/
      if (
        href &&
        (href.startsWith('/') || href.startsWith('#/')) &&
        !anchor.target &&
        !href.startsWith('//')
      ) {
        e.preventDefault();
        navigate(href);
      }
    };

    document.addEventListener('click', handleGlobalLinkClick);
    return () => document.removeEventListener('click', handleGlobalLinkClick);
  }, []);

  const navigate = (path) => {
    const clean = normalizeRoute(path);
    window.location.hash = clean;
    setCurrentRoute(clean);
    setSelectedRecipe(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRecipe = (recipe) => {
    setSelectedRecipe(recipe);
    if (recipe?.slug || recipe?.id) {
      navigate(`/recipe/${recipe.slug || recipe.id}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Modular clean route renderer
  const renderRouteContent = () => {
    // Direct Recipe Route: /recipe/:slug or /recipe/:id
    if (currentRoute.startsWith('/recipe/')) {
      const slugOrId = currentRoute.replace('/recipe/', '').split('?')[0].split('#')[0].replace(/\/+$/, '').trim();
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
      currentRoute === '/' || 
      currentRoute === '' || 
      currentRoute === '/explore' ||
      currentRoute === '/today' ||
      currentRoute === '/aaj-ki-recipe' ||
      currentRoute === '/home'
    ) {
      return (
        <HomePage
          onSelectRecipe={handleSelectRecipe}
          onNavigate={navigate}
        />
      );
    }

    if (currentRoute === '/dashboard') {
      return (
        <DashboardPage
          onSelectRecipe={handleSelectRecipe}
          onNavigate={navigate}
        />
      );
    }

    if (currentRoute === '/login') {
      return <LoginPage onNavigate={navigate} />;
    }

    if (currentRoute === '/history' || currentRoute === '/profile') {
      return <ProfilePage onNavigate={navigate} onSelectRecipe={handleSelectRecipe} />;
    }

    if (currentRoute === '/recipes' || currentRoute === '/all-recipes') {
      return <RecipesListPage recipes={recipes} onSelectRecipe={handleSelectRecipe} />;
    }

    if (currentRoute === '/categories') {
      return <CategoriesPage onNavigate={navigate} />;
    }

    if (
      currentRoute === '/fridge' || 
      currentRoute === '/pantry' || 
      currentRoute === '/kitchen' || 
      currentRoute === '/kitchen-pantry'
    ) {
      return <KitchenPantryPage onSelectRecipe={handleSelectRecipe} />;
    }

    if (currentRoute === '/festivals' || currentRoute === '/festivals-calendar' || currentRoute.startsWith('/festival/')) {
      return <FestivalCalendarPage onSelectRecipe={handleSelectRecipe} />;
    }

    // Clean SEO-Friendly Category Permalinks: /category/:slug
    if (currentRoute.startsWith('/category/')) {
      return (
        <CategoryDetailPage
          currentRoute={currentRoute}
          recipes={recipes}
          onSelectRecipe={handleSelectRecipe}
          onNavigate={navigate}
        />
      );
    }

    if (currentRoute === '/family-favorites' || currentRoute === '/meal-plan') {
      return <FamilyPreferencesPage onSelectRecipe={handleSelectRecipe} />;
    }

    if (currentRoute === '/shop') {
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
      '/about', '/contact', '/privacy-policy', '/terms', 
      '/disclaimer', '/return-refund-policy', '/fssai-policy', 
      '/cookie-policy', '/dmca', '/sitemap'
    ];
    if (legalRoutes.includes(currentRoute)) {
      const pageType = currentRoute.replace('/', '');
      return <LegalPage pageType={pageType} onNavigate={navigate} />;
    }

    // Block Default /admin Path: Do NOT expose /#/admin or /admin.
    // Automatically redirect back to public Homepage (/#/)
    if (currentRoute === '/admin' || currentRoute.startsWith('/admin')) {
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

    // Hidden Admin Panel URL (/#/zaayka-control-786/*) with Dedicated Login Gate Guard
    if (currentRoute.startsWith(ADMIN_BASE_ROUTE)) {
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
        currentRoute === `${ADMIN_BASE_ROUTE}/recipes/new` || 
        currentRoute.startsWith(`${ADMIN_BASE_ROUTE}/recipes/edit`)
      ) {
        const editId = currentRoute.startsWith(`${ADMIN_BASE_ROUTE}/recipes/edit`)
          ? currentRoute.replace(`${ADMIN_BASE_ROUTE}/recipes/edit/`, '').replace(`${ADMIN_BASE_ROUTE}/recipes/edit`, '')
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
      if (currentRoute === `${ADMIN_BASE_ROUTE}/bulk-upload`) {
        return (
          <AdminBulkUploadPage
            onNavigate={navigate}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        );
      }

      // Sub-route: User Management
      if (currentRoute === `${ADMIN_BASE_ROUTE}/users`) {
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
      if (currentRoute.includes('/recipes')) initialTab = 'recipes';
      else if (currentRoute.includes('/adsense')) initialTab = 'adsense';
      else if (currentRoute.includes('/festivals')) initialTab = 'festivals';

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

  if (currentRoute.startsWith('/cooking-mode')) {
    const rId = currentRoute.replace('/cooking-mode/', '').replace('/cooking-mode', '') || 'biryani';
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

  const isAdminRoute = currentRoute.startsWith(ADMIN_BASE_ROUTE) || currentRoute.startsWith('/admin');

  return (
    <div className={`min-h-screen flex flex-col w-full max-w-full overflow-x-hidden ${isAdminRoute ? '' : 'bg-brand-bg dark:bg-brand-darkBg text-brand-charcoal dark:text-neutral-100'} transition-colors font-sans`}>
      {/* Protect Hidden Admin Portal globally from indexing */}
      {isAdminRoute && <SEOHead title="Zaayka Control Portal" noindex={true} />}
      
      {/* 100% Guaranteed Global DOM Auto-Translator (Powered by Gemini API) */}
      <GlobalTranslator />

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
      <main className={`flex-1 w-full ${
        isAdminRoute 
          ? '' 
          : currentRoute.startsWith('/recipe/')
            ? 'max-w-7xl mx-auto px-0 sm:px-4 lg:px-8 py-0 sm:py-6 lg:py-8 pb-32 lg:pb-12 box-border'
            : 'max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 lg:py-10 pb-24 lg:pb-0 box-border'
      }`}>
        <Suspense fallback={<LightweightLoader />}>
          {renderRouteContent()}
        </Suspense>
      </main>

      {/* Cookie Consent Banner */}
      {!isAdminRoute && <CookieConsent />}

      {/* 1-Tap Android & iOS PWA App Install Prompt */}
      {!isAdminRoute && <PWAInstallPrompt />}

      {/* Professional Google AdSense-Ready Footer */}
      {!isAdminRoute && (
        <Footer 
          onNavigate={navigate} 
        />
      )}

      {/* Native Android Mobile Bottom Navigation Bar (Hidden on Desktop & Recipe Detail) */}
      {!isAdminRoute && !currentRoute.startsWith('/recipe/') && (
        <MobileBottomNav
          currentRoute={currentRoute}
          navigate={navigate}
          onOpenSearch={() => setSearchModalOpen(true)}
        />
      )}

      {/* Search Modal */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectRecipe={handleSelectRecipe}
      />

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
