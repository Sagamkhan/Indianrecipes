#!/usr/bin/env node
/**
 * AdSense / trust-page readiness guard for the built site.
 *
 * Deterministic checks only:
 *  - footer links to About, Contact, Privacy, Terms, Disclaimer + pages exist
 *  - ads.txt present (placeholder is a warning, a fake publisher ID is a failure)
 *  - thin-content guard: every sitemap page has enough real words
 *  - no deceptive browser dialogs (alert/confirm/prompt) in the source
 *  - PWA install prompt is dismissible and AdSlot keeps its safety guards
 *  - AI images are labelled (image_is_ai + visible label code)
 *
 * Usage: node scripts/check-adsense-readiness.mjs
 * Exit code 1 on failures. Warnings do not fail the build.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INITIAL_RECIPES } from '../src/data/initialRecipes.js';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');
const SITE = 'https://www.zaayka.in';
const MIN_WORDS = 120;

const errors = [];
const warnings = [];
const ok = [];
const fail = (m) => errors.push(m);
const warn = (m) => warnings.push(m);
const pass = (m) => ok.push(m);

function walk(dir, out = [], ext = '.html') {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out, ext);
    else if (e.name.endsWith(ext)) out.push(full);
  }
  return out;
}

function routeFor(file) {
  const rel = path.relative(distDir, file).split(path.sep).join('/');
  if (rel === 'index.html') return '/';
  return '/' + rel.replace(/\/index\.html$/, '').replace(/index\.html$/, '').replace(/\/$/, '');
}

function visibleWords(html) {
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text.split(' ').filter(Boolean).length;
}

// --- 1. trust pages linked from the footer ---------------------------------
const required = ['/about', '/contact-us', '/privacy-policy', '/terms-and-conditions', '/disclaimer'];
for (const lang of ['', '/hi']) {
  const file = path.join(distDir, lang ? 'hi' : '', 'index.html');
  if (!fs.existsSync(file)) { fail(`missing homepage ${lang || '/'}`); continue; }
  const html = fs.readFileSync(file, 'utf8');
  const footer = (html.match(/<footer[\s\S]*?<\/footer>/i) || [])[0] || html;
  for (const base of required) {
    const href = `${lang}${base}`;
    if (!footer.includes(`href="${href}"`) && !footer.includes(`href='${href}'`)) {
      fail(`footer on ${lang || '/'} does not link to ${href}`);
    } else if (!fs.existsSync(path.join(distDir, href.replace(/^\//, ''), 'index.html'))) {
      fail(`trust page ${href} is linked but not built`);
    } else {
      pass(`footer ${lang || '/'} -> ${href} (built)`);
    }
  }
}

// --- 2. ads.txt ------------------------------------------------------------
const adsTxt = path.join(rootDir, 'public/ads.txt');
if (!fs.existsSync(adsTxt)) {
  fail('public/ads.txt missing');
} else {
  const content = fs.readFileSync(adsTxt, 'utf8');
  if (content.includes('pub-XXXXXXXXXXXXXXXX')) warn('ads.txt still has the placeholder publisher ID (replace after AdSense approval)');
  const fake = content.match(/pub-(?!XXXXXXXXXXXXXXXX)\w+/);
  if (fake) fail(`ads.txt has a non-placeholder publisher ID that was not issued by Google: ${fake[0]}`);
  if (!content.match(/google\.com,\s*pub-/)) fail('ads.txt has no google.com publisher line');
  else pass('ads.txt present with a google.com publisher line');
}

// --- 3. thin-content guard for every page in the sitemaps ------------------
const sitemapFiles = fs.readdirSync(path.join(rootDir, 'public')).filter((f) => /^sitemap.*\.xml$/.test(f));
const sitemapRoutes = new Set();
for (const f of sitemapFiles) {
  const xml = fs.readFileSync(path.join(rootDir, 'public', f), 'utf8');
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const u = m[1].trim();
    if (u.endsWith('.xml')) continue;
    sitemapRoutes.add(u.replace(SITE, '') || '/');
  }
}
let thin = 0;
for (const route of sitemapRoutes) {
  const file = route === '/' ? path.join(distDir, 'index.html') : path.join(distDir, route.replace(/^\//, ''), 'index.html');
  if (!fs.existsSync(file)) { fail(`sitemap page not built: ${route}`); continue; }
  const words = visibleWords(fs.readFileSync(file, 'utf8'));
  if (words < MIN_WORDS) { fail(`thin content: ${route} has ${words} words (min ${MIN_WORDS})`); thin += 1; }
}
if (!thin) pass(`no thin pages (${sitemapRoutes.size} sitemap pages >= ${MIN_WORDS} words)`);

// --- 4. no deceptive browser dialogs ---------------------------------------
const sourceFiles = walk(path.join(rootDir, 'src'), [], '.js').concat(walk(path.join(rootDir, 'src'), [], '.jsx'));
for (const f of sourceFiles) {
  const code = fs.readFileSync(f, 'utf8');
  for (const m of code.matchAll(/(?<![.\w])(window\.)?(alert|confirm|prompt)\s*\(/g)) {
    warn(`${path.relative(rootDir, f)}: browser dialog ${m[0]} (review if reader-facing)`);
  }
}
pass('browser dialog scan completed (warnings only)');

// --- 5. dismissible prompt + ad safety guards ------------------------------
const promptSrc = fs.readFileSync(path.join(rootDir, 'src/components/PWAInstallPrompt.jsx'), 'utf8');
if (/Dismiss|dismiss|aria-label="[^"]*(close|dismiss)/i.test(promptSrc)) pass('PWA install prompt has a dismiss control');
else fail('PWA install prompt has no dismiss control');
const adSlot = fs.readFileSync(path.join(rootDir, 'src/components/AdSlot.jsx'), 'utf8');
for (const guard of ['/admin', '/login', '/cooking-mode', '/404']) {
  if (!adSlot.includes(guard)) fail(`AdSlot lost its ${guard} guard`);
}
if (/wordCount|words|thin/i.test(adSlot)) pass('AdSlot keeps a thin-content guard');
else warn('AdSlot has no obvious thin-content guard');

// --- 6. honest AI-image labelling -----------------------------------------
const aiFlagged = INITIAL_RECIPES.filter((r) => r.image_is_ai === true);
const detail = fs.readFileSync(path.join(rootDir, 'src/pages/RecipeDetailPage.jsx'), 'utf8');
if (detail.includes('image_is_ai') && detail.includes('AI-generated illustration')) {
  pass(`AI label code present (${aiFlagged.length} recipe(s) flagged image_is_ai)`);
} else {
  fail('AI-generated label code missing in RecipeDetailPage');
}

// --- report ---------------------------------------------------------------
for (const m of ok) console.log(`OK   ${m}`);
for (const m of warnings) console.log(`WARN ${m}`);
for (const m of errors) console.log(`FAIL ${m}`);
console.log(`\n${errors.length ? 'FAIL' : 'PASS'} - ${errors.length} error(s), ${warnings.length} warning(s), ${ok.length} OK`);
if (errors.length) process.exitCode = 1;
