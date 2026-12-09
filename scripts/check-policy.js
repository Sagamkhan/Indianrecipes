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

// --- 5. Owner-only items (reported, never failed here) ---------------------
const adsTxt = read('public/ads.txt').trim();
if (!adsTxt || adsTxt.startsWith('#')) {
  todos.push('public/ads.txt still holds the placeholder line - owner must paste the approved AdSense publisher line (ca-pub-...) before ads go live.');
}
if (!/adsbygoogle/.test(read('src/components/AdSlot.jsx'))) {
  todos.push('AdSlot renders a static partner placeholder, not a real <ins class="adsbygoogle"> unit - wire real ad units (and ads.txt) when the AdSense account is approved.');
}

if (todos.length) {
  console.log('POLICY_TODO (owner action, does not fail the check):');
  for (const t of todos) console.log(`  - ${t}`);
}

if (failed) {
  console.error('\ncheck-policy: FAILED');
  process.exit(1);
}
console.log('check-policy: OK (footer policy links, no ads in print/restricted routes, AdSlot guardrails intact)');
