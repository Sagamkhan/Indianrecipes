/**
 * Google Gemini 2.5 Flash Powered Multi-Language Translation Service for Zaayka (zaayka.in)
 * 
 * Supports:
 * - English (Default: 100% pure English)
 * - Hinglish (Desi Hindi transliterated into English/Latin script)
 * - 12 Indian Languages: Hindi (hi), Urdu (ur), Punjabi (pa), Bengali (bn),
 *   Marathi (mr), Gujarati (gu), Tamil (ta), Telugu (te), Kannada (kn),
 *   Malayalam (ml), Odia (or), Assamese (as)
 * 
 * Architecture:
 * - Direct native fetch to Gemini 2.5 Flash endpoint (zero heavy SDKs)
 * - Structured JSON Batch Mode (`responseMimeType: "application/json"`, `temperature: 0.2`)
 * - Multi-tier permanent caching (In-Memory Map + Persistent LocalStorage)
 * - 100% crash-proof with graceful offline / rate-limit fallback
 */

const GEMINI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

// API Key strictly read from Vite environment variables
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

// Target language descriptors for optimal, context-aware culinary translations
export const LANGUAGE_DESCRIPTORS = {
  en: 'English',
  hinglish: 'Hinglish (conversational everyday Hindi transliterated in Latin/English alphabet, e.g., "Pehle kadai me tel garam karein, fir pyaz sunhera hone tak bhunein")',
  hi: 'Hindi (हिन्दी in pure Devanagari script)',
  ur: 'Urdu (اردو in authentic Urdu script, using proper Pakistani/Indian culinary vocabulary)',
  pa: 'Punjabi (ਪੰਜਾਬੀ in Gurmukhi script)',
  bn: 'Bengali (বাংলা in Bengali script)',
  mr: 'Marathi (मराठी in Marathi script)',
  gu: 'Gujarati (ગુજરાતી in Gujarati script)',
  ta: 'Tamil (தமிழ் in Tamil script)',
  te: 'Telugu (తెలుగు in Telugu script)',
  kn: 'Kannada (ಕನ್ನಡ in Kannada script)',
  ml: 'Malayalam (മലയാളം in Malayalam script)',
  or: 'Odia (ଓଡ଼ିଆ in Odia script)',
  as: 'Assamese (অসমীয়া in Assamese script)'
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
 * Universal Gemini Batch JSON Translator
 * Translates an entire object or array of text values in a single lightning-fast API request.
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

  // Check if Gemini API Key is configured
  if (!API_KEY) {
    console.warn('[Zaayka Gemini Translate] VITE_GEMINI_API_KEY is missing. Returning original text.');
    return textsObj;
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
      const errText = await response.text();
      console.warn(`[Zaayka Gemini Translate] API Error ${response.status}:`, errText);
      return textsObj;
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      return textsObj;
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
    console.warn('[Zaayka Gemini Translate] Translation failed, using fallback:', error.message || error);
    return textsObj;
  }
}

/**
 * Translate a single string via Gemini (with caching)
 * @param {string} text 
 * @param {string} targetLang 
 * @returns {Promise<string>}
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
 * Deep Recipe Translator Powered by Gemini Batch Translation
 * Translates Title, Description, Category, Substitution Tip, Ingredients, 
 * Cooking Steps, Finishing Notes, and FAQs in a single unified API payload.
 * 
 * @param {Record<string, any>} recipe 
 * @param {string} targetLang 
 * @returns {Promise<Record<string, any>>}
 */
export async function translateRecipeWithGemini(recipe, targetLang) {
  if (!recipe || targetLang === 'en') return recipe;

  const recipeId = recipe.slug || recipe.id || hashString(recipe.title || '');
  const cacheKey = `zaayka_tr_full_recipe_${recipeId}_${targetLang}`;

  // Check caches first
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

  // Prepare lean batch payload to translate
  const batchPayload = {
    title: preTitle,
    description: recipe.description || '',
    category_label: recipe.category_label || recipe.categoryLabel || '',
    substitution_tip: recipe.substitution_tip || '',
    finishing_notes_best_served_with: recipe.finishing_notes?.best_served_with || '',
    finishing_notes_storage: recipe.finishing_notes?.storage_and_reheating || '',
    ingredients: Array.isArray(recipe.ingredients) 
      ? recipe.ingredients.map(ing => ({
          name: ing.name || '',
          category: ing.category || ''
        }))
      : [],
    steps: Array.isArray(recipe.steps)
      ? recipe.steps.map(step => ({
          title: step.title || '',
          instruction: step.instruction || '',
          tip: step.tip || '',
          caution: step.caution || ''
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
    description: translatedBatch.description || recipe.description,
    category_label: translatedBatch.category_label || recipe.category_label || recipe.categoryLabel,
    substitution_tip: translatedBatch.substitution_tip || recipe.substitution_tip,
    finishing_notes: {
      ...recipe.finishing_notes,
      best_served_with: translatedBatch.finishing_notes_best_served_with || recipe.finishing_notes?.best_served_with,
      storage_and_reheating: translatedBatch.finishing_notes_storage || recipe.finishing_notes?.storage_and_reheating
    },
    ingredients: Array.isArray(recipe.ingredients)
      ? recipe.ingredients.map((ing, idx) => ({
          ...ing,
          name: translatedBatch.ingredients?.[idx]?.name || ing.name,
          category: translatedBatch.ingredients?.[idx]?.category || ing.category
        }))
      : recipe.ingredients,
    steps: Array.isArray(recipe.steps)
      ? recipe.steps.map((step, idx) => ({
          ...step,
          title: translatedBatch.steps?.[idx]?.title || step.title,
          instruction: translatedBatch.steps?.[idx]?.instruction || step.instruction,
          tip: translatedBatch.steps?.[idx]?.tip || step.tip,
          caution: translatedBatch.steps?.[idx]?.caution || step.caution
        }))
      : recipe.steps
  };

  // Cache final recipe permanently
  memoryCache.set(cacheKey, translatedRecipe);
  saveToStorage(cacheKey, translatedRecipe);

  return translatedRecipe;
}

/**
 * Batch FAQ Translator for Recipe Details
 * @param {Array<{ question: string, answer: string }>} faqs 
 * @param {string} targetLang 
 * @returns {Promise<Array<{ question: string, answer: string }>>}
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
