import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { clampText, DEFAULT_OG_IMAGE, HOMEPAGE_METADATA } from '../utils/seoMetadata';

// Standardized Primary Canonical Domain
const SITE_URL = 'https://www.zaayka.in';

/**
 * Resolves a pristine canonical URL standardized to https://www.zaayka.in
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
  const { enUrl, hiUrl, basePath } = getAlternateUrls(explicitCanonical);
  const isHi = lang === 'hi' || (typeof explicitCanonical === 'string' && (explicitCanonical === '/hi' || explicitCanonical.startsWith('/hi/')));
  return isHi ? hiUrl : enUrl;
}

/**
 * 100% Safe, Zero-Dependency SEO Head Manager for Zaayka (https://www.zaayka.in)
 * Guarantees zero snippet truncation across Google mobile & desktop:
 * - Titles strictly under 58 characters
 * - Descriptions strictly under 128 characters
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
  breadcrumbs = null
}) {
  const { currentLang } = useLanguage() || {};

  useEffect(() => {
    try {
      // 1. Dynamic Title (Strictly <= 58 characters for zero mobile snippet truncation)
      let safeTitle = (title && typeof title === 'string') ? title.trim() : HOMEPAGE_METADATA.en.title;
      if (!safeTitle.includes('Zaayka')) {
        const appended = `${safeTitle} | Zaayka`;
        safeTitle = appended.length <= 58 ? appended : safeTitle;
      }
      const formattedTitle = clampText(safeTitle, 58);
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

      // 2. Meta Description (Strictly <= 128 characters for mobile search results)
      const safeDesc = (description && typeof description === 'string') ? description.trim() : HOMEPAGE_METADATA.en.description;
      const formattedDescription = clampText(safeDesc, 128);
      setMetaTag('name', 'description', formattedDescription);

      // Ensure mobile-friendly responsive viewport without restrictive zoom disabling
      const vp = document.querySelector('meta[name="viewport"]');
      if (vp && (vp.content.includes('user-scalable=no') || vp.content.includes('maximum-scale'))) {
        vp.setAttribute('content', 'width=device-width, initial-scale=1.0');
      }

      // 3. Robots Meta Tag (max-image-preview:large allows Google to display large food thumbnails)
      const isNoIndex = noindex || 
        (typeof window !== 'undefined' && 
          (window.location.hash?.includes('zaayka-control-786') || 
           window.location.pathname?.includes('zaayka-control-786') ||
           window.location.hash?.includes('/admin') ||
           window.location.pathname?.includes('/admin')));
      
      if (isNoIndex) {
        setMetaTag('name', 'robots', 'noindex, nofollow');
      } else {
        setMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
      }

      // 4. Strict Self-Referencing Canonical Tag
      const resolvedCanonical = resolveCanonicalUrl(canonical, currentLang);
      let canonicalTag = document.querySelector('link[rel="canonical"]');
      if (!isNoIndex) {
        if (!canonicalTag) {
          canonicalTag = document.createElement('link');
          canonicalTag.setAttribute('rel', 'canonical');
          document.head.appendChild(canonicalTag);
        }
        canonicalTag.setAttribute('href', resolvedCanonical);
      } else if (canonicalTag && typeof window !== 'undefined' && (window.location.pathname.includes('admin') || window.location.hash.includes('admin'))) {
        canonicalTag.remove();
      }

      // 5. Reciprocal Hreflang Link Annotations (en, hi, x-default)
      const { enUrl, hiUrl, xDefaultUrl } = getAlternateUrls(canonical);
      const setLinkTag = (rel, hreflang, href) => {
        try {
          let el = document.querySelector(`link[rel="${rel}"][hreflang="${hreflang}"]`);
          if (!el) {
            el = document.createElement('link');
            el.setAttribute('rel', rel);
            el.setAttribute('hreflang', hreflang);
            document.head.appendChild(el);
          }
          el.setAttribute('href', href);
        } catch (_) {}
      };

      setLinkTag('alternate', 'en', enUrl);
      setLinkTag('alternate', 'hi', hiUrl);
      setLinkTag('alternate', 'x-default', xDefaultUrl);

      // Safe image URL (Standardized to 1200x630 ratio asset)
      const safeImage = (ogImage && typeof ogImage === 'string') ? ogImage : DEFAULT_OG_IMAGE;
      const resolvedImage = safeImage.startsWith('http') ? safeImage : `${SITE_URL}${safeImage.startsWith('/') ? '' : '/'}${safeImage}`;

      // 5. Open Graph Meta Tags (WhatsApp, Facebook, LinkedIn, iMessage)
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

      // If article (recipe), add rich article metadata
      if (ogType === 'article') {
        setMetaTag('property', 'article:publisher', SITE_URL);
        setMetaTag('property', 'article:section', 'Indian Recipes');
        setMetaTag('property', 'article:tag', 'Indian Food, Recipe, Cooking');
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
      const organizationSchema = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Zaayka',
        url: SITE_URL,
        logo: `${SITE_URL}/zaayka-logo.png`,
        email: 'help@zaayka.in',
        founder: {
          '@type': 'Person',
          name: 'Shahroz Khan'
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Ward No. 17, Near Majar Shareef, Kakrala',
          addressLocality: 'Budaun',
          addressRegion: 'Uttar Pradesh',
          postalCode: '243637',
          addressCountry: 'IN'
        }
      };

      // BreadcrumbList Schema with Clean Non-Hash URLs
      let breadcrumbSchema = null;
      if (breadcrumbs && Array.isArray(breadcrumbs) && breadcrumbs.length > 0) {
        breadcrumbSchema = {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((crumb, idx) => {
            const rawItem = crumb?.item || '/';
            const cleanItem = resolveCanonicalUrl(rawItem);
            return {
              '@type': 'ListItem',
              position: idx + 1,
              name: crumb?.name || 'Page',
              item: cleanItem
            };
          })
        };
      }

      // Build schemas array to inject
      const allSchemas = [];
      if (breadcrumbSchema) allSchemas.push(breadcrumbSchema);
      if (schema) {
        if (Array.isArray(schema)) {
          allSchemas.push(...schema.filter(Boolean));
        } else {
          allSchemas.push(schema);
        }
      }
      // Ensure Organization entity is included
      const hasOrg = allSchemas.some(s => s?.['@type'] === 'Organization');
      if (!hasOrg) {
        allSchemas.push(organizationSchema);
      }

      // Remove any previously injected schema scripts by this component
      const oldScripts = document.querySelectorAll('script[data-zaayka-seo]');
      oldScripts.forEach(el => el.remove());

      // Inject all schemas safely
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
  }, [title, description, canonical, ogImage, ogType, noindex, schema, breadcrumbs, currentLang]);

  return null;
}
