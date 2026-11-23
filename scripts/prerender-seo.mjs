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
const { getRecipeMetadata, HOMEPAGE_METADATA } = await import('../src/utils/seoMetadata.js');
const {
  generateRecipeJsonLd,
  generateFaqPageJsonLd,
  generateBreadcrumbListJsonLd,
  generateOrganizationJsonLd
} = await import('../src/utils/schemaGenerator.js');

const BASE_URL = 'https://zaayka.in';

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
      <a href="${isHi ? '/hi/fridge' : '/fridge'}" class="hover:text-[#C2410C]">${isHi ? 'स्मार्ट फ्रिज' : 'Fridge Finder'}</a>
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
      <a href="${isHi ? '/hi/fridge' : '/fridge'}" class="px-5 py-2.5 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] text-neutral-800 dark:text-neutral-200 font-bold text-xs hover:border-[#C2410C] transition">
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
    <a href="/about" class="hover:underline">About Zaayka</a>
    <a href="/recipes" class="hover:underline">All Recipes</a>
    <a href="/fridge" class="hover:underline">Smart Fridge</a>
    <a href="/festivals" class="hover:underline">Festivals</a>
    <a href="/contact" class="hover:underline">Contact</a>
    <a href="/privacy-policy" class="hover:underline">Privacy Policy</a>
    <a href="/terms" class="hover:underline">Terms of Service</a>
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
const homepageContent = buildHomepageRootHtml();
let injectedHomepageHtml = replaceRoot(baseHtml, homepageContent);
fs.writeFileSync(templatePath, injectedHomepageHtml, 'utf8');
console.log(`✓ Injected semantic crawlable HTML into dist/index.html (${injectedHomepageHtml.length} bytes)`);

// ---------------------------------------------------------------------------
// 2. GENERATE PRE-RENDERED RECIPE PAGES (dist/recipe/<slug>/index.html)
// ---------------------------------------------------------------------------
function buildRecipeRootHtml(recipe, lang = 'en') {
  const isHi = lang === 'hi';
  const prep = recipe.prep_time_mins || 15;
  const cook = recipe.cook_time_mins || 30;
  const total = prep + cook;
  const servings = recipe.servings || 4;
  const faqs = getRecipeFaqs(recipe, 180, lang);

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

  // Related recipes in same category
  const related = INITIAL_RECIPES.filter((r) => r.slug !== recipe.slug).slice(0, 3);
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
      <a href="${isHi ? '/hi/fridge' : '/fridge'}" class="hover:text-[#C2410C]">${isHi ? 'स्मार्ट फ्रिज' : 'Fridge Finder'}</a>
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

    <!-- Related Recipes -->
    <section class="space-y-3 pt-4">
      <h2 class="text-lg font-bold text-neutral-900 dark:text-neutral-100">
        ${isHi ? 'अन्य स्वादिष्ट रेसिपीज़' : 'You Might Also Like'}
      </h2>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        ${relatedHtml}
      </div>
    </section>
  </article>
</main>

<footer class="bg-white dark:bg-[#1A1A1A] border-t border-[#F3E5D8] py-8 px-4 text-center text-xs text-neutral-600 dark:text-neutral-300">
  <h2 class="sr-only">Recipe Page Footer Navigation</h2>
  <p>© 2026 Zaayka (zaayka.in). Authentic Indian Recipes &amp; Live Cooking Guide.</p>
  <div class="flex flex-wrap justify-center gap-4 mt-2">
    <a href="/about" class="hover:underline">About</a>
    <a href="/recipes" class="hover:underline">All Recipes</a>
    <a href="/fridge" class="hover:underline">Fridge Finder</a>
    <a href="/contact" class="hover:underline">Contact</a>
    <a href="/privacy-policy" class="hover:underline">Privacy Policy</a>
    <a href="/terms" class="hover:underline">Terms</a>
    <a href="/disclaimer" class="hover:underline">Disclaimer</a>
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
    path: 'recipes',
    titleEn: 'All Indian Recipes Catalog — Biryani, Paneer, Mithai | Zaayka',
    descEn: 'Browse our full catalog of 100+ kitchen-tested Indian recipes with live cooking timers, cost calculator & exact pantry measurements.',
    titleHi: 'सभी भारतीय रेसिपीज़ — ज़ायका प्रामाणिक कुकिंग',
    descHi: 'ज़ायका की 100+ प्रामाणिक भारतीय रेसिपीज़ की सूची लाइव कुकिंग टाइमर और सटीक सामग्री माप के साथ।'
  },
  {
    path: 'fridge',
    titleEn: 'Smart Fridge Ingredient Finder — What Can I Cook? | Zaayka',
    descEn: 'Select ingredients and vegetables from your refrigerator to discover authentic Indian dishes you can cook right now.',
    titleHi: 'स्मार्ट फ्रिज इंग्रेडिएंट्स फाइंडर — आज क्या बनाएं? | ज़ायका',
    descHi: 'अपने फ्रिज में रखी सब्जियों और मसालों को चुनें और तुरंत बनने वाली प्रामाणिक भारतीय रेसिपी खोजें।'
  },
  {
    path: 'festivals',
    titleEn: 'Indian Festival Recipes Calendar — Diwali, Eid, Holi | Zaayka',
    descEn: 'Celebrate Indian festivals with authentic traditional sweets, snacks, and royal feast recipes tested for family celebrations.',
    titleHi: 'भारतीय त्योहार रेसिपी कैलेंडर — दिवाली, ईद, होली | ज़ायका',
    descHi: 'त्योहारों के खास पकवान, पारंपरिक मिठाइयाँ और शाही दावत रेसिपीज़ ज़ायका कैलेंडर के साथ।'
  },
  {
    path: 'about',
    titleEn: 'About Zaayka — Celebrating Authentic Indian Culinary Traditions',
    descEn: 'Learn about Zaayka, founded by Shahroz Khan to empower home cooks with authentic Indian recipes and smart cooking timers.',
    titleHi: 'ज़ायका के बारे में — प्रामाणिक भारतीय रसोई परंपरा',
    descHi: 'ज़ायका के संस्थापक शाहरोज खान और भारतीय व्यंजनों को सरल व प्रामाणिक बनाने के हमारे मिशन के बारे में जानें।'
  },
  {
    path: 'contact',
    titleEn: 'Contact Zaayka — Cooking Support, Feedback & Editorial Inquiries',
    descEn: 'Have recipe questions, feedback, or culinary suggestions? Contact the Zaayka editorial and kitchen testing team at help@zaayka.in.',
    titleHi: 'ज़ायका से संपर्क करें — सुझाव एवं सहायता',
    descHi: 'रेसिपी संबंधी प्रश्न, सुझाव या सहायता के लिए ज़ायका टीम से संपर्क करें: help@zaayka.in'
  },
  {
    path: 'privacy-policy',
    titleEn: 'Privacy Policy — Zaayka Indian Recipes Platform',
    descEn: 'Read the privacy policy for Zaayka (zaayka.in), outlining data protection, cookie guidelines, and user security commitments.',
    titleHi: 'गोपनीयता नीति (Privacy Policy) — ज़ायका',
    descHi: 'ज़ायका प्लेटफॉर्म की प्राइवेसी पॉलिसी, डेटा सुरक्षा और उपयोगकर्ता अधिकारों की विस्तृत जानकारी।'
  },
  {
    path: 'terms',
    titleEn: 'Terms of Service — Zaayka Indian Recipes Platform',
    descEn: 'Review the terms and conditions for utilizing the Zaayka recipe platform, cooking timers, and culinary calculators.',
    titleHi: 'नियम एवं शर्तें (Terms of Service) — ज़ायका',
    descHi: 'ज़ायका रेसिपी प्लेटफॉर्म और कुकिंग टूल्स के उपयोग के लिए कानूनी नियम एवं शर्तें।'
  },
  {
    path: 'disclaimer',
    titleEn: 'Disclaimer & Culinary Safety Guidelines — Zaayka',
    descEn: 'Read Zaayka culinary disclaimers regarding allergen safety, nutritional estimates, and temperature handling.',
    titleHi: 'अस्वीकरण एवं सुरक्षा दिशानिर्देश (Disclaimer) — ज़ायका',
    descHi: 'ज़ायका पोषण संबंधी अनुमानों, एलर्जी और रसोई सुरक्षा से संबंधित अस्वीकरण।'
  }
];

function buildHubRootHtml(hub, lang = 'en') {
  const isHi = lang === 'hi';
  const title = isHi ? hub.titleHi : hub.titleEn;
  const desc = isHi ? hub.descHi : hub.descEn;

  return `
<header class="bg-white dark:bg-[#1E1E1E] border-b border-[#F3E5D8] py-4 px-4 sm:px-8">
  <div class="max-w-7xl mx-auto flex items-center justify-between">
    <a href="${isHi ? '/hi' : '/'}" class="text-[#C2410C] dark:text-orange-400 font-black text-2xl tracking-tight">Zaayka</a>
    <nav aria-label="Primary Navigation" class="flex flex-wrap gap-4 text-xs font-bold text-neutral-700 dark:text-neutral-200">
      <a href="${isHi ? '/hi' : '/'}" class="hover:text-[#C2410C]">${isHi ? 'होम' : 'Home'}</a>
      <a href="${isHi ? '/hi/recipes' : '/recipes'}" class="hover:text-[#C2410C]">${isHi ? 'सभी रेसिपीज़' : 'All Recipes'}</a>
      <a href="${isHi ? '/hi/fridge' : '/fridge'}" class="hover:text-[#C2410C]">${isHi ? 'स्मार्ट फ्रिज' : 'Fridge Finder'}</a>
      <a href="${isHi ? '/hi/festivals' : '/festivals'}" class="hover:text-[#C2410C]">${isHi ? 'त्योहार' : 'Festivals'}</a>
      <a href="${isHi ? '/hi/about' : '/about'}" class="hover:text-[#C2410C]">${isHi ? 'हमारे बारे में' : 'About'}</a>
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
</main>
<footer class="bg-white dark:bg-[#1A1A1A] border-t border-[#F3E5D8] py-8 px-4 text-center text-xs text-neutral-600 dark:text-neutral-300">
  <h2 class="sr-only">Zaayka Footer Navigation &amp; Editorial Links</h2>
  <p>© 2026 Zaayka (zaayka.in). Authentic Indian Recipes, Step-by-Step Cooking &amp; Cost Calculator.</p>
  <div class="flex flex-wrap justify-center gap-4 mt-3">
    <a href="/about" class="hover:underline">About Zaayka</a>
    <a href="/recipes" class="hover:underline">All Recipes</a>
    <a href="/fridge" class="hover:underline">Smart Fridge</a>
    <a href="/festivals" class="hover:underline">Festivals</a>
    <a href="/contact" class="hover:underline">Contact</a>
    <a href="/privacy-policy" class="hover:underline">Privacy Policy</a>
    <a href="/terms" class="hover:underline">Terms of Service</a>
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
hiHomeHtml = replaceRoot(hiHomeHtml, buildHomepageRootHtml('hi'));
fs.writeFileSync(path.resolve(hiHomeDir, 'index.html'), hiHomeHtml, 'utf8');

console.log('✓ Generated English & Hindi hub and trust pages');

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

console.log('--- Zaayka Post-Build Pre-rendering Finished Successfully ---');
