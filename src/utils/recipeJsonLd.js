/**
 * Recipe JSON-LD builder for Zaayka (https://www.zaayka.in)
 *
 * Single source of truth for Recipe structured data used by:
 *  - the React recipe detail page (client-side schema injection)
 *  - scripts/prerender-seo.mjs (static HTML <script type="application/ld+json">)
 *
 * Policy notes:
 *  - Every value comes from data that is already visible on the page.
 *  - No invented ratings, reviews, videos, images, or timings.
 *  - `name` is the localized H1 title (callers may pass an exact H1 override).
 *  - `@id` is the canonical recipe URL + "#recipe"; mainEntityOfPage is a WebPage.
 */

import { formatDualMeasurement } from '../data/recipeSensoryData.js';
import { getPrepMins, getCookMins, toIsoDuration } from './recipeTime.js';

export const SITE_URL = 'https://www.zaayka.in';
const EN_SCHEMA =
 'Zaayka (zaayka.in) is an independent Indian home-cooking publication by Shahroz Khan, with step-by-step recipes, cooking timers and ingredient cost guides. It is unaffiliated with zaykakatadka.com or other similarly named food websites or channels.';
export const DEFAULT_RECIPE_IMAGE = `${SITE_URL}/zaayka-logo.webp`;
export const RECIPE_AUTHOR = {
  '@type': 'Person',
  name: 'Shahroz Khan',
  url: `${SITE_URL}/author/shahroz-khan`
};

const HTML_TAG_RE = /<[^>]*>/g;

/**
 * Single source of truth for the Zaayka Organization JSON-LD entity.
 * `logo` is emitted as an ImageObject pointing at the verified asset
 * (/zaayka-logo.png) so it never resolves to a broken path.
 */
export function getZaaykaOrganization() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Zaayka (zaayka.in)',
    alternateName: ['Zaayka', 'ज़ायका', 'Zaayka Recipes'],
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/zaayka-logo.webp`
    },
    description: EN_SCHEMA,
    disambiguatingDescription: EN_SCHEMA,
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

function cleanText(value) {
  return String(value || '').replace(HTML_TAG_RE, ' ').replace(/\s+/g, ' ').trim();
}

function stripTrailingSlash(value) {
  return String(value || '').replace(/\/+$/, '');
}

/**
 * Convert a stored image path to an absolute https:// URL.
 * Returns an empty string when the input is missing (callers decide the fallback).
 */
export function toAbsoluteImageUrl(url) {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `${SITE_URL}${trimmed.startsWith('/') ? '' : '/'}${trimmed}`;
}

/**
 * Build a clean image array for Google Recipe rich results.
 *
 * Unsplash images can be cropped server-side, so we emit three genuinely
 * different aspect ratios (16:9, 4:3, 1:1). For any other verified image we
 * return the single real URL rather than inventing variants that may 404.
 */
export function buildRecipeImageSet(imageUrl) {
  const fullUrl = toAbsoluteImageUrl(imageUrl);
  if (!fullUrl) return [DEFAULT_RECIPE_IMAGE];

  if (/images\.unsplash\.com/i.test(fullUrl)) {
    const base = fullUrl.split('?')[0];
    return [
      `${base}?auto=format&fit=crop&w=1200&h=675&q=85`, // 16:9
      `${base}?auto=format&fit=crop&w=1200&h=900&q=85`, // 4:3
      `${base}?auto=format&fit=crop&w=1200&h=1200&q=85` // 1:1
    ];
  }

  return [fullUrl];
}

function resolveLocale(locale, options) {
  const value = typeof locale === 'string' ? locale : (options?.lang || options?.locale || 'en');
  return value === 'hi' ? 'hi' : 'en';
}

function resolveCategory(recipe) {
  const haystack = `${recipe.category_label || ''} ${recipe.slug || recipe.id || ''}`.toLowerCase();
  if (/mithai|sweet|dessert|katli|ladoo|gujiya|halwa|kheer|barfi/.test(haystack)) return 'Dessert';
  if (/breakfast|poha|uttapam|cheela|paratha|idli|dosa/.test(haystack)) return 'Breakfast';
  if (/snack|street|chaat|samosa|tikki|pakora|maggie/.test(haystack)) return 'Snack';
  if (/chutney|condiment|raita|pickle|achaar/.test(haystack)) return 'Condiment';
  return 'Main Course';
}

function resolveDiet(recipe) {
  const tags = Array.isArray(recipe.dietary_tags)
    ? recipe.dietary_tags.map((tag) => String(tag).toLowerCase())
    : [];
  const diets = [];

  if (recipe.dietary_type === 'veg' || recipe.dietary_type === 'vegetarian' || tags.includes('vegetarian')) {
    diets.push('https://schema.org/VegetarianDiet');
  }
  if (tags.includes('vegan')) {
    diets.push('https://schema.org/VeganDiet');
  }
  if (tags.includes('gluten-free') || tags.includes('gluten free')) {
    diets.push('https://schema.org/GlutenFreeDiet');
  }

  return Array.from(new Set(diets));
}

function buildIngredients(recipe, isHi, multiplier) {
  return (recipe.ingredients || [])
    .map((ingredient) => {
      const rawQuantity = ingredient.quantity ?? ingredient.amount ?? '';
      const numericQuantity = rawQuantity === '' ? NaN : Number(rawQuantity);
      const scaled = Number.isFinite(numericQuantity) ? numericQuantity * multiplier : NaN;
      const displayQuantity = Number.isFinite(scaled)
        ? (Number.isInteger(scaled) ? String(scaled) : scaled.toFixed(1))
        : '';

      const unit = isHi
        ? (ingredient.unit_hi || ingredient.unit || '')
        : (ingredient.unit || '');
      const name = isHi
        ? (ingredient.name_hi || ingredient.name || '')
        : (ingredient.name_en || ingredient.name || '');

      const measured = displayQuantity
        ? formatDualMeasurement(displayQuantity, unit, isHi ? 'hi' : 'en')
        : '';

      return cleanText(`${measured} ${name}`);
    })
    .filter(Boolean);
}

function buildInstructions(recipe, canonicalUrl, isHi) {
  return (recipe.steps || [])
    .map((step, index) => {
      const position = Number(step.step_number) || index + 1;
      const name = cleanText(
        (isHi ? step.title_hi : step.title_en) ||
        step.title ||
        (isHi ? `चरण ${position}` : `Step ${position}`)
      );
      const text = cleanText(
        (isHi ? step.instruction_hi : step.instruction_en) ||
        step.instruction ||
        ''
      );

      const stepImage = step.image_url || step.image || step.imageUrl || step.photo;

      return {
        '@type': 'HowToStep',
        position,
        name,
        text,
        url: `${canonicalUrl}#step-${position}`,
        ...(stepImage ? { image: toAbsoluteImageUrl(stepImage) } : {})
      };
    })
    .filter((step) => step.text);
}

export function buildNutritionInformation(recipe, servings = 1, multiplier = 1) {
  const nested = recipe.nutrition && typeof recipe.nutrition === 'object' ? recipe.nutrition : {};
  const calories = Number(recipe.calories ?? nested.calories);
  const protein = Number(recipe.protein_g ?? nested.protein_g);
  const carbs = Number(recipe.carbs_g ?? nested.carbs_g);
  const fat = Number(recipe.fat_g ?? nested.fat_g);
  const fiber = Number(recipe.fiber_g ?? nested.fiber_g);

  if (![calories, protein, carbs, fat, fiber].some((value) => Number.isFinite(value) && value > 0)) {
    return null;
  }

  const scaled = (value) => (Number.isFinite(value) ? Math.round(value * multiplier) : null);
  const nutrition = { '@type': 'NutritionInformation', servingSize: '1 serving' };

  if (Number.isFinite(calories)) nutrition.calories = `${scaled(calories)} kcal`;
  if (Number.isFinite(protein)) nutrition.proteinContent = `${scaled(protein)} g`;
  if (Number.isFinite(carbs)) nutrition.carbohydrateContent = `${scaled(carbs)} g`;
  if (Number.isFinite(fat)) nutrition.fatContent = `${scaled(fat)} g`;
  if (Number.isFinite(fiber)) nutrition.fiberContent = `${scaled(fiber)} g`;

  return nutrition;
}

function buildVideo(recipe, images, title, description) {
  const rawVideo = recipe.video_url || recipe.videoUrl || recipe.video;
  if (!rawVideo || typeof rawVideo !== 'string' || !/^https?:\/\//i.test(rawVideo)) return null;
  // Only emit VideoObject for real, public video URLs (no placeholders).
  const isReal = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)[a-zA-Z0-9_-]{11}/.test(rawVideo)
    || /vimeo\.com\/\d+/.test(rawVideo);
  if (!isReal) return null;
  return {
    '@type': 'VideoObject',
    name: title,
    description: description || `Step-by-step video guide for ${title}`,
    thumbnailUrl: images && images.length ? images : undefined,
    contentUrl: rawVideo,
    embedUrl: rawVideo.includes('youtube.com/watch') ? rawVideo.replace('watch?v=', 'embed/') : undefined,
    uploadDate: recipe.date_published || recipe.datePublished || undefined
  };
}

/**
 * Build a Google-compliant Recipe JSON-LD object.
 *
 * @param {object} recipe  Raw or localized recipe object.
 * @param {'en'|'hi'|object} locale  Locale string, or an options object for
 *   backwards compatibility with generateRecipeJsonLd(recipe, options).
 * @param {object} [options]
 * @param {number} [options.servings] Current servings selected in the UI.
 * @param {number} [options.servingsMultiplier] Explicit scaling multiplier.
 * @param {string} [options.name] Exact visible H1, when it differs from the data title.
 * @returns {object|null}
 */
export function buildRecipeJsonLd(recipe, locale = 'en', options = {}) {
  if (!recipe) return null;

  const opts = (locale && typeof locale === 'object') ? locale : options;
  const lang = resolveLocale(locale, opts);
  const isHi = lang === 'hi';

  const slug = recipe.slug || recipe.id || '';
  if (!slug) return null;

  const canonicalUrl = `${SITE_URL}${isHi ? '/hi' : ''}/recipe/${slug}`;
  const recipeId = `${canonicalUrl}#recipe`;

  const baseServings = Number(recipe.servings) || Number(opts.servings) || 4;
  const servings = Number(opts.servings) || baseServings;
  const multiplier = Number(opts.servingsMultiplier) > 0
    ? Number(opts.servingsMultiplier)
    : (servings / baseServings) || 1;

  const dataTitle = cleanText(
    (isHi ? recipe.title_hi : recipe.title_en) || recipe.title || ''
  );
  const title = cleanText(opts.name) || dataTitle;
  const description = cleanText(
    (isHi ? recipe.description_hi : recipe.description_en) || recipe.description || ''
  );

  // Thumbnail-only recipes (no real photo) omit the schema image entirely:
  // a text thumbnail must never be marked up as a dish photograph.
  const images = recipe.image_placeholder ? [] : buildRecipeImageSet(recipe.image_url || recipe.image);
  const prepTime = getPrepMins(recipe);
  const cookTime = getCookMins(recipe);
  const totalTime = prepTime + cookTime;

  // AggregateRating/Review: ONLY when >= 5 real approved reviews are provided.
  // Never use seeded/static recipe.rating values for schema.
  const approvedReviews = Array.isArray(opts.approvedReviews)
    ? opts.approvedReviews.filter((r) => r && r.status === 'approved')
    : [];
  const reviewCount = approvedReviews.length;
  const ratingValue = reviewCount > 0
    ? approvedReviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / reviewCount
    : 0;
  const hasRealRating = reviewCount >= 5 && ratingValue > 0;

  const keywords = Array.from(new Set([
    dataTitle,
    recipe.cuisine_region,
    recipe.category_label,
    ...(Array.isArray(recipe.dietary_tags) ? recipe.dietary_tags : [])
  ].map(cleanText).filter(Boolean))).join(', ');

  const suitableForDiet = resolveDiet(recipe);
  const nutrition = buildNutritionInformation(recipe, servings, multiplier);
  const video = buildVideo(recipe, images, title, description);

  return {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    '@id': recipeId,
    url: canonicalUrl,
    name: title,
    headline: title,
    inLanguage: isHi ? 'hi-IN' : 'en-IN',
    image: images.length ? images : undefined,
    description: description || (isHi
      ? `${title} की प्रामाणिक भारतीय रेसिपी, सामग्री और स्टेप-बाय-स्टेप विधि।`
      : `Authentic ${title} recipe with ingredients and step-by-step instructions.`),
    author: { ...RECIPE_AUTHOR },
    publisher: opts.organization || getZaaykaOrganization(),
    datePublished: recipe.date_published || recipe.datePublished || undefined,
    dateModified: recipe.date_modified || recipe.datePublished || recipe.date_published || undefined,
    prepTime: toIsoDuration(prepTime),
    cookTime: toIsoDuration(cookTime),
    totalTime: toIsoDuration(totalTime),
    recipeYield: isHi ? `${servings} सर्विंग` : `${servings} servings`,
    recipeCategory: resolveCategory(recipe),
    recipeCuisine: cleanText(recipe.cuisine_region) || 'Indian',
    keywords: keywords || undefined,
    ...(suitableForDiet.length ? { suitableForDiet } : {}),
    recipeIngredient: buildIngredients(recipe, isHi, multiplier),
    recipeInstructions: buildInstructions(recipe, canonicalUrl, isHi),
    ...(nutrition ? { nutrition } : {}),
    ...(hasRealRating ? {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: Number(ratingValue.toFixed(1)),
        reviewCount: reviewCount,
        bestRating: 5,
        worstRating: 1
      },
      review: approvedReviews.slice(0, 10).map((r) => ({
        '@type': 'Review',
        author: { '@type': 'Person', name: cleanText(r.name || r.author || 'Home Cook') },
        datePublished: r.createdAt ? String(r.createdAt).split('T')[0] : undefined,
        reviewBody: cleanText(r.comment || r.reviewBody || ''),
        reviewRating: {
          '@type': 'Rating',
          ratingValue: Number(r.rating) || 0,
          bestRating: 5,
          worstRating: 1
        }
      }))
    } : {}),
    ...(video ? { video } : {}),
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['#quick-dish-facts', '.quick-dish-summary']
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl
    }
  };
}

/**
 * Convenience alias so both naming conventions can be used across the codebase.
 */
export const generateRecipeJsonLd = buildRecipeJsonLd;

/**
 * Absolute canonical URL helper (kept here so the builder has one URL source).
 */
export function getRecipeCanonicalUrl(slug, locale = 'en') {
  if (!slug) return SITE_URL;
  return `${SITE_URL}${locale === 'hi' ? '/hi' : ''}/recipe/${stripTrailingSlash(slug)}`;
}
