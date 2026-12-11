#!/usr/bin/env node
/**
 * Build-time check: every homepage festival card must agree with the festival
 * pages and with the linked recipe's own tags.
 *
 * For each card in HomePage FESTIVAL_RECIPES (id / slug / category fixture):
 *  - the slug must exist in the recipe data (a card must never link to a
 *    "Recipe Not Found" page), and
 *  - the recipe must actually appear on that festival's page
 *    (getFestivalFilteredRecipes), and
 *  - the recipe's festival_tags must name that festival (word match).
 *
 * Homepage shows the card under festival X; if X's page excludes the recipe,
 * the site contradicts itself. (Task L) The same slug-exists + on-page checks
 * run for FestivalCalendarPage's own cards. (Task M)
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');
const { findFestivalBySlug, getFestivalFilteredRecipes } = await import('../src/data/festivals.js');

const lowerPath = path.join(rootDir, 'src/components/HomeLowerSections.jsx');
const homePath = path.join(rootDir, 'src/pages/HomePage.jsx');
const lowerSrc = fs.existsSync(lowerPath) ? fs.readFileSync(lowerPath, 'utf8') : '';
const homeSrc = lowerSrc.includes('const FESTIVAL_RECIPES') ? lowerSrc : fs.readFileSync(homePath, 'utf8');
const start = homeSrc.indexOf('const FESTIVAL_RECIPES');
if (start === -1) {
  console.error('FESTIVAL_FIXTURE_MISSING: FESTIVAL_RECIPES not found in HomeLowerSections.jsx or HomePage.jsx');
  process.exit(1);
}
const end = homeSrc.indexOf('\n];', start);
const block = homeSrc.slice(start, end === -1 ? start + 40000 : end);

const cards = [...block.matchAll(/id:\s*'([a-z]+-\d+)',\s*\n\s*slug:\s*'([a-z0-9-]+)',[\s\S]*?category:\s*'([a-z-]+)'/g)]
  .map((m) => ({ id: m[1], slug: m[2], category: m[3] }));

const CATEGORY_WORD = {
  eid: 'eid',
  diwali: 'diwali',
  holi: 'holi',
  'ganesh-chaturthi': 'ganesh',
  navratri: 'navratri',
  onam: 'onam',
  'pongal-makar-sankranti': 'pongal',
};

let failed = false;
const bySlug = new Map(INITIAL_RECIPES.map((r) => [r.slug, r]));

if (cards.length === 0) {
  console.error('FESTIVAL_CARDS_NONE: no id/slug/category cards parsed from FESTIVAL_RECIPES');
  failed = true;
}

for (const card of cards) {
  const recipe = bySlug.get(card.slug);
  if (!recipe) {
    console.error(`FESTIVAL_CARD_BROKEN_SLUG: ${card.id} (${card.category}) links to missing slug "${card.slug}"`);
    failed = true;
    continue;
  }
  const festival = findFestivalBySlug(card.category);
  const onFestivalPage = festival ? getFestivalFilteredRecipes(festival, [recipe]).length > 0 : false;
  if (!onFestivalPage) {
    console.error(`FESTIVAL_CARD_NOT_ON_PAGE: ${card.id} shows "${card.slug}" under ${card.category} on the homepage, but /festival/${card.category} excludes it`);
    failed = true;
  }
  const word = CATEGORY_WORD[card.category] || card.category;
  const hasTag = (recipe.festival_tags || []).some((t) => t.toLowerCase().includes(word));
  if (!hasTag) {
    console.error(`FESTIVAL_TAG_MISSING: ${card.id} "${card.slug}" festival_tags [${(recipe.festival_tags || []).join(', ')}] do not name "${word}"`);
    failed = true;
  }
}

// --- FestivalCalendarPage cards: slug must exist, recipe must be on the
// festival page its fixture festival_tag claims. (Task M: fest-rec-2/3 linked
// to slugs that have never existed, so only the in-app fixture fallback
// "worked" while direct URLs 404ed.)
const calendarSrc = fs.readFileSync(path.join(rootDir, 'src/pages/FestivalCalendarPage.jsx'), 'utf8');
const calStart = calendarSrc.indexOf('export const FESTIVAL_RECIPES');
if (calStart !== -1) {
  const calEnd = calendarSrc.indexOf('\n];', calStart);
  const calBlock = calendarSrc.slice(calStart, calEnd === -1 ? calStart + 20000 : calEnd);
  const calCards = [...calBlock.matchAll(/id:\s*'([a-z-]+-\d+)',\s*\n\s*slug:\s*'([a-z0-9-]+)',[\s\S]*?festival_tag:\s*'([^']+)'/g)]
    .map((m) => ({ id: m[1], slug: m[2], festivalTag: m[3] }));

  if (calCards.length === 0) {
    console.error('CALENDAR_CARDS_NONE: no id/slug/festival_tag cards parsed from FestivalCalendarPage FESTIVAL_RECIPES');
    failed = true;
  }

  for (const card of calCards) {
    const recipe = bySlug.get(card.slug);
    if (!recipe) {
      console.error(`CALENDAR_CARD_BROKEN_SLUG: ${card.id} (${card.festivalTag}) links to missing slug "${card.slug}"`);
      failed = true;
      continue;
    }
    const festivalSlug = card.festivalTag.toLowerCase();
    const festival = findFestivalBySlug(festivalSlug);
    const onFestivalPage = festival ? getFestivalFilteredRecipes(festival, [recipe]).length > 0 : false;
    if (!onFestivalPage) {
      console.error(`CALENDAR_CARD_NOT_ON_PAGE: ${card.id} shows "${card.slug}" under ${card.festivalTag}, but /festival/${festivalSlug} excludes it`);
      failed = true;
    }
  }
}

if (failed) {
  console.error('\ncheck-festival: FAILED');
  process.exit(1);
}
console.log(`check-festival: OK (${cards.length} homepage festival cards + FestivalCalendarPage cards agree with festival pages and recipe tags)`);
