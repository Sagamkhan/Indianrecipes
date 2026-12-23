/**
 * Zaayka Hidden Admin Portal — Server-Signed Session Authentication
 *
 * Security layers:
 * 1. Server-side credential verification (/api/admin-verify, no hashes in bundle)
 * 2. Strict 2-Step Verification bound by a 5-minute signed HttpOnly pre-auth cookie
 * 3. Server-side rate limiting + client UI lockout indicator
 * 4. Auto-Logout Inactivity Timer (15 Minutes of idle time)
 * 5. Server-signed 2-hour HttpOnly session cookie (never trusts sessionStorage)
 * 6. Stealth Route & Bot Probe Blocking (noindex & redirect to /)
 */

export const ADMIN_BASE_ROUTE = '/zaayka-control-786';

const STORAGE_KEYS = {
  LEGACY_SESSION: 'zaayka_admin_session_v1',
  LOCKOUT: 'zaayka_admin_lockout_v1'
};

const ADMIN_VERIFY_URL = '/api/admin-verify';

function clearLegacyAdminStorage() {
  try {
    sessionStorage.removeItem(STORAGE_KEYS.LEGACY_SESSION);
    sessionStorage.removeItem('isZaaykaAdmin');
    sessionStorage.removeItem('zaaykaAdminUser');
  } catch (_) {}
}

/**
 * Native Web Crypto SHA-256 hashing helper
 */
export async function sha256(str) {
  if (!str) return '';
  const buffer = new TextEncoder().encode(str);
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Step 1: Verify Username & Password on the server.
 * On success the server sets a 5-minute signed HttpOnly pre-auth cookie.
 */
export async function verifyStep1Credentials(username, password) {
  try {
    const res = await fetch(ADMIN_VERIFY_URL, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ step: 1, username, password })
    });
    if (!res.ok) return false;
    const data = await res.json();
    return data?.valid === true;
  } catch (_) {
    return false;
  }
}

/**
 * Step 2: Verify 6-Digit Secret Security PIN on the server.
 * Requires the valid Step 1 pre-auth cookie. On success the server issues a
 * 2-hour HMAC-signed HttpOnly session cookie.
 */
export async function verifyStep2Pin(pin) {
  try {
    const res = await fetch(ADMIN_VERIFY_URL, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ step: 2, pin })
    });
    if (!res.ok) return false;
    const data = await res.json();
    return data?.valid === true;
  } catch (_) {
    return false;
  }
}

/**
 * Verify the active server-signed HttpOnly admin session cookie.
 * Always fails closed (false) on network error or missing/invalid cookie.
 */
export async function verifyAdminSession() {
  clearLegacyAdminStorage();
  try {
    const res = await fetch(ADMIN_VERIFY_URL, {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store'
    });
    if (!res.ok) return false;
    const data = await res.json();
    return data?.authenticated === true;
  } catch (_) {
    return false;
  }
}

/**
 * Client-side lockout UX indicator (real throttling is enforced server-side).
 */
export function getLockoutStatus() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LOCKOUT);
    if (!raw) return { isLocked: false, remainingSeconds: 0, attempts: 0 };
    const data = JSON.parse(raw);
    const now = Date.now();
    if (data.lockedUntil && data.lockedUntil > now) {
      const remainingSeconds = Math.ceil((data.lockedUntil - now) / 1000);
      return { isLocked: true, remainingSeconds, attempts: data.attempts || 3 };
    }
    if (data.lockedUntil && data.lockedUntil <= now) {
      clearLockout();
      return { isLocked: false, remainingSeconds: 0, attempts: 0 };
    }
    return { isLocked: false, remainingSeconds: 0, attempts: data.attempts || 0 };
  } catch (e) {
    return { isLocked: false, remainingSeconds: 0, attempts: 0 };
  }
}

export function recordFailedAttempt() {
  try {
    const current = getLockoutStatus();
    const newAttempts = (current.attempts || 0) + 1;
    let lockedUntil = null;
    if (newAttempts >= 3) {
      lockedUntil = Date.now() + 15 * 60 * 1000;
    }
    const data = {
      attempts: newAttempts,
      lockedUntil,
      lastAttempt: Date.now()
    };
    localStorage.setItem(STORAGE_KEYS.LOCKOUT, JSON.stringify(data));
    return {
      isLocked: newAttempts >= 3,
      attempts: newAttempts,
      remainingAttempts: Math.max(0, 3 - newAttempts)
    };
  } catch (e) {
    return { isLocked: false, attempts: 1, remainingAttempts: 2 };
  }
}

export function clearLockout() {
  try {
    localStorage.removeItem(STORAGE_KEYS.LOCKOUT);
  } catch (e) {}
}

/**
 * Never trust browser storage for admin authentication.
 * Synchronous callers always receive false; use verifyAdminSession() instead.
 */
export function isZaaykaAdminAuthenticated() {
  clearLegacyAdminStorage();
  return false;
}

export async function performZaaykaAdminLogout(onNavigate) {
  clearLegacyAdminStorage();
  try {
    await fetch(ADMIN_VERIFY_URL, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'logout' })
    });
  } catch (_) {}
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('zaayka:admin-logout'));
  }
  if (onNavigate) {
    onNavigate('/');
  } else if (typeof window !== 'undefined') {
    window.location.assign('/');
  }
}

/**
 * Auto-Logout Inactivity Timer (15 Minutes)
 * Monitors mouse, keyboard, touch, and scroll events.
 */
export function setupAdminInactivityWatcher(onTimeout) {
  if (typeof window === 'undefined') return () => {};

  const INACTIVITY_LIMIT_MS = 15 * 60 * 1000; // 15 Minutes
  let timer = null;

  const resetTimer = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      performZaaykaAdminLogout();
      if (onTimeout) onTimeout();
    }, INACTIVITY_LIMIT_MS);
  };

  const activityEvents = ['mousedown', 'mousemove', 'keydown', 'touchstart', 'scroll', 'click'];
  activityEvents.forEach(evt => window.addEventListener(evt, resetTimer, { passive: true }));

  resetTimer();

  return () => {
    if (timer) clearTimeout(timer);
    activityEvents.forEach(evt => window.removeEventListener(evt, resetTimer));
  };
}

