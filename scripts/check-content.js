#!/usr/bin/env node
/**
 * Build-time content check: no placeholder/editorial markers in reader-facing
 * text, and no stray template words at the start of recipe titles.
 *
 * Scans reader-facing surfaces (pages except admin tooling, components,
 * translations, rendered data texts, prerendered static strings). Comment
 * lines are skipped.
 *
 * Kami #11 (internal data markers): shipped recipe data must contain NO
 * author-TODO marker fields (photo_guidance / last_tested* / nutrition_note_*
 * were removed from initialRecipes.js 2026-12-09). Pending owner facts are
 * tracked in docs/owner-actions.md (§7/§8), never as markers in data files.
 * The guard below scans the two data files wholesale (comments included).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

let failed = false;

const FORBIDDEN = [
  { re: /\[needs\b|\[VERIFY\b|लेखक से (पुष्टि|वास्तविक जानकारी)/, label: 'placeholder marker in reader-facing text' },
  { re: /lorem ipsum/i, label: 'lorem ipsum placeholder' },
  { re: /TODO\(author\)/, label: 'TODO(author) in reader-facing text' },
  // Kami #12: no invented support-response/deletion timers. Food-safety
  // timings (refrigerate within 2 hours, freeze within 24 hours of cooking)
  // are legitimate recipe content and intentionally not matched.
  { re: /within \d+\s*business\s*hours|कार्य घंटों के भीतर|purge the record[^<]*within \d+\s*hours/i, label: 'invented contact/service timing promise' },
  // Audit 2026-12-09: no unverified kitchen-tested claims (site states test
  // counts/dates are not published; claims must not contradict that).
  { re: /kitchen[- ]tested|thoroughly tested|fail-safe/i, label: 'unverified kitchen-tested claim' },
];

function isCommentLine(trimmed) {
  return (
    trimmed.startsWith('//') ||
    trimmed.startsWith('/*') ||
    trimmed.startsWith('*') ||
    trimmed.startsWith('{/*')
  );
}

// Internal data markers must never ship in recipe data files (Kami #11).
const DATA_MARKER_RE = /\[needs real information|\[लेखक से वास्तविक जानकारी/;
for (const rel of ['src/data/initialRecipes.js', 'src/data/recipeArticles.js']) {
  const full = path.join(rootDir, rel);
  if (!fs.existsSync(full)) continue;
  fs.readFileSync(full, 'utf8').split('\n').forEach((line, i) => {
    if (DATA_MARKER_RE.test(line)) {
      console.error(`INTERNAL_DATA_MARKER: ${rel}:${i + 1} contains an author-TODO marker in shipped data (track pending facts in docs/owner-actions.md instead)`);
      failed = true;
    }
  });
}

function scanFile(relPath, { renderedDataFields = false } = {}) {
  const full = path.join(rootDir, relPath);
  if (!fs.existsSync(full)) return;
  fs.readFileSync(full, 'utf8').split('\n').forEach((line, i) => {
    const trimmed = line.trim();
    if (isCommentLine(trimmed)) return;
    if (renderedDataFields && !/(description|description_hi|tip|caution|instruction|substitution_tip|finishing_notes|helpfulGuide)/.test(line)) return;
    for (const { re, label } of FORBIDDEN) {
      if (re.test(line)) {
        console.error(`CONTENT_PLACEHOLDER: ${relPath}:${i + 1} uses ${label}: ${trimmed.slice(0, 110)}`);
        failed = true;
      }
    }
  });
}

function walk(dir, exts, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist') continue;
      walk(full, exts, out);
    } else if (exts.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

// --- 1. reader-facing source files -----------------------------------------
const excluded = (rel) => /(^|\/)Admin[^/]*\.jsx$/.test(rel); // admin tooling is not public reader-facing text
for (const dir of ['src/pages', 'src/components']) {
  for (const full of walk(path.join(rootDir, dir), /\.jsx$/)) {
    const rel = path.relative(rootDir, full).split(path.sep).join('/');
    if (excluded(rel)) continue;
    scanFile(rel);
  }
}
scanFile('src/i18n/translations.js');
scanFile('src/data/recipeArticles.js');
scanFile('src/data/listingSeoContent.js');
scanFile('src/data/costMethodology.js');
scanFile('scripts/prerender-seo.mjs');
// Rendered fields inside recipe data (internal last_tested/photo_guidance exempt).
scanFile('src/data/initialRecipes.js', { renderedDataFields: true });

// --- 2. stray template words at the start of recipe titles ------------------
const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');
const { RECIPE_SEO_OVERRIDES } = await import('../src/utils/seoMetadata.js');

const STRAY_PREFIXES = ['Food ', 'Kitchen ', 'Desserts ', 'Indian Sweets', 'Bina ', 'Indian Food', 'Street Food Mumbai'];
function checkTitleStray(label, title) {
  if (!title) return;
  for (const p of STRAY_PREFIXES) {
    if (title.startsWith(p)) {
      console.error(`STRAY_TITLE_PREFIX: ${label} starts with template artefact "${p}": ${JSON.stringify(title)}`);
      failed = true;
    }
  }
  if (/Hyderabad Hyderabadi/i.test(title)) {
    console.error(`STRAY_TITLE_REPEAT: ${label} repeats Hyderabad Hyderabadi: ${JSON.stringify(title)}`);
    failed = true;
  }
}

for (const r of INITIAL_RECIPES) {
  checkTitleStray(`recipe ${r.slug} title`, r.title);
}
for (const [slug, entry] of Object.entries(RECIPE_SEO_OVERRIDES || {})) {
  checkTitleStray(`seo override ${slug} en.title`, entry?.en?.title);
}

// --- 3. localized steps must never render blank -----------------------------
const { getLocalizedRecipe } = await import('../src/data/recipeI18n.js');
for (const r of INITIAL_RECIPES) {
  for (const lang of ['en', 'hi']) {
    let loc;
    try {
      loc = getLocalizedRecipe(r, lang);
    } catch (e) {
      console.error(`STEP_LOCALIZE_ERROR: ${r.slug} (${lang}): ${e.message}`);
      failed = true;
      continue;
    }
    for (const st of loc?.steps || []) {
      if (!st.instruction || !String(st.instruction).trim()) {
        console.error(`STEP_TEXT_MISSING: ${r.slug} (${lang}) step ${st.step_number} has no instruction after localization`);
        failed = true;
      }
      if (!st.title || !String(st.title).trim()) {
        console.error(`STEP_TITLE_MISSING: ${r.slug} (${lang}) step ${st.step_number} has no title after localization`);
        failed = true;
      }
    }
  }
}

if (failed) {
  console.error('\ncheck-content: FAILED');
  process.exit(1);
}
console.log('check-content: OK (no placeholder markers in reader-facing text, no stray title prefixes)');
