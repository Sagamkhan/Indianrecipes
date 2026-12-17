#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(root, p));

let fails = 0;
const ok = (m) => console.log(`OK   ${m}`);
const bad = (m) => { fails++; console.log(`FAIL ${m}`); };

console.log('\nZaayka SEO basics\n-----------------');

const robots = read('public/robots.txt');
if (/Sitemap:\s*https:\/\/www\.zaayka\.in\/sitemap\.xml/i.test(robots)) ok('robots.txt has sitemap'); else bad('robots.txt missing sitemap URL');
if (/Disallow:\s*\/zaayka-control-786/.test(robots)) ok('robots.txt blocks admin route'); else bad('robots.txt should block admin route');

for (const f of ['public/sitemap.xml','public/sitemap-recipes.xml','public/robots.txt','public/llms.txt','public/ads.txt']) {
  if (exists(f)) ok(`${f} exists`); else bad(`${f} missing`);
}

const index = read('index.html');
if (index.includes('rel="canonical"')) ok('index.html has canonical'); else bad('index.html missing canonical');
if (index.includes('name="viewport"')) ok('index.html has viewport'); else bad('index.html missing viewport');

const seo = read('src/utils/seoMetadata.js');
if (seo.includes("https://www.zaayka.in")) ok('seoMetadata base URL present'); else bad('seoMetadata missing base URL');

console.log('-----------------');
if (fails) { console.log(`${fails} SEO issue(s) found.`); process.exitCode = 1; }
else console.log('SEO basics passed.');
