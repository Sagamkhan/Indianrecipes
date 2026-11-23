/**
 * Dynamic XML Sitemap Generator for Zaayka (https://zaayka.in)
 * Run via: node scripts/generate-sitemap.js
 * Generates public/sitemap.xml adhering to Google Search Central Sitemap Protocol.
 * Standardizes 100% on canonical https://zaayka.in.
 * Strictly excludes private/admin routes (/zaayka-control-786, /admin, /api).
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Standardized Canonical Primary Domain
const BASE_URL = 'https://zaayka.in';
const TODAY = new Date().toISOString().split('T')[0];

export async function generateSitemap() {
  console.log('Generating dynamic XML sitemap for Zaayka (Canonical: https://zaayka.in)...');

  // Dynamically import recipes and festivals
  const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');
  const { INDIAN_FESTIVALS } = await import('../src/data/festivals.js');

  const urls = [];

  // 1. Core Primary Hub Pages
  const coreHubs = [
    { enPath: '', hiPath: '/hi', priority: '1.0', changefreq: 'daily' },
    { enPath: '/recipes', hiPath: '/hi/recipes', priority: '0.9', changefreq: 'daily' },
    { enPath: '/fridge', hiPath: '/hi/fridge', priority: '0.8', changefreq: 'weekly' },
    { enPath: '/festivals', hiPath: '/hi/festivals', priority: '0.8', changefreq: 'weekly' },
    { enPath: '/about', hiPath: '/hi/about', priority: '0.8', changefreq: 'monthly' },
    { enPath: '/contact', hiPath: '/hi/contact', priority: '0.8', changefreq: 'monthly' },
    { enPath: '/privacy-policy', hiPath: '/hi/privacy-policy', priority: '0.7', changefreq: 'monthly' },
    { enPath: '/terms', hiPath: '/hi/terms', priority: '0.7', changefreq: 'monthly' },
    { enPath: '/disclaimer', hiPath: '/hi/disclaimer', priority: '0.7', changefreq: 'monthly' }
  ];

  coreHubs.forEach(hub => {
    const enUrl = `${BASE_URL}${hub.enPath || '/'}`;
    const hiUrl = `${BASE_URL}${hub.hiPath}`;
    const xDefaultUrl = enUrl;
    const alternates = [
      { lang: 'en', href: enUrl },
      { lang: 'hi', href: hiUrl },
      { lang: 'x-default', href: xDefaultUrl }
    ];

    // English URL Entry
    urls.push({
      loc: enUrl,
      lastmod: TODAY,
      changefreq: hub.changefreq,
      priority: hub.priority,
      alternates
    });

    // Hindi URL Entry
    urls.push({
      loc: hiUrl,
      lastmod: TODAY,
      changefreq: hub.changefreq,
      priority: hub.priority,
      alternates
    });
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

  // 2. Published Recipe URLs (Both English & Hindi with Reciprocal Hreflang Tags)
  INITIAL_RECIPES.forEach(recipe => {
    const slug = recipe.slug || recipe.id;
    const enUrl = `${BASE_URL}/recipe/${slug}`;
    const hiUrl = `${BASE_URL}/hi/recipe/${slug}`;
    const xDefaultUrl = enUrl;
    const alternates = [
      { lang: 'en', href: enUrl },
      { lang: 'hi', href: hiUrl },
      { lang: 'x-default', href: xDefaultUrl }
    ];

    // English Recipe Entry
    urls.push({
      loc: enUrl,
      lastmod: TODAY,
      changefreq: 'weekly',
      priority: '0.9',
      alternates
    });

    // Hindi Recipe Entry
    urls.push({
      loc: hiUrl,
      lastmod: TODAY,
      changefreq: 'weekly',
      priority: '0.9',
      alternates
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

  // 5. Additional Compliance & Policy Pages
  const legalPages = [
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

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  generateSitemap().catch(err => {
    console.error('Failed to generate sitemap:', err);
    process.exit(1);
  });
}
