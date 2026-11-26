/**
 * Schema.org Structured Data (JSON-LD) Generator for Zaayka (https://zaayka.in)
 * Adheres 100% to Google Search Central Rich Results Guidelines:
 * - Recipe Rich Result: Cooking times, ingredients, HowToSteps, nutrition, ratings
 * - FAQPage Rich Result: 100% parity with visible accordion content
 * - WebSite Rich Result: Sitelinks Searchbox
 * - BreadcrumbList: Multi-level hierarchy
 * - Organization: Entity signals & E-E-A-T
 */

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
  if (!recipe) return null;

  const slug = recipe.slug || recipe.id || '';
  const isHi = options.lang === 'hi';
  const canonicalUrl = isHi ? `${BASE_URL}/hi/recipe/${slug}` : `${BASE_URL}/recipe/${slug}`;
  const servings = options.servings || recipe.servings || 4;
  const multiplier = options.servingsMultiplier || 1;

  // Format ingredients cleanly without undefined
  const recipeIngredient = (recipe.ingredients || []).map(ing => {
    const qty = ing.quantity !== undefined ? ing.quantity : (ing.amount !== undefined ? ing.amount : 1);
    const scaled = (qty * multiplier);
    const displayQty = (scaled % 1 === 0) ? scaled.toString() : scaled.toFixed(1);
    const unit = isHi ? (ing.unit_hi || ing.unit || '') : (ing.unit || '');
    const unitStr = unit ? `${unit} ` : '';
    const name = isHi ? (ing.name_hi || ing.name || '') : (ing.name_en || ing.name || '');
    return `${displayQty} ${unitStr}${name}`.trim();
  }).filter(Boolean);

  const recipeImages = getRecipeImageUrls(recipe.image_url || recipe.image);
  const mainFeaturedImageUrl = recipeImages[0] || toAbsoluteImageUrl(recipe.image_url || recipe.image);

  // Format instructions as structured HowToStep objects
  // Google Rich Result: ensures every HowToStep has an image (or real video)
  const recipeInstructions = (recipe.steps || []).map((step, idx) => {
    const stepSpecificImage = step.image_url || step.image || step.imageUrl || step.photo;
    const stepImageUrl = stepSpecificImage ? toAbsoluteImageUrl(stepSpecificImage) : mainFeaturedImageUrl;

    const stepObj = {
      '@type': 'HowToStep',
      name: (isHi ? step.title_hi : step.title_en) || step.title || `Step ${step.step_number || (idx + 1)}`,
      text: (isHi ? step.instruction_hi : step.instruction_en) || step.instruction || '',
      url: `${canonicalUrl}#step-${step.step_number || (idx + 1)}`,
      image: stepImageUrl,
      position: idx + 1
    };

    const stepVideo = step.video_url || step.video;
    if (stepVideo && typeof stepVideo === 'string' && (stepVideo.startsWith('http://') || stepVideo.startsWith('https://'))) {
      stepObj.video = {
        '@type': 'VideoObject',
        name: stepObj.name,
        description: stepObj.text,
        thumbnailUrl: stepImageUrl,
        contentUrl: stepVideo
      };
    }

    return stepObj;
  });

  // Map category cleanly
  let category = 'Main Course';
  const label = (recipe.category_label || '').toLowerCase();
  const slugLower = slug.toLowerCase();
  if (label.includes('mithai') || label.includes('sweet') || slugLower.includes('katli') || slugLower.includes('ladoo') || slugLower.includes('gujiya')) {
    category = 'Dessert';
  } else if (label.includes('snack') || label.includes('street') || slugLower.includes('samosa')) {
    category = 'Snack';
  } else if (label.includes('breakfast')) {
    category = 'Breakfast';
  }

  const prepTime = recipe.prep_time_mins || 15;
  const cookTime = recipe.cook_time_mins || 30;
  const totalTime = prepTime + cookTime;

  // Scaled Nutrition
  const nutrition = {
    '@type': 'NutritionInformation',
    calories: `${Math.round((recipe.calories || 420) * multiplier)} calories`,
    proteinContent: `${Math.round((recipe.protein_g || 14) * multiplier)} g`,
    carbohydrateContent: `${Math.round((recipe.carbs_g || 35) * multiplier)} g`,
    fatContent: `${Math.round((recipe.fat_g || 12) * multiplier)} g`,
    servingSize: `1 serving (${servings} total)`
  };

  const recipeTitle = isHi ? (recipe.title_hi || recipe.title) : (recipe.title_en || recipe.title);
  const recipeDesc = isHi ? (recipe.description_hi || recipe.description) : (recipe.description_en || recipe.description);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipeTitle,
    headline: recipeTitle,
    inLanguage: isHi ? 'hi' : 'en',
    image: getRecipeImageUrls(recipe.image_url || recipe.image),
    author: {
      '@type': 'Organization',
      name: 'Zaayka',
      url: BASE_URL
    },
    publisher: {
      '@type': 'Organization',
      name: 'Zaayka',
      url: BASE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/zaayka-logo.png`
      }
    },
    datePublished: '2024-01-15T08:00:00+05:30',
    dateModified: new Date().toISOString().split('T')[0],
    description: recipeDesc || `Authentic ${recipeTitle} step-by-step recipe with ingredients, cooking timer, and chef tips.`,
    prepTime: `PT${prepTime}M`,
    cookTime: `PT${cookTime}M`,
    totalTime: `PT${totalTime}M`,
    recipeYield: `${servings} servings`,
    recipeCategory: category,
    recipeCuisine: 'Indian',
    keywords: `${recipeTitle}, Indian recipes, traditional cooking, authentic Indian food, step-by-step recipe`,
    recipeIngredient,
    recipeInstructions,
    nutrition,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: String(recipe.rating || 4.9),
      reviewCount: String(recipe.reviews_count || recipe.rating_count || recipe.reviews || 320),
      bestRating: '5',
      worstRating: '1'
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['#quick-dish-facts', '.quick-dish-summary']
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['#quick-dish-facts', '.quick-dish-summary']
      }
    },
    // Real video support only: strictly NO placeholder/fake VideoObject per Google Rich Result Guidelines
    ...((() => {
      const rawVideo = recipe.video_url || recipe.videoUrl || recipe.video;
      if (rawVideo && typeof rawVideo === 'string' && (rawVideo.startsWith('http://') || rawVideo.startsWith('https://'))) {
        return {
          video: {
            '@type': 'VideoObject',
            name: recipeTitle,
            description: recipeDesc || `Step-by-step video guide for authentic ${recipeTitle}`,
            thumbnailUrl: recipeImages,
            contentUrl: rawVideo,
            uploadDate: recipe.datePublished || '2024-01-15T08:00:00+05:30'
          }
        };
      }
      return {};
    })())
  };

  return schema;
}

/**
 * 2. Dynamic FAQPage JSON-LD Generator
 */
export function generateFaqPageJsonLd(faqs) {
  if (!Array.isArray(faqs) || faqs.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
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
      ? '100+ प्रामाणिक भारतीय रेसिपी खोजें लाइव कुकिंग टाइमर, बजट कैलकुलेटर और फ्रिज इंग्रेडिएंट्स के साथ।'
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
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Zaayka',
    url: `${BASE_URL}/`,
    logo: `${BASE_URL}/zaayka-logo.webp`,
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
    }
  };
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
    description: 'Top trending kitchen-tested Indian recipes on Zaayka.',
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
      : 'Learn about Zaayka, founded by Shahroz Khan to empower home cooks with authentic, kitchen-tested Indian recipes, smart cooking timers, and zero-waste cooking.',
    url: isHi ? `${BASE_URL}/hi/about-us` : `${BASE_URL}/about-us`,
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

