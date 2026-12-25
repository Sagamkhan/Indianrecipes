import { createHash, scryptSync, timingSafeEqual } from 'node:crypto';
import { Buffer } from 'node:buffer';
import {
  SESSION_COOKIE,
  STEP1_COOKIE,
  STEP1_TTL_MS,
  SESSION_TTL_MS,
  getSigningSecret,
  signToken,
  verifyToken,
  parseCookies,
} from '../adminSession.js';

const MAX_ATTEMPTS = 8;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_THROTTLE_KEYS = 2000;
const attempts = new Map();

function baseHeaders() {
  return new Headers({
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    Pragma: 'no-cache',
    'X-Robots-Tag': 'noindex, nofollow',
    'X-Content-Type-Options': 'nosniff',
  });
}

function jsonResponse(payload, status = 200, headers = baseHeaders()) {
  headers.set('Content-Type', 'application/json; charset=utf-8');
  return new Response(JSON.stringify(payload), { status, headers });
}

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

function isSecureRequest(request) {
  const proto = (request.headers.get('x-forwarded-proto') || '').toLowerCase();
  if (proto === 'https') return true;
  try {
    const url = new URL(request.url);
    if (url.protocol === 'https:') return true;
    const host = url.hostname.toLowerCase();
    if (host === 'localhost' || host === '127.0.0.1') return false;
  } catch (_) {
    // Fallback below
  }
  const hostHeader = (request.headers.get('host') || '').toLowerCase();
  if (hostHeader.startsWith('localhost') || hostHeader.startsWith('127.0.0.1')) return false;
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

function getClientIp(request) {
  return (request.headers.get('cf-connecting-ip') || '').trim()
    || (request.headers.get('x-forwarded-for') || '').split(',')[0].trim()
    || 'unknown';
}

function pruneAttempts(now) {
  if (attempts.size < MAX_THROTTLE_KEYS) return;
  for (const [key, entry] of attempts.entries()) {
    if (now - entry.started > WINDOW_MS) attempts.delete(key);
  }
  if (attempts.size >= MAX_THROTTLE_KEYS) attempts.clear();
}

function throttle(request) {
  const ip = getClientIp(request);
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

export async function handleAdminVerify(request, env) {
  const headers = baseHeaders();
  const secure = isSecureRequest(request);
  const secret = getSigningSecret(env);
  const cookies = parseCookies(request);

  if (request.method === 'GET') {
    const session = verifyToken(cookies[SESSION_COOKIE], secret, 'admin');
    return jsonResponse({ authenticated: Boolean(session) }, 200, headers);
  }

  if (request.method !== 'POST') {
    return jsonResponse({ valid: false }, 405, headers);
  }

  let body = {};
  try {
    const raw = await request.text();
    body = raw ? JSON.parse(raw) : {};
  } catch (_) {
    return jsonResponse({ valid: false }, 400, headers);
  }
  if (!body || typeof body !== 'object') {
    body = {};
  }

  const { action, step, username, password, pin } = body;

  if (action === 'session') {
    const session = verifyToken(cookies[SESSION_COOKIE], secret, 'admin');
    return jsonResponse({ authenticated: Boolean(session) }, 200, headers);
  }

  if (action === 'logout') {
    headers.append('Set-Cookie', formatCookie(SESSION_COOKIE, '', 0, secure));
    headers.append('Set-Cookie', formatCookie(STEP1_COOKIE, '', 0, secure));
    return jsonResponse({ ok: true }, 200, headers);
  }

  if (throttle(request)) {
    return jsonResponse({ valid: false }, 429, headers);
  }

  let valid = false;

  if (step === 1) {
    const userHash = env?.ADMIN_USER_HASH;
    const passHash = env?.ADMIN_PASS_HASH;
    const passScrypt = env?.ADMIN_PASS_SCRYPT;
    if (secret && userHash && (passScrypt || passHash)) {
      const userOk = safeEqualHex(sha256(username), userHash);
      const passOk = verifySecret(password, { scryptEnv: passScrypt, sha256Env: passHash });
      valid = userOk && passOk;
      if (valid) {
        const step1Token = signToken(
          { p: 'step1', u: sha256(username).slice(0, 16), exp: Date.now() + STEP1_TTL_MS },
          secret
        );
        headers.append('Set-Cookie', formatCookie(STEP1_COOKIE, step1Token, Math.floor(STEP1_TTL_MS / 1000), secure));
      }
    }
  } else if (step === 2) {
    const step1 = verifyToken(cookies[STEP1_COOKIE], secret, 'step1');
    const pinHash = env?.ADMIN_PIN_HASH;
    const pinScrypt = env?.ADMIN_PIN_SCRYPT;
    if (secret && step1 && (pinScrypt || pinHash)) {
      valid = verifySecret(pin, { scryptEnv: pinScrypt, sha256Env: pinHash });
      if (valid) {
        const sessionToken = signToken(
          { p: 'admin', u: step1.u, iat: Date.now(), exp: Date.now() + SESSION_TTL_MS },
          secret
        );
        headers.append('Set-Cookie', formatCookie(STEP1_COOKIE, '', 0, secure));
        headers.append('Set-Cookie', formatCookie(SESSION_COOKIE, sessionToken, Math.floor(SESSION_TTL_MS / 1000), secure));
      }
    }
  }

  sha256('zaayka-admin-verification-placeholder');
  if (!valid) {
    await sleep(250);
  }
  return jsonResponse({ valid }, 200, headers);
}
