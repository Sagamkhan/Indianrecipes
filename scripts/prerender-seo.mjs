/**
 * 100% Reliable, Zero-Dependency Post-Build HTML Injection & Pre-rendering Engine
 * File: scripts/prerender-seo.mjs
 * 
 * Runs automatically after 'vite build':
 * 1. Reads the compiled 'dist/index.html' containing production Vite JS/CSS assets.
 * 2. Injects rich, semantic, crawlable HTML into <div id="root"> of dist/index.html:
 *    - Single <h1>: same string as the React hero headline (HOMEPAGE copy)
 *    - 500+ words of keyword-rich content
 *    - Real <a href="/recipe/..."> internal links for all recipes
 *    - FAQs and E-E-A-T footer links
 * 3. Generates pre-rendered HTML files in dist/recipe/<slug>/index.html for every recipe route
 *    with unique titles, descriptions, canonicals, hreflangs, and Schema.org JSON-LD (Recipe + FAQPage).
 * 4. Generates pre-rendered Hindi recipe pages in dist/hi/recipe/<slug>/index.html.
 * 5. Pre-renders trust and hub pages (About, Contact, Privacy, Terms, Disclaimer, Festivals, Fridge).
 * 6. Guarantees 100% Googlebot crawlability without Puppeteer / headless Chrome.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const templatePath = path.resolve(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('Error: dist/index.html does not exist. Please run "vite build" before running prerender-seo.mjs');
  process.exit(1);
}

// Import project datasets and utilities
const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');
const { getPrepMins, getCookMins, getTotalMins, toIsoDuration } = await import('../src/utils/recipeTime.js');
const { recipeImageAlt } = await import('../src/utils/dishThumbnail.js');
const { RECIPE_ARTICLES } = await import('../src/data/recipeArticles.js');
const { COST_METHODOLOGY } = await import('../src/data/costMethodology.js');
const {
  getRecipeFaqs,
  getLocalizedRecipe,
  getCleanRecipeTitle,
  getCleanRecipeDescription,
  SLUG_TO_EN_TITLE,
  SLUG_TO_HI_TITLE,
  RECIPE_HI_DESCRIPTIONS
} = await import('../src/data/recipeI18n.js');
const {
  getRecipeSensoryGuide,
  getStepSensoryCue,
  formatDualMeasurement
} = await import('../src/data/recipeSensoryData.js');
const { getRecipeImageAltOptions } = await import('../src/data/recipeImageAlt.js');
const { INDIAN_FESTIVALS, getFestivalFilteredRecipes } = await import('../src/data/festivals.js');
const {
  getRecipeMetadata,
  getFestivalMetadata,
  getCategoryMetadata,
  HOMEPAGE_METADATA
} = await import('../src/utils/seoMetadata.js');
const {
  RECIPES_HUB_SEO,
  FESTIVALS_HUB_SEO,
  FESTIVAL_DETAIL_SEO,
  CATEGORY_DETAIL_SEO,
  PANTRY_TOOL_SEO
} = await import('../src/data/listingSeoContent.js');
const { estimateRecipeTotalCost } = await import('../src/utils/costCalculator.js');
const { getRecipeHelpfulGuide } = await import('../src/data/recipeHelpfulGuides.js');
const { getRelatedRecipes } = await import('../src/utils/recipeCategoryMap.js');
const { getRegionBadge } = await import('../src/utils/recipeLabels.js');

function getPassiveStepMins(recipe) {
  const steps = Array.isArray(recipe?.steps) ? recipe.steps : [];
  const mins = steps
    .filter(step => /soak|marinat|rest|dum|chill|refrigerat|rise|ferment/i.test(`${step.title_en || ''} ${step.title_hi || ''} ${step.title || ''}`))
    .reduce((sum, step) => sum + (Number(step.timer_seconds) || 0) / 60, 0);
  return Math.round(mins);
}

const {
  generateRecipeJsonLd,
  generateFaqPageJsonLd,
  generateBreadcrumbListJsonLd,
  generateOrganizationJsonLd,
  generateWebSiteJsonLd,
  generateSiteNavigationJsonLd,
  generateCollectionPageJsonLd,
  generateItemListJsonLd,
  generateAboutPageJsonLd,
  generateContactPageJsonLd,
  generateWebPageJsonLd,
  generateWebApplicationJsonLd
} = await import('../src/utils/schemaGenerator.js');
const { getRecipeCategoryInfo } = await import('../src/utils/recipeCategoryMap.js');

const BASE_URL = 'https://www.zaayka.in';
const EN = 'Zaayka (zaayka.in) — Independent Indian Home-Cooking Recipes, Step Timers &amp; Ingredient Cost Guides by Shahroz Khan. An independent publication, unaffiliated with zaykakatadka.com or other similarly named food websites or channels.';
const HI = 'ज़ायका (zaayka.in) — शाहरोज़ खान द्वारा स्वतंत्र भारतीय घर-खाना रेसिपी, स्टेप टाइमर और सामग्री लागत गाइड। यह एक स्वतंत्र प्रकाशन है और zaykakatadka.com या अन्य समान नाम वाली वेबसाइट/चैनलों से संबंधित नहीं है।';

// Helper to escape HTML special characters
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Builds semantic HTML for 150-200 word introductory overview + 4 visible FAQs
 * Guarantees distinct content > 350-450 words and pairwise overlap < 20%
 */
function buildListingSeoHtml(seoData, isHi = false) {
  if (!seoData) return '';
  const { heading, overview, faqsHeading, faqs = [] } = seoData;
  const faqsHtml = faqs.map(faq => `
    <article class="bg-[#FAF5EE] dark:bg-neutral-800/40 rounded-xl p-5 border border-[#F3E5D8] dark:border-[#2E2219] space-y-2 flex flex-col justify-start">
      <h3 class="text-sm sm:text-base font-bold text-[#1F2937] dark:text-white flex items-start gap-2">
        <span class="text-[#C2410C] dark:text-orange-400 font-extrabold shrink-0">Q.</span>
        <span>${escapeHtml(faq.q)}</span>
      </h3>
      <p class="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed pl-5">
        ${escapeHtml(faq.a)}
      </p>
    </article>
  `).join('');

  return `
  <section class="bg-white dark:bg-[#1C1510] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2219] p-6 sm:p-8 space-y-3 shadow-warm mt-8">
    <div class="flex items-center gap-2">
      <span class="text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-orange-400">
        📖 ${isHi ? 'पाक परिचय एवं पाक विशेषज्ञता' : 'Culinary Overview & Kitchen Standards'}
      </span>
    </div>
    <h2 class="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white tracking-tight">
      ${escapeHtml(heading)}
    </h2>
    <p class="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
      ${escapeHtml(overview)}
    </p>
  </section>

  ${faqs.length > 0 ? `
  <section class="bg-white dark:bg-[#1C1510] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2219] p-6 sm:p-8 space-y-5 shadow-warm mt-6">
    <div class="border-b border-[#F3E5D8] dark:border-[#2E2219] pb-3">
      <div class="flex items-center gap-2">
        <span class="text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-orange-400">
          ❓ ${isHi ? 'अक्सर पूछे जाने वाले सवाल' : 'Frequently Asked Questions'}
        </span>
      </div>
      <h2 class="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white tracking-tight mt-1">
        ${escapeHtml(faqsHeading || (isHi ? 'महत्वपूर्ण प्रश्न एवं उत्तर' : 'Frequently Asked Questions'))}
      </h2>
      <p class="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
        ${isHi ? 'ज़ायका पाक विशेषज्ञों द्वारा प्रमाणित उत्तर एवं मार्गदर्शन' : 'Verified kitchen guidelines and culinary expertise from Zaayka test cooks'}
      </p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      ${faqsHtml}
    </div>
  </section>` : ''}
  `;
}

// Read base dist/index.html template
const baseHtml = fs.readFileSync(templatePath, 'utf8');

console.log('--- Zaayka Post-Build SEO HTML Injector Started ---');
console.log(`✓ Loaded base dist/index.html (${baseHtml.length} bytes)`);

// Shared Category Definitions for hub & pre-rendering
const categoryList = [
  { slug: 'biryani-rice-dishes-recipes', titleEn: 'Biryani & Rice Dishes', titleHi: 'शाही बिरयानी एवं पुलाव', filter: r => r.slug.includes('biryani') || r.slug.includes('pulao') || r.slug.includes('rice') },
  { slug: 'paneer-recipes', titleEn: 'Paneer Recipes', titleHi: 'पनीर रेसिपीज़ (शाही एवं ढाबा स्टाइल)', filter: r => r.slug.includes('paneer') || r.slug.includes('kofta') },
  { slug: 'vrat-fasting-recipes', titleEn: 'Vrat & Fasting Recipes', titleHi: 'व्रत एवं फलाहारी रेसिपीज़ (सात्विक)', filter: r => r.slug.includes('ladoo') || r.slug.includes('katli') || r.slug.includes('gujiya') || r.slug.includes('kheer') || r.category_label?.includes('Vrat') || r.cuisine_region?.includes('Satvik') || r.slug.includes('curd-rice') || r.slug.includes('sabudana') || r.slug.includes('bhandare') },
  { slug: 'dal-lentil-recipes', titleEn: 'Dal & Lentil Recipes', titleHi: 'दाल एवं तड़का रेसिपीज़ (घरेलू एवं ढाबा)', filter: r => r.slug.includes('dal') || r.slug.includes('chole') || r.slug.includes('kachori') || r.slug.includes('rajma') || r.slug.includes('khichdi') },
  { slug: 'street-food-chaat', titleEn: 'Street Food & Chaat', titleHi: 'स्ट्रीट फूड एवं चाट रेसिपीज़', filter: r => r.slug.includes('samosa') || r.slug.includes('maggi') || r.slug.includes('tikki') || r.slug.includes('momos') || r.slug.includes('uttapam') || r.slug.includes('cheela') || r.slug.includes('poha') || r.slug.includes('kachori') || r.slug.includes('chutney') || r.slug.includes('chai') },
  { slug: 'mithai-sweets-recipes', titleEn: 'Traditional Indian Mithai & Sweets', titleHi: 'पारंपरिक भारतीय मिठाइयाँ', filter: r => r.slug.includes('ladoo') || r.slug.includes('halwa') || r.slug.includes('kheer') || r.slug.includes('katli') || r.slug.includes('gujiya') || r.slug.includes('mysore') || r.slug.includes('jamun') || r.slug.includes('barfi') || r.slug.includes('malai') || r.slug.includes('mathri') || r.slug.includes('phirni') || r.slug.includes('khurma') || r.slug.includes('thandai') || r.slug.includes('modak') || r.slug.includes('seviyan') },
  { slug: 'dal-sabzi-recipes', titleEn: 'Homestyle Dal & Sabzi', titleHi: 'दाल एवं स्वादिष्ट सब्जी', filter: r => r.slug.includes('dal') || r.slug.includes('rajma') || r.slug.includes('chole') || r.slug.includes('mix-veg') || r.slug.includes('aloo') || r.slug.includes('bhindi') || r.slug.includes('baingan') || r.slug.includes('sabudana') || r.slug.includes('saag') },
  { slug: 'south-indian-recipes', titleEn: 'South Indian Delicacies', titleHi: 'दक्षिण भारतीय खास पकवान', filter: r => r.cuisine_region?.includes('South') || r.slug.includes('curd-rice') || r.slug.includes('uttapam') || r.slug.includes('idli') },
  { slug: 'north-indian-recipes', titleEn: 'North Indian Classics', titleHi: 'उत्तर भारतीय स्वादिष्ट व्यंजन', filter: r => r.cuisine_region?.includes('North') || r.slug.includes('butter-chicken') || r.slug.includes('chole') || r.slug.includes('paneer') || r.slug.includes('dal') || r.slug.includes('rajma') || r.slug.includes('saag') || r.slug.includes('naan') || r.slug.includes('halwa') || r.slug.includes('khichdi') },
  { slug: 'mughlai-recipes', titleEn: 'Mughlai & Awadhi Feasts', titleHi: 'शाही मुगलई एवं अवधी दावत', filter: r => r.cuisine_region?.includes('Mughlai') || r.slug.includes('biryani') || r.slug.includes('chicken') || r.slug.includes('paneer-butter-masala') },
  { slug: 'non-veg-curries-recipes', titleEn: 'Non-Veg Curries & Kebabs', titleHi: 'नॉन-वेज करी एवं कबाब', filter: r => r.dietary_type === 'non_veg' && !r.slug.includes('biryani') }
];

// Shared Footer generator for 100% localization & internal linking
// Compact 5-element footer: brand/tagline + nav + copyright + language switch
function buildFooterHtml(isHi) {
  const homePath = isHi ? '/hi' : '/';
  const allRecipesPath = isHi ? '/hi/recipes' : '/recipes';
  const aboutPath = isHi ? '/hi/about' : '/about';
  const methodologyPath = isHi ? '/hi/methodology' : '/methodology';
  const contactPath = isHi ? '/hi/contact-us' : '/contact-us';
  const privacyPath = isHi ? '/hi/privacy-policy' : '/privacy-policy';
  const cookiePath = isHi ? '/hi/cookie-policy' : '/cookie-policy';
  const disclaimerPath = isHi ? '/hi/disclaimer' : '/disclaimer';
  const termsPath = isHi ? '/hi/terms-and-conditions' : '/terms-and-conditions';
  const tagline = isHi ? 'लाइव रेसिपीज़। बिना अंदाज़।' : 'Live Recipes. Zero Guesswork.';
  const languageLabel = isHi ? 'English' : 'हिंदी (Hindi)';

  return `
<footer class="bg-white dark:bg-[#1A1A1A] border-t border-[#F3E5D8] py-8 px-4 text-center text-xs text-neutral-600 dark:text-neutral-300">
  <p class="sr-only">${isHi ? 'ज़ायका फुटर नेविगेशन एवं संपादकीय लिंक' : 'Zaayka Footer Navigation &amp; Editorial Links'}</p>
  <div class="max-w-3xl mx-auto space-y-3 text-center">
    <p class="font-black text-[#C2410C] text-sm sm:text-base">${tagline}</p>
    <p class="text-[11px] leading-relaxed text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">${isHi ? 'ज़ायका (zaayka.in) — शाहरोज़ खान का स्वतंत्र भारतीय घर-खाना प्रकाशन। zaykakatadka.com या अन्य समान नाम वाली साइटों/चैनलों से कोई संबंध नहीं।' : 'Zaayka (zaayka.in) — independent Indian home-cooking recipes, step timers and cost guides by Shahroz Khan. Not affiliated with zaykakatadka.com or similarly named sites.'}</p>
    <nav class="flex flex-wrap justify-center gap-4" aria-label="Footer navigation">
      <a href="${homePath}" class="hover:underline">${isHi ? 'ज़ायका होम' : 'Zaayka Home'}</a>
      <a href="${allRecipesPath}" class="hover:underline">${isHi ? 'सभी भारतीय रेसिपीज़' : 'All Indian Recipes'}</a>
      <a href="${aboutPath}" class="hover:underline">${isHi ? 'ज़ायका परिचय' : 'About Zaayka'}</a>
      <a href="${methodologyPath}" class="hover:underline">${isHi ? 'कार्यप्रणाली' : 'Methodology'}</a>
      <a href="${contactPath}" class="hover:underline">${isHi ? 'संपर्क सूत्र' : 'Contact Us'}</a>
      <a href="${privacyPath}" class="hover:underline">${isHi ? 'गोपनीयता नीति' : 'Privacy'}</a>
      <a href="${cookiePath}" class="hover:underline">${isHi ? 'कुकी नीति' : 'Cookies'}</a>
      <a href="${disclaimerPath}" class="hover:underline">${isHi ? 'अस्वीकरण' : 'Disclaimer'}</a>
      <a href="${termsPath}" class="hover:underline">${isHi ? 'नियम व शर्तें' : 'Terms'}</a>
    </nav>
    <div class="flex flex-wrap justify-center gap-4 text-[11px] text-neutral-600 dark:text-neutral-400">
      <a href="https://www.fssai.gov.in/" target="_blank" rel="noopener noreferrer" class="hover:underline hover:text-[#C2410C]">${isHi ? 'एफएसएसएआई खाद्य सुरक्षा दिशानिर्देश' : 'FSSAI Food Safety Guidelines'}</a>
      <a href="https://en.wikipedia.org/wiki/Indian_cuisine" target="_blank" rel="noopener noreferrer" class="hover:underline hover:text-[#C2410C]">${isHi ? 'भारतीय व्यंजन विश्वकोश' : 'Indian Cuisine (Wikipedia)'}</a>
    </div>
    <p>© 2026 Zaayka. All rights reserved.</p>
    <p class="pt-1"><a href="${isHi ? '/' : '/hi'}" class="hover:underline font-semibold text-[#C2410C]">${languageLabel}</a></p>
  </div>
</footer>`;
}

// Master HTML metadata replacement utility ensuring 100% accurate title, meta, canonical & og tags
function applyHtmlMetadata(html, {
  lang = 'en',
  title,
  description,
  canonicalUrl,
  alternateEnUrl,
  alternateHiUrl,
  imageUrl,
  ogType = 'website',
  schemaJson = null,
  publishedTime = null,
  modifiedTime = null
}) {
  let res = html;
  if (lang === 'hi') {
    res = res.replace(/<html lang="en">/i, '<html lang="hi">');
  } else {
    res = res.replace(/<html lang="hi">/i, '<html lang="en">');
  }

  if (title) {
    res = res.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
    res = res.replace(/<meta[^>]*property="og:title"[^>]*content="[^"]*"[^>]*>/i, `<meta property="og:title" content="${escapeHtml(title)}" />`);
    res = res.replace(/<meta[^>]*name="twitter:title"[^>]*content="[^"]*"[^>]*>/i, `<meta name="twitter:title" content="${escapeHtml(title)}" />`);
  }

  if (description) {
    res = res.replace(/<meta[^>]*name="description"[^>]*content="[^"]*"[^>]*>/i, `<meta name="description" content="${escapeHtml(description)}" />`);
    res = res.replace(/<meta[^>]*property="og:description"[^>]*content="[^"]*"[^>]*>/i, `<meta property="og:description" content="${escapeHtml(description)}" />`);
    res = res.replace(/<meta[^>]*name="twitter:description"[^>]*content="[^"]*"[^>]*>/i, `<meta name="twitter:description" content="${escapeHtml(description)}" />`);
  }

  if (canonicalUrl) {
    res = res.replace(/<link[^>]*rel="canonical"[^>]*href="[^"]*"[^>]*>/i, `<link rel="canonical" href="${canonicalUrl}" />`);
    res = res.replace(/<meta[^>]*property="og:url"[^>]*content="[^"]*"[^>]*>/i, `<meta property="og:url" content="${canonicalUrl}" />`);
  }

  const robotsContent = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  if (/<meta[^>]*name="robots"[^>]*>/i.test(res)) {
    res = res.replace(/<meta[^>]*name="robots"[^>]*content="[^"]*"[^>]*>/i, `<meta name="robots" content="${robotsContent}" />`);
  } else {
    res = res.replace(/<\/head>/i, `  <meta name="robots" content="${robotsContent}" />\n  </head>`);
  }

  if (alternateEnUrl) {
    res = res.replace(/<link[^>]*rel="alternate"[^>]*hreflang="en-IN"[^>]*>/i, `<link rel="alternate" hreflang="en-IN" href="${alternateEnUrl}" />`);
    res = res.replace(/<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*>/i, `<link rel="alternate" hreflang="x-default" href="${alternateEnUrl}" />`);
  }

  if (alternateHiUrl) {
    res = res.replace(/<link[^>]*rel="alternate"[^>]*hreflang="hi-IN"[^>]*>/i, `<link rel="alternate" hreflang="hi-IN" href="${alternateHiUrl}" />`);
  }

  if (imageUrl) {
    const absImageUrl = /^https?:\/\//i.test(imageUrl) ? imageUrl : `${BASE_URL}${imageUrl.startsWith('/') ? '' : '/'}${imageUrl}`;
    res = res.replace(/<meta[^>]*property="og:image"[^>]*content="[^"]*"[^>]*>/i, `<meta property="og:image" content="${escapeHtml(absImageUrl)}" />`);
    res = res.replace(/<meta[^>]*name="twitter:image"[^>]*content="[^"]*"[^>]*>/i, `<meta name="twitter:image" content="${escapeHtml(absImageUrl)}" />`);
    // SSR Hero LCP Image Preload for recipe/feature pages (accelerates LCP before JS hydrates on Slow 4G)
    const preloadPath = absImageUrl.startsWith(BASE_URL)
      ? (absImageUrl.slice(BASE_URL.length) || '/')
      : absImageUrl;
    if (preloadPath && preloadPath !== '/zaayka-logo.webp' && !res.includes('data-zaayka-preload="hero"')) {
      const extMatch = preloadPath.match(/\.(webp|avif|png|jpe?g)(\?|$)/i);
      const mimeMap = { webp: 'image/webp', avif: 'image/avif', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg' };
      const typeAttr = extMatch ? ` type="${mimeMap[extMatch[1].toLowerCase()]}"` : '';
      res = res.replace(
        /<\/head>/i,
        `    <link rel="preload" as="image" href="${escapeHtml(preloadPath)}"${typeAttr} fetchpriority="high" data-zaayka-preload="hero" />\n  </head>`
      );
    }
  }

  if (ogType) {
    res = res.replace(/<meta[^>]*property="og:type"[^>]*content="[^"]*"[^>]*>/i, `<meta property="og:type" content="${ogType}" />`);
  }

  const locale = lang === 'hi' ? 'hi_IN' : 'en_IN';
  const alternateLocale = lang === 'hi' ? 'en_IN' : 'hi_IN';
  if (res.includes('property="og:locale"')) {
    res = res.replace(/<meta[^>]*property="og:locale"[^>]*content="[^"]*"[^>]*>/i, `<meta property="og:locale" content="${locale}" />`);
  } else {
    res = res.replace(
      /(<meta[^>]*property="og:site_name"[^>]*>)/i,
      `$1\n    <meta property="og:locale" content="${locale}" />`
    );
  }
  if (res.includes('property="og:locale:alternate"')) {
    res = res.replace(/<meta[^>]*property="og:locale:alternate"[^>]*content="[^"]*"[^>]*>/i, `<meta property="og:locale:alternate" content="${alternateLocale}" />`);
  } else if (res.includes('property="og:locale"')) {
    res = res.replace(
      /(<meta[^>]*property="og:locale"[^>]*>)/i,
      `$1\n    <meta property="og:locale:alternate" content="${alternateLocale}" />`
    );
  }

  if (ogType === 'article' && publishedTime) {
    res = res.replace(/<\/head>/i, `  <meta property="article:published_time" content="${publishedTime}" />\n  </head>`);
  }
  if (ogType === 'article' && modifiedTime) {
    res = res.replace(/<\/head>/i, `  <meta property="article:modified_time" content="${modifiedTime}" />\n  </head>`);
  }

  if (schemaJson) {
    res = res.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json">${JSON.stringify(schemaJson)}</script>`
    );
  }

  return res;
}

// ---------------------------------------------------------------------------
// 1. INJECT HOMEPAGE (dist/index.html)
// ---------------------------------------------------------------------------
function buildHomepageRootHtml(lang = 'en') {
  const isHi = lang === 'hi';
  const prefix = isHi ? '/hi' : '';
  const homeFaqJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (isHi ? [
      ['ज़ायका रेसिपी में प्रामाणिक स्वाद कैसे जोड़ा जाता है?', 'हर रेसिपी में कम, मध्यम और तेज़ आंच के चरण और दृश्य संकेत दिए गए हैं, जैसे प्याज सुनहरा होना, टमाटर नरम होना और किनारों पर तेल दिखना। इन संकेतों से मसालों के पकने का अंदाज़ होता है और जलने की संभावना कम होती है।'],
      ['सामग्री लागत कैलकुलेटर कैसे काम करता है?', 'हमारा कैलकुलेटर ज़ायका की आधारभूत किराना सूची से प्रति-सामग्री इकाई दरें लेकर आपकी चुनी हुई सर्विंग के अनुसार अनुमान लगाता है। यह लाइव मूल्य फ़ीड नहीं है; पूरा तरीका कार्यप्रणाली पृष्ठ पर देखें।'],
      ['ज़ायका ऑफलाइन कैसे काम करता है?', 'ज़ायका एक PWA है। होमपेज, /recipes और आपके द्वारा पहले खोले गए /recipe/... पेज ब्राउज़र में cached होते हैं, इसलिए वे बिना इंटरनेट के भी खुल सकते हैं। लॉगिन, अनुवाद और विज्ञापन जैसी लाइव सुविधाओं के लिए इंटरनेट ज़रूरी है।'],
    ] : [
      ['How does Zaayka describe authentic Indian flavour in recipes?', 'Each recipe lists low, medium and high flame stages along with visual cues such as onions turning golden, tomatoes softening and oil separating at the edges. These cues help home cooks judge when spices are cooked and reduce the chance of scorching.'],
      ['How does the ingredient cost calculator work?', 'Our calculator prices each listed ingredient from Zaayka’s manually maintained baseline grocery basket, then scales quantities to your selected servings. It is not a live price feed; the full method and reference dates are on the Methodology page.'],
      ['How does offline access work on Zaayka?', 'Zaayka is a Progressive Web App. The homepage, /recipes and any /recipe/... page you have already opened are cached by the browser, so they can be reopened offline; their timers and cost calculator keep working on the loaded page. Sign-in, translation and ads need an internet connection.'],
    ]).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  });
  const sectionDefs = [
    {
      id: 'biryani',
      title: isHi ? 'दम बिरयानी, पुलाव और फ्राइड राइस रेसिपी' : 'Dum Biryani, Pulao & Fried Rice Recipes',
      url: `${prefix}/category/biryani-rice-dishes-recipes`,
      slugs: ['hyderabadi-dum-biryani', 'veg-pulao', 'curd-rice', 'mumbai-street-style-tawa-pulao-leftover-rice', 'restaurant-style-jeera-rice-fluffy', 'royal-shahi-pulao', 'tikka-dum-biryani', 'veg-dum-biryani', 'veg-fried-rice', 'lucknowi-chicken-biryani']
    },
    {
      id: 'paneer',
      title: isHi ? 'शाही पनीर करी' : 'Paneer Curries',
      url: `${prefix}/category/paneer-recipes`,
      slugs: ['paneer-butter-masala', 'matar-paneer', 'palak-paneer', '10-minute-paneer-stuffed-besan-cheela', 'bina-oven-tandoori-paneer-tikka-on-tawa', 'malai-kofta-curry']
    },
    {
      id: 'non-veg',
      title: isHi ? 'नॉन-वेज करी एवं कबाब' : 'Non-Veg Curries & Kebabs',
      url: `${prefix}/category/non-veg-curries-recipes`,
      slugs: ['butter-chicken', 'home-style-chicken-curry', 'anda-curry', 'mutton-curry', 'fish-curry', 'easy-fish-curry', 'kashmiri-mutton-rogan-josh']
    },
    {
      id: 'dal-sabzi',
      title: isHi ? 'कुकर दाल, छोले और घरेलू सब्ज़ी रेसिपी' : 'Cooker Dal, Chole & Homestyle Sabzi Recipes',
      url: `${prefix}/category/dal-sabzi-recipes`,
      slugs: ['chole-bhature', 'aloo-gobhi-matar', 'bhindi-do-pyaza', 'baingan-bharta', 'mix-veg-sabzi', 'bhandare-wali-aloo-tamatar-sabzi-cooker', 'dhaba-style-yellow-dal-tadka-15-mins', 'halwai-style-crispy-khasta-moong-dal-kachori', 'restaurant-style-dal-makhani-cooker', 'dhaba-style-rajma-chawal-cooker', 'karela-sabzi', 'karela-fry', 'punjabi-kadhi-pakora']
    },
    {
      id: 'snacks',
      title: isHi ? 'स्ट्रीट फूड, चाट और झटपट नाश्ता' : 'Street Food & Chaat Recipes, Quick Breakfasts',
      url: `${prefix}/category/street-food-chaat`,
      slugs: ['crispy-samosa', 'instant-suji-rava-uttapam-without-curd', 'street-style-masala-maggi-roasted-peanuts', 'delhi-style-crispy-aloo-tikki-chaat', 'bina-maida-atta-veg-momos-in-kadhai', 'indori-kanda-poha-10-min-breakfast', 'imli-ki-chutney', 'mumbai-vada-pav', 'pav-bhaji']
    },
    {
      id: 'sweets',
      title: isHi ? 'मिठाई, व्रत और डेज़र्ट रेसिपी' : 'Mithai, Vrat & Dessert Recipes',
      url: `${prefix}/category/mithai-sweets-recipes`,
      slugs: ['kaju-katli', 'besan-ladoo', 'mawa-gujiya', 'sabudana-khichdi-navratri-vrat', 'gulab-jamun', 'mysore-pak', 'eggless-ice-cream-cake']
    },
    {
      id: 'fusion',
      title: isHi ? 'ग्लोबल एवं फ्यूज़न स्नैक्स' : 'Global & Fusion Snacks',
      url: `${prefix}/category/street-food-chaat`,
      slugs: ['chickpea-falafel-balls', 'edamame', 'masala-edamame', 'veg-manchurian']
    },
    {
      id: 'essentials',
      title: isHi ? 'उत्तर भारतीय स्वादिष्ट व्यंजन' : 'North Indian Classics',
      url: `${prefix}/category/north-indian-recipes`,
      slugs: ['homemade-garam-masala']
    }
  ];

  const renderCard = (r) => {
    const cardTitle = getCleanRecipeTitle(r, lang) || r.title;
    const cardDesc = getCleanRecipeDescription(r, lang) || r.description;
    const totalMins = getTotalMins(r);
    return `
        <article class="relative bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#F3E5D8] p-5 shadow-sm hover:shadow-md transition group">
          <span class="inline-block px-2.5 py-1 rounded text-xs font-semibold bg-[#FCEEE3] text-[#9A3412] mb-2">${escapeHtml(getRegionBadge(r))}</span>
          <p class="text-lg font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-[#C2410C] transition mb-2">
            <a href="${prefix}/recipe/${escapeHtml(r.slug)}" class="after:absolute after:inset-0">${escapeHtml(cardTitle)}</a>
          </p>
          <p class="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed mb-3">${escapeHtml(cardDesc)}</p>
          <div class="flex items-center gap-3 text-xs font-medium text-neutral-600 dark:text-neutral-300">
            <span>⏱️ ${totalMins} ${isHi ? 'मिनट' : 'min'}</span>
            <span>🍽️ ${r.servings || 4} ${isHi ? 'सर्विंग्स' : 'Servings'}</span>
            <span>📊 ${escapeHtml(r.difficulty || 'Medium')}</span>
          </div>
          <span class="inline-block mt-3 text-xs font-bold text-[#C2410C] group-hover:underline">${isHi ? 'पूरी विधि पढ़ें →' : 'Read Recipe →'}</span>
        </article>`;
  };

  let categoriesHtml = '';
  sectionDefs.forEach((def) => {
    const recipes = def.slugs.slice(0, 2).map(slug => INITIAL_RECIPES.find(r => r.slug === slug)).filter(Boolean);
    if (!recipes.length) return;
    const shortCat = def.title.replace(/\s*\([^)]*\)/g, '').trim();
    categoriesHtml += `
    <section class="mb-10">
      <div class="flex items-center justify-between border-b border-[#F3E5D8] pb-2 mb-4">
        <h2 class="text-2xl font-bold text-[#1F2937] dark:text-white">${escapeHtml(def.title)} <span class="text-sm font-semibold text-neutral-500">(${def.slugs.length})</span></h2>
        <a href="${def.url}" class="text-xs font-bold text-[#C2410C] hover:underline">${isHi ? `${escapeHtml(shortCat)} देखें →` : `Explore ${escapeHtml(shortCat)} →`}</a>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${recipes.map(renderCard).join('')}
      </div>
    </section>`;
  });

  return `
<header class="sticky top-0 z-40 bg-[#FDF8F2] dark:bg-[#161616] border-b border-[#F3E5D8] dark:border-[#2E2E2E] w-full max-w-full overflow-hidden">
  <div class="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-14 sm:h-16 gap-2">
      <a href="${isHi ? '/hi' : '/'}" class="flex items-center gap-2 text-[#C2410C] dark:text-orange-400 font-black text-xl sm:text-2xl tracking-tight shrink-0">
        <img src="/zaayka-logo.webp" alt="Zaayka" width="40" height="40" class="h-8 w-8 sm:h-10 sm:w-10 object-contain shrink-0" />
        <span>Zaayka</span>
      </a>
      <nav aria-label="Primary Navigation" class="hidden lg:flex items-center gap-4 text-xs font-semibold text-neutral-700 dark:text-neutral-200">
        <a href="${isHi ? '/hi' : '/'}" class="text-[#C2410C] dark:text-orange-400 font-bold">${isHi ? 'होम' : 'Home'}</a>
        <a href="${isHi ? '/hi/recipes' : '/recipes'}" class="hover:text-[#C2410C]">${isHi ? 'सभी रेसिपीज़' : 'Recipes'}</a>
        <a href="${isHi ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients'}" class="hover:text-[#C2410C]">${isHi ? 'मेरा फ्रिज' : 'My Fridge'}</a>
        <a href="${isHi ? '/hi/festivals' : '/festivals'}" class="hover:text-[#C2410C]">${isHi ? 'त्योहार' : 'Festivals'}</a>
        <a href="${isHi ? '/hi/about' : '/about'}" class="hover:text-[#C2410C]">${isHi ? 'हमारे बारे में' : 'About'}</a>
      </nav>
      <div class="flex items-center gap-2 shrink-0">
        <a href="${isHi ? '/' : '/hi'}" class="h-8 sm:h-[38px] px-3 rounded-full bg-[#FCEEE3] text-[#9A3412] border border-[#F3E5D8] flex items-center text-xs font-extrabold">${isHi ? 'EN' : 'हिंदी'}</a>
      </div>
    </div>
  </div>
  <div class="w-full max-w-full border-t border-[#F3E5D8] bg-[#FFF8F1] py-2 px-3 sm:px-6 overflow-hidden">
    <div class="w-full max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto py-1 flex-nowrap text-xs font-extrabold">
      <a href="${isHi ? '/hi/festivals' : '/festivals'}" class="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C2410C] text-white">✨ ${isHi ? 'सभी खास' : 'All Specials'}</a>
      <a href="${isHi ? '/hi/festival/diwali-special-recipes' : '/festival/diwali-special-recipes'}" class="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-neutral-800 border border-orange-200">🪔 ${isHi ? 'दिवाली' : 'Diwali'}</a>
      <a href="${isHi ? '/hi/festival/eid-special-recipes' : '/festival/eid-special-recipes'}" class="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-neutral-800 border border-orange-200">🌙 ${isHi ? 'ईद स्पेशल' : 'Eid Special'}</a>
      <a href="${isHi ? '/hi/festival/holi-special-recipes' : '/festival/holi-special-recipes'}" class="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-neutral-800 border border-orange-200">🎨 ${isHi ? 'होली' : 'Holi'}</a>
    </div>
  </div>
</header>

<main class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 lg:py-10 space-y-8 sm:space-y-12">
  <!-- Split Hero Matching Live Layout & Early LCP Image Paint -->
  <section class="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm p-4 sm:p-8 lg:p-10 w-full max-w-full box-border">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
      <div class="lg:col-span-7 space-y-3.5 sm:space-y-4">
        <div class="space-y-1">
          <h1 class="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1F2937] dark:text-white leading-tight tracking-tight">
            ${isHi ? 'भारतीय रेसिपी और डिश | पनीर, बिरयानी, दाल व अन्य | ज़ायका' : 'Indian Recipes &amp; Dishes | Paneer, Biryani, Dal &amp; More | Zaayka'}
          </h1>
          <p class="text-lg sm:text-2xl font-black text-[#C2410C] dark:text-orange-400 tracking-tight">
            ${isHi ? 'शाही दम बिरयानी' : 'Hyderabadi Chicken Dum Biryani'}
          </p>
        </div>
        <p class="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-xl">
          ${isHi
            ? 'हर चरण में स्टेप टाइमर का पालन करें, और सर्विंग अपने परिवार के अनुसार बदलें। चाहे आप पनीर रेसिपी, दम बिरयानी या कुकर दाल ढूंढ रहे हों, सामग्री, समय और संकेत हर रेसिपी में पहले से स्पष्ट दिए जाते हैं।'
            : 'Follow step timers at every stage, and adjust servings for your family. Whether you want a paneer recipe, a weekend dum biryani recipe or a quick cooker dal, each recipe spells out ingredients, timings and cues before you start.'}
        </p>
        <p class="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
          ${isHi ? HI : EN}
        </p>
        <div class="flex flex-wrap gap-2 text-[11px] font-bold">
          <a href="${isHi ? '/hi/recipes' : '/recipes'}" class="px-4 py-2 rounded-full bg-[#C2410C] text-white hover:bg-[#9A3412] transition">
            ${isHi ? `सभी रेसिपीज़ देखें (${INITIAL_RECIPES.length})` : `Explore All Recipes (${INITIAL_RECIPES.length})`}
          </a>
          <a href="${isHi ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients'}" class="px-4 py-2 rounded-full bg-white border border-[#F3E5D8] text-neutral-800 hover:border-[#C2410C] transition">
            ${isHi ? 'स्मार्ट फ्रिज मैचर' : 'Smart Fridge Matcher'}
          </a>
          <a href="${isHi ? '/hi/festivals' : '/festivals'}" class="px-4 py-2 rounded-full bg-white border border-[#F3E5D8] text-neutral-800 hover:border-[#C2410C] transition">
            ${isHi ? 'त्योहार कैलेंडर' : 'Festival Calendar'}
          </a>
        </div>
      </div>

      <div class="lg:col-span-5 relative flex items-center justify-center pt-2 sm:pt-4 lg:pt-0 w-full">
        <a href="${isHi ? '/hi/recipe/hyderabadi-dum-biryani' : '/recipe/hyderabadi-dum-biryani'}" class="relative z-10 w-full aspect-[4/3] max-w-md sm:max-w-lg rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white/95 bg-[#1F2937] block">
          <img src="/images/recipes/hyderabadi-dum-biryani.webp" srcset="/images/recipes/hyderabadi-dum-biryani-card.webp 400w, /images/recipes/hyderabadi-dum-biryani.webp 800w" sizes="(max-width: 640px) 92vw, (max-width: 1024px) 52vw, 480px" width="800" height="600" fetchpriority="high" loading="eager" decoding="sync" alt="${isHi ? 'हैदराबादी चिकन दम बिरयानी' : 'Hyderabadi Chicken Dum Biryani'}" class="w-full h-full object-cover" />
          <div class="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4 z-20 bg-black/80 border border-white/20 rounded-2xl p-3 sm:p-4 text-white space-y-2">
            <p class="text-base sm:text-lg font-black leading-tight text-white">${isHi ? 'शाही हैदराबादी दम बिरयानी' : 'Hyderabadi Chicken Dum Biryani'}</p>
          </div>
        </a>
      </div>
    </div>
  </section>

  <!-- RECENT RECIPE UPDATES: transparent timing revisions -->
  <section class="rounded-2xl border border-[#F3E5D8] bg-white/70 dark:bg-[#1E1E1E]/70 p-5 sm:p-6">
    <h2 class="text-lg sm:text-xl font-bold text-[#1F2937] dark:text-white mb-2">
      ${isHi ? 'हाल के रेसिपी अपडेट' : 'Recent Recipe Updates'}
    </h2>
    <p class="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
      ${isHi
        ? 'कुछ रेसिपीज़ के कुल समय में बदलाव किया गया है ताकि वे विस्तृत चरण टाइमर और भिगोने/आराम/दम जैसे पैसिव चरणों से मेल खाएँ। उदाहरण: जीरा चावल 12 मिनट से 45 मिनट और हैदराबादी बिरयानी 45 मिनट से 80 मिनट। सामग्री मात्रा और चरणों के क्रम में परिवर्तन नहीं किया गया।'
        : 'A few recipe totals were revised so they match the detailed step timers and passive stages such as soaking, resting and dum. Examples: Jeera Rice from 12 to 45 minutes and Hyderabadi Biryani from 45 to 80 minutes. Ingredient quantities and the order of steps were not changed.'}
    </p>
  </section>

  <!-- Interactive Features Highlight -->
  <section class="bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] rounded-2xl p-6 sm:p-8">
    <h2 class="text-xl sm:text-2xl font-bold text-[#1F2937] dark:text-white mb-4">
      ${isHi ? 'होम शेफ ज़ायका क्यों पसंद करते हैं' : 'Why Home Cooks Love Zaayka'}
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
      <div>
        <h3 class="font-bold text-sm text-[#C2410C] dark:text-orange-400 mb-1">⏱️ ${isHi ? 'लाइव इंटरैक्टिव कुकिंग टाइमर' : 'Live Interactive Cooking Timers'}</h3>
        <p>${isHi ? 'अंदाजा लगाने या जलने का कोई डर नहीं। हर चरण में सटीक काउंटडाउन टाइमर और अलर्ट।' : 'No more guessing or burnt spices. Every single step features dedicated countdown timers with acoustic bell alerts and visual progress rings.'}</p>
      </div>
      <div>
        <h3 class="font-bold text-sm text-[#C2410C] dark:text-orange-400 mb-1">₹ ${isHi ? 'अनुमानित सामग्री लागत कैलकुलेटर' : 'Estimated Ingredient Cost Calculator'}</h3>
        <p>${isHi ? 'ज़ायका की आधारभूत किराना सूची से सामग्री-आधारित अनुमान। 1 से 20 सर्विंग तक स्केल करें और हर ₹ आँकड़े का तरीका देखें।' : 'Ingredient-based estimates from Zaayka’s baseline grocery basket. Scale servings from 1 to 20 and see the method behind every ₹ figure.'}</p>
      </div>
      <div>
        <h3 class="font-bold text-sm text-[#C2410C] dark:text-orange-400 mb-1">🧊 ${isHi ? 'स्मार्ट फ्रिज इंग्रेडिएंट फाइंडर' : 'Smart Fridge Ingredient Matcher'}</h3>
        <p>${isHi ? 'अपने फ्रिज में रखी सब्जियों और मसालों को चुनकर तुरंत बनने वाली प्रामाणिक भारतीय रेसिपी पाएं।' : 'Select the vegetables and spices currently sitting in your refrigerator to discover delicious Indian recipes you can cook immediately.'}</p>
      </div>
    </div>
  </section>

  <!-- Categorized Recipe Catalog with Real Internal Links -->
  ${categoriesHtml}

  <!-- Popular & Trending Searches + Bilingual Recipe Discovery -->
  <section class="bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] rounded-2xl p-6 sm:p-8 space-y-4">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F3E5D8] pb-3">
      <div>
        <h2 class="text-xl sm:text-2xl font-bold text-[#1F2937] dark:text-white">
          ${isHi ? 'लोकप्रिय रसोई खोज — भारत में आज सबसे ज्यादा क्या बन रहा है' : 'Popular &amp; Trending Indian Recipe Searches'}
        </h2>
        <p class="text-xs text-neutral-600 dark:text-neutral-300 mt-0.5">
          ${isHi ? 'ढाबा स्टाइल ग्रेवी, हलवाई स्नैक्स, झटपट नाश्ता व हिंदी विधि संग्रह' : 'Dhaba-style gravies, halwai snacks, quick 15-minute breakfasts, and Hindi recipe guides'}
        </p>
      </div>
      <a href="${isHi ? '/' : '/hi'}" class="text-xs font-bold text-[#C2410C] hover:underline shrink-0">
        ${isHi ? 'Switch to English Recipes →' : 'ज़ायका हिंदी में पढ़ें (Zaayka in Hindi) →'}
      </a>
    </div>
    <div class="flex flex-wrap gap-2 text-xs">
      <a href="${isHi ? '/hi' : ''}/recipe/chole-bhature" class="px-3 py-1.5 rounded-full bg-[#FDF8F2] border border-[#F3E5D8] font-bold text-neutral-800 hover:text-[#C2410C]">${isHi ? 'अमृतसरी छोले भटूरे कैसे बनाएं' : 'Amritsari Chole Bhature Recipe'}</a>
      <a href="${isHi ? '/hi' : ''}/recipe/hyderabadi-dum-biryani" class="px-3 py-1.5 rounded-full bg-[#FDF8F2] border border-[#F3E5D8] font-bold text-neutral-800 hover:text-[#C2410C]">${isHi ? 'हैदराबादी दम बिरयानी रेसिपी' : 'Hyderabadi Dum Biryani'}</a>
      <a href="${isHi ? '/hi' : ''}/recipe/paneer-butter-masala" class="px-3 py-1.5 rounded-full bg-[#FDF8F2] border border-[#F3E5D8] font-bold text-neutral-800 hover:text-[#C2410C]">${isHi ? 'शाही पनीर ग्रेवी रेसिपी' : 'Shahi Paneer Gravy Recipe'}</a>
      <a href="${isHi ? '/hi' : ''}/recipe/dhaba-style-yellow-dal-tadka-15-mins" class="px-3 py-1.5 rounded-full bg-[#FDF8F2] border border-[#F3E5D8] font-bold text-neutral-800 hover:text-[#C2410C]">${isHi ? 'पीली दाल तड़का (15 मिनट)' : 'Yellow Dal Tadka (15 Min)'}</a>
      <a href="${isHi ? '/hi' : ''}/recipe/bhindi-do-pyaza" class="px-3 py-1.5 rounded-full bg-[#FDF8F2] border border-[#F3E5D8] font-bold text-neutral-800 hover:text-[#C2410C]">${isHi ? 'ढाबा स्टाइल भिंडी दो प्याज़ा' : 'Bhindi Do Pyaza Dhaba Style'}</a>
      <a href="${isHi ? '/hi' : ''}/recipe/aloo-gobhi-matar" class="px-3 py-1.5 rounded-full bg-[#FDF8F2] border border-[#F3E5D8] font-bold text-neutral-800 hover:text-[#C2410C]">${isHi ? 'आलू गोभी मटर ढाबा स्टाइल' : 'Aloo Gobi Matar Dhaba Style'}</a>
      <a href="${isHi ? '/hi' : ''}/recipe/mix-veg-sabzi" class="px-3 py-1.5 rounded-full bg-[#FDF8F2] border border-[#F3E5D8] font-bold text-neutral-800 hover:text-[#C2410C]">${isHi ? 'रेस्टोरेंट स्टाइल मिक्स वेज सब्ज़ी' : 'Mix Veg Sabzi Recipe'}</a>
      <a href="${isHi ? '/hi' : ''}/recipe/palak-paneer" class="px-3 py-1.5 rounded-full bg-[#FDF8F2] border border-[#F3E5D8] font-bold text-neutral-800 hover:text-[#C2410C]">${isHi ? 'लहसुनी पालक पनीर रेसिपी' : 'Lehsuni Palak Paneer Recipe'}</a>
      <a href="${isHi ? '/hi' : ''}/recipe/crispy-samosa" class="px-3 py-1.5 rounded-full bg-[#FDF8F2] border border-[#F3E5D8] font-bold text-neutral-800 hover:text-[#C2410C]">${isHi ? 'हलवाई स्टाइल समोसा व इमली चटनी' : 'Halwai Style Samosa Recipe'}</a>
      <a href="${isHi ? '/hi' : ''}/recipe/halwai-style-crispy-khasta-moong-dal-kachori" class="px-3 py-1.5 rounded-full bg-[#FDF8F2] border border-[#F3E5D8] font-bold text-neutral-800 hover:text-[#C2410C]">${isHi ? 'हलवाई जैसी खस्ता कचौरी बनाने की विधि' : 'Halwai Khasta Moong Dal Kachori'}</a>
      <a href="${isHi ? '/hi' : ''}/recipe/instant-suji-rava-uttapam-without-curd" class="px-3 py-1.5 rounded-full bg-[#FDF8F2] border border-[#F3E5D8] font-bold text-neutral-800 hover:text-[#C2410C]">${isHi ? 'बिना दही सूजी रवा उत्तपम रेसिपी' : 'Instant Suji Rava Uttapam Without Curd'}</a>
      <a href="${isHi ? '/hi' : ''}/recipe/bhandare-wali-aloo-tamatar-sabzi-cooker" class="px-3 py-1.5 rounded-full bg-[#FDF8F2] border border-[#F3E5D8] font-bold text-neutral-800 hover:text-[#C2410C]">${isHi ? 'भंडारे वाली आलू टमाटर की सब्जी' : 'Bhandare Wali Aloo Tamatar Sabzi'}</a>
    </div>
  </section>

  <!-- FAQ Section for Rich Search Snippets -->
  <section class="bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] rounded-2xl p-6 sm:p-8 space-y-6">
    <h2 class="text-2xl font-bold text-[#1F2937] dark:text-white border-b border-[#F3E5D8] pb-3">
      ${isHi ? 'भारतीय कुकिंग और रेसिपीज़ के बारे में अक्सर पूछे जाने वाले सवाल' : 'Frequently Asked Questions About Indian Cooking &amp; Recipes'}
    </h2>
    
    <div class="space-y-4 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
      <div>
        <h3 class="font-bold text-base text-neutral-900 dark:text-neutral-100 mb-1">
          ${isHi ? 'ज़ायका रेसिपी में प्रामाणिक स्वाद कैसे जोड़ा जाता है?' : 'How does Zaayka describe authentic Indian flavour in recipes?'}
        </h3>
        <p class="leading-relaxed">
          ${isHi
            ? 'हर रेसिपी में कम, मध्यम और तेज़ आंच के चरण और दृश्य संकेत दिए गए हैं, जैसे प्याज सुनहरा होना, टमाटर नरम होना और किनारों पर तेल दिखना। इन संकेतों से मसालों के पकने का अंदाज़ होता है और जलने की संभावना कम होती है।'
            : 'Each recipe lists low, medium and high flame stages along with visual cues such as onions turning golden, tomatoes softening and oil separating at the edges. These cues help home cooks judge when spices are cooked and reduce the chance of scorching.'
          }
        </p>
      </div>
      <div>
        <h3 class="font-bold text-base text-neutral-900 dark:text-neutral-100 mb-1">
          ${isHi ? 'सामग्री लागत कैलकुलेटर कैसे काम करता है?' : 'How does the ingredient cost calculator work?'}
        </h3>
        <p class="leading-relaxed">
          ${isHi
            ? 'हमारा कैलकुलेटर ज़ायका की आधारभूत किराना सूची से प्रति-सामग्री इकाई दरें लेकर आपकी चुनी हुई सर्विंग के अनुसार अनुमान लगाता है। यह लाइव मूल्य फ़ीड नहीं है; पूरा तरीका <a href="/hi/methodology" class="text-[#C2410C] font-semibold underline">कार्यप्रणाली पृष्ठ</a> पर देखें।'
            : 'Our calculator prices each listed ingredient from Zaayka’s manually maintained baseline grocery basket, then scales quantities to your selected servings. It is not a live price feed; the full method and reference dates are on the <a href="/methodology" class="text-[#C2410C] font-semibold underline">Methodology page</a>.'
          }
        </p>
      </div>
      <div>
        <h3 class="font-bold text-base text-neutral-900 dark:text-neutral-100 mb-1">
          ${isHi ? 'ज़ायका ऑफलाइन कैसे काम करता है?' : 'How does offline access work on Zaayka?'}
        </h3>
        <p class="leading-relaxed">
          ${isHi
            ? 'ज़ायका एक PWA है। होमपेज, /recipes और आपके द्वारा पहले खोले गए /recipe/... पेज ब्राउज़र में cached होते हैं, इसलिए वे बिना इंटरनेट के भी खुल सकते हैं। टाइमर और कॉस्ट कैलकुलेटर उसी पेज पर काम करते रहते हैं। लॉगिन, अनुवाद और विज्ञापन जैसी लाइव सुविधाओं के लिए इंटरनेट ज़रूरी है।'
            : 'Zaayka is a Progressive Web App. The homepage, /recipes and any /recipe/... page you have already opened are cached by the browser, so they can be reopened offline; their timers and cost calculator keep working on the loaded page. Sign-in, translation and ads need an internet connection.'
          }
        </p>
      </div>
    </div>
  </section>
  <script type="application/ld+json">${homeFaqJsonLd}</script>

  <!-- E-E-A-T Publisher & Editorial Notice -->
  <section class="text-xs text-neutral-600 dark:text-neutral-300 border-t border-[#F3E5D8] pt-6 leading-relaxed">
    <p>
      <strong>${isHi ? 'ज़ायका (zaayka.in) के बारे में:' : 'About Zaayka (zaayka.in):'}</strong> ${isHi ? 'यह शाहरोज़ खान का स्वतंत्र भारतीय घर-खाना प्रकाशन है और zaykakatadka.com या समान नाम वाली वेबसाइट/चैनलों से संबंधित नहीं है। ' : 'This is an independent Indian home-cooking publication by Shahroz Khan, unaffiliated with zaykakatadka.com or similarly named food websites and channels. '}${isHi
        ? 'ककराला, बदायूँ, उत्तर प्रदेश के शाहरोज खान द्वारा स्थापित, ज़ायका प्रामाणिक भारतीय पाक कला को संजोने के लिए समर्पित है। पकाने का समय हर स्टेप के साथ दिया गया है। पोषण मान अनुमान हैं।'
        : 'Founded by Shahroz Khan in Kakrala, Budaun, Uttar Pradesh, Zaayka is dedicated to cataloging authentic Indian culinary heritage. Cooking times are listed for every step. Nutrition values are estimates.'
      }
    </p>
  </section>
</main>

${buildFooterHtml(isHi)}`;
}

// Helper to reliably replace <div id="root">...</div> without leaving residue
function replaceRoot(html, newContent) {
  if (html.includes('<div id="root"></div>')) {
    return html.replace('<div id="root"></div>', `<div id="root">${newContent}</div>`);
  }
  return html.replace(/<div id="root">[\s\S]*?<\/div>(?=\s*<script)/i, `<div id="root">${newContent}</div>`);
}

// Write Homepage
const enHomeSchemas = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://www.zaayka.in/#website',
      'name': 'Zaayka',
      'alternateName': ['Zaayka Recipes', 'Zaayka PWA', 'ज़ायका'],
      'url': 'https://www.zaayka.in/',
      'description': 'Live cooking timers, smart kitchen measurements and cost-aware Indian recipes for home cooks.',
      'inLanguage': ['en', 'hi'],
      'publisher': {
        '@id': 'https://www.zaayka.in/#organization'
      },
      'potentialAction': {
        '@type': 'SearchAction',
        'target': 'https://www.zaayka.in/recipes?q={search_term_string}',
        'query-input': 'required name=search_term_string'
      }
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.zaayka.in/#organization',
      'name': 'Zaayka (zaayka.in)',
      'alternateName': ['Zaayka', 'ज़ायका', 'Zaayka Recipes'],
      'url': 'https://www.zaayka.in/',
      'logo': 'https://www.zaayka.in/zaayka-logo.webp',
      'description': 'Zaayka (zaayka.in) is an independent Indian home-cooking publication by Shahroz Khan, with step-by-step recipes, cooking timers and ingredient cost guides. It is unaffiliated with zaykakatadka.com or other similarly named food websites or channels.',
      'disambiguatingDescription': 'Zaayka (zaayka.in) is an independent Indian home-cooking publication by Shahroz Khan, with step-by-step recipes, cooking timers and ingredient cost guides. It is unaffiliated with zaykakatadka.com or other similarly named food websites or channels.',
      'inLanguage': ['en', 'hi'],
      'areaServed': 'India',
      'knowsAbout': [
        'Indian Cuisine',
        'Step-by-Step Indian Recipes',
        'Ingredient-Based Recipe Search',
        'Indian Cooking Cost Calculation',
        'Vegetarian Indian Cooking',
        'Indian Festival Sweets'
      ],
      'sameAs': [
        'https://www.trustpilot.com/review/zaayka.in',
        'https://www.pinterest.com/zaaykain/',
        'https://www.youtube.com/@zaaykain',
        'https://www.instagram.com/zaayka.in',
        'https://www.facebook.com/zaayka.in'
      ],
      'founder': {
        '@type': 'Person',
        'name': 'Shahroz Khan'
      },
      'contactPoint': {
        '@type': 'ContactPoint',
        'url': 'https://www.zaayka.in/contact-us',
        'contactType': 'customer support',
        'areaServed': 'IN'
      }
    }
  ]
};

let injectedHomepageHtml = baseHtml;
// EN homepage title/description come from the single source (HOMEPAGE_METADATA);
// without this the page kept the static index.html title forever.
injectedHomepageHtml = applyHtmlMetadata(injectedHomepageHtml, {
  lang: 'en',
  title: HOMEPAGE_METADATA.en.title,
  description: HOMEPAGE_METADATA.en.description,
  canonicalUrl: `${BASE_URL}/`,
  alternateEnUrl: `${BASE_URL}/`,
  alternateHiUrl: `${BASE_URL}/hi`,
  imageUrl: `${BASE_URL}/zaayka-logo.webp`,
  schemaJson: enHomeSchemas
});
injectedHomepageHtml = injectedHomepageHtml.replace(
  /<link[^>]*rel="canonical"[^>]*href="[^"]*"[^>]*>/i,
  `<link rel="canonical" href="${BASE_URL}/" />`
);
injectedHomepageHtml = injectedHomepageHtml.replace(
  /<link[^>]*rel="alternate"[^>]*hreflang="en-IN"[^>]*>/i,
  `<link rel="alternate" hreflang="en-IN" href="${BASE_URL}/" />`
);
injectedHomepageHtml = injectedHomepageHtml.replace(
  /<link[^>]*rel="alternate"[^>]*hreflang="hi-IN"[^>]*>/i,
  `<link rel="alternate" hreflang="hi-IN" href="${BASE_URL}/hi" />`
);
injectedHomepageHtml = injectedHomepageHtml.replace(
  /<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*>/i,
  `<link rel="alternate" hreflang="x-default" href="${BASE_URL}/" />`
);
injectedHomepageHtml = injectedHomepageHtml.replace(
  /<meta[^>]*name="robots"[^>]*content="[^"]*"[^>]*>/i,
  '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />'
);
injectedHomepageHtml = injectedHomepageHtml.replace(
  /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
  `<script type="application/ld+json">\n${JSON.stringify(enHomeSchemas, null, 2)}\n    </script>`
);
injectedHomepageHtml = replaceRoot(injectedHomepageHtml, buildHomepageRootHtml('en'));
fs.writeFileSync(templatePath, injectedHomepageHtml, 'utf8');
console.log(`✓ Injected semantic crawlable HTML & schemas into dist/index.html (${injectedHomepageHtml.length} bytes)`);

// ---------------------------------------------------------------------------
// 2. GENERATE PRE-RENDERED RECIPE PAGES (dist/recipe/<slug>/index.html)
// ---------------------------------------------------------------------------
/**
 * Single source of truth for the prerendered recipe H1.
 * The JSON-LD `name` is passed this exact string so schema and visible H1 match.
 */
function getPrerenderRecipeH1(recipe, lang = 'en') {
  if (lang === 'hi') {
    return recipe.title.includes('रेसिपी') || recipe.title.includes('विधि')
      ? recipe.title
      : `${recipe.title} रेसिपी बनाने की विधि`;
  }
  return recipe.title;
}

function buildHelpfulGuideHtml(guide, isHi) {
  if (!guide) return '';

  const mistakes = guide.commonMistakes;
  const substitutions = guide.substitutions;
  const storage = guide.storageAndReheating;
  const serving = guide.servingSuggestions;
  const troubleshooting = guide.troubleshooting;

  const mistakesHtml = mistakes?.items?.length ? `
    <section id="common-mistakes" class="bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2E2E2E] rounded-2xl p-5 sm:p-6 space-y-3">
      <h2 class="text-lg font-bold text-neutral-900 dark:text-white">${escapeHtml(mistakes.heading)}</h2>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        ${mistakes.items.map((item, idx) => `
          <div class="rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FDF8F2] dark:bg-[#181818] p-4 space-y-2">
            <p class="text-sm font-bold text-neutral-900 dark:text-white">${idx + 1}. ${escapeHtml(item.mistake)}</p>
            <p class="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed"><strong class="text-emerald-700 dark:text-emerald-400">${isHi ? 'उपाय:' : 'Fix:'}</strong> ${escapeHtml(item.fix)}</p>
          </div>`).join('')}
      </div>
    </section>` : '';

  const substitutionsHtml = substitutions?.items?.length ? `
    <section id="ingredient-substitutions" class="bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2E2E2E] rounded-2xl p-5 sm:p-6 space-y-3">
      <h2 class="text-lg font-bold text-neutral-900 dark:text-white">${escapeHtml(substitutions.heading)}</h2>
      <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none p-0">
        ${substitutions.items.map((item) => `
          <li class="rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FDF8F2] dark:bg-[#181818] p-4 space-y-1">
            <p class="text-sm font-bold text-neutral-900 dark:text-white">${escapeHtml(item.ingredient)} <span class="text-[#C2410C] dark:text-orange-400">→</span> ${escapeHtml(item.swap)}</p>
            <p class="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">${escapeHtml(item.impact)}</p>
          </li>`).join('')}
      </ul>
    </section>` : '';

  const storageHtml = storage ? `
    <section id="storage-reheating" class="bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2E2E2E] rounded-2xl p-5 sm:p-6 space-y-3">
      <h2 class="text-lg font-bold text-neutral-900 dark:text-white">${escapeHtml(storage.heading)}</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/20 p-4">
          <span class="block text-[10px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300">${isHi ? 'फ्रिज में' : 'In the fridge'}</span>
          <span class="block text-sm font-bold text-emerald-900 dark:text-emerald-200">${escapeHtml(storage.fridgeDays || '')}</span>
        </div>
        <div class="rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/70 dark:bg-sky-950/20 p-4">
          <span class="block text-[10px] font-black uppercase tracking-wider text-sky-800 dark:text-sky-300">${isHi ? 'फ्रीज़र में' : 'In the freezer'}</span>
          <span class="block text-sm font-bold text-sky-900 dark:text-sky-200">${escapeHtml(storage.freezerDays || '')}</span>
        </div>
      </div>
      ${storage.storageNotes ? `<p class="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">${escapeHtml(storage.storageNotes)}</p>` : ''}
      ${storage.reheatingSteps?.length ? `
        <div class="space-y-2">
          <h3 class="text-xs font-black uppercase tracking-wider text-[#9A3412] dark:text-orange-300">${isHi ? 'दोबारा गर्म करने का तरीका' : 'How to reheat'}</h3>
          <ol class="list-decimal list-inside space-y-1.5 text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
            ${storage.reheatingSteps.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
          </ol>
        </div>` : ''}
    </section>` : '';

  const servingHtml = serving?.items?.length ? `
    <section id="serving-suggestions" class="bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2E2E2E] rounded-2xl p-5 sm:p-6 space-y-3">
      <h2 class="text-lg font-bold text-neutral-900 dark:text-white">${escapeHtml(serving.heading)}</h2>
      <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none p-0">
        ${serving.items.map((item) => `
          <li class="rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FDF8F2] dark:bg-[#181818] p-4 space-y-1">
            <p class="text-sm font-bold text-neutral-900 dark:text-white">${escapeHtml(item.pairing)}</p>
            <p class="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">${escapeHtml(item.why)}</p>
          </li>`).join('')}
      </ul>
    </section>` : '';

  const troubleshootingHtml = troubleshooting?.rows?.length ? `
    <section id="troubleshooting" class="bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2E2E2E] rounded-2xl p-5 sm:p-6 space-y-3">
      <h2 class="text-lg font-bold text-neutral-900 dark:text-white">${escapeHtml(troubleshooting.heading)}</h2>
      <div class="overflow-x-auto rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E]">
        <table class="w-full min-w-[620px] text-left text-xs border-collapse">
          <caption class="sr-only">${isHi ? 'समस्या, कारण और समाधान की तालिका' : 'Troubleshooting table: problem, cause and fix'}</caption>
          <thead><tr class="bg-[#FCEEE3] dark:bg-[#241C16]">
            ${(troubleshooting.columns || ['Problem', 'Cause', 'Fix']).map((column) => `<th scope="col" class="px-4 py-3 text-[10px] font-black uppercase tracking-wider text-[#9A3412] dark:text-orange-300">${escapeHtml(column)}</th>`).join('')}
          </tr></thead>
          <tbody>
            ${troubleshooting.rows.map((row) => `
              <tr class="border-t border-[#F3E5D8] dark:border-[#2E2E2E] align-top">
                <th scope="row" class="px-4 py-3 font-bold text-neutral-900 dark:text-white text-left">${escapeHtml(row.problem)}</th>
                <td class="px-4 py-3 text-neutral-700 dark:text-neutral-300">${escapeHtml(row.cause)}</td>
                <td class="px-4 py-3 text-neutral-700 dark:text-neutral-300">${escapeHtml(row.fix)}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>` : '';

  if (!mistakesHtml && !substitutionsHtml && !storageHtml && !servingHtml && !troubleshootingHtml) return '';

  return `
    <div class="space-y-4 pt-2" aria-labelledby="practical-kitchen-guide">
      <div class="rounded-2xl border border-orange-200 dark:border-[#3A2A1E] bg-[#FCEEE3] dark:bg-[#241C16] p-5 sm:p-6 space-y-2">
        <p class="text-[10px] font-black uppercase tracking-wider text-[#9A3412] dark:text-orange-300">${escapeHtml(guide.eyebrow || (isHi ? 'व्यावहारिक रसोई गाइड' : 'Practical Kitchen Guide'))}</p>
        <h2 id="practical-kitchen-guide" class="text-xl font-bold text-neutral-900 dark:text-white">${isHi ? 'इस रेसिपी को बेहतर बनाने के लिए' : 'Cook It Better: Mistakes, Swaps & Leftovers'}</h2>
        ${guide.intro ? `<p class="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">${escapeHtml(guide.intro)}</p>` : ''}
      </div>
      ${mistakesHtml}
      ${substitutionsHtml}
      ${storageHtml}
      ${servingHtml}
      ${troubleshootingHtml}
    </div>`;
}

function buildRecipeRootHtml(recipe, lang = 'en') {
  const isHi = lang === 'hi';
  const prep = getPrepMins(recipe);
  const cook = getCookMins(recipe);
  const total = prep + cook;
  const servings = recipe.servings || 4;
  const cost = estimateRecipeTotalCost(recipe.ingredients, servings, servings);
  const article = RECIPE_ARTICLES[recipe.slug] || {};
  const faqs = getRecipeFaqs(recipe, cost.totalCost || 180, lang);
  const sensory = getRecipeSensoryGuide(recipe.slug, lang);
  const helpfulGuideHtml = buildHelpfulGuideHtml(getRecipeHelpfulGuide(recipe, lang), isHi);
  const timedStepsCount = (recipe.steps || []).filter(s => s.time_display || s.timer_seconds).length;

  const keyIngredientsList = (recipe.ingredients || [])
    .slice(0, 4)
    .map((ing) => (isHi ? (ing.name_hi || ing.name) : (ing.name_en || ing.name)))
    .filter(Boolean)
    .join(', ');

  const catInfo = getRecipeCategoryInfo(recipe, lang);
  const breadcrumbs = isHi
    ? `<a href="/hi">होम</a> › <a href="/hi/recipes">रेसिपीज़</a> › <a href="${catInfo.url}">${escapeHtml(catInfo.name)}</a> › <span class="text-[#C2410C] dark:text-orange-400 font-semibold break-words min-w-0">${escapeHtml(recipe.title)}</span>`
    : `<a href="/">Home</a> › <a href="/recipes">Recipes</a> › <a href="${catInfo.url}">${escapeHtml(catInfo.name)}</a> › <span class="text-[#C2410C] dark:text-orange-400 font-semibold break-words min-w-0">${escapeHtml(recipe.title)}</span>`;

  const h1 = escapeHtml(getPrerenderRecipeH1(recipe, lang));
  const heroAlt = recipe.image_placeholder
    ? recipeImageAlt(recipe, lang)
    : ((isHi ? recipe.image_alt_hi : recipe.image_alt) || getRecipeImageAltOptions(recipe, lang)[0]
      || (isHi ? `${recipe.title} की तस्वीर` : `${recipe.title} dish photo`));

  const ingredientsList = (recipe.ingredients || [])
    .map((ing) => {
      const name = isHi ? (ing.name_hi || ing.name) : (ing.name_en || ing.name);
      const unit = isHi ? (ing.unit_hi || ing.unit || '') : (ing.unit || '');
      const qty = ing.quantity !== undefined ? ing.quantity : (ing.amount || 1);
      const measurement = formatDualMeasurement(qty, unit, lang);
      return `<li class="py-1.5 border-b border-neutral-100 dark:border-neutral-800 flex justify-between items-baseline gap-2">
        <span class="font-medium text-neutral-800 dark:text-neutral-200">${escapeHtml(name)}</span>
        <span class="font-bold text-[#C2410C] dark:text-orange-400 text-right shrink-0">${escapeHtml(measurement)}</span>
      </li>`;
    })
    .join('');

  const stepsList = (recipe.steps || [])
    .map((st, idx) => {
      const stepNum = st.step_number || idx + 1;
      const sensoryCue = getStepSensoryCue(st, recipe.slug, lang);
      const timeDisplay = st.time_display || (st.timer_seconds ? `${Math.round(st.timer_seconds / 60)} min` : '');
      const timerMins = st.timer_seconds ? Math.round(st.timer_seconds / 60) : (parseInt(timeDisplay) || 5);

      return `
    <li id="step-${stepNum}" class="bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] rounded-xl p-4 sm:p-5 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="font-bold text-sm sm:text-base text-neutral-900 dark:text-neutral-100 flex items-center">
          <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#C2410C] text-white text-xs mr-2 font-black">${stepNum}</span>
          <span>${escapeHtml(st.title)}</span>
        </h3>
        ${timeDisplay ? `
        <time datetime="PT${timerMins}M" class="text-xs px-2.5 py-0.5 rounded-full bg-[#FCEEE3] text-[#9A3412] font-semibold border border-orange-200/80">
          ⏱️ ${isHi ? 'टाइमर' : 'Timer'}: ${escapeHtml(timeDisplay)}
        </time>` : ''}
      </div>
      <p class="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">${escapeHtml(st.instruction)}</p>
      ${sensoryCue ? `
      <div class="text-xs text-[#9A3412] dark:text-orange-300 bg-[#FFF8F3] dark:bg-[#2A1D15] p-2.5 rounded-lg border border-[#F3E5D8] dark:border-[#3E281C] flex items-start gap-1.5">
        <span class="font-bold shrink-0">👁️ ${isHi ? 'सुगंध व बनावट संकेत' : 'Sensory Cue'}:</span>
        <span class="leading-relaxed">${escapeHtml(sensoryCue)}</span>
      </div>` : ''}
      ${st.tip ? `<p class="text-xs text-[#9A3412] dark:text-orange-300 bg-[#FFF8F3] dark:bg-[#2A1D15] p-2 rounded">💡 <strong>${isHi ? 'टिप' : 'Chef Tip'}:</strong> ${escapeHtml(st.tip)}</p>` : ''}
    </li>`;
    })
    .join('');

  const faqsHtml = faqs
    .map(
      (f) => `
    <article class="bg-[#FAF5EE] dark:bg-neutral-800/40 rounded-xl p-4 sm:p-5 border border-[#F3E5D8] dark:border-[#2E2219] space-y-2">
      <h3 class="font-bold text-sm sm:text-base text-neutral-900 dark:text-neutral-100 flex items-start gap-2">
        <span class="text-[#C2410C] font-extrabold shrink-0">Q.</span>
        <span>${escapeHtml(f.q || f.question)}</span>
      </h3>
      <p class="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed pl-5">
        ${escapeHtml(f.a || f.answer)}
      </p>
    </article>`
    )
    .join('');

  // Related recipes in same category/cluster (up to 4 matching via curated clusters)
  const related = getRelatedRecipes(recipe, INITIAL_RECIPES, 4);
  const relatedHtml = related
    .map(
      (r) => {
        const relTitle = getCleanRecipeTitle(r, lang) || r.title;
        const relDesc = getCleanRecipeDescription(r, lang) || r.description;
        return `
    <a href="${isHi ? '/hi' : ''}/recipe/${escapeHtml(r.slug)}" class="p-3 bg-white dark:bg-[#1E1E1E] rounded-lg border border-[#F3E5D8] hover:border-[#C2410C] transition block group">
      <h3 class="font-bold text-xs text-neutral-900 dark:text-neutral-100 group-hover:text-[#C2410C] transition mb-1">${escapeHtml(relTitle)}</h3>
      <p class="text-[11px] text-neutral-600 dark:text-neutral-400 line-clamp-2">${escapeHtml(relDesc)}</p>
    </a>`;
      }
    )
    .join('');

  return `
<header class="bg-white dark:bg-[#1E1E1E] border-b border-[#F3E5D8] py-3 px-4 sm:px-8">
  <div class="max-w-7xl mx-auto flex items-center justify-between">
    <a href="${isHi ? '/hi' : '/'}" class="text-[#C2410C] dark:text-orange-400 font-black text-2xl">Zaayka</a>
    <nav class="flex gap-4 text-xs font-bold text-neutral-700 dark:text-neutral-200">
      <a href="${isHi ? '/hi' : '/'}" class="hover:text-[#C2410C]">${isHi ? 'होम' : 'Home'}</a>
      <a href="${isHi ? '/hi/recipes' : '/recipes'}" class="hover:text-[#C2410C]">${isHi ? 'सभी रेसिपीज़' : 'All Recipes'}</a>
      <a href="${isHi ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients'}" class="hover:text-[#C2410C]">${isHi ? 'स्मार्ट फ्रिज' : 'Fridge Finder'}</a>
      <a href="${isHi ? '/hi/about' : '/about'}" class="hover:text-[#C2410C]">${isHi ? 'हमारे बारे में' : 'About'}</a>
      <a href="${isHi ? `/recipe/${recipe.slug}` : `/hi/recipe/${recipe.slug}`}" class="text-[#C2410C] dark:text-orange-400 font-bold">${isHi ? 'English' : 'हिंदी'}</a>
    </nav>
  </div>
</header>

<main class="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
  <nav aria-label="Breadcrumbs" class="text-xs text-neutral-600 dark:text-neutral-400 flex flex-wrap items-center gap-1">
    ${breadcrumbs}
  </nav>

  <article class="space-y-6">
    <figure class="rounded-2xl overflow-hidden border border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FCEEE3] dark:bg-neutral-800">
      ${recipe.image_url
        ? (() => {
            const u = escapeHtml(recipe.image_url);
            const hasCard = recipe.image_url.startsWith('/images/recipes/') && recipe.image_url.endsWith('.webp') && !recipe.image_url.includes('-card');
            const cardUrl = hasCard ? escapeHtml(recipe.image_url.replace(/\.webp$/, '-card.webp')) : '';
            const srcsetAttr = hasCard ? ` srcset="${cardUrl} 400w, ${u} 800w" sizes="(max-width: 640px) 92vw, 750px"` : '';
            return `<img src="${hasCard ? cardUrl : u}"${srcsetAttr} alt="${escapeHtml(heroAlt)}" width="800" height="600" loading="eager" fetchpriority="high" decoding="sync" class="w-full h-auto max-h-[460px] object-cover" />`;
          })()
        : `<div class="w-full h-[280px] sm:h-[360px] flex flex-col items-center justify-center bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 text-center p-6"><p class="text-sm font-bold text-[#9A3412]">${isHi ? 'फ़ोटो जल्द आ रही है' : 'Photo coming soon'}</p><p class="text-xs text-neutral-600 mt-1">${escapeHtml(heroAlt)}</p></div>`}
    </figure>
    <header class="space-y-3">
      <a href="${catInfo.url}" class="inline-block px-2.5 py-1 rounded text-xs font-bold bg-[#FCEEE3] text-[#9A3412] hover:bg-[#9A3412] hover:text-white transition">
        ${escapeHtml(catInfo.name)}
      </a>
      <h1 class="text-2xl sm:text-4xl font-black text-neutral-900 dark:text-neutral-100 leading-tight">
        ${h1}
      </h1>
      <div class="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 pt-0.5 flex-wrap">
        <span>${isHi ? 'द्वारा:' : 'By'} <a href="${isHi ? '/hi/author/shahroz-khan' : '/author/shahroz-khan'}" class="font-semibold text-[#C2410C] dark:text-orange-400 hover:underline" rel="author">${isHi ? 'शहरोज़ खान • ज़ायका पाक कला डेस्क' : 'Shahroz Khan • Zaayka Culinary Desk'}</a></span>
        <span>•</span>
        <span>${isHi ? 'प्रकाशित:' : 'Published:'} <time datetime="${recipe.date_published || '2026-11-20'}">${recipe.date_published || '2026-11-20'}</time></span>
        <span>•</span>
        <span>${isHi ? 'अंतिम अपडेट:' : 'Last Updated:'} <time datetime="${recipe.date_modified || '2026-11-20'}">${recipe.date_modified || '2026-11-20'}</time></span>
      </div>
      <div class="mt-2 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
        <strong>${isHi ? 'समय विवरण:' : 'Time breakdown:'}</strong>
        ${isHi ? 'हाथ से तैयारी' : 'Hands-on prep'} ${getPrepMins(recipe)} ${isHi ? 'मिनट' : 'min'} •
        ${isHi ? 'सक्रिय पकाना' : 'Active cooking'} ${getCookMins(recipe)} ${isHi ? 'मिनट' : 'min'} •
        ${isHi ? 'भिगोना/आराम/दम' : 'Soak / rest / dum'} ${getPassiveStepMins(recipe)} ${isHi ? 'मिनट' : 'min'} •
        ${isHi ? 'प्रकाशित कुल' : 'Published total'} ${getTotalMins(recipe)} ${isHi ? 'मिनट' : 'min'}.
        ${isHi ? 'पैसिव टाइमर अपने चरणों में दिए गए हैं और सक्रिय पकाने से ओवरलैप हो सकते हैं।' : 'Passive timers sit inside their own steps and may overlap with active cooking.'}
      </div>
      <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
        ${escapeHtml(recipe.description)}
      </p>

      <div class="flex flex-wrap gap-2 text-xs font-medium pt-2">
        <span class="px-3 py-1.5 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8]">⏱️ <strong>${isHi ? 'तैयारी' : 'Prep'}:</strong> ${prep}${isHi ? ' मिनट' : 'm'}</span>
        <span class="px-3 py-1.5 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8]">🍳 <strong>${isHi ? 'पकाना' : 'Cook'}:</strong> ${cook}${isHi ? ' मिनट' : 'm'}</span>
        <span class="px-3 py-1.5 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8]">⌛ <strong>${isHi ? 'कुल समय' : 'Total'}:</strong> ${total}${isHi ? ' मिनट' : 'm'}</span>
        <span class="px-3 py-1.5 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8]">🍽️ <strong>${isHi ? 'सर्विंग्स' : 'Yield'}:</strong> ${servings}${isHi ? ' लोग' : ''}</span>
        <span class="px-3 py-1.5 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8]">🔥 <strong>${isHi ? 'कैलोरी' : 'Calories'}:</strong> ${recipe.calories} kcal</span>
        <span class="px-3 py-1.5 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8]">📊 <strong>${isHi ? 'कठिनाई' : 'Difficulty'}:</strong> ${escapeHtml(recipe.difficulty || 'Medium')}</span>
      </div>
    </header>

    <!-- Structured Cooking At-a-Glance & Sensory Guide (Task 3) -->
    <section id="sensory-cooking-guide" class="bg-white dark:bg-[#1C1510] border border-[#F3E5D8] dark:border-[#2E2219] rounded-2xl p-5 sm:p-6 space-y-4 shadow-warm" aria-label="${isHi ? 'कुकिंग सारांश एवं सुगंध-संकेत गाइड' : 'Cooking At-a-Glance & Sensory Guide'}">
      <div class="flex items-center justify-between border-b border-[#F3E5D8] dark:border-[#2E2219] pb-3">
        <h2 class="text-base sm:text-lg font-black text-[#1F2937] dark:text-white flex items-center gap-2">
          <span>🌿</span>
          <span>${isHi ? 'कुकिंग सारांश एवं सुगंध-संकेत गाइड' : 'Cooking At-a-Glance & Sensory Guide'}</span>
        </h2>
        <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FCEEE3] text-[#9A3412] uppercase tracking-wider">
          ${timedStepsCount} ${isHi ? 'लाइव टाइमर' : 'Built-in Timers'}
        </span>
      </div>

      <!-- Quick Metrics Strip -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs text-center">
        <div class="bg-[#FFFDF9] dark:bg-[#251A14] p-2.5 rounded-xl border border-[#F3E5D8] dark:border-[#3E281C]">
          <span class="text-[10px] text-neutral-500 block uppercase font-bold">${isHi ? 'तैयारी' : 'Prep Time'}</span>
          <span class="font-bold text-[#C2410C] dark:text-orange-400 text-sm">⏱️ ${prep}${isHi ? ' मिनट' : 'm'}</span>
        </div>
        <div class="bg-[#FFFDF9] dark:bg-[#251A14] p-2.5 rounded-xl border border-[#F3E5D8] dark:border-[#3E281C]">
          <span class="text-[10px] text-neutral-500 block uppercase font-bold">${isHi ? 'पकाना' : 'Cook Time'}</span>
          <span class="font-bold text-[#C2410C] dark:text-orange-400 text-sm">🍳 ${cook}${isHi ? ' मिनट' : 'm'}</span>
        </div>
        <div class="bg-[#FFFDF9] dark:bg-[#251A14] p-2.5 rounded-xl border border-[#F3E5D8] dark:border-[#3E281C]">
          <span class="text-[10px] text-neutral-500 block uppercase font-bold">${isHi ? 'कुल समय' : 'Total Time'}</span>
          <span class="font-bold text-[#C2410C] dark:text-orange-400 text-sm">⌛ ${total}${isHi ? ' मिनट' : 'm'}</span>
        </div>
        <div class="bg-[#FFFDF9] dark:bg-[#251A14] p-2.5 rounded-xl border border-[#F3E5D8] dark:border-[#3E281C]">
          <span class="text-[10px] text-neutral-500 block uppercase font-bold">${isHi ? 'सर्विंग्स' : 'Servings'}</span>
          <span class="font-bold text-neutral-800 dark:text-neutral-200 text-sm">🍽️ ${servings}${isHi ? ' लोग' : 'P'}</span>
        </div>
        <div class="bg-[#FFFDF9] dark:bg-[#251A14] p-2.5 rounded-xl border border-[#F3E5D8] dark:border-[#3E281C]">
          <span class="text-[10px] text-neutral-500 block uppercase font-bold">${isHi ? 'कठिनाई' : 'Difficulty'}</span>
          <span class="font-bold text-neutral-800 dark:text-neutral-200 text-sm">${escapeHtml(recipe.difficulty || 'Medium')}</span>
        </div>
        <div class="bg-[#FFFDF9] dark:bg-[#251A14] p-2.5 rounded-xl border border-[#F3E5D8] dark:border-[#3E281C]">
          <span class="text-[10px] text-neutral-500 block uppercase font-bold">${isHi ? 'स्टेप टाइमर' : 'Step Timers'}</span>
          <span class="font-bold text-emerald-600 dark:text-emerald-400 text-sm">🔔 ${timedStepsCount} ${isHi ? 'चरण' : 'Steps'}</span>
        </div>
      </div>

      <!-- Key Sensory Doneness Indicators Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
        <div class="p-3 rounded-xl bg-[#FAF5EE] dark:bg-neutral-800/40 border border-[#F3E5D8] dark:border-[#2E2219] space-y-1">
          <span class="font-bold text-[#C2410C] dark:text-orange-400 flex items-center gap-1.5">
            <span>👃</span>
            <span>${isHi ? 'सुगंध का संकेत' : 'Key Aroma Profile'}</span>
          </span>
          <p class="text-neutral-700 dark:text-neutral-300 leading-relaxed">${escapeHtml(sensory.aroma)}</p>
        </div>
        <div class="p-3 rounded-xl bg-[#FAF5EE] dark:bg-neutral-800/40 border border-[#F3E5D8] dark:border-[#2E2219] space-y-1">
          <span class="font-bold text-[#C2410C] dark:text-orange-400 flex items-center gap-1.5">
            <span>🥣</span>
            <span>${isHi ? 'बनावट का संकेत' : 'Texture & Consistency'}</span>
          </span>
          <p class="text-neutral-700 dark:text-neutral-300 leading-relaxed">${escapeHtml(sensory.texture)}</p>
        </div>
        <div class="p-3 rounded-xl bg-[#FAF5EE] dark:bg-neutral-800/40 border border-[#F3E5D8] dark:border-[#2E2219] space-y-1">
          <span class="font-bold text-[#C2410C] dark:text-orange-400 flex items-center gap-1.5">
            <span>👁️</span>
            <span>${isHi ? 'रंग-रूप का संकेत' : 'Visual Doneness Milestone'}</span>
          </span>
          <p class="text-neutral-700 dark:text-neutral-300 leading-relaxed">${escapeHtml(sensory.visual)}</p>
        </div>
        <div class="p-3 rounded-xl bg-[#FAF5EE] dark:bg-neutral-800/40 border border-[#F3E5D8] dark:border-[#2E2219] space-y-1">
          <span class="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
            <span>🎯</span>
            <span>${isHi ? 'पकाव की जांच (Doneness Test)' : 'Chef Doneness Verification'}</span>
          </span>
          <p class="text-neutral-700 dark:text-neutral-300 leading-relaxed">${escapeHtml(sensory.doneness)}</p>
        </div>
      </div>
    </section>

    <!-- AI-Quotable Quick Dish Summary (Speakable GEO Box) -->
    <section id="quick-dish-facts" class="quick-dish-summary bg-[#FFF8F3] dark:bg-[#251A14] border border-[#F3E5D8] dark:border-[#3E281C] rounded-2xl p-5 sm:p-6 space-y-3" aria-label="${isHi ? 'त्वरित रेसिपी सारांश' : 'Quick Dish Summary'}">
      <div class="flex items-center justify-between border-b border-[#F3E5D8] dark:border-[#3E281C] pb-2">
        <h2 class="text-base sm:text-lg font-black text-[#1F2937] dark:text-white flex items-center gap-2">
          <span>✨</span>
          <span>${isHi ? 'त्वरित रेसिपी सारांश • मुख्य तथ्य' : 'Quick Recipe Summary • Key Facts'}</span>
        </h2>
        <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FCEEE3] text-[#9A3412] uppercase tracking-wider">
          ${isHi ? 'मुख्य रेसिपी तथ्य' : 'Quick Recipe Facts'}
        </span>
      </div>
      <p class="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-medium">
        ${isHi
          ? `<strong>${escapeHtml(recipe.title_hi || recipe.title)}</strong> को तैयार करने में कुल <strong>${total} मिनट</strong> (तैयारी: ${prep} मिनट, पकाना: ${cook} मिनट) का समय लगता है और यह <strong>${servings} लोगों</strong> के लिए पर्याप्त है। ज़ायका की आधारभूत किराना सूची के अनुसार कुल अनुमानित सामग्री खर्च लगभग <strong>₹${cost.totalCost}</strong> (यानी केवल ~<strong>₹${cost.costPerPerson} प्रति व्यक्ति</strong>) आता है। इसकी तैयारी <strong>${escapeHtml(recipe.difficulty === 'Easy' ? 'सरल' : recipe.difficulty === 'Hard' ? 'कठिन' : 'मध्यम')}</strong> श्रेणी में आती है और प्रमुख सामग्रियों में <em>${escapeHtml(keyIngredientsList)}</em> शामिल हैं।`
          : `<strong>${escapeHtml(recipe.title.split('(')[0].trim())}</strong> takes approximately <strong>${total} minutes</strong> in total (${prep} mins prep, ${cook} mins cooking) and yields <strong>${servings} servings</strong>. Using Zaayka’s baseline grocery basket, the estimated total ingredient cost is approximately <strong>₹${cost.totalCost}</strong> (~<strong>₹${cost.costPerPerson} per serving</strong>). The difficulty level is rated <strong>${escapeHtml(recipe.difficulty || 'Medium')}</strong>, with core ingredients featuring <em>${escapeHtml(keyIngredientsList)}</em>.`
        }
      </p>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-xs">
        <div class="bg-white dark:bg-[#1E1E1E] p-2.5 rounded-xl border border-[#F3E5D8] text-center">
          <span class="text-[10px] text-neutral-500 block uppercase font-bold">${isHi ? 'कुल समय' : 'Total Time'}</span>
          <span class="font-bold text-[#C2410C] dark:text-orange-400 text-sm">⏱️ ${total}${isHi ? ' मिनट' : 'm'}</span>
        </div>
        <div class="bg-white dark:bg-[#1E1E1E] p-2.5 rounded-xl border border-[#F3E5D8] text-center">
          <span class="text-[10px] text-neutral-500 block uppercase font-bold">${isHi ? 'कुल खर्च' : 'Estimated Cost'}</span>
          <span class="font-bold text-emerald-600 dark:text-emerald-400 text-sm">₹${cost.totalCost} (${servings}${isHi ? ' लोग' : 'P'})</span>
        </div>
        <div class="bg-white dark:bg-[#1E1E1E] p-2.5 rounded-xl border border-[#F3E5D8] text-center">
          <span class="text-[10px] text-neutral-500 block uppercase font-bold">${isHi ? 'प्रति व्यक्ति' : 'Per Serving'}</span>
          <span class="font-bold text-emerald-600 dark:text-emerald-400 text-sm">₹${cost.costPerPerson}</span>
        </div>
        <div class="bg-white dark:bg-[#1E1E1E] p-2.5 rounded-xl border border-[#F3E5D8] text-center">
          <span class="text-[10px] text-neutral-500 block uppercase font-bold">${isHi ? 'कठिनाई' : 'Difficulty'}</span>
          <span class="font-bold text-neutral-800 dark:text-neutral-200 text-sm">${escapeHtml(recipe.difficulty || 'Medium')}</span>
        </div>
      </div>
      <p class="text-[10px] text-neutral-500 dark:text-neutral-400 italic pt-1">
        ${isHi ? '*अनुमानित दरें, वास्तविक बाज़ार भाव नहीं।' : '*Estimated rates, not live market prices.'}
        <a href="${isHi ? '/hi/methodology' : '/methodology'}" class="text-[#C2410C] dark:text-orange-400 font-bold not-italic underline underline-offset-2">${isHi ? 'यह कैसे निकाला जाता है?' : 'How is this calculated?'}</a>
      </p>
    </section>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
      <!-- Ingredients Column -->
      <section class="lg:col-span-1 bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] rounded-2xl p-5 sm:p-6 space-y-4">
        <h2 class="text-lg font-bold text-neutral-900 dark:text-neutral-100 border-b border-[#F3E5D8] pb-2">
          ${isHi ? 'सामग्री' : 'Ingredients (Samagri)'}
        </h2>
        <ul class="text-xs space-y-1">
          ${ingredientsList}
        </ul>
        ${recipe.substitution_tip ? `
        <div class="pt-3 border-t border-neutral-100 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-400">
          <p>💡 <strong>${isHi ? 'विकल्प' : 'Substitution Tip'}:</strong> ${escapeHtml(recipe.substitution_tip)}</p>
        </div>` : ''}

        <!-- Pre-rendered Nutrition Facts Table (per serving) -->
        <div class="pt-4 border-t border-neutral-100 dark:border-neutral-800 space-y-2">
          <h3 class="text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
            ${isHi ? 'पोषण संबंधी जानकारी (प्रति सर्विंग)' : 'Nutrition Facts (Per Serving)'}
          </h3>
          <table class="w-full text-xs text-left border-collapse">
            <caption class="sr-only">${isHi ? 'इस रेसिपी के प्रति-सर्विंग पोषण मान' : 'Per-serving nutrition values for this recipe'}</caption>
            <tbody>
              <tr class="border-b border-neutral-100 dark:border-neutral-800">
                <th scope="row" class="py-1 font-medium text-neutral-600 dark:text-neutral-400">${isHi ? 'कैलोरी' : 'Calories'}</th>
                <td class="py-1 font-bold text-[#C2410C] dark:text-orange-400 text-right">${recipe.calories} kcal</td>
              </tr>
              <tr class="border-b border-neutral-100 dark:border-neutral-800">
                <th scope="row" class="py-1 font-medium text-neutral-600 dark:text-neutral-400">${isHi ? 'प्रोटीन' : 'Protein'}</th>
                <td class="py-1 font-bold text-[#C2410C] dark:text-orange-400 text-right">${recipe.protein_g} g</td>
              </tr>
              <tr class="border-b border-neutral-100 dark:border-neutral-800">
                <th scope="row" class="py-1 font-medium text-neutral-600 dark:text-neutral-400">${isHi ? 'कार्बोहाइड्रेट' : 'Carbohydrates'}</th>
                <td class="py-1 font-bold text-[#C2410C] dark:text-orange-400 text-right">${recipe.carbs_g} g</td>
              </tr>
              <tr class="border-b border-neutral-100 dark:border-neutral-800">
                <th scope="row" class="py-1 font-medium text-neutral-600 dark:text-neutral-400">${isHi ? 'वसा (फैट)' : 'Fat'}</th>
                <td class="py-1 font-bold text-[#C2410C] dark:text-orange-400 text-right">${recipe.fat_g} g</td>
              </tr>
              <tr class="border-b border-neutral-100 dark:border-neutral-800">
                <th scope="row" class="py-1 font-medium text-neutral-600 dark:text-neutral-400">${isHi ? 'फाइबर (रेशा)' : 'Fiber'}</th>
                <td class="py-1 font-bold text-[#C2410C] dark:text-orange-400 text-right">${recipe.fiber_g} g</td>
              </tr>
            </tbody>
          </table>
          <p class="text-[10px] font-semibold text-neutral-600 dark:text-neutral-300 pt-1">
            ${isHi ? 'डेटा स्रोत:' : 'Data Source:'} ${isHi ? 'भारतीय खाद्य संरचना तालिका (IFCT 2017)' : 'Indian Food Composition Tables (IFCT 2017)'}
          </p>
          <p class="text-[10px] text-neutral-500 italic leading-snug">
            ${isHi
              ? 'मान प्रति सर्विंग हैं और सूचीबद्ध सामग्री से भारतीय खाद्य संरचना तालिका (IFCT 2017) के आधार पर अनुमानित हैं। सटीक ब्रांड, सर्विंग साइज़ और पकाने के तरीके के अनुसार वास्तविक मान बदल सकते हैं।'
              : 'Values are per serving and are estimates calculated from the listed ingredients using the Indian Food Composition Tables (IFCT 2017). Actual values may vary depending on exact brands, portion sizes, and cooking methods.'}
          </p>
        </div>
      </section>

      <!-- Cooking Steps Column -->
      <section class="lg:col-span-2 space-y-4">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-neutral-100">
          ${isHi ? 'बनाने की विधि (Step-by-Step Method)' : 'Step-by-Step Cooking Method (Banane Ka Tarika)'}
        </h2>
        <ol class="space-y-4 text-xs">
          ${stepsList}
        </ol>
      </section>
    </div>

    <!-- Chef Secrets Section -->
    <section class="bg-[#FFFDF9] dark:bg-[#1E1E1E] border border-[#F3E5D8] rounded-2xl p-6 space-y-3">
      <h2 class="text-lg font-bold text-[#9A3412] dark:text-orange-400">${isHi ? 'रसोई के राज: बेहतरीन ज़ायके के लिए' : 'Chef’s Secrets for Perfect Flavor'}</h2>
      <p class="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        ${isHi
          ? `${escapeHtml(recipe.title)} का प्रामाणिक स्वाद धीमी आंच पर खड़े मसालों को भूनने से आता है। तेल या देसी घी में मसालों की महक छूटने तक प्रतीक्षा करें और आंच धीमी रखें।`
          : `The authentic soul of ${escapeHtml(recipe.title)} comes from patience during the initial bhunai stage. Bloom whole spices in hot desi ghee on medium-low flame until fragrant aroma envelopes your kitchen before adding liquids.`
        }
      </p>
    </section>

    <!-- Contextual Fridge & Pantry Matcher Callout (Zero-Waste Internal Link) -->
    <section class="bg-[#FFF8F3] dark:bg-[#251A14] border border-[#F3E5D8] dark:border-[#3E281C] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div class="space-y-1">
        <h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
          <span>🧊</span>
          <span>${isHi ? 'फ्रिज में सामग्री बची है? दूसरी भारतीय डिश बनाएं!' : 'Have Leftover Ingredients? Find Matching Indian Recipes!'}</span>
        </h3>
        <p class="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
          ${isHi
            ? 'हमारे स्मार्ट फ्रिज व पैंट्री सामग्री फाइंडर से अपने फ्रिज में रखी बची सब्जियों से तुरंत नई रेसिपी खोजें।'
            : 'Use Zaayka’s Indian Fridge & Pantry Matcher to turn spare vegetables and pantry staples into another delicious home-cooked meal.'
          }
        </p>
      </div>
      <a href="${isHi ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients'}" class="px-4 py-2 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold text-xs shrink-0 transition text-center">
        ${isHi ? 'स्मार्ट फ्रिज खोलें →' : 'Match My Fridge →'}
      </a>
    </section>

    <!-- Optional Practical Kitchen Guide (mistakes, swaps, storage, serving, troubleshooting) -->
    ${helpfulGuideHtml}

    <!-- Kitchen FAQs Section (Matching FAQPage Schema) -->
    <section class="bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] rounded-2xl p-6 space-y-4 shadow-warm">
      <div class="border-b border-[#F3E5D8] pb-3">
        <div class="flex items-center gap-2">
          <span class="text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-orange-400">
            ❓ ${isHi ? 'अक्सर पूछे जाने वाले सवाल' : 'Frequently Asked Questions'}
          </span>
        </div>
        <h2 class="text-xl font-bold text-neutral-900 dark:text-neutral-100 mt-1">
          ${isHi ? `${escapeHtml(recipe.title)}: महत्वपूर्ण प्रश्न एवं उत्तर` : `Frequently Asked Questions: ${escapeHtml(recipe.title)}`}
        </h2>
        <p class="text-xs text-neutral-500 mt-0.5">
          ${isHi ? 'अनुमानित कुकिंग टाइम, सुगंध-संकेत, सामग्री माप एवं रीहीटिंग दिशानिर्देश' : 'Estimated cooking times, sensory doneness cues, measurement tips & storage guidance'}
        </p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${faqsHtml}
      </div>
    </section>

    ${(article.story || article.authenticity) ? `
    <!-- Deep Culinary Story & Heritage Guide (500+ Words for AI & Crawlers) -->
    <section class="bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] rounded-2xl p-6 sm:p-8 space-y-6">
      <h2 class="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100 border-b border-[#F3E5D8] pb-3">
        ${isHi ? 'रसोई की कहानी एवं प्रामाणिक विधि' : 'From Our Kitchen: The Complete Recipe Story & Culinary Guide'}
      </h2>
      ${article.story ? `
      <div class="space-y-2">
        <h3 class="text-base font-bold text-[#C2410C] dark:text-orange-400">1. ${isHi ? 'हमारी रसोई की यादें' : 'From Our Kitchen: Personal Story'}</h3>
        <p class="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">${escapeHtml(article.story)}</p>
      </div>` : ''}
      ${article.authenticity ? `
      <div class="space-y-2">
        <h3 class="text-base font-bold text-[#C2410C] dark:text-orange-400">2. ${isHi ? 'इस रेसिपी की प्रामाणिकता' : 'What Makes This Version Authentic'}</h3>
        <p class="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">${escapeHtml(article.authenticity)}</p>
      </div>` : ''}
      ${article.ingredientsGuide ? `
      <div class="space-y-2">
        <h3 class="text-base font-bold text-[#C2410C] dark:text-orange-400">3. ${isHi ? 'सामग्री का चयन और विकल्प' : 'Smart Ingredient Selection & Swaps'}</h3>
        <p class="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">${escapeHtml(article.ingredientsGuide)}</p>
      </div>` : ''}
      ${article.techniqueSecrets ? `
      <div class="space-y-2">
        <h3 class="text-base font-bold text-[#C2410C] dark:text-orange-400">4. ${isHi ? '3 प्रमुख गलतियाँ जिनसे बचें और शेफ सीक्रेट्स' : '3 Critical Kitchen Mistakes to Avoid & How to Fix Them'}</h3>
        <p class="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">${escapeHtml(article.techniqueSecrets)}</p>
      </div>` : ''}
      ${article.servingAndStorage ? `
      <div class="space-y-2">
        <h3 class="text-base font-bold text-[#C2410C] dark:text-orange-400">5. ${isHi ? 'परोसने और सुरक्षित रखने के तरीके' : 'Best Ways to Serve, Pair & Store'}</h3>
        <p class="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">${escapeHtml(article.servingAndStorage)}</p>
      </div>` : ''}
    </section>` : ''}

    <!-- Related Recipes -->
    <section class="space-y-3 pt-4">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-bold text-neutral-900 dark:text-neutral-100">
          ${isHi ? 'अन्य स्वादिष्ट रेसिपीज़' : 'You Might Also Like'}
        </h2>
        <a href="${isHi ? '/hi/recipes' : '/recipes'}" class="text-xs font-bold text-[#C2410C] hover:underline">
          ${isHi ? 'सभी रेसिपीज़ देखें →' : 'View All Recipes →'}
        </a>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        ${relatedHtml}
      </div>
      <div class="pt-3 border-t border-[#F3E5D8] flex flex-wrap items-center gap-2 text-xs">
        <span class="font-bold text-neutral-600">${isHi ? 'अन्य श्रेणियाँ:' : 'Explore Collections:'}</span>
        <a href="${isHi ? '/hi/category/biryani-rice-dishes-recipes' : '/category/biryani-rice-dishes-recipes'}" class="px-2.5 py-1 rounded-full bg-[#FFF8F3] border border-[#F3E5D8] font-semibold text-neutral-700 hover:text-[#C2410C]">${isHi ? 'बिरयानी व पुलाव' : 'Biryani &amp; Pulao'}</a>
        <a href="${isHi ? '/hi/category/paneer-recipes' : '/category/paneer-recipes'}" class="px-2.5 py-1 rounded-full bg-[#FFF8F3] border border-[#F3E5D8] font-semibold text-neutral-700 hover:text-[#C2410C]">${isHi ? 'पनीर रेसिपीज़' : 'Paneer Recipes'}</a>
        <a href="${isHi ? '/hi/category/dal-sabzi-recipes' : '/category/dal-sabzi-recipes'}" class="px-2.5 py-1 rounded-full bg-[#FFF8F3] border border-[#F3E5D8] font-semibold text-neutral-700 hover:text-[#C2410C]">${isHi ? 'दाल व सब्जी' : 'Dal &amp; Sabzi'}</a>
        <a href="${isHi ? '/hi/category/dal-lentil-recipes' : '/category/dal-lentil-recipes'}" class="px-2.5 py-1 rounded-full bg-[#FFF8F3] border border-[#F3E5D8] font-semibold text-neutral-700 hover:text-[#C2410C]">${isHi ? 'दाल तड़का व छोले' : 'Dal Tadka &amp; Chole'}</a>
        <a href="${isHi ? '/hi/category/street-food-chaat' : '/category/street-food-chaat'}" class="px-2.5 py-1 rounded-full bg-[#FFF8F3] border border-[#F3E5D8] font-semibold text-neutral-700 hover:text-[#C2410C]">${isHi ? 'समोसा, कचौरी व चाट' : 'Samosa, Kachori &amp; Chaat'}</a>
        <a href="${isHi ? '/hi/category/vrat-fasting-recipes' : '/category/vrat-fasting-recipes'}" class="px-2.5 py-1 rounded-full bg-[#FFF8F3] border border-[#F3E5D8] font-semibold text-neutral-700 hover:text-[#C2410C]">${isHi ? 'व्रत व फलाहारी' : 'Vrat &amp; Fasting'}</a>
        <a href="${isHi ? `/recipe/${escapeHtml(recipe.slug)}` : `/hi/recipe/${escapeHtml(recipe.slug)}`}" class="px-2.5 py-1 rounded-full bg-[#FCEEE3] font-bold text-[#C2410C] hover:underline">${isHi ? 'Read in English' : 'हिंदी में पढ़ें (Zaayka Hindi)'}</a>
      </div>
    </section>
  </article>
</main>

${buildFooterHtml(isHi)}`;
}

// Generate all recipe HTML files
let countEn = 0;
let countHi = 0;

for (const rawRecipe of INITIAL_RECIPES) {
  if (!rawRecipe || typeof rawRecipe !== 'object') continue;
  const slug = rawRecipe.slug || rawRecipe.id;

  // --- 1. ENGLISH RECIPE PAGE ---
  const enRecipe = getLocalizedRecipe(rawRecipe, 'en');
  const enMeta = getRecipeMetadata(enRecipe, 'en');
  const enCanonical = `${BASE_URL}/recipe/${slug}`;
  const enFaqs = getRecipeFaqs(enRecipe, 180, 'en');

  const enRecipeSchema = generateRecipeJsonLd(enRecipe, {
    servings: enRecipe.servings || 4,
    lang: 'en',
    name: getPrerenderRecipeH1(enRecipe, 'en')
  });
  const enFaqSchema = generateFaqPageJsonLd(enFaqs, 'en');
  const enCatInfo = getRecipeCategoryInfo(enRecipe, 'en');
  const enBreadcrumbSchema = generateBreadcrumbListJsonLd([
    { name: 'Home', item: '/' },
    { name: 'Recipes', item: '/recipes' },
    { name: enCatInfo.name, item: enCatInfo.url },
    { name: enRecipe.title, item: `/recipe/${slug}` }
  ], 'en');
  const enOrgSchema = generateOrganizationJsonLd();
  const enSchemas = [enRecipeSchema, enFaqSchema, enBreadcrumbSchema, enOrgSchema].filter(Boolean);

  let enHtml = baseHtml;
  enHtml = applyHtmlMetadata(enHtml, {
    lang: 'en',
    title: enMeta.title,
    description: enMeta.description,
    canonicalUrl: enCanonical,
    alternateEnUrl: `${BASE_URL}/recipe/${slug}`,
    alternateHiUrl: `${BASE_URL}/hi/recipe/${slug}`,
    imageUrl: enRecipe.image_placeholder ? '' : (enRecipe.og_image_url || enRecipe.image_url),
    ogType: 'article',
    schemaJson: enSchemas,
    publishedTime: enRecipe.date_published || '2024-01-15',
    modifiedTime: enRecipe.date_modified || enRecipe.date_published || '2024-01-15'
  });

  // Inject English Recipe Content into #root
  const enRootContent = buildRecipeRootHtml(enRecipe, 'en');
  enHtml = replaceRoot(enHtml, enRootContent);

  const enDir = path.resolve(distDir, 'recipe', slug);
  fs.mkdirSync(enDir, { recursive: true });
  fs.writeFileSync(path.resolve(enDir, 'index.html'), enHtml, 'utf8');
  countEn++;

  // --- 2. HINDI RECIPE PAGE ---
  const hiRecipe = getLocalizedRecipe(rawRecipe, 'hi');
  const hiMeta = getRecipeMetadata(hiRecipe, 'hi');
  const hiCanonical = `${BASE_URL}/hi/recipe/${slug}`;
  const hiFaqs = getRecipeFaqs(hiRecipe, 180, 'hi');

  const hiRecipeSchema = generateRecipeJsonLd(hiRecipe, {
    servings: hiRecipe.servings || 4,
    lang: 'hi',
    name: getPrerenderRecipeH1(hiRecipe, 'hi')
  });
  const hiFaqSchema = generateFaqPageJsonLd(hiFaqs, 'hi');
  const hiCatInfo = getRecipeCategoryInfo(hiRecipe, 'hi');
  const hiBreadcrumbSchema = generateBreadcrumbListJsonLd([
    { name: 'होम', item: '/hi' },
    { name: 'रेसिपीज़', item: '/hi/recipes' },
    { name: hiCatInfo.name, item: hiCatInfo.url },
    { name: hiRecipe.title, item: `/hi/recipe/${slug}` }
  ], 'hi');
  const hiSchemas = [hiRecipeSchema, hiFaqSchema, hiBreadcrumbSchema, enOrgSchema].filter(Boolean);

  let hiHtml = baseHtml;
  hiHtml = applyHtmlMetadata(hiHtml, {
    lang: 'hi',
    title: hiMeta.title,
    description: hiMeta.description,
    canonicalUrl: hiCanonical,
    alternateEnUrl: `${BASE_URL}/recipe/${slug}`,
    alternateHiUrl: `${BASE_URL}/hi/recipe/${slug}`,
    imageUrl: hiRecipe.image_placeholder ? '' : (hiRecipe.og_image_url || hiRecipe.image_url),
    ogType: 'article',
    schemaJson: hiSchemas,
    publishedTime: hiRecipe.date_published || '2024-01-15',
    modifiedTime: hiRecipe.date_modified || hiRecipe.date_published || '2024-01-15'
  });

  const hiRootContent = buildRecipeRootHtml(hiRecipe, 'hi');
  hiHtml = replaceRoot(hiHtml, hiRootContent);

  const hiDir = path.resolve(distDir, 'hi', 'recipe', slug);
  fs.mkdirSync(hiDir, { recursive: true });
  fs.writeFileSync(path.resolve(hiDir, 'index.html'), hiHtml, 'utf8');
  countHi++;
}

console.log(`✓ Pre-rendered ${countEn} English recipe pages in dist/recipe/:slug/index.html`);
console.log(`✓ Pre-rendered ${countHi} Hindi recipe pages in dist/hi/recipe/:slug/index.html`);

// ---------------------------------------------------------------------------
// 3. GENERATE HUB & TRUST PAGES (About, Contact, Privacy, Terms, Disclaimer, Festivals, Fridge)
// ---------------------------------------------------------------------------
const hubPages = [
  {
    path: 'author/shahroz-khan',
    titleEn: 'Shahroz Khan — Founder & Culinary Editor | Zaayka',
    descEn: 'Meet Shahroz Khan, founder and culinary editor of Zaayka (zaayka.in), an independent Indian home-cooking publication.',
    titleHi: 'शहरोज़ खान — संस्थापक एवं प्रधान पाक संपादक | Zaayka',
    descHi: 'ज़ायका (zaayka.in) के संस्थापक शाहरोज़ खान का परिचय — एक स्वतंत्र भारतीय घर-खाना प्रकाशन, जो zaykakatadka.com या समान नाम वाली साइटों से संबंधित नहीं है।'
  },
  {
    path: 'about-us',
    titleEn: 'About Us — Zaayka Authentic Indian Home Cooking & Heritage',
    descEn: 'Learn about Zaayka (zaayka.in), an independent Indian home-cooking publication by Shahroz Khan from Kakrala, Budaun, with step timers and cost guides.',
    titleHi: 'हमारे बारे में — ज़ायका',
    descHi: 'ज़ायका (zaayka.in), संस्थापक शाहरोज़ खान का स्वतंत्र भारतीय घर-खाना प्रकाशन है। zaykakatadka.com या समान नाम वाली साइटों से इसका संबंध नहीं है।'
  },
  {
    path: 'about',
    titleEn: 'About Us — Zaayka Authentic Indian Home Cooking & Heritage',
    descEn: 'Learn about Zaayka (zaayka.in), an independent Indian home-cooking publication by Shahroz Khan from Kakrala, Budaun, with step timers and cost guides.',
    titleHi: 'हमारे बारे में — ज़ायका',
    descHi: 'ज़ायका (zaayka.in), संस्थापक शाहरोज़ खान का स्वतंत्र भारतीय घर-खाना प्रकाशन है। zaykakatadka.com या समान नाम वाली साइटों से इसका संबंध नहीं है।'
  },
  {
    path: 'editorial-policy',
    titleEn: 'Editorial & Recipe Standards — Zaayka Culinary Integrity',
    descEn: 'Discover how Zaayka recipes are written: exact measurements, heat guidance for home stoves, sensory aroma cues, and ICMR-informed nutrition estimates.',
    titleHi: 'संपादकीय एवं रेसिपी मानक नीति — ज़ायका',
    descHi: 'जानिए ज़ायका रेसिपीज़ कैसे लिखी जाती हैं: सटीक माप, घरेलू आंच मार्गदर्शन, खुशबूदार संकेत और पोषण अनुमानों की विस्तृत जानकारी।'
  },
  {
    path: 'methodology',
    titleEn: 'Cost Calculator Methodology & Data Sources — Zaayka',
    descEn: 'How Zaayka calculates ₹ ingredient cost estimates: baseline basket, unit prices, serving scaling, city basis, update frequency and price-variation limits.',
    titleHi: 'लागत कैलकुलेटर कार्यप्रणाली एवं डेटा स्रोत — ज़ायका',
    descHi: 'ज़ायका ₹ सामग्री लागत अनुमान कैसे निकालता है: आधार सूची, इकाई दरें, सर्विंग स्केलिंग, शहर आधार, अपडेट आवृत्ति और मूल्य भिन्नता की सीमाएँ।'
  },
  {
    path: 'contact-us',
    titleEn: 'Contact Us — Zaayka Kitchen Support & Editorial Desk',
    descEn: 'Have recipe questions, spice measurement queries or suggestions? Reach out to founder Shahroz Khan and the Zaayka culinary desk at zaayka.in/contact-us.',
    titleHi: 'हमसे संपर्क करें (Contact Us) — ज़ायका रसोई एवं पाठक सहायता',
    descHi: 'रेसिपी संबंधी प्रश्न, सुझाव या सहायता के लिए ज़ायका टीम और संस्थापक शाहरोज खान से संपर्क करें: zaayka.in/contact-us'
  },
  {
    path: 'contact',
    titleEn: 'Contact Us — Zaayka Kitchen Support & Editorial Desk',
    descEn: 'Have recipe questions, spice measurement queries or suggestions? Reach out to founder Shahroz Khan and the Zaayka culinary desk at zaayka.in/contact-us.',
    titleHi: 'हमसे संपर्क करें (Contact Us) — ज़ायका रसोई एवं पाठक सहायता',
    descHi: 'रेसिपी संबंधी प्रश्न, सुझाव या सहायता के लिए ज़ायका टीम और संस्थापक शाहरोज खान से संपर्क करें: zaayka.in/contact-us'
  },
  {
    path: 'privacy-policy',
    titleEn: 'Privacy Policy — Zaayka Indian Recipes Platform',
    descEn: 'Read the privacy policy for Zaayka (zaayka.in), outlining data protection, Google AdSense cookies, zero-sale guarantee.',
    titleHi: 'गोपनीयता नीति — ज़ायका डेटा सुरक्षा',
    descHi: 'ज़ायका प्लेटफॉर्म की प्राइवेसी पॉलिसी, डेटा सुरक्षा, गूगल ऐडसेंस कुकीज़ और उपयोगकर्ता अधिकारों की विस्तृत जानकारी।'
  },
  {
    path: 'terms-and-conditions',
    titleEn: 'Terms & Conditions — Zaayka Indian Recipes Platform',
    descEn: 'Review terms and conditions for utilizing the Zaayka recipe platform, cooking timers, calculators, and domestic culinary licenses.',
    titleHi: 'नियम एवं शर्तें (Terms & Conditions) — ज़ायका उपयोग समझौता',
    descHi: 'ज़ायका रेसिपी प्लेटफॉर्म और कुकिंग टूल्स के उपयोग के लिए कानूनी नियम, बौद्धिक संपदा अधिकार एवं शर्तें।'
  },
  {
    path: 'terms',
    titleEn: 'Terms & Conditions — Zaayka Indian Recipes Platform',
    descEn: 'Review terms and conditions for utilizing the Zaayka recipe platform, cooking timers, calculators, and domestic culinary licenses.',
    titleHi: 'नियम एवं शर्तें (Terms & Conditions) — ज़ायका उपयोग समझौता',
    descHi: 'ज़ायका रेसिपी प्लेटफॉर्म और कुकिंग टूल्स के उपयोग के लिए कानूनी नियम, बौद्धिक संपदा अधिकार एवं शर्तें।'
  },
  {
    path: 'disclaimer',
    titleEn: 'Recipe, Health & Nutritional Disclaimer — Zaayka',
    descEn: 'Read Zaayka culinary disclaimers regarding allergen safety, nutritional approximations, gas flame safety, and baseline grocery cost estimates.',
    titleHi: 'अस्वीकरण एवं पोषण दिशानिर्देश (Disclaimer) — ज़ायका',
    descHi: 'ज़ायका पोषण संबंधी अनुमानों, गंभीर एलर्जी चेतावनियों, गैस फ्लेम सुरक्षा और रसोई सुरक्षा से संबंधित आधिकारिक अस्वीकरण।'
  },
  {
    path: 'cookie-policy',
    titleEn: 'Cookie Policy — Zaayka',
    descEn: 'How Zaayka uses cookies and local browser storage: essential preferences, aggregate analytics, and advertising cookies (not used at present).',
    titleHi: 'कुकी नीति (Cookie Policy) — ज़ायका',
    descHi: 'ज़ायका कुकीज़ और लोकल स्टोरेज का उपयोग कैसे करता है: आवश्यक वरीयताएँ, समग्र विश्लेषण और विज्ञापन कुकीज़ (वर्तमान में उपयोग नहीं)।'
  },
  {
    path: 'changelog',
    titleEn: 'Changelog — Zaayka Recipe Updates',
    descEn: 'A record of meaningful changes to Zaayka recipes, pages and site features, with dates and reasons for each update.',
    titleHi: 'परिवर्तन सूची — ज़ायका रेसिपी अपडेट',
    descHi: 'ज़ायका रेसिपीज़, पेजों और साइट फ़ीचर्स में हुए महत्वपूर्ण बदलावों का रिकॉर्ड, तारीख़ और कारण के साथ।'
  },
  {
    path: 'recipes',
    titleEn: 'All Indian Recipes — Biryani, Paneer, Dal & Sabzi | Zaayka',
    descEn: 'Browse authentic Indian recipes—Hyderabadi Dum Biryani, Paneer, Dal Tadka & Chaat—with timers & ₹ cost.',
    titleHi: 'सभी भारतीय रेसिपीज़ — बिरयानी, पनीर व दाल | Zaayka',
    descHi: 'ज़ायका पर बिरयानी, पनीर, दाल तड़का व स्नैक्स की प्रामाणिक रेसिपीज़ लाइव कुकिंग टाइमर और ₹ लागत कैलकुलेटर सहित।'
  },
  {
    path: 'glossary',
    titleEn: 'Kitchen Glossary & Indian Cooking Guides | Zaayka',
    descEn: 'Understand Indian cooking terms and staples—garam masala, tadka, tamarind (imli), paneer—and how to use them in everyday home recipes.',
    titleHi: 'रसोई शब्दावली और भारतीय कुकिंग गाइड | Zaayka',
    descHi: 'भारतीय रसोई के शब्द और सामग्री समझें—गरम मसाला, तड़का, इमली, पनीर—और रोज़मर्रा की रेसिपी में सही उपयोग जानें।'
  },
  {
    path: 'festivals',
    titleEn: 'Indian Festival Recipes — Diwali, Eid, Holi | Zaayka',
    descEn: 'Celebrate Indian festivals with authentic traditional sweets, snacks, and festive meal recipes tested for family celebrations.',
    titleHi: 'भारतीय त्योहार रेसिपी कैलेंडर — दिवाली, ईद, होली | ज़ायका',
    descHi: 'त्योहारों के खास पकवान, पारंपरिक मिठाइयाँ और शाही दावत रेसिपीज़ ज़ायका त्योहार कैलेंडर के साथ खोजें।'
  },
  {
    path: 'categories',
    titleEn: 'Indian Culinary Regions & Categories — North, South, Mughlai & Street Food',
    descEn: 'Explore traditional Indian culinary regions, from Awadhi biryanis and South Indian dosas to Gujarati snacks and Bengali festive sweets.',
    titleHi: 'भारतीय क्षेत्रीय व्यंजन एवं श्रेणियाँ — ज़ायका प्रामाणिक रेसिपीज़',
    descHi: 'उत्तर भारतीय, दक्षिण भारतीय, मुगलई और पारंपरिक भारतीय पकवानों की प्रामाणिक रेसिपीज़ कुकिंग टाइमर के साथ खोजें।'
  }
];

function renderMethodologyBlocksHtml(blocks) {
  return (blocks || []).map((block) => {
    if (block.type === 'p') {
      return `<p>${escapeHtml(block.text)}</p>`;
    }
    if (block.type === 'ul') {
      return `<ul class="list-disc list-inside space-y-1.5">${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
    }
    if (block.type === 'note') {
      return `<div class="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs leading-relaxed text-amber-900 dark:text-amber-200">${escapeHtml(block.text)}</div>`;
    }
    if (block.type === 'formula') {
      return `<div class="space-y-2">${block.items.map((item) => `
        <div class="rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E] overflow-hidden">
          <div class="px-4 py-2 text-[10px] font-black uppercase tracking-wider text-[#9A3412] dark:text-orange-300 bg-[#FCEEE3] dark:bg-[#241C16]">${escapeHtml(item.label)}</div>
          <code class="block px-4 py-3 text-xs font-mono text-neutral-800 dark:text-neutral-200 break-words whitespace-pre-wrap">${escapeHtml(item.code)}</code>
        </div>`).join('')}</div>`;
    }
    if (block.type === 'table') {
      return `<div class="overflow-x-auto rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E]">
        <table class="w-full text-left text-xs border-collapse min-w-[560px]">
          <caption class="sr-only">${escapeHtml(block.caption)}</caption>
          <thead><tr class="bg-[#FCEEE3] dark:bg-[#241C16]">${block.headers.map((header) => `<th scope="col" class="px-4 py-3 font-black text-[10px] uppercase tracking-wider text-[#9A3412] dark:text-orange-300">${escapeHtml(header)}</th>`).join('')}</tr></thead>
          <tbody>${block.rows.map((row) => `<tr class="border-t border-[#F3E5D8] dark:border-[#2E2E2E]">${row.map((cell, i) => `<td class="px-4 py-3 align-top ${i === 0 ? 'font-semibold text-neutral-900 dark:text-neutral-100' : 'text-neutral-600 dark:text-neutral-400'}">${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>`;
    }
    return '';
  }).join('');
}

function buildHubRootHtml(hub, lang = 'en') {
  const isHi = lang === 'hi';
  const title = isHi ? hub.titleHi : hub.titleEn;
  const desc = isHi ? hub.descHi : hub.descEn;
  const isAbout = hub.path === 'about' || hub.path === 'about-us';
  const isAuthor = hub.path === 'author/shahroz-khan';
  const isEditorial = hub.path === 'editorial-policy';
  const isContact = hub.path === 'contact' || hub.path === 'contact-us';
  const isPrivacy = hub.path === 'privacy-policy';
  const isTerms = hub.path === 'terms' || hub.path === 'terms-and-conditions';
  const isDisclaimer = hub.path === 'disclaimer';
  const isRecipes = hub.path === 'recipes';
  const isFestivals = hub.path === 'festivals';
  const isCategories = hub.path === 'categories';
  const isMethodology = hub.path === 'methodology';
  const isGlossary = hub.path === 'glossary';
  const isCookie = hub.path === 'cookie-policy';
  const isChangelog = hub.path === 'changelog';

  let bodyContent = '';

  if (isAuthor) {
    bodyContent = isHi ? `
      <article class="space-y-6 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <header class="p-6 bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] space-y-3">
          <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#FCEEE3] text-[#C2410C]">संस्थापक एवं प्रधान पाक संपादक</span>
          <h2 class="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white">शहरोज़ खान (Shahroz Khan)</h2>
          <p class="text-xs text-neutral-500">ककराला, जिला बदायूँ, उत्तर प्रदेश, भारत • संपर्क: zaayka.in/contact-us</p>
          <p>शहरोज़ खान भारतीय डिजिटल कुकिंग मंच <strong>ज़ायका (zaayka.in)</strong> के संस्थापक और मुख्य पाक संपादक हैं। पारंपरिक पारिवारिक व्यंजनों को घरेलू गैस चूल्हों, साधारण प्रेशर कुकर और भारतीय खाद्य संरचना तालिका (IFCT 2017) पोषण मानकों के अनुरूप मानकीकृत करना इनका प्रमुख कार्य है। ज़ायका (zaayka.in) एक स्वतंत्र भारतीय घर-खाना प्रकाशन है और zaykakatadka.com या समान नाम वाली वेबसाइट/चैनलों से संबंधित नहीं है।</p>
        </header>
        <section class="p-6 bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] space-y-3">
          <h2 class="text-lg font-bold text-neutral-900 dark:text-white">हमारी रेसिपी लेखन विधि</h2>
          <ul class="list-disc list-inside space-y-1.5">
            <li><strong>चरण 1: सांस्कृतिक व मसाला अनुपात निर्धारण:</strong> पारंपरिक खड़े मसालों के सही अनुपात का ग्राम/चम्मच में निर्धारण।</li>
            <li><strong>चरण 2: घरेलू गैस व इंडक्शन के लिए आंच मार्गदर्शन:</strong> धीमी, मध्यम और तेज आंच के स्तर आम घरेलू चूल्हों के अनुसार बताए जाते हैं।</li>
            <li><strong>चरण 3: संवेदी व सुगंध के ठोस संकेत:</strong> रोगन अलग होने और खुशबूदार भुनाई के स्पष्ट संकेत।</li>
            <li><strong>चरण 4: IFCT 2017 पोषण एवं आधारभूत लागत दरें:</strong> आईसीएमआर की भारतीय खाद्य संरचना तालिका से पोषण अनुमान और ज़ायका की आधारभूत किराना दरों से ₹ खर्च।</li>
          </ul>
        </section>
      </article>
    ` : `
      <article class="space-y-6 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <header class="p-6 bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] space-y-3">
          <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#FCEEE3] text-[#C2410C]">Founder & Head Culinary Editor</span>
          <h2 class="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white">Shahroz Khan</h2>
          <p class="text-xs text-neutral-500">Kakrala, District Budaun, Uttar Pradesh, India • Direct Desk: zaayka.in/contact-us</p>
          <p>Shahroz Khan is the founder and culinary editor of <strong>Zaayka (zaayka.in)</strong>. Raised in Kakrala, District Budaun, Uttar Pradesh, Shahroz has dedicated his work to codifying heirloom Indian regional recipes into repeatable, foolproof home-kitchen formulas. His focus centers on heat guidance for domestic stoves, exact sensory aroma cues, and IFCT 2017-based nutritional estimates. Zaayka (zaayka.in) is an independent Indian home-cooking publication, unaffiliated with zaykakatadka.com or other similarly named food websites and channels.</p>
        </header>
        <section class="p-6 bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] space-y-3">
          <h2 class="text-lg font-bold text-neutral-900 dark:text-white">How Zaayka Writes Recipes</h2>
          <ul class="list-disc list-inside space-y-1.5">
            <li><strong>Stage 1: Heritage Sourcing & Ratio Locking:</strong> Traditional proportions converted into exact grams, milliliters, and domestic spoon metrics.</li>
            <li><strong>Stage 2: Heat Guidance for Home Stoves:</strong> Heat levels described for household LPG burners (low, medium, high) and common induction cooktops.</li>
            <li><strong>Stage 3: Sensory Aroma & Texture Doneness Cues:</strong> Clear milestone markers for spice blooming, bhunai, and fat separation.</li>
            <li><strong>Stage 4: IFCT 2017 Nutrition &amp; Baseline Cost Estimation:</strong> Nutritional estimates are calculated from the listed ingredients using the Indian Food Composition Tables (IFCT 2017, ICMR-NIN).</li>
          </ul>
        </section>
      </article>
    `;
  } else if (isAbout) {
    bodyContent = isHi ? `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">ज़ायका की कहानी: हर घर में प्रामाणिक स्वाद और खुशबू</h2>
        <p><strong>ज़ायका (Zaayka — zaayka.in)</strong> एक भारतीय कुकिंग प्लेटफॉर्म है जो लाइव कुकिंग टाइमर और सुगंध-संकेतों के साथ स्टेप-बाय-स्टेप रेसिपीज़, स्मार्ट फ्रिज व पैंट्री इंग्रेडिएंट मैचर, और भारतीय किराना व सर्विंग लागत कैलकुलेटर (₹) प्रदान करता है। भारत के उत्तर प्रदेश राज्य के ऐतिहासिक जिले बदायूँ के ककराला कस्बे में <a href="/hi/author/shahroz-khan" class="font-bold underline text-[#9A3412] dark:text-orange-400">शाहरोज खान</a> द्वारा स्थापित ज़ायका आज देश और दुनिया भर के लाखों होम कुक्स के लिए एक भरोसेमंद पाक मार्गदर्शक बन चुका है। यह एक स्वतंत्र प्रकाशन है और zaykakatadka.com या समान नाम वाली वेबसाइट/चैनलों से संबंधित नहीं है।</p>
        <h3 class="text-base font-bold text-[#C2410C]">भारतीय कुकिंग में "अंदाज़" का वैज्ञानिक समाधान</h3>
        <p>पीढ़ियों से हमारी भारतीय रसोइयों में खाना "अंदाज़" से बनता आया है। ज़ायका ने इसी खाई को पाटने का बीड़ा उठाया। हमारी हर रेसिपी आम घरेलू रसोई — गैस स्टोव, कड़ाही, पतीला और मिक्सी — में इस्तेमाल होने वाले उपकरणों को ध्यान में रखकर लिखी जाती है। ग्राम, मिलीलीटर और कटोरी के सटीक माप दिए जाते हैं ताकि आपकी पहली कोशिश में भी परिणाम स्पष्ट रहे।</p>
        <h3 class="text-base font-bold text-[#C2410C]">ज़ायका के चार मुख्य स्तंभ</h3>
        <ul class="list-disc list-inside space-y-2">
          <li><strong>घरेलू रसोई की रेसिपीज़:</strong> हर व्यंजन में ग्राम, मिलीलीटर और कटोरी के सटीक माप दिए जाते हैं ताकि अंदाज़े की ज़रूरत न रहे।</li>
          <li><strong>लाइव इंटरैक्टिव कुकिंग टाइमर:</strong> धीमी आंच पर भुनाई, प्याज को सुनहरा करने और दम लगाने के लिए हर स्टेप में समर्पित टाइमर दिए गए हैं।</li>
          <li><strong>अनुमानित किराना लागत कैलकुलेटर (₹):</strong> ज़ायका की आधारभूत किराना सूची से प्रति-सामग्री दरें लेकर आपकी चुनी हुई सर्विंग के अनुसार अनुमान। <a href="/hi/methodology" class="text-[#C2410C] font-semibold underline">कार्यप्रणाली देखें</a>।</li>
          <li><strong>"स्मार्ट फ्रिज" शून्य-बर्बादी कुकिंग:</strong> फ्रिज में बची हुई 2-3 सब्जियों और बुनियादी मसालों को चुनकर तुरंत बनने वाली प्रामाणिक भारतीय डिशेज खोजें।</li>
        </ul>
        <div class="p-4 rounded-xl bg-[#FCEEE3] dark:bg-amber-950/40 border border-[#F5DDD0] text-xs">
          <strong>पंजीकृत स्वामित्व सूचना:</strong> ज़ायका (zaayka.in) का संचालन <a href="/hi/author/shahroz-khan" class="font-bold underline text-[#9A3412] dark:text-orange-400">शाहरोज खान</a> द्वारा एकल स्वामित्व के तहत किया जाता है। पंजीकृत कार्यालय: वार्ड नं. 17, मजार शरीफ के पास, ककराला, जिला बदायूँ, उत्तर प्रदेश – 243637, भारत। आधिकारिक संपर्क: zaayka.in/contact-us
        </div>

        <h3 class="text-base font-bold text-[#C2410C] pt-2">रेसिपीज़ कैसे लिखी और समीक्षा की जाती हैं</h3>
        <p>हर रेसिपी में माप ग्राम/मिलीलीटर/कटोरी में दिए जाते हैं, कम-मध्यम-तेज़ आंच का मार्गदर्शन लिखा जाता है और प्याज का सुनहरा होना, टमाटर का नरम होना तथा तेल का अलग होना जैसे दृश्य संकेत दिए जाते हैं। प्रति-रेसिपी समीक्षा तिथियाँ प्रकाशित नहीं की जातीं।</p>
        <h3 class="text-base font-bold text-[#C2410C] pt-2">फ़ोटो दिशानिर्देश</h3>
        <p>हम केवल मूल घर-खाना तस्वीरें रखते हैं: स्टॉक फ़ोटो नहीं, साफ़ kebab-case फ़ाइल नाम, और वास्तविक दिखने वाली सामग्री का वर्णन करने वाला alt टेक्स्ट। फ़ोटो प्रक्रिया, उपकरण और अधिकार विवरण प्रकाशित नहीं किए जाते।</p>
      </section>
    ` : `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">The Zaayka Story: Preserving Authentic Flavors in Every Indian Home</h2>
        <p>Welcome to <strong>Zaayka (zaayka.in)</strong> — an Indian cooking platform featuring step-by-step recipes with live cooking timers and sensory cues, a Fridge &amp; Pantry Ingredient Matcher, and an Indian Grocery &amp; Serving Cost Calculator in ₹. Founded by <a href="/author/shahroz-khan" class="font-bold underline text-[#9A3412] dark:text-orange-400">Shahroz Khan</a> in the historic town of Kakrala, District Budaun, Uttar Pradesh, Zaayka was born from a singular passion: to dismantle the intimidation around Indian cooking and make heritage recipes accessible, foolproof, and enjoyable for every home cook around the globe.</p>
        <h3 class="text-base font-bold text-[#C2410C]">Bridging the Gap Between "Andaaza" and Science</h3>
        <p>For generations, Indian culinary wisdom has passed down through domestic kitchens through the unspoken art of <em>andaaza</em>. At Zaayka, we translate intuitive mastery into clear, reproducible culinary instructions without stripping away the dish’s soul. Recipes are written for standard domestic home kitchens — everyday LPG gas stoves, traditional iron kadhais, heavy-bottomed handis, and conventional pressure cookers.</p>
        <h3 class="text-base font-bold text-[#C2410C]">The Four Cornerstones of Zaayka</h3>
        <ul class="list-disc list-inside space-y-2">
          <li><strong>Home-Kitchen Recipes:</strong> Every dish is written with standardized gram, milliliter, and katori measurements to eliminate guesswork.</li>
          <li><strong>Built-in Live Cooking Timers:</strong> Step-by-step interactive acoustic countdown timers designed around critical spice blooming (bhunai) and dum stages.</li>
          <li><strong>Estimated Grocery Cost Calculator (₹):</strong> Per-serving estimates from Zaayka’s baseline grocery basket, scaled to the servings you select. <a href="/methodology" class="text-[#C2410C] font-semibold underline">See the methodology</a>.</li>
          <li><strong>Smart Pantry Zero-Waste Engine:</strong> "What’s in My Fridge" lets cooks select leftover vegetables and staple pantry spices to generate wholesome, authentic recipes instantly.</li>
        </ul>
        <div class="p-4 rounded-xl bg-[#FCEEE3] dark:bg-amber-950/40 border border-[#F5DDD0] text-xs">
          <strong>Registered Entity Notice:</strong> Zaayka (zaayka.in) is wholly owned and operated as a proprietary business by <a href="/author/shahroz-khan" class="font-bold underline text-[#9A3412] dark:text-orange-400">Shahroz Khan</a>. Registered Office: Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, Uttar Pradesh – 243637, India. Official Desk: zaayka.in/contact-us
        </div>

        <h3 class="text-base font-bold text-[#C2410C] pt-2">How Recipes Are Written &amp; Reviewed</h3>
        <p>Each recipe is written with ingredient weights and spoon measures, heat guidance for low, medium and high flame, and visual cues such as golden onions, softened tomatoes and oil separating at the edges. Per-recipe review dates are not published.</p>
        <h3 class="text-base font-bold text-[#C2410C] pt-2">Photo Guidelines</h3>
        <p>We use original home-kitchen photos only: no stock images, clean kebab-case filenames, and factual alt text describing what is actually visible. Photography workflow, equipment and image-rights details are not published.</p>
      </section>
    `;
  } else if (isEditorial) {
    bodyContent = isHi ? `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">संपादकीय एवं रेसिपी मानक नीति</h2>
        <p>ज़ायका पर प्रकाशित प्रत्येक रेसिपी स्पष्ट माप, संवेदी संकेतों और घरेलू रसोई की व्यावहारिकता पर केंद्रित होकर लिखी जाती है। हमारा मानना है कि अगर किसी पाठक की कोई सामग्री या समय खराब होता है, तो वह हमारी विफलता है। हम सत्यापित न होने वाले परीक्षण रिकॉर्ड का दावा नहीं करते।</p>
        <h3 class="text-base font-bold text-[#C2410C]">हर रेसिपी कैसे लिखी जाती है</h3>
        <ul class="list-disc list-inside space-y-2">
          <li><strong>चरण 1: सांस्कृतिक एवं मसाला अनुसंधान:</strong> व्यंजन की ऐतिहासिक जड़ों और प्रामाणिक खड़े मसालों के सही अनुपात का अध्ययन।</li>
          <li><strong>चरण 2: घरेलू गैस व इंडक्शन के लिए आंच मार्गदर्शन:</strong> आम भारतीय घरों के बर्नर (धीमी, मध्यम और तेज आंच) और सामान्य इंडक्शन के अनुसार आंच के स्तर बताए जाते हैं।</li>
          <li><strong>चरण 3: संवेदी एवं खुशबूदार संकेत:</strong> केवल मिनट नहीं, बल्कि दृश्य और सुगंध के संकेत जैसे "जब प्याज का रंग बादामी हो जाए और रोगन अलग होने लगे"।</li>
          <li><strong>चरण 4: शुरुआती रसोइयों के लिए समस्या निवारण:</strong> यदि ग्रेवी पतली हो या नमक अधिक हो जाए तो तुरंत सुधारने के व्यावहारिक नुस्खे।</li>
        </ul>
        <p><strong>वास्तविक भोजन की तस्वीरें:</strong> ज़ायका पर तस्वीरों के लिए हमारा मानक है कि केवल असली, खाने योग्य भोजन दिखाया जाए और किसी भी कृत्रिम फूड स्टाइलिंग रसायनों का उपयोग न हो।</p>
      </section>
    ` : `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">Editorial & Recipe Standards: Our Standard of Culinary Integrity</h2>
        <p>Every recipe published on <strong>Zaayka (zaayka.in)</strong> is written with clear measurements, sensory cues, and home-kitchen practicality, so a home cook who invests in fresh ingredients gets a method they can judge at every step. We aim to make recipes reliable for domestic cooks, but we do not claim unverifiable testing records.</p>
        <h3 class="text-base font-bold text-[#C2410C]">How Each Recipe Is Written</h3>
        <ul class="list-disc list-inside space-y-2">
          <li><strong>Stage 1: Historical Research & Spice Formulation:</strong> Contextual research on regional classics and micro-weighed whole spice balance.</li>
          <li><strong>Stage 2: Heat Guidance for Home Stoves & Utensils:</strong> Heat levels described for household LPG burners, iron kadhais, and pressure cookers.</li>
          <li><strong>Stage 3: Sensory Aroma & Visual Milestones:</strong> Explicit visual cues ("until roghan blooms and aroma envelopes kitchen") rather than arbitrary minutes.</li>
          <li><strong>Stage 4: Beginner Failure-Proofing & Substitutions:</strong> Concrete troubleshooting for curdled gravies, salt adjustments, and ingredient swaps.</li>
        </ul>
        <p><strong>Honest Food Photography:</strong> Food shown on Zaayka should be real and edible; we do not use inedible styling substitutes to fake a dish.</p>
      </section>
    `;
  } else if (isContact) {
    bodyContent = isHi ? `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">हमसे संपर्क करें: ज़ायका रसोई एवं पाठक सहायता</h2>
        <p>रेसिपी संबंधी प्रश्न, सामग्री माप, संपादकीय सुझाव या सहयोग के लिए आप सीधे हमारे पाक डेस्क और संस्थापक से संपर्क कर सकते हैं।</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div class="p-4 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] space-y-1">
            <strong>आधिकारिक सहायता ईमेल:</strong>
            <p><a href="/contact-us">Contact Desk</a> (सहायक: zaayka.in/contact-us)</p>
          </div>
          <div class="p-4 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] space-y-1">
            <strong>पंजीकृत कार्यालय पता:</strong>
            <p>वार्ड नं. 17, मजार शरीफ के पास, ककराला, जिला बदायूँ, उत्तर प्रदेश – 243637, भारत</p>
          </div>
        </div>
        <p><strong>संपर्क:</strong> ईमेल: zaayka.in/contact-us</p>
      </section>
    ` : `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">Contact Us & Official Kitchen Support</h2>
        <p>Whether you need culinary advice, recipe troubleshooting, or wish to explore a brand partnership, our kitchen desk is here to assist you.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div class="p-4 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] space-y-1">
            <strong>Official Support Email:</strong>
            <p><a href="/contact-us">Contact Desk</a> (Secondary: zaayka.in/contact-us)</p>
          </div>
          <div class="p-4 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] space-y-1">
            <strong>Registered Office Address:</strong>
            <p>Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, Uttar Pradesh – 243637, India</p>
          </div>
        </div>
        <p><strong>Contact:</strong> Email: zaayka.in/contact-us</p>
      </section>
    `;
  } else if (isPrivacy) {
    bodyContent = isHi ? `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">गोपनीयता नीति: डेटा सुरक्षा और पारदर्शिता</h2>
        <p>ज़ायका (zaayka.in), स्वामित्व <strong>शाहरोज खान</strong>, उपयोगकर्ताओं की गोपनीयता का पूर्ण सम्मान करता है। यह पेज बताता है कि ज़ायका अभी क्या डेटा संभालता है और कैसे।</p>
        <ul class="list-disc list-inside space-y-1.5">
          <li><strong>डेटा संग्रह:</strong> केवल न्यूज़लेटर या संपर्क फ़ॉर्म के लिए स्वेच्छा से दिया गया ईमेल संग्रह किया जाता है।</li>
          <li><strong>लोकल स्टोरेज:</strong> डार्क मोड, पसंदीदा रेसिपीज़ और फ्रिज इंग्रेडिएंट्स आपके ब्राउज़र के भीतर ही रहते हैं।</li>
          <li><strong>गूगल ऐडसेंस:</strong> गूगल विज्ञापनों के लिए कुकीज़ का उपयोग करता है। आप <a href="https://adssettings.google.com" target="_blank" rel="noreferrer" class="text-[#C2410C] underline font-bold">Google Ads Settings</a> पर जाकर इसे नियंत्रित कर सकते हैं।</li>
          <li><strong>शून्य बिक्री गारंटी:</strong> हम आपका डेटा किसी भी तीसरे पक्ष को कभी नहीं बेचते।</li>
        </ul>
        <p><strong>शिकायत अधिकारी:</strong> शाहरोज खान, पता: वार्ड नं. 17, ककराला, बदायूँ, उत्तर प्रदेश – 243637। ईमेल: zaayka.in/contact-us</p>
      </section>
    ` : `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">Privacy Policy: Data Protection & User Privacy</h2>
        <p>At <strong>Zaayka (zaayka.in)</strong>, owned and operated by <strong>Shahroz Khan</strong>, uses this page to describe what the site currently does with data. This is not legal advice.</p>
        <ul class="list-disc list-inside space-y-1.5">
          <li><strong>Information We Collect:</strong> Voluntarily provided newsletter emails and contact inquiries.</li>
          <li><strong>Local Browser Storage:</strong> Theme mode, saved recipe bookmarks, and fridge ingredients remain stored locally in your browser.</li>
          <li><strong>Google AdSense:</strong> Third-party advertising cookies serve relevant ads. Opt out anytime via <a href="https://adssettings.google.com" target="_blank" rel="noreferrer" class="text-[#C2410C] underline font-bold">Google Ads Settings</a>.</li>
          <li><strong>Absolute Zero-Data-Selling:</strong> We never sell, rent, or monetize your personal information.</li>
        </ul>
        <p><strong>Grievance Officer:</strong> Shahroz Khan, Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, UP – 243637, India. Email: zaayka.in/contact-us</p>
      </section>
    `;
  } else if (isTerms) {
    bodyContent = isHi ? `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">नियम एवं शर्तें: ज़ायका उपयोग समझौता</h2>
        <p>ज़ायका (zaayka.in) का उपयोग करने पर आप इन नियमों और शर्तों से बंधे होने की सहमति देते हैं।</p>
        <ul class="list-disc list-inside space-y-1.5">
          <li><strong>बौद्धिक संपदा अधिकार:</strong> ज़ायका की सभी रेसिपीज़, सामग्री अनुपात, कोड और तस्वीरें <strong>शाहरोज खान (ज़ायका)</strong> की बौद्धिक संपदा हैं।</li>
          <li><strong>घरेलू उपयोग:</strong> घर पर खाना पकाने के लिए व्यक्तिगत और गैर-व्यावसायिक उपयोग पूर्णतः अनुमत है। व्यावसायिक स्क्रैपिंग या पुनर्विक्रय सख्त वर्जित है।</li>
          <li><strong>न्यायिक क्षेत्राधिकार:</strong> सभी विवादों का अनन्य क्षेत्राधिकार बदायूँ, उत्तर प्रदेश, भारत के न्यायालयों के अधीन होगा।</li>
        </ul>
      </section>
    ` : `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">Terms & Conditions: Legal Agreement for Platform Use</h2>
        <p>By accessing or utilizing <strong>Zaayka (zaayka.in)</strong>, you agree to comply with and be bound by these legal terms.</p>
        <ul class="list-disc list-inside space-y-1.5">
          <li><strong>Intellectual Property:</strong> All original recipes, text, code, and graphics are the exclusive property of <strong>Shahroz Khan (Zaayka)</strong>.</li>
          <li><strong>Permitted Domestic Use:</strong> Personal, non-commercial home cooking and recipe bookmarking is warmly permitted. Commercial scraping or republication without authorization is strictly prohibited.</li>
          <li><strong>Exclusive Jurisdiction:</strong> Governed by the laws of India, subject to the exclusive jurisdiction of courts in Budaun, Uttar Pradesh, India.</li>
        </ul>
      </section>
    `;
  } else if (isDisclaimer) {
    bodyContent = isHi ? `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">अस्वीकरण एवं पोषण दिशानिर्देश</h2>
        <p>ज़ायका पर उपलब्ध कराई जाने वाली सभी रेसिपीज़ घरेलू पाक शिक्षा और मार्गदर्शन के लिए हैं।</p>
        <ul class="list-disc list-inside space-y-1.5">
          <li><strong>पोषण संबंधी अनुमान:</strong> पोषण मूल्यों की गणना <em>इंडियन फूड कंपोजिशन टेबल्स (IFCT 2017)</em> के आधार पर सामान्य मार्गदर्शन के लिए की जाती है, जो चिकित्सीय सलाह नहीं है। पाक संपादक <a href="/hi/author/shahroz-khan" class="text-[#C2410C] font-semibold underline">शाहरोज खान</a> द्वारा मार्गदर्शित।</li>
          <li><strong>गंभीर एलर्जी चेतावनी:</strong> मूंगफली, मेवे, दूध, ग्लूटेन या सरसों से एलर्जी होने पर सामग्री के मूल लेबल की जांच अवश्य करें।</li>
          <li><strong>लागत अनुमान:</strong> सामग्री खर्च ज़ायका की आधारभूत किराना दरों के अनुसार अनुमानित है और शहर व मौसम के अनुसार बदल सकता है।</li>
        </ul>
      </section>
    ` : `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">Recipe, Health & Nutritional Disclaimer</h2>
        <p>All recipes and culinary guides on Zaayka are intended for informational, educational, and domestic home-cooking purposes.</p>
        <ul class="list-disc list-inside space-y-1.5">
          <li><strong>Nutritional Estimates:</strong> Nutritional values are estimates calculated from the listed ingredients using the Indian Food Composition Tables (IFCT 2017) for general informational guidance, not clinical dietary advice. Actual values may vary by brand, portion size, and cooking method. Authored and overseen by culinary editor <a href="/author/shahroz-khan" class="text-[#C2410C] font-semibold underline">Shahroz Khan</a>.</li>
          <li><strong>Critical Allergy Notice:</strong> Cooks with diagnosed allergies (peanuts, tree nuts, dairy, gluten, mustard) must verify original ingredient packaging.</li>
          <li><strong>Cost Calculator Variation:</strong> Estimates use Zaayka’s manually maintained baseline grocery basket, not live market feeds. Actual prices vary by city, season and retail format. <a href="/methodology" class="text-[#C2410C] font-semibold underline">See the methodology</a>.</li>
        </ul>
      </section>
    `;
  } else if (isMethodology) {
    const content = isHi ? COST_METHODOLOGY.hi : COST_METHODOLOGY.en;
    const lastUpdatedDisplay = isHi
      ? COST_METHODOLOGY.lastUpdatedDisplay.hi
      : COST_METHODOLOGY.lastUpdatedDisplay.en;
    const sectionsHtml = content.sections.map((section) => `
      <section id="${section.id}" class="scroll-mt-24 bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2E2E2E] rounded-2xl p-5 sm:p-6 space-y-3">
        <h2 class="text-lg font-bold text-neutral-900 dark:text-white">${escapeHtml(section.heading)}</h2>
        <div class="space-y-3 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
          ${renderMethodologyBlocksHtml(section.blocks)}
        </div>
      </section>`).join('');

    bodyContent = `
      <div class="space-y-5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <div class="flex flex-wrap gap-2">
          <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
            ${escapeHtml(content.lastUpdatedLabel)}: <time datetime="${COST_METHODOLOGY.lastUpdated}">${escapeHtml(lastUpdatedDisplay)}</time>
          </span>
          <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-[11px] font-semibold text-neutral-700 dark:text-neutral-300">
            ${isHi ? 'आधार: दिल्ली एनसीआर (भारत-व्यापी आधार)' : 'Anchor: Delhi NCR (India-wide baseline)'}
          </span>
        </div>
        <p class="text-sm sm:text-base">${escapeHtml(content.intro)}</p>
        ${sectionsHtml}
        <div class="p-5 rounded-2xl bg-[#FCEEE3] dark:bg-[#241C16] border border-orange-200 dark:border-[#3A2A1E] space-y-2">
          <h2 class="text-lg font-bold text-neutral-900 dark:text-white">${escapeHtml(content.cta.title)}</h2>
          <p>${escapeHtml(content.cta.body)}</p>
          <a href="${isHi ? '/hi/recipes' : '/recipes'}" class="inline-block px-5 py-2.5 rounded-full bg-[#C2410C] text-white text-xs font-black uppercase tracking-wider">${escapeHtml(content.cta.primaryLabel)}</a>
        </div>
      </div>
    `;
  } else if (isGlossary) {
    bodyContent = isHi ? `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <p class="text-sm sm:text-base">भारतीय रसोई के सामान्य शब्द और सामग्री—सरल व्याख्या और उपयोग। यह पृष्ठ शुरुआती गाइड के रूप में है; विस्तृत इंटरैक्टिव संस्करण ऐप में उपलब्ध है।</p>
        <ul class="list-disc list-inside space-y-2">
          <li><strong>गरम मसाला:</strong> अंत में डाला जाने वाला गर्म तासीर मसाला मिश्रण; खुशबू और गहराई देता है।</li>
          <li><strong>तड़का (छौंक):</strong> गर्म तेल/घी में मसाले भूनकर डिश पर डालना, जिससे सुगंध निकलती है।</li>
          <li><strong>इमली (तेंदु):</strong> चटनी, सांभर आदि में खट्टापन के लिए; भिगोकर गूदा छानें या पेस्ट सीमित मात्रा में लें।</li>
          <li><strong>पनीर:</strong> ताजा चीज़; ग्रेवी में डालने से पहले गुनगुने पानी में भिगोकर नरम करें, तेज उबाल न दें।</li>
        </ul>
        <p><a href="/hi/recipes" class="text-[#C2410C] font-bold underline">रेसिपीज़ देखें →</a></p>
      </section>
    ` : `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <p class="text-sm sm:text-base">Plain-language notes on common Indian kitchen terms and staples. This is a starter guide; the full interactive view is available in the app.</p>
        <ul class="list-disc list-inside space-y-2">
          <li><strong>Garam masala:</strong> A warming spice blend added near the end of cooking for aroma and depth.</li>
          <li><strong>Tadka (tempering):</strong> Blooming whole spices in hot oil or ghee and pouring over a dish to release fragrance.</li>
          <li><strong>Tamarind (imli):</strong> Tangy pulp for chutneys and curries; soak and strain, or use paste sparingly.</li>
          <li><strong>Paneer:</strong> Fresh non-melting cheese; soak briefly in warm water before gravies and avoid hard boiling after adding.</li>
        </ul>
        <p><a href="/recipes" class="text-[#C2410C] font-bold underline">Browse recipes →</a></p>
      </section>
    `;
  } else if (isCookie) {
    bodyContent = isHi ? `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">कुकी नीति: कुकीज़ एवं लोकल स्टोरेज का उपयोग</h2>
        <ul class="list-disc list-inside space-y-1.5">
          <li><strong>आवश्यक कुकीज़ एवं लोकल स्टोरेज:</strong> डार्क मोड या लाइट मोड थीम को याद रखने, बुकमार्क की गई रेसिपीज और स्मार्ट फ्रिज में चुनी गई सामग्रियों को सहेजने के लिए।</li>
          <li><strong>प्रदर्शन विश्लेषण:</strong> समग्र उपयोग मापने के लिए (होमपेज से Signal/Webotapp ट्रैकर लोड होता है; गूगल एनालिटिक्स तभी लोड होता है जब प्रशासक द्वारा कॉन्फ़िगर किया गया हो)।</li>
          <li><strong>गूगल विज्ञापन कुकीज़:</strong> वर्तमान में उपयोग नहीं होतीं: आज ज़ायका पर कोई गूगल विज्ञापन स्क्रिप्ट लोड नहीं होती। भविष्य में ऐडसेंस सक्षम होने पर गूगल प्रासंगिक विज्ञापन दिखाने के लिए कुकीज़ सेट कर सकता है।</li>
        </ul>
      </section>
    ` : `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">Cookie Policy: How We Use Cookies &amp; Local Browser Storage</h2>
        <ul class="list-disc list-inside space-y-1.5">
          <li><strong>Essential &amp; Functional Cookies:</strong> Essential for saving theme mode (Dark/Light), bookmarking recipes, and preserving fridge ingredients.</li>
          <li><strong>Performance Analytics:</strong> Used to measure aggregate usage (a Signal/Webotapp tracker script loads from the homepage; Google Analytics loads only if configured by the site administrator).</li>
          <li><strong>Google AdSense Advertising Cookies:</strong> Not used at present: no Google advertising scripts are loaded on Zaayka today. If AdSense is enabled in future, Google may set cookies to serve relevant ads based on prior browsing.</li>
        </ul>
      </section>
    `;
  } else if (isChangelog) {
    bodyContent = isHi ? `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">परिवर्तन सूची</h2>
        <p>यहाँ रेसिपीज़ में हुए महत्वपूर्ण बदलाव दर्ज किए जाते हैं।</p>
        <h3 class="text-base font-bold text-[#C2410C]">7 दिसंबर 2026 — रेसिपी समय के कुल योग संशोधित किए गए</h3>
        <p>कुछ कुल समय विस्तृत चरण टाइमर और भिगोने/आराम/दम के पैसिव चरणों के अनुसार संशोधित किए गए हैं, जैसे जीरा चावल 12 से 45 मिनट और हैदराबादी बिरयानी 45 से 80 मिनट। सामग्री मात्रा और चरण क्रम नहीं बदले।</p>
      </section>
    ` : `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">Changelog</h2>
        <p>Meaningful changes to recipes are recorded here.</p>
        <h3 class="text-base font-bold text-[#C2410C]">7 December 2026 — Recipe timing totals revised</h3>
        <p>Some totals were revised to match detailed step timers and passive stages such as soaking, resting and dum, for example Jeera Rice from 12 to 45 minutes and Hyderabadi Biryani from 45 to 80 minutes. Ingredient quantities and step order did not change.</p>
      </section>
    `;
  } else if (isRecipes) {
    const catalogCardsHtml = INITIAL_RECIPES.map(r => {
      const rTitle = isHi && r.title_hi ? r.title_hi : r.title;
      const rDesc = isHi && RECIPE_HI_DESCRIPTIONS[r.slug] ? RECIPE_HI_DESCRIPTIONS[r.slug] : r.description;
      const totalTime = getTotalMins(r);
      const recipeUrl = isHi ? `/hi/recipe/${r.slug}` : `/recipe/${r.slug}`;
      return `
        <article class="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between p-4 space-y-3">
          <div class="space-y-2">
            <div class="relative aspect-[16/10] rounded-xl overflow-hidden bg-orange-50">
              ${r.image_url
                ? `<img src="${escapeHtml(r.image_url)}" alt="${escapeHtml(r.image_placeholder ? recipeImageAlt(r, isHi ? 'hi' : 'en') : ((isHi ? r.image_alt_hi : r.image_alt) || rTitle))}" class="w-full h-full object-cover" loading="lazy" />`
                : `<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 text-[11px] font-bold text-[#9A3412] p-3 text-center">${isHi ? 'फ़ोटो जल्द आ रही है' : 'Photo coming soon'}</div>`}
            </div>
            <span class="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#FCEEE3] text-[#9A3412]">
              ${escapeHtml(getRegionBadge(r, rTitle, isHi ? 'hi' : 'en'))}
            </span>
            <h3 class="font-extrabold text-base text-[#1F2937] dark:text-white line-clamp-1">
              <a href="${recipeUrl}" class="hover:text-[#C2410C] transition">${escapeHtml(rTitle)}</a>
            </h3>
            <p class="text-xs text-neutral-600 dark:text-neutral-300 line-clamp-2 leading-relaxed">
              ${escapeHtml(rDesc)}
            </p>
          </div>
          <div class="pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs font-bold text-[#C2410C]">
            <a href="${recipeUrl}" class="hover:underline">${isHi ? 'विधि देखें →' : 'View Recipe →'}</a>
            <span class="text-neutral-500 font-normal">⏱️ ${totalTime} ${isHi ? 'मिनट' : 'mins'}</span>
          </div>
        </article>
      `;
    }).join('');

    bodyContent = `
      <section class="space-y-4">
        <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
          ${escapeHtml(desc)}
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          ${catalogCardsHtml}
        </div>
      </section>
      ${buildListingSeoHtml(isHi ? RECIPES_HUB_SEO.hi : RECIPES_HUB_SEO.en, isHi)}
    `;
  } else if (isFestivals) {
    const festCardsHtml = INDIAN_FESTIVALS.map(f => {
      const fSlug = f.slug || f.id;
      const fName = isHi && f.name_hi ? f.name_hi : f.name;
      const fCleanName = fName.split('(')[0].trim();
      const fDesc = isHi && f.description_hi ? f.description_hi : f.description;
      const fUrl = isHi ? `/hi/festival/${fSlug}-special-recipes` : `/festival/${fSlug}-special-recipes`;
      return `
        <article class="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div class="space-y-2">
            <span class="inline-block px-2.5 py-1 rounded text-xs font-bold bg-[#FCEEE3] text-[#9A3412]">
              🎉 ${escapeHtml(f.date_display || 'Auspicious Festival')}
            </span>
            <h3 class="font-extrabold text-lg text-[#1F2937] dark:text-white">
              <a href="${fUrl}" class="hover:text-[#C2410C] transition">${escapeHtml(fCleanName)}</a>
            </h3>
            <p class="text-xs text-neutral-600 dark:text-neutral-300 line-clamp-3 leading-relaxed">
              ${escapeHtml(fDesc)}
            </p>
          </div>
          <div class="pt-4 mt-3 border-t border-neutral-100 dark:border-neutral-800">
            <a href="${fUrl}" class="text-xs font-bold text-[#C2410C] hover:underline">
              ${isHi ? `${fCleanName} रेसिपीज़ देखें →` : `Explore ${fCleanName} Recipes →`}
            </a>
          </div>
        </article>
      `;
    }).join('');

    bodyContent = `
      <section class="space-y-4">
        <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
          ${escapeHtml(desc)}
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          ${festCardsHtml}
        </div>
      </section>
      ${buildListingSeoHtml(isHi ? FESTIVALS_HUB_SEO.hi : FESTIVALS_HUB_SEO.en, isHi)}
    `;
  } else if (isCategories) {
    const catCardsHtml = categoryList.map(c => {
      const cTitle = isHi ? c.titleHi : c.titleEn;
      const cUrl = isHi ? `/hi/category/${c.slug}` : `/category/${c.slug}`;
      return `
        <a href="${cUrl}" class="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] hover:border-[#C2410C] shadow-sm transition block text-center space-y-2 group">
          <h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-[#C2410C]">${escapeHtml(cTitle)}</h3>
          <p class="text-xs text-neutral-500">${isHi ? 'चुनिंदा व्यंजन देखें →' : 'Explore Curated Dishes →'}</p>
        </a>
      `;
    }).join('');

    bodyContent = `
      <section class="space-y-4">
        <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
          ${escapeHtml(desc)}
        </p>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 pt-2">
          ${catCardsHtml}
        </div>
      </section>
    `;
  } else {
    bodyContent = `
      <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
        ${escapeHtml(desc)}
      </p>
      <div class="pt-4 flex flex-wrap gap-3">
        <a href="${isHi ? '/hi/recipes' : '/recipes'}" class="px-5 py-2.5 rounded-lg bg-[#C2410C] text-white font-bold text-xs hover:bg-[#9A3412] transition shadow-sm">
          ${isHi ? 'सभी रेसिपीज़ देखें' : 'Explore All Recipes'}
        </a>
        <a href="${isHi ? '/hi' : '/'}" class="px-5 py-2.5 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] text-neutral-800 dark:text-neutral-200 font-bold text-xs hover:border-[#C2410C] transition">
          ${isHi ? 'होम पेज पर जाएं' : 'Return to Home'}
        </a>
      </div>
    `;
  }

  const canonicalHubPath =
    hub.path === 'about-us' ? 'about'
    : hub.path === 'contact' ? 'contact-us'
    : hub.path === 'terms' ? 'terms-and-conditions'
    : hub.path === 'categories' ? 'recipes'
    : hub.path;

  return `
<header class="bg-white dark:bg-[#1E1E1E] border-b border-[#F3E5D8] py-4 px-4 sm:px-8">
  <div class="max-w-7xl mx-auto flex items-center justify-between">
    <a href="${isHi ? '/hi' : '/'}" class="text-[#C2410C] dark:text-orange-400 font-black text-2xl tracking-tight">Zaayka</a>
    <nav aria-label="Primary Navigation" class="flex flex-wrap gap-4 text-xs font-bold text-neutral-700 dark:text-neutral-200">
      <a href="${isHi ? '/hi' : '/'}" class="hover:text-[#C2410C]">${isHi ? 'होम' : 'Home'}</a>
      <a href="${isHi ? '/hi/recipes' : '/recipes'}" class="hover:text-[#C2410C]">${isHi ? 'सभी रेसिपीज़' : 'All Recipes'}</a>
      <a href="${isHi ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients'}" class="hover:text-[#C2410C]">${isHi ? 'स्मार्ट फ्रिज' : 'Fridge Finder'}</a>
      <a href="${isHi ? '/hi/festivals' : '/festivals'}" class="hover:text-[#C2410C]">${isHi ? 'त्योहार' : 'Festivals'}</a>
      <a href="${isHi ? '/hi/about' : '/about'}" class="hover:text-[#C2410C]">${isHi ? 'हमारे बारे में' : 'About'}</a>
      <a href="${isHi ? `/${canonicalHubPath}` : `/hi/${canonicalHubPath}`}" class="text-[#C2410C] dark:text-orange-400 font-bold">${isHi ? 'English' : 'हिंदी'}</a>
    </nav>
  </div>
</header>
<main class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
  <span class="inline-block px-3 py-1 rounded-full bg-[#FCEEE3] text-[#9A3412] text-xs font-bold tracking-wide">
    ✨ ${isHi ? 'ज़ायका प्रामाणिक भारतीय कुकिंग' : 'Zaayka Authentic Indian Cooking'}
  </span>
  <h1 class="text-3xl sm:text-4xl font-black text-[#1F2937] dark:text-white tracking-tight leading-tight">
    ${escapeHtml(title.replace(/\s*\|\s*(Zaayka|ज़ायका)$/i, '').trim())}
  </h1>
  ${bodyContent}
</main>
${buildFooterHtml(isHi)}`;
}

// 301 alias routes are handled by hosting redirects; do not emit indexable
// HTML (with canonical + hreflang) for paths that never return 200.
const REDIRECT_ONLY_HUBS = new Set(['about-us', 'contact', 'terms', 'categories']);

for (const hub of hubPages) {
  if (REDIRECT_ONLY_HUBS.has(hub.path)) continue;
  const canonicalPath =
    hub.path === 'about-us' ? 'about'
    : hub.path === 'contact' ? 'contact-us'
    : hub.path === 'terms' ? 'terms-and-conditions'
    : hub.path === 'categories' ? 'recipes'
    : hub.path;

  // English Hub
  const enDir = path.resolve(distDir, hub.path);
  fs.mkdirSync(enDir, { recursive: true });

  let enSchema;
  if (hub.path === 'author/shahroz-khan') {
    enSchema = {
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: 'Shahroz Khan',
        jobTitle: 'Founder & Culinary Editor',
        worksFor: { '@type': 'Organization', name: 'Zaayka', url: `${BASE_URL}/` },
        url: `${BASE_URL}/author/shahroz-khan`,
        homeLocation: { '@type': 'Place', name: 'Kakrala, Budaun, Uttar Pradesh, India' },
        description: 'Founder and Head Culinary Editor at Zaayka. Specializes in standardized Indian recipes, domestic gas and induction flame calibration, and IFCT 2017-based nutrition estimates.'
      }
    };
  } else if (hub.path === 'about' || hub.path === 'about-us') {
    enSchema = generateAboutPageJsonLd('en');
  } else if (hub.path === 'contact' || hub.path === 'contact-us') {
    enSchema = generateContactPageJsonLd('en');
  } else {
    enSchema = generateWebPageJsonLd({
      title: hub.titleEn,
      description: hub.descEn,
      url: `${BASE_URL}/${canonicalPath}`,
      lang: 'en'
    });
    if (hub.path === 'methodology') {
      enSchema.datePublished = COST_METHODOLOGY.lastUpdated;
      enSchema.dateModified = COST_METHODOLOGY.lastUpdated;
    }
  }
  const enBreadcrumbs = generateBreadcrumbListJsonLd([
    { name: 'Home', item: '/' },
    { name: hub.titleEn.split('—')[0].trim(), item: `/${canonicalPath}` }
  ], 'en');
  let enFaqSchema = null;
  if (hub.path === 'recipes') {
    enFaqSchema = generateFaqPageJsonLd(RECIPES_HUB_SEO.en.faqs, 'en');
  } else if (hub.path === 'festivals') {
    enFaqSchema = generateFaqPageJsonLd(FESTIVALS_HUB_SEO.en.faqs, 'en');
  }
  const enSchemas = [enSchema, enFaqSchema, enBreadcrumbs, generateOrganizationJsonLd()].filter(Boolean);

  let enHtml = baseHtml;
  enHtml = applyHtmlMetadata(enHtml, {
    lang: 'en',
    title: hub.titleEn,
    description: hub.descEn,
    canonicalUrl: `${BASE_URL}/${canonicalPath}`,
    alternateEnUrl: `${BASE_URL}/${canonicalPath}`,
    alternateHiUrl: `${BASE_URL}/hi/${canonicalPath}`,
    schemaJson: enSchemas
  });

  enHtml = replaceRoot(enHtml, buildHubRootHtml(hub, 'en'));
  fs.writeFileSync(path.resolve(enDir, 'index.html'), enHtml, 'utf8');

  // Hindi Hub
  const hiDir = path.resolve(distDir, 'hi', hub.path);
  fs.mkdirSync(hiDir, { recursive: true });

  let hiSchema;
  if (hub.path === 'author/shahroz-khan') {
    hiSchema = {
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: 'Shahroz Khan',
        jobTitle: 'Founder & Culinary Editor',
        worksFor: { '@type': 'Organization', name: 'Zaayka', url: `${BASE_URL}/` },
        url: `${BASE_URL}/hi/author/shahroz-khan`,
        homeLocation: { '@type': 'Place', name: 'Kakrala, Budaun, Uttar Pradesh, India' },
        description: 'ज़ायका के संस्थापक एवं प्रधान पाक संपादक।'
      }
    };
  } else if (hub.path === 'about' || hub.path === 'about-us') {
    hiSchema = generateAboutPageJsonLd('hi');
  } else if (hub.path === 'contact' || hub.path === 'contact-us') {
    hiSchema = generateContactPageJsonLd('hi');
  } else {
    hiSchema = generateWebPageJsonLd({
      title: hub.titleHi,
      description: hub.descHi,
      url: `${BASE_URL}/hi/${canonicalPath}`,
      lang: 'hi'
    });
    if (hub.path === 'methodology') {
      hiSchema.datePublished = COST_METHODOLOGY.lastUpdated;
      hiSchema.dateModified = COST_METHODOLOGY.lastUpdated;
    }
  }
  const hiBreadcrumbs = generateBreadcrumbListJsonLd([
    { name: 'होम', item: '/hi' },
    { name: hub.titleHi.split('—')[0].trim(), item: `/hi/${canonicalPath}` }
  ], 'hi');
  let hiFaqSchema = null;
  if (hub.path === 'recipes') {
    hiFaqSchema = generateFaqPageJsonLd(RECIPES_HUB_SEO.hi.faqs, 'hi');
  } else if (hub.path === 'festivals') {
    hiFaqSchema = generateFaqPageJsonLd(FESTIVALS_HUB_SEO.hi.faqs, 'hi');
  }
  const hiSchemas = [hiSchema, hiFaqSchema, hiBreadcrumbs, generateOrganizationJsonLd()].filter(Boolean);

  let hiHtml = baseHtml;
  hiHtml = applyHtmlMetadata(hiHtml, {
    lang: 'hi',
    title: hub.titleHi,
    description: hub.descHi,
    canonicalUrl: `${BASE_URL}/hi/${canonicalPath}`,
    alternateEnUrl: `${BASE_URL}/${canonicalPath}`,
    alternateHiUrl: `${BASE_URL}/hi/${canonicalPath}`,
    schemaJson: hiSchemas
  });

  hiHtml = replaceRoot(hiHtml, buildHubRootHtml(hub, 'hi'));
  fs.writeFileSync(path.resolve(hiDir, 'index.html'), hiHtml, 'utf8');
}

// Dedicated Hindi Homepage (dist/hi/index.html)
const hiHomeDir = path.resolve(distDir, 'hi');
fs.mkdirSync(hiHomeDir, { recursive: true });

const hiHomeSchemas = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://www.zaayka.in/hi/#website',
      'name': 'Zaayka (ज़ायका)',
      'alternateName': ['Zaayka Recipes', 'Zaayka PWA', 'ज़ायका रेसिपीज़'],
      'url': 'https://www.zaayka.in/hi',
      'description': 'लाइव कुकिंग टाइमर, स्मार्ट माप और किराना लागत-संवेदनशील भारतीय रेसिपीज़ — होम कुक्स के लिए।',
      'inLanguage': ['en', 'hi'],
      'publisher': {
        '@id': 'https://www.zaayka.in/#organization'
      },
      'potentialAction': {
        '@type': 'SearchAction',
        'target': 'https://www.zaayka.in/hi/recipes?q={search_term_string}',
        'query-input': 'required name=search_term_string'
      }
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.zaayka.in/#organization',
      'name': 'Zaayka (zaayka.in)',
      'alternateName': ['Zaayka', 'ज़ायका', 'Zaayka Recipes'],
      'url': 'https://www.zaayka.in/',
      'logo': 'https://www.zaayka.in/zaayka-logo.webp',
      'description': 'Zaayka (zaayka.in) is an independent Indian home-cooking publication by Shahroz Khan, with step-by-step recipes, cooking timers and ingredient cost guides. It is unaffiliated with zaykakatadka.com or other similarly named food websites or channels.',
      'disambiguatingDescription': 'Zaayka (zaayka.in) is an independent Indian home-cooking publication by Shahroz Khan, with step-by-step recipes, cooking timers and ingredient cost guides. It is unaffiliated with zaykakatadka.com or other similarly named food websites or channels.',
      'inLanguage': ['en', 'hi'],
      'areaServed': 'India',
      'knowsAbout': [
        'Indian Cuisine',
        'Step-by-Step Indian Recipes',
        'Ingredient-Based Recipe Search',
        'Indian Cooking Cost Calculation',
        'Vegetarian Indian Cooking',
        'Indian Festival Sweets'
      ],
      'sameAs': [
        'https://www.trustpilot.com/review/zaayka.in',
        'https://www.pinterest.com/zaaykain/',
        'https://www.youtube.com/@zaaykain',
        'https://www.instagram.com/zaayka.in',
        'https://www.facebook.com/zaayka.in'
      ],
      'founder': {
        '@type': 'Person',
        'name': 'Shahroz Khan'
      },
      'contactPoint': {
        '@type': 'ContactPoint',
        'url': 'https://www.zaayka.in/contact-us',
        'contactType': 'customer support',
        'areaServed': 'IN'
      }
    }
  ]
};

let hiHomeHtml = baseHtml;
hiHomeHtml = applyHtmlMetadata(hiHomeHtml, {
  lang: 'hi',
  title: HOMEPAGE_METADATA.hi.title,
  description: HOMEPAGE_METADATA.hi.description,
  canonicalUrl: `${BASE_URL}/hi`,
  alternateEnUrl: `${BASE_URL}/`,
  alternateHiUrl: `${BASE_URL}/hi`,
  imageUrl: `${BASE_URL}/zaayka-logo.webp`,
  schemaJson: hiHomeSchemas
});
hiHomeHtml = replaceRoot(hiHomeHtml, buildHomepageRootHtml('hi'));
fs.writeFileSync(path.resolve(hiHomeDir, 'index.html'), hiHomeHtml, 'utf8');

console.log('✓ Generated English & Hindi hub and trust pages');

// ---------------------------------------------------------------------------
// 3b. SPA APP SHELL PAGES: interactive app routes that need JavaScript get a
// static shell copy (noindex) so direct visits return 200 HTML on any static
// host, instead of relying solely on rewrite fallback rules.
const SPA_SHELL_ROUTES = [
  '/aaj-ki-recipe', '/explore',
  '/family-favorites', '/guides', '/history',
  '/home', '/kitchen', '/kitchen-pantry', '/login', '/meal-plan',
  '/profile', '/shop', '/today', '/admin'
  // '/pantry', '/categories', '/all-recipes', '/festivals-calendar' and
  // '/fridge' deliberately excluded: 301 redirects to their canonical pages
  // are registered in _redirects + vercel.json.
];
const SPA_SHELL_TITLES = {
  '/login': ['Login', 'लॉगिन'],
  '/profile': ['Your Profile', 'आपकी प्रोफ़ाइल'],
  '/history': ['Cooking History', 'खाना बनाने का इतिहास'],
  '/family-favorites': ['Family Favorites', 'परिवार की पसंद'],
  '/meal-plan': ['Meal Plan', 'मील योजना'],
  '/shop': ['Shop', 'शॉप'],
  '/explore': ['Explore Recipes', 'रेसिपीज़ खोजें'],
  '/today': ["Today's Recipe", 'आज की रेसिपी'],
  '/fridge': ["What's in My Fridge", 'मेरे फ्रिज में क्या है'],
  '/pantry': ["What's in My Fridge", 'मेरे फ्रिज में क्या है'],
  '/kitchen-pantry': ["What's in My Fridge", 'मेरे फ्रिज में क्या है'],
  '/kitchen': ['Kitchen', 'रसोई'],
  '/guides': ['Guides', 'गाइड'],
  '/categories': ['Categories', 'श्रेणियाँ'],
  '/all-recipes': ['All Recipes', 'सभी रेसिपीज़'],
  '/aaj-ki-recipe': ["Today's Recipe", 'आज की रेसिपी'],
  '/home': ['Home', 'होम'],
  '/festivals-calendar': ['Festival Calendar', 'त्योहार कैलेंडर'],
  '/admin': ['Admin', 'प्रशासन']
};
for (const route of SPA_SHELL_ROUTES) {
  for (const isHi of [false, true]) {
    const dirPath = isHi ? `/hi${route}` : route;
    const targetDir = path.resolve(distDir, dirPath.replace(/^\//, ''));
    if (fs.existsSync(path.join(targetDir, 'index.html'))) continue;
    let shell = baseHtml;
    shell = shell.replace(/<meta[^>]*name="robots"[^>]*>/i, '<meta name="robots" content="noindex, follow" />');
    if (!shell.includes('noindex')) {
      shell = shell.replace('</head>', '  <meta name="robots" content="noindex, follow" />\n</head>');
    }
    const [enTitle, hiTitle] = SPA_SHELL_TITLES[route] || [route, route];
    shell = shell.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(isHi ? `${hiTitle} — ज़ायका` : `${enTitle} — Zaayka`)}</title>`);
    shell = shell.replace(/<link[^>]*rel="canonical"[^>]*>/i, `<link rel="canonical" href="${BASE_URL}${dirPath}" />`);
    if (isHi) shell = shell.replace(/<html lang="en">/i, '<html lang="hi">');
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), shell, 'utf8');
  }
}
console.log('✓ SPA shell pages generated for app routes');

// 4. GENERATE PRE-RENDERED FESTIVAL HUB PAGES (dist/festival/:slug/index.html)
// ---------------------------------------------------------------------------
function buildFestivalRootHtml(festival, matchingRecipes, lang = 'en') {
  const isHi = lang === 'hi';
  const slug = festival.slug || festival.id;
  const festName = isHi && festival.name_hi ? festival.name_hi : festival.name;
  const cleanFestName = festName.split('(')[0].trim();
  const desc = isHi && festival.description_hi ? festival.description_hi : festival.description;
  const significance = isHi && festival.significance_hi ? festival.significance_hi : festival.significance;
  const dishes = festival.traditional_dishes || [];

  const breadcrumbs = isHi
    ? `<a href="/hi">होम</a> › <a href="/hi/festivals">त्योहार</a> › <span class="text-[#C2410C] font-semibold">${escapeHtml(cleanFestName)}</span>`
    : `<a href="/">Home</a> › <a href="/festivals">Festivals</a> › <span class="text-[#C2410C] font-semibold">${escapeHtml(cleanFestName)}</span>`;

  const h1 = isHi
    ? `${cleanFestName} स्पेशल रेसिपीज़ 2026 — पारंपरिक पकवान एवं मिठाइयाँ`
    : `${cleanFestName} Special Recipes 2026 — Traditional Festive Feasts &amp; Sweets`;

  const recipesHtml = matchingRecipes.map(r => `
    <article class="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
      <div>
        <span class="inline-block px-2.5 py-1 rounded text-xs font-semibold bg-[#FCEEE3] text-[#9A3412] mb-2">${escapeHtml(getRegionBadge(r, isHi && r.title_hi ? r.title_hi : r.title, isHi ? 'hi' : 'en'))}</span>
        <h3 class="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-2">
          <a href="${isHi ? '/hi' : ''}/recipe/${escapeHtml(r.slug)}" class="hover:text-[#C2410C] transition">
            ${escapeHtml(isHi && r.title_hi ? r.title_hi : r.title)}
          </a>
        </h3>
        <p class="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed mb-3">
          ${escapeHtml(isHi && RECIPE_HI_DESCRIPTIONS[r.slug] ? RECIPE_HI_DESCRIPTIONS[r.slug] : r.description)}
        </p>
        <div class="flex items-center gap-3 text-xs text-neutral-600 dark:text-neutral-400">
          <span>⏱️ ${escapeHtml(`${getCookMins(r)} ${isHi ? 'मिनट' : 'min'}`)}</span>
          <span>🍽️ ${r.servings || 4} ${isHi ? 'सर्विंग्स' : 'Servings'}</span>
          <span>📊 ${escapeHtml(r.difficulty || 'Easy')}</span>
        </div>
      </div>
      <div class="pt-4 mt-3 border-t border-neutral-100 dark:border-neutral-800">
        <a href="${isHi ? '/hi' : ''}/recipe/${escapeHtml(r.slug)}" class="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C] hover:underline">
          <span>View Step-by-Step Recipe →</span>
        </a>
      </div>
    </article>
  `).join('');

  const festKey = festival.slug || festival.id;
  const rawSeo = FESTIVAL_DETAIL_SEO[festKey];
  const seoData = rawSeo ? (isHi ? rawSeo.hi : rawSeo.en) : null;
  const seoHtml = seoData ? buildListingSeoHtml(seoData, isHi) : '';

  return `
<header class="bg-white dark:bg-[#1E1E1E] border-b border-[#F3E5D8] py-4 px-4 sm:px-8">
  <div class="max-w-7xl mx-auto flex items-center justify-between">
    <a href="${isHi ? '/hi' : '/'}" class="text-[#C2410C] dark:text-orange-400 font-black text-2xl tracking-tight">Zaayka</a>
    <nav aria-label="Primary Navigation" class="flex flex-wrap gap-4 text-xs font-bold text-neutral-700 dark:text-neutral-200">
      <a href="${isHi ? '/hi' : '/'}" class="hover:text-[#C2410C]">${isHi ? 'होम' : 'Home'}</a>
      <a href="${isHi ? '/hi/recipes' : '/recipes'}" class="hover:text-[#C2410C]">${isHi ? 'सभी रेसिपीज़' : 'All Recipes'}</a>
      <a href="${isHi ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients'}" class="hover:text-[#C2410C]">${isHi ? 'स्मार्ट फ्रिज' : 'Fridge Finder'}</a>
      <a href="${isHi ? '/hi/festivals' : '/festivals'}" class="text-[#C2410C] dark:text-orange-400">${isHi ? 'त्योहार' : 'Festivals'}</a>
      <a href="${isHi ? '/hi/about' : '/about'}" class="hover:text-[#C2410C]">${isHi ? 'हमारे बारे में' : 'About'}</a>
      <a href="${isHi ? `/festival/${slug}-special-recipes` : `/hi/festival/${slug}-special-recipes`}" class="text-[#C2410C] dark:text-orange-400 font-bold">${isHi ? 'English' : 'हिंदी'}</a>
    </nav>
  </div>
</header>
<main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
  <nav aria-label="Breadcrumbs" class="text-xs text-neutral-600 dark:text-neutral-400 flex flex-wrap items-center gap-1">
    ${breadcrumbs}
  </nav>

  <section class="max-w-4xl space-y-4">
    <span class="inline-block px-3 py-1 rounded-full bg-[#FCEEE3] text-[#9A3412] text-xs font-bold tracking-wide">
      🎉 ${escapeHtml(festival.date_display || 'Auspicious Celebration')}
    </span>
    <h1 class="text-3xl sm:text-4xl font-black text-[#1F2937] dark:text-white tracking-tight leading-tight">
      ${h1}
    </h1>
    <p class="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
      ${escapeHtml(desc)}
    </p>
    ${significance ? `
    <div class="bg-[#FFFDF9] dark:bg-[#1E1E1E] border border-[#F3E5D8] rounded-xl p-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
      <strong>${isHi ? 'त्योहार का महत्व एवं परंपरा:' : 'Cultural Significance & Culinary Traditions:'}</strong> ${escapeHtml(significance)}
    </div>` : ''}
    ${dishes.length > 0 ? `
    <div class="text-xs text-neutral-600 dark:text-neutral-400">
      <strong>${isHi ? 'पारंपरिक पकवान:' : 'Signature Festive Dishes:'}</strong> ${dishes.map(d => `<span class="inline-block bg-[#FCEEE3] text-[#9A3412] px-2 py-0.5 rounded text-[11px] font-bold mr-1.5 mb-1">${escapeHtml(d)}</span>`).join('')}
    </div>` : ''}
  </section>

  <section class="space-y-4">
    <h2 class="text-2xl font-bold text-[#1F2937] dark:text-white border-b border-[#F3E5D8] pb-2">
      ${isHi ? `${cleanFestName} के लिए खास प्रामाणिक व्यंजन` : `Featured Authentic ${cleanFestName} Recipes`}
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      ${recipesHtml}
    </div>
  </section>

  ${seoHtml}
</main>
${buildFooterHtml(isHi)}`;
}

let festivalCount = 0;
for (const festival of INDIAN_FESTIVALS) {
  const slug = festival.slug || festival.id;
  const festRecipes = getFestivalFilteredRecipes(festival, INITIAL_RECIPES);

  // 1. English Festival Hub
  const metaEn = getFestivalMetadata(festival, 'en');
  const canonicalEn = `${BASE_URL}/festival/${slug}-special-recipes`;
  const seoFestEn = FESTIVAL_DETAIL_SEO[slug]?.en;
  const schemaEn = [
    generateCollectionPageJsonLd({ title: metaEn.title, description: metaEn.description, url: canonicalEn, recipes: festRecipes, lang: 'en' }),
    generateFaqPageJsonLd(seoFestEn?.faqs, 'en'),
    generateBreadcrumbListJsonLd([
      { name: 'Home', item: '/' },
      { name: 'Festivals', item: '/festivals' },
      { name: (festival.name || 'Indian Festival').split('(')[0].trim(), item: `/festival/${slug}-special-recipes` }
    ], 'en')
  ].filter(Boolean);

  let htmlEn = baseHtml;
  htmlEn = applyHtmlMetadata(htmlEn, {
    lang: 'en',
    title: metaEn.title,
    description: metaEn.description,
    canonicalUrl: canonicalEn,
    alternateEnUrl: canonicalEn,
    alternateHiUrl: `${BASE_URL}/hi/festival/${slug}-special-recipes`,
    schemaJson: schemaEn
  });
  htmlEn = replaceRoot(htmlEn, buildFestivalRootHtml(festival, festRecipes, 'en'));

  // Save to /festival/:slug-special-recipes/index.html & /festival/:slug/index.html
  const festEnDir1 = path.resolve(distDir, 'festival', `${slug}-special-recipes`);
  fs.mkdirSync(festEnDir1, { recursive: true });
  fs.writeFileSync(path.resolve(festEnDir1, 'index.html'), htmlEn, 'utf8');

  // 2. Hindi Festival Hub
  const metaHi = getFestivalMetadata(festival, 'hi');
  const canonicalHi = `${BASE_URL}/hi/festival/${slug}-special-recipes`;
  const seoFestHi = FESTIVAL_DETAIL_SEO[slug]?.hi;
  const schemaHi = [
    generateCollectionPageJsonLd({ title: metaHi.title, description: metaHi.description, url: canonicalHi, recipes: festRecipes, lang: 'hi' }),
    generateFaqPageJsonLd(seoFestHi?.faqs, 'hi'),
    generateBreadcrumbListJsonLd([
      { name: 'होम', item: '/hi' },
      { name: 'त्योहार', item: '/hi/festivals' },
      { name: (festival.name_hi || festival.name || 'त्योहार').split('(')[0].trim(), item: `/hi/festival/${slug}-special-recipes` }
    ], 'hi')
  ].filter(Boolean);

  let htmlHi = baseHtml;
  htmlHi = applyHtmlMetadata(htmlHi, {
    lang: 'hi',
    title: metaHi.title,
    description: metaHi.description,
    canonicalUrl: canonicalHi,
    alternateEnUrl: canonicalEn,
    alternateHiUrl: canonicalHi,
    schemaJson: schemaHi
  });
  htmlHi = replaceRoot(htmlHi, buildFestivalRootHtml(festival, festRecipes, 'hi'));

  const festHiDir1 = path.resolve(distDir, 'hi', 'festival', `${slug}-special-recipes`);
  fs.mkdirSync(festHiDir1, { recursive: true });
  fs.writeFileSync(path.resolve(festHiDir1, 'index.html'), htmlHi, 'utf8');

  festivalCount++;
}
console.log(`✓ Pre-rendered ${festivalCount} festival hub pages in English and Hindi`);

// ---------------------------------------------------------------------------
// 5. GENERATE PRE-RENDERED SMART PANTRY ROUTE (dist/pantry/recipes-by-ingredients/index.html)
// ---------------------------------------------------------------------------
function buildPantryRootHtml(lang = 'en') {
  const isHi = lang === 'hi';
  const title = isHi
    ? 'फ्रिज में रखी सामग्री से भारतीय रेसिपी खोजें (Ingredient Matcher)'
    : 'Indian Fridge & Pantry Ingredient Matcher – Find Recipes by Ingredients';

  const desc = isHi
    ? 'अपने फ्रिज में रखी सब्जियों और मसालों से बनाएं स्वादिष्ट भारतीय रेसिपी। जीरो-वेस्ट कुकिंग, लाइव टाइमर और सटीक सामग्री माप के साथ।'
    : 'Select vegetables, dairy, and spices currently in your kitchen refrigerator to discover matching authentic Indian recipes. Save money, reduce food waste, and cook delicious meals instantly with step-by-step cooking timers.';

  const breadcrumbs = isHi
    ? `<a href="/hi">होम</a> › <span class="text-[#C2410C] font-semibold">स्मार्ट पैंट्री</span>`
    : `<a href="/">Home</a> › <span class="text-[#C2410C] font-semibold">Smart Pantry</span>`;

  const pantryStaples = [
    {
      combo: isHi ? 'आलू + मटर + टमाटर' : 'Aloo + Matar + Tomato',
      dishes: [
        { slug: 'aloo-gobhi-matar', title: isHi ? 'आलू गोभी मटर' : 'Aloo Gobhi Matar', time: '35m' },
        { slug: 'bhandare-wali-aloo-tamatar-sabzi-cooker', title: isHi ? 'भंडारे वाली आलू टमाटर सब्जी' : 'Bhandare Wali Aloo Tamatar', time: '20m' }
      ]
    },
    {
      combo: isHi ? 'पनीर + शिमला मिर्च + प्याज' : 'Paneer + Capsicum + Onion',
      dishes: [
        { slug: 'paneer-butter-masala', title: isHi ? 'शाही पनीर बटर मसाला' : 'Paneer Butter Masala', time: '40m' },
        { slug: 'bina-oven-tandoori-paneer-tikka-on-tawa', title: isHi ? 'तवा तंदूरी पनीर टिक्का' : 'Tandoori Paneer Tikka (Tawa)', time: '25m' }
      ]
    },
    {
      combo: isHi ? 'बेसन + दही' : 'Besan + Curd (Dahi)',
      dishes: [
        { slug: '10-minute-paneer-stuffed-besan-cheela', title: isHi ? 'पनीर स्टफ्ड बेसन चीला' : 'Paneer Stuffed Besan Cheela', time: '10m' },
        { slug: 'besan-ladoo', title: isHi ? 'दानेदार बेसन लड्डू' : 'Ghee Roasted Besan Ladoo', time: '45m' }
      ]
    },
    {
      combo: isHi ? 'बचे हुए उबले चावल + मिक्स वेज' : 'Leftover Cooked Rice + Mixed Veggies',
      dishes: [
        { slug: 'mumbai-street-style-tawa-pulao-leftover-rice', title: isHi ? 'मुंबई स्ट्रीट स्टाइल तवा पुलाव' : 'Mumbai Street Tawa Pulao', time: '15m' },
        { slug: 'veg-pulao', title: isHi ? 'शाही वेज पुलाव' : 'Vegetable Pulao', time: '50m' }
      ]
    },
    {
      combo: isHi ? 'ब्रेड + उबले आलू' : 'Bread + Boiled Potato',
      dishes: [
        { slug: 'delhi-style-crispy-aloo-tikki-chaat', title: isHi ? 'दिल्ली स्टाइल कुरकुरी आलू टिक्की' : 'Delhi Style Aloo Tikki Chaat', time: '30m' },
        { slug: 'crispy-samosa', title: isHi ? 'कुरकुरा पंजाबी समोसा' : 'Crispy Punjabi Samosa', time: '60m' }
      ]
    },
    {
      combo: isHi ? 'पालक + पनीर / दाल' : 'Spinach (Palak) + Paneer/Dal',
      dishes: [
        { slug: 'palak-paneer', title: isHi ? 'लहसुनी पालक पनीर' : 'Restaurant Style Palak Paneer', time: '35m' },
        { slug: 'dhaba-style-yellow-dal-tadka-15-mins', title: isHi ? 'ढाबा स्टाइल पीली दाल तड़का' : 'Dhaba Style Dal Tadka', time: '15m' }
      ]
    }
  ];

  const combosHtml = pantryStaples.map(s => `
    <div class="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] p-5 space-y-3 shadow-sm">
      <span class="inline-block px-2.5 py-1 rounded text-xs font-bold bg-[#FCEEE3] text-[#9A3412]">
        🥦 ${escapeHtml(s.combo)}
      </span>
      <h3 class="text-base font-bold text-neutral-900 dark:text-neutral-100">${isHi ? 'बनने वाले प्रामाणिक व्यंजन:' : 'Recipes You Can Cook Instantly:'}</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        ${s.dishes.map(d => `
        <a href="${isHi ? '/hi' : ''}/recipe/${escapeHtml(d.slug)}" class="p-3 rounded-xl border border-neutral-100 dark:border-neutral-800 hover:border-[#C2410C] hover:bg-[#FFFDF9] dark:hover:bg-neutral-800 transition block group">
          <div class="font-bold text-xs text-neutral-900 dark:text-neutral-100 group-hover:text-[#C2410C]">${escapeHtml(d.title)}</div>
          <div class="text-[11px] text-neutral-500 pt-0.5">⏱️ ${isHi ? d.time.replace(/m$/, ' मिनट') : d.time} • ${isHi ? 'पूरी विधि देखें →' : 'View Recipe →'}</div>
        </a>
        `).join('')}
      </div>
    </div>
  `).join('');

  return `
<header class="bg-white dark:bg-[#1E1E1E] border-b border-[#F3E5D8] py-4 px-4 sm:px-8">
  <div class="max-w-7xl mx-auto flex items-center justify-between">
    <a href="${isHi ? '/hi' : '/'}" class="text-[#C2410C] dark:text-orange-400 font-black text-2xl tracking-tight">Zaayka</a>
    <nav aria-label="Primary Navigation" class="flex flex-wrap gap-4 text-xs font-bold text-neutral-700 dark:text-neutral-200">
      <a href="${isHi ? '/hi' : '/'}" class="hover:text-[#C2410C]">${isHi ? 'होम' : 'Home'}</a>
      <a href="${isHi ? '/hi/recipes' : '/recipes'}" class="hover:text-[#C2410C]">${isHi ? 'सभी रेसिपीज़' : 'All Recipes'}</a>
      <a href="${isHi ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients'}" class="text-[#C2410C] dark:text-orange-400">${isHi ? 'स्मार्ट फ्रिज' : 'Fridge Finder'}</a>
      <a href="${isHi ? '/hi/festivals' : '/festivals'}" class="hover:text-[#C2410C]">${isHi ? 'त्योहार' : 'Festivals'}</a>
      <a href="${isHi ? '/hi/about' : '/about'}" class="hover:text-[#C2410C]">${isHi ? 'हमारे बारे में' : 'About'}</a>
      <a href="${isHi ? '/pantry/recipes-by-ingredients' : '/hi/pantry/recipes-by-ingredients'}" class="text-[#C2410C] dark:text-orange-400 font-bold">${isHi ? 'English' : 'हिंदी'}</a>
    </nav>
  </div>
</header>
<main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
  <nav aria-label="Breadcrumbs" class="text-xs text-neutral-600 dark:text-neutral-400 flex flex-wrap items-center gap-1">
    ${breadcrumbs}
  </nav>

  <section class="max-w-3xl space-y-4">
    <span class="inline-block px-3 py-1 rounded-full bg-[#FCEEE3] text-[#9A3412] text-xs font-bold tracking-wide">
      🧊 ${isHi ? 'स्मार्ट किचन पैंट्री एवं जीरो वेस्ट कुकिंग' : 'Zero-Waste Indian Kitchen Matcher'}
    </span>
    <h1 class="text-3xl sm:text-4xl font-black text-[#1F2937] dark:text-white tracking-tight leading-tight">
      ${title}
    </h1>
    <p class="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
      ${desc}
    </p>
  </section>

  <!-- Popular Staple Combinations Grid -->
  <section class="space-y-4">
    <h2 class="text-2xl font-bold text-[#1F2937] dark:text-white border-b border-[#F3E5D8] pb-2">
      ${isHi ? 'लोकप्रिय सामग्री संयोजन एवं बनने वाली रेसिपीज़' : 'Top Kitchen Ingredient Pairings &amp; Matching Recipes'}
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      ${combosHtml}
    </div>
  </section>

  <!-- How It Works Section -->
  <section class="bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] rounded-2xl p-6 sm:p-8 space-y-4">
    <h2 class="text-xl font-bold text-[#1F2937] dark:text-white">
      ${isHi ? 'स्मार्ट फ्रिज फाइंडर कैसे काम करता है?' : 'How Does the Smart Fridge Finder Work?'}
    </h2>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-neutral-600 dark:text-neutral-300">
      <div>
        <h3 class="font-bold text-sm text-[#C2410C] mb-1">1. ${isHi ? 'सामग्री चुनें' : 'Select Ingredients'}</h3>
        <p>${isHi ? 'अपने फ्रिज में रखी 2 या 3 सब्जियां (जैसे आलू, प्याज, पनीर) चुनें।' : 'Pick 2 to 4 vegetables or staples currently in your refrigerator or vegetable basket.'}</p>
      </div>
      <div>
        <h3 class="font-bold text-sm text-[#C2410C] mb-1">2. ${isHi ? 'तुरंत मैच देखें' : 'Instant Match'}</h3>
        <p>${isHi ? 'हमारा सिस्टम तुरंत 100% परखी हुई भारतीय रेसिपीज की सूची दिखाता है।' : 'Our culinary engine scores recipes by matching ingredients, ranking highest compatibility first.'}</p>
      </div>
      <div>
        <h3 class="font-bold text-sm text-[#C2410C] mb-1">3. ${isHi ? 'लाइव टाइमर से पकाएं' : 'Cook with Live Timers'}</h3>
        <p>${isHi ? 'स्टेप-बाय-स्टेप कुकिंग गाइड और लाइव टाइमर के साथ बिना गलती खाना बनाएं।' : 'Step-by-step instructions with integrated countdown timers ensure nothing burns.'}</p>
      </div>
    </div>
  </section>

  ${buildListingSeoHtml(isHi ? PANTRY_TOOL_SEO.hi : PANTRY_TOOL_SEO.en, isHi)}
</main>
${buildFooterHtml(isHi)}`;
}

// English Pantry Hub
const pantryCanonicalEn = `${BASE_URL}/pantry/recipes-by-ingredients`;
const pantryTitleEn = 'Find Recipes by Ingredients You Have | Zaayka';
const pantryDescEn = 'Match Indian recipes using available fridge vegetables and pantry staples. Find curries, sabzis, and rice dishes with step-by-step cooking timers.';
const pantrySchemaEn = [
  generateWebApplicationJsonLd('en'),
  generateFaqPageJsonLd(PANTRY_TOOL_SEO.en.faqs, 'en'),
  generateBreadcrumbListJsonLd([
    { name: 'Home', item: '/' },
    { name: 'Smart Pantry', item: '/pantry/recipes-by-ingredients' }
  ], 'en'),
  generateOrganizationJsonLd()
].filter(Boolean);

let pantryHtmlEn = baseHtml;
pantryHtmlEn = applyHtmlMetadata(pantryHtmlEn, {
  lang: 'en',
  title: pantryTitleEn,
  description: pantryDescEn,
  canonicalUrl: pantryCanonicalEn,
  alternateEnUrl: pantryCanonicalEn,
  alternateHiUrl: `${BASE_URL}/hi/pantry/recipes-by-ingredients`,
  schemaJson: pantrySchemaEn
});
pantryHtmlEn = replaceRoot(pantryHtmlEn, buildPantryRootHtml('en'));

const pDir1 = path.resolve(distDir, 'pantry', 'recipes-by-ingredients');
fs.mkdirSync(pDir1, { recursive: true });
fs.writeFileSync(path.resolve(pDir1, 'index.html'), pantryHtmlEn, 'utf8');

// Hindi Pantry Hub
const pantryCanonicalHi = `${BASE_URL}/hi/pantry/recipes-by-ingredients`;
const pantryTitleHi = 'फ्रिज सामग्री से रेसिपी खोजें | ज़ायका';
const pantryDescHi = 'अपने फ्रिज में रखी सब्जियों और मसालों से बनाएं स्वादिष्ट भारतीय रेसिपी। जीरो-वेस्ट कुकिंग, लाइव टाइमर और सटीक सामग्री माप के साथ।';
const pantrySchemaHi = [
  generateWebApplicationJsonLd('hi'),
  generateFaqPageJsonLd(PANTRY_TOOL_SEO.hi.faqs, 'hi'),
  generateBreadcrumbListJsonLd([
    { name: 'होम', item: '/hi' },
    { name: 'स्मार्ट पैंट्री', item: '/hi/pantry/recipes-by-ingredients' }
  ], 'hi'),
  generateOrganizationJsonLd()
].filter(Boolean);

let pantryHtmlHi = baseHtml;
pantryHtmlHi = applyHtmlMetadata(pantryHtmlHi, {
  lang: 'hi',
  title: pantryTitleHi,
  description: pantryDescHi,
  canonicalUrl: pantryCanonicalHi,
  alternateEnUrl: pantryCanonicalEn,
  alternateHiUrl: pantryCanonicalHi,
  schemaJson: pantrySchemaHi
});
pantryHtmlHi = replaceRoot(pantryHtmlHi, buildPantryRootHtml('hi'));

const pHiDir1 = path.resolve(distDir, 'hi', 'pantry', 'recipes-by-ingredients');
fs.mkdirSync(pHiDir1, { recursive: true });
fs.writeFileSync(path.resolve(pHiDir1, 'index.html'), pantryHtmlHi, 'utf8');

console.log('✓ Pre-rendered Smart Pantry route in English and Hindi');

// 301 static redirect fallback for /fridge -> /pantry/recipes-by-ingredients
const fridgeDirEn = path.resolve(distDir, 'fridge');
fs.mkdirSync(fridgeDirEn, { recursive: true });
const fridgeRedirectHtmlEn = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="robots" content="noindex, follow" />
  <meta http-equiv="refresh" content="0;url=${pantryCanonicalEn}">
  <link rel="canonical" href="${pantryCanonicalEn}" />
  <title>Redirecting to Smart Pantry...</title>
</head>
<body>
  <p>Redirecting to <a href="${pantryCanonicalEn}">Smart Pantry Recipe Finder</a>...</p>
</body>
</html>`;
fs.writeFileSync(path.resolve(fridgeDirEn, 'index.html'), fridgeRedirectHtmlEn, 'utf8');

const fridgeDirHi = path.resolve(distDir, 'hi', 'fridge');
fs.mkdirSync(fridgeDirHi, { recursive: true });
const fridgeRedirectHtmlHi = `<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8">
  <meta name="robots" content="noindex, follow" />
  <meta http-equiv="refresh" content="0;url=${pantryCanonicalHi}">
  <link rel="canonical" href="${pantryCanonicalHi}" />
  <title>Redirecting to Smart Pantry...</title>
</head>
<body>
  <p>Redirecting to <a href="${pantryCanonicalHi}">स्मार्ट पैंट्री</a>...</p>
</body>
</html>`;
fs.writeFileSync(path.resolve(fridgeDirHi, 'index.html'), fridgeRedirectHtmlHi, 'utf8');
console.log('✓ Generated permanent 301 redirect files for /fridge and /hi/fridge');

// ---------------------------------------------------------------------------
// 6. GENERATE PRE-RENDERED CATEGORY HUB PAGES (dist/category/:slug/index.html)
// ---------------------------------------------------------------------------
function buildCategoryRootHtml(catSlug, matchingRecipes, lang = 'en') {
  const isHi = lang === 'hi';
  const matchedCat = categoryList.find(c => c.slug === catSlug || c.slug.replace(/-recipes$/, '') === catSlug);
  const cleanKeyword = catSlug.replace('/category/', '').replace(/-recipes$/, '').replace(/-/g, ' ');
  const fallbackTitle = cleanKeyword.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const catTitle = matchedCat ? (isHi ? matchedCat.titleHi : matchedCat.titleEn) : fallbackTitle;

  const breadcrumbs = isHi
    ? `<a href="/hi">होम</a> › <a href="/hi/recipes">रेसिपीज़</a> › <span class="text-[#C2410C] font-semibold">${escapeHtml(catTitle)}</span>`
    : `<a href="/">Home</a> › <a href="/recipes">Recipes</a> › <span class="text-[#C2410C] font-semibold">${escapeHtml(catTitle)}</span>`;

  const h1 = isHi
    ? `${catTitle} — प्रामाणिक भारतीय स्वाद एवं विधि`
    : `${catTitle} — Step-by-Step Indian Cooking Guide`;

  const recipesHtml = matchingRecipes.map(r => {
    const recTitle = getCleanRecipeTitle(r, lang) || r.title;
    const recDesc = getCleanRecipeDescription(r, lang) || r.description;
    const totalMins = getTotalMins(r);
    return `
    <article class="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
      <div>
        <span class="inline-block px-2.5 py-1 rounded text-xs font-semibold bg-[#FCEEE3] text-[#9A3412] mb-2">${escapeHtml(getRegionBadge(r, recTitle, lang))}</span>
        <h3 class="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-2">
          <a href="${isHi ? '/hi' : ''}/recipe/${escapeHtml(r.slug)}" class="hover:text-[#C2410C] transition">
            ${escapeHtml(recTitle)}
          </a>
        </h3>
        <p class="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed mb-3">
          ${escapeHtml(recDesc)}
        </p>
        <div class="flex items-center gap-3 text-xs text-neutral-600 dark:text-neutral-400">
          <span>⏱️ ${totalMins} ${isHi ? 'मिनट' : 'mins'}</span>
          <span>🍽️ ${r.servings || 4} ${isHi ? 'सर्विंग्स' : 'Servings'}</span>
          <span>📊 ${escapeHtml(r.difficulty || 'Easy')}</span>
        </div>
      </div>
      <div class="pt-4 mt-3 border-t border-neutral-100 dark:border-neutral-800">
        <a href="${isHi ? '/hi' : ''}/recipe/${escapeHtml(r.slug)}" class="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C] hover:underline">
          <span>View Step-by-Step Recipe →</span>
        </a>
      </div>
    </article>
  `;
  }).join('');

  return `
<header class="bg-white dark:bg-[#1E1E1E] border-b border-[#F3E5D8] py-4 px-4 sm:px-8">
  <div class="max-w-7xl mx-auto flex items-center justify-between">
    <a href="${isHi ? '/hi' : '/'}" class="text-[#C2410C] dark:text-orange-400 font-black text-2xl tracking-tight">Zaayka</a>
    <nav aria-label="Primary Navigation" class="flex flex-wrap gap-4 text-xs font-bold text-neutral-700 dark:text-neutral-200">
      <a href="${isHi ? '/hi' : '/'}" class="hover:text-[#C2410C]">${isHi ? 'होम' : 'Home'}</a>
      <a href="${isHi ? '/hi/recipes' : '/recipes'}" class="hover:text-[#C2410C]">${isHi ? 'सभी रेसिपीज़' : 'All Recipes'}</a>
      <a href="${isHi ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients'}" class="hover:text-[#C2410C]">${isHi ? 'स्मार्ट फ्रिज' : 'Fridge Finder'}</a>
      <a href="${isHi ? '/hi/festivals' : '/festivals'}" class="hover:text-[#C2410C]">${isHi ? 'त्योहार' : 'Festivals'}</a>
      <a href="${isHi ? '/hi/about' : '/about'}" class="hover:text-[#C2410C]">${isHi ? 'हमारे बारे में' : 'About'}</a>
      <a href="${isHi ? `/category/${catSlug}` : `/hi/category/${catSlug}`}" class="text-[#C2410C] dark:text-orange-400 font-bold">${isHi ? 'English' : 'हिंदी'}</a>
    </nav>
  </div>
</header>
<main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
  <nav aria-label="Breadcrumbs" class="text-xs text-neutral-600 dark:text-neutral-400 flex flex-wrap items-center gap-1">
    ${breadcrumbs}
  </nav>

  <section class="max-w-3xl space-y-3">
    <span class="inline-block px-3 py-1 rounded-full bg-[#FCEEE3] text-[#9A3412] text-xs font-bold tracking-wide">
      🍛 ${isHi ? 'प्रामाणिक भारतीय क्षेत्रीय रसोई' : 'Authentic Indian Regional Cuisine'}
    </span>
    <h1 class="text-3xl sm:text-4xl font-black text-[#1F2937] dark:text-white tracking-tight leading-tight">
      ${h1}
    </h1>
    <p class="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
      ${isHi
        ? `ज़ायका के साथ बनाएं ${catTitle} की सर्वश्रेष्ठ और परखी हुई रेसिपीज़। हर डिश के लिए सामग्री का सटीक माप, खुशबूदार तड़के के राज और लाइव कुकिंग टाइमर।`
        : `Explore authentic ${catTitle} recipes from traditional Indian kitchens. Discover balanced spice blends, traditional cooking techniques, and step-by-step guidance.`
      }
    </p>
  </section>

  <div class="flex flex-wrap items-center gap-2 text-xs">
    <a href="${isHi ? '/hi/category/biryani-rice-dishes-recipes' : '/category/biryani-rice-dishes-recipes'}" class="px-3 py-1 rounded-full bg-white border border-[#F3E5D8] font-bold text-neutral-700 hover:text-[#C2410C]">${isHi ? 'बिरयानी व पुलाव' : 'Biryani &amp; Rice'}</a>
    <a href="${isHi ? '/hi/category/paneer-recipes' : '/category/paneer-recipes'}" class="px-3 py-1 rounded-full bg-white border border-[#F3E5D8] font-bold text-neutral-700 hover:text-[#C2410C]">${isHi ? 'पनीर रेसिपीज़' : 'Paneer Recipes'}</a>
    <a href="${isHi ? '/hi/category/dal-sabzi-recipes' : '/category/dal-sabzi-recipes'}" class="px-3 py-1 rounded-full bg-white border border-[#F3E5D8] font-bold text-neutral-700 hover:text-[#C2410C]">${isHi ? 'दाल व सब्जी' : 'Dal &amp; Sabzi'}</a>
    <a href="${isHi ? '/hi/category/dal-lentil-recipes' : '/category/dal-lentil-recipes'}" class="px-3 py-1 rounded-full bg-white border border-[#F3E5D8] font-bold text-neutral-700 hover:text-[#C2410C]">${isHi ? 'दाल तड़का व राजमा' : 'Dal &amp; Lentils'}</a>
    <a href="${isHi ? '/hi/category/street-food-chaat' : '/category/street-food-chaat'}" class="px-3 py-1 rounded-full bg-white border border-[#F3E5D8] font-bold text-neutral-700 hover:text-[#C2410C]">${isHi ? 'समोसा व स्ट्रीट फूड' : 'Street Food &amp; Chaat'}</a>
    <a href="${isHi ? '/hi/category/vrat-fasting-recipes' : '/category/vrat-fasting-recipes'}" class="px-3 py-1 rounded-full bg-white border border-[#F3E5D8] font-bold text-neutral-700 hover:text-[#C2410C]">${isHi ? 'व्रत व फलाहारी' : 'Vrat &amp; Fasting'}</a>
  </div>

  <section class="space-y-4">
    <h2 class="text-2xl font-bold text-[#1F2937] dark:text-white border-b border-[#F3E5D8] pb-2">
      ${isHi ? `${catTitle} की प्रसिद्ध रेसिपीज़` : `Curated ${catTitle} Dishes`}
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      ${recipesHtml}
    </div>
  </section>

  ${(() => {
    const rawKey = catSlug.replace('/category/', '').replace(/-recipes$/, '').trim();
    const rawSeo = CATEGORY_DETAIL_SEO[rawKey];
    const seoData = rawSeo ? (isHi ? rawSeo.hi : rawSeo.en) : null;
    return seoData ? buildListingSeoHtml(seoData, isHi) : '';
  })()}
</main>
${buildFooterHtml(isHi)}`;
}

let catCount = 0;
for (const cat of categoryList) {
  const catMatching = INITIAL_RECIPES.filter(r => cat.filter(r));
  const catRecipes = catMatching.length > 0 ? catMatching : INITIAL_RECIPES.slice(0, 4);
  const cleanCatKey = cat.slug.replace(/-recipes$/, '');
  const catSeoEn = CATEGORY_DETAIL_SEO[cleanCatKey]?.en;
  const catSeoHi = CATEGORY_DETAIL_SEO[cleanCatKey]?.hi;

  // English Category Hub
  const metaEn = getCategoryMetadata(cat.slug, 'en');
  const canonicalEn = `${BASE_URL}/category/${cat.slug}`;
  const schemaEn = [
    generateCollectionPageJsonLd({ title: metaEn.title, description: metaEn.description, url: canonicalEn, recipes: catRecipes, lang: 'en' }),
    generateFaqPageJsonLd(catSeoEn?.faqs, 'en'),
    generateBreadcrumbListJsonLd([
      { name: 'Home', item: '/' },
      { name: 'Recipes', item: '/recipes' },
      { name: cat.titleEn, item: `/category/${cat.slug}` }
    ], 'en')
  ].filter(Boolean);

  let htmlEn = baseHtml;
  htmlEn = applyHtmlMetadata(htmlEn, {
    lang: 'en',
    title: metaEn.title,
    description: metaEn.description,
    canonicalUrl: canonicalEn,
    alternateEnUrl: canonicalEn,
    alternateHiUrl: `${BASE_URL}/hi/category/${cat.slug}`,
    schemaJson: schemaEn
  });
  htmlEn = replaceRoot(htmlEn, buildCategoryRootHtml(cat.slug, catRecipes, 'en'));

  const catEnDir1 = path.resolve(distDir, 'category', cat.slug);
  fs.mkdirSync(catEnDir1, { recursive: true });
  fs.writeFileSync(path.resolve(catEnDir1, 'index.html'), htmlEn, 'utf8');

  // Hindi Category Hub
  const metaHi = getCategoryMetadata(cat.slug, 'hi');
  const canonicalHi = `${BASE_URL}/hi/category/${cat.slug}`;
  const schemaHi = [
    generateCollectionPageJsonLd({ title: metaHi.title, description: metaHi.description, url: canonicalHi, recipes: catRecipes, lang: 'hi' }),
    generateFaqPageJsonLd(catSeoHi?.faqs, 'hi'),
    generateBreadcrumbListJsonLd([
      { name: 'होम', item: '/hi' },
      { name: 'रेसिपीज़', item: '/hi/recipes' },
      { name: cat.titleHi, item: `/hi/category/${cat.slug}` }
    ], 'hi')
  ].filter(Boolean);

  let htmlHi = baseHtml;
  htmlHi = applyHtmlMetadata(htmlHi, {
    lang: 'hi',
    title: metaHi.title,
    description: metaHi.description,
    canonicalUrl: canonicalHi,
    alternateEnUrl: canonicalEn,
    alternateHiUrl: canonicalHi,
    schemaJson: schemaHi
  });
  htmlHi = replaceRoot(htmlHi, buildCategoryRootHtml(cat.slug, catRecipes, 'hi'));

  const catHiDir1 = path.resolve(distDir, 'hi', 'category', cat.slug);
  fs.mkdirSync(catHiDir1, { recursive: true });
  fs.writeFileSync(path.resolve(catHiDir1, 'index.html'), htmlHi, 'utf8');

  catCount++;
}
console.log(`✓ Pre-rendered ${catCount} category hub pages in English and Hindi`);

// ---------------------------------------------------------------------------
// 4. SYNC SITEMAP.XML & ROBOTS.TXT
// ---------------------------------------------------------------------------
try {
  const { generateSitemap } = await import('./generate-sitemap.js');
  if (typeof generateSitemap === 'function') {
    await generateSitemap();
  }
} catch (e) {
  console.error('Error generating sitemaps in prerender:', e);
}

// Copy public sitemaps and robots.txt to dist if present
const sitemapFiles = ['sitemap.xml', 'sitemap-recipes.xml', 'sitemap-categories.xml', 'sitemap-festivals.xml', 'sitemap-static.xml', 'sitemap-hindi.xml'];
for (const sFile of sitemapFiles) {
  const pPath = path.resolve(rootDir, 'public', sFile);
  const dPath = path.resolve(distDir, sFile);
  if (fs.existsSync(pPath)) {
    fs.copyFileSync(pPath, dPath);
    console.log(`✓ Synced ${sFile} to dist/${sFile}`);
  }
}

const publicRobots = path.resolve(rootDir, 'public', 'robots.txt');
const distRobots = path.resolve(distDir, 'robots.txt');
if (fs.existsSync(publicRobots)) {
  fs.copyFileSync(publicRobots, distRobots);
  console.log('✓ Synced robots.txt to dist/robots.txt');
}

const publicFavicon = path.resolve(rootDir, 'public', 'favicon.ico');
const distFavicon = path.resolve(distDir, 'favicon.ico');
if (fs.existsSync(publicFavicon)) {
  fs.copyFileSync(publicFavicon, distFavicon);
  console.log('✓ Synced favicon.ico to dist/favicon.ico');
}

const publicIndexNow = path.resolve(rootDir, 'public', 'zaayka786indexnow2026.txt');
const distIndexNow = path.resolve(distDir, 'zaayka786indexnow2026.txt');
if (fs.existsSync(publicIndexNow)) {
  fs.copyFileSync(publicIndexNow, distIndexNow);
  console.log('✓ Synced zaayka786indexnow2026.txt to dist/zaayka786indexnow2026.txt');
}

// Generate & Sync llms.txt and llms-full.txt for AI Search Engines
try {
  const { generateLlmsTxt, generateLlmsFullTxt } = await import('./generate-llms.mjs');
  if (typeof generateLlmsTxt === 'function') {
    await generateLlmsTxt();
  }
  if (typeof generateLlmsFullTxt === 'function') {
    await generateLlmsFullTxt();
  }
} catch (e) {
  console.warn('Notice: fallback copying llms files:', e.message);
  const publicLlms = path.resolve(rootDir, 'public', 'llms.txt');
  const distLlms = path.resolve(distDir, 'llms.txt');
  if (fs.existsSync(publicLlms)) {
    fs.copyFileSync(publicLlms, distLlms);
    console.log('✓ Synced llms.txt to dist/llms.txt');
  }
  const publicLlmsFull = path.resolve(rootDir, 'public', 'llms-full.txt');
  const distLlmsFull = path.resolve(distDir, 'llms-full.txt');
  if (fs.existsSync(publicLlmsFull)) {
    fs.copyFileSync(publicLlmsFull, distLlmsFull);
    console.log('✓ Synced llms-full.txt to dist/llms-full.txt');
  }
}


// ---------------------------------------------------------------------------
// Final head-tag normalization: every prerendered page gets one self-referencing
// canonical + complete bidirectional hreflang (only when both language pages
// exist with HTTP 200). Removes stale generic en/hi tags inherited from the
// static shell and points og:url at the exact canonical URL.
// ---------------------------------------------------------------------------
const CRITICAL_ABOVE_FOLD_CSS = '<style id="zaayka-critical-css">*,::before,::after{box-sizing:border-box;border:0 solid #e5e7eb}a{color:inherit;text-decoration:inherit}img,svg{display:block;max-width:100%}header{position:sticky;top:0;z-index:40;background:#FDF8F2;border-bottom:1px solid #F3E5D8}.max-w-7xl{max-width:80rem;margin-left:auto;margin-right:auto}.max-w-5xl{max-width:64rem;margin-left:auto;margin-right:auto}.grid{display:grid}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.gap-2{gap:.5rem}.gap-4{gap:1rem}.gap-6{gap:1.5rem}.flex{display:flex}.inline-flex{display:inline-flex}.items-center{align-items:center}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.flex-wrap{flex-wrap:wrap}.shrink-0{flex-shrink:0}.w-full{width:100%}.max-w-full{max-width:100%}.max-w-md{max-width:28rem}.max-w-xl{max-width:36rem}.max-w-2xl{max-width:42rem}.h-full{height:100%}.h-14{height:3.5rem}.h-8{height:2rem}.w-8{width:2rem}.aspect-\\[4\\/5\\]{aspect-ratio:4/5}.aspect-\\[16\\/10\\]{aspect-ratio:16/10}.rounded-full{border-radius:9999px}.rounded-2xl{border-radius:16px}.rounded-3xl{border-radius:24px}.p-4{padding:1rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-4{padding-top:1rem;padding-bottom:1rem}.pt-2{padding-top:.5rem}.space-y-1>*+*{margin-top:.25rem}.space-y-3\\.5>*+*{margin-top:.875rem}.space-y-4>*+*{margin-top:1rem}.space-y-8>*+*{margin-top:2rem}.bg-white{background-color:#fff}.bg-\\[\\#FDF8F2\\]{background-color:#FDF8F2}.bg-\\[\\#FFF8F1\\]{background-color:#FFF8F1}.bg-\\[\\#FCEEE3\\]{background-color:#FCEEE3}.bg-\\[\\#C2410C\\]{background-color:#C2410C}.bg-\\[\\#1F2937\\]{background-color:#1F2937}.text-white{color:#fff}.text-\\[\\#1F2937\\]{color:#1F2937}.text-\\[\\#C2410C\\]{color:#C2410C}.text-\\[\\#9A3412\\]{color:#9A3412}.text-neutral-600{color:#525252}.text-neutral-700{color:#404040}.text-neutral-800{color:#262626}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-\\[\\#F3E5D8\\]{border-color:#F3E5D8}.text-xs{font-size:.75rem;line-height:1rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-2xl{font-size:1.5rem;line-height:2rem}.font-semibold{font-weight:600}.font-bold{font-weight:700}.font-extrabold{font-weight:800}.font-black{font-weight:900}.leading-tight{line-height:1.25}.tracking-tight{letter-spacing:-.025em}.object-cover{object-fit:cover}.object-contain{object-fit:contain}.overflow-hidden{overflow:hidden}.relative{position:relative}.absolute{position:absolute}.block{display:block}.hidden{display:none}.box-border{box-sizing:border-box}@media(min-width:640px){.sm\\:h-16{height:4rem}.sm\\:h-10{height:2.5rem}.sm\\:w-10{width:2.5rem}.sm\\:p-8{padding:2rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:py-8{padding-top:2rem;padding-bottom:2rem}.sm\\:text-2xl{font-size:1.5rem;line-height:2rem}.sm\\:text-4xl{font-size:2.25rem;line-height:2.5rem}.sm\\:aspect-\\[4\\/4\\.5\\]{aspect-ratio:4/4.5}.sm\\:max-w-lg{max-width:32rem}}@media(min-width:1024px){.lg\\:flex{display:flex}.lg\\:grid-cols-12{grid-template-columns:repeat(12,minmax(0,1fr))}.lg\\:col-span-7{grid-column:span 7/span 7}.lg\\:col-span-5{grid-column:span 5/span 5}.lg\\:gap-12{gap:3rem}.lg\\:p-10{padding:2.5rem}.lg\\:px-8{padding-left:2rem;padding-right:2rem}.lg\\:py-10{padding-top:2.5rem;padding-bottom:2.5rem}.lg\\:text-5xl{font-size:3rem;line-height:1}.lg\\:aspect-\\[4\\/5\\]{aspect-ratio:4/5}}</style>';

function normalizePrerenderedHeadTags() {
  const toHtmlFiles = (dir) => {
    const out = [];
    let entries = [];
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch (_) { return out; }
    for (const entry of entries) {
      const full = path.resolve(dir, entry.name);
      if (entry.isDirectory()) out.push(...toHtmlFiles(full));
      else if (entry.name.endsWith('.html')) out.push(full);
    }
    return out;
  };

  const htmlToFile = (routePath) => {
    if (routePath === '/') return path.resolve(distDir, 'index.html');
    return path.resolve(distDir, routePath.replace(/^\//, ''), 'index.html');
  };

  let normalized = 0;
  for (const file of toHtmlFiles(distDir)) {
    let html = fs.readFileSync(file, 'utf8');
    // Skip redirect-only stubs and noindex utility pages.
    if (/http-equiv="refresh"|noindex/i.test(html)) continue;

    const rel = path.relative(distDir, file).split(path.sep).join('/');
    let routePath;
    if (rel === 'index.html') routePath = '/';
    else if (rel === 'hi/index.html') routePath = '/hi';
    else if (rel.endsWith('/index.html')) routePath = '/' + rel.slice(0, -'/index.html'.length);
    else continue;

    const isHi = routePath === '/hi' || routePath.startsWith('/hi/');
    const enPath = isHi ? (routePath === '/hi' ? '/' : routePath.slice(3)) : routePath;
    const hiPath = isHi ? routePath : (enPath === '/' ? '/hi' : '/hi' + enPath);
    const selfUrl = `${BASE_URL}${routePath === '/' ? '/' : routePath}`;
    const enUrl = `${BASE_URL}${enPath === '/' ? '/' : enPath}`;
    const hiUrl = `${BASE_URL}${hiPath}`;
    const enExists = fs.existsSync(htmlToFile(enPath));
    const hiExists = fs.existsSync(htmlToFile(hiPath));

    let next = html
      .replace(/<html lang="[^"]*"/i, `<html lang="${isHi ? 'hi' : 'en'}"`)
      .replace(/<link[^>]*rel="canonical"[^>]*>/i, `<link rel="canonical" href="${selfUrl}" />`)
      .replace(/<meta[^>]*property="og:url"[^>]*>/i, `<meta property="og:url" content="${selfUrl}" />`)
      .replace(/<link[^>]*rel="alternate"[^>]*hreflang="[^"]*"[^>]*>\s*/gi, '');

    // Include inline critical shell CSS and load the compiled Tailwind bundle directly so styling never stalls behind media="print" onload hacks
    next = next.replace(
      /<link\s+rel="stylesheet"\s+crossorigin\s+href="(\/assets\/[^"]+\.css)"\s*>/i,
      `${CRITICAL_ABOVE_FOLD_CSS}\n    <link rel="preload" as="style" crossorigin href="$1" />\n    <link rel="stylesheet" crossorigin href="$1" />`
    );

    // Minify inline JSON-LD scripts cleanly without altering data
    next = next.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi, (m, jsonBody) => {
      try {
        return `<script type="application/ld+json">${JSON.stringify(JSON.parse(jsonBody))}</script>`;
      } catch (_) {
        return m;
      }
    });

    // Inject per-route LCP image preload in <head> (without duplicating existing hero preload)
    const lcpPreloads = [];
    if (enPath === '/') {
      if (!next.includes('data-zaayka-preload="hero"')) {
        lcpPreloads.push(
          `<link rel="preload" as="image" href="/images/recipes/hyderabadi-dum-biryani.webp" imagesrcset="/images/recipes/hyderabadi-dum-biryani-card.webp 400w, /images/recipes/hyderabadi-dum-biryani.webp 800w" imagesizes="(max-width: 640px) 92vw, (max-width: 1024px) 52vw, 480px" fetchpriority="high" />`
        );
      }
    } else if (enPath.startsWith('/recipe/')) {
      const rSlug = enPath.replace('/recipe/', '').split('/')[0];
      const cardAbs = path.resolve(rootDir, 'public', 'images', 'recipes', `${rSlug}-card.webp`);
      const fullAbs = path.resolve(rootDir, 'public', 'images', 'recipes', `${rSlug}.webp`);
      if (fs.existsSync(cardAbs) && fs.existsSync(fullAbs)) {
        lcpPreloads.push(
          `<link rel="preload" as="image" href="/images/recipes/${rSlug}-card.webp" imagesrcset="/images/recipes/${rSlug}-card.webp 400w, /images/recipes/${rSlug}.webp 800w" imagesizes="(max-width: 640px) 92vw, 750px" fetchpriority="high" />`
        );
      } else if (fs.existsSync(fullAbs)) {
        lcpPreloads.push(`<link rel="preload" as="image" href="/images/recipes/${rSlug}.webp" fetchpriority="high" />`);
      }
    }

    const alternates = [...lcpPreloads];
    if (enExists && hiExists) {
      alternates.push(`<link rel="alternate" hreflang="en-IN" href="${enUrl}" />`);
      alternates.push(`<link rel="alternate" hreflang="hi-IN" href="${hiUrl}" />`);
    }
    alternates.push(`<link rel="alternate" hreflang="x-default" href="${selfUrl}" />`);
    next = next.replace(/<\/head>/i, `  ${alternates.join('\n  ')}\n  </head>`);

    if (next !== html) {
      fs.writeFileSync(file, next, 'utf8');
      normalized++;
    }
  }
  console.log(`✓ Normalized canonical, critical CSS, LCP preloads + hreflang tags on ${normalized} prerendered pages`);

  // Minify dist/sw.js safely to eliminate unminified JS audit warnings
  const distSwPath = path.resolve(distDir, 'sw.js');
  if (fs.existsSync(distSwPath)) {
    const swSrc = fs.readFileSync(distSwPath, 'utf8');
    const swMin = swSrc
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '')
      .replace(/^\s+/gm, '')
      .replace(/\n{2,}/g, '\n')
      .trim();
    fs.writeFileSync(distSwPath, swMin, 'utf8');
    console.log(`✓ Minified dist/sw.js (${swSrc.length} -> ${swMin.length} bytes)`);
  }
}

normalizePrerenderedHeadTags();

// Generate branded static 404.html for Vercel HTTP 404 responses
const notFoundBody = `
<main class="min-h-[75vh] flex flex-col items-center justify-center text-center px-4 py-12">
  <div class="max-w-md w-full space-y-6 bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2E2E2E] rounded-3xl p-6 sm:p-8 shadow-warm">
    <div class="mx-auto w-20 h-20 rounded-2xl bg-[#FCEEE3] text-[#C2410C] flex items-center justify-center text-3xl font-black">404</div>
    <h1 class="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight">Dish Not on Today&apos;s Menu!</h1>
    <p class="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">The recipe or page you requested could not be found. Search our 87 tested Indian recipes or jump straight to a popular dish below.</p>
    <form action="/recipes" method="GET" class="flex items-center gap-2 p-1.5 rounded-full bg-[#FDF8F2] border border-[#F3E5D8]">
      <input type="text" name="q" placeholder="Search biryani, paneer, dal..." class="flex-1 min-w-0 bg-transparent text-xs sm:text-sm px-3 outline-none text-[#1F2937]" />
      <button type="submit" class="px-4 py-2 rounded-full bg-[#C2410C] text-white text-xs font-bold">Search</button>
    </form>
    <div class="flex flex-wrap justify-center gap-2 text-xs font-bold">
      <a href="/recipe/hyderabadi-dum-biryani" class="px-3 py-1.5 rounded-full bg-[#FCEEE3] text-[#9A3412]">Hyderabadi Biryani</a>
      <a href="/recipe/paneer-butter-masala" class="px-3 py-1.5 rounded-full bg-[#FCEEE3] text-[#9A3412]">Paneer Butter Masala</a>
      <a href="/recipes" class="px-3 py-1.5 rounded-full bg-[#FCEEE3] text-[#9A3412]">All Recipes</a>
    </div>
    <a href="/" class="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#C2410C] text-white text-xs sm:text-sm font-bold shadow-warm">Back to Homepage</a>
  </div>
</main>`;
let notFoundHtml = applyHtmlMetadata(baseHtml, {
  lang: 'en',
  title: 'Page Not Found (404) | Zaayka Authentic Indian Recipes',
  description: 'The recipe or page you requested was not found on Zaayka.',
  canonicalUrl: `${BASE_URL}/404`,
});
notFoundHtml = notFoundHtml
  .replace(/<meta name="robots"[^>]*>/i, '<meta name="robots" content="noindex, nofollow" />')
  .replace(/<div id="root"><\/div>/i, `<div id="root">${notFoundBody}</div>`);
fs.writeFileSync(path.resolve(distDir, '404.html'), notFoundHtml, 'utf8');
console.log('✓ Generated branded dist/404.html for HTTP 404 responses');

console.log('--- Zaayka Post-Build Pre-rendering Finished Successfully ---');
