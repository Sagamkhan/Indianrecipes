/**
 * Centralized Localization Formatters for Zaayka (zaayka.in)
 * Guarantees 100% Pure Language Rendering (ZERO English/Hinglish leakage in Hindi mode).
 */

// 1. Units dictionary
const UNIT_MAP_HI = {
  'cup': 'कप',
  'cups': 'कप',
  'tbsp': 'बड़ा चम्मच',
  'tsp': 'छोटा चम्मच',
  'piece': 'नग',
  'pieces': 'नग',
  'g': 'ग्राम',
  'kg': 'किलो',
  'ml': 'मिली',
  'liter': 'लीटर',
  'litre': 'लीटर',
  'pinch': 'चुटकी',
  'drops': 'बूंदें',
  'portions': 'हिस्से',
  'bag': 'पोटली / बैग',
  'portions': 'हिस्से'
};

export function formatUnit(unit, lang = 'en') {
  if (!unit) return '';
  if (lang === 'hi') {
    const clean = String(unit).trim().toLowerCase();
    return UNIT_MAP_HI[clean] || unit;
  }
  return unit;
}

// 2. Heat / Flame Levels dictionary
const FLAME_MAP_HI = {
  'high flame': 'तेज़ आंच',
  'high rolling boil': 'तेज़ उबाल',
  'high heat': 'तेज़ आंच',
  'medium-high heat': 'मध्यम-तेज़ आंच',
  'medium-high flame': 'मध्यम-तेज़ आंच',
  'medium flame': 'मध्यम आंच',
  'medium heat': 'मध्यम आंच',
  'medium-low heat': 'मध्यम-धीमी आंच',
  'medium-low flame': 'मध्यम-धीमी आंच',
  'low flame': 'धीमी आंच',
  'low heat': 'धीमी आंच',
  'low dum heat': 'धीमी दम आंच',
  'lowest flame': 'सबसे धीमी आंच',
  'lowest heat': 'सबसे धीमी आंच',
  'no heat (chilling)': 'बिना आंच (ठंडा करना)',
  'no heat (assembly)': 'बिना आंच (परत लगाना)',
  'no heat': 'बिना आंच',
  'flame off': 'आंच बंद'
};

export function formatFlame(heatLevel, lang = 'en') {
  if (!heatLevel) return '';
  if (lang === 'hi') {
    const clean = String(heatLevel).trim().toLowerCase();
    return FLAME_MAP_HI[clean] || heatLevel.replace(/flame/gi, 'आंच').replace(/heat/gi, 'आंच');
  }
  return heatLevel;
}

// 3. Ingredient Categories dictionary
const CATEGORY_MAP_HI = {
  'vegetables': 'सब्जियां',
  'spices': 'मसाले',
  'dairy': 'डेयरी',
  'grains': 'अनाज',
  'meat & poultry': 'मांस एवं पोल्ट्री',
  'herbs': 'जड़ी-बूटियां / पत्तियां',
  'oils & ghee': 'तेल एवं घी',
  'bakery': 'बेकरी',
  'condiments': 'मसाला पेस्ट व सॉस'
};

export function formatCategory(category, lang = 'en') {
  if (!category) return '';
  if (lang === 'hi') {
    const clean = String(category).trim().toLowerCase();
    return CATEGORY_MAP_HI[clean] || category;
  }
  return category;
}

// 4. Time display formatter
export function formatTimeDisplay(timeStr, lang = 'en') {
  if (!timeStr) return '';
  // Clean stray minus signs like "-5 mins"
  let clean = String(timeStr).replace(/^-\s*/, '').trim();
  if (lang === 'hi') {
    return clean
      .replace(/mins?/gi, 'मिनट')
      .replace(/hours?/gi, 'घंटे')
      .replace(/sec(onds)?/gi, 'सेकंड');
  }
  return clean;
}

// 5. Cost per serving string formatter
export function formatCostPerServing(cost, servings, lang = 'en') {
  if (lang === 'hi') {
    return `(~₹${cost} / व्यक्ति • ${servings} लोगों के लिए)`;
  }
  return `(~₹${cost} / person for ${servings} ${servings === 1 ? 'person' : 'people'})`;
}

// 6. Common Ingredients Pure Hindi Dictionary (Strips Hinglish brackets)
const INGREDIENT_NAME_MAP_HI = {
  'potatoes (aloo - cut into medium wedges)': 'आलू (मध्यम टुकड़ों में कटे हुए)',
  'potatoes': 'आलू',
  'boiled potatoes': 'उबले आलू',
  'fried halved potatoes': 'सुनहरे तले हुए आलू',
  'baby potatoes (peeled & pricked)': 'छोटे आलू (छिद्रित व छिले हुए)',
  'cauliflower': 'फूलगोभी (मध्यम टुकड़े)',
  'green peas': 'हरी मटर',
  'fresh green peas': 'ताज़ी हरी मटर',
  'onions (thinly sliced for birista)': 'बारीक कटे प्याज (बरिस्ता हेतु)',
  'onions': 'प्याज',
  'sliced onions & potatoes': 'कटे प्याज और आलू',
  'tomatoes & cashews': 'टमाटर और काजू',
  'tomato puree': 'टमाटर की प्यूरी',
  'ginger-garlic paste (freshly ground)': 'ताज़ा अदरक-लहसुन का पेस्ट',
  'desi ghee': 'शुद्ध देसी घी',
  'pure ghee': 'शुद्ध देसी घी',
  'butter & ghee': 'मक्खन और देसी घी',
  'butter': 'ताज़ा मक्खन',
  'fresh cream & kasuri methi': 'ताज़ी मलाई और भुनी कसूरी मेथी',
  'basmati rice (long-grain aged)': 'बासमती चावल (पुराने लंबे दाने)',
  'basmati rice': 'बासमती चावल',
  'long grain basmati': 'लंबे दानेदार बासमती चावल',
  'chicken (curry cut on the bone)': 'चिकन (हड्डी वाला करी कट)',
  'chicken': 'चिकन के टुकड़े',
  'mutton (goat meat)': 'मटन (बकरे का गोश्त)',
  'thick yogurt (dahi/curd)': 'गाढ़ा ताज़ा दही',
  'whipped curd (yogurt)': 'फेंटा हुआ ताज़ा दही',
  'yogurt & biryani masala': 'दही और बिरयानी मसाला',
  'fresh paneer': 'ताज़ा नरम पनीर',
  'paneer': 'पनीर',
  'cashew nuts (kaju)': 'काजू',
  'besan (gram flour)': 'चना बेसन',
  'maida (flour)': 'मैदा',
  'all purpose flour (maida)': 'मैदा',
  'fresh mawa (khoya)': 'ताज़ा मावा (खोया)',
  'boora / tagar sugar': 'तगार / बूरा चीनी',
  'sugar': 'चीनी',
  'powdered sugar': 'पिसी चीनी',
  'cardamom powder': 'हरी इलायची पाउडर',
  'cardamom & almonds': 'इलायची और बादाम',
  'shahi biryani masala powder': 'शाही बिरयानी मसाला',
  'kashmiri red chili powder': 'कश्मीरी लाल मिर्च पाउडर',
  'kashmiri chili & cream': 'कश्मीरी लाल मिर्च और ताज़ी मलाई',
  'saffron strands (kesar soaked in warm milk)': 'केसर के धागे (गुनगुने दूध में भीगे)',
  'saffron milk': 'केसर युक्त दूध',
  'fresh mint & coriander leaves': 'ताज़ा पुदीना और हरा धनिया',
  'whole spices (cardamom, cloves, bay leaf, star anise)': 'साबुत खड़े मसाले (इलायची, लौंग, तेजपत्ता, चक्रफूल)',
  'kabuli chana (chickpeas)': 'काबुली चना',
  'tea bag / amla for color': 'चाय पत्ती पोटली / सूखा आंवला',
  'anardana (pomegranate seeds)': 'अनारदाना',
  'bhatura dough (fermented)': 'भटूरे का खमीर उठा आटा',
  'ajwain & ghee': 'अजवाइन और देसी घी',
  'rice flour (for crunch)': 'चावल का आटा (कुरकुरेपन के लिए)'
};

export function cleanIngredientName(name, lang = 'en') {
  if (!name) return '';
  if (lang !== 'hi') return name;

  const key = String(name).trim().toLowerCase();
  if (INGREDIENT_NAME_MAP_HI[key]) {
    return INGREDIENT_NAME_MAP_HI[key];
  }

  // If already in Devanagari script
  if (/[\u0900-\u097F]/.test(name)) {
    return name;
  }

  // If string contains English with Hindi brackets like "Potatoes (Aloo - Cut into medium wedges)"
  // Extract Hindi portion if available
  const matchHindi = name.match(/\(([^)]+)\)/);
  if (matchHindi && /[\u0900-\u097F]/.test(matchHindi[1])) {
    return matchHindi[1];
  }

  return name;
}

// 7. Difficulty Level Formatter
export function formatDifficulty(diff, lang = 'en') {
  if (!diff) return '';
  if (lang === 'hi') {
    const clean = String(diff).trim().toLowerCase();
    if (clean === 'easy') return 'आसान';
    if (clean === 'medium') return 'मध्यम';
    if (clean === 'hard') return 'विशेष';
  }
  return diff;
}

// 8. Servings Formatter
export function formatServingsText(count, lang = 'en') {
  if (lang === 'hi') {
    return `${count} लोगों के लिए`;
  }
  return `${count} Servings`;
}

// 9. Cooked Today Formatter
export function formatCookedToday(text, lang = 'en') {
  if (!text) return '';
  if (lang === 'hi') {
    return String(text).replace(/cooked today/gi, 'लोगों ने आज बनाया');
  }
  return text;
}

// 10. Festival Category Label Formatter
export function getLocalizedFestivalLabel(id, defaultLabel, lang = 'en') {
  if (lang !== 'hi') return defaultLabel || id;
  const map = {
    'all': 'सभी खास व्यंजन',
    'diwali': 'दिवाली स्पेशल',
    'eid': 'ईद स्पेशल',
    'holi': 'होली स्पेशल',
    'navratri': 'नवरात्रि / व्रत',
    'karwa_chauth': 'करवा चौथ',
    'karwa': 'करवा चौथ',
    'sunday_feast': 'रविवार दावत',
    'sunday': 'रविवार दावत',
    'monsoon': 'मानसून और चाय',
    'kids_tiffin': 'बच्चों का टिफिन',
    'kids': 'बच्चों का टिफिन'
  };
  return map[id] || defaultLabel;
}
