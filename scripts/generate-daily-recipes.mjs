#!/usr/bin/env node
/**
 * Daily bilingual recipe generator for Zaayka.
 *
 * Picks up to 5 balanced, non-duplicate recipe concepts from
 * content/daily-recipe-backlog.json, asks Gemini for deeply detailed
 * English + Hindi recipe content, validates everything strictly, and only
 * then appends the recipes to src/data/initialRecipes.js.
 *
 * Nothing is published unless it passes validation AND has a real image
 * (owner photo in photos/incoming/, or an image API response).
 *
 * Usage:
 *   node scripts/generate-daily-recipes.mjs --plan     # show today's 5 picks (no API needed)
 *   node scripts/generate-daily-recipes.mjs            # generate + apply (needs GEMINI_API_KEY)
 *   node scripts/generate-daily-recipes.mjs --dry-run  # generate + validate, do not touch files
 *   node scripts/generate-daily-recipes.mjs --count 2
 *
 * Required GitHub Secrets / env:
 *   GEMINI_API_KEY   - Google Gemini text generation
 * Optional image generation:
 *   IMAGE_API_URL    - endpoint that accepts {prompt,width,height} and returns an image,
 *                      or JSON {image_base64} / {url}
 *   IMAGE_API_KEY    - bearer token for IMAGE_API_URL
 * Alternatively drop owner photos at photos/incoming/<slug>.png|jpg|jpeg|webp.
 *
 * The script never commits, pushes or opens a PR by itself; the workflow does
 * that after pnpm build, pnpm test, pnpm smoke:web and the SEO audit pass.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { INITIAL_RECIPES } from '../src/data/initialRecipes.js';
import { getTotalMins } from '../src/utils/recipeTime.js';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataFile = path.join(rootDir, 'src/data/initialRecipes.js');
const backlogFile = path.join(rootDir, 'content/daily-recipe-backlog.json');
const incomingDir = path.join(rootDir, 'photos/incoming');
const IMAGE_EXTS = ['.png', '.jpg', '.jpeg', '.webp'];

const args = process.argv.slice(2);
const hasArg = (name) => args.includes(name);
const argValue = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const planOnly = hasArg('--plan');
const dryRun = hasArg('--dry-run');
const count = Math.max(1, Math.min(5, Number(argValue('--count', '5')) || 5));
const today = new Date().toISOString().slice(0, 10);

const GEMINI_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const IMAGE_API_URL = process.env.IMAGE_API_URL || '';
const IMAGE_API_KEY = process.env.IMAGE_API_KEY || '';

const BUCKETS = ['sabzi', 'breakfast', 'regional', 'sweet', 'quick'];
const RISKY_CLAIMS = [
  /\bcures?\b/i, /\bguaranteed?\b/i, /\bmiracle\b/i, /\bweight[- ]loss\b/i, /\bdetox\b/i,
  /\bprevents? (?:diabetes|cancer|disease)\b/i, /\bmedicinal\b/i,
  /इलाज/i, /गारंटी/i, /चमत्कार/i, /वजन घटा/i, /रोग (?:ठीक|मिट)/i,
];

const log = (...a) => console.log(...a);
const fail = (msg) => { console.error(`ERROR: ${msg}`); };

function setupInstructions() {
  return `
──────────────────────────────────────────────────────────────
SKIP: GEMINI_API_KEY is not set - no recipes were generated.

To enable the daily pipeline, add these GitHub Secrets
(Settings → Secrets and variables → Actions → New repository secret):
  GEMINI_API_KEY   required  (Google AI Studio → API key)
  IMAGE_API_URL    optional  (any text-to-image endpoint)
  IMAGE_API_KEY    optional  (bearer token for IMAGE_API_URL)

Or drop owner photos in photos/incoming/<slug>.png before running.
Nothing was written. Re-run after adding the secrets.
──────────────────────────────────────────────────────────────`;
}

function dayOfYear(date = new Date()) {
  return Math.floor((date - new Date(date.getFullYear(), 0, 0)) / 86400000);
}

function pickConcepts(backlog, existingSlugs, limit) {
  const picked = [];
  const byBucket = new Map(BUCKETS.map((b) => [b, backlog.filter((x) => x.bucket === b)]));
  const offset = dayOfYear();
  for (const bucket of BUCKETS) {
    const pool = (byBucket.get(bucket) || []).filter((x) => !existingSlugs.has(x.slug) && !picked.some((p) => p.slug === x.slug));
    if (!pool.length) continue;
    picked.push(pool[offset % pool.length]);
    if (picked.length >= limit) break;
  }
  // If a bucket ran dry, fill from any remaining concept.
  for (const item of backlog) {
    if (picked.length >= limit) break;
    if (!existingSlugs.has(item.slug) && !picked.some((p) => p.slug === item.slug)) picked.push(item);
  }
  return picked;
}

function promptFor(concept, existingTitles) {
  return `You are an experienced Indian home cook and food editor writing for Zaayka (zaayka.in), a bilingual Indian recipe site.

Write ONE complete, original recipe: "${concept.title}" (${concept.angle}).
Slug: ${concept.slug}

STRICT RULES
- Original writing only. No copied text, no boilerplate filler, no keyword stuffing.
- AdSense-safe: no medical claims, no "cures/treats/guaranteed/miracle/weight loss/detox", no fake ratings or reviews.
- Natural Hindi (Devanagari) that reads like a person wrote it, not a word-by-word translation.
- Concrete sensory cues (aroma, oil shimmer, tadka sputter, gravy consistency), common mistakes, substitutions, storage and serving advice.
- Do not repeat any of these existing titles: ${existingTitles.slice(0, 40).join(' | ')}

Return ONLY valid JSON (no markdown fence) with exactly this shape:
{
  "title": "English SEO title, 25-59 chars, exact dish keyword early",
  "title_hi": "Hindi title",
  "description": "English meta description, 120-150 chars, real hook",
  "description_hi": "Hindi meta description, 110-150 chars",
  "cuisine_region": "e.g. Punjabi Home Style",
  "dietary_type": "veg | non_veg | vegetarian",
  "dietary_tags": ["Vegetarian", "Gluten-Free"],
  "category_label": "e.g. Everyday Sabzi / Breakfast / Festive Sweets",
  "difficulty": "Easy | Medium | Hard",
  "prep_time_mins": 15,
  "cook_time_mins": 25,
  "servings": 4,
  "calories": 220, "protein_g": 6, "carbs_g": 30, "fat_g": 8, "fiber_g": 4,
  "festival_tags": [],
  "image_alt": "English alt text describing the finished dish",
  "image_alt_hi": "हिंदी alt टेक्स्ट",
  "image_prompt": "detailed text-to-image prompt for the finished dish photo",
  "substitution_tip": "2-3 sentences of smart substitutions",
  "finishing_notes": { "best_served_with": "...", "storage_and_reheating": "..." },
  "cost_estimate": "Rough kitchen estimate for N servings in Indian rupees, clearly labelled as an estimate.",
  "cost_estimate_hi": "हिंदी में मोटा अनुमान, स्पष्ट रूप से अनुमान बताते हुए।",
  "equipment": ["kadhai", "induction-friendly pan"],
  "ingredients": [
    { "name_en": "Onion, finely chopped (1 cup, 150 g)", "name_hi": "प्याज़, बारीक कटा (1 कप, 150 ग्राम)", "quantity": 150, "unit": "g", "cost_name": "onion", "cost_unit": "g", "category": "Vegetables" }
  ],
  "steps": [
    { "step_number": 1, "title_en": "Bloom the whole spices", "title_hi": "साबुत मसाले भूनें", "time_display": "2 min", "heat_level": "Medium Flame", "timer_seconds": 120, "instruction_en": "4-6 sentences with sensory cues and what can go wrong.", "instruction_hi": "4-6 वाक्य, खुशबू और संकेतों के साथ।", "tip_en": "one practical tip", "tip_hi": "एक काम का टिप" }
  ],
  "faqs_en": ["Question? Short honest answer.", "Question? Short honest answer."],
  "faqs_hi": ["सवाल? छोटा सच्चा जवाब।", "सवाल? छोटा सच्चा जवाब।"],
  "troubleshooting": [
    { "problem_en": "...", "cause_en": "...", "fix_en": "...", "problem_hi": "...", "cause_hi": "...", "fix_hi": "..." }
  ],
  "ingredient_substitutions": [
    { "item_en": "...", "item_hi": "...", "substitute_en": "...", "substitute_hi": "...", "taste_impact_en": "...", "taste_impact_hi": "..." }
  ],
  "storage_reheating": { "fridge_days": 2, "freezer_months": 0, "reheating_instructions_en": "...", "reheating_instructions_hi": "..." },
  "serving_suggestions_en": "...",
  "serving_suggestions_hi": "..."
}

Requirements: at least 7 ingredients with exact grams AND cups/tbsp in the name, at least 6 steps with gas AND induction notes where relevant, 2-3 genuine FAQs per language, detailed instructions (total English instruction text 250+ words).`;
}

async function callGemini(prompt, attempt = 1) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_KEY}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.85, responseMimeType: 'application/json', maxOutputTokens: 8192 },
    }),
  });
  if (!res.ok) {
    const body = (await res.text()).slice(0, 200);
    // 429/503 are transient (quota or demand spikes): back off and retry.
    if ((res.status === 429 || res.status === 503) && attempt < 3) {
      await new Promise((r) => setTimeout(r, attempt * 15000));
      return callGemini(prompt, attempt + 1);
    }
    throw new Error(`Gemini HTTP ${res.status}: ${body}`);
  }
  const json = await res.json();
  const text = (json.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('');
  if (!text) throw new Error('Gemini returned no text');
  const cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  return JSON.parse(cleaned);
}

function normalize(recipe, concept) {
  const prep = Number(recipe.prep_time_mins) || 0;
  const cook = Number(recipe.cook_time_mins) || 0;
  return {
    ...recipe,
    id: `rec-${concept.slug}`,
    slug: concept.slug,
    date_published: today,
    date_modified: today,
    prep_time_mins: prep,
    cook_time_mins: cook,
    total_time_mins: getTotalMins({ prep_time_mins: prep, cook_time_mins: cook }),
    cook_time_display: `${cook} min`,
    featured_today: false,
    image_url: `/images/recipes/${concept.slug}.webp`,
    og_image_url: `/images/recipes/${concept.slug}-og.webp`,
    image_placeholder: false,
    image_is_ai: true,
    helpful_tags: [
      '✅ Turned Out Perfect',
      `🍛 ${recipe.category_label || 'Indian'}`,
      `⏱️ ${prep + cook} Min`,
    ],
    outcome_tags: ['✅ Turned Out Perfect'],
    helpfulGuide: null,
    detailedArticle: null,
  };
}

function allText(obj) {
  if (typeof obj === 'string') return [obj];
  if (Array.isArray(obj)) return obj.flatMap(allText);
  if (obj && typeof obj === 'object') return Object.values(obj).flatMap(allText);
  return [];
}

function allKeys(obj) {
  if (Array.isArray(obj)) return obj.flatMap(allKeys);
  if (obj && typeof obj === 'object') return [...Object.keys(obj), ...Object.values(obj).flatMap(allKeys)];
  return [];
}

const words = (s) => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const hasDevanagari = (s) => /[\u0900-\u097F]/.test(String(s || ''));

function validateRecipe(recipe, existing) {
  const e = [];
  const need = (cond, msg) => { if (!cond) e.push(msg); };
  const title = String(recipe.title || '').trim();
  const desc = String(recipe.description || '').trim();
  const titleHi = String(recipe.title_hi || '').trim();
  const descHi = String(recipe.description_hi || '').trim();

  need(title.length >= 25 && title.length <= 59, `title length ${title.length} (need 25-59)`);
  need(desc.length >= 110 && desc.length <= 150, `description length ${desc.length} (need 110-150)`);
  need(hasDevanagari(titleHi), 'title_hi must be Devanagari');
  need(descHi.length >= 100 && descHi.length <= 150 && hasDevanagari(descHi), `description_hi length ${descHi.length} (need 100-150, Devanagari)`);
  need(['veg', 'non_veg', 'vegetarian'].includes(recipe.dietary_type), `dietary_type "${recipe.dietary_type}" invalid`);
  need(['Easy', 'Medium', 'Hard'].includes(recipe.difficulty), `difficulty "${recipe.difficulty}" invalid`);
  need(recipe.total_time_mins === getTotalMins(recipe), 'total time must equal prep + cook');
  need(recipe.cook_time_mins > 0 && recipe.prep_time_mins >= 0, 'prep/cook time invalid');
  need(recipe.servings >= 1 && recipe.servings <= 12, 'servings must be 1-12');
  need(recipe.calories >= 30 && recipe.calories <= 900, 'calories must be 30-900');
  need(Array.isArray(recipe.ingredients) && recipe.ingredients.length >= 7, `ingredients ${recipe.ingredients?.length || 0} (need >=7)`);
  need(Array.isArray(recipe.steps) && recipe.steps.length >= 6, `steps ${recipe.steps?.length || 0} (need >=6)`);
  need(Array.isArray(recipe.faqs_en) && recipe.faqs_en.length >= 2, 'faqs_en need >=2');
  need(Array.isArray(recipe.faqs_hi) && recipe.faqs_hi.length >= 2 && recipe.faqs_hi.every(hasDevanagari), 'faqs_hi need >=2 Devanagari');
  need(Array.isArray(recipe.troubleshooting) && recipe.troubleshooting.length >= 1, 'troubleshooting need >=1');
  need(Array.isArray(recipe.ingredient_substitutions) && recipe.ingredient_substitutions.length >= 1, 'ingredient_substitutions need >=1');
  need(recipe.storage_reheating && hasDevanagari(recipe.storage_reheating.reheating_instructions_hi), 'storage_reheating missing Hindi');
  need(recipe.finishing_notes && recipe.finishing_notes.best_served_with && recipe.finishing_notes.storage_and_reheating, 'finishing_notes incomplete');
  need(String(recipe.image_alt || '').length > 10, 'image_alt missing');
  need(hasDevanagari(recipe.image_alt_hi), 'image_alt_hi missing Hindi');
  need(String(recipe.substitution_tip || '').length > 30, 'substitution_tip too short');
  need(/estimate|अनुमान/i.test(`${recipe.cost_estimate} ${recipe.cost_estimate_hi}`), 'cost estimate must be labelled an estimate');

  for (const [i, ing] of (recipe.ingredients || []).entries()) {
    need(ing.name_en && ing.name_hi && hasDevanagari(ing.name_hi), `ingredient ${i + 1}: EN/HI name missing`);
    need(Number(ing.quantity) > 0 && ing.unit, `ingredient ${i + 1}: quantity/unit invalid`);
    need(ing.cost_name && ing.cost_unit && ing.category, `ingredient ${i + 1}: cost/category fields missing`);
  }
  for (const [i, st] of (recipe.steps || []).entries()) {
    need(st.instruction_en && words(st.instruction_en) >= 15, `step ${i + 1}: English instruction too short`);
    need(st.instruction_hi && hasDevanagari(st.instruction_hi), `step ${i + 1}: Hindi instruction missing`);
    need(st.heat_level && st.time_display, `step ${i + 1}: heat/time missing`);
    need(Number.isFinite(Number(st.timer_seconds)) && Number(st.timer_seconds) >= 0, `step ${i + 1}: timer invalid`);
  }
  const enWords = (recipe.steps || []).reduce((n, s) => n + words(s.instruction_en), 0);
  need(enWords >= 250, `total English instructions ${enWords} words (need >=250)`);

  for (const text of allText(recipe)) {
    for (const re of RISKY_CLAIMS) need(!re.test(text), `risky claim "${text.match(re)?.[0]}"`);
  }
  for (const k of allKeys(recipe)) {
    need(!/^(rating|ratings|review|reviews|review_count|stars|likes|votes)$/i.test(k), `forbidden field "${k}" (no fake ratings/reviews)`);
  }
  need(!existing.slugs.has(recipe.slug), `duplicate slug ${recipe.slug}`);
  need(!existing.titles.has(title.toLowerCase()), `duplicate title ${title}`);
  need(!existing.descriptions.has(desc.toLowerCase()), 'duplicate description');
  return e;
}

function ensureImage(concept, recipe) {
  for (const ext of IMAGE_EXTS) {
    if (fs.existsSync(path.join(incomingDir, concept.slug + ext))) return true;
  }
  return false;
}

async function fetchGeneratedImage(concept, recipe) {
  if (!IMAGE_API_URL || !IMAGE_API_KEY) return false;
  const res = await fetch(IMAGE_API_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${IMAGE_API_KEY}` },
    body: JSON.stringify({ prompt: recipe.image_prompt, width: 1448, height: 1086 }),
  });
  if (!res.ok) throw new Error(`image API HTTP ${res.status}`);
  const ct = res.headers.get('content-type') || '';
  let buf;
  if (ct.startsWith('image/')) {
    buf = Buffer.from(await res.arrayBuffer());
  } else {
    const j = await res.json();
    if (j.image_base64) buf = Buffer.from(j.image_base64, 'base64');
    else if (j.url) buf = Buffer.from(await (await fetch(j.url)).arrayBuffer());
    else throw new Error('image API returned neither image nor {image_base64|url}');
  }
  fs.mkdirSync(incomingDir, { recursive: true });
  fs.writeFileSync(path.join(incomingDir, `${concept.slug}.png`), buf);
  return true;
}

function appendRecipes(recipes) {
  const src = fs.readFileSync(dataFile, 'utf8');
  const marker = 'export const INITIAL_RECIPES';
  const markerIdx = src.indexOf(marker);
  if (markerIdx === -1) throw new Error('INITIAL_RECIPES export not found');
  const closeIdx = src.lastIndexOf('\n];', markerIdx);
  if (closeIdx === -1) throw new Error('RAW_RECIPES closing bracket not found');
  const head = src.slice(0, closeIdx).replace(/\s+$/, '');
  const tail = src.slice(closeIdx).replace(/^\s*\];/, '];');
  const entries = recipes
    .map((r) => JSON.stringify(r, null, 2).split('\n').map((l) => `  ${l}`).join('\n'))
    .join(',\n');
  fs.writeFileSync(dataFile, `${head},\n${entries}\n${tail}`);
}

async function main() {
  const backlog = JSON.parse(fs.readFileSync(backlogFile, 'utf8'));
  const existing = {
    slugs: new Set(INITIAL_RECIPES.map((r) => r.slug)),
    titles: new Set(INITIAL_RECIPES.map((r) => String(r.title || '').toLowerCase())),
    descriptions: new Set(INITIAL_RECIPES.map((r) => String(r.description || '').toLowerCase())),
  };
  const concepts = pickConcepts(backlog, existing.slugs, count);
  log(`Zaayka daily recipes - ${today} - picked ${concepts.length}/${count}`);
  concepts.forEach((c) => log(`  [${c.bucket}] ${c.slug} - ${c.title}`));

  if (planOnly) return;

  if (!GEMINI_KEY) {
    log(setupInstructions());
    return;
  }

  const generated = [];
  for (const concept of concepts) {
    log(`\nGenerating ${concept.slug} ...`);
    try {
      const raw = await callGemini(promptFor(concept, [...existing.titles]));
      const recipe = normalize(raw, concept);
      const errors = validateRecipe(recipe, existing);
      if (errors.length) {
        fail(`${concept.slug} rejected:\n  - ${errors.join('\n  - ')}`);
        continue;
      }
      existing.slugs.add(recipe.slug);
      existing.titles.add(recipe.title.toLowerCase());
      existing.descriptions.add(recipe.description.toLowerCase());
      generated.push(recipe);
      log(`  OK ${recipe.title} (${recipe.total_time_mins} min)`);
    } catch (err) {
      fail(`${concept.slug}: ${err.message}`);
    }
  }

  if (!generated.length) {
    log('\nNo valid recipes generated - nothing written.');
    return;
  }

  // Only publish recipes that have a real image.
  const withImages = [];
  for (const recipe of generated) {
    const concept = concepts.find((c) => c.slug === recipe.slug);
    if (ensureImage(concept, recipe)) { withImages.push(recipe); continue; }
    try {
      if (await fetchGeneratedImage(concept, recipe)) { withImages.push(recipe); continue; }
      fail(`${recipe.slug}: no image (add photos/incoming/${recipe.slug}.png or IMAGE_API_URL/IMAGE_API_KEY)`);
    } catch (err) {
      fail(`${recipe.slug}: image generation failed: ${err.message}`);
    }
  }

  if (!withImages.length) {
    log('\nAll generated recipes lack images - nothing written (never publish an image-less recipe).');
    return;
  }

  if (dryRun) {
    log(`\nDRY RUN: ${withImages.length} recipe(s) valid, files not changed.`);
    return;
  }

  appendRecipes(withImages);
  log(`\n✓ Appended ${withImages.length} recipe(s) to src/data/initialRecipes.js`);
  execFileSync(process.execPath, [path.join(rootDir, 'scripts/generate-recipe-summaries.mjs')], { cwd: rootDir, stdio: 'inherit' });
  if (withImages.length) execFileSync('pnpm', ['photos:intake'], { cwd: rootDir, stdio: 'inherit' });
  log('\nNext (the workflow does this): pnpm build && pnpm test && pnpm smoke:web && node scripts/seo-audit.mjs');
}

main().catch((err) => {
  console.error(err.stack || err.message);
  process.exit(1);
});
