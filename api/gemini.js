/**
 * Server-side proxy for Google Gemini used by translation and admin article drafts.
 * The API key stays in Vercel environment variables (GEMINI_API_KEY) and is never
 * exposed to the browser. Returns a generic error shape on failure.
 */

const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
const MAX_PROMPT_CHARS = 24000;
const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 30;
const hits = new Map();

function throttle(req) {
  const ip = (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim()
    || req.socket?.remoteAddress
    || 'unknown';
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now - entry.started > WINDOW_MS) {
    hits.set(ip, { started: now, count: 1 });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  if (throttle(req)) {
    res.status(429).json({ error: 'Too many requests' });
    return;
  }

  const { prompt, responseMimeType, temperature, maxOutputTokens } = req.body || {};
  if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > MAX_PROMPT_CHARS) {
    res.status(400).json({ error: 'Invalid prompt' });
    return;
  }

  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    res.status(503).json({ error: 'Translation service unavailable' });
    return;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(`${ENDPOINT}?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          ...(responseMimeType ? { responseMimeType } : {}),
          ...(typeof temperature === 'number' ? { temperature } : {}),
          ...(typeof maxOutputTokens === 'number' ? { maxOutputTokens } : {})
        }
      }),
      signal: controller.signal
    });

    if (!response.ok) {
      res.status(502).json({ error: 'Upstream service error' });
      return;
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    res.status(200).json({ text });
  } catch (_) {
    res.status(502).json({ error: 'Upstream service unavailable' });
  } finally {
    clearTimeout(timeout);
  }
}
