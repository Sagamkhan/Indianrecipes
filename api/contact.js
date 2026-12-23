/**
 * Hardened server-side contact form endpoint for Zaayka (zaayka.in).
 *
 * Security controls:
 * - POST only, strict same-origin / Referer / Sec-Fetch-Site validation.
 * - Honeypot field ("website") and minimum fill time check (anti-bot).
 * - Bounded per-IP rate limiting (5 submissions per 15 minutes).
 * - Strict field validation + CRLF/control-char stripping (prevents email header injection).
 * - Uses Resend REST API when server-only RESEND_API_KEY is configured in Vercel env.
 * - Returns 503 { ok: false, configured: false } when not yet configured so the
 *   frontend honestly offers a pre-filled mailto: fallback instead of pretending
 *   an email was delivered.
 */

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_THROTTLE_KEYS = 2000;
const MIN_FILL_MS = 3000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const hits = new Map();

function getClientIp(req) {
  return (req.headers?.['x-forwarded-for'] || '').toString().split(',')[0].trim()
    || req.socket?.remoteAddress
    || 'unknown';
}

function pruneHits(now) {
  if (hits.size < MAX_THROTTLE_KEYS) return;
  for (const [k, entry] of hits.entries()) {
    if (now - entry.started > WINDOW_MS) hits.delete(k);
  }
  if (hits.size >= MAX_THROTTLE_KEYS) hits.clear();
}

function throttle(req) {
  const ip = getClientIp(req);
  const now = Date.now();
  pruneHits(now);
  const entry = hits.get(ip);
  if (!entry || now - entry.started > WINDOW_MS) {
    hits.set(ip, { started: now, count: 1 });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}

function isAllowedOrigin(req) {
  const origin = String(req.headers?.origin || '').trim();
  const referer = String(req.headers?.referer || '').trim();
  const secFetchSite = String(req.headers?.['sec-fetch-site'] || '').toLowerCase();

  if (secFetchSite && secFetchSite !== 'same-origin' && secFetchSite !== 'same-site' && secFetchSite !== 'none') {
    return false;
  }

  const candidate = origin || referer;
  if (!candidate) return false;

  let parsedHost = '';
  try {
    parsedHost = new URL(candidate).hostname.toLowerCase();
  } catch (_) {
    return false;
  }

  const requestHost = String(req.headers?.host || '').split(':')[0].trim().toLowerCase();
  if (requestHost && parsedHost === requestHost) return true;
  if (parsedHost === 'zaayka.in' || parsedHost === 'www.zaayka.in') return true;
  if (parsedHost === 'localhost' || parsedHost === '127.0.0.1') return true;
  if (parsedHost.endsWith('.vercel.app') && parsedHost.includes('zaayka')) return true;
  return false;
}

function stripControlChars(value, maxLen) {
  return String(value || '')
    .replace(/[\r\n\t\0-\x1F\x7F]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function sanitizeMessage(value, maxLen) {
  return String(value || '')
    .replace(/[\0-\x08\x0B\x0C\x0E-\x1F\x7F]+/g, '')
    .trim()
    .slice(0, maxLen);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  if (!isAllowedOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Forbidden origin' });
    return;
  }

  const body = req.body || {};

  // Honeypot: silently accept without sending anything so bots get no signal
  if (body.website && String(body.website).trim() !== '') {
    res.status(200).json({ ok: true });
    return;
  }

  const elapsedMs = Number(body.elapsedMs);
  if (!Number.isFinite(elapsedMs) || elapsedMs < MIN_FILL_MS) {
    res.status(400).json({ ok: false, error: 'Please wait a moment before submitting.' });
    return;
  }

  if (throttle(req)) {
    res.status(429).json({ ok: false, error: 'Too many requests. Please try again later.' });
    return;
  }

  const name = stripControlChars(body.name, 80);
  const email = stripControlChars(body.email, 120).toLowerCase();
  const subject = stripControlChars(body.subject, 120) || 'General Inquiry';
  const message = sanitizeMessage(body.message, 2500);

  if (name.length < 2) {
    res.status(400).json({ ok: false, error: 'Please enter a valid name.' });
    return;
  }
  if (!EMAIL_RE.test(email)) {
    res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
    return;
  }
  if (message.length < 10) {
    res.status(400).json({ ok: false, error: 'Please enter a message of at least 10 characters.' });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    res.status(503).json({ ok: false, configured: false, error: 'Contact email service is not configured yet.' });
    return;
  }

  const toEmail = stripControlChars(process.env.CONTACT_TO_EMAIL || 'hello@zaayka.in', 120);
  const fromEmail = stripControlChars(process.env.CONTACT_FROM_EMAIL || 'Zaayka Contact <onboarding@resend.dev>', 120);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Zaayka] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nCategory: ${subject}\n\n${message}`,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      res.status(502).json({ ok: false, error: 'Unable to deliver message right now.' });
      return;
    }

    res.status(200).json({ ok: true });
  } catch (_) {
    res.status(502).json({ ok: false, error: 'Email service unavailable.' });
  } finally {
    clearTimeout(timeout);
  }
}
