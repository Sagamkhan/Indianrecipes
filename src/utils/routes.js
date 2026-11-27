/**
 * Route normalization, language detection, and resolution utility for Zaayka (zaayka.in)
 * Supports both HTML5 path routing (/recipe/aloo-gobhi-matar) and hash routing (#/recipe/aloo-gobhi-matar),
 * as well as dedicated Hindi routes (/hi/recipe/aloo-gobhi-matar) and permalinks.
 */

export function getRouteLanguage(rawPath) {
  if (!rawPath || typeof rawPath !== 'string') return 'en';
  const clean = rawPath.replace(/^#\/?/, '/').split('?')[0].split('#')[0].trim();
  if (clean === '/hi' || clean.startsWith('/hi/')) {
    return 'hi';
  }
  return 'en';
}

export function stripLangPrefix(rawPath) {
  if (!rawPath || typeof rawPath !== 'string') return '/';
  let clean = rawPath.replace(/^#\/?/, '/').split('?')[0].split('#')[0].trim();
  if (clean === '/hi') return '/';
  if (clean.startsWith('/hi/')) {
    clean = clean.slice(3);
  }
  if (!clean.startsWith('/')) clean = '/' + clean;
  return clean || '/';
}

export function addLangPrefix(rawPath, lang = 'en') {
  const base = stripLangPrefix(rawPath);
  if (lang === 'hi') {
    return base === '/' ? '/hi' : `/hi${base}`;
  }
  return base;
}

export function normalizeRoute(rawPath) {
  if (!rawPath || typeof rawPath !== 'string') return '/';
  
  const lang = getRouteLanguage(rawPath);
  let clean = stripLangPrefix(rawPath);
  
  // Strip trailing slashes except for root
  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.slice(0, -1);
  }
  
  if (!clean.startsWith('/')) {
    clean = '/' + clean;
  }
  
  // Universal aliases & Canonical Permalinks
  if (clean === '/today' || clean === '/aaj-ki-recipe') clean = '/';
  else if (clean === '/fridge' || clean === '/kitchen' || clean === '/kitchen-pantry' || clean === '/pantry') clean = '/pantry/recipes-by-ingredients';
  else if (clean === '/festivals-calendar') clean = '/festivals';
  else if (clean === '/favorites') clean = '/family-favorites';
  else if (clean === '/privacy') clean = '/privacy-policy';
  else if (clean === '/about-us') clean = '/about';
  else if (clean === '/contact') clean = '/contact-us';
  else if (clean === '/terms') clean = '/terms-and-conditions';
  else if (clean === '/editorial') clean = '/editorial-policy';
  else if (clean === '/all-recipes') clean = '/recipes';
  else if (clean === '/home') clean = '/';
  else if (clean === '/profile') clean = '/history';
  
  return addLangPrefix(clean, lang);
}

export function getActiveRoute() {
  if (typeof window === 'undefined') return '/';
  
  // Direct Hindi route loads (/hi/*) take immediate top priority
  if (window.location.pathname && (window.location.pathname === '/hi' || window.location.pathname.startsWith('/hi/'))) {
    return normalizeRoute(window.location.pathname);
  }

  if (window.location.hash) {
    const fromHash = normalizeRoute(window.location.hash);
    if (fromHash && fromHash !== '/') return fromHash;
  }
  
  if (window.location.pathname && window.location.pathname !== '/') {
    return normalizeRoute(window.location.pathname);
  }
  
  return '/';
}
