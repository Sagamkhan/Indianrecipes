/**
 * Lightweight Homepage / Collection JSON-LD schemas (zero dependency on recipeSensoryData.js)
 */
const BASE_URL = 'https://www.zaayka.in';

export function generateOrganizationJsonLd() {
  return {
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: 'Zaayka',
    alternateName: ['ज़ायका', 'Zaayka Recipes'],
    url: BASE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${BASE_URL}/zaayka-logo.webp`
    },
    description: 'Zaayka is a bilingual (English and Hindi) Indian home-cooking platform offering Indian recipes developed for home kitchens with built-in cooking timers, sensory cues, a Fridge & Pantry Ingredient Matcher, and an Indian grocery cost calculator in INR.',
    inLanguage: ['en', 'hi'],
    areaServed: 'India',
    knowsAbout: [
      'Indian Cuisine',
      'Step-by-Step Indian Recipes',
      'Ingredient-Based Recipe Search',
      'Indian Cooking Cost Calculation',
      'Vegetarian Indian Cooking',
      'Indian Festival Sweets'
    ],
    sameAs: [
      'https://www.trustpilot.com/review/zaayka.in',
      'https://www.pinterest.com/zaaykain/',
      'https://www.youtube.com/@zaaykain',
      'https://www.instagram.com/zaayka.in',
      'https://www.facebook.com/zaayka.in'
    ],
    founder: {
      '@type': 'Person',
      name: 'Shahroz Khan'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'help@zaayka.in',
      contactType: 'Customer Support',
      areaServed: 'IN'
    },
    email: 'help@zaayka.in',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Ward No. 17, Near Majar Shareef, Kakrala',
      addressLocality: 'Budaun',
      addressRegion: 'Uttar Pradesh',
      postalCode: '243637',
      addressCountry: 'IN'
    }
  };
}

export function generateWebSiteJsonLd(lang = 'en') {
  const isHi = lang === 'hi';
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: isHi ? 'ज़ायका' : 'Zaayka',
    alternateName: isHi ? ['Zaayka', 'ज़ायका रेसिपीज'] : ['Zaayka Recipes', 'Zaayka PWA', 'ज़ायका', 'zaayka.in'],
    url: isHi ? `${BASE_URL}/hi` : `${BASE_URL}/`,
    description: isHi
      ? 'प्रामाणिक भारतीय रेसिपी खोजें लाइव कुकिंग टाइमर, बजट कैलकुलेटर और फ्रिज इंग्रेडिएंट्स के साथ।'
      : 'Authentic Indian recipes with live cooking timers, cost calculator & smart fridge finder.',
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
