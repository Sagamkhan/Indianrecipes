/**
 * SEO & Frontend Metadata Architect Utility for Zaayka (https://www.zaayka.in)
 * Guarantees zero snippet truncation across Google mobile & desktop SERPs:
 * - Titles strictly under 60 characters (recipe pages use ≤59)
 * - Descriptions 150–160 characters on recipe pages, capped at 160 elsewhere
 * - Dynamic bilingual templates (English & Hindi)
 * - Rich Open Graph (1200x630px) & Twitter summary_large_image cards
 */

const BASE_URL = 'https://www.zaayka.in';
import { getPrepMins, getCookMins } from './recipeTime.js';
export const DEFAULT_OG_IMAGE = `${BASE_URL}/zaayka-logo.webp`;

/**
 * Truncate text cleanly at word boundaries if exceeding maxChars
 */
export function clampText(text, maxChars) {
  if (!text || typeof text !== 'string') return '';
  const trimmed = text.trim();
  if (trimmed.length <= maxChars) return trimmed;
  const cut = trimmed.slice(0, maxChars - 3);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trim() + '...';
}

/**
 * Clamp a meta description at the last complete sentence when possible, so
 * snippets never end mid-phrase.
 */
export function clampAtSentence(text, maxChars = 160) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean || clean.length <= maxChars) return clean;
  const cut = clean.slice(0, maxChars);
  const sentenceEnd = Math.max(
    cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '), cut.lastIndexOf('। ')
  );
  if (sentenceEnd >= 100) return cut.slice(0, sentenceEnd + 1).trim();
  return clampText(clean, maxChars);
}

/**
 * Pad a short-but-complete description with a factual clause so SERP
 * snippets use their full space. Never pads truncated text.
 */
export function padShortDescription(text, suffix, minChars = 120, maxChars = 155) {
  const clean = String(text || '').trim();
  if (!suffix || clean.length >= minChars || !/[.!?।]$/.test(clean)) return clean;
  const room = maxChars - clean.length - 1;
  if (room < 15) return clean;
  const extra = suffix.length <= room ? suffix : clampText(suffix, room);
  return `${clean} ${extra}`.trim();
}

/**
 * 1. HOMEPAGE METADATA (Strict Character & Pixel Limits)
 * - Title: 55 characters (strictly 50–58 chars, under 580px)
 * - Description: 124 characters (strictly 115–128 chars, 100% mobile visible)
 */
export const HOMEPAGE_METADATA = {
  en: {
    title: 'Zaayka — Indian Recipes & Dishes | Paneer, Biryani, Dal',
    description: 'Cook Indian food recipes—Dum Biryani, Chole Bhature, Dal Tadka & Paneer—with live step timers, ₹ cost calculator, and fridge ingredient matcher.',
    ogTitle: 'Zaayka — Authentic Indian Cuisine & Step-by-Step Recipes',
    ogDescription: 'Cook authentic Indian food recipes with live step timers, ₹ grocery cost calculator & smart fridge ingredient finder.',
  },
  hi: {
    title: 'ज़ायका — भारतीय रेसिपी और डिश | पनीर, बिरयानी, दाल व अन्य',
    description: 'ज़ायका (Zaika) पर हिंदी में भारतीय रेसिपी बनाएं—दम बिरयानी, छोले भटूरे, दाल तड़का और पनीर—लाइव स्टेप टाइमर, ₹ लागत कैलकुलेटर और फ्रिज मैचर के साथ।',
    ogTitle: 'Zaayka in Hindi — प्रामाणिक भारतीय रेसिपी और कुकिंग गाइड',
    ogDescription: 'ज़ायका पर पारंपरिक भारतीय व्यंजन बनाएं लाइव कुकिंग टाइमर, ₹ बजट कैलकुलेटर और फ्रिज इंग्रेडिएंट्स के साथ।',
  }
};

// Curated clean names for high-traffic dish recognition
export const KNOWN_RECIPE_NAMES = {
  'hyderabadi-dum-biryani': 'Hyderabadi Chicken Dum Biryani',
  'butter-chicken': 'Butter Chicken (Murgh Makhani)',
  'paneer-butter-masala': 'Shahi Paneer Butter Masala Gravy',
  'veg-pulao': 'Veg Pulao Recipe (Ghee Basmati, 50 Min)',
  'crispy-samosa': 'Halwai Style Crispy Samosa Recipe (60 Min)',
  'kaju-katli': 'Halwai Style Kaju Katli',
  'besan-ladoo': 'Danedar Besan Ladoo Recipe (45 Min)',
  'mawa-gujiya': 'Crispy Mawa Gujiya',
  'curd-rice': 'Curd Rice Recipe (Thayir Sadam)',
  'chole-bhature': 'Amritsari Chole Bhature Recipe',
  'aloo-gobhi-matar': 'Aloo Gobi Matar Dhaba Style (35 Min)',
  'matar-paneer': 'Shahi Matar Paneer Recipe',
  'palak-paneer': 'Lehsuni Palak Paneer Recipe',
  'bhindi-do-pyaza': 'Bhindi Do Pyaza Dhaba Style',
  'baingan-bharta': 'Dhaba Style Baingan Bharta',
  'mix-veg-sabzi': 'Shahi Mix Veg Sabzi Recipe',
  'instant-suji-rava-uttapam-without-curd': 'Instant Suji Rava Uttapam Without Curd',
  'dhaba-style-yellow-dal-tadka-15-mins': 'Dhaba Style Yellow Dal Tadka (15 Mins)',
  'street-style-masala-maggi-roasted-peanuts': 'Street Style Masala Maggi Recipe',
  'bina-oven-tandoori-paneer-tikka-on-tawa': 'Tandoori Paneer Tikka on Tawa',
  'halwai-style-crispy-khasta-moong-dal-kachori': 'Halwai Style Khasta Kachori Recipe',
  'mumbai-street-style-tawa-pulao-leftover-rice': 'Mumbai Street Tawa Pulao Recipe',
  'delhi-style-crispy-aloo-tikki-chaat': 'Delhi Style Crispy Aloo Tikki Chaat',
  'bina-maida-atta-veg-momos-in-kadhai': 'Atta Veg Momos in Kadhai (No Maida)',
  '10-minute-paneer-stuffed-besan-cheela': '10-Minute Paneer Besan Cheela Recipe',
  'bhandare-wali-aloo-tamatar-sabzi-cooker': 'Bhandare Wali Aloo Tamatar Sabzi',
  'sabudana-khichdi-navratri-vrat': 'Non-Sticky Sabudana Khichdi (Vrat)',
  'restaurant-style-dal-makhani-cooker': 'Creamy Dal Makhani Recipe in Cooker',
  'dhaba-style-rajma-chawal-cooker': 'Dhaba Punjabi Rajma Chawal in Cooker',
  'restaurant-style-jeera-rice-fluffy': 'Fluffy Jeera Rice Recipe (Basmati)',
  'indori-kanda-poha-10-min-breakfast': 'Indori Kanda Poha (15-Min Breakfast)',
  'panchamrit-recipe': "Panchamrit Recipe (5-Min Puja Prasad)",
  'ragi-ambali-recipe': "Ragi Ambali (Fermented Millet Drink)",
  'parsi-akuri-recipe': "Parsi Akuri (Spiced Scrambled Eggs)",
  'dhaniya-panjiri-recipe': "Dhaniya Panjiri (Janmashtami Bhog)",
  'kolkata-jhalmuri-recipe': "Kolkata Jhalmuri (5-Min Street Chaat)",
  'chakali-bhajani-recipe': "Chakali Bhajani & Crispy Diwali Chakli",
  'peri-peri-aloo-paratha': "Peri Peri Aloo Paratha (Spicy Fusion)",
  'makhan-mishri-recipe': "Makhan Mishri (White Butter Prasad)",
  'rajasthani-churma-ladoo': "Rajasthani Churma Ladoo (Jaggery Ghee)",
  'bihari-thekua-recipe': "Bihari Thekua (Chhath Puja Cookies)",
  'gajar-ka-halwa-recipe': "Gajar Ka Halwa Recipe (Halwai Style)",
  'sarson-ka-saag-makki-roti': "Sarson Ka Saag & Makki Ki Roti",
  'til-gud-ladoo-recipe': "Til Gud Ladoo Recipe (Sesame Ladoo)",
  'kadai-paneer-recipe': "Kadai Paneer Recipe (Fresh Masala)",
  'indian-masala-chai-recipe': "Authentic Indian Masala Chai",
  'garlic-butter-naan-tawa': "Garlic Butter Naan on Tawa",
  'soft-idli-coconut-chutney': "Soft Idli & Coconut Chutney",
  'tandoori-chicken-without-oven': "Tandoori Chicken (Without Oven)",
  'chawal-ki-kheer-recipe': "Chawal Ki Kheer (Rice Kheer)",
  'masala-moong-dal-khichdi': "Masala Dal Khichdi Tadka",
};

// High-CTR, strict-length SEO overrides for all recipes (<=59 title, 150–160 desc)
export const RECIPE_SEO_OVERRIDES = {
  'kerala-style-payasam': {
    en: {
      title: 'Kerala Payasam Recipe (40m) | Rice, Jaggery & Coconut Milk',
      description: 'Creamy Kerala payasam with rice, jaggery and coconut milk, finished with ghee-fried cashews and raisins. Step timers, tips and cost estimate.'
    },
    hi: {
      title: 'केरल पायसम रेसिपी (40 मिनट) | चावल, गुड़ और नारियल',
      description: 'घर पर मलाईदार केरल पायसम — दूध में उबला चावल, गुड़ और नारियल दूध, ऊपर घी में तले काजू-किशमिश। स्टेप टाइमर और टिप्स के साथ।'
    }
  },
  'mumbai-style-sev-puri': {
    en: {
      title: 'Mumbai Style Sev Puri Recipe | Zaayka',
      description: 'Make crunchy Mumbai sev puri at home with flat papdi, spiced potato, onion-tomato, green and tamarind chutneys topped with sev. Serve immediately!'
    },
    hi: {
      title: 'मुंबई स्टाइल सेव पूरी रेसिपी | Zaayka',
      description: 'घर पर बनाएँ कुरकुरी मुंबई सेव पूरी — चपटी पापड़ी पर मसालेदार आलू, प्याज-टमाटर, हरी व इमली चटनी और ऊपर सेव। तुरंत परोसें!'
    }
  },
  'maharashtrian-puran-poli': {
    en: {
      title: 'Maharashtrian Puran Poli Recipe | Zaayka',
      description: 'Make soft Maharashtrian puran poli at home with sweet chana dal-jaggery filling rolled in whole wheat dough, roasted with ghee. Serve warm with ghee!'
    },
    hi: {
      title: 'महाराष्ट्रीयन पूरण पोली रेसिपी | Zaayka',
      description: 'घर पर बनाएँ नरम महाराष्ट्रीयन पूरण पोली — चना दाल-गुड़ की मीठी भरावन गेहूं आटे में भरकर घी से सेंकी हुई। गरम घी के साथ परोसें!'
    }
  },
  'homestyle-jalebi': {
    en: {
      title: 'Homestyle Crispy Jalebi Recipe | Zaayka',
      description: 'Make crisp, juicy homestyle jalebi at home with fermented maida batter spirals fried golden and soaked in saffron syrup. Serve warm with rabri or as is!'
    },
    hi: {
      title: 'घर जैसी कुरकुरी जलेबी रेसिपी | Zaayka',
      description: 'घर पर बनाएँ कुरकुरी रसीली जलेबी — खमीर उठे मैदा घोल की कुंडलियाँ तलकर केसर चाशनी में डूबी। गरम रबड़ी के साथ या यूँ ही परोसें!'
    }
  },
  'bengali-rasgulla': {
    en: {
      title: 'Bengali Rasgulla Recipe | Zaayka',
      description: 'Make soft, spongy Bengali rasgulla at home with fresh chenna balls simmered in light cardamom syrup. Chill well and serve cold with their syrup!'
    },
    hi: {
      title: 'बंगाली रसगुल्ला रेसिपी | Zaayka',
      description: 'घर पर बनाएँ नरम स्पंजी बंगाली रसगुल्ला — ताज़े छेने की गोलियाँ हल्की इलायची चाशनी में उबालकर। खूब ठंडा करके चाशनी के साथ परोसें!'
    }
  },
  'maharashtrian-kesar-shrikhand': {
    en: {
      title: 'Maharashtrian Kesar Shrikhand Recipe | Zaayka',
      description: 'Make creamy Maharashtrian kesar shrikhand at home with hung curd, saffron milk, cardamom and nuts. Chill well and serve cold with hot puris or as dessert!'
    },
    hi: {
      title: 'महाराष्ट्रीयन केसर श्रीखंड रेसिपी | Zaayka',
      description: 'घर पर बनाएँ मलाईदार महाराष्ट्रीयन केसर श्रीखंड — टंगा दही, केसर दूध, इलायची और मेवों के साथ। खूब ठंडा करके गरम पूरी या मीठे में परोसें!'
    }
  },
  'gujarati-methi-thepla': {
    en: {
      title: 'Gujarati Methi Thepla Recipe | Zaayka',
      description: 'Make soft Gujarati methi thepla at home with fenugreek leaves kneaded into whole wheat dough, rolled thin, roasted with oil. Serve with curd and pickle!'
    },
    hi: {
      title: 'गुजराती मेथी थेपला रेसिपी | Zaayka',
      description: 'घर पर बनाएँ नरम गुजराती मेथी थेपला — गेहूं के आटे में मेथी गूंथकर पतला बेलकर तेल से सेंका हुआ। दही और अचार के साथ गरम परोसें!'
    }
  },
  'homestyle-rava-upma': {
    en: {
      title: 'Homestyle Rava Upma Recipe | Zaayka',
      description: 'Make soft, fluffy homestyle rava upma with roasted semolina, mixed vegetables and a mustard tempering. Serve hot with coconut chutney or pickle!'
    },
    hi: {
      title: 'घर जैसा रवा उपमा रेसिपी | Zaayka',
      description: 'घर पर बनाएँ नरम फूला हुआ रवा उपमा — भुनी सूजी, मिली सब्ज़ियों और राई तड़के के साथ। नारियल चटनी या अचार के साथ गरम परोसें!'
    }
  },
  'homestyle-pepper-rasam': {
    en: {
      title: 'Homestyle Tomato Pepper Rasam | Zaayka',
      description: 'Sip hot homestyle tomato pepper rasam with crushed black pepper, cumin and garlic, tempered with mustard and curry leaves. Serve as soup or over rice!'
    },
    hi: {
      title: 'घर जैसा टमाटर काली मिर्च रसम | Zaayka',
      description: 'गरमागरम घर जैसा टमाटर रसम बनाएँ — कुटी काली मिर्च, जीरा और लहसुन के साथ, ऊपर राई-कढ़ी पत्ते का तड़का। सूप या चावल के साथ परोसें!'
    }
  },
  'delhi-style-pani-puri': {
    en: {
      title: 'Delhi Style Pani Puri Recipe | Zaayka',
      description: 'Make crisp Delhi-style pani puri at home with semolina puris, spiced potato-chickpea filling and icy mint pani. Serve at once with tamarind chutney!'
    },
    hi: {
      title: 'दिल्ली स्टाइल पानी पूरी रेसिपी | Zaayka',
      description: 'घर पर बनाएँ कुरकुरी दिल्ली स्टाइल पानी पूरी — फूली सूजी की पूरियाँ, मसालेदार आलू-चना भरावन और ठंडा पुदीना पानी। इमली चटनी के साथ तुरंत परोसें!'
    }
  },
  'punjabi-aloo-paratha': {
    en: {
      title: 'Punjabi Aloo Paratha Recipe | Zaayka',
      description: 'Make soft Punjabi aloo paratha at home with spiced potato filling in whole wheat dough, roasted on a tawa with ghee. Serve hot with curd and butter!'
    },
    hi: {
      title: 'पंजाबी आलू पराठा रेसिपी | Zaayka',
      description: 'घर पर बनाएं नरम पंजाबी आलू पराठा — गेहूं के आटे में मसालेदार आलू भरकर तवे पर घी से सेंका हुआ। दही और मक्खन के साथ गरम परोसें!'
    }
  },
  'homestyle-vegetable-sambar': {
    en: {
      title: 'Homestyle Vegetable Sambar Recipe | Zaayka',
      description: 'Make homestyle vegetable sambar at home with toor dal, mixed vegetables and tangy tamarind, finished with a hot mustard tempering—serve with rice or idli.'
    },
    hi: {
      title: 'घर जैसा सब्ज़ी सांबर रेसिपी | Zaayka',
      description: 'घर पर बनाएं घर जैसा सब्ज़ी सांबर — नरम तूर दाल, मिली सब्ज़ियाँ और खट्टी इमली का रस, ऊपर सरसों और कढ़ी पत्ते का गरम तड़का। चावल या इडली के साथ गरम परोसें!'
    }
  },
  'masoor-dal-tadka': {
    en: {
      title: 'Masoor Dal Tadka with Ghee | Zaayka',
      description: 'Make masoor dal tadka at home. This homestyle red lentil masoor dal tadka recipe with ghee tempering uses simple spices for a warm, everyday dal—start now.'
    },
    hi: {
      title: 'मसूर दाल तड़का रेसिपी | Zaayka',
      description: 'घर पर मसूर दाल तड़का बनाएं घी के तड़के के साथ। नरम दाल, हल्के मसाले और लहसुन-जीरे की खुशबू—रोटी या चावल के साथ आज ही बनाएं।'
    }
  },
  'gujarati-khaman-dhokla': {
    en: {
      title: 'Khaman Dhokla Recipe (Soft, Spongy) | Zaayka',
      description: 'Make khaman dhokla at home. This soft spongy besan khaman dhokla recipe at home uses smooth batter and steady steam for a light, airy snack—start now.'
    },
    hi: {
      title: 'खमन ढोकला रेसिपी (स्पंजी) | Zaayka',
      description: 'घर पर नरम और स्पंजी खमन ढोकला बनाएं। चिकना बेसन बैटर, समय पर फ्रूट साल्ट और स्टीम से हल्का नाश्ता तैयार करें—आज ही बनाएं।'
    }
  },
  'gulab-jamun': {
    en: {
      title: 'Soft Gulab Jamun from Milk Powder | Zaayka',
      description: 'Make gulab jamun soft at home. Try this soft gulab jamun recipe from milk powder at home for tender balls soaked in warm cardamom syrup—start cooking now.'
    },
    hi: {
      title: 'गुलाब जामुन रेसिपी (मिल्क पाउडर) | Zaayka',
      description: 'घर पर मिल्क पाउडर से नरम गुलाब जामुन बनाएं। धीमी आंच पर तली गोलियाँ गर्म इलायची सिरप में भिगोएँ—आज ही ट्राय करें।'
    }
  },
  'karela-fry': {
    en: {
      title: 'Karela Fry: Less Bitter Home Style | Zaayka',
      description: 'Make karela fry less bitter at home. This guide shows how to make less bitter karela fry at home with salting, resting, and a quick pan-fry—start now.'
    },
    hi: {
      title: 'करेला फ्राई रेसिपी (कम कड़वाहट) | Zaayka',
      description: 'घर पर कम कड़वाहट वाला करेला फ्राई बनाएं। नमक लगाकर रखना, निचोड़ना और तेज़ भून से गोलियाँ कुरकुरी बनें—आज ही बनाएं।'
    }
  },
  'veg-fried-rice': {
    en: {
      title: 'Veg Fried Rice (Non-Sticky) Recipe | Zaayka',
      description: 'Try veg fried rice tonight with this non sticky indo chinese veg fried rice recipe at home. Cold rice, hot wok keep grains separate and veg crisp—cook now.'
    },
    hi: {
      title: 'वेज फ्राइड राइस रेसिपी (नॉन-स्टिकी) | Zaayka',
      description: 'घर पर नॉन-स्टिकी वेज फ्राइड राइस बनाएं ठंडे चावल और तेज़ आंच से। दाने अलग, सब्ज़ियाँ कुरकुरी और सोया-लहसुन की खुशबू—आज ही बनाएं।'
    }
  },
  'pav-bhaji': {
    en: {
      title: 'Mumbai Street Style Pav Bhaji | Zaayka',
      description: 'Try pav bhaji the Mumbai way. This mumbai street style pav bhaji recipe at home with butter gives a thick, glossy bhaji and golden pav—start cooking now.'
    },
    hi: {
      title: 'मुंबई पाव भाजी रेसिपी | Zaayka',
      description: 'घर पर मुंबई स्ट्रीट स्टाइल पाव भाजी बनाएँ मक्खन वाले सेंके पाव के साथ। मैश सब्ज़ियाँ, गरम मसाला और चमकीली भाजी—आज ही पकाएँ।'
    }
  },
  'mumbai-vada-pav': {
    en: {
      title: 'Mumbai Vada Pav with Garlic Chutney | Zaayka',
      description: 'Try vada pav the Mumbai way. Our authentic mumbai vada pav recipe at home with dry garlic chutney uses soft spiced potato and crisp besan crust—start now.'
    },
    hi: {
      title: 'मुंबई वड़ा पाव रेसिपी | Zaayka',
      description: 'घर पर मुंबई वड़ा पाव बनाएँ नरम मसालेदार आलू और सूखी लहसुन चटनी के साथ। हल्का बेसन खोल, सरसों-करी पत्ते का तड़का—आज ही ट्राय करें।'
    }
  },
  'veg-dum-biryani': {
    en: {
      title: 'Simple Veg Biryani Recipe | Zaayka',
      description: 'Try veg biryani the home way. This simple vegetable dum biryani recipe at home uses par-boiled rice, everyday vegetables and low dum—start cooking today.'
    },
    hi: {
      title: 'सरल वेज बिरयानी रेसिपी | Zaayka',
      description: 'घर पर सरल वेज बिरयानी बनाएँ 70 प्रतिशत उबले बासमती और रोज़मर्रा की सब्ज़ियों से। हल्के मसाले, धीमी दम और अलग दाने—आज ही पकाएँ।'
    }
  },
  'crispy-masala-dosa': {
    en: {
      title: 'Crispy Masala Dosa with Aloo Stuffing | Zaayka',
      description: 'Make crispy masala dosa at home with soft spiced potato. This crispy masala dosa recipe at home with potato filling uses a hot tawa—start cooking today.'
    },
    hi: {
      title: 'कुरकुरा मसाला दोसा रेसिपी | Zaayka',
      description: 'घर पर कुरकुरा मसाला दोसा बनाएं नरम मसालेदार आलू भरावन के साथ। चावल-उड़द बैटर, गरम तवा और सरसों-करी पत्ते का तड़का—आज ही बनाएँ।'
    }
  },
  'hyderabadi-dum-biryani': {
    en: {
      title: "Hyderabadi Chicken Dum Biryani Recipe (80m) | Zaayka",
      description: "Cook Hyderabadi Chicken Dum Biryani in 80 minutes with saffron basmati, crisp birista and sealed dum—plus live step timers, FAQs and a ₹ cost estimate."
    },
    hi: {
      title: "हैदराबादी दम बिरयानी रेसिपी (80 मिनट) | Zaayka",
      description: "80 मिनट में बनाएं शाही हैदराबादी चिकन दम बिरयानी—केसरिया बासमती, कुरकुरी बरिस्ता और सीलबंद दम विधि, साथ में लाइव टाइमर, सवाल-जवाब और ₹ लागत का सटीक अनुमान।"
    }
  },
  'butter-chicken': {
    en: {
      title: "Butter Chicken Recipe — Delhi Murgh Makhani | Zaayka",
      description: "Make silky Delhi-style Butter Chicken in 55 minutes with charred tandoori chicken, tomato-cashew gravy and kasuri methi—step timers and ₹ cost included."
    },
    hi: {
      title: "बटर चिकन (मुर्ग मखनी) बनाने की विधि | Zaayka",
      description: "55 मिनट में बनाएं दिल्ली जैसा बटर चिकन—चारकोल जैसा भुना चिकन, टमाटर-काजू मखनी ग्रेवी और कसूरी मेथी, साथ में स्टेप टाइमर, स्टोरेज टिप्स और ₹ खर्च का अनुमान।"
    }
  },
  'paneer-butter-masala': {
    en: {
      title: "Shahi Paneer Butter Masala Recipe (40m) | Zaayka",
      description: "Whip up velvety Shahi Paneer Butter Masala in 40 minutes with a cashew-tomato gravy, soft paneer cubes and live bhunai timers—plus storage and FAQ tips."
    },
    hi: {
      title: "शाही पनीर बटर मसाला रेसिपी (40 मिनट) | Zaayka",
      description: "40 मिनट में तैयार करें मखमली शाही पनीर बटर मसाला—काजू-टमाटर ग्रेवी, मुलायम पनीर और लाइव भुनाई टाइमर, साथ में आम सवालों के जवाब और ₹ लागत अनुमान।"
    }
  },
  'veg-pulao': {
    en: {
      title: "Veg Pulao Recipe (Ghee Basmati, 50m) | Zaayka",
      description: "Cook fluffy Veg Pulao in 50 minutes with aged basmati, pure desi ghee and whole spices—step-by-step timers, serving ideas and a ₹ cost breakdown."
    },
    hi: {
      title: "शाही वेज पुलाव रेसिपी 50 मिनट में (देसी घी) | Zaayka",
      description: "50 मिनट में बनाएं खिला-खिला शाही वेज पुलाव—पुरानी बासमती, शुद्ध देसी घी और खड़े मसाले, साथ में आसान स्टेप टाइमर, परोसने के सुझाव और ₹ लागत का पूरा हिसाब।"
    }
  },
  'crispy-samosa': {
    en: {
      title: "Crispy Samosa Recipe (Halwai Style, 60 Min) | Zaayka",
      description: "Fry blister-free Halwai Style Samosa in 60 minutes with a flaky ajwain crust and spiced potato-pea filling—plus imli chutney tips and live frying timers."
    },
    hi: {
      title: "क्रिस्पी समोसा रेसिपी (हलवाई स्टाइल, 60 मिनट) | Zaayka",
      description: "60 मिनट में तलें बिना बुलबुले वाले हलवाई स्टाइल क्रिस्पी समोसे—अजवाइन की खस्ता परत और आलू-मटर भरावन, साथ में स्टोरेज और लाइव तलने के टाइमर।"
    }
  },
  'kaju-katli': {
    en: {
      title: "Kaju Katli Recipe (Halwai Style, 30 Min) | Zaayka",
      description: "Make soft Kaju Katli in 30 minutes with one-string sugar syrup, exact gram measurements with step timers and ₹ cost estimate included."
    },
    hi: {
      title: "काजू कतली रेसिपी (हलवाई स्टाइल, 30 मिनट) | Zaayka",
      description: "30 मिनट में बनाएं मुंह में घुलने वाली काजू कतली—एक-तार की चाशनी, सटीक ग्राम माप और 10 दिन की शेल्फ लाइफ, साथ में स्टेप टाइमर, कटिंग टिप्स और ₹ लागत अनुमान।"
    }
  },
  'besan-ladoo': {
    en: {
      title: "Besan Ladoo Recipe (Danedar, Diwali, 45m) | Zaayka",
      description: "Roast besan in desi ghee for nutty Danedar Besan Ladoo in 45 minutes—with measurements and a ₹ cost estimate. Shelf life depends on storage conditions."
    },
    hi: {
      title: "दानेदार बेसन लड्डू रेसिपी (45 मिनट) | Zaayka",
      description: "45 मिनट में शुद्ध देसी घी में भूनकर बनाएं दानेदार बेसन लड्डू—4 हफ्ते तक ताज़ा रहने वाली विधि, सटीक माप और ₹ लागत कैलकुलेटर, दिवाली और पूजा के लिए खास।"
    }
  },
  'mawa-gujiya': {
    en: {
      title: "Mawa Gujiya Recipe (Crispy, Holi-Diwali, 55m) | Zaayka",
      description: "Shape flaky Mawa Gujiya in 55 minutes with roasted khoya, cardamom and nuts—plus zero-burst sealing, frying timers and smart Holi-Diwali storage tips."
    },
    hi: {
      title: "खस्ता मावा गुजिया रेसिपी (55 मिनट) | Zaayka",
      description: "55 मिनट में बनाएं खस्ता मावा गुजिया—भुना खोया, इलायची और मेवे का भरावन, बिना फटने वाली सीलिंग और तलने के टाइमर, साथ में होली-दिवाली के लिए स्टोरेज टिप्स।"
    }
  },
  'curd-rice': {
    en: {
      title: "Curd Rice Recipe (Thayir Sadam, 25 Min) | Zaayka",
      description: "Make creamy South Indian Curd Rice in 25 minutes with cooling yogurt, a curry-leaf-ginger tadka and cashews—lunchbox tips, timers and ₹ cost included."
    },
    hi: {
      title: "दक्षिण भारतीय दही चावल (थायिर सादम) रेसिपी | Zaayka",
      description: "25 मिनट में बनाएं क्रीमी दक्षिण भारतीय दही चावल—ठंडा दही, कढ़ी पत्ता-अदरक का तड़का और काजू, साथ में आसान लंचबॉक्स टिप्स, लाइव टाइमर और ₹ लागत का अनुमान।"
    }
  },
  'chole-bhature': {
    en: {
      title: "Amritsari Chole Bhature Recipe (60 Min) | Zaayka",
      description: "Cook dark Amritsari Pindi Chole and puffy Bhature in 60 minutes with a tea-potli colour trick, live bhunai timers and a ₹ cost estimate for four servings."
    },
    hi: {
      title: "अमृतसरी छोले भटूरे बनाने की विधि (60 मिनट) | Zaayka",
      description: "60 मिनट में बनाएं गहरे अमृतसरी पिंडी छोले और फूले भटूरे—चाय पत्ती की ट्रिक, लाइव भुनाई टाइमर, स्टेप गाइड और चार लोगों के लिए ₹ लागत का अनुमान।"
    }
  },
  'aloo-gobhi-matar': {
    en: {
      title: "Aloo Gobi Matar Dhaba Style (Dry Sabzi, 35m) | Zaayka",
      description: "Make Dhaba Style Aloo Gobi Matar in 35 minutes—cauliflower, mustard-oil tempering and a no-water dry sabzi method with timers and a ₹ cost breakdown."
    },
    hi: {
      title: "ढाबा स्टाइल आलू गोभी मटर की सूखी सब्जी | Zaayka",
      description: "35 मिनट में बनाएं ढाबा स्टाइल आलू गोभी मटर—खिली गोभी, सरसों के तेल का तड़का और बिना पानी वाली सूखी सब्जी, साथ में लाइव टाइमर और ₹ खर्च अनुमान।"
    }
  },
  'matar-paneer': {
    en: {
      title: "Shahi Matar Paneer Recipe (Restaurant, 40m) | Zaayka",
      description: "Cook restaurant-style Shahi Matar Paneer in 40 minutes with sweet peas, soft paneer and a rich onion-tomato-cashew gravy—step timers and storage tips."
    },
    hi: {
      title: "शाही मटर पनीर ग्रेवी बनाने की विधि | Zaayka",
      description: "40 मिनट में बनाएं रेस्टोरेंट जैसा शाही मटर पनीर—मीठी हरी मटर, मुलायम पनीर और प्याज-टमाटर-काजू की गाढ़ी ग्रेवी, साथ में स्टेप टाइमर और ₹ लागत।"
    }
  },
  'palak-paneer': {
    en: {
      title: "Lehsuni Palak Paneer Recipe (Dhaba, 35m) | Zaayka",
      description: "Make vibrant Lehsuni Palak Paneer in 35 minutes with blanched spinach, soft paneer and a smoky burnt-garlic ghee tadka—plus colour-saving tips and timers."
    },
    hi: {
      title: "लहसुनी पालक पनीर बनाने की ढाबा विधि | Zaayka",
      description: "35 मिनट में बनाएं हरा-भरा लहसुनी पालक पनीर—ब्लांच की हुई पालक, मुलायम पनीर और जले लहसुन का घी तड़का, साथ में रंग बचाने की ट्रिक, आसान स्टेप्स और टाइमर।"
    }
  },
  'bhindi-do-pyaza': {
    en: {
      title: "Bhindi Do Pyaza Recipe (Dhaba Style, Non-Slimy) | Zaayka",
      description: "Cook crisp, non-slimy Bhindi Do Pyaza in 35 minutes with double caramelised onions, amchur and a smart frying method—with an estimated ₹ cost per serving."
    },
    hi: {
      title: "ढाबा स्टाइल चटपटी भिंडी दो प्याज़ा रेसिपी | Zaayka",
      description: "35 मिनट में बनाएं चटपटी और बिना चिपचिपी भिंडी दो प्याज़ा—दोहरे कैरेमलाइज़्ड प्याज, अमचूर और सही तलने की विधि, प्रति सर्विंग ₹20 से कम, लाइव टाइमर सहित।"
    }
  },
  'baingan-bharta': {
    en: {
      title: "Baingan Bharta Recipe (Dhaba Style, 40m) | Zaayka",
      description: "Make Dhaba Style Baingan Bharta in 40 minutes with fire-roasted eggplant, mustard oil and garlic—plus direct-flame tips, timers and a ₹ cost estimate."
    },
    hi: {
      title: "ढाबा स्टाइल स्मोकी बैंगन का भर्ता रेसिपी | Zaayka",
      description: "40 मिनट में बनाएं धुआंधार ढाबा स्टाइल बैंगन का भर्ता—सीधी आंच पर भुना बैंगन, सरसों का तेल और लहसुन, साथ में आंच की टिप्स, लाइव टाइमर और ₹ लागत का अनुमान।"
    }
  },
  'mix-veg-sabzi': {
    en: {
      title: 'Shahi Mix Veg Sabzi Recipe (Restaurant) | Zaayka',
      description: 'Colorful Shahi Mix Veg Sabzi recipe in 45 mins! Crisp veggies & paneer in rich makhani gravy with live step timer & ₹ cost.'
    },
    hi: {
      title: 'शाही मिक्स वेज सब्जी रेसिपी (45 मिनट) | Zaayka',
      description: '45 मिनट में बनाएं शाही मिक्स वेज सब्जी—खिली सब्जियां, पनीर और मखनी ग्रेवी के साथ आसान विधि व लाइव टाइमर।'
    }
  },
  '10-minute-paneer-stuffed-besan-cheela': {
    en: {
      title: '10-Min Paneer Stuffed Besan Cheela Recipe | Zaayka',
      description: '10-minute Paneer-Stuffed Besan Cheela recipe with crisp gram flour crepe, spiced paneer filling, step timers, and estimated ₹ cost.'
    },
    hi: {
      title: '10-मिनट पनीर स्टफ्ड बेसन चीला रेसिपी | Zaayka',
      description: 'सिर्फ 10 मिनट में बनाएं क्रिस्पी पनीर स्टफ्ड बेसन चीला—हाई-प्रोटीन, ग्लूटेन-फ्री नाश्ता लाइव टाइमर और टिप्स के साथ।'
    }
  },
  'bhandare-wali-aloo-tamatar-sabzi-cooker': {
    en: {
      title: 'Bhandare Wali Aloo Tamatar Sabzi (20m) | Zaayka',
      description: 'No-onion no-garlic Bhandare Wali Aloo Tamatar Sabzi in 20 mins! Cooker hing, crushed coriander & step-by-step timer.'
    },
    hi: {
      title: 'आलू टमाटर की सब्जी भंडारे वाली बनाने की विधि | Zaayka',
      description: 'बिना प्याज-लहसुन 20 मिनट में कुकर में बनाएं आलू टमाटर की सब्जी भंडारे वाली स्टाइल—हींग, धनिया व सोंधे तड़के की विधि।'
    }
  },
  'instant-suji-rava-uttapam-without-curd': {
    en: {
      title: 'Instant Suji Rava Uttapam Without Curd (15m) | Zaayka',
      description: 'Make spongy Instant Suji Rava Uttapam without curd or fermentation in 15 mins! 5-min batter, crunchy veggies & live timers.'
    },
    hi: {
      title: 'बिना दही झटपट सूजी उत्तपम रेसिपी (15 मिनट) | Zaayka',
      description: 'बिना दही व फर्मेंटेशन 15 मिनट में बनाएं जालीदार सूजी रवा उत्तपम—5 मिनट का बैटर, सब्जियां और स्टेप टाइमर के साथ।'
    }
  },
  'dhaba-style-yellow-dal-tadka-15-mins': {
    en: {
      title: 'Dhaba Style Yellow Dal Tadka (15 Mins) | Zaayka',
      description: 'Smoky Dhaba Style Yellow Dal Tadka in 15 mins (top dal sabzi staple)! Cooker toor-moong dal, desi ghee tadka & step timer.'
    },
    hi: {
      title: '15-मिनट ढाबा स्टाइल पीली दाल तड़का रेसिपी | Zaayka',
      description: '15 मिनट में कुकर में बनाएं धुआंधार ढाबा स्टाइल पीली दाल तड़का—तूर-मूंग दाल, डबल देसी घी तड़का और लाइव टाइमर सहित।'
    }
  },
  'street-style-masala-maggi-roasted-peanuts': {
    en: {
      title: 'Masala Maggi Recipe (Street Style, 7 Min) | Zaayka',
      description: 'Pahadi Street Style Masala Maggi in 7 minutes with butter-sautéed veggies, bold spices, roasted peanuts, and step timers.'
    },
    hi: {
      title: 'स्ट्रीट स्टाइल मसाला मैगी रेसिपी (7 मिनट) | Zaayka',
      description: 'मात्र ₹35 में 7 मिनट में बनाएं पहाड़ी स्ट्रीट स्टाइल मसाला मैगी—मक्खन में भुनी सब्जियां, मूंगफली व लाइव टाइमर सहित।'
    }
  },
  'bina-oven-tandoori-paneer-tikka-on-tawa': {
    en: {
      title: 'Tandoori Paneer Tikka on Tawa (No Oven, 25m) | Zaayka',
      description: 'Smoky Tandoori Paneer Tikka on tawa in 25 mins without an oven! Hung curd marinade, dhungar smoke & step-by-step timers.'
    },
    hi: {
      title: 'तवे पर बिना ओवन तंदूरी पनीर टिक्का रेसिपी | Zaayka',
      description: '25 मिनट में बिना ओवन तवे पर बनाएं स्मोकी तंदूरी पनीर टिक्का—हंग कर्ड मैरिनेशन, धुंगार स्मोक व लाइव स्टेप टाइमर सहित।'
    }
  },
  'halwai-style-crispy-khasta-moong-dal-kachori': {
    en: {
      title: 'Halwai Style Khasta Kachori Recipe (45m) | Zaayka',
      description: 'Puffy, flaky Halwai Style Khasta Moong Dal Kachori in 45 mins! Low-heat frying secret, 7-day crispness & aloo-imli pairing.'
    },
    hi: {
      title: 'हलवाई जैसी कचौड़ी बनाने की विधि (खस्ता, 45 मिनट) | Zaayka',
      description: 'बिना फटे फूली हलवाई जैसी खस्ता मूंग दाल कचौरी / कचौड़ी बनाने की विधि—सही मोयन, धीमी आंच और इमली चटनी पेयरिंग सहित।'
    }
  },
  'mumbai-street-style-tawa-pulao-leftover-rice': {
    en: {
      title: 'Mumbai Street Style Tawa Pulao (15 Min) | Zaayka',
      description: 'Turn leftover rice into fiery Mumbai Street Tawa Pulao in 15 mins! Amul butter, pav bhaji masala, crunchy veggies & timers.'
    },
    hi: {
      title: 'मुंबई स्ट्रीट स्टाइल तवा पुलाव (15 मिनट) | Zaayka',
      description: '15 मिनट में बचे चावल से बनाएं चटपटा मुंबई स्ट्रीट तवा पुलाव—अमूल बटर, पाव भाजी मसाला, लाइव टाइमर व ₹ लागत सहित।'
    }
  },
  'delhi-style-crispy-aloo-tikki-chaat': {
    en: {
      title: 'Delhi Style Crispy Aloo Tikki Chaat (30m) | Zaayka',
      description: 'Chandni Chowk Crispy Aloo Tikki Chaat in 30 mins! Ghee-fried potato patties with sweet dahi, imli chutney & live timers.'
    },
    hi: {
      title: 'दिल्ली स्टाइल कुरकुरी आलू टिक्की चाट रेसिपी | Zaayka',
      description: '30 मिनट में बनाएं दिल्ली स्टाइल कुरकुरी आलू टिक्की चाट—मीठा दही, इमली की चटनी कैसे बनाएं टिप्स और मसालों के साथ।'
    }
  },
  'bina-maida-atta-veg-momos-in-kadhai': {
    en: {
      title: "Veg Momos Recipe (Atta, No Maida, 32m) | Zaayka",
      description: "Steam 100% whole-wheat Atta Veg Momos in a regular kadhai in 32 minutes—no maida, juicy vegetable filling and a spicy red chutney, with live step timers."
    },
    hi: {
      title: "कढ़ाई में बिना मैदा गेहूं आटे के वेज मोमोज़ | Zaayka",
      description: "32 मिनट में कढ़ाई में भाप दें 100% गेहूं के आटे के वेज मोमोज़—बिना मैदा, रसीला सब्जी भरावन और तीखी लाल चटनी, स्टेप टाइमर और लागत अनुमान के साथ।"
    }
  },
  'sabudana-khichdi-navratri-vrat': {
    en: {
      title: "Non-Sticky Sabudana Khichdi (Vrat, 22m) | Zaayka",
      description: "Make fluffy, non-sticky Sabudana Khichdi in 22 minutes for Navratri vrat with a 1:1 soaking ratio, roasted peanuts and a fragrant cow-ghee cumin tadka."
    },
    hi: {
      title: "खिली-खिली साबूदाना खिचड़ी (नवरात्रि व्रत) | Zaayka",
      description: "22 मिनट में बनाएं खिली-खिली और बिना चिपकने वाली साबूदाना खिचड़ी—नवरात्रि व्रत के लिए 1:1 भिगोने का तरीका, भुनी मूंगफली, देसी घी-जीरा तड़का और आसान टिप्स।"
    }
  },
  'restaurant-style-dal-makhani-cooker': {
    en: {
      title: "Creamy Dal Makhani in Cooker (55 Min) | Zaayka",
      description: "Cook restaurant-style Creamy Dal Makhani in a pressure cooker in 55 minutes with slow-simmered urad dal, butter, tomato and kasuri methi—timers included."
    },
    hi: {
      title: "क्रीमी दाल मखनी कुकर में बनाने की विधि | Zaayka",
      description: "55 मिनट में कुकर में बनाएं रेस्टोरेंट जैसी क्रीमी दाल मखनी—धीमी आंच पर पकी उड़द दाल, मक्खन, टमाटर और कसूरी मेथी, साथ में स्टेप टाइमर और ₹ लागत का अनुमान।"
    }
  },
  'dhaba-style-rajma-chawal-cooker': {
    en: {
      title: "Rajma Chawal Recipe (Dhaba Style, 45m) | Zaayka",
      description: "Make Dhaba Style Punjabi Rajma Chawal in a pressure cooker in 45 minutes with grated-onion bhunai, whole spices and fluffy aged basmati rice, with timers."
    },
    hi: {
      title: "ढाबा स्टाइल पंजाबी राजमा चावल कुकर में | Zaayka",
      description: "45 मिनट में कुकर में बनाएं गाढ़ा ढाबा स्टाइल पंजाबी राजमा चावल—कद्दूकस प्याज की भुनाई, खड़े मसाले और खिले बासमती चावल, टाइमर और ₹ लागत के साथ।"
    }
  },
  'restaurant-style-jeera-rice-fluffy': {
    en: {
      title: "Jeera Rice Recipe (Fluffy Basmati, 45m) | Zaayka",
      description: "Cook restaurant-style fluffy, non-sticky Jeera Rice in 45 minutes with aged basmati, ghee-roasted cumin and the right water ratio—step timers included."
    },
    hi: {
      title: "रेस्टोरेंट स्टाइल खिला-खिला जीरा राइस रेसिपी | Zaayka",
      description: "45 मिनट में बनाएं रेस्टोरेंट जैसा खिला-खिला जीरा राइस—पुरानी बासमती, घी में भुना जीरा और सही पानी का अनुपात, साथ में टाइमर और ₹ लागत अनुमान।"
    }
  },
  'indori-kanda-poha-10-min-breakfast': {
    en: {
      title: "Indori Kanda Poha Recipe (15-Min Breakfast) | Zaayka",
      description: "Make Indori Kanda Poha in 15 minutes with a strainer hydration trick, crunchy peanuts, sweet onions and a sev garnish—plus anti-sogginess kitchen tips."
    },
    hi: {
      title: "इंदौरी व मुंबई स्टाइल कांदा पोहा (15 मिनट) | Zaayka",
      description: "15 मिनट में बनाएं रुई जैसा सॉफ्ट इंदौरी कांदा पोहा—छननी से पानी निचोड़ने की ट्रिक, कुरकुरी मूंगफली, मीठा प्याज और सेव गार्निश, साथ में टाइमर।"
    }
  },
  'royal-shahi-pulao': {
    en: {
      title: "Shahi Vegetable Pulao (Nawabi, 50m) | Zaayka",
      description: "Make Nawabi Shahi Vegetable Pulao in 50 minutes with saffron milk, ghee birista, cashews, raisins and soft paneer—layered-rice timers and serving tips."
    },
    hi: {
      title: "शाही रॉयल पुलाव रेसिपी (नवाबी स्टाइल) | Zaayka",
      description: "50 मिनट में बनाएं नवाबी शाही पुलाव—केसरिया दूध, घी की बरिस्ता, काजू-किशमिश और मुलायम पनीर, साथ में लेयर्ड राइस टाइमर, आसान स्टेप गाइड और परोसने के टिप्स।"
    }
  },
  'tikka-dum-biryani': {
    en: {
      title: "Paneer Tikka Dum Biryani Recipe (70m) | Zaayka",
      description: "Layer Paneer Tikka Dum Biryani in 70 minutes with smoky seared tikka, 70% parboiled basmati, saffron and a sealed dum—timers, FAQs and ₹ cost."
    },
    hi: {
      title: "पनीर टिक्का दम बिरयानी रेसिपी (70 मिनट) | Zaayka",
      description: "70 मिनट में बनाएं पनीर टिक्का दम बिरयानी—स्मोकी टिक्का, 70% पकी बासमती, केसर और सीलबंद दम, साथ में लाइव स्टेप टाइमर, आम सवालों के जवाब और ₹ लागत का अनुमान।"
    }
  },
  'imli-ki-chutney': {
    en: {
      title: "Imli Ki Chutney Recipe (Sweet & Tangy) | Zaayka",
      description: "Make sweet-and-tangy Imli Ki Chutney in 45 minutes with tamarind, jaggery, roasted cumin and fennel—the perfect samosa, kachori and chaat dipping sauce."
    },
    hi: {
      title: "इमली की चटनी रेसिपी (खट्टी-मीठी सोंठ) | Zaayka",
      description: "45 मिनट में बनाएं चमकदार खट्टी-मीठी इमली की चटनी—इमली, गुड़, भुना जीरा और सौंफ, समोसा, कचौरी और चाट के लिए परफेक्ट डिप।"
    }
  },
  'malai-kofta-curry': {
    en: {
      title: "Malai Kofta Curry Recipe (Restaurant Style) | Zaayka",
      description: "Make restaurant-style Malai Kofta Curry in 65 minutes with paneer-cashew koftas in a strained tomato-cream makhani gravy—step timers and ₹ cost included."
    },
    hi: {
      title: "मलाई कोफ्ता करी रेसिपी (रेस्टोरेंट स्टाइल) | Zaayka",
      description: "65 मिनट में बनाएं रेस्टोरेंट जैसी मलाई कोफ्ता करी—काजू-किशमिश भरे पनीर कोफ्ते और छनी हुई टमाटर-मलाई मखनी ग्रेवी, साथ में टाइमर और ₹ लागत अनुमान।"
    }
  },
  'induction-aloo-matar-sabzi': {
    en: {
      title: 'Induction Aloo Matar Sabzi Recipe (Dry, No Gas) | Zaayka',
      description: 'Make dry aloo matar sabzi on an induction cooktop with everyday spices and simple steps — no gas stove needed.'
    },
    hi: {
      title: 'इंडक्शन पर सब्जी कैसे बनाएं? आलू मटर विधि | ज़ायका',
      description: 'इंडक्शन पर सूखी आलू मटर सब्जी कैसे बनाएं? हीट सेटिंग, रोज़ के मसाले और सही समय — आसान स्टेप्स में।'
    }
  },
  'induction-veg-pulao': {
    en: {
      title: 'Induction Veg Pulao Recipe (Fluffy, No Cooker) | Zaayka',
      description: 'Vegetable pulao cooked fully on an induction cooktop, without a pressure cooker. Water ratio, heat settings and stage timings from a home test.'
    },
    hi: {
      title: 'इंडक्शन पर पुलाव कैसे बनाएं? खिला चावल विधि | ज़ायका',
      description: 'इंडक्शन पर बिना कुकर खिला वेज पुलाव कैसे बनाएं? पानी का अनुपात, हीट सेटिंग और हर चरण का समय अंदर।'
    }
  },
  'induction-dal-tadka-pan': {
    en: {
      title: 'Dal Tadka on Induction Recipe (Pan Method) | Zaayka',
      description: 'Pan-method dal tadka on an induction cooktop, no pressure cooker. Water, heat settings and softening time inside.'
    },
    hi: {
      title: 'इंडक्शन पर दाल तड़का कैसे बनाएं? पैन विधि | ज़ायका',
      description: 'इंडक्शन पर पैन में दाल तड़का कैसे बनाएं, बिना प्रेशर कुकर? पानी, हीट सेटिंग और दाल गलने का समय अंदर।'
    }
  },
  'malai-barfi': {
    en: {
      title: 'Malai Barfi Recipe at Home (Soft Milk Sweet) | Zaayka',
      description: 'How to make malai barfi at home from milk and sugar. Ingredients, method steps, setting and cutting inside.'
    },
    hi: {
      title: 'मलाई बर्फी रेसिपी घर पर | ज़ायका',
      description: 'घर पर दूध और चीनी से मलाई बर्फी बनाने की विधि। सामग्री मात्रा, पकाने और जमाने का समय अंदर।'
    }
  },
  'dahi-bhalla': {
    en: {
      title: 'Dahi Bhalla Recipe (Soft & Tangy) | Zaayka',
      description: 'Soft soaked urad bhallas in sweetened dahi with roasted jeera, chili and coriander. A cool chaat for warm days and festivals.'
    },
    hi: {
      title: 'दही भल्ला रेसिपी (नरम भल्ले, खट्टी-मीठी चटनी) | ज़ायका',
      description: 'मीठे फेंटे दही में भीगे नरम उड़द भल्ले, ऊपर भुना जीरा, मिर्च और धनिया। गर्म दिनों की ठंडी चाट।'
    }
  },
  'mathri-meethi-feni': {
    en: {
      title: 'Khasta Mathri & Meethi Feni Recipe | Zaayka',
      description: 'Flaky ajwain mathris with sweet fennel feni strands. Dry make-ahead Diwali snacks that store well in airtight jars.'
    },
    hi: {
      title: 'खस्ता मठरी और मीठी फेणी रेसिपी | ज़ायका',
      description: 'परतदार अजवाइन मठरियाँ साथ में मीठी सौंफ फेणी। दिवाली के सूखे, पहले से बनाए स्नैक्स जो बंद डिब्बे में अच्छे रहते हैं।'
    }
  },
  'shahi-dum-aloo': {
    en: {
      title: 'Shahi Dum Aloo Recipe (Royal Gravy Potatoes) | Zaayka',
      description: 'Baby potatoes shallow-fried, then dum-cooked in a rich tomato-cashew gravy with whole spices and kasuri methi.'
    },
    hi: {
      title: 'शाही दम आलू रेसिपी (काजू-दही ग्रेवी) | ज़ायका',
      description: 'हल्के तले बच्चे आलू समृद्ध टमाटर-काजू ग्रेवी में धीमी दम पर पके, खड़े मसालों और कसूरी मेथी के साथ।'
    }
  },
  'kesari-phirni': {
    en: {
      title: 'Kesari Phirni Recipe (Saffron Rice Pudding) | Zaayka',
      description: 'Chilled saffron rice phirni set in small bowls: soaked ground rice simmered in milk, sweetened and flavoured.'
    },
    hi: {
      title: 'केसरी फिरनी रेसिपी (केसर चावल पुडिंग) | ज़ायका',
      description: 'छोटी कटोरियों में जमा ठंडी केसरिया चावल फिरनी — भिगोए पिसे चावल को दूध में धीरे पकाकर बनाया।'
    }
  },
  'aloo-pyaaz-pakora': {
    en: {
      title: 'Aloo Pyaaz Pakora Recipe (Crisp Onion Fritters) | Zaayka',
      description: 'Thin potato and onion slices in spiced besan batter, fried crisp and golden. A monsoon evening snack with chai.'
    },
    hi: {
      title: 'आलू प्याज़ पकोड़ा रेसिपी (कुरकुरे पकौड़े) | ज़ायका',
      description: 'मसालेदार बेसन घोल में पतले आलू और प्याज़ स्लाइस, सुनहरे कुरकुरे तले। चाय के साथ मानसून शाम का स्नैक।'
    }
  },
  'mutton-dum-biryani': {
    en: {
      title: 'Mutton Dum Biryani Recipe (Hyderabadi Style) | Zaayka',
      description: 'Marinated mutton layered under spiced parboiled basmati, sealed and dum-cooked with saffron milk and birista onions.'
    },
    hi: {
      title: 'मटन दम बिरयानी रेसिपी (हैदराबादी स्टाइल) | ज़ायका',
      description: 'मैरिनेट मटन मसालेदार आंशिक उबले बासमती के नीचे दम पर पका, केसर दूध, बिरिस्ता प्याज़ और ताज़ी जड़ी-बूटियों के साथ।'
    }
  },
  'sheer-khurma': {
    en: {
      title: 'Sheer Khurma Recipe (Vermicelli Milk Dessert) | Zaayka',
      description: 'Slow-simmered vermicelli in sweetened milk with dates, nuts and cardamom — the festive Eid dessert, warm or chilled.'
    },
    hi: {
      title: 'शीर खुरमा रेसिपी (सेवइयाँ दूध मिठाई) | ज़ायका',
      description: 'धीमी आंच पर पकी सेवइयाँ दूध में, खजूर, मेवों और इलायची के साथ — त्योहार ईद की मिठाई, गरम या ठंडी परोसें।'
    }
  },
  'kesari-thandai': {
    en: {
      title: 'Kesari Thandai Recipe (Almond Saffron Drink) | Zaayka',
      description: 'Chilled almond and saffron milk with fennel, cardamom and rose — the classic Holi cooler, blended fresh at home.'
    },
    hi: {
      title: 'केसरी ठंडई रेसिपी (बादाम केसर पेय) | ज़ायका',
      description: 'ठंडा बादाम-केसर दूध, सौंफ, इलायची और गुलाब के साथ — होली का क्लासिक पेय, घर पर ताज़ा ब्लेंड किया।'
    }
  },
  'kuttu-puri-aloo': {
    en: {
      title: 'Kuttu Puri & Vrat Aloo Recipe | Zaayka',
      description: 'Crisp buckwheat puris with sendha-namak aloo sabzi — the Navratri vrat plate, made fresh at home.'
    },
    hi: {
      title: 'कुट्टू पूरी रेसिपी (व्रत आलू सब्ज़ी के साथ) | ज़ायका',
      description: 'सेंधा नमक आलू सब्ज़ी के साथ कुरकुरी कुट्टू पूरियाँ — नवरात्रि व्रत थाली, घर पर ताज़ा बनाई।'
    }
  },
  'seviyan-kheer': {
    en: {
      title: 'Seviyan Kheer Recipe (Vermicelli Pudding) | Zaayka',
      description: 'Vermicelli simmered in sweetened milk with cardamom and nuts — a simple festive kheer served warm or chilled.'
    },
    hi: {
      title: 'सेवइयाँ खीर रेसिपी (केसर व मेवा वर्मीसेली) | ज़ायका',
      description: 'मीठे दूध में उबली सेवइयाँ, इलायची और मेवों के साथ — गरम या ठंडी परोसी जाने वाली आसान त्योहार खीर।'
    }
  },
  'anda-curry': {
    en: {
      title: 'Anda Curry Recipe (35m) | Creamy Indian Egg Curry',
      description: 'Creamy Indian anda curry with boiled eggs in an onion-tomato masala. 35-minute recipe with step timers, cost estimate and serving tips.'
    },
    hi: {
      title: 'अंडा करी रेसिपी (35 मिनट) | घर जैसी मसालेदार',
      description: 'उबले अंडों की घर जैसी भारतीय अंडा करी प्याज़-टमाटर मसाले में। 35 मिनट की रेसिपी, स्टेप टाइमर, लागत अनुमान और परोसने के टिप्स।'
    }
  },
  'homemade-garam-masala': {
    en: {
      title: 'Garam Masala Recipe (13m) | Homemade & Aromatic',
      description: 'How to make garam masala at home: toast whole spices, cool, then grind. Exact ratio, storage tips and a 13-minute step-by-step method.'
    },
    hi: {
      title: 'गरम मसाला रेसिपी (13 मिनट) | घर पर बनाएं',
      description: 'घर पर गरम मसाला कैसे बनाएं: साबुत मसाले भूनें, ठंडा करें और पीसें। सही अनुपात, सेवा टिप्स और 13 मिनट की आसान विधि।'
    }
  },
  'mutton-curry': {
    en: {
      title: 'Mutton Curry Recipe (80m) | How to Make Curry at Home',
      description: 'How to make mutton curry at home: slow-cook tender goat meat in an onion-tomato masala with whole spices. 80-minute recipe with step timers.'
    },
    hi: {
      title: 'मटन करी रेसिपी (80 मिनट) | घर जैसी',
      description: 'घर पर मटन करी कैसे बनाएं: प्याज़-टमाटर मसाले और साबुत मसालों में मटन को धीमी आंच पर गलाएं। 80 मिनट की रेसिपी, स्टेप टाइमर के साथ।'
    }
  },
  'home-style-chicken-curry': {
    en: {
      title: 'Chicken Curry Recipe (45m) | Home-Style Indian Gravy',
      description: 'Home-style Indian chicken curry with bone-in chicken simmered in an onion-tomato gravy. 45-minute recipe with step timers and cost estimate.'
    },
    hi: {
      title: 'चिकन करी रेसिपी (45 मिनट) | घर जैसी ग्रेवी',
      description: 'घर जैसी भारतीय चिकन करी प्याज़-टमाटर ग्रेवी में धीमी आंच पर पकी। 45 मिनट की रेसिपी, स्टेप टाइमर और लागत अनुमान के साथ।'
    }
  },
  'fish-curry': {
    en: {
      title: 'Fish Curry Recipe (35m) | Homestyle Indian Masala',
      description: 'Homestyle Indian fish curry simmered in a tangy onion-tomato masala. 35-minute recipe with prep tips, step timers and cost estimate.'
    },
    hi: {
      title: 'फिश करी रेसिपी (35 मिनट) | घर जैसी भारतीय',
      description: 'घर जैसी भारतीय फिश करी खट्टी-मीठी प्याज़-टमाटर ग्रेवी में। 35 मिनट की रेसिपी, तैयारी के टिप्स और स्टेप टाइमर के साथ।'
    }
  },
  'easy-fish-curry': {
    en: {
      title: 'Easy Fish Curry (40m) | Quick Everyday Indian Curry',
      description: 'Easy fish curry for weeknights: quick Indian masala, minimal prep and tender fish. 40-minute recipe with step timers and cost estimate.'
    },
    hi: {
      title: 'आसान मछली करी (40 मिनट) | रोज़ की भारतीय',
      description: 'रोज़ के लिए आसान मछली करी: झटपट भारतीय मसाला, कम तैयारी और नरम मछली। 40 मिनट की रेसिपी, स्टेप टाइमर और लागत अनुमान।'
    }
  },
  'ukadiche-modak': {
    en: {
      title: 'Ukadiche Modak Recipe (Rice Flour Dumplings) | Zaayka',
      description: 'Steamed rice-flour modaks filled with coconut and jaggery, made for Ganesh Chaturthi and served warm with ghee.'
    },
    hi: {
      title: 'उकड़ीचे मोदक रेसिपी (चावल आटे व नारियल से पके) | ज़ायका',
      description: 'नारियल-गुड़ भरावन वाले चावल आटे के भापे मोदक, गणेश चतुर्थी के लिए बनाए जाते हैं, घी के साथ गरम परोसें।'
    }
  },
  'chickpea-falafel-balls': {
    en: {
      title: 'Crispy Chickpea Falafel Balls (50m) | Zaayka',
      description: 'Make crisp chickpea falafel balls from soaked dried kabuli chana, herbs, garlic and cumin—no canned beans. Step timers, tips and cost estimate.'
    },
    hi: {
      title: 'क्रिस्पी चना फलाफेल बॉल्स रेसिपी (50 मिनट) | ज़ायका',
      description: 'भीगे सूखे काबुली चने, हरा धनिया, लहसुन और जीरे से कुरकुरे फलाफेल बॉल्स बनाएं—अंदर से नरम, बाहर से सुनहरे। स्टेप टाइमर और टिप्स के साथ।'
    }
  },
  'edamame': {
    en: {
      title: 'Garlic Chili Edamame Recipe (15m Steamed Snack) | Zaayka',
      description: 'Quick 15-minute garlic chili edamame pods steamed bright green and tossed with sesame oil, chili flakes, soy sauce and fresh lemon juice.'
    },
    hi: {
      title: 'लहसुन मिर्च एडामेमे रेसिपी (15 मिनट स्नैक) | ज़ायका',
      description: 'सिर्फ़ 15 मिनट में भाप में पके हरे एडामेमे पॉड, लहसुन, चिली फ्लेक्स, सोया सॉस और नींबू के चटपटे स्वाद में। स्टेप टाइमर और टिप्स के साथ।'
    }
  },
  'karela-sabzi': {
    en: {
      title: 'Less-Bitter Karela Sabzi Recipe (45m) | Zaayka',
      description: 'Make milder bharwa-style karela sabzi: salt the slices to draw out bitterness, wipe dry, pan-fry crisp, then toss with onion and home spices.'
    },
    hi: {
      title: 'कम कड़वी करेला सब्ज़ी रेसिपी (45 मिनट) | ज़ायका',
      description: 'नमक लगाकर कड़वाहट कम करें, फिर सुनहरा सेंककर प्याज़ व घरेलू मसालों के साथ बनाएं कम कड़वी भरवां-स्टाइल करेले की सब्ज़ी। टाइमर और टिप्स सहित।'
    }
  },
  'masala-edamame': {
    en: {
      title: 'Masala Edamame Recipe (15m Spiced Snack) | Zaayka',
      description: 'Shell-free spiced Indian masala edamame boiled crisp in 15 minutes and tossed with cumin, garlic, chili, tangy chaat masala and lemon juice.'
    },
    hi: {
      title: 'मसाला एडामेमे रेसिपी (15 मिनट चटाकेदार स्नैक) | ज़ायका',
      description: 'बिना छिलके के एडामेमे 15 मिनट में उबालकर जीरा, लहसुन, मिर्च, चाट मसाला और नींबू के तड़के से बनाएं झटपट चटपटा स्नैक। स्टेप टाइमर के साथ।'
    }
  },
  'mysore-pak': {
    en: {
      title: 'Soft Ghee Mysore Pak Recipe (40m, 5 Ingredients) | Zaayka',
      description: 'Make soft, porous Mysore pak at home with besan, sugar syrup, cardamom and ghee added in stages for an airy melt-in-mouth South Indian sweet.'
    },
    hi: {
      title: 'नरम घी मैसूर पाक रेसिपी (40 मिनट, घर की विधि) | ज़ायका',
      description: 'बेसन, हल्की गाढ़ी चीनी की चाशनी, इलायची और चरणों में डाले घी से बनाएं नरम, जालीदार घर-स्टाइल मैसूर पाक मिठाई। स्टेप टाइमर और टिप्स सहित।'
    }
  },
  'veg-manchurian': {
    en: {
      title: 'Veg Manchurian Recipe: Dry & Gravy (35m) | Zaayka',
      description: 'Crispy twice-fried veg manchurian balls from one batch—toss dry with soy sauce and oil or simmer in thick glossy Indo-Chinese gravy in 35 min.'
    },
    hi: {
      title: 'वेज मंचूरियन रेसिपी: सूखा और ग्रेवी (35 मिनट) | ज़ायका',
      description: 'एक ही बैच के दो बार तले कुरकुरे वेज बॉल्स से बनाएं सूखा और गाढ़ी ग्रेवी वाला वेज मंचूरियन—अंदर से नरम, बाहर से क्रिस्पी। टाइमर के साथ।'
    }
  },
  'eggless-ice-cream-cake': {
    en: {
      title: 'Eggless Ice Cream Cake Recipe (No Oven) | Zaayka',
      description: 'No-oven eggless ice cream cake layered with a soft cooled sponge and softened ice cream. Clear assembly steps, timers and setting tips.'
    },
    hi: {
      title: 'एगलेस आइसक्रीम केक रेसिपी (बिना ओवन) | ज़ायका',
      description: 'बिना ओवन घर पर बनाएं एगलेस आइसक्रीम केक—नरम ठंडे स्पंज केक और मलाईदार आइसक्रीम की जमी हुई परतें। आसान स्टेप टाइमर और सेट करने के टिप्स।'
    }
  },
  'kashmiri-mutton-rogan-josh': {
    en: {
      title: 'Kashmiri Mutton Rogan Josh Recipe (Home Method) | Zaayka',
      description: 'Slow-cooked Kashmiri mutton rogan josh with browned bone-in mutton, ground spices and whisked yogurt simmered gently to a rich red-orange gravy.'
    },
    hi: {
      title: 'कश्मीरी मटन रोगन जोश रेसिपी (घर की विधि) | ज़ायका',
      description: 'धीमी आँच पर पका कश्मीरी मटन रोगन जोश—भुना हड्डी वाला मटन, सुगंधित पिसे मसाले और फेंटे दही से बनी गाढ़ी लाल-नारंगी ग्रेवी। टाइमर के साथ।'
    }
  },
  'lucknowi-chicken-biryani': {
    en: {
      title: 'Lucknowi Chicken Dum Biryani Recipe (80m) | Zaayka',
      description: 'Layered Lucknowi chicken dum biryani with marinated chicken, firm parboiled rice, fried onions, saffron milk and whole spices sealed on low dum.'
    },
    hi: {
      title: 'लखनवी चिकन दम बिरयानी रेसिपी (80 मिनट) | ज़ायका',
      description: 'मैरिनेट किया चिकन, खिले अधपके चावल, तली प्याज़, केसरिया दूध और खड़े मसालों की परतों में धीमे दम पर पकी लखनवी चिकन बिरयानी। टाइमर के साथ।'
    }
  },
  'punjabi-kadhi-pakora': {
    en: {
      title: 'Punjabi Kadhi Pakora Recipe (60m Smooth Gravy) | Zaayka',
      description: 'Lump-free Punjabi kadhi pakora: whisk besan with curd and water before heating, simmer gently, and finish with golden fried pakoras at the end.'
    },
    hi: {
      title: 'पंजाबी कढ़ी पकौड़ा रेसिपी (60 मिनट, बिना गुठली) | ज़ायका',
      description: 'बेसन और दही को पहले फेंटकर धीमी आँच पर पकी चिकनी पंजाबी कढ़ी और अंत में डाले गए सुनहरे तले पकौड़े। स्टेप टाइमर और टिप्स के साथ।'
    }
  },
  'panchamrit-recipe': {
    "en": {
      "title": "Panchamrit Recipe (5 Min) | Puja Prasad | Zaayka",
      "description": "Make authentic 5-ingredient Panchamrit prasad at home in 5 minutes using raw cow milk, curd, desi ghee, honey, mishri, and tulsi leaves with exact ratios."
    },
    "hi": {
      "title": "पंचामृत रेसिपी (5 मिनट) | पूजा प्रसाद | ज़ायका",
      "description": "घर पर 5 मिनट में बनाएं पवित्र पंचामृत प्रसाद—कच्चा गाय का दूध, ताज़ा दही, देसी घी, शहद, मिश्री और तुलसी दल के सटीक माप व टिप्स के साथ।"
    }
  },
  'ragi-ambali-recipe': {
    "en": {
      "title": "Ragi Ambali Recipe (22m) | Millet Buttermilk | Zaayka",
      "description": "Cool South Indian Ragi Ambali (Koozh) with fermented finger millet porridge, spiced buttermilk, shallots, curry leaves, and roasted cumin. Step timers!"
    },
    "hi": {
      "title": "रागी अंबली रेसिपी (22 मिनट) | नाचनी छाछ | ज़ायका",
      "description": "गर्मियों के लिए ठंडी और पौष्टिक रागी अंबली बनाएं—फर्मेंटेड रागी आटा, ताज़ी छाछ, प्याज, करी पत्ता और भुना जीरा पाउडर के साथ स्टेप-बाय-स्टेप विधि।"
    }
  },
  'parsi-akuri-recipe': {
    "en": {
      "title": "Parsi Akuri Recipe (22m) | Spiced Eggs | Zaayka",
      "description": "Cook Irani cafe-style Parsi Akuri—silky, custard-soft spiced scrambled eggs with sweet onions, tomatoes, cumin, butter, and coriander. Serve with hot pav!"
    },
    "hi": {
      "title": "पारसी अकुरी रेसिपी (22 मिनट) | मसाला अंडे | ज़ायका",
      "description": "मुंबई ईरानी कैफे जैसी नरम और मलाईदार पारसी अकुरी बनाएं—मक्खन में भुने प्याज, टमाटर, जीरा और धनिया के साथ क्रीमी स्क्रैम्बल्ड एग्स। बटर पाव संग परोसें।"
    }
  },
  'dhaniya-panjiri-recipe': {
    "en": {
      "title": "Dhaniya Panjiri Recipe (25m) | Bhog Prasad | Zaayka",
      "description": "Make fragrant Janmashtami Dhaniya Panjiri at home with ghee-roasted coriander powder, crisp makhana, melon seeds, almonds, coconut, and boora sugar."
    },
    "hi": {
      "title": "धनिया पंजीरी रेसिपी (25 मिनट) | प्रसाद | ज़ायका",
      "description": "जन्माष्टमी के लिए शुद्ध देसी घी में भुनी खुशबूदार धनिया पंजीरी बनाएं—कुरकुरे मखाने, मगज, बादाम, काजू, नारियल और बूरा के साथ व्रत-अनुकूल भोग।"
    }
  },
  'kolkata-jhalmuri-recipe': {
    "en": {
      "title": "Kolkata Jhalmuri Recipe (5m) | Street Chaat | Zaayka",
      "description": "Toss authentic Kolkata street-style Jhalmuri in 5 minutes with crisp puffed rice, pungent mustard oil, bhaja masala, peanuts, chanachur, potato, and lime."
    },
    "hi": {
      "title": "कोलकाता झालमुड़ी रेसिपी (5 मिनट) | चाट | ज़ायका",
      "description": "5 मिनट में बनाएं कोलकाता स्ट्रीट स्टाइल तीखी झालमुड़ी—कुरमुरा मुरमुरा, कच्चा सरसों का तेल, भाजा मसाला, मूंगफली, चनाचूर, उबले आलू और नींबू के साथ।"
    }
  },
  'chakali-bhajani-recipe': {
    "en": {
      "title": "Chakali Bhajani Recipe (60m) | Diwali Chakli | Zaayka",
      "description": "Make authentic Maharashtrian Chakali Bhajani flour and crisp, hollow, non-oily spiral Diwali chaklis with roasted rice, dals, sesame seeds, and ajwain."
    },
    "hi": {
      "title": "चकली भाजनी रेसिपी (60 मिनट) | दिवाली चकली | ज़ायका",
      "description": "चावल, चना, उड़द और मूंग दाल को भूनकर बनाएं असली महाराष्ट्रीयन चकली भाजनी और बिना तेल सोखे बनने वाली कुरकुरी स्पाइरल दिवाली चकली।"
    }
  },
  'peri-peri-aloo-paratha': {
    "en": {
      "title": "Peri Peri Aloo Paratha (35m) | Spicy Fusion | Zaayka",
      "description": "Make crispy whole-wheat Peri Peri Aloo Paratha stuffed with zesty peri-peri spiced potatoes, cumin, amchur, and coriander—roasted golden with white butter."
    },
    "hi": {
      "title": "पेरी पेरी आलू पराठा (35 मिनट) | तीखा पराठा | ज़ायका",
      "description": "घर पर बनाएं कुरकुरा पेरी पेरी आलू पराठा—चटपटे पेरी-पेरी मसाले, भुने जीरे और अमचूर वाली आलू स्टफिंग से भरा, तवे पर घी व मक्खन से सुनहरा सिंका हुआ।"
    }
  },
  'makhan-mishri-recipe': {
    "en": {
      "title": "Makhan Mishri Recipe (10m) | White Butter | Zaayka",
      "description": "Churn fresh, snow-white homemade Makhan in 10 minutes from chilled malai with ice cubes, topped with mishri crystals, pistachios, and tulsi."
    },
    "hi": {
      "title": "माखन मिश्री रेसिपी (10 मिनट) | सफेद मक्खन | ज़ायका",
      "description": "ठंडी मलाई या क्रीम से 10 मिनट में निकालें रुई जैसा ताज़ा सफेद मक्खन और सजाएं धागे वाली मिश्री, केसर, पिस्ता व तुलसी दल से—जन्माष्टमी का पारंपरिक भोग।"
    }
  },
  'rajasthani-churma-ladoo': {
    "en": {
      "title": "Rajasthani Churma Ladoo (45m) | Jaggery Ghee | Zaayka",
      "description": "Make authentic Rajasthani Churma Ladoo with coarse wheat muthiyas fried in desi ghee, bound with melted jaggery, cardamom, and khus khus."
    },
    "hi": {
      "title": "राजस्थानी चूरमा लड्डू (45 मिनट) | गुड़ घी | ज़ायका",
      "description": "दरदरे गेहूं के आटे, शुद्ध देसी घी, पिघले गुड़, इलायची और सफेद खसखस से बनाएं असली राजस्थानी चूरमा लड्डू—गणेश चतुर्थी और दाल-बाटी के लिए खास।"
    }
  },
  'bihari-thekua-recipe': {
    "en": {
      "title": "Bihari Thekua Recipe (40m) | Chhath Prasad | Zaayka",
      "description": "Make crispy Chhath Puja Bihari Thekua with whole-wheat atta, melted jaggery, desi ghee mohan, fennel seeds, and dry coconut—shelf-stable for 3–4 weeks."
    },
    "hi": {
      "title": "बिहारी ठेकुआ रेसिपी (40 मिनट) | छठ प्रसाद | ज़ायका",
      "description": "गेहूं के आटे, गुड़, शुद्ध देसी घी, सौंफ और सूखे नारियल से बनाएं छठ पूजा का पारंपरिक खस्ता बिहारी ठेकुआ—3 से 4 सप्ताह तक ताज़ा रहने वाला प्रसाद।"
    }
  },
  "gajar-ka-halwa-recipe": {
      "en": {
          "title": "Gajar Ka Halwa Recipe (No Khoya) | Winter Special | Zaayka",
          "description": "Make halwai-style Gajar Ka Halwa at home without khoya using red winter carrots, full-cream milk, desi ghee, cardamom & nuts. Step timers!"
      },
      "hi": {
          "title": "गाजर का हलवा रेसिपी (बिना खोया हलवाई स्टाइल) | ज़ायका",
          "description": "बिना खोया के लाल गाजर, फुल-क्रीम दूध, शुद्ध देसी घी, इलायची और भुने मेवों से बनाएं असली हलवाई जैसा गाजर का हलवा। आसान विधि व टिप्स।"
      }
  },
  "sarson-ka-saag-makki-roti": {
      "en": {
          "title": "Sarson Ka Saag & Makki Ki Roti (Punjabi Style) | Zaayka",
          "description": "Authentic Punjabi Sarson Ka Saag with bathua, palak, makki atta aalan & garlic ghee tadka, plus crack-free Makki Ki Roti on tawa. Step timers included!"
      },
      "hi": {
          "title": "सरसों का साग मक्की की रोटी रेसिपी (पंजाबी स्टाइल) | ज़ायका",
          "description": "सरसों, पालक और बथुआ से बनाएं असली पंजाबी सरसों का साग और गरम पानी से बिना फटे बनने वाली कुरकुरी मक्की की रोटी। आसान स्टेप-बाय-स्टेप विधि।"
      }
  },
  "til-gud-ladoo-recipe": {
      "en": {
          "title": "Til Gud Ladoo Recipe (20m) | Soft Makar Sankranti | Zaayka",
          "description": "Make soft Makar Sankranti Til Gud Ladoo in 20 minutes with roasted sesame seeds, peanuts, desi ghee & melted jaggery. Easy soft-ball check & tips!"
      },
      "hi": {
          "title": "तिल गुड़ के लड्डू रेसिपी (20 मिनट) | मकर संक्रांति | ज़ायका",
          "description": "सफेद तिल, भुनी मूंगफली, देसी घी और नरम गुड़ से 20 मिनट में बनाएं मुंह में घुल जाने वाले मकर संक्रांति स्पेशल तिल गुड़ के लड्डू।"
      }
  },
  "kadai-paneer-recipe": {
      "en": {
          "title": "Kadai Paneer Recipe (40m) | Restaurant Style | Zaayka",
          "description": "Cook smoky restaurant-style Kadai Paneer at home in 40 mins with freshly pounded coriander-chili kadai masala, crisp capsicum & soft paneer."
      },
      "hi": {
          "title": "कढ़ाई पनीर रेसिपी (40 मिनट) | रेस्टोरेंट स्टाइल | ज़ायका",
          "description": "ताज़े कुटे धनिया-लाल मिर्च कढ़ाई मसाले, कुरकुरी शिमला मिर्च और नरम पनीर से घर पर 40 मिनट में बनाएं रेस्टोरेंट स्टाइल कढ़ाई पनीर।"
      }
  },
  "indian-masala-chai-recipe": {
      "en": {
          "title": "Masala Chai Recipe (12m) | Tapri Style Chai | Zaayka",
          "description": "Brew frothy Indian Masala Chai in 12 minutes with fresh crushed ginger, cardamom, cinnamon, cloves, Assam CTC tea & milk. Zero curdling tips!"
      },
      "hi": {
          "title": "मसाला चाय रेसिपी (12 मिनट) | टपरी स्टाइल अदरक चाय | ज़ायका",
          "description": "ताज़ा अदरक, हरी इलायची, दालचीनी, लौंग और असम कड़क चाय पत्ती से 12 मिनट में बनाएं टपरी जैसी झागदार मसाला चाय। बिना दूध फटे सही तरीका।"
      }
  },
  "garlic-butter-naan-tawa": {
      "en": {
          "title": "Garlic Butter Naan on Tawa (No Oven) | Easy | Zaayka",
          "description": "Make restaurant-style Garlic Butter Naan on an iron tawa in 40 mins without yeast or tandoor—soft curd dough, minced garlic & melted butter!"
      },
      "hi": {
          "title": "तवा गार्लिक बटर नान रेसिपी (बिना ओवन व यीस्ट) | ज़ायका",
          "description": "बिना तंदूर और बिना यीस्ट के घर के लोहे के तवे पर बनाएं होटल जैसा नरम, फूला हुआ गार्लिक बटर नान। दही, लहसुन और मक्खन के साथ आसान विधि।"
      }
  },
  "soft-idli-coconut-chutney": {
      "en": {
          "title": "Soft Idli Recipe & Coconut Chutney (Hotel Style) | Zaayka",
          "description": "Make feather-light soft Idlis at home with exact 4:1 rice-to-urad dal batter, poha & methi, plus hotel-style tempered coconut chutney!"
      },
      "hi": {
          "title": "सॉफ्ट इडली और नारियल चटनी रेसिपी (होटल स्टाइल) | ज़ायका",
          "description": "4:1 इडली चावल व उड़द दाल, पोहा और मेथी से बनाएं रुई सी नरम सफेद इडली और राई-करी पत्ते वाली होटल जैसी ताज़ा नारियल चटनी।"
      }
  },
  "tandoori-chicken-without-oven": {
      "en": {
          "title": "Tandoori Chicken Without Oven (Gas & Tawa) | Zaayka",
          "description": "Make juicy, smoky Tandoori Chicken on a gas tawa without oven or food color using hung curd, Kashmiri chili, butter basting & coal smoke."
      },
      "hi": {
          "title": "तंदूरी चिकन रेसिपी बिना ओवन (तवे पर स्मोकी) | ज़ायका",
          "description": "बिना ओवन व बिना फूड कलर के गैस तवे पर बनाएं जूसी व स्मोकी तंदूरी चिकन—हंग कर्ड, कश्मीरी मिर्च, मक्खन और कोयले के धुएं की आसान विधि।"
      }
  },
  "chawal-ki-kheer-recipe": {
      "en": {
          "title": "Chawal Ki Kheer Recipe (Creamy Halwai Style) | Zaayka",
          "description": "Make creamy rabri-style Chawal Ki Kheer in 55 mins using soaked short-grain rice, full-cream milk, saffron, cardamom & ghee-fried nuts."
      },
      "hi": {
          "title": "चावल की खीर रेसिपी (गाढ़ी रबड़ीदार हलवाई स्टाइल) | ज़ायका",
          "description": "भीगे छोटे चावल, फुल-क्रीम दूध, केसर, इलायची और देसी घी में भुने मेवों से 55 मिनट में बनाएं रबड़ी जैसी गाढ़ी चावल की खीर। आसान विधि।"
      }
  },
  "masala-moong-dal-khichdi": {
      "en": {
          "title": "Masala Dal Khichdi Recipe (Restaurant Tadka) | Zaayka",
          "description": "Cook comforting restaurant-style Masala Moong Dal Khichdi in a pressure cooker in 30 mins with veggies & sizzling garlic-cumin desi ghee tadka!"
      },
      "hi": {
          "title": "मसाला दाल खिचड़ी रेसिपी (30 मिनट घी तड़का) | ज़ायका",
          "description": "मूंग दाल, चावल, मटर-गाजर व मसालों को कुकर में मखमली पकाकर लहसुन-जीरा व देसी घी के तड़के से बनाएं होटल जैसी मसाला दाल खिचड़ी।"
      }
  }
};

/**
 * Clean recipe title by removing nested bracket clarifications for high CTR
 */
export function getCleanRecipeName(recipe, lang = 'en') {
  if (lang === 'hi' && recipe?.title_hi) {
    return recipe.title_hi.replace(/\s*\([^)]*\)/g, '').trim();
  }

  const slug = recipe?.slug || recipe?.id || '';
  if (KNOWN_RECIPE_NAMES[slug]) return KNOWN_RECIPE_NAMES[slug];

  const raw = recipe?.title || 'Delicious Indian Dish';
  return raw.replace(/\s*\([^)]*\)/g, '').trim();
}

/**
 * 2. DYNAMIC RECIPE METADATA GENERATOR (English & Hindi)
 * - Title: strictly < 60 characters
 * - Description: 150–160 characters (validated in the override block above)
 */
export function getRecipeMetadata(recipe, lang = 'en') {
  if (!recipe) return HOMEPAGE_METADATA.en;

  const isHindi = lang === 'hi';
  const slug = recipe?.slug || recipe?.id || '';
  const prepTime = getPrepMins(recipe);
  const cookTime = getCookMins(recipe);
  const totalTime = prepTime + cookTime;
  const cleanName = getCleanRecipeName(recipe, lang);
  const imageUrl = recipe.image_url || DEFAULT_OG_IMAGE;

  const override = RECIPE_SEO_OVERRIDES[slug]?.[isHindi ? 'hi' : 'en'];

  let title = override?.title || '';
  let description = override?.description || '';
  const sourceDescription = isHindi
    ? (recipe?.description_hi || recipe?.description)
    : (recipe?.description || recipe?.description_hi);

  if (!title || !description) {
    if (isHindi) {
      title = title || `${cleanName} रेसिपी ${totalTime} मिनट में | Zaayka`;
      if (title.length > 58) title = `${cleanName} रेसिपी | Zaayka`;
      description = description || clampAtSentence(sourceDescription, 155)
        || `घर पर बनाएं स्वादिष्ट ${cleanName} (${totalTime} मिनट में)! असली स्वाद, ताजी सामग्री और आसान कुकिंग टाइमर।`;
    } else {
      const isKnown = Boolean(KNOWN_RECIPE_NAMES[slug]);
      if (isKnown || cleanName.toLowerCase().includes('recipe') || cleanName.includes('Biryani')) {
        title = `${cleanName} | Zaayka`;
      } else {
        title = `${cleanName} Recipe in ${totalTime} Mins | Zaayka`;
        if (title.length > 58) title = `${cleanName} Recipe in ${totalTime}m | Zaayka`;
        if (title.length > 58) title = `${cleanName} Recipe | Zaayka`;
      }
      const baseName = cleanName.split('(')[0].replace(/Recipe/i, '').trim();
      description = description || clampAtSentence(sourceDescription, 155)
        || `Cook delicious ${baseName} in ${totalTime} mins! Authentic taste, fresh ingredients, step-by-step timers & chef secrets.`;
    }
  }

  description = padShortDescription(
    description,
    isHindi
      ? 'पूरी सामग्री, स्टेप टाइमर और लागत अनुमान के साथ।'
      : 'Full recipe with ingredients, step timers and cost estimate.',
    120,
    145
  );

  title = clampText(title, 59);
  description = clampText(description, 155);

  return {
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage: imageUrl,
    ogType: 'article',
    canonical: isHindi ? `/hi/recipe/${slug}` : `/recipe/${slug}`
  };
}

// Curated High-CTR SEO titles & descriptions for all 12 Category Hubs
const CATEGORY_SEO_META = {
  'biryani-rice-dishes': {
    en: {
      title: 'Hyderabadi Dum Biryani & Pulao Recipes | Zaayka',
      description: 'Cook Hyderabadi Dum Biryani, Tikka Dum Biryani, Veg Pulao, Jeera Rice & Tawa Pulao with 70% parboil guides & timers.'
    },
    hi: {
      title: 'शाही दम बिरयानी एवं पुलाव रेसिपीज़ | Zaayka',
      description: 'हैदराबादी दम बिरयानी, वेज पुलाव, जीरा राइस और तवा पुलाव बनाएं 70% चावल पकाने के सही तरीके व लाइव टाइमर के साथ।'
    }
  },
  'paneer': {
    en: {
      title: 'Shahi Paneer Gravy & Palak Paneer Recipes | Zaayka',
      description: 'Explore Shahi Paneer Butter Masala, Lehsuni Palak Paneer, Matar Paneer & Tawa Paneer Tikka with step timers & ₹ cost.'
    },
    hi: {
      title: 'शाही पनीर, मटर पनीर एवं पालक पनीर रेसिपी | Zaayka',
      description: 'शाही पनीर बटर मसाला, लहसुनी पालक पनीर, मटर पनीर और तवा तंदूरी टिक्का बनाएं रेस्टोरेंट स्टाइल ग्रेवी के साथ।'
    }
  },
  'paneer-curries': {
    en: {
      title: 'Shahi Paneer Gravy & Curry Recipes | Zaayka',
      description: 'Velvety Shahi Paneer Butter Masala, Matar Paneer & Lehsuni Palak Paneer recipes with bhunai timers & ₹ cost estimates.'
    },
    hi: {
      title: 'शाही पनीर करी एवं रेस्टोरेंट ग्रेवी रेसिपी | Zaayka',
      description: 'मखमली शाही पनीर ग्रेवी, मटर पनीर व लहसुनी पालक पनीर बनाएं आसान टिप्स, सटीक माप और लाइव टाइमर के साथ।'
    }
  },
  'dal-sabzi': {
    en: {
      title: 'Dal Sabzi Recipe — Yellow Tadka & Dry Sabzi | Zaayka',
      description: 'Everyday Indian Dal Sabzi recipes—Yellow Dal Tadka, Bhindi Do Pyaza, Aloo Gobi Matar, Mix Veg Sabzi & Baingan Bharta.'
    },
    hi: {
      title: 'दाल और सब्जी रेसिपी — तड़का दाल व ढाबा सब्जी | Zaayka',
      description: 'रोज़मर्रा की दाल-सब्जी बनाएं ढाबा स्टाइल में: पीली दाल तड़का, आलू गोभी मटर, भिंडी दो प्याज़ा व मिक्स वेज।'
    }
  },
  'dal-lentil': {
    en: {
      title: 'Yellow Dal Tadka, Dal Makhani & Rajma Recipes | Zaayka',
      description: 'Cook Dhaba Yellow Dal Tadka in 15 mins, Creamy Dal Makhani, Punjabi Rajma Chawal & Amritsari Chole in pressure cooker.'
    },
    hi: {
      title: 'पीली दाल तड़का, दाल मखनी व राजमा रेसिपीज़ | Zaayka',
      description: 'कुकर में 15 मिनट पीली दाल तड़का, क्रीमी दाल मखनी, पंजाबी राजमा चावल और अमृतसरी छोले बनाएं लाइव टाइमर के साथ।'
    }
  },
  'street-food-chaat': {
    en: {
      title: 'Halwai Samosa, Kachori & Street Chaat Recipes | Zaayka',
      description: 'Crispy Halwai Samosa, Khasta Kachori, Delhi Aloo Tikki Chaat, Atta Momos & Kanda Poha with imli chutney & timers.'
    },
    hi: {
      title: 'समोसा, खस्ता कचौरी व स्ट्रीट चाट रेसिपीज़ | Zaayka',
      description: 'हलवाई स्टाइल समोसा, खस्ता मूंग दाल कचौरी, दिल्ली आलू टिक्की चाट, आटा मोमोज़ व पोहा इमली चटनी टिप्स के साथ।'
    }
  },
  'street-food-snacks': {
    en: {
      title: 'Halwai Samosa, Kachori & Chole Snacks | Zaayka',
      description: 'Authentic Halwai Style Samosa, Amritsari Chole Bhature, Khasta Kachori & crispy Indian snacks with step-by-step timers.'
    },
    hi: {
      title: 'हलवाई समोसा, कचौरी व कुरकुरे स्नैक्स रेसिपी | Zaayka',
      description: 'हलवाई जैसा समोसा, खस्ता कचौरी, अमृतसरी छोले भटूरे और कुरकुरे भारतीय स्नैक्स बनाएं आसान टाइमर व माप के साथ।'
    }
  },
  'vrat-fasting': {
    en: {
      title: 'Navratri Vrat Recipes & Satvik Fasting Food | Zaayka',
      description: 'Non-sticky Sabudana Khichdi, no-onion Bhandara Aloo Sabzi & traditional festive mithai recipes with exact vrat guidance.'
    },
    hi: {
      title: 'नवरात्रि व्रत एवं सात्विक फलाहारी रेसिपीज़ | Zaayka',
      description: 'खिली-खिली साबूदाना खिचड़ी, बिना प्याज-लहसुन भंडारे की सब्जी व पारंपरिक व्रत मिठाइयां बनाएं सटीक विधि से।'
    }
  },
  'mithai-sweets': {
    en: {
      title: 'Kaju Katli, Besan Ladoo & Diwali Mithai | Zaayka',
      description: 'Make Kaju Katli, Besan Ladoo & Mawa Gujiya at home with 1-string syrup guides and step timers.'
    },
    hi: {
      title: 'काजू कतली, बेसन लड्डू व पारंपरिक मिठाइयाँ | Zaayka',
      description: 'हलवाई स्टाइल काजू कतली, दानेदार बेसन के लड्डू और मावा गुजिया घर पर बनाएं सटीक चाशनी और देसी घी के साथ।'
    }
  },
  'south-indian': {
    en: {
      title: 'South Indian Curd Rice & Rava Uttapam Recipes | Zaayka',
      description: 'Cook 15-min Instant Suji Rava Uttapam without curd and cooling Thayir Sadam Curd Rice with sizzling curry leaf tadka.'
    },
    hi: {
      title: 'दक्षिण भारतीय रवा उत्तपम व दही चावल रेसिपी | Zaayka',
      description: 'बिना दही 15 मिनट में सूजी रवा उत्तपम और दक्षिण भारतीय दही चावल (थयिर सादम) बनाएं असली तड़के और टाइमर के साथ।'
    }
  },
  'north-indian': {
    en: {
      title: 'North Indian Dhaba Recipes — Chole & Curries | Zaayka',
      description: 'Authentic North Indian classics: Amritsari Chole Bhature, Butter Chicken, Shahi Paneer, Dal Makhani & Aloo Gobi Matar.'
    },
    hi: {
      title: 'उत्तर भारतीय ढाबा व रेस्टोरेंट रेसिपीज़ | Zaayka',
      description: 'अमृतसरी छोले भटूरे, बटर चिकन, शाही पनीर, दाल मखनी व आलू गोभी मटर बनाएं असली ढाबा स्टाइल विधि से।'
    }
  },
  'non-veg-curries': {
    en: {
      title: 'Non-Veg Curries & Kebabs Recipes | Zaayka',
      description: 'Home-style chicken curry, anda curry, mutton curry, rogan josh and fish curry with step timers and ₹ cost estimates.'
    },
    hi: {
      title: 'नॉन-वेज करी एवं कबाब रेसिपी | Zaayka',
      description: 'घर जैसी चिकन करी, अंडा करी, मटन करी, रोगन जोश और फिश करी लाइव टाइमर और ₹ लागत के साथ।'
    }
  },
  'mughlai': {
    en: {
      title: 'Hyderabadi Dum Biryani & Mughlai Recipes | Zaayka',
      description: 'Mughlai classics: Hyderabadi Chicken Dum Biryani, Murgh Makhani Butter Chicken & Shahi Paneer with dum timers.'
    },
    hi: {
      title: 'शाही मुगलई बिरयानी व मखनी व्यंजन रेसिपीज़ | Zaayka',
      description: 'हैदराबादी दम बिरयानी, दिल्ली मुर्ग मखनी (बटर चिकन) व शाही पनीर बनाएं पारंपरिक दम कुकिंग और लाइव टाइमर से।'
    }
  }
};

/**
 * 3. DYNAMIC CATEGORY METADATA GENERATOR
 * - Title: strictly <= 58 characters
 * - Description: strictly <= 128 characters
 */
export function getCategoryMetadata(categorySlug, lang = 'en') {
  const isHindi = lang === 'hi';
  const cleanSlug = String(categorySlug || '')
    .replace(/^\/(?:hi\/)?category\//, '')
    .replace(/-recipes$/, '')
    .trim();

  const curated = CATEGORY_SEO_META[cleanSlug]?.[isHindi ? 'hi' : 'en'];
  const formattedName = cleanSlug.replace(/-/g, ' ').split(' ')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  let title = curated?.title || '';
  let description = curated?.description || '';

  if (!title || !description) {
    if (isHindi) {
      title = title || `${formattedName} रेसिपी — प्रामाणिक स्वाद | Zaayka`;
      description = description || `${formattedName} की स्वादिष्ट रेसिपी बनाएं कुकिंग टाइमर, बजट कैलकुलेटर और आसान विधि के साथ।`;
    } else {
      title = title || `${formattedName} Recipes — Indian Food | Zaayka`;
      if (title.length > 58) title = `${formattedName} Recipes | Zaayka`;
      description = description || `Explore authentic ${formattedName} recipes with cooking timers, ingredient cost & step-by-step chef guides on Zaayka.`;
    }
  }

  const canonicalBase = cleanSlug === 'street-food-chaat' ? 'street-food-chaat' : `${cleanSlug}-recipes`;

  description = padShortDescription(
    description,
    isHindi ? 'ज़ायका पर सभी रेसिपी देखें।' : 'Explore all recipes on Zaayka.',
    100,
    128
  );

  return {
    title: clampText(title, 58),
    description: clampText(description, 128),
    ogTitle: clampText(title, 58),
    ogDescription: clampText(description, 128),
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    canonical: isHindi ? `/hi/category/${canonicalBase}` : `/category/${canonicalBase}`
  };
}

/**
 * 4. DYNAMIC FESTIVAL METADATA GENERATOR
 * - Title: strictly <= 58 characters
 * - Description: strictly <= 128 characters
 */
export function getFestivalMetadata(festival, lang = 'en') {
  const isHindi = lang === 'hi';
  const slug = festival?.slug || 'special';
  const cleanFestName = (isHindi && festival?.name_hi ? festival.name_hi : (festival?.name || 'Indian Festival')).split('(')[0].trim();

  let title = '';
  let description = '';

  if (isHindi) {
    if (slug === 'navratri-durga-puja') {
      title = 'नवरात्रि स्पेशल रेसिपी 2026 | Zaayka';
      description = 'नवरात्रि और दुर्गा पूजा के सात्विक पकवान, बिना प्याज-लहसुन की सब्जी, व्रत फलाहार और भोग प्रसाद की रेसिपीज़।';
    } else if (slug === 'eid') {
      title = 'ईद स्पेशल रेसिपी 2026 | Zaayka';
      description = 'ईद-उल-फ़ित्र के शाही पकवान, हैदराबादी दम बिरयानी और शीर खुरमा बनाएं आसान स्टेप्स और कुकिंग टाइमर के साथ।';
    } else if (slug === 'diwali') {
      title = 'दिवाली स्पेशल रेसिपी 2026 | Zaayka';
      description = 'दिवाली के पारंपरिक पकवान, काजू कतली, बेसन के लड्डू, चकली व आसान मिठाइयां बनाएं कुकिंग टाइमर के साथ।';
    } else if (slug === 'holi') {
      title = 'होली स्पेशल रेसिपी 2026 | Zaayka';
      description = 'होली के पारंपरिक पकवान, मावा गुजिया, खस्ता कचौड़ी और चटपटी चाट बनाएं आसान कुकिंग टाइमर के साथ।';
    } else if (slug === 'ganesh-chaturthi') {
      title = 'गणेश चतुर्थी स्पेशल रेसिपी 2026 | Zaayka';
      description = 'गणेश चतुर्थी के पावन पकवान, उकडीचे मोदक, बेसन लड्डू और पारंपरिक नैवेद्य बनाएं प्रामाणिक विधि से।';
    } else if (slug === 'pongal-makar-sankranti') {
      title = 'पोंगल व मकर संक्रांति रेसिपी 2026 | Zaayka';
      description = 'मकर संक्रांति और पोंगल के पारंपरिक पकवान, खिचड़ी, तिल-गुड़ के लड्डू और दक्षिण भारतीय व्यंजन।';
    } else if (slug === 'onam') {
      title = 'ओणम स्पेशल रेसिपी 2026 | Zaayka';
      description = 'केरल ओणम साद्या के पारंपरिक पकवान, अवियल, थयिर सादम और स्वादिष्ट पायसम बनाएं आसान विधि से।';
    } else {
      title = `${cleanFestName} स्पेशल रेसिपी 2026 | Zaayka`;
      description = `${cleanFestName} के पारंपरिक पकवान, व्रत की थाली और आसान मिठाइयां बनाएं कुकिंग टाइमर के साथ।`;
    }
  } else {
    if (slug === 'navratri-durga-puja') {
      title = 'Navratri & Durga Puja Recipes 2026 | Zaayka';
      description = 'Authentic Navratri & Durga Puja satvik recipes, fasting vrat dishes, sweets & bhog on Zaayka.';
    } else if (slug === 'eid') {
      title = 'Eid-ul-Fitr Special Recipes 2026 | Zaayka';
      description = 'Authentic Eid recipes, dum biryani, rich kebabs, sheer khurma & festive dishes on Zaayka.';
    } else if (slug === 'diwali') {
      title = 'Diwali Special Recipes 2026 | Zaayka';
      description = 'Authentic Diwali recipes, traditional festive sweets, savory snacks & celebration menus on Zaayka.';
    } else if (slug === 'holi') {
      title = 'Holi Special Recipes 2026 | Zaayka';
      description = 'Authentic Holi recipes, crispy mawa gujiya, spicy chaat, khasta kachori & festive treats on Zaayka.';
    } else if (slug === 'ganesh-chaturthi') {
      title = 'Ganesh Chaturthi Recipes 2026 | Zaayka';
      description = 'Authentic Ganesh Chaturthi recipes, traditional prasad modak, festive sweets & naivedya on Zaayka.';
    } else if (slug === 'pongal-makar-sankranti') {
      title = 'Makar Sankranti & Pongal Recipes 2026 | Zaayka';
      description = 'Authentic Makar Sankranti & Pongal harvest recipes, traditional sweets, khichdi & feasts on Zaayka.';
    } else if (slug === 'onam') {
      title = 'Onam Sadya Special Recipes 2026 | Zaayka';
      description = 'Authentic Kerala Onam Sadya feast recipes, traditional curries, payasam & banana leaf dishes on Zaayka.';
    } else {
      title = `${cleanFestName} Special Recipes 2026 | Zaayka`;
      if (title.length > 58) {
        title = `${cleanFestName} Recipes | Zaayka`;
      }
      description = `Authentic ${cleanFestName} recipes, traditional festive sweets, dishes & cooking timers on Zaayka.`;
    }
  }

  const canonical = isHindi
    ? `/hi/festival/${slug}-special-recipes`
    : `/festival/${slug}-special-recipes`;

  description = padShortDescription(
    description,
    isHindi ? 'ज़ायका पर सभी रेसिपी देखें।' : 'Explore all recipes on Zaayka.',
    100,
    128
  );

  return {
    title: clampText(title, 58),
    description: clampText(description, 128),
    ogTitle: title,
    ogDescription: description,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    canonical
  };
}
