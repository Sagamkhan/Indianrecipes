#!/usr/bin/env node
/**
 * Build-time check: no two recipe slugs share the same primary image path,
 * every recipe has an image_url or is explicitly marked placeholder, and
 * every local /images/recipes/* image_url points at a file in public/.
 * (Perceptual hash check is optional and not enforced here without native deps.)
 */
import fs from 'fs';
import crypto from 'crypto';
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

  // A local image_url must point at a file that actually exists in public/,
  // so a typo'd path can never silently render a broken image.
  if (img.startsWith('/images/recipes/') && !fs.existsSync(path.join(rootDir, 'public', img))) {
    console.error(`MISSING_LOCAL_IMAGE_FILE: recipe "${slug}" image_url ${img} has no file at public${img}`);
    failed = true;
  }

  if (!byImage.has(img)) byImage.set(img, []);
  byImage.get(img).push(slug);
}

for (const [img, slugs] of byImage.entries()) {
  if (slugs.length > 1) {
    console.error(`DUPLICATE_IMAGE_PATH: "${img}" used by: ${slugs.join(', ')}`);
    failed = true;
  }
}

// Identical file bytes under different paths are also a duplicate photo
// (the same picture claimed for two different dishes).
const byHash = new Map();
for (const r of INITIAL_RECIPES) {
  const img = (r.image_url || '').trim();
  if (!img.startsWith('/images/recipes/')) continue;
  const abs = path.join(rootDir, 'public', img);
  if (!fs.existsSync(abs)) continue; // reported by the existence check below
  const hash = crypto.createHash('md5').update(fs.readFileSync(abs)).digest('hex');
  if (!byHash.has(hash)) byHash.set(hash, []);
  byHash.get(hash).push(`${r.slug} (${img})`);
}
for (const [hash, owners] of byHash.entries()) {
  if (owners.length > 1) {
    console.error(`DUPLICATE_IMAGE_CONTENT: identical photo bytes (md5 ${hash}) used by: ${owners.join(', ')}`);
    failed = true;
  }
}

// Every placeholder recipe must have a shoot brief in photos/briefs.md, so a
// recipe added without a photo can never slip in unnoticed (recurrence guard
// for the missing-photos deficiency). Regenerate briefs when recipes change.
const briefsPath = path.join(rootDir, 'photos', 'briefs.md');
const briefSlugs = new Set(
  fs.existsSync(briefsPath)
    ? [...fs.readFileSync(briefsPath, 'utf8').matchAll(/### `([a-z0-9-]+)`/g)].map((m) => m[1])
    : []
);
let photoCount = 0;
let placeholderCount = 0;
for (const r of INITIAL_RECIPES) {
  const img = (r.image_url || '').trim();
  if (img.startsWith('/images/recipes/')) {
    photoCount++;
  } else {
    placeholderCount++;
    if (!briefSlugs.has(r.slug)) {
      console.error(`PHOTO_BRIEF_MISSING: placeholder recipe "${r.slug}" has no brief in photos/briefs.md (regenerate briefs and commit them)`);
      failed = true;
    }
  }
}

// --- No stock photo may be presented as a real dish photo -----------------
// Hard-coded third-party photography (Unsplash/Wikimedia/etc.) is allowed only
// in files that are explicitly exempted below (user avatars, admin tooling,
// generic image optimizers, and seeded demo content tracked separately).
const EXTERNAL_PHOTO_ALLOWLIST = new Set([
  'src/context/AuthContext.jsx',        // demo user avatars
  'src/pages/ProfilePage.jsx',          // avatar fallback
  'src/pages/LoginPage.jsx',            // avatar fallback
  'src/pages/AdminPage.jsx',            // admin-only preview thumbnails
  'src/context/AdminContext.jsx',       // admin-only seeded records
  'src/pages/AdminRecipeFormPage.jsx',  // admin form placeholder
]);
const EXTERNAL_PHOTO_RE = /https?:\/\/(?:images\.unsplash\.com\/photo-|thumb\.wikimedia\.org\/|live\.staticflickr\.com\/|[^'"\s]+\.(?:jpg|jpeg|png|webp)\?utm_source)/;

function walkSources(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist') continue;
      walkSources(full, out);
    } else if (/\.(js|jsx|mjs)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

for (const dir of ['src']) {
  const abs = path.join(rootDir, dir);
  if (!fs.existsSync(abs)) continue;
  for (const file of walkSources(abs)) {
    const rel = path.relative(rootDir, file).split(path.sep).join('/');
    if (EXTERNAL_PHOTO_ALLOWLIST.has(rel)) continue;
    fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      if (EXTERNAL_PHOTO_RE.test(line)) {
        console.error(`STOCK_PHOTO: ${rel}:${i + 1} hard-codes a third-party photo: ${line.trim().slice(0, 110)}`);
        failed = true;
      }
    });
  }
}

// --- Image-restore Step 5: exactly one labelled image per recipe ---------
// Every recipe must carry exactly one image_url: a verified photo under
// /images/recipes/<slug>.webp (with its -card variant) OR its own labelled
// text thumbnail under /images/thumbnails/<slug>.svg. No recipe may be
// imageless, and no thumbnail may be shared or unlabelled.
let thumbnailCount = 0;
const thumbHashes = new Map();
for (const r of INITIAL_RECIPES) {
  const slug = r.slug || r.id;
  const img = (r.image_url || '').trim();
  if (!img) {
    console.error(`MISSING_IMAGE_URL: recipe "${slug}" has no image_url (photo or thumbnail required)`);
    failed = true;
    continue;
  }
  if (img.startsWith('/images/thumbnails/')) {
    thumbnailCount++;
    const expected = `/images/thumbnails/${slug}.svg`;
    if (img !== expected) {
      console.error(`THUMBNAIL_PATH_MISMATCH: recipe "${slug}" must use its own ${expected}, got ${img}`);
      failed = true;
    }
    const abs = path.join(rootDir, 'public', img);
    if (!fs.existsSync(abs)) {
      console.error(`MISSING_THUMBNAIL_FILE: recipe "${slug}" image_url ${img} has no file at public${img}`);
      failed = true;
      continue;
    }
    const svg = fs.readFileSync(abs, 'utf8');
    if (!/Photo coming soon|Thumbnail/.test(svg)) {
      console.error(`THUMBNAIL_UNLABELLED: ${img} contains no "Photo coming soon"/"Thumbnail" label`);
      failed = true;
    }
    const hash = crypto.createHash('sha256').update(svg).digest('hex');
    if (thumbHashes.has(hash)) {
      console.error(`DUPLICATE_THUMBNAIL: ${img} is byte-identical to ${thumbHashes.get(hash)}`);
      failed = true;
    }
    thumbHashes.set(hash, img);
  } else if (img.startsWith('/images/recipes/')) {
    const cardImg = img.replace(/\.webp$/, '-card.webp');
    if (!fs.existsSync(path.join(rootDir, 'public', cardImg))) {
      console.error(`MISSING_CARD_VARIANT: recipe "${slug}" photo ${img} has no card variant ${cardImg}`);
      failed = true;
    }
  }
}

// No reader-facing text may claim a thumbnail recipe was photographed/cooked
// by the author. (User-submitted review text such as "Your photo review"
// is unaffected: the patterns require an authorial "we/our" claim.)
const PHOTO_CLAIM_RE = /\bour photo\b|\bwe cooked\b|photographed by us|\bour own photo\b|\bwe photographed\b/i;
for (const dir of ['src/pages', 'src/components']) {
  const abs = path.join(rootDir, dir);
  if (!fs.existsSync(abs)) continue;
  for (const file of walkSources(abs)) {
    const rel = path.relative(rootDir, file).split(path.sep).join('/');
    fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      if (PHOTO_CLAIM_RE.test(line)) {
        console.error(`PHOTO_CLAIM: ${rel}:${i + 1} claims author photography: ${line.trim().slice(0, 110)}`);
        failed = true;
      }
    });
  }
}

if (failed) {
  console.error('\ncheck-images: FAILED');
  process.exit(1);
}
console.log(`check-images: OK (${photoCount} recipes with photos, ${thumbnailCount} labelled thumbnails, ${placeholderCount} placeholders all briefed in photos/briefs.md)`);
