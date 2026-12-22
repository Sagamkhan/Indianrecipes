#!/usr/bin/env node
/**
 * Live production health check for Zaayka (www.zaayka.in).
 *
 * Checks the pages Google and readers actually hit:
 *   - homepage and /hi
 *   - one English and one Hindi recipe sampled from the live sitemaps
 *   - robots.txt and sitemap.xml
 *   - retired sitemap URLs must 301/308 to /sitemap.xml
 * and validates status codes, canonical, hreflang, JSON-LD syntax and
 * that a sample of referenced images actually loads.
 *
 * Usage: node scripts/check-live-health.mjs
 * Exit code 1 on any failure.
 */
const SITE = 'https://www.zaayka.in';
const UA = { 'user-agent': 'ZaaykaHealthCheck/1.0' };
const errors = [];
const warnings = [];
const ok = [];

const fail = (m) => errors.push(m);
const warn = (m) => warnings.push(m);
const pass = (m) => ok.push(m);

async function get(url, opts = {}) {
  for (let i = 0; i < 3; i += 1) {
    try { return await fetch(url, { headers: UA, ...opts }); } catch (e) { if (i === 2) throw e; }
  }
}

function meta(html, name, attr = 'name') {
  const re = new RegExp(`<meta\\s+[^>]*${attr}=["']${name}["'][^>]*>`, 'i');
  const tag = (html.match(re) || [])[0] || '';
  return (tag.match(/content=["']([^"']*)["']/i) || [])[1] || '';
}

function link(html, rel) {
  const tags = [...html.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]);
  return tags.filter((t) => (t.match(/rel=["']([^"']+)["']/i) || [])[1]?.toLowerCase() === rel);
}

function attr(tag, name) {
  return (tag.match(new RegExp(`${name}=["']([^"']*)["']`, 'i')) || [])[1] || '';
}

async function checkHtml(url, { requireCanonical = true } = {}) {
  const res = await get(url);
  if (!res || res.status !== 200) { fail(`${url}: HTTP ${res ? res.status : 'fetch failed'}`); return ''; }
  pass(`${url}: 200`);
  const html = await res.text();
  if (requireCanonical) {
    const canonical = link(html, 'canonical').map((t) => attr(t, 'href'))[0];
    if (!canonical) fail(`${url}: missing canonical`);
    else if (!canonical.startsWith(SITE)) fail(`${url}: canonical not on ${SITE}: ${canonical}`);
  }
  const hreflangs = link(html, 'alternate').map((t) => attr(t, 'hreflang').toLowerCase()).filter(Boolean);
  for (const lang of ['en', 'hi', 'x-default']) {
    if (!hreflangs.some((h) => (lang === 'x-default' ? h === 'x-default' : h.startsWith(lang)))) {
      fail(`${url}: missing hreflang ${lang}`);
    }
  }
  let jsonLd = 0;
  for (const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(m[1]); jsonLd += 1; } catch (e) { fail(`${url}: invalid JSON-LD (${e.message.slice(0, 80)})`); }
  }
  if (!jsonLd) warn(`${url}: no JSON-LD found`);
  // sample up to 4 content images
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0])
    .map((t) => attr(t, 'src') || attr(t, 'data-src')).filter(Boolean).slice(0, 4);
  for (const src of imgs) {
    const imgUrl = src.startsWith('http') ? src : SITE + (src.startsWith('/') ? '' : '/') + src;
    const r = await get(imgUrl, { method: 'HEAD' }).catch(() => null);
    if (!r || r.status !== 200) fail(`${url}: broken image ${imgUrl} (HTTP ${r ? r.status : 'fetch failed'})`);
  }
  return html;
}

async function checkRedirect(url) {
  const res = await get(url, { redirect: 'follow' });
  if (!res) { fail(`${url}: fetch failed`); return; }
  const finalPath = new URL(res.url).pathname;
  if (![301, 302, 307, 308, 200].includes(res.status) && !res.ok) fail(`${url}: HTTP ${res.status}`);
  else if (finalPath !== '/sitemap.xml') fail(`${url}: expected redirect to /sitemap.xml, ended at ${res.url}`);
  else pass(`${url}: redirects to /sitemap.xml`);
}

async function main() {
  console.log(`Zaayka live health check - ${new Date().toISOString()}\n----------------`);
  await checkHtml(`${SITE}/`);
  await checkHtml(`${SITE}/hi`);

  const index = await (await get(`${SITE}/sitemap.xml`)).text();
  const sitemaps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  const recipes = await (await get(sitemaps.find((u) => u.includes('sitemap-recipes')))).text();
  const hindi = await (await get(sitemaps.find((u) => u.includes('sitemap-hindi')))).text();
  const firstEn = (recipes.match(/<loc>([^<]+)<\/loc>/) || [])[1];
  const firstHi = (hindi.match(/<loc>([^<]*\/hi\/recipe\/[^<]+)<\/loc>/) || [])[1];
  if (firstEn) await checkHtml(firstEn);
  if (firstHi) await checkHtml(firstHi);

  const robots = await get(`${SITE}/robots.txt`);
  if (robots.status === 200 && (await robots.text()).includes('Sitemap:')) pass('/robots.txt: 200 with Sitemap');
  else fail(`/robots.txt: HTTP ${robots.status} or missing Sitemap`);

  const sm = await get(`${SITE}/sitemap.xml`);
  if (sm.status === 200 && (await sm.text()).includes('<sitemapindex')) pass('/sitemap.xml: 200 sitemap index');
  else fail(`/sitemap.xml: HTTP ${sm.status} or not a sitemap index`);

  await checkRedirect(`${SITE}/sitemap-posts.xml`);
  await checkRedirect(`${SITE}/sitemap-pages.xml`);

  for (const m of ok) console.log(`OK   ${m}`);
  for (const m of warnings) console.log(`WARN ${m}`);
  for (const m of errors) console.log(`FAIL ${m}`);
  console.log(`\n${errors.length ? 'FAIL' : 'PASS'} - ${errors.length} error(s), ${warnings.length} warning(s), ${ok.length} OK`);
  if (errors.length) process.exitCode = 1;
}

main().catch((e) => { console.error(e.stack || e.message); process.exitCode = 1; });
