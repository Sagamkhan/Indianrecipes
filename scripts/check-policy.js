#!/usr/bin/env node
/**
 * Ad / policy compliance checks (Phase 9 of the SEO/UX overhaul).
 *
 * Fails the build when a policy rule that this repo controls is broken:
 *  - policy pages (Privacy / Terms / Disclaimer / Cookie) must be linked from the footer
 *  - no ads in print output
 *  - no ads on Cooking Mode, Login, Admin, 404 (route suppression must stay in AdSlot)
 *  - ad units must carry the "Advertisement" label and must not be fixed-positioned
 *    (overlapping content/controls is an AdSense policy risk)
 *
 * Items that only the site owner can do (real ads.txt publisher line, real ad
 * unit client IDs) are reported as POLICY_TODO and do NOT fail the check.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

let failed = false;
const todos = [];

const read = (rel) => {
  const abs = path.join(rootDir, rel);
  return fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : '';
};

// --- 1. Footer must expose the policy pages -------------------------------
const footer = read('src/components/Footer.jsx');
for (const p of ['/privacy-policy', '/terms-and-conditions', '/disclaimer', '/cookie-policy']) {
  if (!footer.includes(`'${p}'`) && !footer.includes(`"${p}"`)) {
    console.error(`POLICY_FAIL: src/components/Footer.jsx does not link ${p}`);
    failed = true;
  }
}

// --- 2. No ads in print output --------------------------------------------
for (const rel of ['src/components/PrintPreviewModal.jsx']) {
  const src = read(rel);
  if (/<AdSlot|adsbygoogle|googlesyndication/.test(src)) {
    console.error(`POLICY_FAIL: ${rel} renders an ad (ads are not allowed in print)`);
    failed = true;
  }
}

// --- 3. No ads on restricted routes ---------------------------------------
const restricted = [
  'src/pages/CookingModePage.jsx',
  'src/pages/LoginPage.jsx',
  'src/pages/AdminPage.jsx',
  'src/pages/AdminRecipeFormPage.jsx',
  'src/pages/AdminUsersPage.jsx',
];
for (const rel of restricted) {
  const src = read(rel);
  if (/<AdSlot\b/.test(src)) {
    console.error(`POLICY_FAIL: ${rel} renders an ad on a restricted route`);
    failed = true;
  }
}

// --- 4. AdSlot itself keeps the required guardrails ------------------------
const adslot = read('src/components/AdSlot.jsx');
const adslotRules = [
  [/<aside[^>]*aria-label="Sponsored Advertisement"/, 'aria-label="Sponsored Advertisement"'],
  [/>\s*Advertisement\s*</, 'visible "Advertisement" label'],
  [/cooking-mode/, 'route suppression for /cooking-mode'],
  [/\/login/, 'route suppression for /login'],
  [/\/admin/, 'route suppression for /admin'],
  [/\/404/, 'route suppression for /404'],
];
for (const [re, label] of adslotRules) {
  if (!re.test(adslot)) {
    console.error(`POLICY_FAIL: src/components/AdSlot.jsx lost required guardrail: ${label}`);
    failed = true;
  }
}
if (/className=\{?["'`][^"'`]*\bfixed\b/.test(adslot)) {
  console.error('POLICY_FAIL: AdSlot uses fixed positioning (must not overlap content/controls)');
  failed = true;
}

// --- 4b. Recipe-page ad placement: none inside the method, <=1 in-content -
const recipeDetail = read('src/pages/RecipeDetailPage.jsx');
const allAdSlots = [...recipeDetail.matchAll(/<AdSlot\b[^>]*>/g)].map((m) => m[0]);
const inContentAds = allAdSlots.filter((tag) => !/placement="footer"|position="footer"/.test(tag));
if (inContentAds.length > 1) {
  console.error(`POLICY_FAIL: RecipeDetailPage renders ${inContentAds.length} in-content ad slots (allowed at most 1)`);
  failed = true;
}
const methodStart = recipeDetail.indexOf('id="method"');
const reviewsStart = recipeDetail.indexOf('id="reviews"');
if (methodStart !== -1 && reviewsStart > methodStart && /<AdSlot\b/.test(recipeDetail.slice(methodStart, reviewsStart))) {
  console.error('POLICY_FAIL: an ad slot sits inside the method section of RecipeDetailPage');
  failed = true;
}
if (/<AdSlot\b/.test(read('src/components/CookingModeModal.jsx'))) {
  console.error('POLICY_FAIL: CookingModeModal renders an ad during cooking');
  failed = true;
}

// --- 5. Owner-only items (reported, never failed here) ---------------------
const adsTxt = read('public/ads.txt').trim();
if (!adsTxt || /pub-XXXXXXXX/.test(adsTxt)) {
  todos.push('public/ads.txt still holds the placeholder line - owner must paste the approved AdSense publisher line (ca-pub-...) before ads go live.');
}
if (!/data-ad-slot/.test(read('src/components/AdSlot.jsx'))) {
  todos.push('AdSlot has no wired <ins class="adsbygoogle"> unit (data-ad-slot) - real ad units go live only with a configured client ID + slot IDs (see docs/owner-actions.md).');
}

if (todos.length) {
  console.log('POLICY_TODO (owner action, does not fail the check):');
  for (const t of todos) console.log(`  - ${t}`);
}

if (failed) {
  console.error('\ncheck-policy: FAILED');
  process.exit(1);
}
console.log('check-policy: OK (footer policy links, no ads in print/method/restricted routes, <=1 in-content slot, AdSlot guardrails intact)');
