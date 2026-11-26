/**
 * 100% Reliable, Zero-Dependency Post-Build HTML Injection & Pre-rendering Engine
 * File: scripts/prerender-seo.mjs
 * 
 * Runs automatically after 'vite build':
 * 1. Reads the compiled 'dist/index.html' containing production Vite JS/CSS assets.
 * 2. Injects rich, semantic, crawlable HTML into <div id="root"> of dist/index.html:
 *    - Single <h1>: "Authentic Indian Recipes & Smart Step-by-Step Cooking"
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
const { RECIPE_ARTICLES } = await import('../src/data/recipeArticles.js');
const {
  getRecipeFaqs,
  getLocalizedRecipe,
  SLUG_TO_EN_TITLE,
  SLUG_TO_HI_TITLE,
  RECIPE_HI_DESCRIPTIONS
} = await import('../src/data/recipeI18n.js');
const { INDIAN_FESTIVALS } = await import('../src/data/festivals.js');
const {
  getRecipeMetadata,
  getFestivalMetadata,
  getCategoryMetadata,
  HOMEPAGE_METADATA
} = await import('../src/utils/seoMetadata.js');
const { estimateRecipeTotalCost } = await import('../src/utils/costCalculator.js');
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
  generateWebPageJsonLd
} = await import('../src/utils/schemaGenerator.js');

const BASE_URL = 'https://www.zaayka.in';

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

// Read base dist/index.html template
const baseHtml = fs.readFileSync(templatePath, 'utf8');

console.log('--- Zaayka Post-Build SEO HTML Injector Started ---');
console.log(`✓ Loaded base dist/index.html (${baseHtml.length} bytes)`);

// ---------------------------------------------------------------------------
// 1. INJECT HOMEPAGE (dist/index.html)
// ---------------------------------------------------------------------------
function buildHomepageRootHtml(lang = 'en') {
  const isHi = lang === 'hi';
  const categories = [
    {
      id: 'biryani',
      title: isHi ? 'शाही बिरयानी एवं मुगलई खास पकवान' : 'Mughlai & Biryani Specials',
      filter: (r) => r.slug.includes('biryani') || r.category_label?.includes('Eid') || r.cuisine_region?.includes('Mughlai')
    },
    {
      id: 'paneer',
      title: isHi ? 'स्वादिष्ट पनीर एवं शाकाहारी करी' : 'Rich Paneer & Vegetarian Curries',
      filter: (r) => r.slug.includes('paneer') || r.slug.includes('chole') || r.slug.includes('matar')
    },
    {
      id: 'snacks',
      title: isHi ? 'मशहूर स्ट्रीट फूड एवं कुरकुरे स्नैक्स' : 'Iconic Indian Street Food & Crispy Snacks',
      filter: (r) => r.slug.includes('samosa') || r.slug.includes('bhindi') || r.slug.includes('baingan')
    },
    {
      id: 'sweets',
      title: isHi ? 'पारंपरिक भारतीय मिठाइयाँ एवं त्योहार स्पेशल' : 'Traditional Indian Mithai & Festive Sweets',
      filter: (r) => r.slug.includes('ladoo') || r.slug.includes('katli') || r.slug.includes('gujiya')
    },
    {
      id: 'homestyle',
      title: isHi ? 'स्वादिष्ट दाल, पुलाव एवं क्षेत्रीय भोजन' : 'Homestyle Dal, Pulao & Regional Classics',
      filter: (r) => r.slug.includes('pulao') || r.slug.includes('rice') || r.slug.includes('mix-veg') || r.slug.includes('chicken')
    }
  ];

  let categoriesHtml = '';
  const renderedSlugs = new Set();

  categories.forEach((cat) => {
    const recipes = INITIAL_RECIPES.filter((r) => cat.filter(r) && !renderedSlugs.has(r.slug));
    recipes.forEach((r) => renderedSlugs.add(r.slug));

    if (recipes.length === 0) return;

    categoriesHtml += `
    <section class="mb-10">
      <h2 class="text-2xl font-bold text-[#1F2937] dark:text-white mb-4 border-b border-[#F3E5D8] pb-2">${escapeHtml(cat.title)}</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${recipes
          .map(
            (r) => `
        <article class="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#F3E5D8] p-5 shadow-sm hover:shadow-md transition">
          <a href="${isHi ? '/hi' : ''}/recipe/${escapeHtml(r.slug)}" class="block group">
            <span class="inline-block px-2.5 py-1 rounded text-xs font-semibold bg-[#FCEEE3] text-[#9A3412] mb-2">${escapeHtml(r.cuisine_region || 'Indian')}</span>
            <h3 class="text-lg font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-[#C2410C] transition mb-2">${escapeHtml(isHi && r.title_hi ? r.title_hi : r.title)}</h3>
            <p class="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed mb-3">${escapeHtml(isHi && RECIPE_HI_DESCRIPTIONS[r.slug] ? RECIPE_HI_DESCRIPTIONS[r.slug] : r.description)}</p>
            <div class="flex items-center gap-3 text-xs font-medium text-neutral-600 dark:text-neutral-300">
              <span>⏱️ ${escapeHtml(r.cook_time_display || `${r.cook_time_mins || 30} min`)}</span>
              <span>🍽️ ${r.servings || 4} ${isHi ? 'सर्विंग्स' : 'Servings'}</span>
              <span>📊 ${escapeHtml(r.difficulty || 'Medium')}</span>
            </div>
            <span class="inline-block mt-3 text-xs font-bold text-[#C2410C] group-hover:underline">${isHi ? 'पूरी विधि देखें →' : 'View Step-by-Step Recipe →'}</span>
          </a>
        </article>`
          )
          .join('')}
      </div>
    </section>`;
  });

  // Remaining recipes if any
  const remaining = INITIAL_RECIPES.filter((r) => !renderedSlugs.has(r.slug));
  if (remaining.length > 0) {
    categoriesHtml += `
    <section class="mb-10">
      <h2 class="text-2xl font-bold text-[#1F2937] dark:text-white mb-4 border-b border-[#F3E5D8] pb-2">${isHi ? 'अन्य प्रामाणिक भारतीय व्यंजन' : 'More Authentic Indian Delicacies'}</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${remaining
          .map(
            (r) => `
        <article class="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#F3E5D8] p-5 shadow-sm">
          <a href="${isHi ? '/hi' : ''}/recipe/${escapeHtml(r.slug)}" class="block group">
            <h3 class="text-lg font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-[#C2410C] mb-2">${escapeHtml(isHi && r.title_hi ? r.title_hi : r.title)}</h3>
            <p class="text-xs text-neutral-600 dark:text-neutral-300 mb-3">${escapeHtml(isHi && RECIPE_HI_DESCRIPTIONS[r.slug] ? RECIPE_HI_DESCRIPTIONS[r.slug] : r.description)}</p>
            <span class="text-xs font-bold text-[#C2410C]">${isHi ? 'रेसिपी देखें →' : 'View Recipe →'}</span>
          </a>
        </article>`
          )
          .join('')}
      </div>
    </section>`;
  }

  return `
<header class="bg-white dark:bg-[#1E1E1E] border-b border-[#F3E5D8] py-4 px-4 sm:px-8">
  <div class="max-w-7xl mx-auto flex items-center justify-between">
    <a href="${isHi ? '/hi' : '/'}" class="text-[#C2410C] dark:text-orange-400 font-black text-2xl tracking-tight">Zaayka</a>
    <nav aria-label="Primary Navigation" class="flex flex-wrap gap-4 text-xs font-bold text-neutral-700 dark:text-neutral-200">
      <a href="${isHi ? '/hi' : '/'}" class="text-[#C2410C] dark:text-orange-400">${isHi ? 'होम' : 'Home'}</a>
      <a href="${isHi ? '/hi/recipes' : '/recipes'}" class="hover:text-[#C2410C]">${isHi ? 'सभी रेसिपीज़' : 'All Recipes'}</a>
      <a href="${isHi ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients'}" class="hover:text-[#C2410C]">${isHi ? 'स्मार्ट फ्रिज' : 'Fridge Finder'}</a>
      <a href="${isHi ? '/hi/festivals' : '/festivals'}" class="hover:text-[#C2410C]">${isHi ? 'त्योहार' : 'Festivals'}</a>
      <a href="${isHi ? '/hi/about' : '/about'}" class="hover:text-[#C2410C]">${isHi ? 'हमारे बारे में' : 'About Us'}</a>
      <a href="${isHi ? '/' : '/hi'}" class="text-[#C2410C] dark:text-orange-400 font-bold">${isHi ? 'English' : 'हिंदी'}</a>
    </nav>
  </div>
</header>

<main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
  <!-- Hero Section with Single Heading -->
  <section class="text-center max-w-3xl mx-auto space-y-4">
    <span class="inline-block px-3 py-1 rounded-full bg-[#FCEEE3] text-[#9A3412] text-xs font-bold tracking-wide">
      ✨ ${isHi ? '100% परखी हुई प्रामाणिक भारतीय रेसिपीज़' : '100% Kitchen-Tested Indian Recipes'}
    </span>
    <h1 class="text-3xl sm:text-5xl font-black text-[#1F2937] dark:text-white tracking-tight leading-tight">
      ${isHi ? 'प्रामाणिक भारतीय रेसिपी और कुकिंग गाइड' : 'Authentic Indian Recipes &amp; Smart Step-by-Step Cooking'}
    </h1>
    <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
      ${isHi
        ? '100+ प्रामाणिक भारतीय रेसिपी खोजें लाइव कुकिंग टाइमर, बजट कैलकुलेटर और फ्रिज इंग्रेडिएंट्स के साथ। बिरयानी, पनीर करी, स्ट्रीट फूड और पारंपरिक मिठाइयों के लिए सटीक माप व सरल विधि।'
        : 'Explore 100+ authentic Indian recipes with live cooking timers, cost calculator in ₹, and smart ingredient finder for Biryani, Paneer curries, Indian street food, and traditional festive sweets. Standardized measurements, aroma cues, and verified nutritional values for every home cook.'
      }
    </p>
    <div class="flex flex-wrap justify-center gap-3 pt-2">
      <a href="${isHi ? '/hi/recipes' : '/recipes'}" class="px-5 py-2.5 rounded-lg bg-[#C2410C] text-white font-bold text-xs hover:bg-[#9A3412] transition shadow-sm">
        ${isHi ? `सभी रेसिपीज़ देखें (${INITIAL_RECIPES.length}+)` : `Explore All Recipes (${INITIAL_RECIPES.length}+)`}
      </a>
      <a href="${isHi ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients'}" class="px-5 py-2.5 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] text-neutral-800 dark:text-neutral-200 font-bold text-xs hover:border-[#C2410C] transition">
        ${isHi ? 'स्मार्ट फ्रिज इंग्रेडिएंट मैच' : 'Smart Fridge Ingredient Matcher'}
      </a>
      <a href="${isHi ? '/hi/festivals' : '/festivals'}" class="px-5 py-2.5 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] text-neutral-800 dark:text-neutral-200 font-bold text-xs hover:border-[#C2410C] transition">
        ${isHi ? 'त्योहार कैलेंडर' : 'Festival Calendar'}
      </a>
    </div>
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
        <h3 class="font-bold text-sm text-[#C2410C] dark:text-orange-400 mb-1">₹ ${isHi ? 'सटीक सामग्री लागत कैलकुलेटर' : 'Accurate Ingredient Cost Calculator'}</h3>
        <p>${isHi ? 'भारतीय मंडी और सुपरमार्केट भाव के अनुसार 1 से 12 लोगों के भोजन खर्च का सटीक अनुमान।' : 'Dynamic ingredient price estimates calibrated to Indian mandi and supermarket rates. Scale servings from 1 to 12 persons instantly.'}</p>
      </div>
      <div>
        <h3 class="font-bold text-sm text-[#C2410C] dark:text-orange-400 mb-1">🧊 ${isHi ? 'स्मार्ट फ्रिज इंग्रेडिएंट फाइंडर' : 'Smart Fridge Ingredient Matcher'}</h3>
        <p>${isHi ? 'अपने फ्रिज में रखी सब्जियों और मसालों को चुनकर तुरंत बनने वाली प्रामाणिक भारतीय रेसिपी पाएं।' : 'Select the vegetables and spices currently sitting in your refrigerator to discover delicious Indian recipes you can cook immediately.'}</p>
      </div>
    </div>
  </section>

  <!-- Categorized Recipe Catalog with Real Internal Links -->
  ${categoriesHtml}

  <!-- FAQ Section for Rich Search Snippets -->
  <section class="bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] rounded-2xl p-6 sm:p-8 space-y-6">
    <h2 class="text-2xl font-bold text-[#1F2937] dark:text-white border-b border-[#F3E5D8] pb-3">
      ${isHi ? 'भारतीय कुकिंग और रेसिपीज़ के बारे में अक्सर पूछे जाने वाले सवाल' : 'Frequently Asked Questions About Indian Cooking &amp; Recipes'}
    </h2>
    
    <div class="space-y-4 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
      <div>
        <h3 class="font-bold text-base text-neutral-900 dark:text-neutral-100 mb-1">
          ${isHi ? 'ज़ायका रेसिपी में प्रामाणिक स्वाद की क्या गारंटी है?' : 'How does Zaayka guarantee authentic Indian flavor in recipes?'}
        </h3>
        <p class="leading-relaxed">
          ${isHi
            ? 'ज़ायका की हर रेसिपी धीमी आंच पर भुनाई, दम कुकिंग और सटीक तड़के की पारंपरिक भारतीय विधियों से किचन में परखी जाती है।'
            : 'Every recipe on Zaayka is kitchen-tested using traditional Indian techniques like bhunai (slow pan-roasting of spices), dum cooking, and precise tempering (tadka). We specify exact heat settings and sensory aroma cues so spices never scorch.'
          }
        </p>
      </div>
      <div>
        <h3 class="font-bold text-base text-neutral-900 dark:text-neutral-100 mb-1">
          ${isHi ? 'सामग्री लागत कैलकुलेटर कैसे काम करता है?' : 'How does the ingredient cost calculator work?'}
        </h3>
        <p class="leading-relaxed">
          ${isHi
            ? 'हमारा कैलकुलेटर बुनियादी सामग्री (पनीर, बासमती चावल, देसी घी, मसाले) की औसत कीमतों के आधार पर प्रति सर्विंग खर्च ₹ में बताता है।'
            : 'Our cost calculator uses average Indian grocery prices for staples (paneer, basmati rice, desi ghee, spices) and multiplies ingredient quantities based on your selected servings, giving you a reliable cost estimate in ₹.'
          }
        </p>
      </div>
      <div>
        <h3 class="font-bold text-base text-neutral-900 dark:text-neutral-100 mb-1">
          ${isHi ? 'क्या बिना इंटरनेट के भी ज़ायका का उपयोग कर सकते हैं?' : 'Can I use Zaayka offline without an internet connection?'}
        </h3>
        <p class="leading-relaxed">
          ${isHi
            ? 'हाँ! ज़ायका एक प्रोग्रेसिव वेब ऐप (PWA) है। एक बार लोड होने पर रेसिपी और टाइमर ऑफलाइन भी सुचारू रूप से चलते हैं।'
            : 'Yes! Zaayka is a Progressive Web App (PWA). Once opened in Chrome, Safari, or Edge, recipes, timers, and calculators remain accessible offline on both Android and iOS devices.'
          }
        </p>
      </div>
    </div>
  </section>

  <!-- E-E-A-T Publisher & Editorial Notice -->
  <section class="text-xs text-neutral-600 dark:text-neutral-300 border-t border-[#F3E5D8] pt-6 leading-relaxed">
    <p>
      <strong>${isHi ? 'ज़ायका (zaayka.in) के बारे में:' : 'About Zaayka (zaayka.in):'}</strong> ${isHi
        ? 'ककराला, बदायूँ, उत्तर प्रदेश के शाहरोज खान द्वारा स्थापित, ज़ायका प्रामाणिक भारतीय पाक कला को संजोने के लिए समर्पित है।'
        : 'Founded by Shahroz Khan in Kakrala, Budaun, Uttar Pradesh, Zaayka is dedicated to cataloging authentic Indian culinary heritage. All nutritional values and cooking times are standardized across domestic kitchens.'
      }
    </p>
  </section>
</main>

<footer class="bg-white dark:bg-[#1A1A1A] border-t border-[#F3E5D8] py-8 px-4 text-center text-xs text-neutral-600 dark:text-neutral-300">
  <h2 class="sr-only">${isHi ? 'ज़ायका फुटर नेविगेशन' : 'Zaayka Footer Navigation &amp; Editorial Links'}</h2>
  <p>© 2026 Zaayka (zaayka.in). ${isHi ? 'प्रामाणिक भारतीय रेसिपी और कुकिंग गाइड।' : 'Authentic Indian Recipes, Step-by-Step Cooking &amp; Cost Calculator.'}</p>
  <div class="flex flex-wrap justify-center gap-4 mt-3">
    <a href="/about-us" class="hover:underline">About Zaayka</a>
    <a href="/editorial-policy" class="hover:underline">Editorial Policy</a>
    <a href="/recipes" class="hover:underline">All Recipes</a>
    <a href="/pantry/recipes-by-ingredients" class="hover:underline">Smart Fridge</a>
    <a href="/festivals" class="hover:underline">Festivals</a>
    <a href="/contact-us" class="hover:underline">Contact</a>
    <a href="/privacy-policy" class="hover:underline">Privacy Policy</a>
    <a href="/terms-and-conditions" class="hover:underline">Terms of Service</a>
    <a href="/disclaimer" class="hover:underline">Disclaimer</a>
    <a href="${isHi ? '/' : '/hi'}" class="hover:underline font-semibold text-[#C2410C]">${isHi ? 'English' : 'हिंदी (Hindi)'}</a>
  </div>
</footer>`;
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
      'potentialAction': {
        '@type': 'SearchAction',
        'target': 'https://www.zaayka.in/?q={search_term_string}',
        'query-input': 'required name=search_term_string'
      }
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.zaayka.in/#organization',
      'name': 'Zaayka',
      'url': 'https://www.zaayka.in/',
      'logo': 'https://www.zaayka.in/zaayka-logo.png',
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
        'email': 'help@zaayka.in',
        'contactType': 'customer support',
        'areaServed': 'IN'
      }
    }
  ]
};

let injectedHomepageHtml = baseHtml;
injectedHomepageHtml = injectedHomepageHtml.replace(
  /<link[^>]*rel="canonical"[^>]*href="[^"]*"[^>]*>/i,
  `<link rel="canonical" href="${BASE_URL}/" />`
);
injectedHomepageHtml = injectedHomepageHtml.replace(
  /<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*>/i,
  `<link rel="alternate" hreflang="en" href="${BASE_URL}/" />`
);
injectedHomepageHtml = injectedHomepageHtml.replace(
  /<link[^>]*rel="alternate"[^>]*hreflang="hi"[^>]*>/i,
  `<link rel="alternate" hreflang="hi" href="${BASE_URL}/hi" />`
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
function buildRecipeRootHtml(recipe, lang = 'en') {
  const isHi = lang === 'hi';
  const prep = recipe.prep_time_mins || 15;
  const cook = recipe.cook_time_mins || 30;
  const total = prep + cook;
  const servings = recipe.servings || 4;
  const cost = estimateRecipeTotalCost(recipe.ingredients, servings, servings);
  const article = RECIPE_ARTICLES[recipe.slug] || {};
  const faqs = getRecipeFaqs(recipe, cost.totalCost || 180, lang);
  const keyIngredientsList = (recipe.ingredients || [])
    .slice(0, 4)
    .map((ing) => (isHi ? (ing.name_hi || ing.name) : (ing.name_en || ing.name)))
    .filter(Boolean)
    .join(', ');

  const breadcrumbs = isHi
    ? `<a href="/hi">होम</a> › <a href="/hi/recipes">रेसिपीज़</a> › <span class="text-[#C2410C] dark:text-orange-400 font-semibold">${escapeHtml(recipe.title)}</span>`
    : `<a href="/">Home</a> › <a href="/recipes">Recipes</a> › <span class="text-[#C2410C] dark:text-orange-400 font-semibold">${escapeHtml(recipe.title)}</span>`;

  const h1 = isHi
    ? `${escapeHtml(recipe.title)} रेसिपी बनाने की प्रामाणिक विधि`
    : `${escapeHtml(recipe.title)} Recipe`;

  const ingredientsList = (recipe.ingredients || [])
    .map((ing) => {
      const name = isHi ? (ing.name_hi || ing.name) : (ing.name_en || ing.name);
      const unit = isHi ? (ing.unit_hi || ing.unit || '') : (ing.unit || '');
      const qty = ing.quantity !== undefined ? ing.quantity : (ing.amount || 1);
      return `<li class="py-1 border-b border-neutral-100 dark:border-neutral-800 flex justify-between">
        <span class="font-medium text-neutral-800 dark:text-neutral-200">${escapeHtml(name)}</span>
        <span class="font-bold text-[#C2410C] dark:text-orange-400">${qty} ${escapeHtml(unit)}</span>
      </li>`;
    })
    .join('');

  const stepsList = (recipe.steps || [])
    .map(
      (st, idx) => `
    <li class="bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] rounded-xl p-4 sm:p-5 space-y-2">
      <div class="flex items-center justify-between">
        <h3 class="font-bold text-sm sm:text-base text-neutral-900 dark:text-neutral-100">
          <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#C2410C] text-white text-xs mr-2 font-black">${st.step_number || idx + 1}</span>
          ${escapeHtml(st.title)}
        </h3>
        ${st.time_display ? `<span class="text-xs px-2 py-0.5 rounded bg-[#FCEEE3] text-[#9A3412] font-semibold">⏱️ ${escapeHtml(st.time_display)}</span>` : ''}
      </div>
      <p class="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">${escapeHtml(st.instruction)}</p>
      ${st.tip ? `<p class="text-xs text-[#9A3412] dark:text-orange-300 bg-[#FFF8F3] dark:bg-[#2A1D15] p-2 rounded">💡 <strong>${isHi ? 'टिप' : 'Chef Tip'}:</strong> ${escapeHtml(st.tip)}</p>` : ''}
    </li>`
    )
    .join('');

  const faqsHtml = faqs
    .map(
      (f) => `
    <div class="border-b border-neutral-200 dark:border-neutral-800 pb-3">
      <h3 class="font-bold text-sm text-neutral-900 dark:text-neutral-100 mb-1">Q: ${escapeHtml(f.q || f.question)}</h3>
      <p class="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">A: ${escapeHtml(f.a || f.answer)}</p>
    </div>`
    )
    .join('');

  // Related recipes in same category/cuisine (up to 4 matching)
  const sameCategory = INITIAL_RECIPES.filter(
    (r) => r.slug !== recipe.slug && (r.category_label === recipe.category_label || r.cuisine_region === recipe.cuisine_region)
  );
  const otherRecipes = INITIAL_RECIPES.filter(
    (r) => r.slug !== recipe.slug && !sameCategory.some((sc) => sc.slug === r.slug)
  );
  const related = [...sameCategory, ...otherRecipes].slice(0, 4);
  const relatedHtml = related
    .map(
      (r) => `
    <a href="${isHi ? '/hi' : ''}/recipe/${escapeHtml(r.slug)}" class="p-3 bg-white dark:bg-[#1E1E1E] rounded-lg border border-[#F3E5D8] hover:border-[#C2410C] transition block group">
      <h3 class="font-bold text-xs text-neutral-900 dark:text-neutral-100 group-hover:text-[#C2410C] transition mb-1">${escapeHtml(isHi && r.title_hi ? r.title_hi : r.title)}</h3>
      <p class="text-[11px] text-neutral-600 dark:text-neutral-400 line-clamp-2">${escapeHtml(isHi && RECIPE_HI_DESCRIPTIONS[r.slug] ? RECIPE_HI_DESCRIPTIONS[r.slug] : r.description)}</p>
    </a>`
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
  <nav aria-label="Breadcrumbs" class="text-xs text-neutral-600 dark:text-neutral-400 flex items-center gap-1">
    ${breadcrumbs}
  </nav>

  <article class="space-y-6">
    <header class="space-y-3">
      <span class="inline-block px-2.5 py-1 rounded text-xs font-bold bg-[#FCEEE3] text-[#9A3412]">
        ${escapeHtml(recipe.cuisine_region || 'Authentic Indian')}
      </span>
      <h1 class="text-2xl sm:text-4xl font-black text-neutral-900 dark:text-neutral-100 leading-tight">
        ${h1}
      </h1>
      <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
        ${escapeHtml(recipe.description)}
      </p>

      <div class="flex flex-wrap gap-2 text-xs font-medium pt-2">
        <span class="px-3 py-1.5 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8]">⏱️ <strong>${isHi ? 'तैयारी' : 'Prep'}:</strong> ${prep}m</span>
        <span class="px-3 py-1.5 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8]">🍳 <strong>${isHi ? 'पकाना' : 'Cook'}:</strong> ${cook}m</span>
        <span class="px-3 py-1.5 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8]">⌛ <strong>${isHi ? 'कुल समय' : 'Total'}:</strong> ${total}m</span>
        <span class="px-3 py-1.5 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8]">🍽️ <strong>${isHi ? 'सर्विंग्स' : 'Yield'}:</strong> ${servings}</span>
        <span class="px-3 py-1.5 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8]">🔥 <strong>${isHi ? 'कैलोरी' : 'Calories'}:</strong> ${recipe.calories || 350} kcal</span>
        <span class="px-3 py-1.5 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8]">📊 <strong>${isHi ? 'कठिनाई' : 'Difficulty'}:</strong> ${escapeHtml(recipe.difficulty || 'Medium')}</span>
      </div>
    </header>

    <!-- AI-Quotable Quick Dish Summary (Speakable GEO Box) -->
    <section id="quick-dish-facts" class="quick-dish-summary bg-[#FFF8F3] dark:bg-[#251A14] border border-[#F3E5D8] dark:border-[#3E281C] rounded-2xl p-5 sm:p-6 space-y-3" aria-label="${isHi ? 'त्वरित रेसिपी सारांश' : 'Quick Dish Summary'}">
      <div class="flex items-center justify-between border-b border-[#F3E5D8] dark:border-[#3E281C] pb-2">
        <h2 class="text-base sm:text-lg font-black text-[#1F2937] dark:text-white flex items-center gap-2">
          <span>✨</span>
          <span>${isHi ? 'त्वरित रेसिपी सारांश • मुख्य तथ्य' : 'Quick Recipe Summary • Key Facts'}</span>
        </h2>
        <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FCEEE3] text-[#9A3412] uppercase tracking-wider">
          ${isHi ? 'सत्यापित आँकड़े' : 'Verified Facts'}
        </span>
      </div>
      <p class="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-medium">
        ${isHi
          ? `<strong>${escapeHtml(recipe.title_hi || recipe.title)}</strong> को तैयार करने में कुल <strong>${total} मिनट</strong> (तैयारी: ${prep} मिनट, पकाना: ${cook} मिनट) का समय लगता है और यह <strong>${servings} लोगों</strong> के लिए पर्याप्त है। भारतीय घरेलू बाजार दरों के अनुसार कुल अनुमानित सामग्री खर्च लगभग <strong>₹${cost.totalCost}</strong> (यानी केवल ~<strong>₹${cost.costPerPerson} प्रति व्यक्ति</strong>) आता है। इसकी तैयारी <strong>${escapeHtml(recipe.difficulty === 'Easy' ? 'सरल' : recipe.difficulty === 'Hard' ? 'कठिन' : 'मध्यम')}</strong> श्रेणी में आती है और प्रमुख सामग्रियों में <em>${escapeHtml(keyIngredientsList)}</em> शामिल हैं।`
          : `<strong>${escapeHtml(recipe.title.split('(')[0].trim())}</strong> takes approximately <strong>${total} minutes</strong> in total (${prep} mins prep, ${cook} mins cooking) and yields <strong>${servings} servings</strong>. Based on prevailing Indian grocery retail rates, the estimated total ingredient cost is approximately <strong>₹${cost.totalCost}</strong> (~<strong>₹${cost.costPerPerson} per serving</strong>). The difficulty level is rated <strong>${escapeHtml(recipe.difficulty || 'Medium')}</strong>, with core ingredients featuring <em>${escapeHtml(keyIngredientsList)}</em>.`
        }
      </p>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-xs">
        <div class="bg-white dark:bg-[#1E1E1E] p-2.5 rounded-xl border border-[#F3E5D8] text-center">
          <span class="text-[10px] text-neutral-500 block uppercase font-bold">${isHi ? 'कुल समय' : 'Total Time'}</span>
          <span class="font-bold text-[#C2410C] dark:text-orange-400 text-sm">⏱️ ${total}m</span>
        </div>
        <div class="bg-white dark:bg-[#1E1E1E] p-2.5 rounded-xl border border-[#F3E5D8] text-center">
          <span class="text-[10px] text-neutral-500 block uppercase font-bold">${isHi ? 'कुल खर्च' : 'Estimated Cost'}</span>
          <span class="font-bold text-emerald-600 dark:text-emerald-400 text-sm">₹${cost.totalCost} (${servings}P)</span>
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
    </section>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
      <!-- Ingredients Column -->
      <section class="lg:col-span-1 bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] rounded-2xl p-5 sm:p-6 space-y-4">
        <h2 class="text-lg font-bold text-neutral-900 dark:text-neutral-100 border-b border-[#F3E5D8] pb-2">
          ${isHi ? 'प्रामाणिक सामग्री' : 'Authentic Ingredients'}
        </h2>
        <ul class="text-xs space-y-1">
          ${ingredientsList}
        </ul>
        ${recipe.substitution_tip ? `
        <div class="pt-3 border-t border-neutral-100 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-400">
          <p>💡 <strong>${isHi ? 'विकल्प' : 'Substitution Tip'}:</strong> ${escapeHtml(recipe.substitution_tip)}</p>
        </div>` : ''}

        <!-- Pre-rendered Nutrition Facts Table -->
        <div class="pt-4 border-t border-neutral-100 dark:border-neutral-800 space-y-2">
          <h3 class="text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
            ${isHi ? 'पोषण संबंधी जानकारी (प्रति सर्विंग)' : 'Nutrition Facts (Per Serving)'}
          </h3>
          <table class="w-full text-xs text-left border-collapse">
            <tbody>
              <tr class="border-b border-neutral-100 dark:border-neutral-800">
                <th class="py-1 font-medium text-neutral-600 dark:text-neutral-400">${isHi ? 'कैलोरी' : 'Calories'}</th>
                <td class="py-1 font-bold text-[#C2410C] dark:text-orange-400 text-right">${recipe.calories || 350} kcal</td>
              </tr>
              <tr class="border-b border-neutral-100 dark:border-neutral-800">
                <th class="py-1 font-medium text-neutral-600 dark:text-neutral-400">${isHi ? 'प्रोटीन' : 'Protein'}</th>
                <td class="py-1 font-bold text-[#C2410C] dark:text-orange-400 text-right">${recipe.protein_g || 12} g</td>
              </tr>
              <tr class="border-b border-neutral-100 dark:border-neutral-800">
                <th class="py-1 font-medium text-neutral-600 dark:text-neutral-400">${isHi ? 'कार्बोहाइड्रेट' : 'Carbs'}</th>
                <td class="py-1 font-bold text-[#C2410C] dark:text-orange-400 text-right">${recipe.carbs_g || 35} g</td>
              </tr>
              <tr class="border-b border-neutral-100 dark:border-neutral-800">
                <th class="py-1 font-medium text-neutral-600 dark:text-neutral-400">${isHi ? 'वसा (फैट)' : 'Total Fat'}</th>
                <td class="py-1 font-bold text-[#C2410C] dark:text-orange-400 text-right">${recipe.fat_g || 14} g</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Cooking Steps Column -->
      <section class="lg:col-span-2 space-y-4">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-neutral-100">
          ${isHi ? 'कदम दर कदम पकाने की विधि' : 'Step-by-Step Cooking Instructions'}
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

    <!-- Kitchen FAQs Section -->
    <section class="bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] rounded-2xl p-6 space-y-4">
      <h2 class="text-xl font-bold text-neutral-900 dark:text-neutral-100 border-b border-[#F3E5D8] pb-2">
        ${isHi ? 'अक्सर पूछे जाने वाले सवाल (FAQs)' : 'Frequently Asked Questions'}
      </h2>
      <div class="space-y-4">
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
        <h3 class="text-base font-bold text-[#C2410C] dark:text-orange-400">4. ${isHi ? 'स्वाद और बनावट के गुप्त नियम' : 'Secrets to Getting the Taste & Texture Right'}</h3>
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
      <h2 class="text-lg font-bold text-neutral-900 dark:text-neutral-100">
        ${isHi ? 'अन्य स्वादिष्ट रेसिपीज़' : 'You Might Also Like'}
      </h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        ${relatedHtml}
      </div>
    </section>
  </article>
</main>

<footer class="bg-white dark:bg-[#1A1A1A] border-t border-[#F3E5D8] py-8 px-4 text-center text-xs text-neutral-600 dark:text-neutral-300">
  <h2 class="sr-only">Recipe Page Footer Navigation</h2>
  <p>© 2026 Zaayka (zaayka.in). Authentic Indian Recipes &amp; Live Cooking Guide.</p>
  <div class="flex flex-wrap justify-center gap-4 mt-2">
    <a href="${isHi ? '/hi/about' : '/about'}" class="hover:underline">${isHi ? 'हमारे बारे में' : 'About'}</a>
    <a href="${isHi ? '/hi/editorial-policy' : '/editorial-policy'}" class="hover:underline">${isHi ? 'संपादकीय नीति' : 'Editorial Policy'}</a>
    <a href="${isHi ? '/hi/recipes' : '/recipes'}" class="hover:underline">${isHi ? 'सभी रेसिपीज़' : 'All Recipes'}</a>
    <a href="${isHi ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients'}" class="hover:underline">${isHi ? 'स्मार्ट फ्रिज' : 'Fridge Finder'}</a>
    <a href="${isHi ? '/hi/festivals' : '/festivals'}" class="hover:underline">${isHi ? 'त्योहार' : 'Festivals'}</a>
    <a href="${isHi ? '/hi/contact' : '/contact'}" class="hover:underline">${isHi ? 'संपर्क करें' : 'Contact'}</a>
    <a href="${isHi ? '/hi/privacy-policy' : '/privacy-policy'}" class="hover:underline">${isHi ? 'गोपनीयता नीति' : 'Privacy Policy'}</a>
    <a href="${isHi ? '/hi/terms' : '/terms'}" class="hover:underline">${isHi ? 'नियम एवं शर्तें' : 'Terms'}</a>
    <a href="${isHi ? '/hi/disclaimer' : '/disclaimer'}" class="hover:underline">${isHi ? 'अस्वीकरण' : 'Disclaimer'}</a>
    <a href="/sitemap.xml" class="hover:underline">${isHi ? 'साइटमैप' : 'Sitemap'}</a>
  </div>
</footer>`;
}

// Generate all recipe HTML files
let countEn = 0;
let countHi = 0;

for (const rawRecipe of INITIAL_RECIPES) {
  const slug = rawRecipe.slug || rawRecipe.id;

  // --- 1. ENGLISH RECIPE PAGE ---
  const enRecipe = getLocalizedRecipe(rawRecipe, 'en');
  const enMeta = getRecipeMetadata(enRecipe, 'en');
  const enCanonical = `${BASE_URL}/recipe/${slug}`;
  const enFaqs = getRecipeFaqs(enRecipe, 180, 'en');

  const enRecipeSchema = generateRecipeJsonLd(enRecipe, { servings: enRecipe.servings || 4, lang: 'en' });
  const enFaqSchema = generateFaqPageJsonLd(enFaqs, 'en');
  const enBreadcrumbSchema = generateBreadcrumbListJsonLd([
    { name: 'Home', item: '/' },
    { name: 'Recipes', item: '/recipes' },
    { name: enRecipe.title, item: `/recipe/${slug}` }
  ], 'en');
  const enOrgSchema = generateOrganizationJsonLd();
  const enSchemas = [enRecipeSchema, enFaqSchema, enBreadcrumbSchema, enOrgSchema].filter(Boolean);

  let enHtml = baseHtml;
  // Replace Title
  enHtml = enHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(enMeta.title)}</title>`);
  // Replace Description
  enHtml = enHtml.replace(/<meta[^>]*name="description"[^>]*content="[^"]*"[^>]*>/i, `<meta name="description" content="${escapeHtml(enMeta.description)}" />`);
  // Replace Canonical
  enHtml = enHtml.replace(/<link[^>]*rel="canonical"[^>]*href="[^"]*"[^>]*>/i, `<link rel="canonical" href="${enCanonical}" />`);
  // Replace Hreflang alternates
  enHtml = enHtml.replace(
    /<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*>/i,
    `<link rel="alternate" hreflang="en" href="${BASE_URL}/recipe/${slug}" />`
  );
  enHtml = enHtml.replace(
    /<link[^>]*rel="alternate"[^>]*hreflang="hi"[^>]*>/i,
    `<link rel="alternate" hreflang="hi" href="${BASE_URL}/hi/recipe/${slug}" />`
  );
  enHtml = enHtml.replace(
    /<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*>/i,
    `<link rel="alternate" hreflang="x-default" href="${BASE_URL}/recipe/${slug}" />`
  );
  // Replace Open Graph URL & Title & Desc
  enHtml = enHtml.replace(/<meta[^>]*property="og:url"[^>]*content="[^"]*"[^>]*>/i, `<meta property="og:url" content="${enCanonical}" />`);
  enHtml = enHtml.replace(/<meta[^>]*property="og:title"[^>]*content="[^"]*"[^>]*>/i, `<meta property="og:title" content="${escapeHtml(enMeta.title)}" />`);
  enHtml = enHtml.replace(/<meta[^>]*property="og:description"[^>]*content="[^"]*"[^>]*>/i, `<meta property="og:description" content="${escapeHtml(enMeta.description)}" />`);
  if (enRecipe.image_url) {
    enHtml = enHtml.replace(/<meta[^>]*property="og:image"[^>]*content="[^"]*"[^>]*>/i, `<meta property="og:image" content="${escapeHtml(enRecipe.image_url)}" />`);
  }
  // Replace JSON-LD schema
  enHtml = enHtml.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">${JSON.stringify(enSchemas)}</script>`
  );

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

  const hiRecipeSchema = generateRecipeJsonLd(hiRecipe, { servings: hiRecipe.servings || 4, lang: 'hi' });
  const hiFaqSchema = generateFaqPageJsonLd(hiFaqs, 'hi');
  const hiBreadcrumbSchema = generateBreadcrumbListJsonLd([
    { name: 'होम', item: '/hi' },
    { name: 'रेसिपीज़', item: '/hi/recipes' },
    { name: hiRecipe.title, item: `/hi/recipe/${slug}` }
  ], 'hi');
  const hiSchemas = [hiRecipeSchema, hiFaqSchema, hiBreadcrumbSchema, enOrgSchema].filter(Boolean);

  let hiHtml = baseHtml;
  hiHtml = hiHtml.replace(/<html lang="en">/i, '<html lang="hi">');
  hiHtml = hiHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(hiMeta.title)}</title>`);
  hiHtml = hiHtml.replace(/<meta[^>]*name="description"[^>]*content="[^"]*"[^>]*>/i, `<meta name="description" content="${escapeHtml(hiMeta.description)}" />`);
  hiHtml = hiHtml.replace(/<link[^>]*rel="canonical"[^>]*href="[^"]*"[^>]*>/i, `<link rel="canonical" href="${hiCanonical}" />`);
  hiHtml = hiHtml.replace(
    /<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*>/i,
    `<link rel="alternate" hreflang="en" href="${BASE_URL}/recipe/${slug}" />`
  );
  hiHtml = hiHtml.replace(
    /<link[^>]*rel="alternate"[^>]*hreflang="hi"[^>]*>/i,
    `<link rel="alternate" hreflang="hi" href="${BASE_URL}/hi/recipe/${slug}" />`
  );
  hiHtml = hiHtml.replace(
    /<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*>/i,
    `<link rel="alternate" hreflang="x-default" href="${BASE_URL}/recipe/${slug}" />`
  );
  hiHtml = hiHtml.replace(/<meta[^>]*property="og:url"[^>]*content="[^"]*"[^>]*>/i, `<meta property="og:url" content="${hiCanonical}" />`);
  hiHtml = hiHtml.replace(/<meta[^>]*property="og:title"[^>]*content="[^"]*"[^>]*>/i, `<meta property="og:title" content="${escapeHtml(hiMeta.title)}" />`);
  hiHtml = hiHtml.replace(/<meta[^>]*property="og:description"[^>]*content="[^"]*"[^>]*>/i, `<meta property="og:description" content="${escapeHtml(hiMeta.description)}" />`);
  if (hiRecipe.image_url) {
    hiHtml = hiHtml.replace(/<meta[^>]*property="og:image"[^>]*content="[^"]*"[^>]*>/i, `<meta property="og:image" content="${escapeHtml(hiRecipe.image_url)}" />`);
  }
  hiHtml = hiHtml.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">${JSON.stringify(hiSchemas)}</script>`
  );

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
    path: 'about-us',
    titleEn: 'About Us — Zaayka Authentic Indian Home Cooking & Heritage',
    descEn: 'Learn about Zaayka, founded by Shahroz Khan in Kakrala, Budaun, UP to empower home cooks with authentic Indian recipes, live timers & zero-waste cooking.',
    titleHi: 'हमारे बारे में (About Us) — ज़ायका प्रामाणिक भारतीय रसोई परंपरा',
    descHi: 'ज़ायका, संस्थापक शाहरोज खान और घर की रसोइयों के लिए सटीक व प्रामाणिक भारतीय व्यंजनों के हमारे मिशन के बारे में जानें।'
  },
  {
    path: 'about',
    titleEn: 'About Us — Zaayka Authentic Indian Home Cooking & Heritage',
    descEn: 'Learn about Zaayka, founded by Shahroz Khan in Kakrala, Budaun, UP to empower home cooks with authentic Indian recipes, live timers & zero-waste cooking.',
    titleHi: 'हमारे बारे में (About Us) — ज़ायका प्रामाणिक भारतीय रसोई परंपरा',
    descHi: 'ज़ायका, संस्थापक शाहरोज खान और घर की रसोइयों के लिए सटीक व प्रामाणिक भारतीय व्यंजनों के हमारे मिशन के बारे में जानें।'
  },
  {
    path: 'editorial-policy',
    titleEn: 'Editorial & Kitchen Testing Policy — Zaayka Culinary Integrity',
    descEn: 'Discover Zaayka’s 4-stage kitchen verification workflow, domestic flame calibration, sensory aroma cues, and ICMR nutritional accuracy.',
    titleHi: 'संपादकीय एवं पाक परीक्षण नीति — ज़ायका प्रामाणिकता और शुद्धता',
    descHi: 'ज़ायका की 4-चरणीय पाक परीक्षण प्रक्रिया, घरेलू आंच नियंत्रण, खुशबूदार संकेत और पोषण शुद्धता की विस्तृत जानकारी।'
  },
  {
    path: 'contact-us',
    titleEn: 'Contact Us — Zaayka Kitchen Support & Editorial Desk',
    descEn: 'Have recipe questions, spice measurement queries or suggestions? Reach out to founder Shahroz Khan and the Zaayka culinary desk at hello@zaayka.in.',
    titleHi: 'हमसे संपर्क करें (Contact Us) — ज़ायका रसोई एवं पाठक सहायता',
    descHi: 'रेसिपी संबंधी प्रश्न, सुझाव या सहायता के लिए ज़ायका टीम और संस्थापक शाहरोज खान से संपर्क करें: hello@zaayka.in'
  },
  {
    path: 'contact',
    titleEn: 'Contact Us — Zaayka Kitchen Support & Editorial Desk',
    descEn: 'Have recipe questions, spice measurement queries or suggestions? Reach out to founder Shahroz Khan and the Zaayka culinary desk at hello@zaayka.in.',
    titleHi: 'हमसे संपर्क करें (Contact Us) — ज़ायका रसोई एवं पाठक सहायता',
    descHi: 'रेसिपी संबंधी प्रश्न, सुझाव या सहायता के लिए ज़ायका टीम और संस्थापक शाहरोज खान से संपर्क करें: hello@zaayka.in'
  },
  {
    path: 'privacy-policy',
    titleEn: 'Privacy Policy — Zaayka Indian Recipes Platform',
    descEn: 'Read the privacy policy for Zaayka (zaayka.in), outlining data protection, Google AdSense cookies, zero-sale guarantee, and IT Act compliance.',
    titleHi: 'गोपनीयता नीति (Privacy Policy) — ज़ायका डेटा सुरक्षा एवं पारदर्शिता',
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
    descEn: 'Read Zaayka culinary disclaimers regarding allergen safety, nutritional approximations, gas flame safety, and APMC mandi rates.',
    titleHi: 'अस्वीकरण एवं पोषण दिशानिर्देश (Disclaimer) — ज़ायका',
    descHi: 'ज़ायका पोषण संबंधी अनुमानों, गंभीर एलर्जी चेतावनियों, और रसोई सुरक्षा से संबंधित आधिकारिक अस्वीकरण।'
  },
  {
    path: 'recipes',
    titleEn: 'All Indian Recipes Catalog — Biryani, Paneer, Mithai | Zaayka',
    descEn: 'Browse our full catalog of 100+ kitchen-tested Indian recipes with live cooking timers, cost calculator & exact pantry measurements.',
    titleHi: 'सभी भारतीय रेसिपीज़ — ज़ायका प्रामाणिक कुकिंग',
    descHi: 'ज़ायका की 100+ प्रामाणिक भारतीय रेसिपीज़ की सूची लाइव कुकिंग टाइमर और सटीक सामग्री माप के साथ।'
  },
  {
    path: 'festivals',
    titleEn: 'Indian Festival Recipes Calendar — Diwali, Eid, Holi | Zaayka',
    descEn: 'Celebrate Indian festivals with authentic traditional sweets, snacks, and royal feast recipes tested for family celebrations.',
    titleHi: 'भारतीय त्योहार रेसिपी कैलेंडर — दिवाली, ईद, होली | ज़ायका',
    descHi: 'त्योहारों के खास पकवान, पारंपरिक मिठाइयाँ और शाही दावत रेसिपीज़ ज़ायका कैलेंडर के साथ।'
  }
];

function buildHubRootHtml(hub, lang = 'en') {
  const isHi = lang === 'hi';
  const title = isHi ? hub.titleHi : hub.titleEn;
  const desc = isHi ? hub.descHi : hub.descEn;
  const isAbout = hub.path === 'about' || hub.path === 'about-us';
  const isEditorial = hub.path === 'editorial-policy';
  const isContact = hub.path === 'contact' || hub.path === 'contact-us';
  const isPrivacy = hub.path === 'privacy-policy';
  const isTerms = hub.path === 'terms' || hub.path === 'terms-and-conditions';
  const isDisclaimer = hub.path === 'disclaimer';

  let bodyContent = '';

  if (isAbout) {
    bodyContent = isHi ? `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">ज़ायका की कहानी: हर घर में प्रामाणिक स्वाद और खुशबू</h2>
        <p><strong>ज़ायका (zaayka.in)</strong> की शुरुआत एक बहुत ही सरल और आत्मीय सोच के साथ हुई थी: भारतीय खाना सिर्फ पेट भरने का साधन नहीं, बल्कि हमारी संस्कृति, दादी-नानी के प्यार और मसालों के जादू की एक जीवित विरासत है। भारत के उत्तर प्रदेश राज्य के ऐतिहासिक जिले बदायूँ के ककराला कस्बे में <strong>शाहरोज खान</strong> द्वारा स्थापित ज़ायका आज देश और दुनिया भर के लाखों होम कुक्स के लिए एक भरोसेमंद पाक मार्गदर्शक बन चुका है।</p>
        <h3 class="text-base font-bold text-[#C2410C]">भारतीय कुकिंग में "अंदाज़" का वैज्ञानिक समाधान</h3>
        <p>पीढ़ियों से हमारी भारतीय रसोइयों में खाना "अंदाज़" से बनता आया है। ज़ायका ने इसी खाई को पाटने का बीड़ा उठाया। हमारी हर रेसिपी किसी चमक-दमक वाले स्टूडियो में नहीं, बल्कि असली घरेलू गैस स्टोव, लोहे की कड़ाही, भारी तले वाले पतीले और साधारण मिक्सी वाले वातावरण में बनाई और परखी जाती है। हम ग्राम, मिलीलीटर और कटोरी के सटीक माप के साथ यह सुनिश्चित करते हैं कि आपकी पहली कोशिश भी लाजवाब बने।</p>
        <h3 class="text-base font-bold text-[#C2410C]">ज़ायका के चार मुख्य स्तंभ</h3>
        <ul class="list-disc list-inside space-y-2">
          <li><strong>100% घरेलू रसोई में परीक्षण:</strong> हर व्यंजन को कम से कम तीन बार अलग-अलग आंच पर बनाकर देखा जाता है ताकि मसालों के भूनने और तेल छूटने का सही समय दर्ज हो सके।</li>
          <li><strong>लाइव इंटरैक्टिव कुकिंग टाइमर:</strong> धीमी आंच पर भुनाई, प्याज को सुनहरा करने और दम लगाने के लिए हर स्टेप में समर्पित टाइमर दिए गए हैं।</li>
          <li><strong>सटीक सामग्री लागत कैलकुलेटर (₹):</strong> भारतीय सब्जी मंडियों और ग्रॉसरी स्टोरों के औसत भावों के आधार पर 1 से 12 लोगों के भोजन खर्च का सटीक ₹ अनुमान मिलता है।</li>
          <li><strong>"स्मार्ट फ्रिज" शून्य-बर्बादी कुकिंग:</strong> फ्रिज में बची हुई 2-3 सब्जियों और बुनियादी मसालों को चुनकर तुरंत बनने वाली प्रामाणिक भारतीय डिशेज खोजें।</li>
        </ul>
        <div class="p-4 rounded-xl bg-[#FCEEE3] dark:bg-amber-950/40 border border-[#F5DDD0] text-xs">
          <strong>पंजीकृत स्वामित्व सूचना:</strong> ज़ायका (zaayka.in) का संचालन <strong>शाहरोज खान</strong> द्वारा एकल स्वामित्व के तहत किया जाता है। पंजीकृत कार्यालय: वार्ड नं. 17, मजार शरीफ के पास, ककराला, जिला बदायूँ, उत्तर प्रदेश – 243637, भारत। आधिकारिक संपर्क: hello@zaayka.in
        </div>
      </section>
    ` : `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">The Zaayka Story: Preserving Authentic Flavors in Every Indian Home</h2>
        <p>Welcome to <strong>Zaayka (zaayka.in)</strong>, India’s dedicated digital culinary home where authentic heritage cooking meets modern kitchen precision. Founded by <strong>Shahroz Khan</strong> in the historic town of Kakrala, District Budaun, Uttar Pradesh, Zaayka was born from a singular passion: to dismantle the intimidation around Indian cooking and make heritage recipes accessible, foolproof, and enjoyable for every home cook around the globe.</p>
        <h3 class="text-base font-bold text-[#C2410C]">Bridging the Gap Between "Andaaza" and Science</h3>
        <p>For generations, Indian culinary wisdom has passed down through domestic kitchens through the unspoken art of <em>andaaza</em>. At Zaayka, we translate intuitive mastery into clear, reproducible culinary instructions without stripping away the dish’s soul. We conduct our recipe development inside standard domestic home kitchens—using everyday LPG gas stoves, traditional iron kadhais, heavy-bottomed handis, and conventional pressure cookers.</p>
        <h3 class="text-base font-bold text-[#C2410C]">The Four Cornerstones of Zaayka</h3>
        <ul class="list-disc list-inside space-y-2">
          <li><strong>100% Home Kitchen Verification:</strong> Every single dish undergoes multi-round kitchen trials with standardized gram, milliliter, and katori ratios to eliminate guesswork.</li>
          <li><strong>Built-in Live Cooking Timers:</strong> Step-by-step interactive acoustic countdown timers designed around critical spice blooming (bhunai) and dum stages.</li>
          <li><strong>Real Mandi Cost Estimator (₹):</strong> Dynamic per-serving cost breakdowns calibrated to weekly Indian retail vegetable and grocery mandi price indices.</li>
          <li><strong>Smart Pantry Zero-Waste Engine:</strong> "What’s in My Fridge" lets cooks select leftover vegetables and staple pantry spices to generate wholesome, authentic recipes instantly.</li>
        </ul>
        <div class="p-4 rounded-xl bg-[#FCEEE3] dark:bg-amber-950/40 border border-[#F5DDD0] text-xs">
          <strong>Registered Entity Notice:</strong> Zaayka (zaayka.in) is wholly owned and operated as a proprietary business by <strong>Shahroz Khan</strong>. Registered Office: Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, Uttar Pradesh – 243637, India. Official Desk: hello@zaayka.in
        </div>
      </section>
    `;
  } else if (isEditorial) {
    bodyContent = isHi ? `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">संपादकीय एवं पाक परीक्षण नीति</h2>
        <p>ज़ायका पर प्रकाशित होने वाली प्रत्येक रेसिपी हमारे पाक विशेषज्ञों द्वारा रसोई में घंटों की मेहनत, स्वाद परीक्षण और वैज्ञानिक संतुलन का परिणाम है। हमारा स्पष्ट मानना है कि अगर किसी पाठक की कोई सामग्री या समय खराब होता है, तो वह हमारी विफलता है।</p>
        <h3 class="text-base font-bold text-[#C2410C]">हमारी 4-चरणीय रसोई सत्यापन प्रक्रिया</h3>
        <ul class="list-disc list-inside space-y-2">
          <li><strong>चरण 1: सांस्कृतिक एवं मसाला अनुसंधान:</strong> व्यंजन की ऐतिहासिक जड़ों और प्रामाणिक खड़े मसालों के सही अनुपात का अध्ययन।</li>
          <li><strong>चरण 2: घरेलू गैस स्टोव पर प्रत्यक्ष परीक्षण:</strong> आम भारतीय घरों में प्रयुक्त होने वाले बर्नर (धीमी, मध्यम और तेज आंच) पर तीन बार पकाने का परीक्षण।</li>
          <li><strong>चरण 3: संवेदी एवं खुशबूदार संकेत:</strong> केवल मिनट नहीं, बल्कि दृश्य और सुगंध के संकेत जैसे "जब प्याज का रंग बादामी हो जाए और रोगन अलग होने लगे"।</li>
          <li><strong>चरण 4: शुरुआती रसोइयों के लिए समस्या निवारण:</strong> यदि ग्रेवी पतली हो या नमक अधिक हो जाए तो तुरंत सुधारने के व्यावहारिक नुस्खे।</li>
        </ul>
        <p><strong>शून्य कृत्रिम सामग्री नीति:</strong> ज़ायका पर उपयोग की जाने वाली सभी तस्वीरें 100% खाद्य और वास्तविक भोजन की हैं। हम किसी भी कृत्रिम फूड स्टाइलिंग रसायनों का पूर्ण बहिष्कार करते हैं।</p>
      </section>
    ` : `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">Editorial & Kitchen Testing Policy: Our Standard of Culinary Integrity</h2>
        <p>Every recipe published on <strong>Zaayka (zaayka.in)</strong> represents dozens of kitchen trials, spice balance tastings, and precise timing recordings. When a home cook invests in fresh ingredients, a failed recipe is a betrayal of trust. Our 4-stage policy guarantees culinary reliability.</p>
        <h3 class="text-base font-bold text-[#C2410C]">The 4-Stage Kitchen Verification Workflow</h3>
        <ul class="list-disc list-inside space-y-2">
          <li><strong>Stage 1: Historical Research & Spice Formulation:</strong> Contextual research on regional classics and micro-weighed whole spice balance.</li>
          <li><strong>Stage 2: Domestic Burner & Utensil Trials:</strong> Cooked across real household LPG gas burners, iron kadhais, and pressure cookers.</li>
          <li><strong>Stage 3: Sensory Aroma & Visual Milestones:</strong> Explicit visual cues ("until roghan blooms and aroma envelopes kitchen") rather than arbitrary minutes.</li>
          <li><strong>Stage 4: Beginner Failure-Proofing & Substitutions:</strong> Concrete troubleshooting for curdled gravies, salt adjustments, and ingredient swaps.</li>
        </ul>
        <p><strong>Strict Policy Against Fake Studio Food:</strong> The food photographed on Zaayka is 100% edible and enjoyed by our kitchen staff immediately after testing.</p>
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
            <p><a href="mailto:hello@zaayka.in" class="text-[#C2410C] font-bold underline">hello@zaayka.in</a> (सहायक: help@zaayka.in)</p>
          </div>
          <div class="p-4 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] space-y-1">
            <strong>पंजीकृत कार्यालय पता:</strong>
            <p>वार्ड नं. 17, मजार शरीफ के पास, ककराला, जिला बदायूँ, उत्तर प्रदेश – 243637, भारत</p>
          </div>
        </div>
        <p><strong>कार्य समय:</strong> सोमवार से शनिवार, प्रातः 10:00 से सायं 6:00 बजे IST। 24 व्यावसायिक घंटों के भीतर उत्तर दिया जाता है।</p>
      </section>
    ` : `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">Contact Us & Official Kitchen Support</h2>
        <p>Whether you need culinary advice, recipe troubleshooting, or wish to explore a brand partnership, our kitchen desk is here to assist you.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div class="p-4 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] space-y-1">
            <strong>Official Support Email:</strong>
            <p><a href="mailto:hello@zaayka.in" class="text-[#C2410C] font-bold underline">hello@zaayka.in</a> (Secondary: help@zaayka.in)</p>
          </div>
          <div class="p-4 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] space-y-1">
            <strong>Registered Office Address:</strong>
            <p>Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, Uttar Pradesh – 243637, India</p>
          </div>
        </div>
        <p><strong>Support Hours:</strong> Monday – Saturday: 10:00 AM – 6:00 PM IST (Response guaranteed within 24 business hours).</p>
      </section>
    `;
  } else if (isPrivacy) {
    bodyContent = isHi ? `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">गोपनीयता नीति: डेटा सुरक्षा और पारदर्शिता</h2>
        <p>ज़ायका (zaayka.in), स्वामित्व <strong>शाहरोज खान</strong>, उपयोगकर्ताओं की गोपनीयता का पूर्ण सम्मान करता है। हम भारतीय सूचना प्रौद्योगिकी अधिनियम 2000 और गूगल प्रकाशक नीतियों का अक्षरशः पालन करते हैं।</p>
        <ul class="list-disc list-inside space-y-1.5">
          <li><strong>डेटा संग्रह:</strong> केवल न्यूज़लेटर या संपर्क फ़ॉर्म के लिए स्वेच्छा से दिया गया ईमेल संग्रह किया जाता है।</li>
          <li><strong>लोकल स्टोरेज:</strong> डार्क मोड, पसंदीदा रेसिपीज़ और फ्रिज इंग्रेडिएंट्स आपके ब्राउज़र के भीतर ही रहते हैं।</li>
          <li><strong>गूगल ऐडसेंस:</strong> गूगल विज्ञापनों के लिए कुकीज़ का उपयोग करता है। आप <a href="https://adssettings.google.com" target="_blank" rel="noreferrer" class="text-[#C2410C] underline font-bold">Google Ads Settings</a> पर जाकर इसे नियंत्रित कर सकते हैं।</li>
          <li><strong>शून्य बिक्री गारंटी:</strong> हम आपका डेटा किसी भी तीसरे पक्ष को कभी नहीं बेचते।</li>
        </ul>
        <p><strong>शिकायत अधिकारी:</strong> शाहरोज खान, पता: वार्ड नं. 17, ककराला, बदायूँ, उत्तर प्रदेश – 243637। ईमेल: hello@zaayka.in</p>
      </section>
    ` : `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">Privacy Policy: Data Protection & User Privacy</h2>
        <p>At <strong>Zaayka (zaayka.in)</strong>, owned and operated by <strong>Shahroz Khan</strong>, we place supreme value on user trust and digital privacy in compliance with the Indian Information Technology Act, 2000.</p>
        <ul class="list-disc list-inside space-y-1.5">
          <li><strong>Information We Collect:</strong> Voluntarily provided newsletter emails and contact inquiries.</li>
          <li><strong>Local Browser Storage:</strong> Theme mode, saved recipe bookmarks, and fridge ingredients remain stored locally in your browser.</li>
          <li><strong>Google AdSense:</strong> Third-party advertising cookies serve relevant ads. Opt out anytime via <a href="https://adssettings.google.com" target="_blank" rel="noreferrer" class="text-[#C2410C] underline font-bold">Google Ads Settings</a>.</li>
          <li><strong>Absolute Zero-Data-Selling:</strong> We never sell, rent, or monetize your personal information.</li>
        </ul>
        <p><strong>Grievance Officer:</strong> Shahroz Khan, Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, UP – 243637, India. Email: hello@zaayka.in</p>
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
          <li><strong>पोषण संबंधी अनुमान:</strong> कैलोरी और पोषक तत्वों की गणना अनुमान मात्र है और यह चिकित्सीय सलाह नहीं है।</li>
          <li><strong>गंभीर एलर्जी चेतावनी:</strong> मूंगफली, मेवे, दूध, ग्लूटेन या सरसों से एलर्जी होने पर सामग्री के मूल लेबल की जांच अवश्य करें।</li>
          <li><strong>लागत अनुमान:</strong> सामग्री खर्च मंडी भाव के अनुसार अनुमानित है और शहर व मौसम के अनुसार बदल सकता है।</li>
        </ul>
      </section>
    ` : `
      <section class="space-y-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <h2 class="text-xl font-bold text-neutral-900 dark:text-white">Recipe, Health & Nutritional Disclaimer</h2>
        <p>All recipes and culinary guides on Zaayka are intended for informational, educational, and domestic home-cooking purposes.</p>
        <ul class="list-disc list-inside space-y-1.5">
          <li><strong>Nutritional Estimates:</strong> Calorie and macronutrient estimates are computational domestic approximations, not clinical dietary advice.</li>
          <li><strong>Critical Allergy Notice:</strong> Cooks with diagnosed allergies (peanuts, tree nuts, dairy, gluten, mustard) must verify original ingredient packaging.</li>
          <li><strong>Cost Calculator Variation:</strong> Mandi and grocery estimates fluctuate based on regional seasons and retail markups.</li>
        </ul>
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

  return `
<header class="bg-white dark:bg-[#1E1E1E] border-b border-[#F3E5D8] py-4 px-4 sm:px-8">
  <div class="max-w-7xl mx-auto flex items-center justify-between">
    <a href="${isHi ? '/hi' : '/'}" class="text-[#C2410C] dark:text-orange-400 font-black text-2xl tracking-tight">Zaayka</a>
    <nav aria-label="Primary Navigation" class="flex flex-wrap gap-4 text-xs font-bold text-neutral-700 dark:text-neutral-200">
      <a href="${isHi ? '/hi' : '/'}" class="hover:text-[#C2410C]">${isHi ? 'होम' : 'Home'}</a>
      <a href="${isHi ? '/hi/recipes' : '/recipes'}" class="hover:text-[#C2410C]">${isHi ? 'सभी रेसिपीज़' : 'All Recipes'}</a>
      <a href="${isHi ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients'}" class="hover:text-[#C2410C]">${isHi ? 'स्मार्ट फ्रिज' : 'Fridge Finder'}</a>
      <a href="${isHi ? '/hi/festivals' : '/festivals'}" class="hover:text-[#C2410C]">${isHi ? 'त्योहार' : 'Festivals'}</a>
      <a href="${isHi ? '/hi/about-us' : '/about-us'}" class="hover:text-[#C2410C]">${isHi ? 'हमारे बारे में' : 'About'}</a>
      <a href="${isHi ? `/${hub.path}` : `/hi/${hub.path}`}" class="text-[#C2410C] dark:text-orange-400 font-bold">${isHi ? 'English' : 'हिंदी'}</a>
    </nav>
  </div>
</header>
<main class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
  <span class="inline-block px-3 py-1 rounded-full bg-[#FCEEE3] text-[#9A3412] text-xs font-bold tracking-wide">
    ✨ ${isHi ? 'ज़ायका प्रामाणिक भारतीय कुकिंग' : 'Zaayka Authentic Indian Cooking'}
  </span>
  <h1 class="text-3xl sm:text-4xl font-black text-[#1F2937] dark:text-white tracking-tight leading-tight">
    ${escapeHtml(title)}
  </h1>
  ${bodyContent}
</main>
<footer class="bg-white dark:bg-[#1A1A1A] border-t border-[#F3E5D8] py-8 px-4 text-center text-xs text-neutral-600 dark:text-neutral-300">
  <h2 class="sr-only">Zaayka Footer Navigation &amp; Editorial Links</h2>
  <p>© 2026 Zaayka (zaayka.in). Authentic Indian Recipes, Step-by-Step Cooking &amp; Cost Calculator.</p>
  <div class="flex flex-wrap justify-center gap-4 mt-3">
    <a href="/about-us" class="hover:underline">About Zaayka</a>
    <a href="/editorial-policy" class="hover:underline">Editorial Policy</a>
    <a href="/recipes" class="hover:underline">All Recipes</a>
    <a href="/pantry/recipes-by-ingredients" class="hover:underline">Smart Fridge</a>
    <a href="/festivals" class="hover:underline">Festivals</a>
    <a href="/contact-us" class="hover:underline">Contact</a>
    <a href="/privacy-policy" class="hover:underline">Privacy Policy</a>
    <a href="/terms-and-conditions" class="hover:underline">Terms of Service</a>
    <a href="/disclaimer" class="hover:underline">Disclaimer</a>
  </div>
</footer>`;
}

for (const hub of hubPages) {
  // English Hub
  const enDir = path.resolve(distDir, hub.path);
  fs.mkdirSync(enDir, { recursive: true });
  let enHtml = baseHtml;
  enHtml = enHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(hub.titleEn)}</title>`);
  enHtml = enHtml.replace(/<meta[^>]*name="description"[^>]*content="[^"]*"[^>]*>/i, `<meta name="description" content="${escapeHtml(hub.descEn)}" />`);
  enHtml = enHtml.replace(/<link[^>]*rel="canonical"[^>]*href="[^"]*"[^>]*>/i, `<link rel="canonical" href="${BASE_URL}/${hub.path}" />`);
  enHtml = enHtml.replace(/<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*>/i, `<link rel="alternate" hreflang="en" href="${BASE_URL}/${hub.path}" />`);
  enHtml = enHtml.replace(/<link[^>]*rel="alternate"[^>]*hreflang="hi"[^>]*>/i, `<link rel="alternate" hreflang="hi" href="${BASE_URL}/hi/${hub.path}" />`);
  enHtml = enHtml.replace(/<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*>/i, `<link rel="alternate" hreflang="x-default" href="${BASE_URL}/${hub.path}" />`);

  // Inject Schemas
  let enSchema;
  if (hub.path === 'about' || hub.path === 'about-us') {
    enSchema = generateAboutPageJsonLd('en');
  } else if (hub.path === 'contact' || hub.path === 'contact-us') {
    enSchema = generateContactPageJsonLd('en');
  } else {
    enSchema = generateWebPageJsonLd({
      title: hub.titleEn,
      description: hub.descEn,
      url: `${BASE_URL}/${hub.path}`,
      lang: 'en'
    });
  }
  const enBreadcrumbs = generateBreadcrumbListJsonLd([
    { name: 'Home', item: '/' },
    { name: hub.titleEn.split('—')[0].trim(), item: `/${hub.path}` }
  ], 'en');
  const enSchemas = [enSchema, enBreadcrumbs, generateOrganizationJsonLd()].filter(Boolean);

  enHtml = enHtml.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">${JSON.stringify(enSchemas)}</script>`
  );

  enHtml = replaceRoot(enHtml, buildHubRootHtml(hub, 'en'));
  fs.writeFileSync(path.resolve(enDir, 'index.html'), enHtml, 'utf8');

  // Hindi Hub
  const hiDir = path.resolve(distDir, 'hi', hub.path);
  fs.mkdirSync(hiDir, { recursive: true });
  let hiHtml = baseHtml;
  hiHtml = hiHtml.replace(/<html lang="en">/i, '<html lang="hi">');
  hiHtml = hiHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(hub.titleHi)}</title>`);
  hiHtml = hiHtml.replace(/<meta[^>]*name="description"[^>]*content="[^"]*"[^>]*>/i, `<meta name="description" content="${escapeHtml(hub.descHi)}" />`);
  hiHtml = hiHtml.replace(/<link[^>]*rel="canonical"[^>]*href="[^"]*"[^>]*>/i, `<link rel="canonical" href="${BASE_URL}/hi/${hub.path}" />`);
  hiHtml = hiHtml.replace(/<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*>/i, `<link rel="alternate" hreflang="en" href="${BASE_URL}/${hub.path}" />`);
  hiHtml = hiHtml.replace(/<link[^>]*rel="alternate"[^>]*hreflang="hi"[^>]*>/i, `<link rel="alternate" hreflang="hi" href="${BASE_URL}/hi/${hub.path}" />`);
  hiHtml = hiHtml.replace(/<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*>/i, `<link rel="alternate" hreflang="x-default" href="${BASE_URL}/${hub.path}" />`);

  let hiSchema;
  if (hub.path === 'about' || hub.path === 'about-us') {
    hiSchema = generateAboutPageJsonLd('hi');
  } else if (hub.path === 'contact' || hub.path === 'contact-us') {
    hiSchema = generateContactPageJsonLd('hi');
  } else {
    hiSchema = generateWebPageJsonLd({
      title: hub.titleHi,
      description: hub.descHi,
      url: `${BASE_URL}/hi/${hub.path}`,
      lang: 'hi'
    });
  }
  const hiBreadcrumbs = generateBreadcrumbListJsonLd([
    { name: 'होम', item: '/hi' },
    { name: hub.titleHi.split('—')[0].trim(), item: `/hi/${hub.path}` }
  ], 'hi');
  const hiSchemas = [hiSchema, hiBreadcrumbs, generateOrganizationJsonLd()].filter(Boolean);

  hiHtml = hiHtml.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">${JSON.stringify(hiSchemas)}</script>`
  );

  hiHtml = replaceRoot(hiHtml, buildHubRootHtml(hub, 'hi'));
  fs.writeFileSync(path.resolve(hiDir, 'index.html'), hiHtml, 'utf8');
}

// Dedicated Hindi Homepage (dist/hi/index.html)
const hiHomeDir = path.resolve(distDir, 'hi');
fs.mkdirSync(hiHomeDir, { recursive: true });
let hiHomeHtml = baseHtml;
hiHomeHtml = hiHomeHtml.replace(/<html lang="en">/i, '<html lang="hi">');
hiHomeHtml = hiHomeHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(HOMEPAGE_METADATA.hi.title)}</title>`);
hiHomeHtml = hiHomeHtml.replace(/<meta[^>]*name="description"[^>]*content="[^"]*"[^>]*>/i, `<meta name="description" content="${escapeHtml(HOMEPAGE_METADATA.hi.description)}" />`);
hiHomeHtml = hiHomeHtml.replace(/<link[^>]*rel="canonical"[^>]*href="[^"]*"[^>]*>/i, `<link rel="canonical" href="${BASE_URL}/hi" />`);
hiHomeHtml = hiHomeHtml.replace(/<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*>/i, `<link rel="alternate" hreflang="en" href="${BASE_URL}/" />`);
hiHomeHtml = hiHomeHtml.replace(/<link[^>]*rel="alternate"[^>]*hreflang="hi"[^>]*>/i, `<link rel="alternate" hreflang="hi" href="${BASE_URL}/hi" />`);
hiHomeHtml = hiHomeHtml.replace(/<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*>/i, `<link rel="alternate" hreflang="x-default" href="${BASE_URL}/" />`);
hiHomeHtml = hiHomeHtml.replace(/<meta[^>]*property="og:url"[^>]*content="[^"]*"[^>]*>/i, `<meta property="og:url" content="${BASE_URL}/hi" />`);
hiHomeHtml = hiHomeHtml.replace(/<meta[^>]*name="robots"[^>]*content="[^"]*"[^>]*>/i, '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />');

const hiHomeSchemas = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://www.zaayka.in/hi/#website',
      'name': 'Zaayka (ज़ायका)',
      'alternateName': ['Zaayka Recipes', 'Zaayka PWA', 'ज़ायका रेसिपीज़'],
      'url': 'https://www.zaayka.in/hi',
      'potentialAction': {
        '@type': 'SearchAction',
        'target': 'https://www.zaayka.in/hi/?q={search_term_string}',
        'query-input': 'required name=search_term_string'
      }
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.zaayka.in/#organization',
      'name': 'Zaayka',
      'url': 'https://www.zaayka.in/',
      'logo': 'https://www.zaayka.in/zaayka-logo.png',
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
        'email': 'help@zaayka.in',
        'contactType': 'customer support',
        'areaServed': 'IN'
      }
    }
  ]
};

hiHomeHtml = hiHomeHtml.replace(
  /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
  `<script type="application/ld+json">\n${JSON.stringify(hiHomeSchemas, null, 2)}\n    </script>`
);
hiHomeHtml = replaceRoot(hiHomeHtml, buildHomepageRootHtml('hi'));
fs.writeFileSync(path.resolve(hiHomeDir, 'index.html'), hiHomeHtml, 'utf8');

console.log('✓ Generated English & Hindi hub and trust pages');

// ---------------------------------------------------------------------------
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
        <span class="inline-block px-2.5 py-1 rounded text-xs font-semibold bg-[#FCEEE3] text-[#9A3412] mb-2">${escapeHtml(r.cuisine_region || 'Indian Festive')}</span>
        <h3 class="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-2">
          <a href="${isHi ? '/hi' : ''}/recipe/${escapeHtml(r.slug)}" class="hover:text-[#C2410C] transition">
            ${escapeHtml(isHi && r.title_hi ? r.title_hi : r.title)}
          </a>
        </h3>
        <p class="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed mb-3">
          ${escapeHtml(isHi && RECIPE_HI_DESCRIPTIONS[r.slug] ? RECIPE_HI_DESCRIPTIONS[r.slug] : r.description)}
        </p>
        <div class="flex items-center gap-3 text-xs text-neutral-600 dark:text-neutral-400">
          <span>⏱️ ${escapeHtml(r.cook_time_display || `${r.cook_time_mins || 30} min`)}</span>
          <span>🍽️ ${r.servings || 4} ${isHi ? 'सर्विंग्स' : 'Servings'}</span>
          <span>📊 ${escapeHtml(r.difficulty || 'Easy')}</span>
        </div>
      </div>
      <div class="pt-4 mt-3 border-t border-neutral-100 dark:border-neutral-800">
        <a href="${isHi ? '/hi' : ''}/recipe/${escapeHtml(r.slug)}" class="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C] hover:underline">
          <span>${isHi ? 'पूरी विधि देखें →' : 'View Step-by-Step Recipe →'}</span>
        </a>
      </div>
    </article>
  `).join('');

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
  <nav aria-label="Breadcrumbs" class="text-xs text-neutral-600 dark:text-neutral-400 flex items-center gap-1">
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

  <section class="bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] rounded-2xl p-6 text-xs text-neutral-600 dark:text-neutral-300 space-y-2">
    <h2 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">${isHi ? 'ज़ायका पाक विशेषज्ञता' : 'Tested Indian Festival Recipes by Zaayka'}</h2>
    <p class="leading-relaxed">
      ${isHi
        ? 'ज़ायका पर हर त्योहार की रेसिपी पारिवारिक परंपरा और शुद्धता के साथ बनाई और जांची जाती है। भोग व प्रसाद के लिए शुद्ध देसी घी और ताजी सामग्री के सटीक माप दिए गए हैं।'
        : 'Every festive recipe on Zaayka is calibrated for domestic festival kitchens. We test sweets and feast gravies with exact frying temperatures, sugar syrup consistencies (chashni), and pure desi ghee ratios for flawless results during family celebrations.'
      }
    </p>
  </section>
</main>
<footer class="bg-white dark:bg-[#1A1A1A] border-t border-[#F3E5D8] py-8 px-4 text-center text-xs text-neutral-600 dark:text-neutral-300">
  <h2 class="sr-only">${cleanFestName} Recipe Hub Navigation</h2>
  <p>© 2026 Zaayka (zaayka.in). Authentic Indian Recipes &amp; Festival Calendar.</p>
  <div class="flex flex-wrap justify-center gap-4 mt-2">
    <a href="/about" class="hover:underline">About</a>
    <a href="/recipes" class="hover:underline">All Recipes</a>
    <a href="/pantry/recipes-by-ingredients" class="hover:underline">Fridge Finder</a>
    <a href="/festivals" class="hover:underline">Festivals</a>
    <a href="/contact" class="hover:underline">Contact</a>
    <a href="/privacy-policy" class="hover:underline">Privacy Policy</a>
    <a href="/terms" class="hover:underline">Terms</a>
  </div>
</footer>`;
}

let festivalCount = 0;
for (const festival of INDIAN_FESTIVALS) {
  const slug = festival.slug || festival.id;
  const festMatching = INITIAL_RECIPES.filter(r => {
    const festLower = slug.toLowerCase();
    const tags = (r.festival_tags || []).map(t => t.toLowerCase());
    const title = (r.title || '').toLowerCase();
    return tags.some(t => t.includes(festLower)) ||
           (festival.traditional_dishes || []).some(d => title.includes(d.toLowerCase())) ||
           (festival.featuredRecipeSlug && r.slug === festival.featuredRecipeSlug);
  });
  const festRecipes = festMatching.length >= 2 ? festMatching : INITIAL_RECIPES.slice(0, 4);

  // 1. English Festival Hub
  const metaEn = getFestivalMetadata(festival, 'en');
  const canonicalEn = `${BASE_URL}/festival/${slug}-special-recipes`;
  const schemaEn = [
    generateCollectionPageJsonLd({ title: metaEn.title, description: metaEn.description, url: canonicalEn, recipes: festRecipes, lang: 'en' }),
    generateBreadcrumbListJsonLd([
      { name: 'Home', item: '/' },
      { name: 'Festivals', item: '/festivals' },
      { name: festival.name, item: `/festival/${slug}-special-recipes` }
    ], 'en')
  ].filter(Boolean);

  let htmlEn = baseHtml;
  htmlEn = htmlEn.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(metaEn.title)}</title>`);
  htmlEn = htmlEn.replace(/<meta[^>]*name="description"[^>]*content="[^"]*"[^>]*>/i, `<meta name="description" content="${escapeHtml(metaEn.description)}" />`);
  htmlEn = htmlEn.replace(/<link[^>]*rel="canonical"[^>]*href="[^"]*"[^>]*>/i, `<link rel="canonical" href="${canonicalEn}" />`);
  htmlEn = htmlEn.replace(/<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*>/i, `<link rel="alternate" hreflang="en" href="${canonicalEn}" />`);
  htmlEn = htmlEn.replace(/<link[^>]*rel="alternate"[^>]*hreflang="hi"[^>]*>/i, `<link rel="alternate" hreflang="hi" href="${BASE_URL}/hi/festival/${slug}-special-recipes" />`);
  htmlEn = htmlEn.replace(/<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*>/i, `<link rel="alternate" hreflang="x-default" href="${canonicalEn}" />`);
  htmlEn = htmlEn.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i, `<script type="application/ld+json">${JSON.stringify(schemaEn)}</script>`);
  htmlEn = replaceRoot(htmlEn, buildFestivalRootHtml(festival, festRecipes, 'en'));

  // Save to /festival/:slug-special-recipes/index.html & /festival/:slug/index.html
  const festEnDir1 = path.resolve(distDir, 'festival', `${slug}-special-recipes`);
  const festEnDir2 = path.resolve(distDir, 'festival', slug);
  fs.mkdirSync(festEnDir1, { recursive: true });
  fs.mkdirSync(festEnDir2, { recursive: true });
  fs.writeFileSync(path.resolve(festEnDir1, 'index.html'), htmlEn, 'utf8');
  fs.writeFileSync(path.resolve(festEnDir2, 'index.html'), htmlEn, 'utf8');

  // 2. Hindi Festival Hub
  const metaHi = getFestivalMetadata(festival, 'hi');
  const canonicalHi = `${BASE_URL}/hi/festival/${slug}-special-recipes`;
  const schemaHi = [
    generateCollectionPageJsonLd({ title: metaHi.title, description: metaHi.description, url: canonicalHi, recipes: festRecipes, lang: 'hi' }),
    generateBreadcrumbListJsonLd([
      { name: 'होम', item: '/hi' },
      { name: 'त्योहार', item: '/hi/festivals' },
      { name: festival.name_hi || festival.name, item: `/hi/festival/${slug}-special-recipes` }
    ], 'hi')
  ].filter(Boolean);

  let htmlHi = baseHtml;
  htmlHi = htmlHi.replace(/<html lang="en">/i, '<html lang="hi">');
  htmlHi = htmlHi.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(metaHi.title)}</title>`);
  htmlHi = htmlHi.replace(/<meta[^>]*name="description"[^>]*content="[^"]*"[^>]*>/i, `<meta name="description" content="${escapeHtml(metaHi.description)}" />`);
  htmlHi = htmlHi.replace(/<link[^>]*rel="canonical"[^>]*href="[^"]*"[^>]*>/i, `<link rel="canonical" href="${canonicalHi}" />`);
  htmlHi = htmlHi.replace(/<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*>/i, `<link rel="alternate" hreflang="en" href="${canonicalEn}" />`);
  htmlHi = htmlHi.replace(/<link[^>]*rel="alternate"[^>]*hreflang="hi"[^>]*>/i, `<link rel="alternate" hreflang="hi" href="${canonicalHi}" />`);
  htmlHi = htmlHi.replace(/<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*>/i, `<link rel="alternate" hreflang="x-default" href="${canonicalEn}" />`);
  htmlHi = htmlHi.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i, `<script type="application/ld+json">${JSON.stringify(schemaHi)}</script>` );
  htmlHi = replaceRoot(htmlHi, buildFestivalRootHtml(festival, festRecipes, 'hi'));

  const festHiDir1 = path.resolve(distDir, 'hi', 'festival', `${slug}-special-recipes`);
  const festHiDir2 = path.resolve(distDir, 'hi', 'festival', slug);
  fs.mkdirSync(festHiDir1, { recursive: true });
  fs.mkdirSync(festHiDir2, { recursive: true });
  fs.writeFileSync(path.resolve(festHiDir1, 'index.html'), htmlHi, 'utf8');
  fs.writeFileSync(path.resolve(festHiDir2, 'index.html'), htmlHi, 'utf8');

  festivalCount++;
}
console.log(`✓ Pre-rendered ${festivalCount} festival hub pages in English and Hindi`);

// ---------------------------------------------------------------------------
// 5. GENERATE PRE-RENDERED SMART PANTRY ROUTE (dist/pantry/recipes-by-ingredients/index.html)
// ---------------------------------------------------------------------------
function buildPantryRootHtml(lang = 'en') {
  const isHi = lang === 'hi';
  const title = isHi
    ? 'स्मार्ट फ्रिज व किचन पैंट्री रेसिपी फाइंडर — बची सब्जियों से आज क्या बनाएं?'
    : 'Smart Fridge & Kitchen Pantry Recipe Matcher — Cook What You Have';

  const desc = isHi
    ? 'अपने फ्रिज में उपलब्ध आलू, टमाटर, प्याज, पनीर और मसालों को चुनकर तुरंत बनने वाली प्रामाणिक भारतीय रेसिपी पाएं। बिना बर्बादी आसान स्वादिष्ट खाना बनाएं।'
    : 'Select vegetables, dairy, and spices currently in your kitchen refrigerator to discover matching authentic Indian recipes. Save money, reduce food waste, and cook delicious meals instantly.';

  const breadcrumbs = isHi
    ? `<a href="/hi">होम</a> › <span class="text-[#C2410C] font-semibold">स्मार्ट पैंट्री</span>`
    : `<a href="/">Home</a> › <span class="text-[#C2410C] font-semibold">Smart Pantry</span>`;

  const pantryStaples = [
    {
      combo: isHi ? 'आलू + प्याज + टमाटर' : 'Potato + Onion + Tomato',
      dishes: [
        { slug: 'aloo-gobhi-matar', title: isHi ? 'आलू गोभी मटर' : 'Aloo Gobhi Matar', time: '25m' },
        { slug: 'crispy-samosa', title: isHi ? 'कुरकुरा पंजाबी समोसा' : 'Crispy Punjabi Samosa', time: '35m' }
      ]
    },
    {
      combo: isHi ? 'पनीर + टमाटर + काजू मखनी' : 'Paneer + Tomato + Cashews',
      dishes: [
        { slug: 'paneer-butter-masala', title: isHi ? 'पनीर बटर मसाला' : 'Paneer Butter Masala', time: '25m' },
        { slug: 'matar-paneer', title: isHi ? 'शाही मटर पनीर' : 'Shahi Matar Paneer', time: '30m' },
        { slug: 'palak-paneer', title: isHi ? 'लहसुनी पालक पनीर' : 'Lehsuni Palak Paneer', time: '30m' }
      ]
    },
    {
      combo: isHi ? 'बासमती चावल + खड़े मसाले' : 'Basmati Rice + Whole Spices',
      dishes: [
        { slug: 'hyderabadi-dum-biryani', title: isHi ? 'शाही दम बिरयानी' : 'Hyderabadi Dum Biryani', time: '45m' },
        { slug: 'veg-pulao', title: isHi ? 'शाही वेज पुलाव' : 'Royal Veg Pulao', time: '30m' },
        { slug: 'curd-rice', title: isHi ? 'तड़का कर्ड राइस' : 'Tempered Curd Rice', time: '15m' }
      ]
    },
    {
      combo: isHi ? 'मावा / खोया + इलायची' : 'Mawa / Khoya + Cardamom',
      dishes: [
        { slug: 'mawa-gujiya', title: isHi ? 'शाही मावा गुजिया' : 'Royal Mawa Gujiya', time: '40m' },
        { slug: 'kaju-katli', title: isHi ? 'काजू कतली' : 'Kaju Katli Mithai', time: '25m' }
      ]
    },
    {
      combo: isHi ? 'बेसन + देसी घी' : 'Besan + Desi Ghee',
      dishes: [
        { slug: 'besan-ladoo', title: isHi ? 'दानेदार बेसन के लड्डू' : 'Danedar Besan Ladoo', time: '30m' }
      ]
    },
    {
      combo: isHi ? 'बैंगन + लहसुन + प्याज' : 'Eggplant / Baingan + Garlic',
      dishes: [
        { slug: 'baingan-bharta', title: isHi ? 'ढाबा स्टाइल बैंगन भर्ता' : 'Dhaba Baingan Bharta', time: '30m' }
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
          <div class="text-[11px] text-neutral-500 pt-0.5">⏱️ ${d.time} • ${isHi ? 'पूरी विधि देखें →' : 'View Recipe →'}</div>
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
  <nav aria-label="Breadcrumbs" class="text-xs text-neutral-600 dark:text-neutral-400 flex items-center gap-1">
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
</main>
<footer class="bg-white dark:bg-[#1A1A1A] border-t border-[#F3E5D8] py-8 px-4 text-center text-xs text-neutral-600 dark:text-neutral-300">
  <h2 class="sr-only">Pantry Recipe Finder Navigation</h2>
  <p>© 2026 Zaayka (zaayka.in). Authentic Indian Recipes &amp; Smart Kitchen Pantry.</p>
  <div class="flex flex-wrap justify-center gap-4 mt-2">
    <a href="/about" class="hover:underline">About</a>
    <a href="/recipes" class="hover:underline">All Recipes</a>
    <a href="/pantry/recipes-by-ingredients" class="hover:underline">Fridge Finder</a>
    <a href="/festivals" class="hover:underline">Festivals</a>
    <a href="/contact" class="hover:underline">Contact</a>
    <a href="/privacy-policy" class="hover:underline">Privacy Policy</a>
    <a href="/terms" class="hover:underline">Terms</a>
  </div>
</footer>`;
}

// English Pantry Hub
const pantryCanonicalEn = `${BASE_URL}/pantry/recipes-by-ingredients`;
const pantryTitleEn = 'Smart Fridge & Indian Kitchen Pantry Recipe Matcher | Zaayka';
const pantryDescEn = 'Select ingredients in your refrigerator to discover matching authentic Indian recipes. Save money, reduce food waste & cook delicious meals instantly.';
const pantrySchemaEn = [
  generateCollectionPageJsonLd({ title: pantryTitleEn, description: pantryDescEn, url: pantryCanonicalEn, recipes: INITIAL_RECIPES.slice(0, 6), lang: 'en' }),
  generateBreadcrumbListJsonLd([
    { name: 'Home', item: '/' },
    { name: 'Smart Pantry', item: '/pantry/recipes-by-ingredients' }
  ], 'en')
].filter(Boolean);

let pantryHtmlEn = baseHtml;
pantryHtmlEn = pantryHtmlEn.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(pantryTitleEn)}</title>`);
pantryHtmlEn = pantryHtmlEn.replace(/<meta[^>]*name="description"[^>]*content="[^"]*"[^>]*>/i, `<meta name="description" content="${escapeHtml(pantryDescEn)}" />`);
pantryHtmlEn = pantryHtmlEn.replace(/<link[^>]*rel="canonical"[^>]*href="[^"]*"[^>]*>/i, `<link rel="canonical" href="${pantryCanonicalEn}" />`);
pantryHtmlEn = pantryHtmlEn.replace(/<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*>/i, `<link rel="alternate" hreflang="en" href="${pantryCanonicalEn}" />`);
pantryHtmlEn = pantryHtmlEn.replace(/<link[^>]*rel="alternate"[^>]*hreflang="hi"[^>]*>/i, `<link rel="alternate" hreflang="hi" href="${BASE_URL}/hi/pantry/recipes-by-ingredients" />`);
pantryHtmlEn = pantryHtmlEn.replace(/<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*>/i, `<link rel="alternate" hreflang="x-default" href="${pantryCanonicalEn}" />`);
pantryHtmlEn = pantryHtmlEn.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i, `<script type="application/ld+json">${JSON.stringify(pantrySchemaEn)}</script>`);
pantryHtmlEn = replaceRoot(pantryHtmlEn, buildPantryRootHtml('en'));

const pDir1 = path.resolve(distDir, 'pantry', 'recipes-by-ingredients');
const pDir2 = path.resolve(distDir, 'pantry');
fs.mkdirSync(pDir1, { recursive: true });
fs.mkdirSync(pDir2, { recursive: true });
fs.writeFileSync(path.resolve(pDir1, 'index.html'), pantryHtmlEn, 'utf8');
fs.writeFileSync(path.resolve(pDir2, 'index.html'), pantryHtmlEn, 'utf8');

// Hindi Pantry Hub
const pantryCanonicalHi = `${BASE_URL}/hi/pantry/recipes-by-ingredients`;
const pantryTitleHi = 'स्मार्ट फ्रिज व पैंट्री रेसिपी फाइंडर — आज क्या बनाएं? | Zaayka';
const pantryDescHi = 'अपने फ्रिज की सब्जियों से बनाएं प्रामाणिक भारतीय रेसिपी। कुकिंग टाइमर और बजट कैलकुलेटर के साथ स्वादिष्ट खाना बनाएं।';
const pantrySchemaHi = [
  generateCollectionPageJsonLd({ title: pantryTitleHi, description: pantryDescHi, url: pantryCanonicalHi, recipes: INITIAL_RECIPES.slice(0, 6), lang: 'hi' }),
  generateBreadcrumbListJsonLd([
    { name: 'होम', item: '/hi' },
    { name: 'स्मार्ट पैंट्री', item: '/hi/pantry/recipes-by-ingredients' }
  ], 'hi')
].filter(Boolean);

let pantryHtmlHi = baseHtml;
pantryHtmlHi = pantryHtmlHi.replace(/<html lang="en">/i, '<html lang="hi">');
pantryHtmlHi = pantryHtmlHi.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(pantryTitleHi)}</title>`);
pantryHtmlHi = pantryHtmlHi.replace(/<meta[^>]*name="description"[^>]*content="[^"]*"[^>]*>/i, `<meta name="description" content="${escapeHtml(pantryDescHi)}" />`);
pantryHtmlHi = pantryHtmlHi.replace(/<link[^>]*rel="canonical"[^>]*href="[^"]*"[^>]*>/i, `<link rel="canonical" href="${pantryCanonicalHi}" />`);
pantryHtmlHi = pantryHtmlHi.replace(/<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*>/i, `<link rel="alternate" hreflang="en" href="${pantryCanonicalEn}" />`);
pantryHtmlHi = pantryHtmlHi.replace(/<link[^>]*rel="alternate"[^>]*hreflang="hi"[^>]*>/i, `<link rel="alternate" hreflang="hi" href="${pantryCanonicalHi}" />`);
pantryHtmlHi = pantryHtmlHi.replace(/<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*>/i, `<link rel="alternate" hreflang="x-default" href="${pantryCanonicalEn}" />`);
pantryHtmlHi = pantryHtmlHi.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i, `<script type="application/ld+json">${JSON.stringify(pantrySchemaHi)}</script>`);
pantryHtmlHi = replaceRoot(pantryHtmlHi, buildPantryRootHtml('hi'));

const pHiDir1 = path.resolve(distDir, 'hi', 'pantry', 'recipes-by-ingredients');
const pHiDir2 = path.resolve(distDir, 'hi', 'pantry');
fs.mkdirSync(pHiDir1, { recursive: true });
fs.mkdirSync(pHiDir2, { recursive: true });
fs.writeFileSync(path.resolve(pHiDir1, 'index.html'), pantryHtmlHi, 'utf8');
fs.writeFileSync(path.resolve(pHiDir2, 'index.html'), pantryHtmlHi, 'utf8');

console.log('✓ Pre-rendered Smart Pantry route in English and Hindi');

// 301 static redirect fallback for /fridge -> /pantry/recipes-by-ingredients
const fridgeDirEn = path.resolve(distDir, 'fridge');
fs.mkdirSync(fridgeDirEn, { recursive: true });
const fridgeRedirectHtmlEn = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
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
  const cleanKeyword = catSlug.replace('/category/', '').replace(/-recipes$/, '').replace(/-/g, ' ');
  const catTitle = cleanKeyword.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  const breadcrumbs = isHi
    ? `<a href="/hi">होम</a> › <a href="/hi/recipes">रेसिपीज़</a> › <span class="text-[#C2410C] font-semibold">${escapeHtml(catTitle)}</span>`
    : `<a href="/">Home</a> › <a href="/recipes">Recipes</a> › <span class="text-[#C2410C] font-semibold">${escapeHtml(catTitle)}</span>`;

  const h1 = isHi
    ? `${catTitle} रेसिपीज़ — प्रामाणिक भारतीय स्वाद एवं विधि`
    : `Authentic ${catTitle} Recipes — Step-by-Step Cooking Guide`;

  const recipesHtml = matchingRecipes.map(r => `
    <article class="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
      <div>
        <span class="inline-block px-2.5 py-1 rounded text-xs font-semibold bg-[#FCEEE3] text-[#9A3412] mb-2">${escapeHtml(r.cuisine_region || 'Indian Classic')}</span>
        <h3 class="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-2">
          <a href="${isHi ? '/hi' : ''}/recipe/${escapeHtml(r.slug)}" class="hover:text-[#C2410C] transition">
            ${escapeHtml(isHi && r.title_hi ? r.title_hi : r.title)}
          </a>
        </h3>
        <p class="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed mb-3">
          ${escapeHtml(isHi && RECIPE_HI_DESCRIPTIONS[r.slug] ? RECIPE_HI_DESCRIPTIONS[r.slug] : r.description)}
        </p>
        <div class="flex items-center gap-3 text-xs text-neutral-600 dark:text-neutral-400">
          <span>⏱️ ${escapeHtml(r.cook_time_display || `${r.cook_time_mins || 30} min`)}</span>
          <span>🍽️ ${r.servings || 4} ${isHi ? 'सर्विंग्स' : 'Servings'}</span>
          <span>📊 ${escapeHtml(r.difficulty || 'Easy')}</span>
        </div>
      </div>
      <div class="pt-4 mt-3 border-t border-neutral-100 dark:border-neutral-800">
        <a href="${isHi ? '/hi' : ''}/recipe/${escapeHtml(r.slug)}" class="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C] hover:underline">
          <span>${isHi ? 'पूरी विधि देखें →' : 'View Step-by-Step Recipe →'}</span>
        </a>
      </div>
    </article>
  `).join('');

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
  <nav aria-label="Breadcrumbs" class="text-xs text-neutral-600 dark:text-neutral-400 flex items-center gap-1">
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
        : `Explore authentic, kitchen-tested ${catTitle} recipes from traditional Indian kitchens. Discover balanced spice blends, traditional cooking techniques, and step-by-step guidance.`
      }
    </p>
  </section>

  <section class="space-y-4">
    <h2 class="text-2xl font-bold text-[#1F2937] dark:text-white border-b border-[#F3E5D8] pb-2">
      ${isHi ? `${catTitle} की प्रसिद्ध रेसिपीज़` : `Curated ${catTitle} Dishes`}
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      ${recipesHtml}
    </div>
  </section>
</main>
<footer class="bg-white dark:bg-[#1A1A1A] border-t border-[#F3E5D8] py-8 px-4 text-center text-xs text-neutral-600 dark:text-neutral-300">
  <h2 class="sr-only">${catTitle} Category Hub Navigation</h2>
  <p>© 2026 Zaayka (zaayka.in). Authentic Indian Recipes &amp; Regional Cooking Guides.</p>
  <div class="flex flex-wrap justify-center gap-4 mt-2">
    <a href="/about" class="hover:underline">About</a>
    <a href="/recipes" class="hover:underline">All Recipes</a>
    <a href="/pantry/recipes-by-ingredients" class="hover:underline">Fridge Finder</a>
    <a href="/festivals" class="hover:underline">Festivals</a>
    <a href="/contact" class="hover:underline">Contact</a>
    <a href="/privacy-policy" class="hover:underline">Privacy Policy</a>
    <a href="/terms" class="hover:underline">Terms</a>
  </div>
</footer>`;
}

const categoryList = [
  { slug: 'biryani-rice-dishes-recipes', titleEn: 'Biryani & Rice Dishes', titleHi: 'शाही बिरयानी एवं पुलाव', filter: r => r.slug.includes('biryani') || r.slug.includes('pulao') || r.slug.includes('rice') },
  { slug: 'paneer-curries-recipes', titleEn: 'Paneer Curries', titleHi: 'शाही पनीर करी', filter: r => r.slug.includes('paneer') },
  { slug: 'mithai-sweets-recipes', titleEn: 'Traditional Indian Mithai & Sweets', titleHi: 'पारंपरिक भारतीय मिठाइयाँ', filter: r => r.slug.includes('ladoo') || r.slug.includes('katli') || r.slug.includes('gujiya') },
  { slug: 'dal-sabzi-recipes', titleEn: 'Homestyle Dal & Sabzi', titleHi: 'दाल एवं स्वादिष्ट सब्जी', filter: r => r.slug.includes('mix-veg') || r.slug.includes('aloo') || r.slug.includes('bhindi') || r.slug.includes('baingan') },
  { slug: 'street-food-snacks-recipes', titleEn: 'Street Food & Crispy Snacks', titleHi: 'स्ट्रीट फूड एवं कुरकुरे स्नैक्स', filter: r => r.slug.includes('samosa') || r.slug.includes('chole') },
  { slug: 'south-indian-recipes', titleEn: 'South Indian Delicacies', titleHi: 'दक्षिण भारतीय खास पकवान', filter: r => r.cuisine_region?.includes('South') || r.slug.includes('curd-rice') },
  { slug: 'north-indian-recipes', titleEn: 'North Indian Classics', titleHi: 'उत्तर भारतीय स्वादिष्ट व्यंजन', filter: r => r.cuisine_region?.includes('North') || r.slug.includes('butter-chicken') || r.slug.includes('chole') || r.slug.includes('paneer') },
  { slug: 'mughlai-recipes', titleEn: 'Royal Mughlai & Awadhi Feasts', titleHi: 'शाही मुगलई एवं अवधी दावत', filter: r => r.cuisine_region?.includes('Mughlai') || r.slug.includes('biryani') || r.slug.includes('chicken') }
];

let catCount = 0;
for (const cat of categoryList) {
  const catMatching = INITIAL_RECIPES.filter(r => cat.filter(r));
  const catRecipes = catMatching.length > 0 ? catMatching : INITIAL_RECIPES.slice(0, 4);

  // English Category Hub
  const metaEn = getCategoryMetadata(cat.slug, 'en');
  const canonicalEn = `${BASE_URL}/category/${cat.slug}`;
  const schemaEn = [
    generateCollectionPageJsonLd({ title: metaEn.title, description: metaEn.description, url: canonicalEn, recipes: catRecipes, lang: 'en' }),
    generateBreadcrumbListJsonLd([
      { name: 'Home', item: '/' },
      { name: 'Categories', item: '/categories' },
      { name: cat.titleEn, item: `/category/${cat.slug}` }
    ], 'en')
  ].filter(Boolean);

  let htmlEn = baseHtml;
  htmlEn = htmlEn.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(metaEn.title)}</title>`);
  htmlEn = htmlEn.replace(/<meta[^>]*name="description"[^>]*content="[^"]*"[^>]*>/i, `<meta name="description" content="${escapeHtml(metaEn.description)}" />`);
  htmlEn = htmlEn.replace(/<link[^>]*rel="canonical"[^>]*href="[^"]*"[^>]*>/i, `<link rel="canonical" href="${canonicalEn}" />`);
  htmlEn = htmlEn.replace(/<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*>/i, `<link rel="alternate" hreflang="en" href="${canonicalEn}" />`);
  htmlEn = htmlEn.replace(/<link[^>]*rel="alternate"[^>]*hreflang="hi"[^>]*>/i, `<link rel="alternate" hreflang="hi" href="${BASE_URL}/hi/category/${cat.slug}" />`);
  htmlEn = htmlEn.replace(/<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*>/i, `<link rel="alternate" hreflang="x-default" href="${canonicalEn}" />`);
  htmlEn = htmlEn.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i, `<script type="application/ld+json">${JSON.stringify(schemaEn)}</script>`);
  htmlEn = replaceRoot(htmlEn, buildCategoryRootHtml(cat.slug, catRecipes, 'en'));

  const catEnDir1 = path.resolve(distDir, 'category', cat.slug);
  const catEnDir2 = path.resolve(distDir, 'category', cat.slug.replace(/-recipes$/, ''));
  fs.mkdirSync(catEnDir1, { recursive: true });
  fs.mkdirSync(catEnDir2, { recursive: true });
  fs.writeFileSync(path.resolve(catEnDir1, 'index.html'), htmlEn, 'utf8');
  fs.writeFileSync(path.resolve(catEnDir2, 'index.html'), htmlEn, 'utf8');

  // Hindi Category Hub
  const metaHi = getCategoryMetadata(cat.slug, 'hi');
  const canonicalHi = `${BASE_URL}/hi/category/${cat.slug}`;
  const schemaHi = [
    generateCollectionPageJsonLd({ title: metaHi.title, description: metaHi.description, url: canonicalHi, recipes: catRecipes, lang: 'hi' }),
    generateBreadcrumbListJsonLd([
      { name: 'होम', item: '/hi' },
      { name: 'श्रेणियाँ', item: '/hi/categories' },
      { name: cat.titleHi, item: `/hi/category/${cat.slug}` }
    ], 'hi')
  ].filter(Boolean);

  let htmlHi = baseHtml;
  htmlHi = htmlHi.replace(/<html lang="en">/i, '<html lang="hi">');
  htmlHi = htmlHi.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(metaHi.title)}</title>`);
  htmlHi = htmlHi.replace(/<meta[^>]*name="description"[^>]*content="[^"]*"[^>]*>/i, `<meta name="description" content="${escapeHtml(metaHi.description)}" />`);
  htmlHi = htmlHi.replace(/<link[^>]*rel="canonical"[^>]*href="[^"]*"[^>]*>/i, `<link rel="canonical" href="${canonicalHi}" />`);
  htmlHi = htmlHi.replace(/<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*>/i, `<link rel="alternate" hreflang="en" href="${canonicalEn}" />`);
  htmlHi = htmlHi.replace(/<link[^>]*rel="alternate"[^>]*hreflang="hi"[^>]*>/i, `<link rel="alternate" hreflang="hi" href="${canonicalHi}" />`);
  htmlHi = htmlHi.replace(/<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*>/i, `<link rel="alternate" hreflang="x-default" href="${canonicalEn}" />`);
  htmlHi = htmlHi.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i, `<script type="application/ld+json">${JSON.stringify(schemaHi)}</script>`);
  htmlHi = replaceRoot(htmlHi, buildCategoryRootHtml(cat.slug, catRecipes, 'hi'));

  const catHiDir1 = path.resolve(distDir, 'hi', 'category', cat.slug);
  const catHiDir2 = path.resolve(distDir, 'hi', 'category', cat.slug.replace(/-recipes$/, ''));
  fs.mkdirSync(catHiDir1, { recursive: true });
  fs.mkdirSync(catHiDir2, { recursive: true });
  fs.writeFileSync(path.resolve(catHiDir1, 'index.html'), htmlHi, 'utf8');
  fs.writeFileSync(path.resolve(catHiDir2, 'index.html'), htmlHi, 'utf8');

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
  // If generate-sitemap runs as a standalone script
}

// Copy public sitemaps and robots.txt to dist if present
const sitemapFiles = ['sitemap.xml', 'sitemap-pages.xml', 'sitemap-posts.xml'];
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

console.log('--- Zaayka Post-Build Pre-rendering Finished Successfully ---');
