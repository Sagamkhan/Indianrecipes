#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import https from 'https';
import http from 'http';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const { INITIAL_RECIPES } = await import('../src/data/initialRecipes.js');

function sha256Buffer(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith('https') ? https : http;
    const req = lib.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 ZaaykaAudit/1.0' } }, (res) => {
      if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return fetchUrl(res.headers.location).then(resolve).catch(reject);
      }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
    });
    req.on('error', reject);
    req.setTimeout(15000, () => { req.destroy(new Error('timeout')); });
  });
}

const outDir = path.resolve(rootDir, 'reports', 'audit-images-cache');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const rows = [];
const byUrl = new Map();

for (const r of INITIAL_RECIPES) {
  const slug = r.slug || r.id;
  const img = r.image_url || '';
  if (!byUrl.has(img)) byUrl.set(img, []);
  byUrl.get(img).push(slug);
}

console.log('Total recipes:', INITIAL_RECIPES.length);
console.log('Unique image URLs:', byUrl.size);

for (const [imgUrl, slugs] of byUrl.entries()) {
  let hash = 'N/A';
  let note = '';
  try {
    if (imgUrl.startsWith('http://') || imgUrl.startsWith('https://')) {
      const safeName = Buffer.from(imgUrl).toString('base64').replace(/[^a-zA-Z0-9]/g, '_').slice(0, 120);
      const cachePath = path.join(outDir, safeName + '.bin');
      let buf;
      if (fs.existsSync(cachePath)) {
        buf = fs.readFileSync(cachePath);
      } else {
        buf = await fetchUrl(imgUrl);
        fs.writeFileSync(cachePath, buf);
      }
      hash = sha256Buffer(buf);
    } else if (imgUrl.startsWith('/')) {
      const fp = path.resolve(rootDir, 'public', imgUrl.replace(/^\//, ''));
      if (fs.existsSync(fp)) {
        const buf = fs.readFileSync(fp);
        hash = sha256Buffer(buf);
      } else {
        note = 'FILE_NOT_FOUND';
      }
    } else {
      note = 'UNHANDLED_URL';
    }
  } catch (e) {
    note = 'FETCH_ERROR: ' + (e.message || String(e));
  }
  rows.push({ imgUrl, slugs: slugs.join('; '), sha256: hash, note });
}

// Write CSV
const csvPath = path.resolve(rootDir, 'reports', 'image-hashes.csv');
const header = 'image_url,recipe_slugs,sha256,note\n';
const body = rows.map(r => {
  const esc = (s) => '"' + String(s).replace(/"/g, '""') + '"';
  return [esc(r.imgUrl), esc(r.slugs), esc(r.sha256), esc(r.note)].join(',');
}).join('\n');
fs.writeFileSync(csvPath, header + body + '\n', 'utf8');
console.log('Wrote', csvPath);
