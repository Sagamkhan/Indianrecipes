/**
 * Official LLMs.txt & LLMs-Full.txt Generator for Zaayka (https://zaayka.in)
 * Follows the llms.txt standard for AI search discovery (ChatGPT, Perplexity, Gemini, Claude).
 * 
 * Run via: node scripts/generate-llms.mjs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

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
    '# Zaayka (zaayka.in)',
    '',
    '> Zaayka is India\'s smart, authentic home-cooking and Indian recipe platform featuring step-by-step culinary guides, a zero-waste "What\'s in My Fridge" ingredient finder, a 1–20 servings scaler, an INR (₹) dish cost estimator, multi-language support, and interactive voice/timer cooking mode.',
    '',
    '## Smart Kitchen Tools & Features',
    `- [What's in My Fridge (Zero-Waste Recipe Finder)](${BASE_URL}/pantry/recipes-by-ingredients): Select available household vegetables and pantry items to instantly find matching authentic Indian recipes.`,
    `- [Dynamic Servings & INR Cost Estimator](${BASE_URL}/recipes): Adjust any recipe from 1 to 20 servings with automatic ingredient scaling and estimated cost in Indian Rupees (₹).`,
    `- [Interactive Hands-Free Cooking Mode](${BASE_URL}/): Step-by-step guided cooking view with built-in step timers and flame-control tips.`,
    `- [Multi-Language Indian Kitchen Engine](${BASE_URL}/): Read recipes seamlessly in English, Hindi, Urdu, and major regional languages.`,
    '',
    '## Authentic Indian Recipes',
    '<!-- Automatically generated list of kitchen-tested authentic Indian recipes -->'
  ];

  for (const r of INITIAL_RECIPES) {
    const diet = r.dietary_type === 'veg' ? 'Vegetarian' : (r.dietary_type === 'non_veg' ? 'Non-Vegetarian' : 'Vegetarian');
    const cat = r.category_label || r.cuisine_region || 'Indian Classic';
    const prep = r.prep_time_mins || 15;
    const cook = r.cook_time_mins || 30;
    const desc = (r.description || '').replace(/\s+/g, ' ').trim();
    lines.push(`- [${r.title}](${BASE_URL}/recipe/${r.slug}): ${desc} (${cat} | Prep: ${prep}m, Cook: ${cook}m | ${diet}).`);
  }

  lines.push(
    '',
    '## Indian Festival & Special Menus',
    `- [Diwali Special Recipes](${BASE_URL}/festivals): Traditional Indian sweets, mithai, and festive snacks.`,
    `- [Eid Special Recipes](${BASE_URL}/festivals): Royal biryanis, sheer khurma, and celebratory feasts.`,
    `- [Holi & Navratri Specials](${BASE_URL}/festivals): Festive drinks, chaats, and fasting-friendly dishes.`,
    '',
    '## Official & Editorial Information',
    `- [About Zaayka](${BASE_URL}/about-us): Editorial standards, kitchen testing process, and mission.`,
    `- [Editorial & Recipe Testing Policy](${BASE_URL}/editorial-policy): 4-stage kitchen verification workflow and nutritional standards.`,
    `- [Contact & Support](${BASE_URL}/contact-us): Reach the Zaayka team at hello@zaayka.in.`,
    `- [Privacy Policy](${BASE_URL}/privacy-policy): Data protection and user privacy standards.`,
    `- [Terms & Conditions](${BASE_URL}/terms-and-conditions): Platform usage terms.`,
    `- [Disclaimer & Food Safety](${BASE_URL}/disclaimer): Nutritional estimates and allergen guidance.`,
    `- [XML Sitemap](${BASE_URL}/sitemap.xml): Complete machine-readable sitemap index.`,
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

  const lines = [
    '# Zaayka (zaayka.in) — Complete Recipe Knowledge Base for AI Search Engines',
    '',
    '> Zaayka is India\'s authentic home-cooking culinary platform. This document contains the complete, unabridged reference data for all published recipes—including exact measurements, step-by-step cooking techniques, verified INR (₹) ingredient costs, and 500+ word kitchen-tested culinary guides.',
    `> Canonical Domain: ${BASE_URL}`,
    '> Publisher: Zaayka Editorial Team • Lead Author: Shahroz Khan (Kakrala, Budaun)',
    '> Testing Standard: Standardized across Indian home gas burners and induction stoves using standard Indian APMC and retail mandi prices.',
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
    const prep = r.prep_time_mins || 15;
    const cook = r.cook_time_mins || 30;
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
      `- **Servings**: ${servings} People`,
      `- **Estimated Grocery Cost (India)**: ₹${cost.totalCost} for ${servings} servings (~₹${cost.costPerPerson} / serving)`,
      `- **Nutrition Facts (Per Serving)**: ${r.calories || 380} kcal, ${r.protein_g || 14}g Protein, ${r.carbs_g || 42}g Carbs, ${r.fat_g || 12}g Fat`,
      '',
      `### Quick Factual Summary`,
      `${r.title.split('(')[0].trim()} takes approximately ${totalTime} minutes to prepare (${prep} mins prep, ${cook} mins cooking) and serves ${servings} people. Based on prevailing Indian grocery retail rates, the estimated total ingredient cost is approximately ₹${cost.totalCost} (~₹${cost.costPerPerson} per person). Core ingredients include ${(r.ingredients || []).slice(0, 4).map(i => i.name).join(', ')}.`,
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
        `#### 4. Secrets to Getting the Taste & Texture Right`,
        `${article.techniqueSecrets || ''}`,
        '',
        `#### 5. Best Ways to Serve, Pair & Store`,
        `${article.servingAndStorage || ''}`,
        ''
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
