/**
 * Dynamic XML Sitemap Generator for Zaayka (https://www.zaayka.in)
 * Run via: node scripts/generate-sitemap.js
 *
 * Generates split sitemaps + index:
 * - sitemap-recipes.xml (English recipe URLs)
 * - sitemap-categories.xml (English category URLs)
 * - sitemap-festivals.xml (English festival URLs)
 * - sitemap-static.xml (English static/core pages)
 * - sitemap-hindi.xml (all /hi/* URLs)
 * - sitemap.xml (index)
 *
 * Standardizes on canonical https://www.zaayka.in, no query strings, only prerendered 200 pages.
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

const REDIRECT_ONLY_PATHS = new Set([
  '/categories', '/hi/categories', '/sitemap', '/hi/sitemap', '/hi/hi',
  '/family-favorites', '/hi/family-favorites', '/fridge', '/hi/fridge',
  '/pantry', '/hi/pantry', '/about-us', '/hi/about-us', '/contact', '/hi/contact',
  '/terms', '/hi/terms', '/privacy', '/hi/privacy',
  '/fssai-policy', '/hi/fssai-policy', '/dmca', '/hi/dmca',
  '/copyright', '/hi/copyright', '/ad-disclosure', '/hi/ad-disclosure',
  '/return-refund-policy', '/hi/return-refund-policy'
]);

function isLivePrerenderedUrl(url) {
  try {
    const pathname = new URL(url).pathname;
    if (REDIRECT_ONLY_PATHS.has(pathname)) return false;
    const relative = pathname === '/' ? 'index.html' : `${pathname.replace(/^\//, '')}/index.html`;
    return fs.existsSync(path.resolve(distDir, relative));
  } catch (_) {
    return false;
  }
}

function onlyLiveUrls(urls) {
  const seen = new Set();
  return urls.filter(u => {
    if (!u || !u.loc || !u.loc.startsWith(`${BASE_URL}/`) && u.loc !== BASE_URL + '/') return false;
    if (u.loc.includes('?') || u.loc.includes('#')) return false;
    if (seen.has(u.loc)) return false;
    if (!isLivePrerenderedUrl(u.loc)) return false;
    seen.add(u.loc);
    return true;
  });
}

function renderUrlset(urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(u => {
  let xmlEntry = `  <url>\n    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}`;
  if (u.alternates && Array.isArray(u.alternates)) {
    u.alternates.forEach(alt => {
      xmlEntry += `\n    <xhtml:link rel="alternate" hreflang="${alt.lang}" href="${alt.href}"/>`;
    });
  }
  xmlEntry += `\n  </url>`;
  return xmlEntry;
}).join('\n')}
</urlset>`;
}

function writeSitemap(filename, urls) {
  const live = onlyLiveUrls(urls);
  const xml = renderUrlset(live);
  const p = path.resolve(publicDir, filename);
  fs.writeFileSync(p, xml, 'utf8');
  console.log(`✓ ${filename} generated (${live.length} URLs): ${p}`);
  return live;
}

export async function generateSitemap() {
  console.log(`Generating split XML sitemaps for Zaayka (Canonical: ${BASE_URL})...`);

  const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');
  const { INDIAN_FESTIVALS } = await import('../src/data/festivals.js');

  const recipesEn = [];
  const recipesHi = []; // not used separately; all hi go to hindi sitemap
  const categoriesEn = [];
  const categoriesHi = [];
  const festivalsEn = [];
  const festivalsHi = [];
  const staticEn = [];
  const staticHi = [];

  // Core static pages
  const corePages = [
    { enPath: '', hiPath: '/hi', lastmod: '2026-11-27' },
    { enPath: '/recipes', hiPath: '/hi/recipes', lastmod: '2026-11-27' },
    { enPath: '/festivals', hiPath: '/hi/festivals', lastmod: '2026-11-25' },
    { enPath: '/pantry/recipes-by-ingredients', hiPath: '/hi/pantry/recipes-by-ingredients', lastmod: '2026-11-25' },
    { enPath: '/glossary', hiPath: '/hi/glossary', lastmod: '2026-12-06' },
    { enPath: '/about', hiPath: '/hi/about', lastmod: '2026-11-24' },
    { enPath: '/contact-us', hiPath: '/hi/contact-us', lastmod: '2026-11-20' },
    { enPath: '/editorial-policy', hiPath: '/hi/editorial-policy', lastmod: '2026-11-22' },
    { enPath: '/methodology', hiPath: '/hi/methodology', lastmod: '2026-12-03' },
    { enPath: '/privacy-policy', hiPath: '/hi/privacy-policy', lastmod: '2026-11-15' },
    { enPath: '/terms-and-conditions', hiPath: '/hi/terms-and-conditions', lastmod: '2026-11-15' },
    { enPath: '/disclaimer', hiPath: '/hi/disclaimer', lastmod: '2026-11-18' },
    { enPath: '/cookie-policy', hiPath: '/hi/cookie-policy', lastmod: '2026-12-09' },
    { enPath: '/changelog', hiPath: '/hi/changelog', lastmod: '2026-12-09' },
    { enPath: '/author/shahroz-khan', hiPath: '/hi/author/shahroz-khan', lastmod: '2026-11-24' }
  ];

  corePages.forEach(p => {
    const enUrl = `${BASE_URL}${p.enPath || '/'}`;
    const hiUrl = `${BASE_URL}${p.hiPath}`;
    const alternates = [
      { lang: 'en-IN', href: enUrl },
      { lang: 'hi-IN', href: hiUrl },
      { lang: 'x-default', href: enUrl }
    ];
    staticEn.push({ loc: enUrl, lastmod: p.lastmod, alternates });
    staticHi.push({ loc: hiUrl, lastmod: p.lastmod, alternates });
  });

  const FESTIVAL_LASTMODS = {
    'diwali': '2026-11-25', 'eid': '2026-11-22', 'holi': '2026-11-20',
    'navratri': '2026-11-26', 'navratri-durga-puja': '2026-11-26',
    'ganesh-chaturthi': '2026-11-19', 'pongal-makar-sankranti': '2026-11-18', 'onam': '2026-11-17'
  };

  INDIAN_FESTIVALS.forEach(festival => {
    const slug = festival.slug || festival.id;
    const enUrl = `${BASE_URL}/festival/${slug}-special-recipes`;
    const hiUrl = `${BASE_URL}/hi/festival/${slug}-special-recipes`;
    const alternates = [
      { lang: 'en-IN', href: enUrl },
      { lang: 'hi-IN', href: hiUrl },
      { lang: 'x-default', href: enUrl }
    ];
    const festivalLastmod = FESTIVAL_LASTMODS[slug] || '2026-11-22';
    festivalsEn.push({ loc: enUrl, lastmod: festivalLastmod, alternates });
    festivalsHi.push({ loc: hiUrl, lastmod: festivalLastmod, alternates });
  });

  const validCategories = [
    'biryani-rice-dishes-recipes', 'mithai-sweets-recipes', 'dal-sabzi-recipes',
    'south-indian-recipes', 'north-indian-recipes', 'mughlai-recipes',
    'paneer-recipes', 'vrat-fasting-recipes', 'dal-lentil-recipes',
    'street-food-chaat', 'non-veg-curries-recipes'
  ];
  const CATEGORY_LASTMODS = {
    'biryani-rice-dishes-recipes': '2026-11-26', 'mithai-sweets-recipes': '2026-11-25',
    'dal-sabzi-recipes': '2026-11-26', 'south-indian-recipes': '2026-11-23',
    'north-indian-recipes': '2026-11-25', 'mughlai-recipes': '2026-11-21',
    'paneer-recipes': '2026-11-24', 'vrat-fasting-recipes': '2026-11-26',
    'dal-lentil-recipes': '2026-11-26', 'street-food-chaat': '2026-11-22',
    'non-veg-curries-recipes': '2026-12-07'
  };

  validCategories.forEach(cat => {
    const enUrl = `${BASE_URL}/category/${cat}`;
    const hiUrl = `${BASE_URL}/hi/category/${cat}`;
    const alternates = [
      { lang: 'en-IN', href: enUrl },
      { lang: 'hi-IN', href: hiUrl },
      { lang: 'x-default', href: enUrl }
    ];
    const catLastmod = CATEGORY_LASTMODS[cat] || '2026-11-24';
    categoriesEn.push({ loc: enUrl, lastmod: catLastmod, alternates });
    categoriesHi.push({ loc: hiUrl, lastmod: catLastmod, alternates });
  });

  INITIAL_RECIPES.forEach(recipe => {
    const slug = recipe.slug || recipe.id;
    const enUrl = `${BASE_URL}/recipe/${slug}`;
    const hiUrl = `${BASE_URL}/hi/recipe/${slug}`;
    const alternates = [
      { lang: 'en-IN', href: enUrl },
      { lang: 'hi-IN', href: hiUrl },
      { lang: 'x-default', href: enUrl }
    ];
    const recipeLastmod = recipe.date_modified || recipe.date_published || '';
    recipesEn.push({ loc: enUrl, lastmod: recipeLastmod, alternates });
  });

  // Write split sitemaps
  const liveRecipes = writeSitemap('sitemap-recipes.xml', recipesEn);
  const liveCategories = writeSitemap('sitemap-categories.xml', categoriesEn);
  const liveFestivals = writeSitemap('sitemap-festivals.xml', festivalsEn);
  const liveStatic = writeSitemap('sitemap-static.xml', staticEn);

  // Hindi: combine all hi URLs
  const hindiAll = [...staticHi, ...festivalsHi, ...categoriesHi];
  // add hi recipes
  INITIAL_RECIPES.forEach(recipe => {
    const slug = recipe.slug || recipe.id;
    const enUrl = `${BASE_URL}/recipe/${slug}`;
    const hiUrl = `${BASE_URL}/hi/recipe/${slug}`;
    const alternates = [
      { lang: 'en-IN', href: enUrl },
      { lang: 'hi-IN', href: hiUrl },
      { lang: 'x-default', href: enUrl }
    ];
    const recipeLastmod = recipe.date_modified || recipe.date_published || '';
    hindiAll.push({ loc: hiUrl, lastmod: recipeLastmod, alternates });
  });
  const liveHindi = writeSitemap('sitemap-hindi.xml', hindiAll);

  // Index
  const maxLastmod = (urls) => urls.reduce((max, u) => (u.lastmod && u.lastmod > max ? u.lastmod : max), '');
  const files = [
    { name: 'sitemap-recipes.xml', urls: liveRecipes },
    { name: 'sitemap-categories.xml', urls: liveCategories },
    { name: 'sitemap-festivals.xml', urls: liveFestivals },
    { name: 'sitemap-static.xml', urls: liveStatic },
    { name: 'sitemap-hindi.xml', urls: liveHindi },
  ];
  const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${files.map(f => `  <sitemap>
    <loc>${BASE_URL}/${f.name}</loc>${maxLastmod(f.urls) ? `\n    <lastmod>${maxLastmod(f.urls)}</lastmod>` : ''}
  </sitemap>`).join('\n')}
</sitemapindex>`;
  const indexPath = path.resolve(publicDir, 'sitemap.xml');
  fs.writeFileSync(indexPath, indexXml, 'utf8');
  console.log(`✓ sitemap.xml (Index) generated: ${indexPath}`);

  if (fs.existsSync(distDir)) {
    for (const f of [...files.map(x => x.name), 'sitemap.xml']) {
      const src = path.resolve(publicDir, f);
      const dst = path.resolve(distDir, f);
      if (fs.existsSync(src)) fs.copyFileSync(src, dst);
    }
    console.log('✓ Synced all sitemaps to dist/');
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  generateSitemap().catch(err => {
    console.error('Failed to generate sitemaps:', err);
    process.exit(1);
  });
}
