import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');
const { getRelatedRecipes } = await import('../src/utils/recipeCategoryMap.js');

const rows = [['recipe_slug', 'recipe_url_en', 'recipe_url_hi', 'related_slugs', 'related_urls_en']];
for (const r of INITIAL_RECIPES) {
  const slug = r.slug || r.id;
  const related = getRelatedRecipes(r, INITIAL_RECIPES, 5);
  const relatedSlugs = related.map(x => x.slug || x.id).join(';');
  const relatedUrls = related.map(x => `https://www.zaayka.in/recipe/${x.slug || x.id}`).join(';');
  rows.push([
    slug,
    `https://www.zaayka.in/recipe/${slug}`,
    `https://www.zaayka.in/hi/recipe/${slug}`,
    relatedSlugs,
    relatedUrls
  ]);
}

const outDir = path.resolve(rootDir, 'seo');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
const csvPath = path.resolve(outDir, 'internal-links.csv');
const csv = rows.map(r => r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
fs.writeFileSync(csvPath, csv, 'utf8');
console.log('Wrote', csvPath, 'with', rows.length - 1, 'recipes');
