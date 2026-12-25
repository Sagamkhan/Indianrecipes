const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_THROTTLE_KEYS = 2000;
const MIN_FILL_MS = 3000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const hits = new Map();

function baseHeaders() {
  return {
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    Pragma: 'no-cache',
    'X-Robots-Tag': 'noindex, nofollow',
    'X-Content-Type-Options': 'nosniff',
  };
}

function jsonResponse(payload, status = 200) {
  return Response.json(payload, { status, headers: baseHeaders() });
}

function getClientIp(request) {
  return (request.headers.get('cf-connecting-ip') || '').trim()
    || (request.headers.get('x-forwarded-for') || '').split(',')[0].trim()
    || 'unknown';
}

function pruneHits(now) {
  if (hits.size < MAX_THROTTLE_KEYS) return;
  for (const [k, entry] of hits.entries()) {
    if (now - entry.started > WINDOW_MS) hits.delete(k);
  }
  if (hits.size >= MAX_THROTTLE_KEYS) hits.clear();
}

function throttle(request) {
  const ip = getClientIp(request);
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

function isAllowedOrigin(request) {
  const origin = (request.headers.get('origin') || '').trim();
  const referer = (request.headers.get('referer') || '').trim();
  const secFetchSite = (request.headers.get('sec-fetch-site') || '').toLowerCase();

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

  const requestHost = (request.headers.get('host') || '').split(':')[0].trim().toLowerCase();
  const urlHost = new URL(request.url).hostname.toLowerCase();
  if (requestHost && parsedHost === requestHost) return true;
  if (urlHost && parsedHost === urlHost) return true;
  if (parsedHost === 'zaayka.in' || parsedHost === 'www.zaayka.in') return true;
  if (parsedHost === 'localhost' || parsedHost === '127.0.0.1') return true;
  if (parsedHost.endsWith('.vercel.app') && parsedHost.includes('zaayka')) return true;
  if (parsedHost.endsWith('.workers.dev') && (parsedHost.includes('indianrecipes') || parsedHost.includes('zaayka'))) {
    return true;
  }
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

export async function handleContact(request, env) {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
  }

  if (!isAllowedOrigin(request)) {
    return jsonResponse({ ok: false, error: 'Forbidden origin' }, 403);
  }

  let body = {};
  try {
    const raw = await request.text();
    body = raw ? JSON.parse(raw) : {};
  } catch (_) {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
  }
  if (!body || typeof body !== 'object') {
    body = {};
  }

  if (body.website && String(body.website).trim() !== '') {
    return jsonResponse({ ok: true }, 200);
  }

  const elapsedMs = Number(body.elapsedMs);
  if (!Number.isFinite(elapsedMs) || elapsedMs < MIN_FILL_MS) {
    return jsonResponse({ ok: false, error: 'Please wait a moment before submitting.' }, 400);
  }

  if (throttle(request)) {
    return jsonResponse({ ok: false, error: 'Too many requests. Please try again later.' }, 429);
  }

  const name = stripControlChars(body.name, 80);
  const email = stripControlChars(body.email, 120).toLowerCase();
  const subject = stripControlChars(body.subject, 120) || 'General Inquiry';
  const message = sanitizeMessage(body.message, 2500);

  if (name.length < 2) {
    return jsonResponse({ ok: false, error: 'Please enter a valid name.' }, 400);
  }
  if (!EMAIL_RE.test(email)) {
    return jsonResponse({ ok: false, error: 'Please enter a valid email address.' }, 400);
  }
  if (message.length < 10) {
    return jsonResponse({ ok: false, error: 'Please enter a message of at least 10 characters.' }, 400);
  }

  const apiKey = env?.RESEND_API_KEY;
  if (!apiKey) {
    return jsonResponse({ ok: false, configured: false, error: 'Contact email service is not configured yet.' }, 503);
  }

  const toEmail = stripControlChars(env?.CONTACT_TO_EMAIL || 'hello@zaayka.in', 120);
  const fromEmail = stripControlChars(env?.CONTACT_FROM_EMAIL || 'Zaayka Contact <onboarding@resend.dev>', 120);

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

    await response.body?.cancel();
    if (!response.ok) {
      return jsonResponse({ ok: false, error: 'Unable to deliver message right now.' }, 502);
    }

    return jsonResponse({ ok: true }, 200);
  } catch (_) {
    return jsonResponse({ ok: false, error: 'Email service unavailable.' }, 502);
  } finally {
    clearTimeout(timeout);
  }
}
