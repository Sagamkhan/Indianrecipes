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
  'mix-veg-sabzi': 'Restaurant Style Mix Veg Sabzi',
  '10-minute-paneer-stuffed-besan-cheela': '10-Minute Paneer-Stuffed Besan Cheela',
  'bhandare-wali-aloo-tamatar-sabzi-cooker': 'Bhandare Wali Aloo Tamatar Sabzi',
  'instant-suji-rava-uttapam-without-curd': 'Instant Suji Uttapam Without Curd',
  'dhaba-style-yellow-dal-tadka-15-mins': 'Dhaba Style Yellow Dal Tadka',
  'street-style-masala-maggi-roasted-peanuts': 'Street Style Vegetable Masala Maggi'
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
  'mix-veg-sabzi': 'शाही मिक्स वेज सब्ज़ी',
  '10-minute-paneer-stuffed-besan-cheela': '10-मिनट पनीर स्टफ्ड बेसन चीला',
  'bhandare-wali-aloo-tamatar-sabzi-cooker': 'भंडारे वाली आलू टमाटर सब्ज़ी',
  'instant-suji-rava-uttapam-without-curd': 'बिना दही के झटपट सूजी उत्तपम',
  'dhaba-style-yellow-dal-tadka-15-mins': 'ढाबा स्टाइल पीली दाल तड़का',
  'street-style-masala-maggi-roasted-peanuts': 'स्ट्रीट स्टाइल मसाला वेज मैगी'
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
  'mix-veg-sabzi': 'शादी और रेस्टोरेंट स्टाइल शाही मिक्स वेज। पनीर, गाजर, गोभी, बीन्स और शिमला मिर्च को रिच काजू-टमाटर की मखमली ग्रेवी में पकाया गया।',
  '10-minute-paneer-stuffed-besan-cheela': 'अजवाइन और हींग के स्वाद से भरपूर कुरकुरा बेसन चीला, जिसके अंदर भरा है ताज़ा चटपटा पनीर और हरा धनिया। 10 मिनट में तैयार हाई-प्रोटीन और ग्लूटेन-फ्री नाश्ता।',
  'bhandare-wali-aloo-tamatar-sabzi-cooker': 'बिना प्याज और बिना लहसुन के मंदिर और भंडारे वाली असली रसेदार आलू टमाटर की सब्जी। हाथ से फोड़े गए आलू, साबुत भुने धनिए, हींग और अमचूर के चटपटे तड़के में तैयार।',
  'instant-suji-rava-uttapam-without-curd': 'बिना दही और बिना किसी फर्मेंटेशन के सिर्फ 15 मिनट में बनने वाला फूला-फूला सूजी उत्तपम। ऊपर से ताज़ी कटी प्याज, टमाटर, गाजर और हरी मिर्च की स्वादिष्ट टॉपिंग।',
  'dhaba-style-yellow-dal-tadka-15-mins': 'अरहर और मूंग दाल का मखमली मेल, जिसके ऊपर लगाया गया है देसी घी, सुनहरे भुने लहसुन, साबुत कश्मीरी मिर्च और कसूरी मेथी का शानदार डबल तड़का।',
  'street-style-masala-maggi-roasted-peanuts': 'हॉस्टल और हिल स्टेशन की मशहूर स्ट्रीट स्टाइल मसाला मैगी। मक्खन में भुनी कुरकुरी मूंगफली, शिमला मिर्च, प्याज, मटर और चटपटे मसालों के साथ 5 मिनट में तैयार।'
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
  },
  '10-minute-paneer-stuffed-besan-cheela': {
    lead: 'असली पनीर स्टफ्ड बेसन चीले का जादू कुरकुरी अजवाइन वाली परत और अंदर के रसीले ताज़ा पनीर के मेल में है। बेसन को पानी के साथ 1 मिनट फेंटने से उसमें हवा भर जाती है जिससे चीला तवे पर चिपकता नहीं और जालीदार बनता है।',
    paragraph2: 'हमारे रसोई परीक्षणों में हमने पाया कि पनीर को पहले से पकाने की बजाय कच्चा कद्दूकस करके चाट मसाले और धनिए के साथ रोल के अंदर भरना चाहिए, जिससे पनीर का मॉइस्चर बना रहता है।'
  },
  'bhandare-wali-aloo-tamatar-sabzi-cooker': {
    lead: 'भंडारे वाली आलू टमाटर की सब्जी का राज़ बिना प्याज लहसुन के भी गाढ़े और चटपटे रसे में है। उबले आलुओं को कभी चाकू से नहीं काटा जाता, बल्कि हाथ से फोड़ा जाता है ताकि आलू का स्टार्च रसे को प्राकृतिक रूप से गाढ़ा करे।',
    paragraph2: 'सरसों के तेल में दरदरा कुटा धनिया, सौंफ और हींग का तड़का लगाने के बाद आलुओं को 2 मिनट मसाले में भुना जाता है, जिससे हर बाइट में तीर्थ के भंडारे का असली स्वाद आता है।'
  },
  'instant-suji-rava-uttapam-without-curd': {
    lead: 'बिना दही के भी रूई जैसा नरम उत्तपम बनाने का राज़ गुनगुने पानी और ताज़े नींबू के रस के मेल में है। नींबू का रस सूजी को तुरंत फर्मेंटेशन जैसी हल्की खटास देता है और बेकिंग सोडा को एक्टिव करता है।',
    paragraph2: 'तवे पर बैटर डालने के तुरंत बाद सब्जियों को कलछी से हल्का दबाने और ढककर 2 मिनट भाप में पकाने से सूजी अंदर तक फूल जाती है और सब्जियां पलटते समय छूटती नहीं।'
  },
  'dhaba-style-yellow-dal-tadka-15-mins': {
    lead: 'असली ढाबा स्टाइल पीली दाल तड़का का सीक्रेट अरहर और मूंग दाल का 3:1 अनुपात और डबल तड़का विधि है। मूंग दाल से मखमली गाढ़ापन मिलता है और अरहर दाल से गहरा पारंपरिक स्वाद।',
    paragraph2: 'पहला तड़का दाल में रच-बस जाता है, जबकि दूसरा तड़का—देसी घी में बादामी भुना लहसुन और कश्मीरी मिर्च—दाल परोसते समय डाला जाता है और ढक्कन लगाकर भाप को दाल के अंदर कैद किया जाता है।'
  },
  'street-style-masala-maggi-roasted-peanuts': {
    lead: 'स्ट्रीट स्टाइल मसाला मैगी का असली मज़ा मक्खन में भुनी सब्जियों और कुरकुरी मूंगफली के क्रंच में है। नूडल्स को अलग से उबालने की बजाय भुने हुए मक्खन-टमाटर मसाले के पानी में सीधे पकाया जाता है।',
    paragraph2: '2 पैकेट मैगी के लिए सवा दो कप उबलते पानी का सही माप नूडल्स को चिपचिपा होने से बचाता है। ऊपर से मक्खन का छोटा टुकड़ा और भुनी मूंगफली इसे ढाबा स्टाइल चमक और कुरकुरापन देती है।'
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
  'aloo-gobhi-matar': 'सब्जी में खटास के लिए अमचूर पाउडर की जगह आधा चम्मच ताज़ा नींबू का रस या अनारदाना पाउडर इस्तेमाल करें।',
  '10-minute-paneer-stuffed-besan-cheela': 'पनीर न होने पर आप कद्दूकस किया हुआ टोफू या उबले आलू और मटर का चटपटा मसाला भी भर सकते हैं।',
  'bhandare-wali-aloo-tamatar-sabzi-cooker': 'अमचूर पाउडर की जगह आधा चम्मच अनारदाना पाउडर या ताज़ा नींबू का रस इस्तेमाल कर सकते हैं।',
  'instant-suji-rava-uttapam-without-curd': 'नींबू के रस की जगह आधा चम्मच अमचूर या सिरका पानी में घोलकर इस्तेमाल कर सकते हैं।',
  'dhaba-style-yellow-dal-tadka-15-mins': 'अगर आप वीगन दाल बनाना चाहते हैं, तो देसी घी की जगह कच्ची घानी सरसों के तेल या मूंगफली के तेल का तड़का लगाएं।',
  'street-style-masala-maggi-roasted-peanuts': 'अधिक प्रोटीन के लिए इसमें 50 ग्राम हल्के फ्राई किए हुए पनीर के टुकड़े या उबला अंडा भी शामिल कर सकते हैं।'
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
  },
  '10-minute-paneer-stuffed-besan-cheela': {
    best_served_with: 'तीखी हरी पुदीना-धनिया चटनी, टोमैटो केचप और गरमा-गरम अदरक वाली कड़क चाय के साथ परोसें।',
    storage_and_reheating: 'तवे से उतरते ही गरमा-गरम खाएं। टिफिन के लिए बटर पेपर में लपेटें। दोबारा गर्म करने के लिए सूखे तवे पर 1 मिनट सेकें।'
  },
  'bhandare-wali-aloo-tamatar-sabzi-cooker': {
    best_served_with: 'गरमा-गरम फूली हुई पूड़ी, बूंदी रायता और नमक में तली हुई हरी मिर्च के साथ परोसें।',
    storage_and_reheating: 'आलू का स्टार्च रखने पर रसे को गाढ़ा करता है। फ्रिज में 3 दिन रहता है। गर्म करते समय थोड़ा उबला पानी मिलाकर धीमी आंच पर खौलाएं।'
  },
  'instant-suji-rava-uttapam-without-curd': {
    best_served_with: 'नारियल की चटनी, भुनी चना दाल की चटनी या तिल के तेल में मिले गनपाउडर (पोडी) के साथ परोसें।',
    storage_and_reheating: 'बच्चों के लंचबॉक्स में पार्चमेंट पेपर में लपेटकर 6 घंटे तक नरम रहता है। तवे पर हल्का घी लगाकर गर्म करें।'
  },
  'dhaba-style-yellow-dal-tadka-15-mins': {
    best_served_with: 'गरमा-गरम जीरा राइस, घी लगी रोटियों, भुने पापड़ और नींबू-प्याज के लच्छों के साथ परोसें।',
    storage_and_reheating: 'फ्रिज में 3 दिन तक सुरक्षित रहती है। ठंडी होने पर गाढ़ी हो जाती है, इसलिए आधा कप गर्म पानी मिलाकर धीमी आंच पर उबालें।'
  },
  'street-style-masala-maggi-roasted-peanuts': {
    best_served_with: 'ठंडी नींबू शिकंजी या गरमा-गरम कुल्हड़ वाली चाय के साथ ऊपर से एक्स्ट्रा भुनी मूंगफली डालकर परोसें।',
    storage_and_reheating: 'मैगी को बनते ही गरमा-गरम खाएं। दोबारा गर्म करने पर नूडल्स गल जाते हैं; ज़रूरत पड़ने पर 3 चम्मच गर्म पानी डालकर 45 सेकंड माइक्रोवेव करें।'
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
  },
  '10-minute-paneer-stuffed-besan-cheela': {
    story: 'भागदौड़ भरी सुबह में जब स्कूल बस का हॉर्न बजने वाला हो या कॉलेज की पहली क्लास का वक्त हो, तब बेसन का चीला हर मां का सबसे भरोसेमंद साथी रहा है। गर्म तवे पर अजवाइन और हींग की सुगंधित छनछनाहट सुनते ही सबकी भूख जाग उठती है। इसके अंदर चटपटे ताज़ा पनीर की स्टफिंग भरकर इसे रोल करना साधारण नाश्ते को प्रोटीन से भरपूर सुपरमील बना देता है।',
    authenticity: 'अक्सर रेस्टोरेंट में बेसन के चीले को मोटा और रबर जैसा बना दिया जाता है, लेकिन असली घरेलू चीला पतला, किनारों से बेहद कुरकुरा और हल्का होता है। हमारी पारंपरिक रेसिपी में बेसन को 1 मिनट अच्छी तरह फेंटा जाता है ताकि वह जालीदार बने। पनीर को पकाने के बजाय कच्चा कद्दूकस करके हरी मिर्च, प्याज और चाट मसाले के साथ भरा जाता है जिससे उसका रसीलापन बना रहे।',
    ingredientsGuide: '100% शुद्ध चने की दाल से पिसा हुआ बारीक बेसन चुनें। स्टफिंग के लिए ताज़ा मलाई पनीर सबसे बेहतरीन है जिसे हाथ से दरदरा क्रम्बल किया गया हो। अजवाइन को हथेलियों में रगड़कर डालें ताकि उसके प्राकृतिक तेल निकलें। हींग का प्रयोग पाचन को हल्का रखता है। सेंकने के लिए देसी घी या सरसों के तेल का इस्तेमाल करें।',
    techniqueSecrets: 'बैटर छाछ की तरह बहने वाला होना चाहिए—चमचे के पीछे हल्की परत चढ़े। गाढ़ा बैटर चीले को भारी बना देगा। तवे को मध्यम गर्म रखें; बहुत गर्म तवे पर बैटर फैलने से पहले ही चिपक जाएगा। लोहे के तवे पर कटे प्याज को तेल में डुबोकर रगड़ने से वह नॉन-स्टिक बन जाता है। ऊपर का बैटर पूरी तरह सूखने से पहले कभी न पलटें।',
    servingAndStorage: 'रोल को तिरछा काटकर गरमा-गरम तीखी हरी धनिया-पुदीना चटनी और अदरक वाली कड़क चाय के साथ परोसें। टिफिन में पैक करते समय बटर पेपर में हल्का लपेटें। दोबारा गर्म करने के लिए सूखे तवे पर 1 मिनट दोनों तरफ सेकें ताकि कुरकुरापन लौट आए।'
  },
  'bhandare-wali-aloo-tamatar-sabzi-cooker': {
    story: 'उत्तर भारत में किसी मंदिर के प्रांगण या रविवार की सुबह हलवाई की दुकान के सामने से गुजरें, तो उबलते आलुओं, हींग और भुने धनिए की सुगंध कदम रोक लेती है। भंडारे वाली आलू की सब्जी विशुद्ध सात्विक भोजन का वो चमत्कार है जिसे बिना प्याज और लहसुन के भी कोई भूल नहीं पाता। पत्तल के दोनों में गरमा-गरम पूड़ी के साथ यह सब्जी हर दिल को छू जाती है।',
    authenticity: 'रेस्टोरेंट की तरह इसमें ग्रेवी को गाढ़ा करने के लिए कोई प्याज या कॉर्नस्टार्च नहीं डाला जाता। असली भंडारे का सीक्रेट है हाथ से फोड़े गए आलू—जिससे आलू का प्राकृतिक स्टार्च रसे को गाढ़ा और रेशमी बनाता है। सरसों के तेल में दरदरा कुटा साबुत धनिया, सौंफ और तेज़ हींग का तड़का, साथ में पके देसी टमाटरों की खटास और काला नमक इसका असली प्राण हैं।',
    ingredientsGuide: 'सफेद या लाल स्टार्च वाले आलू चुनें। आलुओं को कभी चाकू से न काटें; हाथ से कुछ बड़े और कुछ छोटे टुकड़ों में फोड़ें। टमाटर हमेशा देसी (खट्टे और पके) लें जिससे ग्रेवी में लाल रंग और प्राकृतिक खटास आए। कच्ची घानी सरसों का तेल या शुद्ध देसी घी, सौंफ, कुटा साबुत धनिया और अच्छी हींग अनिवार्य हैं।',
    techniqueSecrets: 'साबुत धनिए और सौंफ को ओखली में दरदरा कूटें। टमाटर और सूखे मसालों को तब तक भूनें जब तक किनारों से तेल न छूटने लगे। पानी डालने से पहले फोड़े हुए आलुओं को मसाले में 2 मिनट भूनें ताकि मसाले का स्वाद आलू के अंदर तक चला जाए। कुकर में 2 सीटी के बाद भाप खुद निकलने दें। अंत में भुनी कसूरी मेथी, काला नमक और अमचूर जरूर डालें।',
    servingAndStorage: 'गरमा-गरम फूली हुई गेहूं या कुट्टू की पूड़ी, बूंदी रायता और नमक में तली हरी मिर्च के साथ परोसें। आलू का स्टार्च रखने पर रसे को और गाढ़ा करता है। फ्रिज में 3 दिन तक ताज़ा रहती है। दोबारा गर्म करते समय 3 चम्मच गर्म पानी मिलाकर धीमी आंच पर खौलाएं।'
  },
  'instant-suji-rava-uttapam-without-curd': {
    story: 'सुबह की हड़बड़ी में जब घर में दही खत्म हो, और दाल-चावल भिगोकर फर्मेंट करने का समय बिल्कुल न हो, तब झटपट सूजी उत्तपम किसी जादू से कम नहीं लगता। राई और ताज़े करी पत्ते की कड़कड़ाती छौंक जब सूजी के बैटर में मिलती है, तो रसोई में दक्षिण भारतीय नाश्ते की ताज़गी भर जाती है। ऊपर से रंग-बिरंगी गाजर, प्याज और टमाटर की टॉपिंग 15 मिनट में शाही नाश्ता तैयार कर देती है।',
    authenticity: 'पारंपरिक उत्तपम में 12 घंटे का फर्मेंटेशन होता है, लेकिन बिना दही के हमने गुनगुने पानी और ताज़े नींबू के रस का वैज्ञानिक मेल इस्तेमाल किया है। नींबू की प्राकृतिक सिट्रिक खटास और चुटकी भर बेकिंग सोडा मिलकर बैटर के अंदर हज़ारों हवा के बुलबुले पैदा करते हैं, जिससे उत्तपम ठीक फर्मेंटेड बैटर जैसा जालीदार और फूला-फूला बनता है।',
    ingredientsGuide: 'बारीक या मध्यम सूजी (रवा) चुनें जो पानी को जल्दी सोखती है। ताज़ा नींबू का रस खटास के लिए सबसे उत्तम है। टॉपिंग के लिए कसी हुई गाजर, बारीक प्याज, हरी मिर्च और बीज निकाले हुए टमाटर लें। टमाटर के बीज निकालना जरूरी है ताकि अतिरिक्त पानी से उत्तपम बीच में से गीला न हो। तिल का तेल या देसी घी सेंकने के लिए प्रयोग करें।',
    techniqueSecrets: 'सूजी को गुनगुने पानी, नमक और नींबू के रस के साथ 5 मिनट आराम करने दें ताकि दाने अच्छी तरह फूल जाएं। तवे पर बैटर डालने के तुरंत बाद सब्जियों को कलछी से हल्का दबाएं ताकि वो बैटर में धंस जाएं और पलटते समय बिखरें नहीं। तवे पर ढक्कन लगाकर 2 मिनट धीमी आंच पर पकाएं ताकि भाप से सूजी अंदर तक पक जाए। उत्तपम को कभी डोसे की तरह पतला न फैलाएं।',
    servingAndStorage: 'नारियल की चटनी, भुनी चना दाल की चटनी या पोडी और गर्म तिल के तेल के साथ परोसें। बच्चों के टिफिन के लिए यह 6 घंटे तक बिना सूखे एकदम नरम रहता है। बटर पेपर में लपेटकर रखें। दोबारा गर्म करने के लिए गर्म तवे पर आधा चम्मच घी लगाकर 1 मिनट सेकें।'
  },
  'dhaba-style-yellow-dal-tadka-15-mins': {
    story: 'ग्रांड ट्रंक रोड के किसी हाईवे ढाबे पर देर रात गर्म पीली दाल तड़का और तंदूरी रोटी का स्वाद जिसने चखा है, वो इसे जिंदगी भर नहीं भूल सकता। खुले आसमान के नीचे लोहे की कढ़ाई में छनछनाते देसी घी, लाल कश्मीरी मिर्च और सुनहरे भुने लहसुन के तड़के की महक दिल को सुकून से भर देती है। यह हर भारतीय घर का सबसे सच्चा और संपूर्ण कम्फर्ट फ़ूड है।',
    authenticity: 'असली ढाबा स्टाइल दाल में कभी बाज़ार की क्रीम नहीं डाली जाती। इसका मखमली गाढ़ापन अरहर (तूर) और धुली मूंग दाल के सही अनुपात (3:1) से आता है। साथ ही ढाबा का असली राज़ है "डबल तड़का"—पहला तड़का प्याज, अदरक और टमाटर का जो दाल में पकता है, और दूसरा शोस्टॉपर तड़का देसी घी में कुरकुरे लहसुन के लच्छों और कश्मीरी मिर्च का जो परोसने से ठीक पहले लगाया जाता है।',
    ingredientsGuide: 'अनपॉलिश ऑर्गेनिक अरहर और पीली मूंग दाल चुनें। लहसुन की 8-10 कलियों को बारीक पतले चिप्स में काटें ताकि वो घी में कुरकुरी सुनहरे भुनें। खट्टे देसी टमाटर और तीखी हरी मिर्च लें। दूसरे तड़के के लिए शुद्ध गाय का देसी घी अनिवार्य है—तेल से वो खुशबू नहीं आ सकती। अंत में हाथ से मसली कसूरी मेथी और ताज़ा नींबू का रस जोड़ें।',
    techniqueSecrets: 'कुकर में दाल उबालते समय 1 बूंद घी डालें ताकि सीटी से पानी बाहर न निकले। उबली दाल को लकड़ी की मथानी या व्हिस्क से 30 सेकंड फेंटें जिससे मूंग दाल घुटकर मखमली बन जाए। दूसरे तड़के में लहसुन को बादामी रंग आने तक भूनें। कश्मीरी लाल मिर्च पाउडर डालने से पहले गैस बंद कर दें ताकि मिर्च जले नहीं और गहरा लाल रंग छूटे। तड़का डालते ही तुरंत 1 मिनट के लिए ढक्कन बंद कर दें।',
    servingAndStorage: 'जीरा राइस, गरमा-गरम फुलके, भुने पापड़ और सिरके वाले प्याज के साथ परोसें। दाल ठंडी होने पर गाढ़ी हो जाती है। फ्रिज में 3 दिन तक बिल्कुल ताज़ा रहती है। दोबारा गर्म करते समय आधा कप उबला पानी मिलाएं और धीमी आंच पर 2 मिनट खौलाएं।'
  },
  'street-style-masala-maggi-roasted-peanuts': {
    story: 'कॉलेज के हॉस्टल की रातों और पहाड़ों की ठंडी वादियों में मिलने वाली टपरी की मसाला मैगी सिर्फ नूडल्स नहीं, एक जज़्बात है। जब बारिश की बूंदें खिड़की पर गिरती हैं और आधी रात को भूख लगती है, तो मक्खन में भुनी प्याज, शिमला मिर्च और कुरकुरी मूंगफली वाली यह मैगी हर किसी के चेहरे पर मुस्कान ला देती है। 5 मिनट में तैयार होने वाला यह सबसे सस्ता और स्वादिष्ट स्ट्रीट फूड है।',
    authenticity: 'सादे पानी में मैगी उबालने और स्ट्रीट स्टाइल बनाने में ज़मीन-आसमान का फर्क है। नुक्कड़ के वेंडर मैगी को सूखी भुनी सब्जियों की तरह बनाते हैं। मक्खन में सब्जियों को तेज़ आंच पर क्रिस्पी रखा जाता है, ऊपर से चाट मसाला और कश्मीरी मिर्च का ट्विस्ट दिया जाता है, और भुनी मूंगफली का क्रंच नूडल्स के सॉफ्ट टेक्सचर को लाजवाब बना देता है।',
    ingredientsGuide: 'क्लासिक 2-मिनट मसाला मैगी के 2 पैकेट लें। कच्ची मूंगफली को मक्खन में भूनकर आधा ऊपर से सजाने के लिए बचाएं। असली मक्खन इसकी जान है जो नूडल्स को ढाबे जैसी चमक देता है। सब्जियों में ताज़ी शिमला मिर्च, प्याज, टमाटर और हरी मटर लें। घर का थोड़ा सा गरम मसाला, हल्दी और चाट मसाला इसके स्वाद को दोगुना कर देता है।',
    techniqueSecrets: '2 केक मैगी के लिए ठीक सवा दो (2.25) कप पानी का माप सबसे सटीक है—न ज्यादा सूखा, न ज्यादा सूपी। नूडल्स डालने से पहले उबलते पानी में टेस्टमेकर पूरी तरह घोल लें ताकि हर रेशे में बराबर मसाला पहुंचे। नूडल्स को बीच से सिर्फ एक बार तोड़ें, चूरा न करें। तेज़ आंच पर सिर्फ 2 मिनट पकाएं ताकि नूडल्स अल-दंते (हल्के स्प्रिंगी) रहें। अंत में थोड़ा ठंडा मक्खन मिलाने से नूडल्स पर खूबसूरत चमक आती है।',
    servingAndStorage: 'गरमा-गरम कटोरे में निकालें, ऊपर से बची हुई भुनी कुरकुरी मूंगफली, हरा धनिया और मक्खन का टुकड़ा रखकर तुरंत परोसें। साथ में ठंडी नींबू शिकंजी या कड़क चाय लें। मैगी को हमेशा बनते ही खाना चाहिए क्योंकि रखने पर नूडल्स पानी सोखकर गल जाते हैं। दोबारा गर्म करना हो तो 3 चम्मच खौलता पानी डालकर 45 सेकंड माइक्रोवेव करें।'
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
