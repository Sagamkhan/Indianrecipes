#!/usr/bin/env node
/**
 * SEO health audit for Zaayka.
 *
 * Local mode (default):
 *   - scans every prerendered dist/**.html page
 *   - checks title/description (missing, duplicate, length)
 *   - checks exactly one <h1>, canonical, hreflang, OG/Twitter tags
 *   - parses every JSON-LD block (zero tolerance for syntax errors)
 *   - validates Recipe/BreadcrumbList/FAQPage schema coverage
 *   - cross-checks that every URL in public/sitemap*.xml has a built page
 *
 * Live mode (--live):
 *   - fetches the live sitemap index + child sitemaps from www.zaayka.in
 *   - checks every URL for HTTP 200 (no 404/5xx) and unexpected redirects
 *
 * Usage:
 *   node scripts/seo-audit.mjs            # local dist audit
 *   node scripts/seo-audit.mjs --live     # live sitemap URL audit (needs network)
 *
 * Exit code 1 when errors are found, so CI can fail clearly.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');
const SITE = 'https://www.zaayka.in';
const live = process.argv.includes('--live');
const MAX_LIST = Number(process.env.SEO_AUDIT_MAX || 12);

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function routeFor(file) {
  const rel = path.relative(distDir, file).split(path.sep).join('/');
  if (rel === 'index.html') return '/';
  return '/' + rel.replace(/\/index\.html$/, '').replace(/index\.html$/, '').replace(/\/$/, '');
}

function decodeEntities(s = '') {
  return s
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, ' ');
}

function tagAttr(tag, name) {
  const m = tag.match(new RegExp(`${name}=["']([^"']*)["']`, 'i'));
  return m ? decodeEntities(m[1]) : '';
}

function metaContent(html, name, attr = 'name') {
  const re = new RegExp(`<meta\\s+[^>]*${attr}=["']${name}["'][^>]*>`, 'i');
  const tag = (html.match(re) || [])[0];
  return tag ? tagAttr(tag, 'content') : '';
}

function links(html, relName) {
  const out = [];
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
    const tag = m[0];
    if (tagAttr(tag, 'rel').toLowerCase() === relName) out.push(tag);
  }
  return out;
}

function collectJsonLd(html) {
  const nodes = [];
  const bad = [];
  for (const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    const raw = m[1].trim();
    if (!raw) continue;
    try {
      const push = (v) => {
        if (Array.isArray(v)) v.forEach(push);
        else if (v && typeof v === 'object') { nodes.push(v); if (Array.isArray(v['@graph'])) v['@graph'].forEach(push); }
      };
      push(JSON.parse(raw));
    } catch (e) {
      bad.push(e.message.slice(0, 120));
    }
  }
  return { nodes, bad };
}

function typeOf(node) {
  const t = node && node['@type'];
  return Array.isArray(t) ? t.join(',') : String(t || '');
}

function sitemapUrls() {
  const files = fs.readdirSync(path.join(rootDir, 'public')).filter((f) => /^sitemap.*\.xml$/.test(f));
  const pages = new Set();
  for (const f of files) {
    const xml = fs.readFileSync(path.join(rootDir, 'public', f), 'utf8');
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const url = m[1].trim();
      if (!url.endsWith('.xml')) pages.add(url);
    }
  }
  return pages;
}

function localAudit() {
  if (!fs.existsSync(distDir)) {
    err('dist/ is missing - run pnpm build first');
    return;
  }
  const files = walk(distDir);
  const sitemap = sitemapUrls();
  const titles = new Map();
  const descs = new Map();
  let checked = 0;

  for (const file of files) {
    const route = routeFor(file);
    const html = fs.readFileSync(file, 'utf8');
    const robots = metaContent(html, 'robots').toLowerCase();
    if (robots.includes('noindex')) continue;
    checked += 1;

    const title = decodeEntities((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '').trim();
    const desc = metaContent(html, 'description').trim();
    const canonical = links(html, 'canonical').map((t) => tagAttr(t, 'href'))[0] || '';
    const hreflangs = links(html, 'alternate').filter((t) => tagAttr(t, 'hreflang')).map((t) => ({
      lang: tagAttr(t, 'hreflang').toLowerCase(), href: tagAttr(t, 'href'),
    }));
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;

    if (!title) err(`${route}: missing <title>`);
    else {
      if (title.length > 65) warn(`${route}: title ${title.length} chars (>65): ${title}`);
      if (title.length < 20) warn(`${route}: title too short (${title.length}): ${title}`);
      titles.set(title, [...(titles.get(title) || []), route]);
    }
    if (!desc) err(`${route}: missing meta description`);
    else {
      if (desc.length < 100 || desc.length > 165) warn(`${route}: description ${desc.length} chars (want 100-165)`);
      descs.set(desc, [...(descs.get(desc) || []), route]);
    }
    if (h1Count !== 1) err(`${route}: expected exactly 1 <h1>, found ${h1Count}`);
    if (!canonical) err(`${route}: missing canonical`);
    else if (sitemap.has(SITE + route) && canonical.replace(/\/$/, '') !== (SITE + route).replace(/\/$/, '')) {
      err(`${route}: canonical mismatch (${canonical})`);
    }
    if (sitemap.has(SITE + route)) {
      if (!hreflangs.some((h) => h.lang.startsWith('en'))) warn(`${route}: missing en hreflang`);
      if (!hreflangs.some((h) => h.lang.startsWith('hi'))) warn(`${route}: missing hi hreflang`);
      if (!hreflangs.some((h) => h.lang === 'x-default')) warn(`${route}: missing x-default hreflang`);
    }
    if (!metaContent(html, 'og:title', 'property')) warn(`${route}: missing og:title`);
    if (!metaContent(html, 'og:image', 'property')) warn(`${route}: missing og:image`);
    if (!metaContent(html, 'twitter:card')) warn(`${route}: missing twitter:card`);

    const { nodes, bad } = collectJsonLd(html);
    for (const b of bad) err(`${route}: invalid JSON-LD (${b})`);
    const types = nodes.map(typeOf);
    const recipe = nodes.find((n) => typeOf(n).split(',').includes('Recipe'));
    const isRecipe = /^\/(hi\/)?recipe\//.test(route);
    if (isRecipe) {
      if (!recipe) err(`${route}: recipe page without Recipe JSON-LD`);
      else {
        const req = ['name', 'image', 'author', 'datePublished', 'prepTime', 'cookTime', 'totalTime', 'recipeYield', 'recipeCategory', 'recipeCuisine', 'keywords', 'recipeIngredient', 'recipeInstructions'];
        for (const k of req) {
          const v = recipe[k];
          if (v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length)) warn(`${route}: Recipe schema missing ${k}`);
        }
        if (!Array.isArray(recipe.image)) warn(`${route}: Recipe.image is not an array`);
        if (!recipe.nutrition) warn(`${route}: Recipe schema missing nutrition`);
      }
    }
    if (/^\/(hi\/)?(recipe|category|festival)\//.test(route) && !types.includes('BreadcrumbList')) {
      warn(`${route}: missing BreadcrumbList JSON-LD`);
    }
    if (/faq/i.test(html) && !types.includes('FAQPage')) warn(`${route}: FAQ content but no FAQPage JSON-LD`);
    void types;
  }

  for (const [title, routes] of titles) if (routes.length > 1) err(`duplicate <title> on ${routes.length} pages: ${title}`);
  for (const [desc, routes] of descs) if (routes.length > 1) err(`duplicate meta description on ${routes.length} pages: ${desc.slice(0, 80)}...`);

  // every sitemap URL must have a prerendered page
  const built = new Set(files.map((f) => routeFor(f)));
  for (const url of sitemap) {
    const route = url.replace(SITE, '') || '/';
    if (!built.has(route)) err(`sitemap URL has no built page: ${route}`);
  }
  console.log(`Pages scanned: ${checked} (${files.length} HTML files, ${sitemap.size} sitemap URLs)`);
}

async function liveAudit() {
  const get = async (url) => {
    for (let i = 0; i < 3; i += 1) {
      try { return await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'ZaaykaSEOAudit/1.0' } }); } catch (e) { if (i === 2) throw e; }
    }
  };
  const index = await (await get(`${SITE}/sitemap.xml`)).text();
  const childSitemaps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter((u) => u.endsWith('.xml'));
  const urls = new Set();
  for (const sm of childSitemaps) {
    const res = await get(sm);
    if (!res.ok) { err(`live ${sm}: HTTP ${res.status}`); continue; }
    for (const m of (await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const u = m[1].trim();
      if (!u.endsWith('.xml')) urls.add(u);
    }
  }
  const list = [...urls];
  let checked = 0;
  const queue = [...list];
  const worker = async () => {
    while (queue.length) {
      const url = queue.shift();
      checked += 1;
      const res = await get(url);
      if (!res || res.status !== 200) err(`live ${url}: HTTP ${res ? res.status : 'fetch failed'}`);
      else if (res.redirected && res.url.replace(/\/$/, '') !== url.replace(/\/$/, '')) warn(`live ${url}: redirected to ${res.url}`);
    }
  };
  await Promise.all(Array.from({ length: 8 }, worker));
  console.log(`Live URLs checked: ${checked}`);
}

console.log('Zaayka SEO audit');
console.log('----------------');
try {
  if (live) await liveAudit();
  else localAudit();
} catch (e) {
  err(`audit crashed: ${e.message}`);
}

const show = (label, list) => {
  console.log(`\n${label}: ${list.length}`);
  list.slice(0, MAX_LIST).forEach((m) => console.log(`  - ${m}`));
  if (list.length > MAX_LIST) console.log(`  ... and ${list.length - MAX_LIST} more`);
};
show('ERRORS', errors);
show('WARNINGS', warnings);
console.log(`\n${errors.length ? 'FAIL' : 'PASS'} - ${errors.length} error(s), ${warnings.length} warning(s)`);
if (errors.length) process.exitCode = 1;
