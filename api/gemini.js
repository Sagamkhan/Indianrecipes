import { verifyAdminSessionCookie } from './_adminSession.js';

/**
 * Hardened server-side Gemini endpoint for Zaayka (zaayka.in).
 *
 * Security controls:
 * - No arbitrary raw "prompt" strings are accepted from clients.
 * - Strict mode allowlist:
 *   - mode: "translate" — same-origin only, whitelisted targetLang, bounded JSON
 *     payload, server-constructed culinary translation prompt, tight rate limit.
 *   - mode: "article" — ADMIN ONLY (requires valid server-signed HttpOnly
 *     zaayka_admin_session cookie), server-constructed recipe article prompt.
 * - Same-origin validation blocks cross-site browser abuse.
 * - Bounded per-IP throttle map prevents memory growth.
 */

const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';
const WINDOW_MS = 60 * 1000;
const MAX_TRANSLATE_REQUESTS = 12;
const MAX_ARTICLE_REQUESTS = 10;
const MAX_THROTTLE_KEYS = 2000;
const MAX_TRANSLATE_CHARS = 10000;
const MAX_TRANSLATE_DEPTH = 5;
const hits = new Map();

const LANGUAGE_DESCRIPTORS = {
  hinglish: 'Hinglish (conversational everyday Hindi transliterated in Latin/English alphabet)',
  hi: 'Hindi (हिन्दी in pure Devanagari script)',
  ur: 'Urdu (اردو in authentic Urdu script, using proper culinary vocabulary)',
  pa: 'Punjabi (ਪੰਜਾਬੀ in Gurmukhi script)',
  bn: 'Bengali (বাংলা in Bengali script)',
  mr: 'Marathi (मराठी in Marathi script)',
  gu: 'Gujarati (ગુજરાતી in Gujarati script)',
  ta: 'Tamil (தமிழ் in Tamil script)',
  te: 'Telugu (తెలుగు in Telugu script)',
  kn: 'Kannada (ಕನ್ನಡ in Kannada script)',
  ml: 'Malayalam (മലയാളം in Malayalam script)',
  or: 'Odia (ଓଡ଼ିଆ in Odia script)',
  as: 'Assamese (অসমীয়া in Assamese script)',
};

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

function throttle(req, bucket, limit) {
  const key = `${bucket}:${getClientIp(req)}`;
  const now = Date.now();
  pruneHits(now);
  const entry = hits.get(key);
  if (!entry || now - entry.started > WINDOW_MS) {
    hits.set(key, { started: now, count: 1 });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}

function isAllowedOrigin(req) {
  const origin = String(req.headers?.origin || '').trim();
  const referer = String(req.headers?.referer || '').trim();
  const secFetchSite = String(req.headers?.['sec-fetch-site'] || '').toLowerCase();

  if (secFetchSite && secFetchSite !== 'same-origin' && secFetchSite !== 'same-site' && secFetchSite !== 'none') {
    return false;
  }

  const candidate = origin || referer;
  if (!candidate) {
    // Reject anonymous cross-tool / script probes lacking browser origin context
    return false;
  }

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

function getDepth(value, current = 0) {
  if (current > MAX_TRANSLATE_DEPTH) return current;
  if (value === null || typeof value !== 'object') return current;
  let max = current + 1;
  const items = Array.isArray(value) ? value : Object.values(value);
  for (const item of items) {
    const d = getDepth(item, current + 1);
    if (d > max) max = d;
    if (max > MAX_TRANSLATE_DEPTH) return max;
  }
  return max;
}

function buildTranslatePrompt(targetLang, texts) {
  const langDesc = LANGUAGE_DESCRIPTORS[targetLang];
  const serialized = JSON.stringify(texts);
  return `You are a professional Indian culinary and website UI translator for Zaayka (zaayka.in).
Translate all text values in the following JSON into ${langDesc}.

STRICT RULES:
1. Return ONLY valid JSON with EXACTLY identical keys, types, and structure as the input.
2. Tone: Warm, natural, beginner-friendly Indian home-cooking rasoi style (use authentic terms like Tadka, Dum, Bhunai, Masala, Kadai where appropriate).
3. Zero English leftovers in values (unless target language is Hinglish).
4. Preserve the brand name "Zaayka", numbers, metric units (g, ml, tbsp, tsp, cup), and rupee signs (₹).
5. Return ONLY raw parseable JSON with no markdown code blocks or explanations.

Input JSON:
${serialized}`;
}

function buildArticlePrompt(recipeName, ingredients) {
  return `Write a 100% original, deeply engaging, 550-word Indian home-cooking article for the recipe "${recipeName}" with ingredients: ${ingredients}.
Strict instructions:
- Tone: Warm, personal Indian home cook (like an experienced Dadi/Ammi or home chef).
- NO robotic AI cliches: Strictly DO NOT use "In today's fast-paced world", "Elevate your culinary experience", "A symphony of flavors", "Delve into", "Testament to", or "Mouth-watering delight".
- Structure with clear Markdown H3 headings:
  ### 1. From Our Kitchen — Personal Story & Heritage
  (2 warm paragraphs of cooking history and family kitchen memory)
  ### 2. What Makes This Version Truly Authentic
  (Why this traditional technique yields real taste)
  ### 3. Smart Ingredient Selection & Substitutions
  (Tips on choosing quality spices, oils, rice, or veggies, and satvik/substitutions)
  ### 4. Secrets to Getting the Taste & Texture Right
  (Flame control, browning secrets, salt balance, and common mistakes to avoid)
  ### 5. Best Ways to Serve, Pair & Store
  (Accompaniments like raita, chutney, paratha, and refrigerating/reheating tips)
Ensure total word count is between 520 and 580 words. Return raw markdown only.`;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  if (!isAllowedOrigin(req)) {
    res.status(403).json({ error: 'Forbidden origin' });
    return;
  }

  const body = req.body || {};
  const { mode } = body;

  // Reject any legacy/arbitrary raw prompt attempts
  if ('prompt' in body && mode !== 'translate' && mode !== 'article') {
    res.status(400).json({ error: 'Raw prompts are not allowed' });
    return;
  }

  let prompt = '';
  let generationConfig = {};

  if (mode === 'translate') {
    if (throttle(req, 'translate', MAX_TRANSLATE_REQUESTS)) {
      res.status(429).json({ error: 'Too many requests' });
      return;
    }

    const targetLang = String(body.targetLang || '').trim().toLowerCase();
    if (!LANGUAGE_DESCRIPTORS[targetLang]) {
      res.status(400).json({ error: 'Unsupported target language' });
      return;
    }

    const { texts } = body;
    if (!texts || typeof texts !== 'object') {
      res.status(400).json({ error: 'Invalid translation payload' });
      return;
    }
    if (getDepth(texts) > MAX_TRANSLATE_DEPTH) {
      res.status(400).json({ error: 'Translation payload too deeply nested' });
      return;
    }
    let serialized = '';
    try {
      serialized = JSON.stringify(texts);
    } catch (_) {
      res.status(400).json({ error: 'Invalid translation payload' });
      return;
    }
    if (!serialized || serialized.length > MAX_TRANSLATE_CHARS) {
      res.status(400).json({ error: 'Translation payload too large' });
      return;
    }

    prompt = buildTranslatePrompt(targetLang, texts);
    generationConfig = {
      responseMimeType: 'application/json',
      temperature: 0.15,
      maxOutputTokens: 2048,
    };
  } else if (mode === 'article') {
    // Admin-only endpoint: require verified server-signed HttpOnly session cookie
    const adminSession = verifyAdminSessionCookie(req);
    if (!adminSession) {
      res.status(401).json({ error: 'Admin authentication required' });
      return;
    }

    if (throttle(req, 'article', MAX_ARTICLE_REQUESTS)) {
      res.status(429).json({ error: 'Too many requests' });
      return;
    }

    const recipeName = String(body.recipeName || '').trim().slice(0, 120);
    const ingredients = String(body.ingredients || '').trim().slice(0, 1200);
    if (!recipeName || recipeName.length < 2) {
      res.status(400).json({ error: 'Valid recipe name required' });
      return;
    }

    prompt = buildArticlePrompt(recipeName, ingredients || 'traditional Indian spices and staples');
    generationConfig = {
      temperature: 0.7,
      maxOutputTokens: 1500,
    };
  } else {
    res.status(400).json({ error: 'Invalid mode' });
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
        generationConfig,
      }),
      signal: controller.signal,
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

