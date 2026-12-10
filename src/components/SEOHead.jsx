import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { clampText, DEFAULT_OG_IMAGE, HOMEPAGE_METADATA } from '../utils/seoMetadata';
import { getZaaykaOrganization } from '../utils/recipeJsonLd';

// Standardized Primary Canonical Domain
const SITE_URL = 'https://www.zaayka.in';

/**
 * Resolves clean base path (stripped of /hi and hash/query params)
 */
export function getAlternateUrls(explicitPath) {
  let pathStr = explicitPath;
  if (!pathStr && typeof window !== 'undefined') {
    if (window.location.hash && window.location.hash.startsWith('#/')) {
      pathStr = window.location.hash.replace(/^#/, '');
    } else {
      pathStr = window.location.pathname || '/';
    }
  }

  let clean = String(pathStr || '/').trim();
  clean = clean.replace(/^https?:\/\/(www\.)?zaayka\.in/i, '');
  clean = clean.replace(/^#\/?/, '/').replace(/^\/#\/?/, '/');
  clean = clean.split('?')[0].split('#')[0].trim();

  // Strip /hi or /hi/ prefix to get root path
  let basePath = clean;
  if (basePath === '/hi') {
    basePath = '/';
  } else if (basePath.startsWith('/hi/')) {
    basePath = basePath.slice(3);
  }
  if (!basePath.startsWith('/')) basePath = '/' + basePath;
  if (basePath.length > 1 && basePath.endsWith('/')) basePath = basePath.slice(0, -1);
  if (!basePath) basePath = '/';

  const enUrl = `${SITE_URL}${basePath === '/' ? '/' : basePath}`;
  const hiUrl = `${SITE_URL}/hi${basePath === '/' ? '' : basePath}`;
  const xDefaultUrl = enUrl;

  return { enUrl, hiUrl, xDefaultUrl, basePath };
}

/**
 * Resolves a pristine canonical URL standardized to https://www.zaayka.in
 * Self-references the active language (English vs Hindi)
 */
export function resolveCanonicalUrl(explicitCanonical, lang = 'en') {
  const { enUrl, hiUrl } = getAlternateUrls(explicitCanonical);
  const isHi = lang === 'hi' || (typeof explicitCanonical === 'string' && (explicitCanonical === '/hi' || explicitCanonical.startsWith('/hi/')));
  return isHi ? hiUrl : enUrl;
}

/**
 * 100% Safe, Zero-Dependency SEO Head Manager for Zaayka (https://www.zaayka.in)
 * Guarantees zero snippet truncation across Google mobile & desktop:
 * - Titles strictly under 60 characters
 * - Descriptions up to 160 characters (recipe pages target 150–160)
 * - Rich Open Graph (1200x630) & Twitter summary_large_image cards
 * - Search engine large thumbnail directive: max-image-preview:large
 */
export default function SEOHead({
  title = HOMEPAGE_METADATA.en.title,
  description = HOMEPAGE_METADATA.en.description,
  canonical,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  noindex = false,
  schema = null,
  breadcrumbs = null,
  publishedTime = null,
  modifiedTime = null,
  preloadImage = null,
  preloadImageSrcSet = null,
  preloadImageSizes = null
}) {
  const { currentLang } = useLanguage() || {};

  useEffect(() => {
    try {
      // 1. Dynamic Title (Strictly < 60 characters for zero mobile snippet truncation)
      document.documentElement.lang = currentLang === 'hi' ? 'hi' : 'en';
      let safeTitle = (title && typeof title === 'string') ? title.trim() : HOMEPAGE_METADATA.en.title;
      if (!safeTitle.includes('Zaayka')) {
        const appended = `${safeTitle} | Zaayka`;
        safeTitle = appended.length <= 59 ? appended : safeTitle;
      }
      const formattedTitle = clampText(safeTitle, 59);
      document.title = formattedTitle;

      // Helper to get or create a meta tag
      const setMetaTag = (attrName, attrValue, content) => {
        try {
          let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
          if (!element) {
            element = document.createElement('meta');
            element.setAttribute(attrName, attrValue);
            document.head.appendChild(element);
          }
          element.setAttribute('content', content || '');
        } catch (_) {}
      };

      // 2. Meta Description (recipe pages target 150–160; cap prevents runaway copy)
      const safeDesc = (description && typeof description === 'string') ? description.trim() : HOMEPAGE_METADATA.en.description;
      const formattedDescription = clampText(safeDesc, 160);
      setMetaTag('name', 'description', formattedDescription);

      // Ensure mobile-friendly responsive viewport without restrictive zoom disabling
      const vp = document.querySelector('meta[name="viewport"]');
      if (vp && (vp.content.includes('user-scalable=no') || vp.content.includes('maximum-scale'))) {
        vp.setAttribute('content', 'width=device-width, initial-scale=1.0, viewport-fit=cover');
      }

      // 3. Robots Meta Tag (Server-rendered on SSG; client only restricts private/admin/search-result variants)
      const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search || '') : null;
      const hasQueryQ = searchParams ? (searchParams.has('q') || searchParams.has('search')) : false;
      const isNoIndex = noindex || hasQueryQ ||
        (typeof window !== 'undefined' && 
          (window.location.hash?.includes('zaayka-control-786') || 
           window.location.pathname?.includes('zaayka-control-786') ||
           window.location.hash?.includes('/admin') ||
           window.location.pathname?.includes('/admin')));
      
      // Always reset robots so navigating from a private/admin page never leaves a stale noindex
      setMetaTag(
        'name',
        'robots',
        isNoIndex
          ? 'noindex, nofollow'
          : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      );

      const resolvedCanonical = resolveCanonicalUrl(canonical, currentLang);
      const { enUrl, hiUrl, xDefaultUrl } = getAlternateUrls(canonical);

      // Canonical + hreflang are always reconciled on SPA navigation.
      // Private/noindex routes drop any stale canonical inherited from the static shell.
      if (typeof document !== 'undefined') {
        if (isNoIndex) {
          ['link[rel="canonical"]', 'link[rel="alternate"][hreflang]'].forEach(selector => {
            try { document.querySelectorAll(selector).forEach(el => el.remove()); } catch (_) {}
          });
        } else {
          const setHeadLink = (selector, attrs, targetHref) => {
            try {
              let link = document.querySelector(selector);
              const currentHref = link?.getAttribute('href') || '';
              if (currentHref === targetHref) return;
              if (!link) {
                link = document.createElement('link');
                Object.entries(attrs).forEach(([k, v]) => link.setAttribute(k, v));
                document.head.appendChild(link);
              }
              link.setAttribute('href', targetHref);
            } catch (_) {}
          };
          setHeadLink('link[rel="canonical"]', { rel: 'canonical' }, resolvedCanonical);
          setHeadLink('link[rel="alternate"][hreflang="en-IN"]', { rel: 'alternate', hreflang: 'en-IN' }, enUrl);
          setHeadLink('link[rel="alternate"][hreflang="hi-IN"]', { rel: 'alternate', hreflang: 'hi-IN' }, hiUrl);
          setHeadLink('link[rel="alternate"][hreflang="x-default"]', { rel: 'alternate', hreflang: 'x-default' }, xDefaultUrl);
        }

        // Dynamic Hero LCP Image Preload (skip if SSR preload already matches)
        const existingPreload = document.querySelector('link[data-zaayka-preload="hero"]');
        if (preloadImage && !isNoIndex) {
          const prevHref = existingPreload?.getAttribute('href') || '';
          if (!existingPreload || prevHref !== preloadImage) {
            if (existingPreload) existingPreload.remove();
            const preloadEl = document.createElement('link');
            preloadEl.setAttribute('rel', 'preload');
            preloadEl.setAttribute('as', 'image');
            preloadEl.setAttribute('href', preloadImage);
            if (preloadImageSrcSet) preloadEl.setAttribute('imagesrcset', preloadImageSrcSet);
            if (preloadImageSizes) preloadEl.setAttribute('imagesizes', preloadImageSizes);
            preloadEl.setAttribute('fetchpriority', 'high');
            preloadEl.setAttribute('data-zaayka-preload', 'hero');
            document.head.appendChild(preloadEl);
          }
        } else if (existingPreload) {
          existingPreload.remove();
        }
      }

      // Safe image URL (Standardized to 1200x630 ratio asset)
      const safeImage = (ogImage && typeof ogImage === 'string') ? ogImage : DEFAULT_OG_IMAGE;
      const resolvedImage = safeImage.startsWith('http') ? safeImage : `${SITE_URL}${safeImage.startsWith('/') ? '' : '/'}${safeImage}`;

      // 4. Open Graph Meta Tags (WhatsApp, Facebook, LinkedIn, iMessage)
      setMetaTag('property', 'og:title', formattedTitle);
      setMetaTag('property', 'og:description', formattedDescription);
      setMetaTag('property', 'og:image', resolvedImage);
      setMetaTag('property', 'og:image:secure_url', resolvedImage);
      setMetaTag('property', 'og:image:width', '1200');
      setMetaTag('property', 'og:image:height', '630');
      setMetaTag('property', 'og:image:alt', formattedTitle);
      setMetaTag('property', 'og:url', resolvedCanonical);
      setMetaTag('property', 'og:type', ogType || 'website');
      setMetaTag('property', 'og:site_name', 'Zaayka');
      setMetaTag('property', 'og:locale', currentLang === 'hi' ? 'hi_IN' : 'en_IN');
      setMetaTag('property', 'og:locale:alternate', currentLang === 'hi' ? 'en_IN' : 'hi_IN');

      // If article (recipe), add rich article metadata
      if (ogType === 'article') {
        setMetaTag('property', 'article:publisher', SITE_URL);
        setMetaTag('property', 'article:section', 'Indian Recipes');
        setMetaTag('property', 'article:tag', 'Indian Food, Recipe, Cooking');
        if (publishedTime) setMetaTag('property', 'article:published_time', publishedTime);
        if (modifiedTime) setMetaTag('property', 'article:modified_time', modifiedTime);
      }

      // 6. Twitter Card Meta Tags (X Previews)
      setMetaTag('name', 'twitter:card', 'summary_large_image');
      setMetaTag('name', 'twitter:title', formattedTitle);
      setMetaTag('name', 'twitter:description', formattedDescription);
      setMetaTag('name', 'twitter:image', resolvedImage);
      setMetaTag('name', 'twitter:image:alt', formattedTitle);

      // 7. Dynamic <html> lang attribute
      document.documentElement.lang = currentLang || 'en';

      // 8. JSON-LD Structured Data Schema
      // Organization entity lives in src/utils/recipeJsonLd.js (single source of truth).

      // BreadcrumbList Schema with Clean Non-Hash URLs
      let breadcrumbSchema = null;
      if (breadcrumbs && Array.isArray(breadcrumbs) && breadcrumbs.length > 0) {
        breadcrumbSchema = {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((crumb, idx) => {
            const rawItem = crumb?.item || '/';
            const cleanItem = resolveCanonicalUrl(rawItem, currentLang);
            return {
              '@type': 'ListItem',
              position: idx + 1,
              name: crumb?.name || 'Page',
              item: cleanItem
            };
          })
        };
      }

      // 8. JSON-LD Structured Data Schema & Hydration Deduplication
      const ssrScripts = Array.from(
        document.querySelectorAll('script[type="application/ld+json"]:not([data-zaayka-seo])')
      );

      // Inspect SSR scripts to check if they belong to current canonical route and what types are declared
      let ssrMatchesCurrentRoute = false;
      const ssrDeclaredTypes = new Set();

      for (const el of ssrScripts) {
        const text = (el.textContent || '').trim();
        if (!text) continue;

        try {
          const parsed = JSON.parse(text);
          const list = Array.isArray(parsed) 
            ? parsed 
            : (parsed?.['@graph'] ? parsed['@graph'] : [parsed]);

          for (const item of list) {
            if (!item) continue;
            const t = item['@type'];
            if (t) {
              if (Array.isArray(t)) t.forEach(typeStr => ssrDeclaredTypes.add(typeStr));
              else ssrDeclaredTypes.add(t);
            }
            const itemUrl = item.url || item['@id'] ||
              (typeof item.mainEntityOfPage === 'string'
                ? item.mainEntityOfPage
                : item.mainEntityOfPage?.['@id']);
            if (typeof itemUrl === 'string') {
              const cleanItemUrl = itemUrl.split('#')[0].replace(/\/+$/, '');
              const cleanCanonical = resolvedCanonical.replace(/\/+$/, '');
              if (cleanItemUrl === cleanCanonical || (cleanCanonical === SITE_URL && (cleanItemUrl === SITE_URL || cleanItemUrl === ''))) {
                ssrMatchesCurrentRoute = true;
              }
            }
          }
        } catch (_) {
          if (text.includes(resolvedCanonical)) {
            ssrMatchesCurrentRoute = true;
          }
          if (text.includes('"@type":"Recipe"') || text.includes('"@type": "Recipe"')) ssrDeclaredTypes.add('Recipe');
          if (text.includes('"@type":"FAQPage"') || text.includes('"@type": "FAQPage"')) ssrDeclaredTypes.add('FAQPage');
          if (text.includes('"@type":"BreadcrumbList"') || text.includes('"@type": "BreadcrumbList"')) ssrDeclaredTypes.add('BreadcrumbList');
          if (text.includes('"@type":"Organization"') || text.includes('"@type": "Organization"')) ssrDeclaredTypes.add('Organization');
          if (text.includes('"@type":"WebSite"') || text.includes('"@type": "WebSite"')) ssrDeclaredTypes.add('WebSite');
          if (text.includes('"@type":"WebApplication"') || text.includes('"@type": "WebApplication"')) ssrDeclaredTypes.add('WebApplication');
        }
      }

      // If SSR script belongs to a different route after client-side SPA navigation, remove stale SSR script
      if (ssrScripts.length > 0 && !ssrMatchesCurrentRoute) {
        ssrScripts.forEach(el => el.remove());
        ssrDeclaredTypes.clear();
      }

      // Build schemas array to inject (skip types already declared in matching SSR script to eliminate duplicates)
      const allSchemas = [];
      if (breadcrumbSchema && !ssrDeclaredTypes.has('BreadcrumbList')) {
        allSchemas.push(breadcrumbSchema);
      }

      if (schema) {
        const items = Array.isArray(schema) ? schema.filter(Boolean) : [schema];
        for (const item of items) {
          const itemType = item?.['@type'];
          if (itemType && ssrDeclaredTypes.has(itemType)) {
            continue;
          }
          allSchemas.push(item);
        }
      }

      // Only add Organization fallback if no Organization entity exists in SSR HTML or current schemas
      const hasOrg = ssrDeclaredTypes.has('Organization') || allSchemas.some(s => s?.['@type'] === 'Organization');
      if (!hasOrg) {
        allSchemas.push(getZaaykaOrganization());
      }

      // Remove any previously injected schema scripts by this component
      const oldScripts = document.querySelectorAll('script[data-zaayka-seo]');
      oldScripts.forEach(el => el.remove());

      // Inject remaining non-SSR schemas safely
      allSchemas.forEach((sch, index) => {
        try {
          if (!sch) return;
          const script = document.createElement('script');
          script.type = 'application/ld+json';
          script.setAttribute('data-zaayka-seo', `schema-${index}`);
          script.text = JSON.stringify(sch);
          document.head.appendChild(script);
        } catch (_) {}
      });
    } catch (err) {
      console.warn('SEOHead update error caught safely:', err);
    }
  }, [title, description, canonical, ogImage, ogType, noindex, schema, breadcrumbs, currentLang, publishedTime, modifiedTime]);

  return null;
}
