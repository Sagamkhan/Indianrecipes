import { createHash, timingSafeEqual } from 'node:crypto';

/**
 * Server-side admin credential verification.
 *
 * Client-side SHA-256 hashes are public in the browser bundle, so credentials
 * must never be verified in the browser. Hashes are read from Vercel server
 * environment variables (ADMIN_USER_HASH, ADMIN_PASS_HASH, ADMIN_PIN_HASH).
 */

const MAX_ATTEMPTS = 8;
const WINDOW_MS = 10 * 60 * 1000;
const attempts = new Map(); // ephemeral, per-server-instance basic throttle

function sha256(value) {
  return createHash('sha256').update(String(value || '').trim()).digest('hex');
}

function safeEqualHex(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  try {
    return timingSafeEqual(Buffer.from(a, 'hex'), Buffer.from(b, 'hex'));
  } catch (_) {
    return false;
  }
}

function throttle(req) {
  const ip = (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim()
    || req.socket?.remoteAddress
    || 'unknown';
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || now - entry.started > WINDOW_MS) {
    attempts.set(ip, { started: now, count: 1 });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_ATTEMPTS;
}

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.status(405).json({ valid: false });
    return;
  }
  if (throttle(req)) {
    res.status(429).json({ valid: false });
    return;
  }

  const { step, username, password, pin } = req.body || {};
  let valid = false;

  if (step === 1) {
    const userHash = process.env.ADMIN_USER_HASH;
    const passHash = process.env.ADMIN_PASS_HASH;
    if (userHash && passHash) {
      valid = safeEqualHex(sha256(username), userHash) && safeEqualHex(sha256(password), passHash);
    }
  } else if (step === 2) {
    const pinHash = process.env.ADMIN_PIN_HASH;
    if (pinHash) valid = safeEqualHex(sha256(pin), pinHash);
  }

  // Constant dummy work when env is missing so the endpoint gives no signal.
  sha256('zaayka-admin-verification-placeholder');
  res.status(200).json({ valid });
}
