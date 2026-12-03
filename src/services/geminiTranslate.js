/**
 * Google Gemini 2.5 Flash + High-Availability Fallback Multi-Language Translation Service
 * For Zaayka (zaayka.in)
 * 
 * Supports:
 * - English (Default: 100% pure English)
 * - Hinglish (Desi Hindi transliterated into English/Latin script)
 * - 12 Indian Languages: Hindi (hi), Urdu (ur), Punjabi (pa), Bengali (bn),
 *   Marathi (mr), Gujarati (gu), Tamil (ta), Telugu (te), Kannada (kn),
 *   Malayalam (ml), Odia (or), Assamese (as)
 * 
 * Architecture:
 * - Native fetch to Gemini 2.5 Flash endpoint (Structured JSON Batch Mode)
 * - Automatic secondary free Google Translate fallback when Gemini key is missing,
 *   rate-limited, or fails, aiming for fully translated recipe steps with minimal mixed English
 * - Multi-tier permanent caching (In-Memory Map + Persistent LocalStorage with zaayka_recipe_trans_${slug}_${lang})
 * - 0ms instant reload from cache
 */

import { formatFlame, formatUnit, formatCategory, formatTimeDisplay } from '../utils/localizationFormatters.js';

const GEMINI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

// API Key safely read from Vite or Node environment
const API_KEY = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_GEMINI_API_KEY) || (typeof process !== 'undefined' && process.env && process.env.VITE_GEMINI_API_KEY) || '';

// Target language descriptors for optimal, context-aware culinary translations
export const LANGUAGE_DESCRIPTORS = {
  en: 'English',
  hinglish: 'Hinglish (conversational everyday Hindi transliterated in Latin/English alphabet, e.g., "Pehle kadai me tel garam karein, fir pyaz sunhera hone tak bhunein")',
  hi: 'Hindi (हिन्दी in pure Devanagari script)',
  ur: 'Urdu (اردو in authentic Urdu script, using proper culinary vocabulary and right-to-left syntax)',
  pa: 'Punjabi (ਪੰਜਾਬੀ in Gurmukhi script)',
  bn: 'Bengali (বাংলা in Bengali script)',
  mr: 'Marathi (मराठी in Marathi script)',
  gu: 'Gujarati (ગુજરાતી in Gujarati script)',
  ta: 'Tamil (தமிழ் in Tamil script)',
  te: 'Telugu (తెలుగు in Telugu script)',
  kn: 'Kannada (ಕನ್ನಡ in Kannada script)',
  ml: 'Malayalam (മലയാളം in Malayalam script)',
  or: 'Odia (ଓଡ଼ିଆ in Odia script)',
  as: 'Assamese (অसमীয়া in Assamese script)'
};

// In-memory cache for ultra-fast instant lookups during user session
const memoryCache = new Map();

// Fast 32-bit string hash for cache keys
function hashString(str) {
  if (!str) return '0';
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
}

// Safe LocalStorage getter
function getFromStorage(key) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : null;
  } catch (_) {
    return null;
  }
}

// Safe LocalStorage setter
function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (_) {
    // Quota exceeded or private browsing mode - fail silently
  }
}

/**
 * Check if a translated recipe exists in localStorage or memory cache
 * Allows 0ms instant display without flash of English
 */
export function getCachedRecipe(slug, targetLang) {
  if (!slug || !targetLang || targetLang === 'en') return null;
  const cacheKey = `zaayka_recipe_trans_v2_${slug}_${targetLang}`;
  if (memoryCache.has(cacheKey)) {
    return memoryCache.get(cacheKey);
  }
  const saved = getFromStorage(cacheKey);
  if (saved) {
    memoryCache.set(cacheKey, saved);
    return saved;
  }
  return null;
}

/**
 * Secondary Free Google Translation Endpoint Fallback
 * Used when Gemini API key is missing, rate-limited, or network fails.
 */
export async function translateSingleFree(text, targetLang) {
  if (!text || typeof text !== 'string' || !text.trim()) return text;
  if (!targetLang || targetLang === 'en') return text;

  const trimmed = text.trim();
  // Skip pure numbers, times, percentages, or symbols
  if (/^[\d\s.,:;+\-/%₹$*()#@!?&|•✓]+$/.test(trimmed)) return text;
  // If already in target script
  if (targetLang === 'hi' && /^[\u0900-\u097F\s\d.,()]+$/.test(trimmed)) return text;
  if (targetLang === 'ur' && /^[\u0600-\u06FF\s\d.,()]+$/.test(trimmed)) return text;

  // 1. Try clients5 dictionary endpoint
  try {
    const url = `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=${encodeURIComponent(targetLang)}&q=${encodeURIComponent(trimmed)}`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data[0]) {
        const out = Array.isArray(data[0]) ? data[0].join('') : String(data[0]);
        if (out && typeof out === 'string' && out.trim()) return out.trim();
      }
    }
  } catch (_) {}

  // 2. Try gtx single endpoint
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(trimmed)}`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const out = data[0].map(x => x[0]).join('');
        if (out && typeof out === 'string' && out.trim()) return out.trim();
      }
    }
  } catch (_) {}

  return text;
}

/**
 * Translate a structured object via the Secondary Free Fallback
 */
export async function translateBatchWithFreeFallback(obj, targetLang) {
  if (!obj || typeof obj !== 'object') return obj;
  if (!targetLang || targetLang === 'en') return obj;

  // Collect all path-text pairs
  const entries = [];
  function collect(curr, path) {
    if (curr === null || curr === undefined) return;
    if (typeof curr === 'string') {
      if (curr.trim()) {
        entries.push({ path, text: curr });
      }
    } else if (Array.isArray(curr)) {
      curr.forEach((item, idx) => collect(item, [...path, idx]));
    } else if (typeof curr === 'object') {
      Object.keys(curr).forEach(k => collect(curr[k], [...path, k]));
    }
  }
  collect(obj, []);

  // Translate with concurrency limit (6 concurrent requests)
  const translatedMap = new Map();
  const chunkSize = 6;
  for (let i = 0; i < entries.length; i += chunkSize) {
    const chunk = entries.slice(i, i + chunkSize);
    await Promise.all(
      chunk.map(async ({ text }) => {
        if (!translatedMap.has(text)) {
          const trans = await translateSingleFree(text, targetLang);
          translatedMap.set(text, trans);
        }
      })
    );
  }

  // Re-assemble translated clone
  function apply(curr, path) {
    if (curr === null || curr === undefined) return curr;
    if (typeof curr === 'string') {
      return translatedMap.get(curr) || curr;
    }
    if (Array.isArray(curr)) {
      return curr.map((item, idx) => apply(item, [...path, idx]));
    }
    if (typeof curr === 'object') {
      const copy = {};
      for (const k of Object.keys(curr)) {
        copy[k] = apply(curr[k], [...path, k]);
      }
      return copy;
    }
    return curr;
  }

  return apply(obj, []);
}

/**
 * Universal Gemini Batch JSON Translator with Automatic Free Fallback
 * Translates an entire object or array of text values in a single API request.
 * 
 * @param {Record<string, any>} textsObj - Key-value map of texts or structured recipe data
 * @param {string} targetLang - Language code (e.g., 'hi', 'ur', 'hinglish', 'bn', etc.)
 * @returns {Promise<Record<string, any>>} Translated object with identical schema
 */
export async function translateBatchWithGemini(textsObj, targetLang) {
  if (!textsObj || typeof textsObj !== 'object') return textsObj;
  if (!targetLang || targetLang === 'en') return textsObj;

  const serialized = JSON.stringify(textsObj);
  const hash = hashString(serialized);
  const cacheKey = `zaayka_tr_${targetLang}_${hash}`;

  // Tier 1: Check In-Memory Cache
  if (memoryCache.has(cacheKey)) {
    return memoryCache.get(cacheKey);
  }

  // Tier 2: Check LocalStorage Persistent Cache
  const saved = getFromStorage(cacheKey);
  if (saved) {
    memoryCache.set(cacheKey, saved);
    return saved;
  }

  // If Gemini API Key is missing, smoothly route to the Secondary Free Fallback
  if (!API_KEY) {
    const fallbackRes = await translateBatchWithFreeFallback(textsObj, targetLang);
    memoryCache.set(cacheKey, fallbackRes);
    saveToStorage(cacheKey, fallbackRes);
    return fallbackRes;
  }

  const langDesc = LANGUAGE_DESCRIPTORS[targetLang] || targetLang;

  const prompt = `You are a professional Indian culinary and master recipe translator for the Zaayka authentic cooking platform (zaayka.in).
Translate all text values in the following JSON into ${langDesc}.

STRICT TRANSLATION RULES:
1. Return ONLY valid JSON with EXACTLY identical keys, types, and structure as the input.
2. Tone: Warm, authentic, beginner-friendly Indian home cooking rasoi style. Use authentic Indian culinary terms where natural (e.g. Tadka, Dum, Bhunai, Masala, Kadai, Dheemi Aanch).
3. Zero English Leftovers: Do not leave any English sentences, phrases, or button words behind, EXCEPT when target language is Hinglish (where you write natural Hindi in English/Latin letters).
4. Brand Name: Always preserve "Zaayka" as is (or "ज़ायका", "ذائقہ", "ਜ਼ਾਇਕਾ", "জায়কা" in respective scripts).
5. Accurate Quantities: Keep numbers, metric units (g, ml, tbsp, tsp, cup), and rupee signs (₹) intact.
6. Do NOT include markdown code blocks (\`\`\`json or \`\`\`), no preface, and no explanations. Output ONLY raw parseable JSON.

Input JSON:
${serialized}`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000); // 12-second safety timeout

    const response = await fetch(`${GEMINI_ENDPOINT}?key=${API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.2
        }
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      console.warn(`[Zaayka Gemini Translate] API Error ${response.status}, triggering free fallback.`);
      const fallbackRes = await translateBatchWithFreeFallback(textsObj, targetLang);
      memoryCache.set(cacheKey, fallbackRes);
      saveToStorage(cacheKey, fallbackRes);
      return fallbackRes;
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      const fallbackRes = await translateBatchWithFreeFallback(textsObj, targetLang);
      return fallbackRes;
    }

    // Clean potential markdown wrap if any escaped responseMimeType
    const cleanText = rawText
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    const parsedResult = JSON.parse(cleanText);

    // Save to multi-tier caches
    memoryCache.set(cacheKey, parsedResult);
    saveToStorage(cacheKey, parsedResult);

    return parsedResult;
  } catch (error) {
    console.warn('[Zaayka Gemini Translate] Translation failed, triggering free fallback:', error.message || error);
    const fallbackRes = await translateBatchWithFreeFallback(textsObj, targetLang);
    memoryCache.set(cacheKey, fallbackRes);
    saveToStorage(cacheKey, fallbackRes);
    return fallbackRes;
  }
}

/**
 * Translate a single string via Gemini or free fallback (with multi-tier caching)
 */
export async function translateTextWithGemini(text, targetLang) {
  if (!text || typeof text !== 'string') return text || '';
  if (!targetLang || targetLang === 'en') return text;

  const trimmed = text.trim();
  if (!trimmed) return text;

  const hash = hashString(trimmed);
  const cacheKey = `zaayka_tr_str_${targetLang}_${hash}`;

  if (memoryCache.has(cacheKey)) {
    return memoryCache.get(cacheKey);
  }

  const saved = getFromStorage(cacheKey);
  if (saved) {
    memoryCache.set(cacheKey, saved);
    return saved;
  }

  const result = await translateBatchWithGemini({ text: trimmed }, targetLang);
  const translated = result?.text || trimmed;

  memoryCache.set(cacheKey, translated);
  saveToStorage(cacheKey, translated);

  return translated;
}

/**
 * 100% Deep Recipe Translator Powered by Gemini Batch Translation + Free Fallback
 * Translates:
 * - title, subtitle, description, category_label, cuisine, dietary, tags
 * - why_this_recipe_works (lead and paragraph2)
 * - ingredients (name, unit, category)
 * - steps (title, instruction, tip, caution/warning, heat_level/flame)
 * - kitchen_mistakes (titles and descriptions)
 * - faqs (questions and answers)
 * - substitution_tip & finishing_notes
 * 
 * @param {Record<string, any>} recipe 
 * @param {string} targetLang 
 * @returns {Promise<Record<string, any>>}
 */
export async function translateRecipeWithGemini(recipe, targetLang) {
  if (!recipe || !targetLang || targetLang === 'en') return recipe;

  const slug = recipe.slug || recipe.id || hashString(recipe.title || '');
  const cacheKey = `zaayka_recipe_trans_v2_${slug}_${targetLang}`;

  // Check caches first (0ms instant return)
  if (memoryCache.has(cacheKey)) {
    return memoryCache.get(cacheKey);
  }

  const saved = getFromStorage(cacheKey);
  if (saved) {
    memoryCache.set(cacheKey, saved);
    return saved;
  }

  // Pre-seed pre-localized titles if available
  let preTitle = recipe.title || '';
  if (targetLang === 'hi' && recipe.title_hi) preTitle = recipe.title_hi;
  if (targetLang === 'ur' && recipe.title_ur) preTitle = recipe.title_ur;

  // Prepare exhaustive batch payload to translate all recipe fields together
  const batchPayload = {
    title: preTitle,
    subtitle: recipe.subtitle || '',
    description: recipe.description || '',
    category_label: recipe.category_label || recipe.categoryLabel || '',
    cuisine: recipe.cuisine || '',
    dietary: recipe.dietary || '',
    substitution_tip: recipe.substitution_tip || '',
    why_lead: recipe.why_this_recipe_works?.lead || '',
    why_paragraph2: recipe.why_this_recipe_works?.paragraph2 || '',
    finishing_notes_best_served_with: recipe.finishing_notes?.best_served_with || '',
    finishing_notes_storage: recipe.finishing_notes?.storage_and_reheating || '',
    ingredients: Array.isArray(recipe.ingredients) 
      ? recipe.ingredients.map(ing => ({
          name: ing.name || '',
          unit: ing.unit || '',
          category: ing.category || ''
        }))
      : [],
    steps: Array.isArray(recipe.steps)
      ? recipe.steps.map(step => ({
          title: step.title || '',
          instruction: step.instruction || step.description || '',
          tip: step.tip || '',
          caution: step.caution || step.warning || '',
          heat_level: step.heat_level || step.flame || ''
        }))
      : [],
    mistakes: Array.isArray(recipe.kitchen_mistakes)
      ? recipe.kitchen_mistakes.map(m => ({
          title: m.title || '',
          desc: m.desc || m.description || ''
        }))
      : [],
    faqs: Array.isArray(recipe.faqs)
      ? recipe.faqs.map(f => ({
          question: f.question || '',
          answer: f.answer || ''
        }))
      : []
  };

  const translatedBatch = await translateBatchWithGemini(batchPayload, targetLang);

  if (!translatedBatch) {
    return recipe;
  }

  // Seamlessly reconstitute complete recipe with all original properties intact
  const translatedRecipe = {
    ...recipe,
    title: translatedBatch.title || recipe.title,
    subtitle: translatedBatch.subtitle || recipe.subtitle,
    description: translatedBatch.description || recipe.description,
    category_label: translatedBatch.category_label || recipe.category_label || recipe.categoryLabel,
    cuisine: translatedBatch.cuisine || recipe.cuisine,
    dietary: translatedBatch.dietary || recipe.dietary,
    substitution_tip: translatedBatch.substitution_tip || recipe.substitution_tip,
    why_this_recipe_works: {
      ...recipe.why_this_recipe_works,
      lead: translatedBatch.why_lead || recipe.why_this_recipe_works?.lead,
      paragraph2: translatedBatch.why_paragraph2 || recipe.why_this_recipe_works?.paragraph2
    },
    finishing_notes: {
      ...recipe.finishing_notes,
      best_served_with: translatedBatch.finishing_notes_best_served_with || recipe.finishing_notes?.best_served_with,
      storage_and_reheating: translatedBatch.finishing_notes_storage || recipe.finishing_notes?.storage_and_reheating
    },
    ingredients: Array.isArray(recipe.ingredients)
      ? recipe.ingredients.map((ing, idx) => {
          const tr = translatedBatch.ingredients?.[idx];
          const rawUnit = tr?.unit || ing.unit;
          return {
            ...ing,
            // Keep canonical English name/unit for deterministic cost lookup;
            // only the displayed name and unit are translated.
            cost_name: ing.cost_name || ing.name,
            cost_unit: ing.cost_unit || ing.unit,
            name: tr?.name || ing.name,
            unit: formatUnit(rawUnit, targetLang),
            category: formatCategory(tr?.category || ing.category, targetLang)
          };
        })
      : recipe.ingredients,
    steps: Array.isArray(recipe.steps)
      ? recipe.steps.map((step, idx) => {
          const tr = translatedBatch.steps?.[idx];
          const rawHeat = tr?.heat_level || step.heat_level || step.flame;
          return {
            ...step,
            title: tr?.title || step.title,
            instruction: tr?.instruction || step.instruction,
            tip: tr?.tip || step.tip,
            caution: tr?.caution || step.caution || step.warning,
            heat_level: formatFlame(rawHeat, targetLang),
            time_display: formatTimeDisplay(step.time_display, targetLang)
          };
        })
      : recipe.steps,
    kitchen_mistakes: Array.isArray(recipe.kitchen_mistakes)
      ? recipe.kitchen_mistakes.map((m, idx) => {
          const tr = translatedBatch.mistakes?.[idx];
          return {
            ...m,
            title: tr?.title || m.title,
            desc: tr?.desc || m.desc || m.description
          };
        })
      : recipe.kitchen_mistakes,
    faqs: Array.isArray(recipe.faqs)
      ? recipe.faqs.map((f, idx) => {
          const tr = translatedBatch.faqs?.[idx];
          return {
            ...f,
            question: tr?.question || f.question,
            answer: tr?.answer || f.answer
          };
        })
      : recipe.faqs
  };

  // Cache final recipe permanently under required key
  memoryCache.set(cacheKey, translatedRecipe);
  saveToStorage(cacheKey, translatedRecipe);

  return translatedRecipe;
}

/**
 * Batch FAQ Translator for Recipe Details
 */
export async function translateFaqsWithGemini(faqs, targetLang) {
  if (!Array.isArray(faqs) || faqs.length === 0 || targetLang === 'en') {
    return faqs;
  }

  const hash = hashString(JSON.stringify(faqs));
  const cacheKey = `zaayka_tr_faqs_${targetLang}_${hash}`;

  if (memoryCache.has(cacheKey)) {
    return memoryCache.get(cacheKey);
  }

  const saved = getFromStorage(cacheKey);
  if (saved) {
    memoryCache.set(cacheKey, saved);
    return saved;
  }

  const batchPayload = {
    faqs: faqs.map(f => ({ question: f.question, answer: f.answer }))
  };

  const translatedBatch = await translateBatchWithGemini(batchPayload, targetLang);

  const translatedFaqs = Array.isArray(translatedBatch?.faqs)
    ? translatedBatch.faqs
    : faqs;

  memoryCache.set(cacheKey, translatedFaqs);
  saveToStorage(cacheKey, translatedFaqs);

  return translatedFaqs;
}
