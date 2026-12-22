#!/usr/bin/env node
/**
 * Captures Google Play phone screenshots from the production build.
 *
 * Uses a locally installed Chromium/Chrome in headless mode via the DevTools
 * Protocol (no npm dependencies). Also runs a light runtime smoke test and
 * reports console errors per page.
 *
 * Usage:
 *   pnpm build
 *   pnpm store:screenshots
 *
 * Env overrides:
 *   CHROME_PATH=/path/to/chrome   BASE_URL=http://127.0.0.1:4173
 */
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const outDir = path.join(root, 'store/screenshots');
const PORT = Number(process.env.PREVIEW_PORT || 4173);
const BASE = process.env.BASE_URL || `http://127.0.0.1:${PORT}`;

// 540x960 CSS px at DPR 2 → 1080x1920 PNG (Play accepts 320–3840 px, 16:9–9:16).
const VIEWPORT = { width: 540, height: 960, scale: 2 };

const SHOTS = [
  { name: 'phone-01-home', label: 'Home', path: '/' },
  { name: 'phone-02-3d-kitchen', label: '3D spice kitchen', path: '/', selector: '#3d-kitchen', wait: 6000 },
  { name: 'phone-03-recipe', label: 'Recipe detail', path: '/recipe/hyderabadi-dum-biryani' },
  { name: 'phone-04-recipes', label: 'All recipes', path: '/all-recipes' },
  { name: 'phone-05-categories', label: 'Categories', path: '/categories' },
  { name: 'phone-06-fridge', label: 'Fridge finder', path: '/pantry' },
  { name: 'phone-07-festivals', label: 'Festival calendar', path: '/festivals' },
  { name: 'phone-08-hindi', label: 'Hindi home', path: '/hi' },
];

function log(msg) {
  console.log(msg);
}

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    'chromium',
    'chromium-browser',
    'google-chrome',
    'google-chrome-stable',
    'chrome',
    '/data/data/com.termux/files/usr/bin/chromium',
    '/data/data/com.termux/files/usr/lib/chromium/chrome-wrapper',
    '/data/user/0/ai.antigem/files/usr/lib/chromium/chrome-wrapper',
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (candidate.includes('/')) {
      if (fs.existsSync(candidate)) return candidate;
      continue;
    }
    try {
      const found = execFileSync('which', [candidate], { encoding: 'utf8' }).trim();
      if (found) return found;
    } catch {
      /* not installed */
    }
  }
  return null;
}

function waitForPort(port, timeoutMs = 30000) {
  const started = Date.now();
  return new Promise((resolve, reject) => {
    const tryOnce = () => {
      const socket = net.connect({ host: '127.0.0.1', port }, () => {
        socket.destroy();
        resolve();
      });
      socket.on('error', () => {
        socket.destroy();
        if (Date.now() - started > timeoutMs) reject(new Error('preview server timeout'));
        else setTimeout(tryOnce, 400);
      });
    };
    tryOnce();
  });
}

function connectCDP(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 0;
    const pending = new Map();
    const listeners = new Map();

    const onMessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id) {
        const entry = pending.get(msg.id);
        if (!entry) return;
        pending.delete(msg.id);
        if (msg.error) entry.reject(new Error(`${entry.method}: ${msg.error.message}`));
        else entry.resolve(msg.result);
        return;
      }
      const handlers = listeners.get(msg.method) || [];
      handlers.forEach((handler) => handler(msg.params));
    };

    ws.onmessage = onMessage;
    ws.onerror = () => reject(new Error('DevTools websocket error'));
    ws.onopen = () =>
      resolve({
        send(method, params = {}) {
          const id = ++nextId;
          return new Promise((res, rej) => {
            pending.set(id, { resolve: res, reject: rej, method });
            ws.send(JSON.stringify({ id, method, params }));
          });
        },
        on(method, handler) {
          const list = listeners.get(method) || [];
          list.push(handler);
          listeners.set(method, list);
        },
        close() {
          try {
            ws.close();
          } catch {
            /* ignore */
          }
        },
      });
  });
}

async function waitForDevtoolsPort(proc) {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    let buffer = '';
    const onData = (chunk) => {
      buffer += chunk.toString();
      const match = buffer.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) {
        cleanup();
        resolve(match[1]);
      }
    };
    const cleanup = () => {
      proc.stderr.off('data', onData);
      proc.off('exit', onExit);
    };
    const onExit = () => {
      cleanup();
      reject(new Error('Chromium exited before DevTools was ready'));
    };
    proc.stderr.on('data', onData);
    proc.on('exit', onExit);
    setTimeout(() => {
      cleanup();
      reject(new Error('DevTools startup timeout'));
    }, 30000).unref?.();
    void started;
  });
}

async function getPageTarget(browserWsUrl) {
  const port = new URL(browserWsUrl).port;
  for (let i = 0; i < 40; i += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await res.json();
      const page = targets.find((t) => t.type === 'page');
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Could not find a Chromium page target');
}

async function capture(shot, page, index) {
  const consoleErrors = [];
  const onConsole = (params) => {
    if (params.type === 'error') {
      const text = (params.args || []).map((a) => a.value ?? a.description ?? '').join(' ');
      consoleErrors.push(text.slice(0, 200));
    }
  };
  const onException = (params) => {
    consoleErrors.push((params.exceptionDetails?.text || 'exception').slice(0, 200));
  };
  page.on('Runtime.consoleAPICalled', onConsole);
  page.on('Runtime.exceptionThrown', onException);

  const url = `${BASE}${shot.path}`;
  const loaded = new Promise((resolve) => {
    const handler = () => resolve();
    page.on('Page.loadEventFired', handler);
    setTimeout(resolve, 15000).unref?.();
  });
  await page.send('Page.navigate', { url });
  await loaded;

  if (shot.selector) {
    await page.send('Runtime.evaluate', {
      expression: `(() => { const el = document.querySelector(${JSON.stringify(shot.selector)}); if (el) el.scrollIntoView({ block: 'center', behavior: 'instant' }); return !!el; })()`,
      awaitPromise: false,
    });
  }

  await new Promise((r) => setTimeout(r, shot.wait || 2600));

  const { data } = await page.send('Page.captureScreenshot', {
    format: 'png',
    fromSurface: true,
    captureBeyondViewport: false,
  });
  const file = path.join(outDir, `${shot.name}.png`);
  fs.writeFileSync(file, Buffer.from(data, 'base64'));
  const kb = (fs.statSync(file).size / 1024).toFixed(0);
  log(`OK   ${shot.name}.png (${kb} KB) — ${shot.label}`);
  if (consoleErrors.length) {
    log(`     WARN ${consoleErrors.length} console error(s): ${consoleErrors.slice(0, 3).join(' | ')}`);
  }
  return consoleErrors.length;
}

async function main() {
  if (!fs.existsSync(path.join(dist, 'index.html'))) {
    console.error('dist/ not found. Run `pnpm build` first.');
    process.exitCode = 1;
    return;
  }

  const browser = findBrowser();
  if (!browser) {
    console.error(
      'No Chromium/Chrome found. Install one (Termux: `pkg install x11-repo && pkg install chromium`)\n' +
        'or set CHROME_PATH=/path/to/chrome. Then run `pnpm store:screenshots` again.'
    );
    process.exitCode = 1;
    return;
  }
  log(`Browser: ${browser}`);

  fs.mkdirSync(outDir, { recursive: true });

  const preview = spawn(
    process.execPath,
    [path.join(root, 'node_modules/vite/bin/vite.js'), 'preview', '--port', String(PORT), '--strictPort'],
    { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] }
  );

  let chrome;
  let page;
  let totalErrors = 0;
  const profileDir = fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'zaayka-chrome-'));

  try {
    await waitForPort(PORT);

    chrome = spawn(
      browser,
      [
        '--headless=new',
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--hide-scrollbars',
        '--enable-unsafe-swiftshader',
        '--force-device-scale-factor=2',
        `--window-size=${VIEWPORT.width},${VIEWPORT.height}`,
        `--user-data-dir=${profileDir}`,
        '--remote-debugging-port=0',
        'about:blank',
      ],
      { stdio: ['ignore', 'ignore', 'pipe'] }
    );

    const browserWs = await waitForDevtoolsPort(chrome);
    const pageWs = await getPageTarget(browserWs);
    page = await connectCDP(pageWs);

    await page.send('Page.enable');
    await page.send('Runtime.enable');
    await page.send('Emulation.setDeviceMetricsOverride', {
      width: VIEWPORT.width,
      height: VIEWPORT.height,
      deviceScaleFactor: VIEWPORT.scale,
      mobile: true,
    });
    await page.send('Emulation.setTouchEmulationEnabled', { enabled: true });

    // Hide first-run overlays so screenshots show the real app UI.
    await page.send('Page.addScriptToEvaluateOnNewDocument', {
      source: `
        try {
          localStorage.setItem('zaayka_cookie_consent', 'accepted');
          localStorage.setItem('zaayka_pwa_installed', 'true');
          localStorage.setItem('zaayka:3d-mode', 'on');
        } catch (e) {}
      `,
    });

    for (let i = 0; i < SHOTS.length; i += 1) {
      totalErrors += await capture(SHOTS[i], page, i);
    }
  } finally {
    page?.close();
    chrome?.kill('SIGTERM');
    preview.kill('SIGTERM');
    try {
      fs.rmSync(profileDir, { recursive: true, force: true });
    } catch {
      // Chromium may still be releasing profile files on slow devices.
    }
  }

  log('\nScreenshots saved to store/screenshots/');
  log(
    totalErrors === 0
      ? 'Runtime check: no console errors on captured pages.'
      : `Runtime check: ${totalErrors} console error(s) — dekh lo, screenshots phir bhi save ho gaye.`
  );
}

main().catch((err) => {
  console.error('Screenshot capture failed:', err.message);
  process.exitCode = 1;
});
