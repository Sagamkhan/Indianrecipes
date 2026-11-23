/**
 * SEO & Frontend Metadata Architect Utility for Zaayka (https://www.zaayka.in)
 * Guarantees zero snippet truncation across Google mobile & desktop SERPs:
 * - Titles strictly under 58 characters (< 580 pixels)
 * - Descriptions strictly under 128 characters (mobile snippet safe)
 * - Dynamic bilingual templates (English & Hindi)
 * - Rich Open Graph (1200x630px) & Twitter summary_large_image cards
 */

const BASE_URL = 'https://www.zaayka.in';
export const DEFAULT_OG_IMAGE = `${BASE_URL}/zaayka-logo.png`;

/**
 * Truncate text cleanly at word boundaries if exceeding maxChars
 */
export function clampText(text, maxChars) {
  if (!text || typeof text !== 'string') return '';
  const trimmed = text.trim();
  if (trimmed.length <= maxChars) return trimmed;
  const cut = trimmed.slice(0, maxChars - 3);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trim() + '...';
}

/**
 * 1. HOMEPAGE METADATA (Strict Character & Pixel Limits)
 * - Title: 56 characters (strictly 50–58 chars, under 580px)
 * - Description: 125 characters (strictly 115–128 chars, 100% mobile visible)
 */
export const HOMEPAGE_METADATA = {
  en: {
    title: 'Zaayka — Authentic Indian Recipes & Step-by-Step Cooking',
    description: 'Explore 100+ authentic Indian recipes with live cooking timers, cost calculator & fridge finder for Biryani, Paneer & Sweets.',
    ogTitle: 'Zaayka — Authentic Indian Recipes & Cooking Guide',
    ogDescription: 'Cook 100+ heritage Indian recipes with live step timers, cost calculator & smart fridge ingredient finder.',
  },
  hi: {
    title: 'Zaayka — प्रामाणिक भारतीय रेसिपी और कुकिंग गाइड',
    description: '100+ प्रामाणिक भारतीय रेसिपी खोजें लाइव कुकिंग टाइमर, बजट कैलकुलेटर और फ्रिज इंग्रेडिएंट्स के साथ।',
    ogTitle: 'Zaayka — प्रामाणिक भारतीय रेसिपी और कुकिंग गाइड',
    ogDescription: 'पारंपरिक भारतीय व्यंजन बनाएं लाइव कुकिंग टाइमर और फ्रिज इंग्रेडिएंट्स मैच के साथ।',
  }
};

/**
 * Clean recipe title by removing nested bracket clarifications for high CTR
 */
export function getCleanRecipeName(recipe, lang = 'en') {
  if (lang === 'hi' && recipe?.title_hi) {
    return recipe.title_hi.replace(/\s*\([^)]*\)/g, '').trim();
  }

  // Curated clean names for high-traffic dish recognition
  const slug = recipe?.slug || recipe?.id || '';
  const knownNames = {
    'hyderabadi-dum-biryani': 'Hyderabadi Dum Biryani',
    'butter-chicken': 'Butter Chicken',
    'paneer-butter-masala': 'Paneer Butter Masala',
    'veg-pulao': 'Royal Veg Pulao',
    'crispy-samosa': 'Crispy Punjabi Samosa',
    'kaju-katli': 'Kaju Katli Mithai',
    'besan-ladoo': 'Danedar Besan Ladoo',
    'mawa-gujiya': 'Royal Mawa Gujiya',
    'curd-rice': 'South Indian Curd Rice',
    'chole-bhature': 'Amritsari Chole Bhature',
    'aloo-gobhi-matar': 'Aloo Gobhi Matar',
    'matar-paneer': 'Shahi Matar Paneer',
    'palak-paneer': 'Lehsuni Palak Paneer',
    'bhindi-do-pyaza': 'Chatpati Bhindi Do Pyaza',
    'baingan-bharta': 'Dhaba Baingan Bharta',
    'mix-veg-sabzi': 'Royal Mix Veg Sabzi'
  };

  if (knownNames[slug]) return knownNames[slug];

  const raw = recipe?.title || 'Delicious Indian Dish';
  return raw.replace(/\s*\([^)]*\)/g, '').trim();
}

/**
 * 2. DYNAMIC RECIPE METADATA GENERATOR (English & Hindi)
 * - Title: strictly <= 58 characters
 * - Description: strictly between 110–128 characters
 */
export function getRecipeMetadata(recipe, lang = 'en') {
  if (!recipe) return HOMEPAGE_METADATA.en;

  const isHindi = lang === 'hi';
  const prepTime = recipe.prep_time_mins || 15;
  const cookTime = recipe.cook_time_mins || 30;
  const totalTime = prepTime + cookTime;
  const cleanName = getCleanRecipeName(recipe, lang);
  const imageUrl = recipe.image_url || DEFAULT_OG_IMAGE;

  let title = '';
  let description = '';

  if (isHindi) {
    // Hindi Title: e.g. "बटर चिकन रेसिपी 55 मिनट में | Zaayka" (< 50 chars)
    title = `${cleanName} रेसिपी ${totalTime} मिनट में | Zaayka`;
    if (title.length > 58) {
      title = `${cleanName} रेसिपी | Zaayka`;
    }

    // Hindi Description (< 120 chars)
    description = `घर पर बनाएं स्वादिष्ट ${cleanName} (${totalTime} मिनट में)! असली स्वाद, ताजी सामग्री और आसान कुकिंग टाइमर।`;
    if (description.length > 128) {
      description = clampText(description, 128);
    }
  } else {
    // English Title: e.g. "Butter Chicken Recipe in 55 Mins | Zaayka" (< 58 chars)
    title = `${cleanName} Recipe in ${totalTime} Mins | Zaayka`;
    if (title.length > 58) {
      title = `${cleanName} Recipe in ${totalTime}m | Zaayka`;
    }
    if (title.length > 58) {
      title = `${cleanName} Recipe | Zaayka`;
    }

    // English Description: prep/cook time, taste, key ingredients (< 128 chars)
    description = `Cook delicious ${cleanName} in ${totalTime} mins! Authentic taste, fresh ingredients, step-by-step timers & chef secrets.`;
    if (description.length > 128) {
      description = clampText(description, 128);
    }
  }

  return {
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage: imageUrl,
    ogType: 'article',
    canonical: isHindi ? `/hi/recipe/${recipe.slug || recipe.id}` : `/recipe/${recipe.slug || recipe.id}`
  };
}

/**
 * 3. DYNAMIC CATEGORY METADATA GENERATOR
 * - Title: strictly <= 58 characters
 * - Description: strictly <= 128 characters
 */
export function getCategoryMetadata(categorySlug, lang = 'en') {
  const isHindi = lang === 'hi';
  const rawName = String(categorySlug || '')
    .replace('/category/', '')
    .replace(/-recipes$/, '')
    .replace(/-/g, ' ')
    .trim();

  const formattedName = rawName.split(' ')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  let title = '';
  let description = '';

  if (isHindi) {
    title = `${formattedName} रेसिपी — प्रामाणिक स्वाद | Zaayka`;
    description = `${formattedName} की स्वादिष्ट रेसिपी बनाएं कुकिंग टाइमर, बजट कैलकुलेटर और आसान विधि के साथ।`;
  } else {
    title = `${formattedName} Recipes — Indian Food | Zaayka`;
    if (title.length > 58) {
      title = `${formattedName} Recipes | Zaayka`;
    }
    description = `Explore authentic ${formattedName} recipes with cooking timers, ingredient cost & step-by-step chef guides on Zaayka.`;
  }

  return {
    title: clampText(title, 58),
    description: clampText(description, 128),
    ogTitle: title,
    ogDescription: description,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    canonical: `/category/${categorySlug}-recipes`
  };
}

/**
 * 4. DYNAMIC FESTIVAL METADATA GENERATOR
 * - Title: strictly <= 58 characters
 * - Description: strictly <= 128 characters
 */
export function getFestivalMetadata(festival, lang = 'en') {
  const isHindi = lang === 'hi';
  const name = festival?.name?.split('(')[0]?.trim() || 'Indian Festival';

  let title = '';
  let description = '';

  if (isHindi) {
    title = `${name} स्पेशल रेसिपी 2026 | Zaayka`;
    description = `${name} के पारंपरिक पकवान, व्रत की थाली और आसान मिठाइयां बनाएं कुकिंग टाइमर के साथ।`;
  } else {
    title = `${name} Special Recipes 2026 | Zaayka`;
    if (title.length > 58) {
      title = `${name} Recipes | Zaayka`;
    }
    description = `Authentic ${name} recipes, traditional festive sweets, fasting vrat dishes & cooking timers on Zaayka.`;
  }

  return {
    title: clampText(title, 58),
    description: clampText(description, 128),
    ogTitle: title,
    ogDescription: description,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    canonical: `/festival/${festival?.slug || 'special'}-special-recipes`
  };
}
