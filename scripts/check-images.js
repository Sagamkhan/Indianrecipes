#!/usr/bin/env node
/**
 * Build-time check: no two recipe slugs share the same primary image path,
 * and every recipe has an image_url or is explicitly marked placeholder.
 * (Perceptual hash check is optional and not enforced here without native deps.)
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');

let failed = false;
const byImage = new Map();

for (const r of INITIAL_RECIPES) {
  const slug = r.slug || r.id;
  const img = (r.image_url || '').trim();
  const placeholder = r.image_placeholder === true;

  if (!img && !placeholder) {
    console.error(`MISSING_IMAGE: recipe "${slug}" has no image_url and is not image_placeholder:true`);
    failed = true;
    continue;
  }
  if (placeholder) continue; // allowed to have no shared real image enforcement beyond presence

  if (!byImage.has(img)) byImage.set(img, []);
  byImage.get(img).push(slug);
}

for (const [img, slugs] of byImage.entries()) {
  if (slugs.length > 1) {
    console.error(`DUPLICATE_IMAGE_PATH: "${img}" used by: ${slugs.join(', ')}`);
    failed = true;
  }
}

if (failed) {
  console.error('\ncheck-images: FAILED');
  process.exit(1);
}
console.log('check-images: OK');
