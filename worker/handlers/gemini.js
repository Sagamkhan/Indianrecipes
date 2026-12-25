import { verifyAdminSessionCookie } from '../adminSession.js';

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

function throttle(request, bucket, limit) {
  const key = `${bucket}:${getClientIp(request)}`;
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

function isAllowedOrigin(request) {
  const origin = (request.headers.get('origin') || '').trim();
  const referer = (request.headers.get('referer') || '').trim();
  const secFetchSite = (request.headers.get('sec-fetch-site') || '').toLowerCase();

  if (secFetchSite && secFetchSite !== 'same-origin' && secFetchSite !== 'same-site' && secFetchSite !== 'none') {
    return false;
  }

  const candidate = origin || referer;
  if (!candidate) {
    return false;
  }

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

export async function handleGemini(request, env) {
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  if (!isAllowedOrigin(request)) {
    return jsonResponse({ error: 'Forbidden origin' }, 403);
  }

  let body = {};
  try {
    const raw = await request.text();
    body = raw ? JSON.parse(raw) : {};
  } catch (_) {
    return jsonResponse({ error: 'Invalid JSON payload' }, 400);
  }
  if (!body || typeof body !== 'object') {
    return jsonResponse({ error: 'Invalid payload' }, 400);
  }

  const { mode } = body;

  if ('prompt' in body && mode !== 'translate' && mode !== 'article') {
    return jsonResponse({ error: 'Raw prompts are not allowed' }, 400);
  }

  let prompt = '';
  let generationConfig = {};

  if (mode === 'translate') {
    if (throttle(request, 'translate', MAX_TRANSLATE_REQUESTS)) {
      return jsonResponse({ error: 'Too many requests' }, 429);
    }

    const targetLang = String(body.targetLang || '').trim().toLowerCase();
    if (!LANGUAGE_DESCRIPTORS[targetLang]) {
      return jsonResponse({ error: 'Unsupported target language' }, 400);
    }

    const { texts } = body;
    if (!texts || typeof texts !== 'object') {
      return jsonResponse({ error: 'Invalid translation payload' }, 400);
    }
    if (getDepth(texts) > MAX_TRANSLATE_DEPTH) {
      return jsonResponse({ error: 'Translation payload too deeply nested' }, 400);
    }
    let serialized = '';
    try {
      serialized = JSON.stringify(texts);
    } catch (_) {
      return jsonResponse({ error: 'Invalid translation payload' }, 400);
    }
    if (!serialized || serialized.length > MAX_TRANSLATE_CHARS) {
      return jsonResponse({ error: 'Translation payload too large' }, 400);
    }

    prompt = buildTranslatePrompt(targetLang, texts);
    generationConfig = {
      responseMimeType: 'application/json',
      temperature: 0.15,
      maxOutputTokens: 2048,
    };
  } else if (mode === 'article') {
    const adminSession = verifyAdminSessionCookie(request, env);
    if (!adminSession) {
      return jsonResponse({ error: 'Admin authentication required' }, 401);
    }

    if (throttle(request, 'article', MAX_ARTICLE_REQUESTS)) {
      return jsonResponse({ error: 'Too many requests' }, 429);
    }

    const recipeName = String(body.recipeName || '').trim().slice(0, 120);
    const ingredients = String(body.ingredients || '').trim().slice(0, 1200);
    if (!recipeName || recipeName.length < 2) {
      return jsonResponse({ error: 'Valid recipe name required' }, 400);
    }

    prompt = buildArticlePrompt(recipeName, ingredients || 'traditional Indian spices and staples');
    generationConfig = {
      temperature: 0.7,
      maxOutputTokens: 1500,
    };
  } else {
    return jsonResponse({ error: 'Invalid mode' }, 400);
  }

  const key = env?.GEMINI_API_KEY;
  if (!key) {
    return jsonResponse({ error: 'Translation service unavailable' }, 503);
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
      await response.body?.cancel();
      return jsonResponse({ error: 'Upstream service error' }, 502);
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    return jsonResponse({ text }, 200);
  } catch (_) {
    return jsonResponse({ error: 'Upstream service unavailable' }, 502);
  } finally {
    clearTimeout(timeout);
  }
}
