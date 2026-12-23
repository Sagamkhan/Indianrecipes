import { createHash, createHmac, scryptSync, timingSafeEqual } from 'node:crypto';

/**
 * Server-side admin credential verification & signed HttpOnly session cookie.
 *
 * Security controls:
 * - No client-side sessionStorage flags are trusted.
 * - Step 1 issues a short-lived (5-minute) HMAC-signed HttpOnly pre-auth cookie.
 * - Step 2 REQUIRES a valid Step 1 cookie before validating the PIN.
 * - Completing Step 2 issues a 2-hour HMAC-signed HttpOnly session cookie.
 * - GET /api/admin-verify (or POST { action: 'session' }) verifies the cookie.
 * - POST /api/admin-verify { action: 'logout' } clears both cookies.
 * - Supports strong scrypt hashes (ADMIN_PASS_SCRYPT / ADMIN_PIN_SCRYPT in
 *   "<saltHex>:<keyHex>" format) and remains backward-compatible with existing
 *   SHA-256 env vars (ADMIN_USER_HASH, ADMIN_PASS_HASH, ADMIN_PIN_HASH).
 */

const SESSION_COOKIE = 'zaayka_admin_session';
const STEP1_COOKIE = 'zaayka_admin_step1';
const STEP1_TTL_MS = 5 * 60 * 1000; // 5 minutes
const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours
const MAX_ATTEMPTS = 8;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_THROTTLE_KEYS = 2000;
const attempts = new Map(); // ephemeral, per-server-instance basic throttle

function sha256(value) {
  return createHash('sha256').update(String(value || '').trim()).digest('hex');
}

function safeEqualHex(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length || a.length === 0) {
    return false;
  }
  if (!/^[0-9a-f]+$/i.test(a) || !/^[0-9a-f]+$/i.test(b)) return false;
  try {
    return timingSafeEqual(Buffer.from(a, 'hex'), Buffer.from(b, 'hex'));
  } catch (_) {
    return false;
  }
}

function verifyScrypt(value, stored) {
  if (typeof stored !== 'string' || !stored.includes(':')) return false;
  const [saltHex, keyHex] = stored.trim().split(':');
  if (!saltHex || !keyHex || !/^[0-9a-f]+$/i.test(saltHex) || !/^[0-9a-f]+$/i.test(keyHex)) {
    return false;
  }
  try {
    const keyBuf = Buffer.from(keyHex, 'hex');
    const derived = scryptSync(String(value || '').trim(), Buffer.from(saltHex, 'hex'), keyBuf.length);
    return keyBuf.length === derived.length && timingSafeEqual(keyBuf, derived);
  } catch (_) {
    return false;
  }
}

function verifySecret(input, { scryptEnv, sha256Env }) {
  if (scryptEnv) return verifyScrypt(input, scryptEnv);
  if (sha256Env) return safeEqualHex(sha256(input), sha256Env);
  return false;
}

function getSigningSecret() {
  if (process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 16) {
    return process.env.ADMIN_SESSION_SECRET;
  }
  const parts = [
    process.env.ADMIN_USER_HASH || '',
    process.env.ADMIN_PASS_SCRYPT || process.env.ADMIN_PASS_HASH || '',
    process.env.ADMIN_PIN_SCRYPT || process.env.ADMIN_PIN_HASH || '',
  ].filter(Boolean);
  if (parts.length < 2) return null; // fail closed when credentials are not configured
  return createHash('sha256')
    .update(`zaayka-admin-hmac-v1:${parts.join('|')}`)
    .digest('hex');
}

function signToken(payload, secret) {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token, secret, expectedPurpose) {
  if (!token || !secret || typeof token !== 'string') return null;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return null;
  const encoded = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!encoded || !sig) return null;

  const expectedSig = createHmac('sha256', secret).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload || payload.p !== expectedPurpose) return null;
    if (typeof payload.exp !== 'number' || Date.now() > payload.exp) return null;
    return payload;
  } catch (_) {
    return null;
  }
}

function parseCookies(req) {
  const header = req.headers?.cookie || '';
  const out = {};
  if (!header || typeof header !== 'string') return out;
  for (const part of header.split(';')) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const key = part.slice(0, eq).trim();
    const val = part.slice(eq + 1).trim();
    if (key) out[key] = decodeURIComponent(val);
  }
  return out;
}

function isSecureRequest(req) {
  const proto = String(req.headers?.['x-forwarded-proto'] || '').toLowerCase();
  if (proto === 'https') return true;
  const host = String(req.headers?.host || '').toLowerCase();
  if (host.startsWith('localhost') || host.startsWith('127.0.0.1')) return false;
  return true;
}

function formatCookie(name, value, maxAgeSeconds, secure) {
  const attrs = [
    `${name}=${encodeURIComponent(value)}`,
    'Path=/api',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (secure) attrs.push('Secure');
  return attrs.join('; ');
}

function appendSetCookie(res, cookieStr) {
  const existing = res.getHeader?.('Set-Cookie');
  if (!existing) {
    res.setHeader('Set-Cookie', [cookieStr]);
  } else if (Array.isArray(existing)) {
    res.setHeader('Set-Cookie', [...existing, cookieStr]);
  } else {
    res.setHeader('Set-Cookie', [String(existing), cookieStr]);
  }
}

function pruneAttempts(now) {
  if (attempts.size < MAX_THROTTLE_KEYS) return;
  for (const [key, entry] of attempts.entries()) {
    if (now - entry.started > WINDOW_MS) attempts.delete(key);
  }
  if (attempts.size >= MAX_THROTTLE_KEYS) attempts.clear();
}

function throttle(req) {
  const ip = (req.headers?.['x-forwarded-for'] || '').toString().split(',')[0].trim()
    || req.socket?.remoteAddress
    || 'unknown';
  const now = Date.now();
  pruneAttempts(now);
  const entry = attempts.get(ip);
  if (!entry || now - entry.started > WINDOW_MS) {
    attempts.set(ip, { started: now, count: 1 });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_ATTEMPTS;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  const secure = isSecureRequest(req);
  const secret = getSigningSecret();
  const cookies = parseCookies(req);

  // GET /api/admin-verify -> verify active server-signed HttpOnly session cookie
  if (req.method === 'GET') {
    const session = verifyToken(cookies[SESSION_COOKIE], secret, 'admin');
    res.status(200).json({ authenticated: Boolean(session) });
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ valid: false });
    return;
  }

  const body = req.body || {};
  const { action, step, username, password, pin } = body;

  if (action === 'session') {
    const session = verifyToken(cookies[SESSION_COOKIE], secret, 'admin');
    res.status(200).json({ authenticated: Boolean(session) });
    return;
  }

  if (action === 'logout') {
    appendSetCookie(res, formatCookie(SESSION_COOKIE, '', 0, secure));
    appendSetCookie(res, formatCookie(STEP1_COOKIE, '', 0, secure));
    res.status(200).json({ ok: true });
    return;
  }

  if (throttle(req)) {
    res.status(429).json({ valid: false });
    return;
  }

  let valid = false;

  if (step === 1) {
    const userHash = process.env.ADMIN_USER_HASH;
    const passHash = process.env.ADMIN_PASS_HASH;
    const passScrypt = process.env.ADMIN_PASS_SCRYPT;
    if (secret && userHash && (passScrypt || passHash)) {
      const userOk = safeEqualHex(sha256(username), userHash);
      const passOk = verifySecret(password, { scryptEnv: passScrypt, sha256Env: passHash });
      valid = userOk && passOk;
      if (valid) {
        const step1Token = signToken(
          { p: 'step1', u: sha256(username).slice(0, 16), exp: Date.now() + STEP1_TTL_MS },
          secret
        );
        appendSetCookie(res, formatCookie(STEP1_COOKIE, step1Token, Math.floor(STEP1_TTL_MS / 1000), secure));
      }
    }
  } else if (step === 2) {
    // Enforce strict Step 1 -> Step 2 ordering using the server-signed pre-auth cookie
    const step1 = verifyToken(cookies[STEP1_COOKIE], secret, 'step1');
    const pinHash = process.env.ADMIN_PIN_HASH;
    const pinScrypt = process.env.ADMIN_PIN_SCRYPT;
    if (secret && step1 && (pinScrypt || pinHash)) {
      valid = verifySecret(pin, { scryptEnv: pinScrypt, sha256Env: pinHash });
      if (valid) {
        const sessionToken = signToken(
          { p: 'admin', u: step1.u, iat: Date.now(), exp: Date.now() + SESSION_TTL_MS },
          secret
        );
        appendSetCookie(res, formatCookie(STEP1_COOKIE, '', 0, secure));
        appendSetCookie(res, formatCookie(SESSION_COOKIE, sessionToken, Math.floor(SESSION_TTL_MS / 1000), secure));
      }
    }
  }

  // Constant dummy work when env is missing + small delay on failure
  sha256('zaayka-admin-verification-placeholder');
  if (!valid) {
    await sleep(250);
  }
  res.status(200).json({ valid });
}

