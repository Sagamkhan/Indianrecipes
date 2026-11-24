/**
 * Official LLMs.txt Generator for Zaayka (https://zaayka.in)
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

const BASE_URL = 'https://zaayka.in';

export async function generateLlmsTxt() {
  console.log('Generating official /llms.txt for Zaayka (https://zaayka.in)...');

  const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');

  const lines = [
    '# Zaayka (zaayka.in)',
    '',
    '> Zaayka is India\'s smart, authentic home-cooking and Indian recipe platform featuring step-by-step culinary guides, a zero-waste "What\'s in My Fridge" ingredient finder, a 1–20 servings scaler, an INR (₹) dish cost estimator, multi-language support, and interactive voice/timer cooking mode.',
    '',
    '## Smart Kitchen Tools & Features',
    `- [What's in My Fridge (Zero-Waste Recipe Finder)](${BASE_URL}/fridge): Select available household vegetables and pantry items to instantly find matching authentic Indian recipes.`,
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
    ''
  );

  const content = lines.join('\n');

  // Write to public/llms.txt
  const publicPath = path.resolve(publicDir, 'llms.txt');
  fs.writeFileSync(publicPath, content, 'utf8');
  console.log(`✓ Generated public/llms.txt (${content.length} bytes, ${INITIAL_RECIPES.length} recipes)`);

  // Sync to dist/llms.txt if dist directory exists
  if (fs.existsSync(distDir)) {
    const distPath = path.resolve(distDir, 'llms.txt');
    fs.writeFileSync(distPath, content, 'utf8');
    console.log(`✓ Synced dist/llms.txt`);
  }

  return content;
}

// Allow direct CLI execution: node scripts/generate-llms.mjs
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateLlmsTxt().catch(err => {
    console.error('Error generating llms.txt:', err);
    process.exit(1);
  });
}
