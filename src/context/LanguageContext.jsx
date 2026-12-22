import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { LANGUAGES, TRANSLATIONS } from '../i18n/translations';
import { 
  translateBatchWithGemini, 
  translateTextWithGemini, 
  translateRecipeWithGemini, 
  translateFaqsWithGemini,
  getCachedRecipe
} from '../services/geminiTranslate';

const LanguageContext = createContext();

// Simple fast hash for cache keys
function simpleHash(str) {
  if (!str) return '0';
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
}

// In-memory cache for fast lookups
const memoryTranslationCache = new Map();

/**
 * Universal text translation fetcher powered by Gemini with fallback
 */
export async function fetchTranslation(text, targetLang) {
  return translateTextWithGemini(text, targetLang);
}

/**
 * Deep Recipe Translator powered by Gemini Batch Translation
 */
export async function translateRecipe(recipe, targetLang) {
  return translateRecipeWithGemini(recipe, targetLang);
}

import { getRouteLanguage, addLangPrefix, stripLangPrefix } from '../utils/routes';
import { getCleanRecipeTitle, getCleanRecipeDescription } from '../data/recipeTitlesI18n';

export function LanguageProvider({ children }) {
  const [currentLang, setCurrentLang] = useState(() => {
    if (typeof window !== 'undefined') {
      const p = window.location.pathname || '';
      const h = window.location.hash || '';
      // 1. Pathname takes top priority for SSR/direct route loads
      if (p === '/hi' || p.startsWith('/hi/')) return 'hi';
      // 2. Hash routing inspection
      if (h === '#/hi' || h.startsWith('#/hi/') || h === '/hi' || h.startsWith('/hi/')) return 'hi';
      // 3. Helper check
      if (getRouteLanguage(p) === 'hi' || getRouteLanguage(h) === 'hi') return 'hi';
      // If directly on an explicit English subpath (not root), do not let localStorage force Hindi
      if (p !== '/' && p !== '') return 'en';
    }
    return localStorage.getItem('zaayka_lang') || 'en'; // 100% Pure English default
  });
  const [toastMessage, setToastMessage] = useState(null);
  const [isTranslating, setIsTranslating] = useState(false);

  const languageObj = LANGUAGES.find(l => l.code === currentLang) || LANGUAGES[0];
  const isRtl = languageObj.dir === 'rtl' || currentLang === 'ur';

  useEffect(() => {
    localStorage.setItem('zaayka_lang', currentLang);
    document.documentElement.lang = currentLang;
    // Strict RTL handling: Urdu = 'rtl', all others = 'ltr'
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [currentLang, isRtl]);

  // Sync language with browser navigation (back/forward, pushState, and hash links)
  useEffect(() => {
    const handleUrlChange = () => {
      if (typeof window === 'undefined') return;
      const h = window.location.hash ? window.location.hash.replace(/^#/, '') : '';
      const p = window.location.pathname || '/';
      const activeTarget = h && h !== '/' ? h : p;
      const isHi = activeTarget === '/hi' || activeTarget.startsWith('/hi/');
      if (isHi && currentLang !== 'hi') {
        setCurrentLang('hi');
      } else if (!isHi && currentLang === 'hi') {
        setCurrentLang('en');
      }
    };

    window.addEventListener('hashchange', handleUrlChange);
    window.addEventListener('popstate', handleUrlChange);
    return () => {
      window.removeEventListener('hashchange', handleUrlChange);
      window.removeEventListener('popstate', handleUrlChange);
    };
  }, [currentLang]);

  const t = (key, defaultText = '') => {
    const langDict = TRANSLATIONS[currentLang];
    if (langDict && langDict[key]) {
      return langDict[key];
    }
    // Fallback to English
    if (TRANSLATIONS.en && TRANSLATIONS.en[key]) {
      return TRANSLATIONS.en[key];
    }
    return defaultText || key;
  };

  const changeLanguage = (code, updateUrl = true) => {
    if (LANGUAGES.some(l => l.code === code)) {
      setCurrentLang(code);
      const msg = TRANSLATIONS[code]?.langSwitched || `Language switched to ${code}`;
      setToastMessage(msg);
      setTimeout(() => {
        setToastMessage((prev) => (prev === msg ? null : prev));
      }, 2500);

      if (updateUrl && typeof window !== 'undefined') {
        const activeHash = window.location.hash ? window.location.hash.replace(/^#/, '') : '';
        const rawPath = (activeHash && activeHash !== '/') ? activeHash : (window.location.pathname || '/');
        const newPath = addLangPrefix(rawPath, code);
        if (window.history && window.history.pushState) {
          window.history.pushState({}, '', newPath);
          window.dispatchEvent(new PopStateEvent('popstate'));
        } else {
          window.location.hash = newPath;
        }
      }
    }
  };

  const getRecipeTitle = (recipe) => {
    if (!recipe) return '';
    if (currentLang === 'hi') {
      return getCleanRecipeTitle(recipe, 'hi') || recipe.title_hi || recipe.title || '';
    }
    if (currentLang === 'ur' && recipe.title_ur) return recipe.title_ur;
    const cacheKey = `zaayka_tr_str_${currentLang}_${simpleHash(recipe.title || '')}`;
    if (memoryTranslationCache.has(cacheKey)) return memoryTranslationCache.get(cacheKey);
    try {
      const saved = localStorage.getItem(cacheKey);
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return getCleanRecipeTitle(recipe, 'en') || recipe.title || '';
  };

  const getRecipeDescription = (recipe) => {
    if (!recipe) return '';
    if (currentLang === 'hi') {
      return getCleanRecipeDescription(recipe, 'hi') || recipe.description_hi || recipe.description || '';
    }
    return getCleanRecipeDescription(recipe, 'en') || recipe.description || '';
  };

  return (
    <LanguageContext.Provider 
      value={{ 
        currentLang, 
        languageObj, 
        isRtl, 
        changeLanguage, 
        t, 
        languages: LANGUAGES,
        getRecipeTitle,
        getRecipeDescription,
        isTranslating,
        setIsTranslating,
        translateText: translateTextWithGemini,
        translateRecipe: (rec) => translateRecipeWithGemini(rec, currentLang),
        translateBatch: translateBatchWithGemini,
        translateFaqs: (faqs) => translateFaqsWithGemini(faqs, currentLang)
      }}
    >
      {children}

      {/* Sleek Floating Gemini Translation Indicator */}
      {isTranslating && (
        <div 
          role="status" 
          aria-live="polite"
          className="fixed top-20 right-4 z-[9999] px-4 py-2 rounded-full bg-neutral-900/95 dark:bg-neutral-800/95 text-white text-xs font-semibold shadow-2xl backdrop-blur-md border border-[#F97316]/40 flex items-center gap-2.5 animate-pulse pointer-events-none"
        >
          <span className="w-2 h-2 rounded-full bg-[#F97316] animate-ping" />
          <span>🌐 Translating...</span>
        </div>
      )}

      {/* Sleek Floating Language Switch Toast */}
      {toastMessage && (
        <div 
          role="status" 
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] px-5 py-3 rounded-2xl bg-neutral-900/95 dark:bg-white/95 text-white dark:text-neutral-900 text-xs sm:text-sm font-semibold shadow-2xl backdrop-blur-md border border-neutral-700/50 dark:border-neutral-200/50 flex items-center gap-2.5 transition-all duration-300 pointer-events-none"
        >
          <span className="text-base">{languageObj.flag}</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);

/**
 * React Hook for automatically translating dynamic English strings in components
 */
export function useTranslatedText(englishText) {
  const { currentLang, setIsTranslating } = useLanguage();
  const [translated, setTranslated] = useState(englishText);

  useEffect(() => {
    if (!englishText || currentLang === 'en') {
      setTranslated(englishText);
      return;
    }
    let isMounted = true;
    translateTextWithGemini(englishText, currentLang).then((res) => {
      if (isMounted && res) {
        setTranslated(res);
      }
    });
    return () => { isMounted = false; };
  }, [englishText, currentLang]);

  return translated;
}

/**
 * React Hook for seamlessly translating entire Recipe objects
 */
export function useTranslatedRecipe(recipe) {
  const { currentLang, setIsTranslating } = useLanguage();
  const slug = recipe?.slug || recipe?.id || '';
  // The recipe object is first loaded from the lightweight summaries and later
  // replaced by the full recipe (ingredients, steps, image_is_ai, ...). The
  // signature changes on that swap so the effect below re-syncs instead of
  // keeping the first object it ever saw.
  const sourceVersion = recipe
    ? `${slug}:${recipe.ingredients?.length || 0}:${recipe.steps?.length || 0}:${recipe.image_is_ai ? 1 : 0}`
    : '';

  const [translatedRecipe, setTranslatedRecipe] = useState(() => {
    if (!recipe || currentLang === 'en') return recipe;
    const cached = getCachedRecipe(slug, currentLang);
    return cached ? { ...cached, _isTranslating: false } : (recipe ? { ...recipe, _isTranslating: true } : recipe);
  });

  useEffect(() => {
    if (!recipe || currentLang === 'en') {
      setTranslatedRecipe(recipe ? { ...recipe, _isTranslating: false } : recipe);
      return;
    }

    const cached = getCachedRecipe(slug, currentLang);
    if (cached) {
      setTranslatedRecipe({ ...cached, _isTranslating: false });
      return;
    }

    let isMounted = true;
    setTranslatedRecipe(prev => ({ ...(prev || recipe), _isTranslating: true }));
    if (setIsTranslating) setIsTranslating(true);

    translateRecipeWithGemini(recipe, currentLang)
      .then((res) => {
        if (isMounted && res) {
          setTranslatedRecipe({ ...res, _isTranslating: false });
        }
      })
      .catch(() => {
        if (isMounted) {
          setTranslatedRecipe({ ...recipe, _isTranslating: false });
        }
      })
      .finally(() => {
        if (isMounted && setIsTranslating) {
          setIsTranslating(false);
        }
      });

    return () => { isMounted = false; };
  }, [sourceVersion, currentLang]);

  // Metadata such as image_is_ai is never translated. Overlay it from the
  // canonical source so a cached translation can never hide the AI label.
  return useMemo(() => {
    const resolved = translatedRecipe || recipe;
    if (!resolved || !recipe) return resolved;
    return { ...resolved, image_is_ai: recipe.image_is_ai === true || resolved.image_is_ai === true };
  }, [translatedRecipe, recipe]);
}

/**
 * React Hook for translating Recipe FAQs
 */
export function useTranslatedFaqs(faqs) {
  const { currentLang, setIsTranslating } = useLanguage();
  const [translatedFaqs, setTranslatedFaqs] = useState(faqs);

  useEffect(() => {
    if (!Array.isArray(faqs) || faqs.length === 0 || currentLang === 'en') {
      setTranslatedFaqs(faqs);
      return;
    }
    let isMounted = true;
    if (setIsTranslating) setIsTranslating(true);

    translateFaqsWithGemini(faqs, currentLang)
      .then((res) => {
        if (isMounted && res) {
          setTranslatedFaqs(res);
        }
      })
      .finally(() => {
        if (isMounted && setIsTranslating) {
          setIsTranslating(false);
        }
      });

    return () => { isMounted = false; };
  }, [JSON.stringify(faqs), currentLang]);

  return translatedFaqs || faqs;
}
