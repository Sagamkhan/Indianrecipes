const prefetchedKeys = new Set();

const ROUTE_PREFETCHERS = {
  homeLower: () => import('../components/HomeLowerSections'),
  recipeDetail: () => import('../pages/RecipeDetailPage'),
  recipesList: () => import('../pages/RecipesListPage'),
  categories: () => import('../pages/CategoriesPage'),
  categoryDetail: () => import('../pages/CategoryDetailPage'),
  pantry: () => import('../pages/KitchenPantryPage'),
  festivals: () => import('../pages/FestivalCalendarPage'),
  festivalDetail: () => import('../pages/FestivalDetailPage'),
  favorites: () => import('../pages/FamilyPreferencesPage'),
  history: () => import('../pages/ProfilePage'),
  searchModal: () => import('../components/SearchModal'),
};

function triggerPrefetch(key) {
  if (!key || prefetchedKeys.has(key)) return;
  const loader = ROUTE_PREFETCHERS[key];
  if (!loader) return;
  prefetchedKeys.add(key);
  try {
    Promise.resolve(loader()).catch(() => {
      prefetchedKeys.delete(key);
    });
  } catch {
    prefetchedKeys.delete(key);
  }
}

/**
 * Prefetch a specific route chunk based on its href/path so clicks resolve instantaneously.
 */
export function prefetchRouteForPath(rawPath) {
  if (!rawPath || typeof rawPath !== 'string') return;
  const path = rawPath.replace(/^#/, '').replace(/^\/hi(?=\/|$)/, '') || '/';

  if (path.startsWith('/recipe/')) triggerPrefetch('recipeDetail');
  else if (path.startsWith('/recipes')) triggerPrefetch('recipesList');
  else if (path.startsWith('/categories')) triggerPrefetch('categories');
  else if (path.startsWith('/category/')) triggerPrefetch('categoryDetail');
  else if (path.startsWith('/pantry') || path.startsWith('/fridge')) triggerPrefetch('pantry');
  else if (path === '/festivals') triggerPrefetch('festivals');
  else if (path.startsWith('/festival/')) triggerPrefetch('festivalDetail');
  else if (path.startsWith('/family-favorites')) triggerPrefetch('favorites');
  else if (path.startsWith('/history') || path.startsWith('/profile')) triggerPrefetch('history');
}

/**
 * Warm up the highest-traffic chunks during browser idle time after initial render
 * so navigation clicks feel instantaneous without slowing initial LCP.
 */
export function warmCoreChunksOnIdle() {
  if (typeof window === 'undefined') return () => {};
  const runWarmup = () => {
    triggerPrefetch('homeLower');
    triggerPrefetch('recipeDetail');
    triggerPrefetch('recipesList');
    triggerPrefetch('categoryDetail');
    triggerPrefetch('searchModal');
  };

  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(runWarmup, { timeout: 2200 });
    return () => window.cancelIdleCallback(id);
  }
  const timer = setTimeout(runWarmup, 900);
  return () => clearTimeout(timer);
}
