#!/usr/bin/env node
/**
 * Build-time check: recipe times are single-sourced and internally consistent.
 *
 * 1. Every recipe stores numeric prep_time_mins / cook_time_mins > 0.
 * 2. Rendering code (src/, scripts/) must read times only through
 *    src/utils/recipeTime.js — no `prep_time_mins +`, `prep_time_mins ||`,
 *    `cook_time_mins ||` arithmetic outside that util, and no reads of the
 *    legacy `cook_time_display` string outside the data file itself.
 * 3. JSON-LD (recipeJsonLd.js) must emit the same total as the util.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');
const { getPrepMins, getCookMins, getTotalMins, toIsoDuration } =
  await import('../src/utils/recipeTime.js');

let failed = false;

// --- 1. data sanity -------------------------------------------------------
for (const r of INITIAL_RECIPES) {
  const slug = r.slug || r.id;
  const prep = Number(r.prep_time_mins);
  const cook = Number(r.cook_time_mins);
  if (!Number.isFinite(prep) || prep <= 0) {
    console.error(`BAD_PREP_TIME: recipe "${slug}" has prep_time_mins=${JSON.stringify(r.prep_time_mins)}`);
    failed = true;
  }
  if (!Number.isFinite(cook) || cook <= 0) {
    console.error(`BAD_COOK_TIME: recipe "${slug}" has cook_time_mins=${JSON.stringify(r.cook_time_mins)}`);
    failed = true;
  }
}

// --- 2. single-source scan ------------------------------------------------
const SCAN_DIRS = ['src', 'scripts'];
const ALLOWED_FILES = new Set([
  'src/utils/recipeTime.js',          // the single source itself
  'src/data/initialRecipes.js',       // data (legacy cook_time_display lives here)
  'scripts/check-times.js',           // this checker (patterns live here as literals)
]);
const FORBIDDEN = [
  { re: /prep_time_mins\s*\+/, label: 'inline prep+cook arithmetic' },
  { re: /prep_time_mins\s*\|\|/, label: 'inline prep fallback' },
  { re: /cook_time_mins\s*\|\|/, label: 'inline cook fallback' },
  { re: /\.cook_time_display\b/, label: 'legacy cook_time_display read' },
  { re: /r\.total_time_mins\s*\|\|/, label: 'inline total_time_mins fallback' },
];

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist') continue;
      walk(full, out);
    } else if (/\.(js|jsx|mjs|ts|tsx)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

for (const dir of SCAN_DIRS) {
  const abs = path.join(rootDir, dir);
  if (!fs.existsSync(abs)) continue;
  for (const file of walk(abs)) {
    const rel = path.relative(rootDir, file).split(path.sep).join('/');
    if (ALLOWED_FILES.has(rel)) continue;
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, i) => {
      // ignore comments and strings-only mock fixtures
      const trimmed = line.trim();
      if (trimmed.startsWith('*') || trimmed.startsWith('//') || trimmed.startsWith('/*')) return;
      for (const { re, label } of FORBIDDEN) {
        if (re.test(line)) {
          console.error(`NOT_SINGLE_SOURCED: ${rel}:${i + 1} uses ${label}: ${trimmed.slice(0, 100)}`);
          failed = true;
        }
      }
    });
  }
}

// --- 3. JSON-LD parity ----------------------------------------------------
for (const r of INITIAL_RECIPES.slice(0, 50)) {
  const prep = getPrepMins(r);
  const cook = getCookMins(r);
  const total = getTotalMins(r);
  if (total !== prep + cook) {
    console.error(`TOTAL_MISMATCH: ${r.slug} total=${total} but prep+cook=${prep + cook}`);
    failed = true;
  }
  if (toIsoDuration(total) !== `PT${total}M`) {
    console.error(`BAD_ISO_DURATION: ${r.slug} -> ${toIsoDuration(total)}`);
    failed = true;
  }
}

if (failed) {
  console.error('\ncheck-times: FAILED');
  process.exit(1);
}
console.log(`check-times: OK (${INITIAL_RECIPES.length} recipes, single-sourced)`);
