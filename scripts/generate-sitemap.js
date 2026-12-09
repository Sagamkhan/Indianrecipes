/**
 * Dynamic XML Sitemap Generator for Zaayka (https://www.zaayka.in)
 * Run via: node scripts/generate-sitemap.js
 * 
 * Generates:
 * 1. public/sitemap.xml (Sitemap Index pointing to sitemap-pages.xml and sitemap-posts.xml)
 * 2. public/sitemap-pages.xml (All static, legal, tool, festival, and category pages)
 * 3. public/sitemap-posts.xml (All recipe posts with priority 0.9 and weekly changefreq)
 * 
 * Standardizes 100% on canonical https://www.zaayka.in.
 * Strictly excludes private/admin routes (/zaayka-control-786, /admin, /api) and 301-redirected aliases.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.resolve(rootDir, 'public');
const distDir = path.resolve(rootDir, 'dist');

// Standardized Canonical Primary Domain (Matches Vercel Primary Domain https://www.zaayka.in)
const BASE_URL = 'https://www.zaayka.in';

// Guard: never emit a URL unless its prerendered 200 HTML page exists in dist/,
// and never emit a known 301/alias path. This keeps Search Console free of
// "Page with redirect" and "Not found (404)" entries from the sitemap itself.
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
    if (!u || !u.loc || !u.loc.startsWith(`${BASE_URL}/`)) return false;
    if (u.loc.includes('?') || u.loc.includes('#') || u.loc.includes('//recipe/')) return false;
    if (seen.has(u.loc)) return false;
    if (!isLivePrerenderedUrl(u.loc)) return false;
    seen.add(u.loc);
    return true;
  });
}

export async function generateSitemap() {
  console.log(`Generating dynamic XML sitemaps for Zaayka (Canonical: ${BASE_URL})...`);

  // Dynamically import recipes and festivals
  const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');
  const { INDIAN_FESTIVALS } = await import('../src/data/festivals.js');

  // -------------------------------------------------------------------------
  // 1. GENERATE sitemap-pages.xml (100% Verified Live HTTP 200 OK Pages)
  // -------------------------------------------------------------------------
  const pageUrls = [];

  // Core Static Pages (English & Hindi Pairs — exact canonical URLs only)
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

    pageUrls.push({
      loc: enUrl,
      lastmod: p.lastmod,
      alternates
    });

    pageUrls.push({
      loc: hiUrl,
      lastmod: p.lastmod,
      alternates
    });
  });

  const FESTIVAL_LASTMODS = {
    'diwali': '2026-11-25',
    'eid': '2026-11-22',
    'holi': '2026-11-20',
    'navratri': '2026-11-26',
    'navratri-durga-puja': '2026-11-26',
    'ganesh-chaturthi': '2026-11-19',
    'pongal-makar-sankranti': '2026-11-18',
    'onam': '2026-11-17'
  };

  // Active Festival Special Hubs (Verified 7 Festivals in English & Hindi)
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
    pageUrls.push({
      loc: enUrl,
      lastmod: festivalLastmod,
      alternates
    });
    pageUrls.push({
      loc: hiUrl,
      lastmod: festivalLastmod,
      alternates
    });
  });

  // Active Recipe Category Hubs (Strictly the Valid Pre-rendered Categories in English & Hindi)
  const validCategories = [
    'biryani-rice-dishes-recipes',
    'mithai-sweets-recipes',
    'dal-sabzi-recipes',
    'south-indian-recipes',
    'north-indian-recipes',
    'mughlai-recipes',
    'paneer-recipes',
    'vrat-fasting-recipes',
    'dal-lentil-recipes',
    'street-food-chaat',
    'non-veg-curries-recipes'
  ];

  const CATEGORY_LASTMODS = {
    'biryani-rice-dishes-recipes': '2026-11-26',
    'mithai-sweets-recipes': '2026-11-25',
    'dal-sabzi-recipes': '2026-11-26',
    'south-indian-recipes': '2026-11-23',
    'north-indian-recipes': '2026-11-25',
    'mughlai-recipes': '2026-11-21',
    'paneer-recipes': '2026-11-24',
    'vrat-fasting-recipes': '2026-11-26',
    'dal-lentil-recipes': '2026-11-26',
    'street-food-chaat': '2026-11-22',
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
    pageUrls.push({
      loc: enUrl,
      lastmod: catLastmod,
      alternates
    });

    pageUrls.push({
      loc: hiUrl,
      lastmod: catLastmod,
      alternates
    });
  });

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

  const livePageUrls = onlyLiveUrls(pageUrls);
  const pagesXml = renderUrlset(livePageUrls);
  const pagesXmlPath = path.resolve(publicDir, 'sitemap-pages.xml');
  fs.writeFileSync(pagesXmlPath, pagesXml, 'utf8');
  console.log(`✓ sitemap-pages.xml generated (${livePageUrls.length} URLs; ${pageUrls.length - livePageUrls.length} excluded): ${pagesXmlPath}`);

  // -------------------------------------------------------------------------
  // 2. GENERATE sitemap-posts.xml (Recipe Posts)
  // -------------------------------------------------------------------------
  const postUrls = [];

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

    // English Recipe Entry
    postUrls.push({
      loc: enUrl,
      lastmod: recipeLastmod,
      alternates
    });

    // Hindi Recipe Entry
    postUrls.push({
      loc: hiUrl,
      lastmod: recipeLastmod,
      alternates
    });
  });

  const livePostUrls = onlyLiveUrls(postUrls);
  const postsXml = renderUrlset(livePostUrls);
  const postsXmlPath = path.resolve(publicDir, 'sitemap-posts.xml');
  fs.writeFileSync(postsXmlPath, postsXml, 'utf8');
  console.log(`✓ sitemap-posts.xml generated (${livePostUrls.length} URLs; ${postUrls.length - livePostUrls.length} excluded): ${postsXmlPath}`);

  // -------------------------------------------------------------------------
  // 3. GENERATE sitemap.xml (Sitemap Index)
  // -------------------------------------------------------------------------
  // Index lastmods derive from content dates in each sitemap (never the build date).
  const maxLastmod = (urls) => urls.reduce((max, u) => (u.lastmod && u.lastmod > max ? u.lastmod : max), '');
  const pagesLastmod = maxLastmod(livePageUrls);
  const postsLastmod = maxLastmod(livePostUrls);
  const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${BASE_URL}/sitemap-pages.xml</loc>${pagesLastmod ? `
    <lastmod>${pagesLastmod}</lastmod>` : ''}
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-posts.xml</loc>${postsLastmod ? `
    <lastmod>${postsLastmod}</lastmod>` : ''}
  </sitemap>
</sitemapindex>`;

  const indexXmlPath = path.resolve(publicDir, 'sitemap.xml');
  fs.writeFileSync(indexXmlPath, indexXml, 'utf8');
  console.log(`✓ sitemap.xml (Index) generated: ${indexXmlPath}`);

  // -------------------------------------------------------------------------
  // 4. SYNC TO dist/ IF dist/ EXISTS
  // -------------------------------------------------------------------------
  if (fs.existsSync(distDir)) {
    fs.copyFileSync(pagesXmlPath, path.resolve(distDir, 'sitemap-pages.xml'));
    fs.copyFileSync(postsXmlPath, path.resolve(distDir, 'sitemap-posts.xml'));
    fs.copyFileSync(indexXmlPath, path.resolve(distDir, 'sitemap.xml'));
    console.log('✓ Synced sitemap.xml, sitemap-pages.xml, sitemap-posts.xml to dist/');
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  generateSitemap().catch(err => {
    console.error('Failed to generate sitemaps:', err);
    process.exit(1);
  });
}
