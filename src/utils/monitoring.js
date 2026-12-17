// Lightweight client-side error monitoring (no external SDK required).
// Stores recent errors locally and can optionally POST to VITE_ERROR_REPORT_URL.

const STORAGE_KEY = 'zaayka_error_log_v1';
const MAX_ERRORS = 50;

function safeRead() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function safeWrite(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, MAX_ERRORS)));
  } catch {
    // ignore storage failures
  }
}

function reportPayload(entry) {
  const url = (import.meta.env.VITE_ERROR_REPORT_URL || '').trim();
  if (!url) return;
  try {
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // ignore
  }
}

export function captureError(error, context = {}) {
  const entry = {
    at: new Date().toISOString(),
    message: error?.message || String(error),
    stack: String(error?.stack || '').slice(0, 2000),
    url: typeof window !== 'undefined' ? window.location.href : '',
    ua: typeof navigator !== 'undefined' ? navigator.userAgent : '',
    ...context,
  };
  const entries = safeRead();
  entries.unshift(entry);
  safeWrite(entries);
  reportPayload(entry);
  return entry;
}

export function getCapturedErrors() {
  return safeRead();
}

export function clearCapturedErrors() {
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
}

export function initMonitoring() {
  if (typeof window === 'undefined') return;
  if (window.__zaaykaMonitoringInstalled) return;
  window.__zaaykaMonitoringInstalled = true;

  window.addEventListener('error', (event) => {
    captureError(event.error || event.message, { type: 'window.error' });
  });

  window.addEventListener('unhandledrejection', (event) => {
    captureError(event.reason || 'Unhandled promise rejection', { type: 'unhandledrejection' });
  });
}
