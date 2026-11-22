/**
 * Route normalization and detection utility for Zaayka (zaayka.in)
 * Supports both hash routing (#/recipes) and HTML5 path routing (/recipes).
 */

export function normalizeRoute(rawPath) {
  if (!rawPath || typeof rawPath !== 'string') return '/';
  
  // Strip leading hash fragments (#/, #recipes, #)
  let clean = rawPath.replace(/^#\/?/, '/');
  
  // Strip query string and secondary hashes
  clean = clean.split('?')[0].split('#')[0].trim();
  
  // Strip trailing slashes except for root
  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.slice(0, -1);
  }
  
  if (!clean.startsWith('/')) {
    clean = '/' + clean;
  }
  
  // Universal aliases
  if (clean === '/today' || clean === '/aaj-ki-recipe') return '/';
  if (clean === '/kitchen' || clean === '/kitchen-pantry') return '/fridge';
  if (clean === '/festivals-calendar') return '/festivals';
  if (clean === '/favorites') return '/family-favorites';
  if (clean === '/pantry') return '/fridge';
  if (clean === '/privacy') return '/privacy-policy';
  if (clean === '/terms-and-conditions') return '/terms';
  if (clean === '/all-recipes') return '/recipes';
  if (clean === '/home') return '/';
  if (clean === '/profile') return '/history';
  
  return clean || '/';
}

export function getActiveRoute() {
  if (typeof window === 'undefined') return '/';
  
  if (window.location.hash) {
    const fromHash = normalizeRoute(window.location.hash);
    if (fromHash && fromHash !== '/') return fromHash;
  }
  
  if (window.location.pathname && window.location.pathname !== '/') {
    return normalizeRoute(window.location.pathname);
  }
  
  return '/';
}
