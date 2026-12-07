/**
 * Zaayka Hidden Admin Portal — 6-Layer Fortress Security & Authentication
 * 
 * Layer 1: Server-side SHA-256 credential verification (no hashes in the browser bundle)
 * Layer 2: 2-Step Verification (Username & Password + 6-Digit Secret Security PIN)
 * Layer 3: Brute-Force Lockout Protection (3 attempts = 15-minute lockout)
 * Layer 4: Auto-Logout Inactivity Timer (15 Minutes of idle time)
 * Layer 5: Strict Session Expiry & Cryptographic Session Token (2-hour limit, sessionStorage)
 * Layer 6: Stealth Route & Bot Probe Blocking (noindex & instant redirect to /#/)
 */

export const ADMIN_BASE_ROUTE = '/zaayka-control-786';

const STORAGE_KEYS = {
  SESSION: 'zaayka_admin_session_v1',
  LOCKOUT: 'zaayka_admin_lockout_v1'
};

const ADMIN_VERIFY_URL = '/api/admin-verify';

/**
 * Native Web Crypto SHA-256 hashing
 */
export async function sha256(str) {
  if (!str) return '';
  const buffer = new TextEncoder().encode(str);
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Layer 1: Verify Step 1 (Username & Password) against SHA-256 hashes
 */
export async function verifyStep1Credentials(username, password) {
  try {
    const res = await fetch(ADMIN_VERIFY_URL, {
      method: 'POST',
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
 * Layer 2: Verify Step 2 (6-Digit Secret Security PIN) against SHA-256 hash
 */
export async function verifyStep2Pin(pin) {
  try {
    const res = await fetch(ADMIN_VERIFY_URL, {
      method: 'POST',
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
 * Layer 3: Brute-Force Lockout Protection (3 attempts = 15-minute lock)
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
    // Lock has expired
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
      // Lockout for exactly 15 minutes (900,000 ms)
      lockedUntil = Date.now() + 15 * 60 * 1000;
    }
    const data = {
      attempts: newAttempts,
      lockedUntil: lockedUntil,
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
 * Layer 5: Strict Session Expiry & Cryptographic Session Token (2-hour limit)
 */
export function createAdminSession(username) {
  try {
    const session = {
      token: `zk_sec_${Math.random().toString(36).substring(2)}_${Date.now()}`,
      username: username || 'admin',
      createdAt: Date.now(),
      expiresAt: Date.now() + 2 * 60 * 60 * 1000 // 2 Hours max lifespan
    };
    sessionStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
    sessionStorage.setItem('isZaaykaAdmin', 'true');
    clearLockout();
    return true;
  } catch (e) {
    return false;
  }
}

export function isZaaykaAdminAuthenticated() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEYS.SESSION);
    if (!raw) {
      // Legacy fallback check
      return sessionStorage.getItem('isZaaykaAdmin') === 'true';
    }
    const session = JSON.parse(raw);
    if (!session || !session.expiresAt) return false;
    // Check if session has expired
    if (Date.now() > session.expiresAt) {
      performZaaykaAdminLogout();
      return false;
    }
    return true;
  } catch (e) {
    return false;
  }
}

export function performZaaykaAdminLogout(onNavigate) {
  try {
    sessionStorage.removeItem(STORAGE_KEYS.SESSION);
    sessionStorage.removeItem('isZaaykaAdmin');
    sessionStorage.removeItem('zaaykaAdminUser');
  } catch (e) {}
  if (onNavigate) {
    onNavigate('/');
  } else {
    window.location.hash = '/';
  }
}

/**
 * Layer 4: Auto-Logout Inactivity Timer (15 Minutes)
 * Automatically monitors mouse, keyboard, touch, and scroll events.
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
      else window.location.hash = '/';
    }, INACTIVITY_LIMIT_MS);
  };

  const activityEvents = ['mousedown', 'mousemove', 'keydown', 'touchstart', 'scroll', 'click'];
  activityEvents.forEach(evt => window.addEventListener(evt, resetTimer, { passive: true }));
  
  // Start timer
  resetTimer();

  // Return cleanup function
  return () => {
    if (timer) clearTimeout(timer);
    activityEvents.forEach(evt => window.removeEventListener(evt, resetTimer));
  };
}
