import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const SITE_URL = 'https://zaayka.in';
const DEFAULT_IMAGE = `${SITE_URL}/zaayka-logo.png`;

/**
 * 100% Safe, Zero-Dependency SEO Head Manager for Zaayka (zaayka.in)
 * Updates document.title, meta tags, canonical link, and JSON-LD structured schemas natively.
 * Fully guarded with try/catch and optional chaining to prevent runtime crashes.
 */
export default function SEOHead({
  title = 'Zaayka — Authentic Indian Recipes, Step-by-Step Cooking & Cost',
  description = 'Explore authentic Indian recipes with live cooking timers, ingredient cost calculators, and step-by-step guides for Biryani, Paneer, Curries, and Sweets.',
  canonical,
  ogImage = DEFAULT_IMAGE,
  ogType = 'website',
  noindex = false,
  schema = null,
  breadcrumbs = null
}) {
  const { currentLang } = useLanguage() || {};

  useEffect(() => {
    try {
      // 1. Dynamic Title
      const safeTitle = (title && typeof title === 'string') ? title : 'Zaayka — Authentic Indian Recipes';
      const formattedTitle = safeTitle.includes('Zaayka') ? safeTitle : `${safeTitle} | Zaayka`;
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

      // 2. Meta Description
      setMetaTag('name', 'description', description || '');

      // 3. Robots Meta Tag (Strictly Protect Hidden Admin)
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

      // 4. Canonical Link Tag (Always 100% Clean URL without Hash Fragment)
      let cleanPath = canonical || (typeof window !== 'undefined' ? (window.location.hash || window.location.pathname || '/') : '/');
      cleanPath = String(cleanPath).replace(/^#\/?/, '/').replace(/^\/#\/?/, '/');
      if (!cleanPath.startsWith('/') && !cleanPath.startsWith('http')) cleanPath = '/' + cleanPath;
      const resolvedCanonical = cleanPath.startsWith('http') ? cleanPath : `${SITE_URL}${cleanPath}`;
      
      let canonicalTag = document.querySelector('link[rel="canonical"]');
      if (!canonicalTag) {
        canonicalTag = document.createElement('link');
        canonicalTag.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalTag);
      }
      canonicalTag.setAttribute('href', resolvedCanonical);

      // Safe image URL
      const safeImage = (ogImage && typeof ogImage === 'string') ? ogImage : DEFAULT_IMAGE;
      const resolvedImage = safeImage.startsWith('http') ? safeImage : `${SITE_URL}${safeImage.startsWith('/') ? '' : '/'}${safeImage}`;

      // 5. Open Graph Meta Tags
      setMetaTag('property', 'og:title', formattedTitle);
      setMetaTag('property', 'og:description', description || '');
      setMetaTag('property', 'og:image', resolvedImage);
      setMetaTag('property', 'og:url', resolvedCanonical);
      setMetaTag('property', 'og:type', ogType || 'website');
      setMetaTag('property', 'og:site_name', 'Zaayka');

      // 6. Twitter Card Meta Tags
      setMetaTag('name', 'twitter:card', 'summary_large_image');
      setMetaTag('name', 'twitter:title', formattedTitle);
      setMetaTag('name', 'twitter:description', description || '');
      setMetaTag('name', 'twitter:image', resolvedImage);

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

      // BreadcrumbList Schema
      let breadcrumbSchema = null;
      if (breadcrumbs && Array.isArray(breadcrumbs) && breadcrumbs.length > 0) {
        breadcrumbSchema = {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((crumb, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: crumb?.name || 'Page',
            item: (crumb?.item && String(crumb.item).startsWith('http')) ? crumb.item : `${SITE_URL}${crumb?.item || '/'}`
          }))
        };
      }

      // Build schemas array to inject
      const allSchemas = [organizationSchema];
      if (breadcrumbSchema) allSchemas.push(breadcrumbSchema);
      if (schema) {
        if (Array.isArray(schema)) {
          allSchemas.push(...schema.filter(Boolean));
        } else {
          allSchemas.push(schema);
        }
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
