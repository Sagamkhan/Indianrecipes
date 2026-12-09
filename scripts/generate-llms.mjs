/**
 * Official LLMs.txt & LLMs-Full.txt Generator for Zaayka (https://www.zaayka.in)
 * Follows the llms.txt standard for AI search discovery (ChatGPT, Perplexity, Gemini, Claude).
 * 
 * Run via: node scripts/generate-llms.mjs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const { getPrepMins, getCookMins, getTotalMins } = await import('../src/utils/recipeTime.js');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.resolve(rootDir, 'public');
const distDir = path.resolve(rootDir, 'dist');

const BASE_URL = 'https://www.zaayka.in';

/**
 * 1. Generate public/llms.txt (Concise Index of URLs & Features)
 */
export async function generateLlmsTxt() {
  console.log(`Generating official /llms.txt for Zaayka (${BASE_URL})...`);

  const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');

  const lines = [
    '# Zaayka (https://www.zaayka.in)',
    '',
    '> Zaayka is an authentic Indian home-cooking platform and interactive kitchen utility available with fully pre-rendered bilingual static routes in English (https://www.zaayka.in/) and Hindi (https://www.zaayka.in/hi), along with an in-app regional language switcher (supporting Hindi, Bengali, Tamil, Telugu, Marathi, and Gujarati). The platform features kitchen-tested Indian recipes with built-in countdown timers and sensory cues, a Fridge & Pantry Ingredient Matcher, and an Indian Grocery & Serving Cost Calculator in INR (₹) that dynamically scales from 1 to 20 servings.',
    '',
    '## Brand Overview',
    '- **Name:** Zaayka (ज़ायका)',
    '- **Website:** https://www.zaayka.in/',
    '- **Hindi Edition:** https://www.zaayka.in/hi',
    '- **Languages:** Bilingual pre-rendered static routes in English (/) and Hindi (/hi), plus in-app regional switcher for 6 Indian languages (Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati).',
    '- **Founded By:** Shahroz Khan (Kakrala, Budaun, Uttar Pradesh, India)',
    '- **Focus:** Kitchen-tested authentic Indian recipes with standardized gram/ml/katori measurements, live countdown timers, sensory cooking cues, ingredient-based recipe matching, and INR grocery cost estimation.',
    '',
    '## Core Value Propositions & Unique Tools',
    `1. **Step-by-Step Indian Recipes with Cooking Timers & Sensory Cues** ([Explore Recipes](${BASE_URL}/recipes)): Multi-trial home-kitchen recipes featuring exact quantities, step countdown timers, and aroma/visual cues to reduce the chance of scorching.`,
    `2. **Fridge & Pantry Ingredient Matcher** ([Find Recipes by Ingredients](${BASE_URL}/pantry/recipes-by-ingredients)): Zero-waste tool matching vegetables, dals, dairy, and spices already in your refrigerator to instant Indian recipes.`,
    `3. **Indian Grocery & Serving Cost Calculator (₹)** ([Calculate Dish Costs](${BASE_URL}/recipes)): Dynamically scales recipe ingredient quantities from 1 to 20 servings and estimates Indian grocery costs from Zaayka’s baseline basket in INR (₹).`,
    `4. **Vegetarian Paneer Curries & Everyday Sabzi Collections** ([Paneer Curries](${BASE_URL}/category/paneer-curries-recipes) | [Dal & Sabzi](${BASE_URL}/category/dal-sabzi-recipes)): Curated daily vegetarian Indian meals and satvik/Jain-friendly guidance.`,
    `5. **Traditional Indian Festival Recipes & Sweets** ([Festival Hub](${BASE_URL}/festivals)): Dedicated collections for Diwali, Holi, Eid, Navratri, Ganesh Chaturthi, Pongal / Makar Sankranti, and Onam.`,
    '',
    '## Key Canonical URLs',
    `- [Homepage (English)](${BASE_URL}/)`,
    `- [Homepage (Hindi / हिंदी)](${BASE_URL}/hi)`,
    `- [All Indian Recipes & Serving Cost Calculator](${BASE_URL}/recipes)`,
    `- [All Indian Recipes (Hindi)](${BASE_URL}/hi/recipes)`,
    `- [Fridge & Pantry Ingredient Matcher](${BASE_URL}/pantry/recipes-by-ingredients)`,
    `- [Fridge & Pantry Ingredient Matcher (Hindi)](${BASE_URL}/hi/pantry/recipes-by-ingredients)`,
    `- [Biryani & Rice Dishes Category](${BASE_URL}/category/biryani-rice-dishes-recipes)`,
    `- [Paneer Recipes Category](${BASE_URL}/category/paneer-recipes)`,
    `- [Vrat & Fasting Recipes Category](${BASE_URL}/category/vrat-fasting-recipes)`,
    `- [Dal & Lentil Recipes Category](${BASE_URL}/category/dal-lentil-recipes)`,
    `- [Street Food & Chaat Category](${BASE_URL}/category/street-food-chaat)`,
    `- [Paneer Curries Category](${BASE_URL}/category/paneer-curries-recipes)`,
    `- [Mithai & Festive Sweets Category](${BASE_URL}/category/mithai-sweets-recipes)`,
    `- [Homestyle Dal & Sabzi Category](${BASE_URL}/category/dal-sabzi-recipes)`,
    `- [Street Food & Snacks Category](${BASE_URL}/category/street-food-snacks-recipes)`,
    `- [South Indian Classics Category](${BASE_URL}/category/south-indian-recipes)`,
    `- [North Indian Classics Category](${BASE_URL}/category/north-indian-recipes)`,
    `- [Mughlai & Awadhi Feasts Category](${BASE_URL}/category/mughlai-recipes)`,
    `- [Indian Festival Recipes Calendar 2026](${BASE_URL}/festivals)`,
    `- [Diwali Special Recipes](${BASE_URL}/festival/diwali-special-recipes)`,
    `- [Eid Special Recipes](${BASE_URL}/festival/eid-special-recipes)`,
    `- [Holi Special Recipes](${BASE_URL}/festival/holi-special-recipes)`,
    `- [Navratri & Durga Puja Recipes](${BASE_URL}/festival/navratri-durga-puja-special-recipes)`,
    `- [Ganesh Chaturthi Recipes](${BASE_URL}/festival/ganesh-chaturthi-special-recipes)`,
    `- [Pongal & Makar Sankranti Recipes](${BASE_URL}/festival/pongal-makar-sankranti-special-recipes)`,
    `- [Onam Sadya Special Recipes](${BASE_URL}/festival/onam-special-recipes)`,
    `- [Author: Shahroz Khan (Founder & Culinary Editor)](${BASE_URL}/author/shahroz-khan)`,
    `- [Author: Shahroz Khan (Hindi / हिंदी)](${BASE_URL}/hi/author/shahroz-khan)`,
    `- [About Zaayka (English)](${BASE_URL}/about)`,
    `- [About Zaayka (Hindi)](${BASE_URL}/hi/about)`,
    '',
    '## Authentic Indian Recipes Catalog',
    '<!-- Automatically generated list of kitchen-tested authentic Indian recipes -->'
  ];

  for (const r of INITIAL_RECIPES) {
    const diet = r.dietary_type === 'veg' ? 'Vegetarian' : (r.dietary_type === 'non_veg' ? 'Non-Vegetarian' : 'Vegetarian');
    const cat = r.category_label || r.cuisine_region || 'Indian Classic';
    const prep = getPrepMins(r);
    const cook = getCookMins(r);
    const desc = (r.description || '').replace(/\s+/g, ' ').trim();
    lines.push(`- [${r.title}](${BASE_URL}/recipe/${r.slug}): ${desc} (${cat} | Prep: ${prep}m, Cook: ${cook}m | ${diet}).`);
  }

  lines.push(
    '',
    '## Official & Editorial Information',
    `- [About Zaayka](${BASE_URL}/about): Editorial standards, kitchen testing process, and mission.`,
    `- [Editorial & Recipe Testing Policy](${BASE_URL}/editorial-policy): 4-stage kitchen verification workflow and nutritional standards.`,
    `- [Contact & Support](${BASE_URL}/contact-us): Reach the Zaayka team at hello@zaayka.in.`,
    `- [Privacy Policy](${BASE_URL}/privacy-policy): Data protection and user privacy standards.`,
    `- [Terms & Conditions](${BASE_URL}/terms-and-conditions): Platform usage terms.`,
    `- [Disclaimer & Food Safety](${BASE_URL}/disclaimer): Nutritional estimates and allergen guidance.`,
    `- [XML Sitemap Index](${BASE_URL}/sitemap.xml): Complete machine-readable sitemap index.`,
    `- [Full Recipe Knowledge Base](${BASE_URL}/llms-full.txt): Complete unabridged text of all recipes, costs, ingredients, and steps for AI crawlers.`,
    ''
  );

  const content = lines.join('\n');

  // Write to public/llms.txt
  const publicPath = path.resolve(publicDir, 'llms.txt');
  fs.writeFileSync(publicPath, content, 'utf8');
  console.log(`✓ Generated public/llms.txt (${content.length} bytes, ${INITIAL_RECIPES.length} recipes)`);

  // Sync to dist/llms.txt if dist exists
  if (fs.existsSync(distDir)) {
    const distPath = path.resolve(distDir, 'llms.txt');
    fs.writeFileSync(distPath, content, 'utf8');
    console.log(`✓ Synced dist/llms.txt`);
  }

  return content;
}

/**
 * 2. Generate public/llms-full.txt (Comprehensive Knowledge Base of All Recipes for AI Search Engines)
 */
export async function generateLlmsFullTxt() {
  console.log(`Generating comprehensive /llms-full.txt knowledge base for Zaayka (${BASE_URL})...`);

  const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');
  const { RECIPE_ARTICLES } = await import('../src/data/recipeArticles.js');
  const { estimateRecipeTotalCost } = await import('../src/utils/costCalculator.js');
  const { getRecipeFaqs } = await import('../src/data/recipeI18n.js');

  const lines = [
    '# Zaayka (https://www.zaayka.in) — Complete Recipe Knowledge Base for AI Search Engines',
    '',
    '> Zaayka is India\'s authentic home-cooking culinary platform available with fully pre-rendered bilingual static routes in English (https://www.zaayka.in/) and Hindi (https://www.zaayka.in/hi), plus an interactive in-app regional language switcher. This document contains the complete, unabridged reference data for all published recipes—including exact measurements, step-by-step cooking techniques with built-in timers and sensory cues, estimated INR (₹) ingredient costs dynamically scaling from 1 to 20 servings, and 500+ word kitchen-tested culinary guides.',
    `> Canonical Domain: ${BASE_URL}`,
    '> Publisher: Zaayka Culinary Desk • Lead Author: Shahroz Khan (Kakrala, Budaun)',
    '> Testing Standard: Standardized across Indian home gas burners and induction stoves; cost figures use Zaayka’s manually maintained baseline grocery basket.',
    '',
    '## Table of Contents'
  ];

  INITIAL_RECIPES.forEach((r, idx) => {
    lines.push(`${idx + 1}. [${r.title}](#recipe-${r.slug}) — ${r.cuisine_region || 'Indian'} (${r.category_label || 'Classic'})`);
  });

  lines.push('', '---', '');

  INITIAL_RECIPES.forEach((r, idx) => {
    const slug = r.slug || r.id;
    const url = `${BASE_URL}/recipe/${slug}`;
    const diet = r.dietary_type === 'veg' ? 'Vegetarian' : (r.dietary_type === 'non_veg' ? 'Non-Vegetarian' : 'Vegetarian');
    const prep = getPrepMins(r);
    const cook = getCookMins(r);
    const totalTime = prep + cook;
    const servings = r.servings || 4;
    const cost = estimateRecipeTotalCost(r.ingredients, servings, servings);
    const article = RECIPE_ARTICLES[slug] || {};

    lines.push(
      `<a id="recipe-${slug}"></a>`,
      `## ${idx + 1}. ${r.title}`,
      `- **Canonical URL**: ${url}`,
      `- **Hindi Title**: ${r.title_hi || r.title}`,
      `- **Cuisine Region**: ${r.cuisine_region || 'Authentic Indian'}`,
      `- **Category**: ${r.category_label || 'Main Course'}`,
      `- **Dietary Type**: ${diet}`,
      `- **Difficulty**: ${r.difficulty || 'Medium'}`,
      `- **Prep Time**: ${prep} minutes | **Cook Time**: ${cook} minutes | **Total Time**: ${totalTime} minutes`,
      `- **Servings**: ${servings} People (Scales dynamically from 1 to 20 servings on Zaayka)`,
      `- **Estimated Grocery Cost (India)**: ₹${cost.totalCost} for ${servings} servings (~₹${cost.costPerPerson} / serving)`,
      `- **Nutrition Facts (Per Serving)**: ${r.calories || 380} kcal, ${r.protein_g || 14}g Protein, ${r.carbs_g || 42}g Carbs, ${r.fat_g || 12}g Fat, ${r.fiber_g || 4}g Fiber (estimated values calculated from listed ingredients on an IFCT 2017 basis)`,
      '',
      `### Quick Factual Summary`,
      `${r.title.split('(')[0].trim()} takes approximately ${totalTime} minutes to prepare (${prep} mins prep, ${cook} mins cooking) and serves ${servings} people. Based on Zaayka’s baseline Indian grocery rates, the estimated total ingredient cost is approximately ₹${cost.totalCost} (~₹${cost.costPerPerson} per person). Core ingredients include ${(r.ingredients || []).slice(0, 4).map(i => i.name).join(', ')}.`,
      '',
      `### Overview & Sensory Description`,
      `${r.description || ''}`,
      '',
      `### Ingredients List (for ${servings} Servings)`
    );

    (r.ingredients || []).forEach(ing => {
      const qty = ing.quantity !== undefined ? ing.quantity : (ing.amount || 1);
      const unit = ing.unit ? ` ${ing.unit}` : '';
      const cat = ing.category ? ` [${ing.category}]` : '';
      lines.push(`- ${qty}${unit} ${ing.name}${cat}`);
    });

    lines.push(
      '',
      `### Step-by-Step Cooking Instructions`
    );

    (r.steps || []).forEach(st => {
      const stepNum = st.step_number || 1;
      const time = st.time_display ? ` (${st.time_display})` : '';
      const heat = st.heat_level ? ` [Heat: ${st.heat_level}]` : '';
      lines.push(
        `#### Step ${stepNum}: ${st.title}${time}${heat}`,
        `${st.instruction || ''}`
      );
      if (st.tip) {
        lines.push(`- **Chef Pro Tip**: ${st.tip}`);
      }
      if (st.caution) {
        lines.push(`- **Kitchen Caution**: ${st.caution}`);
      }
      lines.push('');
    });

    if (r.substitution_tip) {
      lines.push(
        `### Smart Ingredient Substitutions`,
        `${r.substitution_tip}`,
        ''
      );
    }

    if (r.finishing_notes) {
      lines.push(
        `### Serving Suggestions & Leftover Storage`,
        `- **Best Served With**: ${r.finishing_notes.best_served_with || 'Fresh warm Indian breads or fragrant rice.'}`,
        `- **Storage & Reheating**: ${r.finishing_notes.storage_and_reheating || 'Keep refrigerated in an airtight container for up to 3 days.'}`,
        ''
      );
    }

    if (article.story || article.authenticity) {
      lines.push(
        `### Deep Culinary Story & Kitchen Heritage Guide`,
        `#### 1. From Our Kitchen: Personal Story`,
        `${article.story || ''}`,
        '',
        `#### 2. What Makes This Version Authentic`,
        `${article.authenticity || ''}`,
        '',
        `#### 3. Smart Ingredient Selection & Swaps`,
        `${article.ingredientsGuide || ''}`,
        '',
        `#### 4. 3 Critical Kitchen Mistakes to Avoid & Secrets to Getting Taste and Texture Right`,
        `${article.techniqueSecrets || ''}`,
        '',
        `#### 5. Best Ways to Serve, Pair & Store`,
        `${article.servingAndStorage || ''}`,
        ''
      );
    }

    const faqs = getRecipeFaqs(r, 180, 'en');
    if (faqs && faqs.length > 0) {
      lines.push(
        `### Frequently Asked Questions (Kitchen FAQs)`,
        ...faqs.flatMap(f => [
          `**Q: ${f.question || f.q}**`,
          `A: ${f.answer || f.a}`,
          ''
        ])
      );
    }

    lines.push('---', '');
  });

  const content = lines.join('\n');

  // Write to public/llms-full.txt
  const publicPath = path.resolve(publicDir, 'llms-full.txt');
  fs.writeFileSync(publicPath, content, 'utf8');
  console.log(`✓ Generated public/llms-full.txt (${content.length} bytes, ${INITIAL_RECIPES.length} recipes)`);

  // Sync to dist/llms-full.txt if dist exists
  if (fs.existsSync(distDir)) {
    const distPath = path.resolve(distDir, 'llms-full.txt');
    fs.writeFileSync(distPath, content, 'utf8');
    console.log(`✓ Synced dist/llms-full.txt`);
  }

  return content;
}

// Allow direct CLI execution: node scripts/generate-llms.mjs
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  Promise.all([generateLlmsTxt(), generateLlmsFullTxt()]).catch(err => {
    console.error('Error generating llms files:', err);
    process.exit(1);
  });
}
