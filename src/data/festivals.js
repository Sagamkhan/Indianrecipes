export const INDIAN_FESTIVALS = [
  {
    id: 'diwali',
    name: 'Diwali (दीपावली / دیवाली)',
    name_hi: 'दिवाली (दीपावली)',
    slug: 'diwali',
    month_name: 'October - November',
    date_display: 'Kartik Amavasya (Autumn)',
    description: 'The glorious Festival of Lights celebrating victory of light over darkness, celebrated with auspicious sweets, snacks, and royal feasts.',
    description_hi: 'रोशनी का महापर्व दिवाली बुराई पर अच्छाई और अंधकार पर प्रकाश की विजय का प्रतीक है, जिसे पारंपरिक मिठाइयों, खस्ता नमकीन और शाही व्यंजनों के साथ मनाया जाता है।',
    significance: 'Laxmi Puja, sharing mithai with family and neighbors, illuminating homes with clay diyas.',
    significance_hi: 'महालक्ष्मी पूजा, परिवार व पड़ोसियों के साथ शुद्ध देसी घी की मिठाइयाँ बांटना और मिट्टी के दीपों से घर को रोशन करना।',
    traditional_dishes: ['Kaju Katli', 'Gulab Jamun', 'Besan Ladoo', 'Chakli', 'Namak Pare'],
    color: 'from-amber-500 to-orange-600',
    icon: 'Sparkles',
    featuredRecipeSlug: 'kaju-katli'
  },
  {
    id: 'eid',
    name: 'Eid-ul-Fitr (عید الفطر / ईद)',
    name_hi: 'ईद-उल-फ़ित्र (ईद)',
    slug: 'eid',
    month_name: 'Shawwal (Lunar Calendar)',
    date_display: '1st of Shawwal',
    description: 'The joyous celebration marking the end of holy Ramadan, renowned for royal Dum Biryani, Sheer Khurma, and rich kebabs.',
    description_hi: 'पवित्र रमज़ान माह की समाप्ति पर उल्लास और शुक्राने का पर्व ईद-उल-फ़ित्र, जो शाही दम बिरयानी, मीठी शीर खुरमा और स्वादिष्ट कबाबों की दावतों के लिए प्रसिद्ध है।',
    significance: 'Feasting with gratitude, charity (Zakat), and sharing sweet vermicelli with all communities.',
    significance_hi: 'पारस्परिक सौहार्द, दान (ज़कात) और सभी के साथ शीर खुरमा व मीठी सेवइयों की मिठास बांटना।',
    traditional_dishes: ['Hyderabadi Dum Biryani', 'Sheer Khurma', 'Awadhi Rogan Josh', 'Shami Kebab', 'Phirni'],
    color: 'from-emerald-600 to-teal-700',
    icon: 'Moon',
    featuredRecipeSlug: 'hyderabadi-dum-biryani'
  },
  {
    id: 'holi',
    name: 'Holi (होली / ہولی)',
    name_hi: 'होली (रंगोत्सव)',
    slug: 'holi',
    month_name: 'March',
    date_display: 'Phalguna Purnima (Spring)',
    description: 'The joyful Festival of Colors welcoming spring with festive Gujiya, aromatic Thandai, and savory Kachoris.',
    description_hi: 'रंगों और खुशियों का त्योहार होली वसंत ऋतु के आगमन पर मनाया जाता है, जिसमें खस्ता मावा गुजिया, ठंडाई और चटपटी कचौड़ियों का खास आनंद लिया जाता है।',
    significance: 'Celebrating brotherhood, vibrant gulal, bonfire of Holika Dahan, and mawa sweets.',
    significance_hi: 'होलिका दहन, आपसी प्रेम, गुलाल के रंग और पारंपरिक खोया मिठाइयों का सत्कार।',
    traditional_dishes: ['Mawa Gujiya', 'Bhang Thandai', 'Dahi Vada', 'Puran Poli', 'Malpua'],
    color: 'from-pink-500 to-rose-600',
    icon: 'Palette',
    featuredRecipeSlug: 'mawa-gujiya'
  },
  {
    id: 'ganesh-chaturthi',
    name: 'Ganesh Chaturthi (गणेश चतुर्थी)',
    name_hi: 'गणेश चतुर्थी (गणेशोत्सव)',
    slug: 'ganesh-chaturthi',
    month_name: 'August - September',
    date_display: 'Bhadrapada Shukla Chaturthi',
    description: 'Grand 10-day celebration welcoming Lord Ganesha, where freshly steamed Ukadiche Modak is offered as holy Prasad.',
    description_hi: 'विघ्नहर्ता भगवान श्री गणेश के स्वागत का 10 दिवसीय पावन उत्सव, जहाँ बप्पा को शुद्ध घी और गुड़-नारियल से बने उकडीचे मोदक का महाप्रसाद अर्पित किया जाता है।',
    significance: 'Auspicious beginnings, community pandals, Aarti, and traditional Maharashtrian delicacies.',
    significance_hi: 'शुभ कार्यों का आरंभ, महाआरती, मोदक का भोग और पारंपरिक महाराष्ट्रीयन पकवान।',
    traditional_dishes: ['Ukadiche Modak', 'Puran Poli', 'Rava Ladoo', 'Karanji', 'Poha Chivda'],
    color: 'from-yellow-500 to-amber-600',
    icon: 'Sun',
    featuredRecipeSlug: 'ukadiche-modak'
  },
  {
    id: 'navratri-durga-puja',
    name: 'Navratri & Durga Puja (नवरात्रि व दुर्गा पूजा)',
    name_hi: 'नवरात्रि व दुर्गा पूजा',
    slug: 'navratri-durga-puja',
    month_name: 'September - October',
    date_display: 'Ashwin Shukla Paksha (9 Nights)',
    description: 'Nine sacred nights of devotion, Garba, and divine Bengali Durga Puja feasts featuring Satvik Vrat recipes and Rasgullas.',
    description_hi: 'माँ दुर्गा की भक्ति, गरबा और बंगाली पूजा उत्सव के नौ पावन दिन, जिसमें बिना प्याज-लहसुन के सात्विक व्रत व्यंजन, आलू-टमाटर की सब्जी और भोग प्रसाद तैयार किया जाता है।',
    significance: 'Worship of Shakti, fasting with Sabudana & Kuttu flour, and grand Bengali community feasts (Bhog).',
    significance_hi: 'शक्ति उपासना, नौ दिनों का उपवास, सात्विक फलाहार और माँ के दिव्य भोग का वितरण।',
    traditional_dishes: ['Kolkata Spongy Rasgulla', 'Sabudana Khichdi', 'Kuttu Puri', 'Singhare Ka Halwa', 'Khichuri Bhog'],
    color: 'from-red-500 to-orange-600',
    icon: 'Flame',
    featuredRecipeSlug: 'kolkata-rasgulla'
  },
  {
    id: 'pongal-makar-sankranti',
    name: 'Makar Sankranti & Pongal (पोंगल व मकर संक्रांति)',
    name_hi: 'मकर संक्रांति व पोंगल',
    slug: 'pongal-makar-sankranti',
    month_name: 'January',
    date_display: '14th - 15th January (Harvest)',
    description: 'Ancient harvest festival celebrating fresh rice, sesame (til), and sugarcane with sweet jaggery Pongal in earthen pots.',
    description_hi: 'सूर्य देव के उत्तरायण और नई फसल के स्वागत का प्राचीन पर्व, जहाँ मिट्टी की हांडी में गुड़-चावल का मीठा पोंगल, तिल-गुड़ के लड्डू और खिचड़ी बनाई जाती है।',
    significance: 'Welcoming the Sun God (Uttarayan), kite flying, harvest gratitude, and warm winter foods.',
    significance_hi: 'फसल की समृद्धि का धन्यवाद, पतंगबाजी और शीत ऋतु के पोषक व ऊर्जावान पकवान।',
    traditional_dishes: ['Chakkara Pongal', 'Ven Pongal', 'Til Gur Ladoo', 'Undhiyu', 'Puran Poli'],
    color: 'from-orange-500 to-yellow-600',
    icon: 'Wheat',
    featuredRecipeSlug: 'masala-dosa'
  },
  {
    id: 'onam',
    name: 'Onam (ഓണം / ओणम)',
    name_hi: 'ओणम (केरल साद्या)',
    slug: 'onam',
    month_name: 'August - September',
    date_display: 'Chingam (Harvest of Kerala)',
    description: 'Kerala’s grand harvest festival celebrated with the legendary Onam Sadya — a 26-dish feast served on fresh banana leaves.',
    description_hi: 'केरल का भव्य पारंपरिक फसल उत्सव, जो केले के पत्ते पर परोसी जाने वाली 26 व्यंजनों की ऐतिहासिक ओणम साद्या दावत, थयिर सादम और पायसम के साथ मनाया जाता है।',
    significance: 'Welcoming King Mahabali, flower carpets (Pookkalam), boat races, and divine Ada Pradhaman Payasam.',
    significance_hi: 'राजा महाबली का स्वागत, फूलों की रंगोली (पूकलम), वल्लम कली (नौका दौड़) और अमृततुल्य पायसम।',
    traditional_dishes: ['Vegetable Stew with Appam', 'Avial', 'Palada Payasam', 'Sambar', 'Parippu Curry'],
    color: 'from-emerald-500 to-green-600',
    icon: 'Leaf',
    featuredRecipeSlug: 'kerala-stew'
  }
];

/**
 * Robust Festival Slug Parser & Matcher
 * Resolves standard slugs (e.g. /festival/navratri-durga-puja-special-recipes -> navratri-durga-puja)
 */
export function findFestivalBySlug(rawSlug) {
  if (!rawSlug) return null;
  const clean = String(rawSlug)
    .toLowerCase()
    .replace(/^#\/?/, '/')
    .replace(/^\/?(hi\/)?festival\//, '')
    .replace(/-special-recipes$/, '')
    .replace(/-recipes$/, '')
    .replace(/\/+$/, '')
    .trim();

  // 1. Direct match by slug or id
  const direct = INDIAN_FESTIVALS.find(f => f.slug === clean || f.id === clean);
  if (direct) return direct;

  // 2. Keyword-based matching
  if (clean.includes('navratri') || clean.includes('durga') || clean.includes('puja') || clean.includes('vrat')) {
    return INDIAN_FESTIVALS.find(f => f.slug === 'navratri-durga-puja');
  }
  if (clean.includes('eid')) {
    return INDIAN_FESTIVALS.find(f => f.slug === 'eid');
  }
  if (clean.includes('diwali') || clean.includes('deepawali')) {
    return INDIAN_FESTIVALS.find(f => f.slug === 'diwali');
  }
  if (clean.includes('holi')) {
    return INDIAN_FESTIVALS.find(f => f.slug === 'holi');
  }
  if (clean.includes('ganesh') || clean.includes('chaturthi') || clean.includes('modak')) {
    return INDIAN_FESTIVALS.find(f => f.slug === 'ganesh-chaturthi');
  }
  if (clean.includes('pongal') || clean.includes('sankranti') || clean.includes('makar') || clean.includes('lohri')) {
    return INDIAN_FESTIVALS.find(f => f.slug === 'pongal-makar-sankranti');
  }
  if (clean.includes('onam') || clean.includes('sadya')) {
    return INDIAN_FESTIVALS.find(f => f.slug === 'onam');
  }

  // 3. Graceful fallback object for custom / dynamic festival slug
  const title = clean.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  return {
    id: clean,
    slug: clean,
    name: `${title} Celebration`,
    name_hi: `${title} उत्सव`,
    month_name: 'Festive Season',
    date_display: 'Auspicious Festive Day',
    description: `Celebrate ${title} with authentic traditional recipes, festive sweets, and celebratory dishes tested for home kitchens.`,
    description_hi: `${title} के शुभ अवसर पर बनाएं प्रामाणिक भारतीय पकवान, मिठाइयां और पारंपरिक व्यंजन।`,
    significance: `Auspicious culinary traditions celebrating ${title} with family and loved ones.`,
    significance_hi: `${title} के पावन अवसर पर पारंपरिक पारिवारिक पकवान।`,
    traditional_dishes: [title]
  };
}

/**
 * Strict Festival Recipe Filter
 * Guarantees 100% thematic accuracy:
 * - Navratri / Vrat pages strictly show Satvik / Vrat / Pure Veg dishes (Zero Meat / Biryani)
 * - Eid pages show authentic royal Eid specialties
 * - Diwali pages show Diwali sweets, snacks, and festive curries
 * - Holi pages show Gujiya, chaat, and festive treats
 */
export function getFestivalFilteredRecipes(festivalOrSlug, allRecipes = []) {
  if (!allRecipes || allRecipes.length === 0) return [];
  const fest = typeof festivalOrSlug === 'object' && festivalOrSlug !== null
    ? festivalOrSlug
    : findFestivalBySlug(festivalOrSlug);

  const slug = fest?.slug || (typeof festivalOrSlug === 'string' ? festivalOrSlug : '');
  const cleanSlug = slug.toLowerCase().replace(/-special-recipes$/, '').replace(/-recipes$/, '').trim();

  const isNavratri = cleanSlug.includes('navratri') || cleanSlug.includes('durga') || cleanSlug.includes('vrat');
  const isEid = cleanSlug.includes('eid');
  const isDiwali = cleanSlug.includes('diwali') || cleanSlug.includes('deepawali');
  const isHoli = cleanSlug.includes('holi');
  const isGanesh = cleanSlug.includes('ganesh') || cleanSlug.includes('chaturthi');
  const isPongal = cleanSlug.includes('pongal') || cleanSlug.includes('sankranti') || cleanSlug.includes('makar') || cleanSlug.includes('lohri');
  const isOnam = cleanSlug.includes('onam') || cleanSlug.includes('sadya');

  const filtered = allRecipes.filter(r => {
    // STRICT DIETARY RULE:
    // If it is a Hindu festival (Navratri, Ganesh Chaturthi, Diwali, Holi, Pongal, Onam),
    // NEVER show non-vegetarian recipes!
    if (!isEid && r.dietary_type === 'non_veg') {
      return false;
    }

    const tags = (r.festival_tags || []).map(t => t.toLowerCase());
    const dTags = (r.dietary_tags || []).map(t => t.toLowerCase());
    const title = (r.title || '').toLowerCase();
    const desc = (r.description || '').toLowerCase();
    const cat = (r.category_label || '').toLowerCase();

    if (isNavratri) {
      // Must be Satvik, Vrat, Navratri, Prasadam, or fasting friendly
      const navratriMarkers = ['navratri', 'vrat', 'satvik', 'prasadam', 'prasad', 'temple', 'bhandara', 'no onion garlic'];
      const hasNavratriTag = tags.some(t => navratriMarkers.some(m => t.includes(m)));
      const hasDietaryTag = dTags.some(t => navratriMarkers.some(m => t.includes(m)));
      const specificSlugs = [
        'bhandare-wali-aloo-tamatar-sabzi-cooker',
        'curd-rice',
        'kaju-katli',
        'besan-ladoo'
      ];
      return hasNavratriTag || hasDietaryTag || specificSlugs.includes(r.slug);
    }

    if (isEid) {
      const eidMarkers = ['eid', 'biryani', 'kebab', 'sheer khurma', 'kheer', 'mughlai', 'celebration', 'halal'];
      const hasEidTag = tags.some(t => t.includes('eid') || t.includes('celebration'));
      const specificSlugs = ['hyderabadi-dum-biryani', 'butter-chicken', 'kaju-katli'];
      return hasEidTag || specificSlugs.includes(r.slug) || eidMarkers.some(m => title.includes(m) || cat.includes(m));
    }

    if (isDiwali) {
      const diwaliMarkers = ['diwali', 'mithai', 'sweet', 'ladoo', 'katli', 'gujiya', 'samosa', 'kachori', 'tikki', 'paneer tikka', 'shahi paneer'];
      const hasDiwaliTag = tags.some(t => t.includes('diwali') || t.includes('festive'));
      const specificSlugs = [
        'kaju-katli',
        'besan-ladoo',
        'mawa-gujiya',
        'crispy-samosa',
        'paneer-butter-masala',
        'matar-paneer',
        'bina-oven-tandoori-paneer-tikka-on-tawa',
        'halwai-style-crispy-khasta-moong-dal-kachori',
        'delhi-style-crispy-aloo-tikki-chaat',
        'mix-veg-sabzi'
      ];
      return hasDiwaliTag || specificSlugs.includes(r.slug) || diwaliMarkers.some(m => title.includes(m));
    }

    if (isHoli) {
      const holiMarkers = ['holi', 'gujiya', 'kachori', 'chaat', 'thandai', 'dahi vada', 'samosa'];
      const hasHoliTag = tags.some(t => t.includes('holi'));
      const specificSlugs = [
        'mawa-gujiya',
        'halwai-style-crispy-khasta-moong-dal-kachori',
        'delhi-style-crispy-aloo-tikki-chaat',
        'crispy-samosa',
        'paneer-butter-masala'
      ];
      return hasHoliTag || specificSlugs.includes(r.slug) || holiMarkers.some(m => title.includes(m));
    }

    if (isGanesh) {
      const ganeshMarkers = ['ganesh', 'modak', 'ladoo', 'mithai', 'prasad', 'karanji', 'gujiya', 'pulao'];
      const hasGaneshTag = tags.some(t => t.includes('ganesh') || t.includes('prasad'));
      const specificSlugs = ['besan-ladoo', 'kaju-katli', 'mawa-gujiya', 'curd-rice', 'veg-pulao'];
      return hasGaneshTag || specificSlugs.includes(r.slug) || ganeshMarkers.some(m => title.includes(m));
    }

    if (isPongal) {
      const pongalMarkers = ['pongal', 'sankranti', 'harvest', 'ladoo', 'curd rice', 'uttapam', 'pulao'];
      const hasPongalTag = tags.some(t => t.includes('harvest') || t.includes('pongal') || t.includes('sankranti'));
      const specificSlugs = [
        'curd-rice',
        'besan-ladoo',
        'veg-pulao',
        'instant-suji-rava-uttapam-without-curd',
        'bhandare-wali-aloo-tamatar-sabzi-cooker'
      ];
      return hasPongalTag || specificSlugs.includes(r.slug) || pongalMarkers.some(m => title.includes(m));
    }

    if (isOnam) {
      const onamMarkers = ['onam', 'sadya', 'avial', 'curd rice', 'pulao', 'stew', 'payasam'];
      const specificSlugs = [
        'curd-rice',
        'mix-veg-sabzi',
        'veg-pulao',
        'instant-suji-rava-uttapam-without-curd'
      ];
      return tags.some(t => t.includes('onam')) || specificSlugs.includes(r.slug) || onamMarkers.some(m => title.includes(m));
    }

    // Generic fallback for any other festival
    const festWords = cleanSlug.split('-');
    return festWords.some(w => w.length > 2 && (tags.some(t => t.includes(w)) || title.includes(w)));
  });

  return filtered;
}
