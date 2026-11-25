import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';
import { translateSingleFree } from '../services/geminiTranslate';

const GEMINI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

// API Key strictly read from Vite environment
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

// Target language descriptors for optimal, context-aware culinary translations
const LANGUAGE_DESCRIPTORS = {
  en: 'English',
  hinglish: 'Hinglish (conversational everyday Hindi written in English/Latin letters, e.g. "Pehle pyaz ko sunhera hone tak bhunein")',
  hi: 'Hindi (हिन्दी in pure Devanagari script)',
  ur: 'Urdu (اردو in authentic Urdu script, using proper culinary terms)',
  pa: 'Punjabi (ਪੰਜਾਬੀ in Gurmukhi script)',
  bn: 'Bengali (বাংলা in Bengali script)',
  mr: 'Marathi (मराठी in Marathi/Devanagari script)',
  gu: 'Gujarati (ગુજરાતી in Gujarati script)',
  ta: 'Tamil (தமிழ் in Tamil script)',
  te: 'Telugu (తెలుగు in Telugu script)',
  kn: 'Kannada (ಕನ್ನಡ in Kannada script)',
  ml: 'Malayalam (മലയാളം in Malayalam script)',
  or: 'Odia (ଓଡ଼ିଆ in Odia script)',
  as: 'Assamese (অসমীয়া in Assamese script)'
};

// Permanent WeakMaps that remember the original English content of DOM elements
const originalTextMap = new WeakMap();
const originalPlaceholderMap = new WeakMap();

// In-memory translation dictionary cache per language { [lang]: { [englishText]: translatedText } }
const memoryDictCache = {};

// Build static English-to-Target dictionary from static translations if available
function getPreseededDictionary(targetLang) {
  const dict = {};
  const enDict = TRANSLATIONS.en || {};
  const targetDict = TRANSLATIONS[targetLang] || {};

  for (const key of Object.keys(enDict)) {
    const enVal = enDict[key];
    const targetVal = targetDict[key];
    if (typeof enVal === 'string' && typeof targetVal === 'string' && enVal.trim() && targetVal.trim()) {
      dict[enVal.trim()] = targetVal.trim();
    }
  }

  // Common UI words fallback
  if (targetLang === 'hi') {
    dict['All Specials'] = 'सभी खास';
    dict['Today\'s Recipe'] = 'आज की खास रेसिपी';
    dict['Trending:'] = 'लोकप्रिय:';
    dict['Search recipes...'] = 'रेसिपी खोजें...';
    dict['Search'] = 'खोजें';
    dict['Search Recipes'] = 'रेसिपी खोजें';
    dict['Cook This Recipe'] = 'यह रेसिपी बनाएं';
    dict['Clear All'] = 'सभी हटाएं';
    dict['Show All Vegetables'] = 'सभी सब्जियां देखें';
    dict['Show Fewer Vegetables'] = 'कम सब्जियां देखें';
    dict['Favorites'] = 'पसंदीदा';
    dict['History'] = 'इतिहास';
    dict['Dark Mode'] = 'डार्क मोड';
    dict['Light Mode'] = 'लाइट मोड';
    dict['View'] = 'देखें';
  } else if (targetLang === 'hinglish') {
    dict['All Specials'] = 'Saare Khas';
    dict['Today\'s Recipe'] = 'Aaj Ki Special Recipe';
    dict['Trending:'] = 'Trending:';
    dict['Search recipes...'] = 'Recipes search karein...';
    dict['Search'] = 'Khojein';
    dict['Search Recipes'] = 'Recipes Khojein';
    dict['Cook This Recipe'] = 'Ye Dish Banayein';
    dict['Clear All'] = 'Sab Hatao';
    dict['Show All Vegetables'] = 'Saari Sabziyan Dekhein';
    dict['Show Fewer Vegetables'] = 'Kam Sabziyan Dekhein';
    dict['Favorites'] = 'Pasand';
    dict['History'] = 'History';
    dict['Dark Mode'] = 'Dark Mode';
    dict['Light Mode'] = 'Light Mode';
    dict['View'] = 'Dekhein';
  }

  return dict;
}

// Load dictionary from localStorage + pre-seeds
function loadDictionary(lang) {
  if (memoryDictCache[lang]) {
    return memoryDictCache[lang];
  }

  const preseeded = getPreseededDictionary(lang);
  let stored = {};

  try {
    const raw = localStorage.getItem(`zaayka_dict_${lang}`);
    if (raw) {
      stored = JSON.parse(raw) || {};
    }
  } catch (_) {}

  const merged = { ...preseeded, ...stored };
  memoryDictCache[lang] = merged;
  return merged;
}

// Save dictionary additions to localStorage
function saveDictionary(lang, additions) {
  const dict = loadDictionary(lang);
  Object.assign(dict, additions);
  memoryDictCache[lang] = dict;

  try {
    localStorage.setItem(`zaayka_dict_${lang}`, JSON.stringify(dict));
  } catch (_) {
    // Quota exceeded or private browsing
  }
}

// Check if string should NOT be translated (pure numbers, symbols, brand name)
function shouldSkipText(text) {
  if (!text || typeof text !== 'string') return true;
  const trimmed = text.trim();
  if (!trimmed) return true;

  // Single characters, pure numbers, times, percentages, or symbols
  if (/^[\d\s.,:;+\-/%₹$*()#@!?&|•✓]+$/.test(trimmed)) return true;

  // Preserved brand names
  if (/^Zaayka(\.in)?$/i.test(trimmed)) return true;

  // If already looks translated to non-Latin script (Devanagari, Urdu, etc.)
  if (/[\u0900-\u097F\u0600-\u06FF\u0980-\u09FF\u0A00-\u0A7F\u0B00-\u0B7F\u0B80-\u0BFF\u0C00-\u0C7F\u0C80-\u0CFF\u0D00-\u0D7F]/.test(trimmed)) {
    return true;
  }

  return false;
}

// Check if element or its parents are marked as notranslate
function isNoTranslateElement(el) {
  if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
  
  // Skip script, style, svg tags
  const tag = el.tagName.toLowerCase();
  if (tag === 'script' || tag === 'style' || tag === 'noscript' || tag === 'svg' || tag === 'code' || tag === 'pre') {
    return true;
  }

  // Check notranslate classes or attribute
  if (el.classList.contains('notranslate') || el.getAttribute('translate') === 'no') {
    return true;
  }

  // Recurse up to root
  if (el.parentElement && el.parentElement !== document.body) {
    return isNoTranslateElement(el.parentElement);
  }

  return false;
}

export default function GlobalTranslator() {
  const { currentLang, languageObj } = useLanguage();
  const [isTranslating, setIsTranslating] = useState(false);
  const isTranslatingRef = useRef(false);
  const isApplyingRef = useRef(false);
  const debounceTimerRef = useRef(null);

  /**
   * Restore all DOM nodes back to their original English text
   */
  const restoreOriginalEnglish = useCallback(() => {
    isApplyingRef.current = true;
    try {
      const root = document.getElementById('root') || document.body;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;

      while ((node = walker.nextNode())) {
        if (originalTextMap.has(node)) {
          const orig = originalTextMap.get(node);
          if (node.nodeValue !== orig) {
            node.nodeValue = orig;
          }
        }
      }

      // Restore placeholders
      const inputs = root.querySelectorAll('input[placeholder], textarea[placeholder]');
      inputs.forEach(el => {
        if (originalPlaceholderMap.has(el)) {
          el.placeholder = originalPlaceholderMap.get(el);
        }
      });

      // Clear data-translated markers
      root.querySelectorAll('[data-translated]').forEach(el => {
        el.removeAttribute('data-translated');
      });

      document.documentElement.dir = 'ltr';
    } finally {
      isApplyingRef.current = false;
    }
  }, []);

  /**
   * Main Translation Engine: Traverses DOM, checks cache, and calls Gemini for missing strings
   */
  const translateDOM = useCallback(async () => {
    if (!currentLang || currentLang === 'en') {
      restoreOriginalEnglish();
      return;
    }

    // Set document direction (Urdu = RTL, others = LTR)
    document.documentElement.dir = currentLang === 'ur' ? 'rtl' : 'ltr';

    const root = document.getElementById('root') || document.body;
    const dict = loadDictionary(currentLang);

    // 1. Collect all candidate text nodes and input placeholders
    const textNodesToTranslate = [];
    const placeholdersToTranslate = [];
    const uniqueEnglishStrings = new Set();

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => {
        const parent = node.parentElement;
        if (!parent || isNoTranslateElement(parent)) {
          return NodeFilter.FILTER_REJECT;
        }
        // Skip already-translated nodes to eliminate scroll/render lag
        if (parent.getAttribute('data-translated') === currentLang) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    let node;
    while ((node = walker.nextNode())) {
      // Remember original text on first encounter
      if (!originalTextMap.has(node)) {
        originalTextMap.set(node, node.nodeValue);
      }

      const originalEnglish = originalTextMap.get(node);
      const trimmed = originalEnglish ? originalEnglish.trim() : '';

      if (trimmed && !shouldSkipText(trimmed)) {
        textNodesToTranslate.push({ node, originalEnglish, trimmed });
        if (!dict[trimmed]) {
          uniqueEnglishStrings.add(trimmed);
        }
      }
    }

    // Input & Textarea Placeholders
    const inputs = root.querySelectorAll('input[placeholder], textarea[placeholder]');
    inputs.forEach(el => {
      if (isNoTranslateElement(el)) return;
      if (!originalPlaceholderMap.has(el)) {
        originalPlaceholderMap.set(el, el.placeholder);
      }
      const originalEnglish = originalPlaceholderMap.get(el);
      const trimmed = originalEnglish ? originalEnglish.trim() : '';
      if (trimmed && !shouldSkipText(trimmed)) {
        placeholdersToTranslate.push({ el, originalEnglish, trimmed });
        if (!dict[trimmed]) {
          uniqueEnglishStrings.add(trimmed);
        }
      }
    });

    // 2. Apply all existing cached translations immediately (0ms UI latency)
    isApplyingRef.current = true;
    try {
      for (const item of textNodesToTranslate) {
        if (dict[item.trimmed]) {
          const translated = dict[item.trimmed];
          const leadingWs = item.originalEnglish.match(/^\s*/)?.[0] || '';
          const trailingWs = item.originalEnglish.match(/\s*$/)?.[0] || '';
          const newVal = leadingWs + translated + trailingWs;
          if (item.node.nodeValue !== newVal) {
            item.node.nodeValue = newVal;
          }
          if (item.node.parentElement) {
            item.node.parentElement.setAttribute('data-translated', currentLang);
          }
        }
      }

      for (const item of placeholdersToTranslate) {
        if (dict[item.trimmed] && item.el.placeholder !== dict[item.trimmed]) {
          item.el.placeholder = dict[item.trimmed];
        }
      }
    } finally {
      isApplyingRef.current = false;
    }

    // 3. If everything is already cached, we are done!
    if (uniqueEnglishStrings.size === 0) {
      return;
    }

    // 4. Batch Gemini API Call for Uncached Strings (with Free Fallback)
    if (isTranslatingRef.current) return;
    isTranslatingRef.current = true;
    setIsTranslating(true);

    try {
      const stringsArray = Array.from(uniqueEnglishStrings);
      const batchObj = {};
      stringsArray.slice(0, 60).forEach((str, idx) => {
        batchObj[`k_${idx}`] = str;
      });

      let translatedBatch = null;

      if (API_KEY) {
        try {
          const langName = LANGUAGE_DESCRIPTORS[currentLang] || currentLang;
          const prompt = `You are a professional Indian culinary and website UI translator for Zaayka (zaayka.in).
Translate every value in the following JSON object from English into ${langName} naturally for an Indian home-cooking recipe application.

CRITICAL RULES:
1. Return ONLY valid JSON with EXACTLY identical keys.
2. Tone: Warm, natural, beginner-friendly Indian kitchen style (use terms like Tadka, Dum, Bhunai, Masala, Kadai where appropriate).
3. Zero English leftovers in values (unless target is Hinglish, where you write natural Hindi in English/Latin letters).
4. Keep the brand name "Zaayka" unchanged.
5. Preserve formatting, punctuation, and capitalization appropriately.
6. Return ONLY raw JSON, no markdown codeblocks, no explanations.

Input JSON:
${JSON.stringify(batchObj)}`;

          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 12000);

          const response = await fetch(`${GEMINI_ENDPOINT}?key=${API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                responseMimeType: 'application/json',
                temperature: 0.1
              }
            }),
            signal: controller.signal
          });

          clearTimeout(timeoutId);

          if (response.ok) {
            const data = await response.json();
            const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (rawText) {
              const cleanJson = rawText
                .trim()
                .replace(/^```(?:json)?\s*/i, '')
                .replace(/\s*```$/i, '')
                .trim();
              translatedBatch = JSON.parse(cleanJson);
            }
          }
        } catch (_) {}
      }

      // If Gemini wasn't available or failed, use Secondary Free Fallback
      const additions = {};
      if (translatedBatch) {
        Object.keys(batchObj).forEach(key => {
          const original = batchObj[key];
          const translated = translatedBatch[key];
          if (translated && typeof translated === 'string') {
            additions[original] = translated.trim();
          }
        });
      } else {
        await Promise.all(
          stringsArray.slice(0, 60).map(async (str) => {
            const trans = await translateSingleFree(str, currentLang);
            if (trans && trans !== str) {
              additions[str] = trans;
            }
          })
        );
      }

      // Save new translations permanently into localStorage and memory
      saveDictionary(currentLang, additions);

      // Immediately update DOM with newly translated strings
      isApplyingRef.current = true;
      try {
        const updatedDict = loadDictionary(currentLang);

        for (const item of textNodesToTranslate) {
          if (updatedDict[item.trimmed]) {
            const translated = updatedDict[item.trimmed];
            const leadingWs = item.originalEnglish.match(/^\s*/)?.[0] || '';
            const trailingWs = item.originalEnglish.match(/\s*$/)?.[0] || '';
            const newVal = leadingWs + translated + trailingWs;
            if (item.node.nodeValue !== newVal) {
              item.node.nodeValue = newVal;
            }
            if (item.node.parentElement) {
              item.node.parentElement.setAttribute('data-translated', currentLang);
            }
          }
        }

        for (const item of placeholdersToTranslate) {
          if (updatedDict[item.trimmed] && item.el.placeholder !== updatedDict[item.trimmed]) {
            item.el.placeholder = updatedDict[item.trimmed];
          }
        }
      } finally {
        isApplyingRef.current = false;
      }

    } catch (err) {
      console.error('[Zaayka GlobalTranslator] Translation batch failed:', err.message || err);
    } finally {
      isTranslatingRef.current = false;
      setIsTranslating(false);
    }
  }, [currentLang, restoreOriginalEnglish]);

  // Run translator when language changes or route changes
  useEffect(() => {
    translateDOM();
  }, [currentLang, translateDOM]);

  // Listen to hash and URL navigation changes
  useEffect(() => {
    const handleNav = () => {
      if (currentLang !== 'en') {
        setTimeout(translateDOM, 100);
      }
    };
    window.addEventListener('hashchange', handleNav);
    window.addEventListener('popstate', handleNav);
    return () => {
      window.removeEventListener('hashchange', handleNav);
      window.removeEventListener('popstate', handleNav);
    };
  }, [currentLang, translateDOM]);

  // Debounced MutationObserver on <main> and <footer> for dynamically added items (modals, fridge recipes)
  useEffect(() => {
    if (currentLang === 'en') return;

    const targets = [
      document.querySelector('main'),
      document.querySelector('footer')
    ].filter(Boolean);

    if (targets.length === 0) return;

    const observer = new MutationObserver((mutations) => {
      if (isApplyingRef.current) return;

      // Check if any added nodes or text content mutations occurred
      let hasSignificantMutation = false;
      for (const m of mutations) {
        if (m.type === 'childList' && m.addedNodes.length > 0) {
          hasSignificantMutation = true;
          break;
        }
      }

      if (hasSignificantMutation) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = setTimeout(() => {
          translateDOM();
        }, 600);
      }
    });

    targets.forEach(t => {
      observer.observe(t, {
        childList: true,
        subtree: true
      });
    });

    return () => {
      observer.disconnect();
      clearTimeout(debounceTimerRef.current);
    };
  }, [currentLang, translateDOM]);

  // Render sleek floating translation pill while Gemini API is fetching
  if (!isTranslating) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 right-4 sm:right-6 z-[9999] px-3.5 py-2 rounded-full bg-neutral-900/95 dark:bg-neutral-800/95 text-white text-xs font-bold shadow-2xl backdrop-blur-md border border-[#F97316]/50 flex items-center gap-2 animate-pulse pointer-events-none"
    >
      <span className="w-2.5 h-2.5 rounded-full bg-[#F97316] animate-ping" />
      <span>🌐 Translating to {languageObj?.name || 'Selected Language'}...</span>
    </div>
  );
}
