/**
 * Dynamic Sitemap Generator for Zaayka (zaayka.in)
 * Run via: node scripts/generate-sitemap.js
 * Generates public/sitemap.xml with 100% SEO-friendly clean permalinks.
 * Strictly excludes /zaayka-control-786 and /admin routes.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const BASE_URL = 'https://zaayka.in';
const TODAY = new Date().toISOString().split('T')[0];

async function generateSitemap() {
  console.log('Generating dynamic XML sitemap for Zaayka...');

  // Dynamically import initialRecipes and festivals
  const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');
  const { INDIAN_FESTIVALS } = await import('../src/data/festivals.js');

  const urls = [];

  // 1. Core Primary Pages
  urls.push({
    loc: `${BASE_URL}/`,
    lastmod: TODAY,
    changefreq: 'daily',
    priority: '1.0'
  });
  urls.push({
    loc: `${BASE_URL}/recipes`,
    lastmod: TODAY,
    changefreq: 'daily',
    priority: '0.9'
  });
  urls.push({
    loc: `${BASE_URL}/fridge`,
    lastmod: TODAY,
    changefreq: 'weekly',
    priority: '0.8'
  });
  urls.push({
    loc: `${BASE_URL}/festivals`,
    lastmod: TODAY,
    changefreq: 'weekly',
    priority: '0.8'
  });
  urls.push({
    loc: `${BASE_URL}/favorites`,
    lastmod: TODAY,
    changefreq: 'monthly',
    priority: '0.6'
  });

  // 2. Individual Recipes
  INITIAL_RECIPES.forEach(recipe => {
    const slug = recipe.slug || recipe.id;
    urls.push({
      loc: `${BASE_URL}/recipe/${slug}`,
      lastmod: TODAY,
      changefreq: 'weekly',
      priority: '0.9'
    });
  });

  // 3. Festival Hub Pages
  INDIAN_FESTIVALS.forEach(festival => {
    const slug = festival.slug || festival.id;
    urls.push({
      loc: `${BASE_URL}/festival/${slug}-special-recipes`,
      lastmod: TODAY,
      changefreq: 'weekly',
      priority: '0.8'
    });
  });

  // 4. Recipe Category Hubs
  const categories = [
    'biryani-rice-dishes',
    'paneer-curries',
    'mithai-sweets',
    'dal-sabzi',
    'street-food-snacks',
    'south-indian'
  ];
  categories.forEach(cat => {
    urls.push({
      loc: `${BASE_URL}/category/${cat}`,
      lastmod: TODAY,
      changefreq: 'weekly',
      priority: '0.8'
    });
  });

  // 5. Legal & Editorial Trust Pages (E-E-A-T)
  const legalPages = [
    'about',
    'contact',
    'privacy',
    'terms',
    'disclaimer',
    'editorial-policy',
    'copyright',
    'cookie-policy',
    'ad-disclosure',
    'sitemap'
  ];
  legalPages.forEach(page => {
    urls.push({
      loc: `${BASE_URL}/${page}`,
      lastmod: TODAY,
      changefreq: 'monthly',
      priority: '0.5'
    });
  });

  // Construct XML
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  const outputPath = path.resolve(rootDir, 'public/sitemap.xml');
  fs.writeFileSync(outputPath, xml, 'utf8');

  console.log(`✓ Sitemap successfully generated at: ${outputPath}`);
  console.log(`✓ Total Indexed URLs: ${urls.length} (Admin routes strictly excluded)`);
}

generateSitemap().catch(err => {
  console.error('Failed to generate sitemap:', err);
  process.exit(1);
});
