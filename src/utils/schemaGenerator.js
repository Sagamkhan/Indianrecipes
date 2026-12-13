/**
 * Schema.org Structured Data (JSON-LD) Generator for Zaayka (https://www.zaayka.in)
 * Adheres 100% to Google Search Central Rich Results Guidelines:
 * - Recipe Rich Result: Cooking times, ingredients, HowToSteps, nutrition, ratings
 * - FAQPage Rich Result: 100% parity with visible accordion content
 * - WebSite Rich Result: Sitelinks Searchbox
 * - BreadcrumbList: Multi-level hierarchy
 * - Organization: Entity signals & E-E-A-T
 */

import { buildRecipeJsonLd, getZaaykaOrganization } from './recipeJsonLd.js';
import { RECIPE_COUNT } from '../data/initialRecipes.js';

const BASE_URL = 'https://www.zaayka.in';
const DEFAULT_IMAGE = `${BASE_URL}/zaayka-logo.webp`;

/**
 * Ensures an image URL is a valid, full absolute URL (https://...)
 */
export function toAbsoluteImageUrl(url) {
  if (!url || typeof url !== 'string') return DEFAULT_IMAGE;
  const trimmed = url.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `${BASE_URL}${trimmed.startsWith('/') ? '' : '/'}${trimmed}`;
}

/**
 * Generate 3 Google-recommended aspect ratios (16x9, 4x3, 1x1) for dish photography
 */
export function getRecipeImageUrls(imageUrl) {
  if (!imageUrl || typeof imageUrl !== 'string') {
    return [DEFAULT_IMAGE];
  }

  const fullUrl = imageUrl.startsWith('http') ? imageUrl : `${BASE_URL}${imageUrl.startsWith('/') ? '' : '/'}${imageUrl}`;

  if (fullUrl.includes('images.unsplash.com')) {
    const clean = fullUrl.split('?')[0];
    return [
      `${clean}?w=1200&h=675&auto=format&fit=crop&q=85`,  // 16x9
      `${clean}?w=1200&h=900&auto=format&fit=crop&q=85`,  // 4x3
      `${clean}?w=1200&h=1200&auto=format&fit=crop&q=85`  // 1x1
    ];
  }

  return [fullUrl];
}

/**
 * 1. Comprehensive Schema.org/Recipe JSON-LD Generator
 */
export function generateRecipeJsonLd(recipe, options = {}) {
  return buildRecipeJsonLd(recipe, options.lang || "en", {
    servings: options.servings,
    servingsMultiplier: options.servingsMultiplier,
    name: options.name,
    approvedReviews: options.approvedReviews
  });
}

/**
 * 2. Dynamic FAQPage JSON-LD Generator
 */
export function generateFaqPageJsonLd(faqs, lang = 'en') {
  if (!Array.isArray(faqs) || faqs.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang === 'hi' ? 'hi' : 'en',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question || faq.q || '',
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer || faq.a || ''
      }
    })).filter(f => f.name && f.acceptedAnswer.text)
  };
}

/**
 * 3. WebSite JSON-LD Generator (Sitelinks Searchbox)
 */
export function generateWebSiteJsonLd(lang = 'en') {
  const isHi = lang === 'hi';
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: isHi ? 'ज़ायका' : 'Zaayka',
    alternateName: isHi ? ['Zaayka', 'ज़ायका रेसिपीज'] : ['Zaayka Recipes', 'Zaayka PWA', 'ज़ायका'],
    url: isHi ? `${BASE_URL}/hi` : `${BASE_URL}/`,
    description: isHi 
      ? `${RECIPE_COUNT} भारतीय रेसिपी खोजें लाइव कुकिंग टाइमर, बजट कैलकुलेटर और फ्रिज इंग्रेडिएंट्स के साथ।`
      : `${RECIPE_COUNT} authentic Indian recipes with live cooking timers, cost calculator & smart fridge finder.`,
    inLanguage: isHi ? 'hi' : 'en',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: isHi ? `${BASE_URL}/hi/recipes?q={search_term_string}` : `${BASE_URL}/recipes?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  };
}

/**
 * 3.5. WebApplication JSON-LD Generator (Indian Fridge & Pantry Ingredient Matcher)
 */
export function generateWebApplicationJsonLd(lang = 'en') {
  const isHi = lang === 'hi';
  const url = isHi ? `${BASE_URL}/hi/pantry/recipes-by-ingredients` : `${BASE_URL}/pantry/recipes-by-ingredients`;
  const name = isHi
    ? 'ज़ायका भारतीय फ्रिज और पेंट्री रेसिपी खोजें'
    : 'Zaayka Indian Fridge & Pantry Recipe Matcher';
  const description = isHi
    ? 'अपने फ्रिज में रखी सब्जियों और बुनियादी मसालों से तुरंत प्रामाणिक भारतीय रेसिपी खोजें। जीरो-वेस्ट कुकिंग, लाइव टाइमर और सटीक सामग्री माप।'
    : 'Match Indian recipes using available fridge vegetables and pantry staples. Find delicious curries, sabzis, and rice dishes with step-by-step cooking timers.';

  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    url,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    inLanguage: isHi ? 'hi' : 'en',
    description,
    browserRequirements: 'Requires JavaScript. Requires HTML5.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR'
    },
    provider: {
      '@type': 'Organization',
      name: 'Zaayka',
      url: BASE_URL
    },
    featureList: isHi ? [
      'फ्रिज में बची सब्जियों से भारतीय लंच और डिनर रेसिपी खोजें',
      'सब्जियों के संयोजन (आलू, पनीर, मटर, दाल) द्वारा स्मार्ट पैंट्री सर्च',
      'इन-बिल्ट इंटरेक्टिव ऑडियो टाइमर के साथ स्टेप-बाय-स्टेप कुकिंग',
      'भारतीय रसोई के लिए 100% मुफ़्त प्रामाणिक रेसिपी टूल'
    ] : [
      'Find Indian dinner & lunch recipes using leftovers in your fridge',
      'Smart pantry search by vegetable combinations (Aloo, Paneer, Matar, Dal)',
      'Step-by-step cooking steps with built-in interactive audio timers',
      '100% free tool tailored for authentic Indian home kitchens'
    ]
  };
}

/**
 * 4. BreadcrumbList JSON-LD Generator
 */
export function generateBreadcrumbListJsonLd(breadcrumbs) {
  if (!Array.isArray(breadcrumbs) || breadcrumbs.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, idx) => {
      const rawItem = crumb?.item || '/';
      const cleanUrl = String(rawItem).startsWith('http')
        ? rawItem
        : `${BASE_URL}${rawItem.startsWith('/') ? '' : '/'}${rawItem.replace(/^#\/?/, '').replace(/^\/#\/?/, '')}`;

      return {
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name || 'Page',
        item: cleanUrl
      };
    })
  };
}

/**
 * 5. Organization JSON-LD Generator
 */
export function generateOrganizationJsonLd() {
  return getZaaykaOrganization();
}

/**
 * 6. ItemList JSON-LD Generator for Homepage Trending Recipes
 */
export function generateItemListJsonLd(recipes = []) {
  if (!Array.isArray(recipes) || recipes.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Trending Indian Recipes Today',
    description: 'Top trending Indian recipes on Zaayka, developed and reviewed for home kitchens.',
    itemListOrder: 'https://schema.org/ItemListOrderDescending',
    numberOfItems: recipes.length,
    itemListElement: recipes.map((recipe, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: recipe.title,
      url: `${BASE_URL}/recipe/${recipe.slug}`
    }))
  };
}

/**
 * 7. SiteNavigationElement JSON-LD Generator for Homepage
 */
export function generateSiteNavigationJsonLd(lang = 'en') {
  const isHi = lang === 'hi';
  const prefix = isHi ? `${BASE_URL}/hi` : BASE_URL;

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: isHi ? 'मुख्य साइट नेविगेशन' : 'Main Site Navigation',
    itemListElement: [
      {
        '@type': 'SiteNavigationElement',
        position: 1,
        name: isHi ? 'होम' : 'Home',
        url: isHi ? `${BASE_URL}/hi` : `${BASE_URL}/`
      },
      {
        '@type': 'SiteNavigationElement',
        position: 2,
        name: isHi ? 'सभी रेसिपीज़' : 'All Recipes',
        url: `${prefix}/recipes`
      },
      {
        '@type': 'SiteNavigationElement',
        position: 3,
        name: isHi ? 'स्मार्ट फ्रिज' : 'Smart Fridge Finder',
        url: `${prefix}/pantry/recipes-by-ingredients`
      },
      {
        '@type': 'SiteNavigationElement',
        position: 4,
        name: isHi ? 'त्योहार कैलेंडर' : 'Festival Specials',
        url: `${prefix}/festivals`
      },
      {
        '@type': 'SiteNavigationElement',
        position: 5,
        name: isHi ? 'हमारे बारे में' : 'About Zaayka',
        url: `${prefix}/about`
      }
    ]
  };
}

/**
 * 8. CollectionPage + ItemList JSON-LD Generator for Festival & Category Hubs
 */
export function generateCollectionPageJsonLd({ title, description, url, recipes = [], lang = 'en' }) {
  const isHi = lang === 'hi';
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    headline: title,
    description: description,
    url: url,
    inLanguage: isHi ? 'hi' : 'en',
    publisher: {
      '@type': 'Organization',
      name: 'Zaayka',
      url: `${BASE_URL}/`,
      logo: `${BASE_URL}/zaayka-logo.webp`
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: recipes.length,
      itemListElement: recipes.map((r, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: isHi && r.title_hi ? r.title_hi : r.title,
        url: `${BASE_URL}${isHi ? '/hi' : ''}/recipe/${r.slug}`
      }))
    }
  };
}

/**
 * 9. AboutPage JSON-LD Generator
 */
export function generateAboutPageJsonLd(lang = 'en') {
  const isHi = lang === 'hi';
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: isHi ? 'ज़ायका के बारे में — प्रामाणिक भारतीय रसोई परंपरा' : 'About Zaayka — Authentic Indian Home Cooking & Heritage',
    description: isHi 
      ? 'ज़ायका, संस्थापक शाहरोज खान और घर की रसोइयों के लिए सटीक व प्रामाणिक भारतीय व्यंजनों के हमारे मिशन के बारे में जानें।'
      : 'Learn about Zaayka, founded by Shahroz Khan to empower home cooks with authentic Indian recipes for home kitchens, smart cooking timers, and zero-waste cooking guidance.',
    url: isHi ? `${BASE_URL}/hi/about` : `${BASE_URL}/about`,
    inLanguage: isHi ? 'hi' : 'en',
    mainEntity: {
      '@type': 'Organization',
      name: 'Zaayka',
      url: BASE_URL,
      logo: `${BASE_URL}/zaayka-logo.webp`,
      founder: {
        '@type': 'Person',
        name: 'Shahroz Khan',
        jobTitle: 'Founder & Culinary Director',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Ward No. 17, Near Majar Shareef',
          addressLocality: 'Kakrala, Budaun',
          addressRegion: 'Uttar Pradesh',
          postalCode: '243637',
          addressCountry: 'IN'
        }
      }
    }
  };
}

/**
 * 10. ContactPage JSON-LD Generator
 */
export function generateContactPageJsonLd(lang = 'en') {
  const isHi = lang === 'hi';
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: isHi ? 'ज़ायका से संपर्क करें — रसोई सहायता एवं सुझाव' : 'Contact Zaayka — Kitchen Support, Editorial & Recipe Inquiries',
    description: isHi 
      ? 'रेसिपी संबंधी प्रश्न, सुझाव या सहायता के लिए ज़ायका टीम और संस्थापक शाहरोज खान से संपर्क करें: hello@zaayka.in'
      : 'Get in touch with Zaayka founder Shahroz Khan and culinary editorial team for recipe questions, suggestions, or support at hello@zaayka.in.',
    url: isHi ? `${BASE_URL}/hi/contact-us` : `${BASE_URL}/contact-us`,
    inLanguage: isHi ? 'hi' : 'en',
    mainEntity: {
      '@type': 'Organization',
      name: 'Zaayka',
      url: BASE_URL,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'hello@zaayka.in',
        availableLanguage: ['English', 'Hindi'],
        areaServed: 'IN'
      }
    }
  };
}

/**
 * 11. Generic WebPage JSON-LD Generator
 */
export function generateWebPageJsonLd({ title, description, url, lang = 'en' }) {
  const isHi = lang === 'hi';
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description: description,
    url: url,
    inLanguage: isHi ? 'hi' : 'en',
    publisher: {
      '@type': 'Organization',
      name: 'Zaayka',
      url: BASE_URL,
      logo: `${BASE_URL}/zaayka-logo.webp`
    }
  };
}

