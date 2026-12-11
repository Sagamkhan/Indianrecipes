const REGION_FAMILY_ROOTS = {
  hyderabad: 'hyderabad',
  hyderabadi: 'hyderabad',
  indore: 'indor',
  indori: 'indor',
  punjab: 'punjab',
  punjabi: 'punjab',
  kashmir: 'kashmir',
  kashmiri: 'kashmir',
  gujarat: 'gujarat',
  gujarati: 'gujarat',
  india: 'india',
  indian: 'india',
  indo: 'india',
  maharashtra: 'maharashtra',
  maharashtrian: 'maharashtra',
  bengal: 'bengal',
  bengali: 'bengal',
  awadh: 'awadh',
  awadhi: 'awadh',
  rajasthan: 'rajasthan',
  rajasthani: 'rajasthan',
};

const HI_REGION_LABELS = {
  Hyderabadi: 'हैदराबादी',
  Hyderabad: 'हैदराबादी',
  'North Indian': 'उत्तर भारतीय',
  'South Indian': 'दक्षिण भारतीय',
  Mughlai: 'मुग़लई',
  Delhi: 'दिल्ली',
  Punjabi: 'पंजाबी',
  Punjab: 'पंजाबी',
  Indore: 'इंदौरी',
  Indori: 'इंदौरी',
  'Street Food': 'स्ट्रीट फूड',
  'Mumbai Street Food': 'मुंबई स्ट्रीट फूड',
  'Delhi Street Food': 'दिल्ली स्ट्रीट फूड',
  'Indian Street Food': 'भारतीय स्ट्रीट फूड',
  Maharashtrian: 'महाराष्ट्रीयन',
  Gujarati: 'गुजराती',
  Kashmir: 'कश्मीरी',
  Awadhi: 'अवधी',
  Kolkata: 'कोलकाता',
  'Home Kitchen': 'घरेलू रसोई',
  'Indo-Chinese': 'इंडो-चाइनीज़',
  Indian: 'भारतीय',
  'Indian Classic': 'भारतीय व्यंजन',
  'Indian Festive': 'भारतीय पर्व',
  Classic: 'पारंपरिक',
  'Classic Festive': 'पारंपरिक पर्व',
};

function toRegionRoot(word) {
  const w = String(word || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!w) return '';
  if (REGION_FAMILY_ROOTS[w]) return REGION_FAMILY_ROOTS[w];
  return w.length >= 6 ? w.replace(/(?:ian|ai|i|e)$/, '') : w;
}

/**
 * Region badges are rendered next to recipe titles. If the region word (or its
 * demonym root such as Hyderabad/Hyderabadi, Indore/Indori, Punjab/Punjabi)
 * already appears in the title, showing both reads as a duplicated prefix
 * (for example "Hyderabadi Hyderabadi Chicken Dum Biryani"). Keep the badge
 * as a clean label without duplicating any word from the displayed title.
 */
export function getRegionBadge(recipe, titleOverride = null, lang = 'en') {
  const region = String(recipe?.cuisine_region || 'Indian').trim();
  const titleEn = String((lang === 'en' && titleOverride) ? titleOverride : (recipe?.title || titleOverride || ''));
  const titleTokens = titleEn
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  const titleRoots = new Set(titleTokens.map(toRegionRoot));

  const words = region.split(/[\s-]+/).filter(Boolean);
  let droppedStreet = false;
  let droppedHome = false;

  const kept = words.filter((word) => {
    const lower = word.toLowerCase();
    const root = toRegionRoot(word);
    const matches =
      titleTokens.includes(lower) ||
      (root.length >= 4 && titleRoots.has(root));
    if (matches) {
      if (lower === 'street') droppedStreet = true;
      if (lower === 'home') droppedHome = true;
      return false;
    }
    return true;
  }).filter((word) => {
    const lower = word.toLowerCase();
    if (droppedStreet && lower === 'food') return false;
    if (droppedHome && lower === 'kitchen') return false;
    return true;
  });

  const hasIndianInTitle = titleTokens.includes('indian') || titleTokens.includes('indo');
  const enBadge = kept.length ? kept.join(' ') : (hasIndianInTitle ? 'Classic' : 'Indian');

  if (lang !== 'hi') return enBadge;

  const hiTitle = String(titleOverride || recipe?.title_hi || '');
  const hiLabel = HI_REGION_LABELS[enBadge] || HI_REGION_LABELS[region] || 'भारतीय व्यंजन';
  const hiWords = hiLabel.split(/\s+/).filter((w) => w.length >= 2);
  if (hiWords.some((w) => hiTitle.includes(w))) {
    return hiTitle.includes('भारतीय') ? 'पारंपरिक' : 'भारतीय व्यंजन';
  }
  return hiLabel;
}

