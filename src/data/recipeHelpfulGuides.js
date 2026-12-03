/**
 * Recipe Helpful Guides — structured, reusable field schema.
 * ---------------------------------------------------------------------------
 * Every entry is OPTIONAL. Recipe pages render the guide only when content
 * exists for the requested language, so unpopulated recipes are unaffected.
 *
 * DATA SHAPE (per language):
 * {
 *   commonMistakes: {
 *     heading: string,
 *     items: [{ mistake: string, fix: string }]   // exactly 3 for new pages
 *   },
 *   substitutions: {
 *     heading: string,
 *     items: [{ ingredient: string, swap: string, impact: string }]
 *   },
 *   storageAndReheating: {
 *     heading: string,
 *     fridgeDays: string,
 *     freezerDays: string,
 *     storageNotes: string,
 *     reheatingSteps: string[]
 *   },
 *   servingSuggestions: {
 *     heading: string,
 *     items: [{ pairing: string, why: string }]
 *   },
 *   troubleshooting: {
 *     heading: string,
 *     columns: ['Problem', 'Cause', 'Fix'],
 *     rows: [{ problem: string, cause: string, fix: string }]  // min 5 rows
 *   }
 * }
 *
 * EDITORIAL WORD-COUNT GUIDELINE
 * Each expanded recipe page should target 800–1,200 words of editorial depth:
 * intro/story + these five guide blocks + FAQs. Full recipe pages also contain
 * ingredient tables and numbered steps and may run longer. Keep every
 * individual helper block under 150 words, scannable and free of filler. Do
 * not pad with adjectives; add only practical detail.
 *
 * SEO NOTE
 * The same object is imported by the React page and by the static prerenderer,
 * so visible copy and crawlable HTML stay in sync. Add a `hi` object alongside
 * `en` for bilingual coverage; the component falls back to `en` when needed.
 */

export const RECIPE_PAGE_DEPTH_GUIDE = {
  minWords: 800,
  maxWords: 1200,
  note:
    'Aim for 800–1,200 words of editorial depth across the recipe intro/story, practical guide blocks and FAQs. Full recipe pages also contain ingredient tables, numbered steps, nutrition and related-recipe cards and may run longer; never delete recipe-card content to hit the range. Keep each helper block under 150 words and scannable.'
};

export const RECIPE_HELPFUL_GUIDES = {
  'hyderabadi-dum-biryani': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five tested reference blocks for the dum stage, ingredient swaps, leftovers and serving. Use them alongside the recipe steps above; the ingredient quantities and cooking method stay unchanged.',

      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Over-boiling the rice',
            fix:
              'Boil basmati only to about 70% — the grain should bend but still snap in the centre. Drain at once and spread it on a tray; the dum stage finishes the remaining cooking.'
          },
          {
            mistake: 'Leaving gaps in the seal or using high direct heat',
            fix:
              'Press foil, then the lid, tightly around the rim. Stand the handi on a tawa over the lowest flame so steam stays in and the base does not scorch.'
          },
          {
            mistake: 'Fluffing straight after cooking',
            fix:
              'Rest the sealed pot off the heat for 10–15 minutes, then open and lift rice from the sides with a flat spoon. Immediate stirring breaks the grains and releases steam too fast.'
          }
        ]
      },

      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Hung curd or Greek yogurt',
            swap: 'Instead of regular curd',
            impact:
              'Thicker and tangier; it clings to the chicken, so add 1–2 tbsp water if the marinade feels stiff.'
          },
          {
            ingredient: 'Turmeric milk or kewra water',
            swap: 'Instead of saffron',
            impact:
              'Turmeric colours the rice but adds an earthy note; kewra adds perfume without colour. Use a pinch of turmeric in 2 tbsp warm milk, or 1 tsp kewra.'
          },
          {
            ingredient: 'Store-bought fried onions',
            swap: 'Instead of homemade birista',
            impact:
              'Drier and saltier; crush them and use about two-thirds of the quantity, adding them closer to the end so they do not turn bitter.'
          },
          {
            ingredient: 'Paneer or mixed vegetables',
            swap: 'Instead of bone-in chicken',
            impact:
              'Paneer stays firm but gives less fat and juice; vegetables release water, so strain the yogurt and sauté firm vegetables before layering. Reduce dum time to 15–18 minutes.'
          }
        ]
      },

      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3–4 days',
        freezerDays: 'Up to 1 month (30 days)',
        storageNotes:
          'Cool within 2 hours and refrigerate in an airtight container. Keep raita and salan separate. For freezing, portion into single servings, press flat, and freeze within 24 hours of cooking; thaw overnight in the fridge.',
        reheatingSteps: [
          'Stovetop: place rice in a heavy pan, sprinkle 2–3 tbsp water or milk, cover, and steam on the lowest flame for 6–8 minutes. Fluff gently with a fork.',
          'Microwave: cover with a damp paper towel and heat in 1-minute bursts until steaming, usually 2–3 minutes per portion. Stir once between bursts.',
          'Reheat only once and do not refreeze thawed biryani.'
        ]
      },

      servingSuggestions: {
        heading: 'Serving Suggestions',
        items: [
          {
            pairing: 'Mirchi ka salan',
            why:
              'A nutty, tangy chilli curry. Its fat and acidity cut through the spiced rice and keep each bite from tasting flat.'
          },
          {
            pairing: 'Burhani garlic raita',
            why:
              'Whisked curd with garlic and mint. It cools chilli heat and adds moisture to the plate.'
          },
          {
            pairing: 'Boondi or cucumber raita',
            why:
              'Soft boondi or crunchy cucumber gives a texture contrast to the separate rice grains.'
          },
          {
            pairing: 'Pickled onions with lemon wedges',
            why:
              'Sharp acid and crunch reset the palate between rich, ghee-heavy bites.'
          },
          {
            pairing: 'Roasted papad',
            why:
              'Dry and crisp, it lightens the plate and adds salt without more gravy.'
          },
          {
            pairing: 'Portion balance',
            why:
              'Serve 1–2 tbsp salan and 2–3 tbsp raita per person so the rice remains the focus.'
          }
        ]
      },

      troubleshooting: {
        heading: 'Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          {
            problem: 'Mushy or broken grains',
            cause: 'Rice boiled past 70% or left sitting in hot water',
            fix: 'Drain at 70%, spread on a tray, and stop cooking before layering.'
          },
          {
            problem: 'Dry or undercooked top rice',
            cause: 'Seal leaking steam or heat set too high',
            fix: 'Tighten the foil or dough seal, use a tawa on low, and check after 20 minutes.'
          },
          {
            problem: 'Scorched bottom layer',
            cause: 'Direct high flame or too little fat',
            fix: 'Add 2 tbsp ghee, place the handi on a tawa or diffuser, and keep the flame low.'
          },
          {
            problem: 'Bland or under-seasoned rice',
            cause: 'Under-salted boiling water or a weak marinade',
            fix: 'Salt the rice water like pasta and rest the chicken in marinade for at least 4 hours.'
          },
          {
            problem: 'Watery masala at the bottom',
            cause: 'Excess yogurt or wet vegetables',
            fix: 'Strain the yogurt, reduce the marinade, and sauté vegetables before layering.'
          }
        ]
      }
    },

    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'दम, विकल्प, बचे हुए बिरयानी और परोसने के लिए पाँच परखे हुए संदर्भ खंड। इन्हें ऊपर दिए रेसिपी चरणों के साथ पढ़ें; सामग्री की मात्रा और पकाने की विधि अपरिवर्तित रहती है।',

      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के उपाय',
        items: [
          {
            mistake: 'चावल को ज़्यादा उबालना',
            fix:
              'बासमती को केवल 70% तक उबालें — दाना मुड़े पर बीच से टूटे नहीं। तुरंत छानकर ट्रे पर फैलाएँ; बाकी पकाव दम में होगा।'
          },
          {
            mistake: 'सील में गैप या सीधी तेज़ आँच',
            fix:
              'किनारों पर फॉयल और ढक्कन कसकर दबाएँ। हैंडी को तवे पर रखकर सबसे धीमी आँच पर पकाएँ, ताकि भाप बनी रहे और तला न जले।'
          },
          {
            mistake: 'पकते ही चावल मिलाना',
            fix:
              'आँच बंद करके सीलबंद बर्तन 10–15 मिनट रखें, फिर खोलकर चमचे से किनारों से चावल उठाएँ। तुरंत मिलाने से दाने टूटते हैं और भाप तेज़ी से निकलती है।'
          }
        ]
      },

      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'हैंग कर्ड या ग्रीक योगर्ट',
            swap: 'साधारण दही की जगह',
            impact:
              'गाढ़ा और खट्टा; यह चिकन से चिपकता है, इसलिए मैरिनेड सख्त लगे तो 1–2 बड़े चम्मच पानी मिलाएँ।'
          },
          {
            ingredient: 'हल्दी वाला दूध या केवड़ा',
            swap: 'केसर की जगह',
            impact:
              'हल्दी रंग देती है पर मिट्टी जैसा स्वाद; केवड़ा महक देता है, रंग नहीं। 2 बड़े चम्मच गर्म दूध में चुटकी हल्दी, या 1 छोटा चम्मच केवड़ा लें।'
          },
          {
            ingredient: 'दुकान के तले प्याज',
            swap: 'घर के बिरिस्ता की जगह',
            impact:
              'ज़्यादा सूखे और नमकीन; कुचलकर दो-तिहाई मात्रा लें और अंत में डालें ताकि कड़वे न हों।'
          },
          {
            ingredient: 'पनीर या मिक्स सब्ज़ियाँ',
            swap: 'हड्डी वाले चिकन की जगह',
            impact:
              'पनीर मज़बूत रहता है पर कम चिकनाई देता है; सब्ज़ियाँ पानी छोड़ती हैं, इसलिए दही छानें और सख्त सब्ज़ियाँ पहले भूनें। दम का समय 15–18 मिनट करें।'
          }
        ]
      },

      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ लाइफ',
        fridgeDays: '3–4 दिन',
        freezerDays: '1 महीने (30 दिन) तक',
        storageNotes:
          '2 घंटे में ठंडा करके एयरटाइट डिब्बे में फ्रिज करें। रायता और सालन अलग रखें। फ्रीज़र के लिए सिंगल सर्विंग में बाँटें, चपटा करें और पकाने के 24 घंटे के भीतर जमाएँ; फ्रिज में रातभर थॉ करें।',
        reheatingSteps: [
          'स्टोव: भारी पैन में चावल रखें, 2–3 बड़े चम्मच पानी या दूध छिड़कें, ढककर सबसे धीमी आँच पर 6–8 मिनट भाप दें। काँटे से हल्के से चलाएँ।',
          'माइक्रोवेव: गीले पेपर टॉवल से ढककर 1-1 मिनट के दौर में गर्म करें, आमतौर पर प्रति हिस्सा 2–3 मिनट। बीच में एक बार चलाएँ।',
          'केवल एक बार गर्म करें और पिघली बिरयानी दोबारा फ्रीज़ न करें।'
        ]
      },

      servingSuggestions: {
        heading: 'परोसने के सुझाव',
        items: [
          {
            pairing: 'मिर्ची का सालन',
            why:
              'मेवे और खट्टे स्वाद वाली मिर्च की करी। इसकी चिकनाई और खट्टापन मसालेदार चावल को संतुलित करता है।'
          },
          {
            pairing: 'बुरहानी लहसुन रायता',
            why:
              'लहसुन और पुदीने वाला फेंटा दही। यह मिर्च की तीखी गर्मी शांत करता है और नमी देता है।'
          },
          {
            pairing: 'बूंदी या खीरा रायता',
            why:
              'मुलायम बूंदी या कुरकुरा खीरा चावल के दानों के बीच बनावट का अंतर देता है।'
          },
          {
            pairing: 'सिरके वाला प्याज और नींबू',
            why:
              'तेज़ खट्टापन और कुरकुरापन घी वाले हर निवाले के बीच जीभ को ताज़ा करता है।'
          },
          {
            pairing: 'भुना पापड़',
            why:
              'सूखा और कुरकुरा, यह थाली को हल्का रखता है और बिना ग्रेवी के नमक जोड़ता है।'
          },
          {
            pairing: 'मात्रा का संतुलन',
            why:
              'प्रति व्यक्ति 1–2 बड़े चम्मच सालन और 2–3 बड़े चम्मच रायता परोसें, ताकि चावल मुख्य रहे।'
          }
        ]
      },

      troubleshooting: {
        heading: 'समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          {
            problem: 'चावल मुलायम या टूटे दाने',
            cause: '70% से ज़्यादा उबालना या गर्म पानी में छोड़ देना',
            fix: '70% पर छानें, ट्रे पर फैलाएँ और परत लगाने से पहले पकाव रोकें।'
          },
          {
            problem: 'ऊपरी चावल सूखा या अधपका',
            cause: 'सील से भाप निकलना या तेज़ आँच',
            fix: 'फॉयल या आटे की सील कसें, धीमी आँच पर तवा रखें और 20 मिनट बाद जाँचें।'
          },
          {
            problem: 'नीची परत जली',
            cause: 'सीधी तेज़ आँच या कम घी',
            fix: '2 बड़े चम्मच घी डालें, तवे या डिफ्यूज़र पर रखें और आँच धीमी रखें।'
          },
          {
            problem: 'चावल फीके',
            cause: 'उबलते पानी में कम नमक या कमज़ोर मैरिनेड',
            fix: 'चावल के पानी में पास्ता जैसा नमक डालें और चिकन को 4+ घंटे मैरिनेट रखें।'
          },
          {
            problem: 'नीचे पानी जमा',
            cause: 'ज़्यादा दही या गीली सब्ज़ियाँ',
            fix: 'दही छानें, मैरिनेड कम करें और परत से पहले सब्ज़ियाँ भूनें।'
          }
        ]
      }
    }
  }
};

/**
 * Returns localized guide content or null.
 *
 * Accepts either a slug string or a full recipe object. When a recipe object
 * carries `helpfulGuide` (or `helpful_guide`) — for example from Firebase,
 * Firestore, an admin import or localStorage — that inline object wins over
 * the code-level slug map. Inline data can be either:
 *   - flat:   { commonMistakes, substitutions, ... }  → used for every language
 *   - nested: { en: {...}, hi: {...} }                → per-language
 */
export function getRecipeHelpfulGuide(recipeOrSlug, lang = 'en') {
  if (!recipeOrSlug) return null;

  const isObject = typeof recipeOrSlug === 'object';
  const slug = isObject ? (recipeOrSlug.slug || recipeOrSlug.id) : recipeOrSlug;
  const inline = isObject
    ? (recipeOrSlug.helpfulGuide || recipeOrSlug.helpful_guide || null)
    : null;

  let entry = null;

  if (inline) {
    const isFlat =
      inline.commonMistakes ||
      inline.substitutions ||
      inline.storageAndReheating ||
      inline.servingSuggestions ||
      inline.troubleshooting;
    entry = isFlat ? { en: inline } : inline;
  }

  if (!entry && slug) {
    entry = RECIPE_HELPFUL_GUIDES[slug] || null;
  }

  if (!entry) return null;
  return entry[lang] || entry.en || null;
}

export function hasRecipeHelpfulGuide(recipeOrSlug) {
  return Boolean(getRecipeHelpfulGuide(recipeOrSlug, 'en'));
}

/**
 * Word counts for each block, using the same counting rule as the editor:
 * headings + labels + every visible string, split on whitespace.
 */
export function countGuideSectionWords(guide) {
  if (!guide) return null;
  const count = (parts) =>
    parts
      .filter(Boolean)
      .join(' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

  return {
    commonMistakes: count([
      guide.commonMistakes?.heading,
      ...(guide.commonMistakes?.items || []).flatMap((item) => [item.mistake, item.fix])
    ]),
    substitutions: count([
      guide.substitutions?.heading,
      ...(guide.substitutions?.items || []).flatMap((item) => [
        item.ingredient,
        item.swap,
        item.impact
      ])
    ]),
    storageAndReheating: count([
      guide.storageAndReheating?.heading,
      guide.storageAndReheating?.fridgeDays,
      guide.storageAndReheating?.freezerDays,
      guide.storageAndReheating?.storageNotes,
      ...(guide.storageAndReheating?.reheatingSteps || [])
    ]),
    servingSuggestions: count([
      guide.servingSuggestions?.heading,
      ...(guide.servingSuggestions?.items || []).flatMap((item) => [item.pairing, item.why])
    ]),
    troubleshooting: count([
      guide.troubleshooting?.heading,
      ...(guide.troubleshooting?.columns || []),
      ...(guide.troubleshooting?.rows || []).flatMap((row) => [row.problem, row.cause, row.fix])
    ])
  };
}

/**
 * Validates one localized guide object. Returns errors (must fix) and
 * warnings (should improve). Populated blocks are held to the strict 150-word
 * cap; missing optional blocks only produce warnings so partial guides still
 * render safely.
 */
export function validateRecipeGuide(guide, { slug = 'unknown', lang = 'en', maxWords = 150 } = {}) {
  const errors = [];
  const warnings = [];
  const label = `${slug} [${lang}]`;

  if (!guide || typeof guide !== 'object') {
    return { valid: false, errors: [`${label}: guide object is missing`], warnings, wordCounts: null };
  }

  const mistakes = guide.commonMistakes;
  if (mistakes) {
    if (!Array.isArray(mistakes.items) || mistakes.items.length !== 3) {
      errors.push(`${label}: commonMistakes must contain exactly 3 items`);
    } else {
      mistakes.items.forEach((item, idx) => {
        if (!item?.mistake || !item?.fix) {
          errors.push(`${label}: commonMistakes[${idx}] needs "mistake" and "fix"`);
        }
      });
    }
  } else {
    warnings.push(`${label}: commonMistakes not populated`);
  }

  const substitutions = guide.substitutions;
  if (substitutions) {
    if (!Array.isArray(substitutions.items) || substitutions.items.length < 2) {
      errors.push(`${label}: substitutions needs at least 2 items`);
    } else {
      substitutions.items.forEach((item, idx) => {
        if (!item?.ingredient || !item?.swap || !item?.impact) {
          errors.push(`${label}: substitutions[${idx}] needs ingredient, swap and impact`);
        }
      });
    }
  } else {
    warnings.push(`${label}: substitutions not populated`);
  }

  const storage = guide.storageAndReheating;
  if (storage) {
    if (!storage.fridgeDays) errors.push(`${label}: storageAndReheating.fridgeDays is required`);
    if (!storage.freezerDays) errors.push(`${label}: storageAndReheating.freezerDays is required`);
    if (!storage.storageNotes) warnings.push(`${label}: storageNotes is recommended`);
    if (!Array.isArray(storage.reheatingSteps) || storage.reheatingSteps.length < 2) {
      errors.push(`${label}: storageAndReheating needs at least 2 reheating steps`);
    }
  } else {
    warnings.push(`${label}: storageAndReheating not populated`);
  }

  const serving = guide.servingSuggestions;
  if (serving) {
    if (!Array.isArray(serving.items) || serving.items.length < 3) {
      errors.push(`${label}: servingSuggestions needs at least 3 pairings`);
    } else {
      serving.items.forEach((item, idx) => {
        if (!item?.pairing || !item?.why) {
          errors.push(`${label}: servingSuggestions[${idx}] needs pairing and why`);
        }
      });
    }
  } else {
    warnings.push(`${label}: servingSuggestions not populated`);
  }

  const troubleshooting = guide.troubleshooting;
  if (troubleshooting) {
    if (!Array.isArray(troubleshooting.rows) || troubleshooting.rows.length < 5) {
      errors.push(`${label}: troubleshooting needs at least 5 rows`);
    } else {
      troubleshooting.rows.forEach((row, idx) => {
        if (!row?.problem || !row?.cause || !row?.fix) {
          errors.push(`${label}: troubleshooting[${idx}] needs problem, cause and fix`);
        }
      });
    }
    const columns = troubleshooting.columns || [];
    if (columns.length !== 3) {
      warnings.push(`${label}: troubleshooting.columns should be exactly 3 labels`);
    }
  } else {
    warnings.push(`${label}: troubleshooting not populated`);
  }

  const wordCounts = countGuideSectionWords(guide);
  Object.entries(wordCounts || {}).forEach(([section, words]) => {
    if (words > maxWords) {
      errors.push(`${label}: ${section} is ${words} words (cap ${maxWords})`);
    }
  });

  const totalWords = Object.values(wordCounts || {}).reduce((sum, words) => sum + words, 0);

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    wordCounts,
    totalWords
  };
}

export default RECIPE_HELPFUL_GUIDES;
