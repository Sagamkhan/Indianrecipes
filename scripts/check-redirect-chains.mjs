#!/usr/bin/env node
/**
 * Redirect hop guard (Kami #4 - 2-hop redirect chains).
 *
 * Production runs on Vercel (public/_redirects is a mirror only), so this
 * guards the live config in vercel.json:
 *
 *  1. The apex-host catch-all (`/:path*` with `has: host zaayka.in`) must be
 *     the LAST redirect rule, otherwise it swallows every request to the apex
 *     host before the legacy path rules can run.
 *  2. Every path rule must target the canonical host ABSOLUTELY
 *     (`https://www.zaayka.in/...`). A relative destination re-resolves on
 *     the requesting host, so an apex request would bounce apex -> apex -> www
 *     (extra hop) instead of going straight to the final www URL.
 *  3. No rule may redirect to a path that is itself a redirect source
 *     (client-visible A -> B -> C chains).
 *
 * Note: the FIRST hop of `http://zaayka.in -> https://zaayka.in` is Vercel's
 * mandatory CDN HTTP->HTTPS 308 (same host, documented, not configurable).
 * This script guards everything after that platform-mandated hop.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const CANON = 'https://www.zaayka.in';

const cfg = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'));
const redirects = cfg.redirects || [];
let failed = false;
const fail = (msg) => {
  console.error(`REDIRECT_HOP_FAIL: ${msg}`);
  failed = true;
};

if (redirects.length === 0) {
  fail('vercel.json has no redirects array');
} else {
  // --- 1. host catch-all must be last -----------------------------------
  const hostIdx = [];
  redirects.forEach((r, i) => { if (r.has) hostIdx.push(i); });
  if (hostIdx.length !== 1) {
    fail(`expected exactly 1 host-conditioned redirect, found ${hostIdx.length}`);
  } else if (hostIdx[0] !== redirects.length - 1) {
    fail(`apex host catch-all must be the LAST rule (index ${hostIdx[0]} of ${redirects.length}) - ` +
         'legacy path rules must run first so apex requests resolve in one hop');
  }

  const pathRules = redirects.filter((r) => !r.has);

  // --- 2. absolute canonical destinations -------------------------------
  for (const r of pathRules) {
    if (/:path|:splat|:index/.test(r.destination)) {
      fail(`rule ${r.source} -> ${r.destination}: path params are only allowed in the host catch-all`);
    }
    if (!r.destination.startsWith(`${CANON}/`)) {
      fail(`rule ${r.source} -> ${r.destination}: destination must start with ${CANON}/ ` +
           '(absolute canonical host, otherwise apex requests take an extra hop)');
    }
  }

  // --- 3. no A -> B -> C chains -----------------------------------------
  const literalSources = new Set(
    pathRules.map((r) => r.source.split('?')[0].replace(/\/+$/, '') || '/')
  );
  for (const r of pathRules) {
    let destPath;
    try {
      destPath = new URL(r.destination).pathname.replace(/\/+$/, '') || '/';
    } catch {
      fail(`rule ${r.source} -> ${r.destination}: destination is not a valid absolute URL`);
      continue;
    }
    if (literalSources.has(destPath)) {
      fail(`chain: ${r.source} -> ${r.destination} continues into another redirect (${destPath})`);
    }
  }

  if (!failed) {
    console.log(`check-redirect-chains: OK (${pathRules.length} path rules all absolute to ${CANON}, host catch-all last, 0 chains)`);
  }
}

process.exit(failed ? 1 : 0);
