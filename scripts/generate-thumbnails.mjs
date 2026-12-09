#!/usr/bin/env node
/**
 * Generates labelled text-thumbnail SVGs for every recipe that has no real
 * photo (Kami/image-restore Step 3). Cards are flat design, not photographs:
 * category flat colour, dish name (EN + HI when available), one simple
 * line icon, and a visible "Photo coming soon" label. No two cards share
 * the same (icon, layout, accent-bar) combination within a category, and
 * no two files are byte-identical.
 *
 * Run after adding recipes: node scripts/generate-thumbnails.mjs
 * Enforced by scripts/check-images.js (existence, uniqueness, label).
 */
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const rootDir = path.resolve(path.dirname(__filename), '..');

const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');

const PALETTES = {
  orange: { name: 'Paneer & Mughlai', accent: '#F97316', bg: '#FFF7ED' },
  amber: { name: 'Biryani & Pulao', accent: '#B45309', bg: '#FFFBEB' },
  green: { name: 'Dal & Sabzi', accent: '#15803D', bg: '#F0FDF4' },
  red: { name: 'Street Food & Chaat', accent: '#DC2626', bg: '#FEF2F2' },
  magenta: { name: 'Mithai & Vrat', accent: '#A21CAF', bg: '#FDF4FF' },
  rose: { name: 'Non-Veg', accent: '#9F1239', bg: '#FFF1F2' },
  blue: { name: 'Global & Fusion', accent: '#0369A1', bg: '#F0F9FF' },
  stone: { name: 'Essentials & Spices', accent: '#57534E', bg: '#FAFAF9' }
};

const MITHAI_RE = /katli|ladoo|barfi|jamun|mysore|gujiya|phirni|khurma|thandai|modak|mathri|kheer|seviyan/;

function paletteKey(r) {
  const s = `${r.slug} ${r.title || ''}`.toLowerCase();
  const cat = (r.category_label || '').toLowerCase();
  if (/biryani|pulao/.test(s) || cat.includes('rice dishes')) return 'amber';
  if (/garam-masala|chutney/.test(r.slug)) return 'stone';
  if (MITHAI_RE.test(s) || cat.includes('sweets') || /vrat|kuttu|navratri|sabudana/.test(s)) return 'magenta';
  if (r.dietary_type === 'non_veg') return 'rose';
  if (/paneer|shahi|kofta|mughlai/.test(s)) return 'orange';
  if (/chaat|tikki|vada-pav|vada pav|pav-bhaji|pav bhaji|pakora|maggi|kachori|momos|dosa|poha|cheela|uttapam|khaman|dhokla/.test(s) || cat.includes('chaat') || cat.includes('street')) return 'red';
  if (/falafel|edamame|manchurian|fried-rice|fried rice|ice-cream|ice cream|indo-chinese/.test(s)) return 'blue';
  return 'green';
}

function iconKey(r) {
  const s = `${r.slug} ${r.title || ''}`.toLowerCase();
  if (/modak/.test(s)) return 'modak';
  if (/thandai/.test(s)) return 'kulhad';
  if (/phirni/.test(s)) return 'kulhad';
  if (/biryani|pulao|jeera-rice|jeera rice/.test(s)) return 'pot';
  if (/dosa/.test(s)) return 'cone';
  if (/momos/.test(s)) return 'momo';
  if (/fish/.test(s)) return 'fish';
  if (/anda|egg/.test(s)) return 'egg';
  if (/chicken/.test(s)) return 'drumstick';
  if (/tikka|tandoori/.test(s)) return 'flame';
  if (/garam-masala/.test(s)) return 'spicejar';
  if (/chutney/.test(s)) return 'dipbowl';
  if (/puri|bhature|paratha/.test(s)) return 'roti';
  if (MITHAI_RE.test(s) || /kheer|seviyan|khurma/.test(s)) return /kheer|seviyan/.test(s) ? 'bowl' : 'sweetbox';
  if (/dal/.test(s)) return 'pot';
  if (/edamame|salad/.test(s)) return 'leaf';
  return 'bowl';
}

const ICONS = {
  pot: '<path d="M-70 10 L70 10 L62 78 Q60 92 46 92 L-46 92 Q-60 92 -62 78 Z M-78 10 L78 10 M-30 -12 Q0 -34 30 -12 M0 -12 L0 -2 M-34 -44 q10 -14 0 -26 M0 -48 q10 -14 0 -26 M34 -44 q10 -14 0 -26"/>',
  bowl: '<path d="M-78 -6 L78 -6 Q70 58 6 66 L-6 66 Q-70 58 -78 -6 M-84 -6 L84 -6 M18 -58 L46 -30 M52 -64 L24 -24"/>',
  sweetbox: '<path d="M0 -72 L66 0 L0 72 L-66 0 Z M-34 0 L34 0 M0 -36 L0 36"/>',
  leaf: '<path d="M-62 62 Q-70 -50 62 -66 Q66 52 0 66 Q-40 70 -62 62 M-58 58 Q-20 6 44 -44"/>',
  flame: '<path d="M0 -78 Q44 -30 44 8 Q44 52 0 74 Q-44 52 -44 8 Q-44 -22 -18 -38 Q-20 -12 -6 -4 Q-10 -40 0 -78 Z"/>',
  fish: '<path d="M-72 0 Q-30 -42 30 -30 Q66 -22 78 0 Q66 22 30 30 Q-30 42 -72 0 M78 0 L96 -26 L96 26 Z M-38 -8 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0"/>',
  egg: '<path d="M0 -66 Q40 -66 40 -6 Q40 48 0 66 Q-40 48 -40 -6 Q-40 -66 0 -66 M0 -18 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0"/>',
  drumstick: '<path d="M-24 -58 a44 44 0 1 1 -34 62 M-44 14 L-64 52 M-64 52 a13 13 0 1 0 -16 -18 a13 13 0 1 0 24 6"/>',
  kulhad: '<path d="M-52 -34 L52 -34 L40 66 Q38 78 24 78 L-24 78 Q-38 78 -40 66 Z M-58 -34 a58 16 0 0 0 116 0 M-58 -34 L58 -34"/>',
  roti: '<path d="M0 -68 a68 68 0 1 0 0.1 0 M-30 -24 h0.1 M18 -36 h0.1 M34 10 h0.1 M-14 22 h0.1 M-40 34 h0.1 M8 44 h0.1"/>',
  cone: '<path d="M-56 -60 L56 -60 L10 72 Q0 80 -10 72 Z M-22 -60 L-2 40 M22 -60 L6 44"/>',
  momo: '<path d="M-70 30 Q-66 -44 0 -52 Q66 -44 70 30 Q36 52 0 52 Q-36 52 -70 30 M-70 30 L70 30 M-34 -38 q8 22 2 44 M0 -50 q6 26 0 52 M34 -38 q-8 22 -2 44"/>',
  spicejar: '<path d="M-40 -58 L40 -58 L40 -38 L-40 -38 Z M-52 -38 L52 -38 L52 66 Q52 76 42 76 L-42 76 Q-52 76 -52 66 Z M-28 6 h0.1 M0 -12 h0.1 M26 10 h0.1 M-10 34 h0.1 M22 44 h0.1 M-32 52 h0.1"/>',
  modak: '<path d="M0 -78 Q36 -34 36 8 Q36 44 0 58 Q-36 44 -36 8 Q-36 -34 0 -78 M-58 66 L58 66 M-40 34 Q0 52 40 34"/>',
  dipbowl: '<path d="M-78 6 L78 6 Q72 62 8 68 L-8 68 Q-72 62 -78 6 M-58 -8 q14 -12 28 0 q14 -12 28 0 q14 -12 28 0 q14 -12 28 0"/>'
};

function cleanDishName(title) {
  if (!title) return '';
  let t = String(title).split('(')[0].trim();
  t = t.split(':')[0].trim();
  t = t.replace(/\s*Recipe\s*$/i, '').trim();
  t = t.replace(/\s*रेसिपी\s*$/, '').trim();
  t = t.replace(/\s+/g, ' ');
  return t;
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function wrapLines(text, maxChars) {
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > maxChars && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = (cur + ' ' + w).trim();
    }
  }
  if (cur) lines.push(cur);
  if (lines.length > 2) {
    const cut = lines.slice(0, 2);
    cut[1] = cut[1].replace(/\s*\S*$/, '…');
    return cut;
  }
  return lines;
}

function slugHash(slug) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h;
}

const outDir = path.join(rootDir, 'public/images/thumbnails');
fs.mkdirSync(outDir, { recursive: true });

const targets = INITIAL_RECIPES.filter((r) => r.image_placeholder === true || !r.image_url);
const usedByCategory = new Map(); // palette -> Set(icon|pos|bar)
const hashes = new Map();
const rows = [];

for (const r of [...targets].sort((a, b) => String(a.slug).localeCompare(String(b.slug)))) {
  const slug = r.slug;
  const pal = PALETTES[paletteKey(r)];
  const icon = iconKey(r);
  const h = slugHash(slug);
  let posIdx = h % 3; // 0 top, 1 middle, 2 bottom (text block anchor)
  let barIdx = Math.floor(h / 3) % 3; // 0 left, 1 top, 2 none
  const positions = ['top', 'middle', 'bottom'];
  const bars = ['left', 'top', 'none'];
  const catKey = pal.name;
  if (!usedByCategory.has(catKey)) usedByCategory.set(catKey, new Set());
  const used = usedByCategory.get(catKey);
  let combo = `${icon}|${positions[posIdx]}|${bars[barIdx]}`;
  let guard = 0;
  while (used.has(combo) && guard < 27) {
    barIdx = (barIdx + 1) % 3;
    if (barIdx === 0) posIdx = (posIdx + 1) % 3;
    combo = `${icon}|${positions[posIdx]}|${bars[barIdx]}`;
    guard++;
  }
  used.add(combo);
  const textPos = positions[posIdx];
  const bar = bars[barIdx];

  const enName = cleanDishName(r.title);
  const hiName = cleanDishName(r.title_hi || '');
  const fontSize = enName.length > 34 ? 40 : enName.length > 24 ? 48 : 56;
  const maxChars = fontSize >= 54 ? 21 : fontSize >= 46 ? 26 : 32;
  const enLines = wrapLines(enName, maxChars);
  const hiLines = hiName && hiName !== enName ? wrapLines(hiName, 30) : [];

  // Layout geometry (800x600 canvas). Chip occupies y>=532 at bottom-right,
  // so the text block is anchored clear of it in every layout.
  const lineH = fontSize + 14;
  const hiBlockH = hiLines.length ? 34 + (hiLines.length - 1) * 44 : 0;
  const blockH = (enLines.length - 1) * lineH + hiBlockH; // first-baseline -> last-baseline
  let iconX = 400, iconY, titleY;
  if (textPos === 'top') {
    titleY = 118;
    iconY = Math.min(452, titleY + blockH + 112);
  } else if (textPos === 'bottom') {
    titleY = 508 - blockH;
    iconY = Math.max(150, titleY - 128);
  } else {
    const total = 190 + 36 + blockH + fontSize;
    const top0 = Math.max(48, (600 - total) / 2);
    iconY = top0 + 95;
    titleY = top0 + 190 + 36 + fontSize * 0.78;
  }

  let barSvg = '';
  if (bar === 'left') barSvg = `<rect x="0" y="0" width="20" height="600" fill="${pal.accent}"/>`;
  if (bar === 'top') barSvg = `<rect x="0" y="0" width="800" height="20" fill="${pal.accent}"/>`;

  const deco = `<circle cx="712" cy="512" r="150" fill="${pal.accent}" opacity="0.08"/><circle cx="96" cy="96" r="84" fill="${pal.accent}" opacity="0.07"/>`;

  const titleSvg = enLines
    .map((l, i) => `<text x="400" y="${titleY + i * lineH}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${fontSize}" font-weight="700" fill="#292524">${esc(l)}</text>`)
    .join('');
  const hiStartY = titleY + (enLines.length - 1) * lineH + 46;
  const hiSvg = hiLines
    .map((l, i) => `<text x="400" y="${hiStartY + i * 44}" text-anchor="middle" font-family="'Noto Sans Devanagari', Arial, sans-serif" font-size="34" font-weight="600" fill="#57534E">${esc(l)}</text>`)
    .join('');

  const labelSvg = `<g><rect x="480" y="532" width="296" height="44" rx="22" fill="${pal.accent}"/><text x="628" y="562" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="700" fill="#FFFFFF">Photo coming soon</text></g>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" role="img" aria-label="Text thumbnail for ${esc(enName)}. No photo available yet.">
<title>Text thumbnail for ${esc(enName)}. No photo available yet.</title>
<rect x="0" y="0" width="800" height="600" fill="${pal.bg}"/>
${deco}
${barSvg}
<g transform="translate(${iconX} ${iconY}) scale(1.15)" fill="none" stroke="${pal.accent}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">${ICONS[icon] || ICONS.bowl}</g>
${titleSvg}
${hiSvg}
${labelSvg}
</svg>
`;

  const file = path.join(outDir, `${slug}.svg`);
  fs.writeFileSync(file, svg, 'utf8');
  const hash = crypto.createHash('sha256').update(svg).digest('hex');
  if (hashes.has(hash)) {
    console.error(`THUMBNAIL_DUPLICATE_HASH: ${slug} collides with ${hashes.get(hash)}`);
    process.exit(1);
  }
  hashes.set(hash, slug);
  rows.push({ slug, palette: pal.name, icon, textPos, bar });
}

for (const row of rows.sort((a, b) => a.slug.localeCompare(b.slug))) {
  console.log(`${row.slug} | ${row.palette} | ${row.icon} | text=${row.textPos} | bar=${row.bar}`);
}
console.log(`generate-thumbnails: wrote ${rows.length} unique SVGs to public/images/thumbnails/`);
