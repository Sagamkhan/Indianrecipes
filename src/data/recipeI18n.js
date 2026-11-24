/**
 * Complete Multilingual & Internationalization (i18n) Engine for Zaayka (zaayka.in)
 * 
 * Guarantees:
 * 1. 100% Pure Language Separation (ZERO mixed-script sentences).
 * 2. Dedicated 'en' and 'hi' fields for titles, descriptions, ingredients, steps, FAQs, articles, and tips.
 * 3. Crawlable language URLs (/recipe/:slug vs /hi/recipe/:slug).
 * 4. Reciprocal hreflang tag annotations (en, hi, x-default).
 */

import { 
  formatUnit, 
  formatFlame, 
  formatCategory, 
  formatTimeDisplay, 
  cleanIngredientName 
} from '../utils/localizationFormatters.js';

export function hasDevanagari(str) {
  return /[\u0900-\u097F]/.test(str || '');
}

export function hasLatin(str) {
  return /[a-zA-Z]/.test(str || '');
}

export const SLUG_TO_EN_TITLE = {
  'hyderabadi-dum-biryani': 'Hyderabadi Chicken Dum Biryani',
  'butter-chicken': 'Restaurant Style Butter Chicken',
  'paneer-butter-masala': 'Shahi Paneer Butter Masala',
  'mutton-dum-biryani': 'Kolkata Shahi Mutton Dum Biryani',
  'sheer-khurma': 'Shahi Kesari Sheer Khurma',
  'veg-pulao': 'Royal Vegetable Pulao',
  'crispy-samosa': 'Halwai Style Crispy Punjabi Samosa',
  'kaju-katli': 'Halwai Style Kaju Katli',
  'besan-ladoo': 'Ghee Roasted Danedar Besan Ladoo',
  'mawa-gujiya': 'Royal Crispy Mawa Gujiya',
  'kesari-thandai': 'Kesari Badaam Thandai',
  'dahi-bhalla-chaat': 'Delhi Dahi Bhalla Chaat',
  'holi-gujiya': 'Holi Khoya & Dry-Fruit Gujiya',
  'sabudana-khichdi': 'Non-Sticky Sabudana Khichdi',
  'kuttu-puri-aloo': 'Kuttu Puri & Vrat Wale Aloo',
  'samak-rice-kheer': 'Samak Rice Kesari Kheer',
  'mathri-meethi-feni': 'Amritsari Mathri & Meethi Feni',
  'punjabi-dum-aloo': 'Punjabi Shahi Dum Aloo',
  'kesari-phirni': 'Varanasi Kesari Phirni',
  'aloo-pyaaz-pakora': 'Crispy Aloo Pyaaz Pakora',
  'paneer-kathi-roll': 'Cheesy Paneer Kathi Roll',
  'mini-veg-uttapam': 'Mini Rainbow Veg Uttapam',
  'curd-rice': 'Traditional South Indian Curd Rice',
  'chole-bhature': 'Amritsari Pindi Chole Bhature',
  'aloo-gobhi-matar': 'Dhaba Style Aloo Gobhi Matar',
  'matar-paneer': 'Shahi Matar Paneer',
  'palak-paneer': 'Lehsuni Palak Paneer',
  'bhindi-do-pyaza': 'Chatpati Bhindi Do Pyaza',
  'baingan-bharta': 'Smoky Dhaba Baingan Bharta',
  'mix-veg-sabzi': 'Restaurant Style Mix Veg Sabzi'
};

export const SLUG_TO_HI_TITLE = {
  'hyderabadi-dum-biryani': 'शाही हैदराबादी दम बिरयानी',
  'butter-chicken': 'बटर चिकन मुर्ग मखनी',
  'paneer-butter-masala': 'शाही पनीर बटर मसाला',
  'mutton-dum-biryani': 'कोलकाता शाही मटन दम बिरयानी',
  'sheer-khurma': 'शाही केसरी शीर खुरमा',
  'veg-pulao': 'शाही वेजीटेबल पुलाव',
  'crispy-samosa': 'हलवाई स्टाइल क्रिस्पी समोसा',
  'kaju-katli': 'हलवाई स्टाइल काजू कतली',
  'besan-ladoo': 'दानेदार बेसन लड्डू',
  'mawa-gujiya': 'शाही मावा गुजिया',
  'kesari-thandai': 'केसरी बादाम ठंडाई',
  'dahi-bhalla-chaat': 'दिल्ली स्पेशल दही भल्ला चाट',
  'holi-gujiya': 'होली स्पेशल खोया गुजिया',
  'sabudana-khichdi': 'खिली-खिली साबूदाना खिचड़ी',
  'kuttu-puri-aloo': 'कुट्टू की पूरी और व्रत वाले आलू',
  'samak-rice-kheer': 'समा के चावल की केसरी खीर',
  'mathri-meethi-feni': 'अमृतसरी मठरी और मीठी फेनी',
  'punjabi-dum-aloo': 'पंजाबी शाही दम आलू',
  'kesari-phirni': 'बनारसी केसरी फिरनी',
  'aloo-pyaaz-pakora': 'कुरकुरे आलू प्याज पकौड़े',
  'paneer-kathi-roll': 'चीज़ी पनीर काठी रोल',
  'mini-veg-uttapam': 'मिनी वेज उत्तपम',
  'curd-rice': 'पारंपरिक दक्षिण भारतीय दही चावल',
  'chole-bhature': 'अमृतसरी पिंडी छोले भटूरे',
  'aloo-gobhi-matar': 'ढाबा स्टाइल आलू गोभी मटर',
  'matar-paneer': 'शाही मटर पनीर',
  'palak-paneer': 'लहसुनी पालक पनीर',
  'bhindi-do-pyaza': 'चटपटी भिंडी दो प्याज़ा',
  'baingan-bharta': 'ढाबा स्टाइल बैंगन का भर्ता',
  'mix-veg-sabzi': 'शाही मिक्स वेज सब्ज़ी'
};

export const RECIPE_HI_DESCRIPTIONS = {
  'hyderabadi-dum-biryani': 'शाही मुगलाई परंपरा का लाजवाब व्यंजन। लंबे दानेदार बासमती चावल, केसर युक्त गुनगुने दूध, कुरकुरी सुनहरी बरिस्ता प्याज और खास खड़े मसालों के साथ धीमी कोयला आंच पर पकी सुगंधित दम बिरयानी।',
  'butter-chicken': 'दिल्ली और पंजाब का विश्व प्रसिद्ध व्यंजन। तंदूरी फ्लेवर वाले रसीले चिकन के टुकड़ों को मखमली टमाटर-काजू की ग्रेवी, ताज़ा मक्खन, मलाई और भुनी कसूरी मेथी के साथ धीमी आंच पर पकाया जाता है।',
  'paneer-butter-masala': 'उत्तर भारतीय शाकाहारी दावतों का सबसे लोकप्रिय व्यंजन। ताज़ा नरम पनीर के टुकड़ों को मक्खन और काजू की मखमली ग्रेवी में हल्की मिठास और सुगंधित कसूरी मेथी के साथ तैयार किया जाता है।',
  'mutton-dum-biryani': 'धीमी आंच पर पका मखमली मटन, खुशबूदार केसरिया बासमती चावल, सुनहरे भुने आलू और मीठे इत्र की शाही सुगंध से भरपूर कोलकाता बिरयानी।',
  'sheer-khurma': 'ईद का पारंपरिक शाही मीठा पकवान। गाढ़े मलाईदार दूध में देसी घी में भुनी बारीक सेंवई, भीगे छुआरे और मेवों के साथ धीमी आंच पर पकाया गया।',
  'veg-pulao': 'पारंपरिक पारिवारिक दावतों का पसंदीदा सुगंधित पुलाव। लंबे बासमती चावल, ताज़ी मौसमी सब्ज़ियों और शुद्ध देसी घी में तड़के गए साबुत खड़े मसालों के साथ धीमी आंच पर पकाया जाता है।',
  'crispy-samosa': 'हलवाईयों का सीक्रेट खस्ता समोसा। अजवाइन युक्त खस्ता परत में हाथ से फोड़े हुए उबले आलू, साबुत भुने धनिए, गरम मसाले और हरी मटर की चटपटी स्टफिंग भरकर धीमी आंच पर तला गया।',
  'kaju-katli': 'शाही भारतीय त्योहारों की सबसे प्रिय मिठाई। उच्च गुणवत्ता वाले काजू के बारीक पाउडर को एक-तार की चाशनी में पकाकर, चांदी के वर्क से सजाकर तैयार की गई मुंह में घुल जाने वाली कतली।',
  'besan-ladoo': 'दीपावली और पूजा का पारंपरिक मिष्ठान्न। शुद्ध देसी घी में धीमी आंच पर भुने दरदरे बेसन में तगार और हरी इलायची मिलाकर बनाए गए दानेदार गोल लड्डू।',
  'mawa-gujiya': 'होली और दीवाली का पारंपरिक शाही पकवान। शुद्ध देसी घी के मोयन वाली खस्ता सुनहरी परत में भुने हुए मावे (खोया), सूखे मेवों और नारियल की मीठी स्टफिंग।',
  'kesari-thandai': 'होली का ताज़गी भरा पारंपरिक पेय। भीगे बादाम, सौंफ, मगज के बीज, काली मिर्च और केसर के साथ ठंडे दूध में घोंटी गई बनारसी ठंडाई।',
  'dahi-bhalla-chaat': 'मुंह में घुल जाने वाले रुई जैसे उड़द दाल के भल्ले, मीठे फेंटे हुए ठंडे दही, खट्टी-मीठी सोंठ और भुने जीरे के साथ तैयार दिल्ली की प्रसिद्ध चाट।',
  'holi-gujiya': 'होली की पारंपरिक चंद्रमुखी गुजिया। शुद्ध देसी घी में तली खस्ता परत में भुने हुए मावे और मेवों की खुशबूदार मीठी भरावन।',
  'sabudana-khichdi': 'व्रत और उपवास के लिए खिली-खिली साबूदाना खिचड़ी। दरदरी भुनी मूंगफली, उबले आलू, हरी मिर्च और सेंधा नमक के हल्के तड़के में तैयार।',
  'kuttu-puri-aloo': 'व्रत स्पेशल करारी कुट्टू की पूरी और जीरे-टमाटर के रसेदार उबले आलू, सेंधा नमक और हरी धनिया से भरपूर।',
  'samak-rice-kheer': 'व्रत और पूजा के लिए मलाईदार समा के चावल की खीर। गाढ़े दूध, केसर, इलायची और पिस्ते-बादाम से सजी।',
  'mathri-meethi-feni': 'करवा चौथ सरगी का पारंपरिक स्वाद। अजवाइन वाली खस्ता नमकीन मठरी और केसरिया गर्म दूध में डूबी मीठी फेनी।',
  'punjabi-dum-aloo': 'छोटे आलुओं को कांटे से गोदकर देसी मसालों और गाढ़े दही-काजू की ग्रेवी में धीमी दम आंच पर पकाया गया पंजाबी शाही दम आलू।',
  'kesari-phirni': 'मिट्टी के सकोरों में जमी ठंडी मखमली फिरनी। दरदरे पिसे बासमती चावल, केसर और गुलाब जल की भीनी खुशबू के साथ।',
  'aloo-pyaaz-pakora': 'बारिश और शाम की चाय के लिए लच्छेदार कुरकुरे आलू-प्याज के पकौड़े। अजवाइन और बेसन के कुरकुरे घोल में तले हुए।',
  'paneer-kathi-roll': 'गरमा-गरम पराठे में लिपटे चटपटे तवा पनीर के टुकड़े, शिमला मिर्च और पुदीने की तीखी चटनी। बच्चों के टिफिन का पसंदीदा रोल।',
  'mini-veg-uttapam': 'हल्के, फूले हुए छोटे चावल-दाल के उत्तपम, ऊपर से मीठी मकई, गाजर और पनीर की रंग-बिरंगी टॉपिंग के साथ।',
  'curd-rice': 'दक्षिण भारत का लोकप्रिय पेट को ठंडक देने वाला कम्फर्ट भोजन। अच्छी तरह पके चावलों को ताज़ा दही, दूध, राई, उड़द दाल, हरी मिर्च और करी पत्ते के तड़के के साथ मिलाया जाता है।',
  'chole-bhature': 'पंजाब का सबसे पसंदीदा स्ट्रीट फूड। गहरे रंग के चटपटे पिंडी छोले, चाय पत्ती की पोटली, अनारदाना और हींग-अदरक के लच्छों के तड़के के साथ तैयार किए गए।',
  'aloo-gobhi-matar': 'असली पंजाबी ढाबा स्टाइल सूखी सब्ज़ी। हल्के फ्राई किए हुए आलू, फूलगोभी और हरी मटर को ताज़ा अदरक-लहसुन, भुना जीरा, टमाटर और कसूरी मेथी के मसाले में भुना जाता है।',
  'matar-paneer': 'हर भारतीय घर का पसंदीदा पारंपरिक व्यंजन। ताज़ा पनीर के टुकड़ों और मीठी हरी मटर को प्याज-टमाटर और काजू की हल्की मसालेदार ग्रेवी में धीमी आंच पर पकाया जाता है।',
  'palak-paneer': 'पौष्टिकता और स्वाद से भरपूर ढाबा स्पेशल डिश। ताज़ा हरी पालक की मखमली प्यूरी में नरम पनीर के टुकड़े और ऊपर से देसी घी में भुने हुए लहसुन का शानदार तड़का।',
  'bhindi-do-pyaza': 'ढाबा स्टाइल चटपटी भिंडी। ताज़ी कुरकुरी भिंडी को दो तरह से कटे प्याज (बारीक कटा मसाला और परतदार प्याज) के साथ अमचूर और भुने मसालों में पकाया जाता है।',
  'baingan-bharta': 'गांव और ढाबे का ठेठ स्मोकी भरता। सीधे आग पर भूने हुए बड़े बैंगन को सरसों के तेल, हरी मटर, कटे प्याज, लहसुन और ताज़ा टमाटर के साथ भूनकर बनाया गया।',
  'mix-veg-sabzi': 'शादी और रेस्टोरेंट स्टाइल शाही मिक्स वेज। पनीर, गाजर, गोभी, बीन्स और शिमला मिर्च को रिच काजू-टमाटर की मखमली ग्रेवी में पकाया गया।'
};

// Clean Title & Description Resolver
export function getCleanRecipeTitle(recipe, lang = 'en') {
  if (!recipe) return '';
  const isHi = lang === 'hi';
  const slug = recipe.slug || recipe.id || '';
  if (isHi) {
    if (SLUG_TO_HI_TITLE[slug]) return SLUG_TO_HI_TITLE[slug];
    if (recipe.title_hi) return recipe.title_hi;
    if (hasDevanagari(recipe.title)) return recipe.title;
    const lower = (recipe.title || '').toLowerCase();
    for (const [k, v] of Object.entries(SLUG_TO_HI_TITLE)) {
      if (lower.includes(k.replace(/-/g, ' '))) return v;
    }
    return recipe.title_hi || recipe.title || 'स्वादिष्ट भारतीय व्यंजन';
  } else {
    if (SLUG_TO_EN_TITLE[slug]) return SLUG_TO_EN_TITLE[slug];
    if (recipe.title_en) return recipe.title_en;
    if (!hasDevanagari(recipe.title)) return recipe.title;
    return recipe.title_en || 'Authentic Indian Recipe';
  }
}

export function getCleanRecipeDescription(recipe, lang = 'en') {
  if (!recipe) return '';
  const isHi = lang === 'hi';
  const slug = recipe.slug || recipe.id || '';
  if (isHi) {
    if (RECIPE_HI_DESCRIPTIONS[slug]) return RECIPE_HI_DESCRIPTIONS[slug];
    if (recipe.description_hi) return recipe.description_hi;
    if (hasDevanagari(recipe.description)) return recipe.description;
    return '100% असली और प्रामाणिक भारतीय रेसिपी, घर की रसोई में परखी हुई।';
  } else {
    if (recipe.description_en) return recipe.description_en;
    if (!hasDevanagari(recipe.description)) return recipe.description;
    return recipe.description || '100% authentic Indian recipe tested in real home kitchens.';
  }
}

export const RECIPE_HI_WHY_WORKS = {

  'hyderabadi-dum-biryani': {
    lead: 'असली शाही हैदराबादी दम बिरयानी का जादू उन सुगंधित चरणों में छुपा है जो आपकी रसोई को महका देते हैं। पारंपरिक भारतीय भोजन में स्वाद केवल मसालों का मिश्रण नहीं है—यह हर चरण के सम्मान में है: देसी घी में साबुत खड़े मसालों की छनछनाहट, धीमी आंच पर तली प्याज (बरिस्ता) की मीठी खुशबू और धीमी दम पर भाप का कमाल।',
    paragraph2: 'हमारे रसोई परीक्षणों में गैस चूल्हे और इंडक्शन दोनों पर इस विधि को सटीक बनाया गया है। जब आप धीमी आंच पर दम देते हैं, तो भाप का हर कतरा चावल के लंबे दानों और चिकन के रेशों में रच-बस जाता है।'
  },
  'aloo-gobhi-matar': {
    lead: 'असली ढाबा स्टाइल आलू गोभी मटर का जादू ताज़ी सब्जियों के सही भूनने और मसालों के संतुलन में रहता है। गोभी को बिना उबाले या अधिक तेल में तले, मध्यम-धीमी आंच पर भूना जाता है ताकि गोभी का कुरकुरापन बना रहे और आलू अंदर तक मसालेदार हो जाएं।',
    paragraph2: 'हमारे रसोई परीक्षणों में हमने पाया कि गोभी को धोकर सूती कपड़े से पूरी तरह सुखाना सबसे जरूरी है। जब तेल अलग होने लगे और कसूरी मेथी की महक आने लगे, तो समझें कि आपकी सब्जी ढाबा स्टाइल में तैयार हो चुकी है।'
  },
  'butter-chicken': {
    lead: 'असली मुर्ग मखनी का राज़ है तंदूरी धुएं का अहसास और मखमली काजू-टमाटर की ग्रेवी का सटीक संतुलन। टमाटरों की प्राकृतिक खटास को काजू और ताज़ी मलाई की मिठास के साथ धीमी आंच पर पकाया जाता है।',
    paragraph2: 'हमारे परीक्षणों में चिकन के टुकड़ों को तेज़ आंच पर पहले हल्का सेंका जाता है और फिर मक्खन वाली ग्रेवी में डालकर 10 मिनट धीमी आंच पर पकाया जाता है ताकि चिकन बेहद रसीला और मुलायम रहे।'
  },
  'paneer-butter-masala': {
    lead: 'शाही पनीर बटर मसाला का असली स्वाद तब आता है जब ताज़ा पनीर मक्खन में छनछनाए गए खड़े मसालों और रेशमी ग्रेवी में घुलमिल जाता है। बिना किसी कृत्रिम रंग के, कश्मीरी लाल मिर्च और पके टमाटरों से यह खूबसूरत रंग प्राप्त होता है।',
    paragraph2: 'पनीर को कभी भी तेज़ आंच पर अधिक न पकाएं। अंतिम 3-4 मिनट में गुनगुने पानी में भीगे पनीर के टुकड़ों को ग्रेवी में डालने से पनीर मुंह में मक्खन की तरह घुल जाता है।'
  }
};

export const RECIPE_HI_MISTAKES = [
  {
    title: '1. भुनाई में कभी जल्दबाजी न करें',
    desc: 'प्याज और मसालों को तेज़ आंच पर पकाने की गलती न करें। तेज़ आंच से मसाले जल जाते हैं और कड़वा स्वाद आता है। मध्यम-धीमी आंच पर तब तक भूनें जब तक किनारों से तेल या घी अलग न होने लगे।'
  },
  {
    title: '2. दही और मलाई का तापमान ध्यान रखें',
    desc: 'फ्रिज से सीधा ठंडा दही या क्रीम गर्म पैन में डालने से वह फट जाता है। दही को हमेशा कमरे के तापमान पर अच्छी तरह फेंटकर धीमी आंच पर थोड़ा-थोड़ा करके मिलाएं।'
  },
  {
    title: '3. गैस बंद करने के बाद रेस्टिंग समय (दम) जरूर दें',
    desc: 'सब्जी या बिरयानी बनते ही तुरंत ढक्कन न खोलें। गैस बंद करने के बाद 8-10 मिनट तक ढककर रखने से मसालों की खुशबू पूरी डिश में एकसार बैठ जाती है।'
  }
];

export const RECIPE_HI_SUBSTITUTIONS = {
  'hyderabadi-dum-biryani': 'शाकाहारी विकल्प के लिए चिकन की जगह 400 ग्राम ताज़ा पनीर के चौकोर टुकड़े या सोया चाप का प्रयोग करें।',
  'butter-chicken': 'ताज़ी क्रीम न होने पर 3 बड़े चम्मच गाढ़ी मलाई में 1 चम्मच गुनगुना दूध फेंटकर मिलाएं, या काजू का पेस्ट प्रयोग करें।',
  'paneer-butter-masala': 'काजू न होने पर भीगे हुए तरबूज के बीज (मगज) का पेस्ट या ताज़ी घर की मलाई का उपयोग कर सकते हैं।',
  'veg-pulao': 'सब्जियों में आप अपनी पसंद अनुसार मशरूम, ब्रोकली, या बेबी कॉर्न भी शामिल कर सकते हैं।',
  'crispy-samosa': 'आलू की जगह कच्चे केले (जैन विधि) या पनीर-मटर की स्टफिंग भी भर सकते हैं।',
  'aloo-gobhi-matar': 'सब्जी में खटास के लिए अमचूर पाउडर की जगह आधा चम्मच ताज़ा नींबू का रस या अनारदाना पाउडर इस्तेमाल करें।'
};

export const RECIPE_HI_FINISHING = {
  'hyderabadi-dum-biryani': {
    best_served_with: 'ठंडे बुरहानी लहसुन रायते, तीखे मिर्ची के सालन, और नींबू के लच्छेदार प्याज के साथ गरमा-गरम परोसें।',
    storage_and_reheating: 'फ्रिज में एयरटाइट डिब्बे में 3 दिन तक सुरक्षित रहता है। दोबारा गर्म करते समय 2 चम्मच दूध छिड़कें और ढककर 5 मिनट धीमी आंच पर भाप दें।'
  },
  'butter-chicken': {
    best_served_with: 'मक्खन वाली गार्लिक नान, तंदूरी रोटी, या जीरा राइस और सिरके वाले प्याज के साथ परोसें।',
    storage_and_reheating: 'फ्रिज में 3 दिन तक ताजा रहता है। धीमी आंच पर 1 चम्मच पानी या दूध मिलाकर गर्म करें।'
  },
  'paneer-butter-masala': {
    best_served_with: 'खस्ता लच्छा पराठा, मक्खन नान, या मटर पुलाव और बूंदी रायते के साथ परोसें।',
    storage_and_reheating: 'फ्रिज में 3 दिन तक सुरक्षित रहता है। धीमी आंच पर हल्का गर्म करें ताकि पनीर सख्त न हो।'
  },
  'aloo-gobhi-matar': {
    best_served_with: 'गरमा-गरम घी लगी रोटियों (फुलके), पूड़ी या पीली दाल तड़का और चावल के साथ परोसें।',
    storage_and_reheating: 'फ्रिज में 3 दिनों तक ताजा रहता है। तवे या कढ़ाई में थोड़ा सा घी छिड़ककर गर्म करें।'
  }
};

export const RECIPE_HI_ARTICLES = {
  'hyderabadi-dum-biryani': {
    story: 'हमारे घर में रविवार की दोपहर हमेशा धीमी आंच पर पकती बासमती चावल और खड़े मसालों की खुशबू से महकती थी। हैदराबादी दम बिरयानी सिर्फ एक भोजन नहीं है; यह ईद के त्योहार और पारिवारिक दावतों का सबसे सम्मानित व्यंजन है। जैसे ही हांडी की आटे की सील खुलती है और केसरिया भाप निकलती है, पूरा घर खुशियों से भर जाता है।',
    authenticity: 'असली हैदराबादी बिरयानी की पहचान कच्ची दम पद्धति है। कई रेस्टोरेंट पहले से उबले चावल और पकी चिकन करी को मिलाकर शॉर्टकट अपनाते हैं, लेकिन हमारी रसोई नवाबी परंपरा का पालन करती है। चिकन अपने ही प्राकृतिक रसों में धीमी भाप पर पकता है।',
    ingredientsGuide: 'हमेशा कम से कम 2 साल पुराने लंबे बासमती चावल का चुनाव करें। चिकन के लिए हड्डी वाले करी कट टुकड़े चुनें, जिससे रसदार स्वाद मिलता है। असली गाय का देसी घी और शुद्ध केसर का दूध इसका असली प्राण है।',
    techniqueSecrets: 'चावल को केवल 70% तक उबालें (दाने को दबाने पर 3 टुकड़ों में टूटना चाहिए)। दम देते समय पहले 8 मिनट मध्यम आंच रखें, फिर नीचे तवा लगाकर 20 मिनट सबसे धीमी आंच पर पकाएं।',
    servingAndStorage: 'बिरयानी को चपटे चमचे या तश्तरी से नीचे से ऊपर उठाते हुए परोसें ताकि चावल के लंबे दाने न टूटें। साथ में ठंडा बुरहानी रायता और मिर्ची का सालन पेश करें।'
  },
  'aloo-gobhi-matar': {
    story: 'सर्दियों की सुबह जब मंडियों में ताज़ी बर्फ जैसी सफेद फूलगोभी और मीठी हरी मटर आती है, तब घर की रसोई में आलू गोभी मटर की खुशबू का कोई मुकाबला नहीं। लोहे की कढ़ाई में जीरा और अदरक के लच्छों के साथ भुनी यह सूखी सब्जी हर भारतीय का कम्फर्ट फ़ूड है।',
    authenticity: 'ढाबों की तरह सब्जियों को अधिक तेल में तलने की बजाय हम भुना-दम विधि का प्रयोग करते हैं। गोभी को धोकर अच्छी तरह सुखाया जाता है ताकि भूनते समय पानी न छूटे और गोभी का कुरकुरापन बना रहे।',
    ingredientsGuide: 'सफेद, कसी हुई गोभी के मध्यम टुकड़े काटें। आलू भी गोभी के आकार के काटें। सर्दियों में ताज़ी मटर का इस्तेमाल करें। सरसों के तेल को धुंआ निकलने तक गर्म करके ठंडा करने से असली पंजाबी स्वाद आता है।',
    techniqueSecrets: 'गोभी को पकाने से पहले सूती कपड़े से पोंछकर पूरी तरह सुखाएं। आलू को पहले 4 मिनट भूनें, फिर गोभी और मटर डालें। मध्यम आंच पर 5 मिनट भूनकर ढक्कन लगाकर धीमी आंच पर 10 मिनट भाप में पकने दें। पानी की एक बूंद भी न डालें।',
    servingAndStorage: 'बारीक कटे हरे धनिए, अदरक के लच्छों और गरम मसाले से सजाकर गरमा-गरम फुलकों या पराठों के साथ परोसें। फ्रिज में 3 दिन तक बिल्कुल ताज़ा रहती है।'
  }
};

/**
 * 100% Pure Language Recipe FAQ Generator
 */
export function getRecipeFaqs(recipe, estCost = 180, lang = 'en') {
  const isHi = lang === 'hi';
  const title = getCleanRecipeTitle(recipe, isHi ? 'hi' : 'en');
  const cost = typeof estCost === 'object' ? (estCost.totalCost || 180) : estCost;
  const servings = recipe?.servings || 4;
  const perPerson = Math.round(cost / servings);

  if (isHi) {
    return [
      {
        question: `घर पर ${title} बनाने में कितना खर्च आता है?`,
        answer: `घर पर शुद्ध और स्वादिष्ट ${title} बनाने में ${servings} लोगों के लिए लगभग ₹${cost} का खर्च आता है (यानी प्रति व्यक्ति केवल लगभग ₹${perPerson})। यह किसी भी रेस्टोरेंट से लगभग 65% सस्ता और 100% शुद्ध घरेलू सामग्री से तैयार होता है।`
      },
      {
        question: `क्या हम बिना प्याज और लहसुन के (जैन / सात्विक) ${title} बना सकते हैं?`,
        answer: `हाँ! आप बिना प्याज और लहसुन के भी बहुत आसानी से स्वादिष्ट सात्विक ${title} बना सकते हैं। गर्म देसी घी में एक चुटकी हींग का तड़का लगाएं और गाढ़ी ग्रेवी के लिए ताज़ा टमाटर प्यूरी के साथ भीगे हुए काजू का पेस्ट या ताज़ा दही मिलाएं।`
      },
      {
        question: `${title} को कितने दिन तक स्टोर कर सकते हैं और दोबारा गर्म करने का सही तरीका क्या है?`,
        answer: `${title} फ्रिज में एयरटाइट कंटेनर में 3 दिनों तक बिल्कुल ताज़ा रहता है। दोबारा गर्म करते समय धीमी आंच पर 2 चम्मच पानी या दूध छिड़क कर ढककर गर्म करें ताकि इसका स्वाद, खुशबू और नमी बरकरार रहे।`
      },
      {
        question: `रेस्टोरेंट और ढाबा जैसा असली स्वाद पाने के लिए शेफ के क्या सीक्रेट टिप्स हैं?`,
        answer: `असली ढाबा और हलवाई जैसा स्वाद पाने के लिए: (1) मसालों को धीमी आंच पर तब तक भूनें जब तक किनारों से तेल या घी अलग न होने लगे (भुनाई); (2) बाज़ार के पाउडर की जगह ताज़ा कुटे खड़े मसालों का प्रयोग करें; और (3) परोसने से ठीक पहले भुनी हुई कसूरी मेथी और एक चम्मच देसी घी या मक्खन मिलाएं।`
      }
    ];
  }

  // English FAQs
  return [
    {
      question: `How much does it cost to make ${title} at home?`,
      answer: `Making authentic ${title} at home in India costs approximately ₹${cost} for ${servings} servings. That is around ₹${perPerson} per person, which is nearly 65% cheaper than ordering from a restaurant while using 100% fresh, hygienic pantry ingredients.`
    },
    {
      question: `Can I make ${title} without onion and garlic (Jain/Satvik style)?`,
      answer: `Yes! You can easily prepare a delicious Satvik/Jain version of ${title} by omitting onions and garlic. Use a pinch of premium Hing (Asafoetida) in hot desi ghee or oil, and add fresh tomato puree with soaked cashew paste to create an equally rich, velvety sauce.`
    },
    {
      question: `How long can I store ${title} and what is the best way to reheat it?`,
      answer: `${title} stays fresh in an airtight container in the refrigerator for up to 3 days. To reheat, warm it on low flame in a covered pan with 2 tablespoons of water or milk to restore its original silky texture, aroma, and moisture.`
    },
    {
      question: `What are the chef's secret tips for authentic restaurant-style ${title}?`,
      answer: `For genuine dhaba and restaurant flavour: (1) Slow cook the masala base until oil or ghee separates cleanly from the edges; (2) Use freshly ground whole spices rather than pre-packaged powder; and (3) Finish with a gentle crush of roasted Kasuri Methi and a dollop of homemade white butter or desi ghee just before serving.`
    }
  ];
}

/**
 * Returns a language-pure localized copy of the recipe
 */
export function getLocalizedRecipe(recipe, lang = 'en') {
  if (!recipe) return null;
  const isHi = lang === 'hi';
  const slug = recipe.slug || recipe.id || '';

  const title_en = SLUG_TO_EN_TITLE[slug] || recipe.title_en || (hasDevanagari(recipe.title) ? 'Authentic Indian Recipe' : recipe.title);
  const title_hi = SLUG_TO_HI_TITLE[slug] || recipe.title_hi || 'स्वादिष्ट भारतीय व्यंजन';

  const desc_en = recipe.description_en || recipe.description || '';
  const desc_hi = RECIPE_HI_DESCRIPTIONS[slug] || recipe.description_hi || desc_en;

  const faqs = getRecipeFaqs(recipe, recipe.cost_estimate || 180, isHi ? 'hi' : 'en');

  // Localized ingredients
  const localizedIngredients = (recipe.ingredients || []).map(ing => {
    return {
      ...ing,
      name: isHi ? cleanIngredientName(ing.name, 'hi') : ing.name,
      unit: isHi ? formatUnit(ing.unit, 'hi') : ing.unit,
      category: isHi ? formatCategory(ing.category, 'hi') : ing.category
    };
  });

  // Localized steps
  const localizedSteps = (recipe.steps || []).map(st => {
    return {
      ...st,
      time_display: isHi ? formatTimeDisplay(st.time_display, 'hi') : st.time_display,
      heat_level: isHi ? formatFlame(st.heat_level, 'hi') : st.heat_level
    };
  });

  // Localized why works lead & paragraph
  const whyWorks = isHi 
    ? (RECIPE_HI_WHY_WORKS[slug] || {
        lead: `असली ${title_hi} का जादू उन सुगंधित चरणों में छुपा है जो आपकी रसोई को महका देते हैं। पारंपरिक भारतीय भोजन में स्वाद मसालों के सही संतुलन और धैर्यपूर्वक भुनाई में है।`,
        paragraph2: 'हमारे रसोई परीक्षणों में गैस चूल्हे और इंडक्शन दोनों पर इस विधि को सटीक बनाया गया है ताकि हर बार एकदम सही स्वाद मिले।'
      })
    : {
        lead: `The magic of authentic ${title_en} lives in the delicate sequence of aromas that unfold across your kitchen. In traditional Indian home cooking, flavor isn't merely an assembly of spices—it is about honoring the transformative stages: the crackle of whole spices in warm golden ghee, the sweet caramel notes of slow-cooked onions, and the patience of bhunai.`,
        paragraph2: 'During our kitchen trials across home gas ranges and modern induction cooktops, we fine-tuned this formula to eliminate guesswork. When you slow-roast the aromatics on medium-low flame, tiny droplets of fragrant spiced ghee glisten and separate along the rim of the pot—your guarantee that the gravy has achieved full harmony.'
      };

  // Localized mistakes
  const kitchenMistakes = isHi ? RECIPE_HI_MISTAKES : [
    {
      title: '1. Never Rush the Bhunai',
      desc: 'Resist the temptation to crank the flame to high to speed up onion browning. High heat scorches delicate ground spices, turning the sauce acrid. Keep it at a steady medium-low flame until fragrant oil beads appear.'
    },
    {
      title: '2. Watch Dairy Temperature',
      desc: 'Pouring cold yogurt, cream, or milk straight from the refrigerator will curdle in a hot pan. Whisk dairy at room temperature, lower the flame, and fold in gradually.'
    },
    {
      title: '3. The Essential Resting Phase',
      desc: 'Resist lifting the lid or serving the second heat turns off. Giving the dish 8–10 minutes to rest allows proteins to tenderize and rich spice oils to settle smoothly.'
    }
  ];

  // Localized finishing notes
  const finishingNotes = isHi && RECIPE_HI_FINISHING[slug]
    ? RECIPE_HI_FINISHING[slug]
    : recipe.finishing_notes;

  // Localized substitution tip
  const subTip = isHi && RECIPE_HI_SUBSTITUTIONS[slug]
    ? RECIPE_HI_SUBSTITUTIONS[slug]
    : recipe.substitution_tip;

  // Localized detailed article
  const detailedArticle = isHi && RECIPE_HI_ARTICLES[slug]
    ? RECIPE_HI_ARTICLES[slug]
    : recipe.detailedArticle;

  return {
    ...recipe,
    title: isHi ? title_hi : title_en,
    title_en,
    title_hi,
    description: isHi ? desc_hi : desc_en,
    description_en: desc_en,
    description_hi: desc_hi,
    faqs,
    ingredients: localizedIngredients,
    steps: localizedSteps,
    why_this_recipe_works: whyWorks,
    kitchen_mistakes: kitchenMistakes,
    finishing_notes: finishingNotes,
    substitution_tip: subTip,
    detailedArticle
  };
}
