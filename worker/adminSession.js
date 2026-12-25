import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { Buffer } from 'node:buffer';

/**
 * Shared HMAC-SHA256 admin session cookie helpers for Cloudflare Worker /api/* routes.
 * Mirrors api/_adminSession.js so signed cookies are verified identically on Cloudflare & Vercel.
 */

export const SESSION_COOKIE = 'zaayka_admin_session';
export const STEP1_COOKIE = 'zaayka_admin_step1';
export const STEP1_TTL_MS = 5 * 60 * 1000; // 5 minutes
export const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

export function getSigningSecret(env) {
  if (env?.ADMIN_SESSION_SECRET && env.ADMIN_SESSION_SECRET.length >= 16) {
    return env.ADMIN_SESSION_SECRET;
  }
  const parts = [
    env?.ADMIN_USER_HASH || '',
    env?.ADMIN_PASS_SCRYPT || env?.ADMIN_PASS_HASH || '',
    env?.ADMIN_PIN_SCRYPT || env?.ADMIN_PIN_HASH || '',
  ].filter(Boolean);
  if (parts.length < 2) return null; // fail closed when credentials are not configured
  return createHash('sha256')
    .update(`zaayka-admin-hmac-v1:${parts.join('|')}`)
    .digest('hex');
}

export function signToken(payload, secret) {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyToken(token, secret, expectedPurpose) {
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

export function parseCookies(request) {
  const header = request.headers.get('cookie') || '';
  const out = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const key = part.slice(0, eq).trim();
    const val = part.slice(eq + 1).trim();
    if (key) {
      try {
        out[key] = decodeURIComponent(val);
      } catch (_) {
        out[key] = val;
      }
    }
  }
  return out;
}

export function verifyAdminSessionCookie(request, env) {
  const secret = getSigningSecret(env);
  if (!secret) return null;
  const cookies = parseCookies(request);
  return verifyToken(cookies[SESSION_COOKIE], secret, 'admin');
}
