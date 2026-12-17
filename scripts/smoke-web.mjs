#!/usr/bin/env node
/**
 * Headless smoke test for key public routes.
 * Requires a local Chromium/Chrome (same as store:screenshots).
 *
 *   pnpm build
 *   pnpm smoke:web
 */
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const PORT = Number(process.env.SMOKE_PORT || 4175);
const BASE = `http://127.0.0.1:${PORT}`;

const ROUTES = [
  '/', '/all-recipes', '/recipe/hyderabadi-dum-biryani', '/pantry',
  '/festivals', '/categories', '/hi', '/privacy-policy', '/about', '/contact',
  '/terms-and-conditions', '/festival/diwali-special-recipes',
];

function findBrowser() {
  for (const c of [process.env.CHROME_PATH, 'chromium', 'chromium-browser', 'google-chrome', 'google-chrome-stable',
    '/data/user/0/ai.antigem/files/usr/lib/chromium/chrome-wrapper']) {
    if (!c) continue;
    if (c.includes('/')) { if (fs.existsSync(c)) return c; continue; }
    try { const f = execFileSync('which', [c], { encoding: 'utf8' }).trim(); if (f) return f; } catch {}
  }
  return null;
}

function waitForPort(port, timeoutMs = 30000) {
  const started = Date.now();
  return new Promise((resolve, reject) => {
    const tryOnce = () => {
      const socket = net.connect({ host: '127.0.0.1', port }, () => { socket.destroy(); resolve(); });
      socket.on('error', () => { socket.destroy(); if (Date.now() - started > timeoutMs) reject(new Error('preview timeout')); else setTimeout(tryOnce, 400); });
    }; tryOnce();
  });
}

function connectCDP(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 0; const pending = new Map(); const listeners = new Map();
    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id) { const e = pending.get(msg.id); if (!e) return; pending.delete(msg.id); msg.error ? e.reject(new Error(msg.error.message)) : e.resolve(msg.result); return; }
      (listeners.get(msg.method) || []).forEach((h) => h(msg.params));
    };
    ws.onerror = () => reject(new Error('ws error'));
    ws.onopen = () => resolve({
      send(method, params = {}) { const id = ++nextId; return new Promise((res, rej) => { pending.set(id, { resolve: res, reject: rej }); ws.send(JSON.stringify({ id, method, params })); }); },
      on(method, handler) { listeners.set(method, [...(listeners.get(method) || []), handler]); },
      close() { try { ws.close(); } catch {} },
    });
  });
}

async function waitForDevtoolsPort(proc) {
  return new Promise((resolve, reject) => {
    let buffer = '';
    const onData = (chunk) => { buffer += chunk.toString(); const m = buffer.match(/DevTools listening on (ws:\/\/[^\s]+)/); if (m) { cleanup(); resolve(m[1]); } };
    const onExit = () => { cleanup(); reject(new Error('Chrome exited early')); };
    const cleanup = () => { proc.stderr.off('data', onData); proc.off('exit', onExit); };
    proc.stderr.on('data', onData); proc.on('exit', onExit);
    setTimeout(() => { cleanup(); reject(new Error('DevTools timeout')); }, 30000).unref?.();
  });
}

async function getPageTarget(browserWsUrl) {
  const port = new URL(browserWsUrl).port;
  for (let i = 0; i < 40; i += 1) {
    try { const res = await fetch(`http://127.0.0.1:${port}/json/list`); const t = (await res.json()).find((x) => x.type === 'page'); if (t?.webSocketDebuggerUrl) return t.webSocketDebuggerUrl; } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('No page target');
}

async function main() {
  if (!fs.existsSync(path.join(dist, 'index.html'))) { console.error('dist/ missing. Run pnpm build first.'); process.exitCode = 1; return; }
  const browser = findBrowser();
  if (!browser) { console.log('SKIP smoke:web (no Chromium found). Set CHROME_PATH to enable.'); return; }

  const preview = spawn(process.execPath, [path.join(root, 'node_modules/vite/bin/vite.js'), 'preview', '--port', String(PORT), '--strictPort'], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
  const profileDir = fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'zaayka-smoke-'));
  let chrome; let page; let failures = 0;
  try {
    await waitForPort(PORT);
    chrome = spawn(browser, ['--headless=new','--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--user-data-dir='+profileDir,'--remote-debugging-port=0','about:blank'], { stdio: ['ignore','ignore','pipe'] });
    const browserWs = await waitForDevtoolsPort(chrome);
    page = await connectCDP(await getPageTarget(browserWs));
    await page.send('Page.enable'); await page.send('Runtime.enable');
    await page.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 800, deviceScaleFactor: 2, mobile: true });
    await page.send('Page.addScriptToEvaluateOnNewDocument', { source: `try{localStorage.setItem('zaayka_cookie_consent','accepted');localStorage.setItem('zaayka_pwa_installed','true');}catch(e){}` });

    async function checkPage(route) {
      const errors = [];
      const onConsole = (p) => { if (p.type === 'error') errors.push((p.args||[]).map(a=>a.value??a.description??'').join(' ').slice(0,180)); };
      const onExc = (p) => errors.push((p.exceptionDetails?.text || 'exception').slice(0,180));
      page.on('Runtime.consoleAPICalled', onConsole); page.on('Runtime.exceptionThrown', onExc);
      const loaded = new Promise((resolve) => { page.on('Page.loadEventFired', resolve); setTimeout(resolve, 15000).unref?.(); });
      await page.send('Page.navigate', { url: BASE + route });
      await loaded;
      await new Promise(r=>setTimeout(r, 1800));
      const bodyText = await page.send('Runtime.evaluate', { expression: 'document.body?.innerText?.slice(0,600) || \"\"', returnByValue: true });
      const title = await page.send('Runtime.evaluate', { expression: 'document.title || \"\"', returnByValue: true });
      const text = String(bodyText?.result?.value || '');
      const titleText = String(title?.result?.value || '');
      const hasErrorBoundary = /something went wrong|error boundary/i.test(text);
      const is404 = /404|page not found|page nahi mila/i.test(text) && /404|not found/i.test(titleText);
      const tooShort = text.trim().length < 40;
      return { errors, hasErrorBoundary, is404, tooShort, text, titleText };
    }

    for (const route of ROUTES) {
      const r = await checkPage(route);
      if (r.errors.length || r.hasErrorBoundary || r.is404 || r.tooShort) {
        console.log(`FAIL ${route}`);
        if (r.hasErrorBoundary) console.log('  error boundary visible');
        if (r.is404) console.log('  looks like 404');
        if (r.tooShort) console.log('  page content too short');
        r.errors.slice(0,2).forEach(e=>console.log('  '+e));
        failures++;
      } else {
        console.log(`OK   ${route}`);
      }
    }

    // Search interaction smoke test (home page)
    for (const query of ['payasam', 'paneer', 'biryani']) {
      const searchErrors = [];
      const onConsole = (p) => { if (p.type === 'error') searchErrors.push((p.args||[]).map(a=>a.value??a.description??'').join(' ').slice(0,180)); };
      const onExc = (p) => searchErrors.push((p.exceptionDetails?.text || 'exception').slice(0,180));
      page.on('Runtime.consoleAPICalled', onConsole); page.on('Runtime.exceptionThrown', onExc);
      const loaded = new Promise((resolve) => { page.on('Page.loadEventFired', resolve); setTimeout(resolve, 15000).unref?.(); });
      await page.send('Page.navigate', { url: BASE + '/' });
      await loaded;
      await new Promise(r=>setTimeout(r, 1500));
      // open search (click search button or press /) and type query
      await page.send('Runtime.evaluate', { expression: `(() => {
        const btn = Array.from(document.querySelectorAll('button,[role=button]')).find(b => /search|खोज/i.test((b.getAttribute('aria-label')||'') + ' ' + (b.textContent||'')));
        if (btn) btn.click();
      })()` });
      await new Promise(r=>setTimeout(r, 600));
      await page.send('Runtime.evaluate', { expression: `(() => {
        const input = document.querySelector('input[type="search"], input[placeholder*="Search"], input[placeholder*="खोज"], input[aria-label*="Search"], input');
        if (input) {
          input.focus();
          input.value = ${JSON.stringify(query)};
          input.dispatchEvent(new Event('input', {bubbles:true}));
          input.dispatchEvent(new Event('change', {bubbles:true}));
        }
      })()` });
      await new Promise(r=>setTimeout(r, 1200));
      const bodyText = await page.send('Runtime.evaluate', { expression: 'document.body?.innerText?.slice(0,800) || ""', returnByValue: true });
      const text = String(bodyText?.result?.value || '');
      const hasErrorBoundary = /something went wrong|error boundary/i.test(text);
      const filteredErrors = searchErrors.filter(e => !/favicon|third-party|adsbygoogle/i.test(e));
      if (hasErrorBoundary || filteredErrors.length) {
        console.log(`FAIL search "${query}"`);
        if (hasErrorBoundary) console.log('  error boundary visible');
        filteredErrors.slice(0,2).forEach(e=>console.log('  '+e));
        failures++;
      } else {
        console.log(`OK   search "${query}"`);
      }
    }
  } finally {
    try { page?.close(); } catch {} try { chrome?.kill('SIGTERM'); } catch {} try { preview.kill('SIGTERM'); } catch {}
    try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch {}
  }
  if (failures) { console.error(`\n${failures} route(s) failed smoke test.`); process.exitCode = 1; }
  else console.log('\nSmoke test passed.');
}

main().catch((e) => { console.error(e.message); process.exitCode = 1; });
