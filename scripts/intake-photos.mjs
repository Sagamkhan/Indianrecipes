#!/usr/bin/env node
/**
 * Photo intake: turn owner-supplied dish photos into the site's WebP variants.
 *
 * Drop files into photos/incoming/ named <slug>.<jpg|jpeg|png|webp>, where
 * <slug> is an existing recipe slug (see photos/briefs.md), then run:
 *
 *   npm run photos:intake
 *
 * For each valid input it writes (overwriting the AI-generated placeholder):
 *   public/images/recipes/<slug>.webp        1200x900  base (site standard 4:3)
 *   public/images/recipes/<slug>-card.webp    400x300  list card (required by check-images)
 *   public/images/recipes/<slug>-og.webp     1200x630  Open Graph / share card
 *
 * Covers are centre-cropped, output is sRGB WebP, and EXIF (including GPS)
 * is stripped. The recipe's image_url already points at these paths, so no
 * data file changes. Overwrites are safe: the replaced placeholder stays
 * recoverable from git history.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const inDir = path.join(rootDir, 'photos', 'incoming');
const outDir = path.join(rootDir, 'public', 'images', 'recipes');

const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');
const slugs = new Set(INITIAL_RECIPES.map((r) => r.slug));

const EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const VARIANTS = [
  { suffix: '', width: 1200, height: 900, quality: 80, label: 'base' },
  { suffix: '-card', width: 400, height: 300, quality: 82, label: 'card' },
  { suffix: '-og', width: 1200, height: 630, quality: 80, label: 'og' },
];

if (!fs.existsSync(inDir)) fs.mkdirSync(inDir, { recursive: true });

const inputs = fs
  .readdirSync(inDir)
  .filter((f) => EXTS.has(path.extname(f).toLowerCase()));

if (inputs.length === 0) {
  console.log('photos/intake: nothing to do - no image files in photos/incoming/');
  console.log('  drop <slug>.jpg (or .png / .webp) there and re-run: npm run photos:intake');
  process.exit(0);
}

let ok = 0;
const errors = [];
for (const file of inputs.sort()) {
  const slug = path.basename(file, path.extname(file)).toLowerCase();
  const src = path.join(inDir, file);
  if (!slugs.has(slug)) {
    errors.push(`${file}: UNKNOWN_SLUG - no recipe with slug "${slug}"`);
    continue;
  }
  try {
    const meta = await sharp(src).rotate().metadata();
    const written = [];
    for (const v of VARIANTS) {
      const out = path.join(outDir, `${slug}${v.suffix}.webp`);
      const buf = await sharp(src)
        .rotate() // honour EXIF orientation before cropping
        .resize(v.width, v.height, { fit: 'cover', position: 'centre' })
        .webp({ quality: v.quality, srgb: true })
        .toBuffer();
      fs.writeFileSync(out, buf);
      written.push(`${v.label} ${v.width}x${v.height} ${Math.round(buf.length / 1024)}KB`);
    }
    const warn =
      (meta.width || 0) < 1200
        ? `  (source only ${meta.width}px wide - briefs ask for >=1200px)`
        : '';
    console.log(`OK   ${file} -> ${slug}.webp  [${written.join(', ')}]${warn}`);
    ok++;
  } catch (e) {
    errors.push(`${file}: DECODE_FAILED - ${e.message}`);
  }
}

console.log(
  `\nphotos/intake: ${ok} photo(s) written to public/images/recipes/, ${errors.length} error(s)`
);
for (const e of errors) console.error(`  ERROR ${e}`);
console.log('Next: npm test && git add public/images/recipes photos/incoming && git commit');
process.exit(errors.length ? 1 : 0);
