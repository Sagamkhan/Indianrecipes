/**
 * Dynamic XML Sitemap Generator for Zaayka (https://www.zaayka.in)
 * Run via: node scripts/generate-sitemap.js
 * Generates public/sitemap.xml adhering to Google Search Central Sitemap Protocol.
 * Standardizes 100% on canonical https://www.zaayka.in.
 * Strictly excludes private/admin routes (/zaayka-control-786, /admin, /api).
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Standardized Canonical Primary Domain
const BASE_URL = 'https://www.zaayka.in';
const TODAY = new Date().toISOString().split('T')[0];

async function generateSitemap() {
  console.log('Generating dynamic XML sitemap for Zaayka (Canonical: https://www.zaayka.in)...');

  // Dynamically import recipes and festivals
  const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');
  const { INDIAN_FESTIVALS } = await import('../src/data/festivals.js');

  const urls = [];

  // 1. Core Primary Hub Pages
  urls.push({
    loc: `${BASE_URL}/`,
    lastmod: TODAY,
    changefreq: 'daily',
    priority: '1.0',
    alternates: [
      { lang: 'en', href: `${BASE_URL}/` },
      { lang: 'hi', href: `${BASE_URL}/?lang=hi` },
      { lang: 'x-default', href: `${BASE_URL}/` }
    ]
  });

  urls.push({
    loc: `${BASE_URL}/recipes`,
    lastmod: TODAY,
    changefreq: 'daily',
    priority: '0.9',
    alternates: [
      { lang: 'en', href: `${BASE_URL}/recipes` },
      { lang: 'hi', href: `${BASE_URL}/recipes?lang=hi` },
      { lang: 'x-default', href: `${BASE_URL}/recipes` }
    ]
  });

  urls.push({
    loc: `${BASE_URL}/fridge`,
    lastmod: TODAY,
    changefreq: 'weekly',
    priority: '0.8',
    alternates: [
      { lang: 'en', href: `${BASE_URL}/fridge` },
      { lang: 'hi', href: `${BASE_URL}/fridge?lang=hi` },
      { lang: 'x-default', href: `${BASE_URL}/fridge` }
    ]
  });

  urls.push({
    loc: `${BASE_URL}/festivals`,
    lastmod: TODAY,
    changefreq: 'weekly',
    priority: '0.8',
    alternates: [
      { lang: 'en', href: `${BASE_URL}/festivals` },
      { lang: 'hi', href: `${BASE_URL}/festivals?lang=hi` },
      { lang: 'x-default', href: `${BASE_URL}/festivals` }
    ]
  });

  urls.push({
    loc: `${BASE_URL}/categories`,
    lastmod: TODAY,
    changefreq: 'weekly',
    priority: '0.8'
  });

  urls.push({
    loc: `${BASE_URL}/family-favorites`,
    lastmod: TODAY,
    changefreq: 'monthly',
    priority: '0.6'
  });

  // 2. Published Recipe URLs (With English, Hindi, and x-default Alternate Hreflang Tags)
  INITIAL_RECIPES.forEach(recipe => {
    const slug = recipe.slug || recipe.id;
    urls.push({
      loc: `${BASE_URL}/recipe/${slug}`,
      lastmod: TODAY,
      changefreq: 'weekly',
      priority: '0.9',
      alternates: [
        { lang: 'en', href: `${BASE_URL}/recipe/${slug}` },
        { lang: 'hi', href: `${BASE_URL}/recipe/${slug}?lang=hi` },
        { lang: 'x-default', href: `${BASE_URL}/recipe/${slug}` }
      ]
    });
  });

  // 3. Indian Festival Recipe Special Hubs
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
    'biryani-rice-dishes-recipes',
    'paneer-curries-recipes',
    'mithai-sweets-recipes',
    'dal-sabzi-recipes',
    'street-food-snacks-recipes',
    'south-indian-recipes',
    'north-indian-recipes',
    'mughlai-recipes',
    'gujarati-recipes',
    'maharashtrian-recipes',
    'bengali-recipes',
    'jain-satvik-recipes'
  ];
  categories.forEach(cat => {
    urls.push({
      loc: `${BASE_URL}/category/${cat}`,
      lastmod: TODAY,
      changefreq: 'weekly',
      priority: '0.8'
    });
  });

  // 5. Legal & Editorial E-E-A-T Trust Pages
  const legalPages = [
    'about',
    'contact',
    'privacy-policy',
    'terms',
    'disclaimer',
    'editorial-policy',
    'cookie-policy',
    'return-refund-policy',
    'fssai-policy',
    'dmca',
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

  // Construct XML adhering to standard schema & Google xhtml alternate link specification
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(u => {
  let xmlEntry = `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>`;
  if (u.alternates && Array.isArray(u.alternates)) {
    u.alternates.forEach(alt => {
      xmlEntry += `\n    <xhtml:link rel="alternate" hreflang="${alt.lang}" href="${alt.href}"/>`;
    });
  }
  xmlEntry += `\n  </url>`;
  return xmlEntry;
}).join('\n')}
</urlset>`;

  const outputPath = path.resolve(rootDir, 'public/sitemap.xml');
  fs.writeFileSync(outputPath, xml, 'utf8');

  console.log(`✓ Sitemap successfully generated at: ${outputPath}`);
  console.log(`✓ Total Canonical Indexed URLs: ${urls.length}`);
  console.log(`✓ All URLs standardized to: ${BASE_URL}`);
  console.log(`✓ Private/Admin routes strictly excluded`);
}

generateSitemap().catch(err => {
  console.error('Failed to generate sitemap:', err);
  process.exit(1);
});
