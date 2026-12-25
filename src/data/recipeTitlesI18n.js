/**
 * Lightweight Bilingual Title & Description Dictionary for Zaayka (zaayka.in)
 * Kept strictly separate from heavy step-by-step articles/FAQs in recipeI18n.js
 * so Homepage and Category hubs stay tiny and load fast on Slow 4G mobile.
 */

export function hasDevanagari(str) {
  return /[\u0900-\u097F]/.test(str || '');
}

export function hasLatin(str) {
  return /[a-zA-Z]/.test(str || '');
}

export const SLUG_TO_EN_TITLE = {
  'kerala-style-payasam': 'Kerala Style Payasam with Rice & Jaggery',
  'mumbai-style-sev-puri': 'Mumbai Style Sev Puri with Papdi & Chutneys',
  'maharashtrian-puran-poli': 'Maharashtrian Puran Poli with Chana Dal & Jaggery',
  'homestyle-jalebi': 'Homestyle Crispy Jalebi in Saffron Syrup',
  'bengali-rasgulla': 'Bengali Rasgulla with Chenna in Cardamom Syrup',
  'maharashtrian-kesar-shrikhand': 'Maharashtrian Kesar Shrikhand with Hung Curd',
  'gujarati-methi-thepla': 'Gujarati Methi Thepla with Fenugreek Leaves',
  'homestyle-rava-upma': 'Homestyle Rava Upma with Vegetables',
  'homestyle-pepper-rasam': 'Homestyle Tomato Pepper Rasam with Garlic',
  'delhi-style-pani-puri': 'Delhi Style Pani Puri with Semolina Puris & Mint Pani',
  'punjabi-aloo-paratha': 'Punjabi Aloo Paratha with Spiced Potato Filling',
  'homestyle-vegetable-sambar': 'Homestyle Vegetable Sambar with Toor Dal & Tamarind',
  'masoor-dal-tadka': 'Homestyle Red Lentil Masoor Dal Tadka with Ghee Tempering',
  'gujarati-khaman-dhokla': 'Soft & Spongy Gujarati Khaman Dhokla (Steamed Besan Snack)',
  'gulab-jamun': 'Soft Gulab Jamun from Milk Powder (Home Method)',
  'karela-fry': 'Karela Fry (Crispy Bitter Gourd, Home Style)',
  'veg-fried-rice': 'Indo-Chinese Veg Fried Rice (Non-Sticky, High-Heat Home Style)',
  'pav-bhaji': 'Mumbai Street Style Pav Bhaji with Toasted Buns',
  'mumbai-vada-pav': 'Mumbai Vada Pav with Dry Garlic Chutney',
  'veg-dum-biryani': 'Simple Vegetable Dum Biryani at Home',
  'crispy-masala-dosa': 'Crispy Masala Dosa with Spiced Aloo Stuffing',
  'hyderabadi-dum-biryani': 'Hyderabadi Chicken Dum Biryani',
  'butter-chicken': 'Restaurant Style Butter Chicken',
  'paneer-butter-masala': 'Shahi Paneer Butter Masala',
  'mutton-dum-biryani': 'Kolkata Shahi Mutton Dum Biryani',
  'sheer-khurma': 'Shahi Kesari Sheer Khurma',
  'veg-pulao': 'Veg Pulao Recipe (Ghee Basmati, 50 Min)',
  'crispy-samosa': 'Halwai Style Samosa Recipe (Crispy, No Blisters)',
  'kaju-katli': 'Halwai Style Kaju Katli',
  'besan-ladoo': 'Besan Ladoo Recipe (Danedar, Diwali Special)',
  'mawa-gujiya': 'Crispy Mawa Gujiya',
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
  'curd-rice': 'Curd Rice Recipe (Thayir Sadam, Lunchbox Ready)',
  'chole-bhature': 'Amritsari Pindi Chole Bhature',
  'aloo-gobhi-matar': 'Dhaba Style Aloo Gobhi Matar (Dry Sabzi, 35 Min)',
  'matar-paneer': 'Shahi Matar Paneer Recipe (Restaurant Style)',
  'palak-paneer': 'Lehsuni Palak Paneer',
  'bhindi-do-pyaza': 'Bhindi Do Pyaza Recipe (Non-Slimy, 35 Min)',
  'baingan-bharta': 'Dhaba Style Baingan Bharta (Smoky Direct Flame)',
  'mix-veg-sabzi': 'Mix Veg Recipe Restaurant Style (Shahi Makhani)',
  '10-minute-paneer-stuffed-besan-cheela': '10-Minute Paneer-Stuffed Besan Cheela',
  'bhandare-wali-aloo-tamatar-sabzi-cooker': 'Bhandare Wali Aloo Tamatar Sabzi',
  'instant-suji-rava-uttapam-without-curd': 'Rava Uttapam Recipe Without Curd (15 Min)',
  'dhaba-style-yellow-dal-tadka-15-mins': 'Dhaba Dal Tadka Recipe in Cooker (Dual Tempering)',
  'street-style-masala-maggi-roasted-peanuts': 'Masala Maggi Recipe Street Style (7 Min)',
  'bina-oven-tandoori-paneer-tikka-on-tawa': 'Tandoori Paneer Tikka on Tawa (No Oven)',
  'halwai-style-crispy-khasta-moong-dal-kachori': 'Halwai Style Khasta Moong Dal Kachori',
  'mumbai-street-style-tawa-pulao-leftover-rice': 'Mumbai Street Style Tawa Pulao',
  'delhi-style-crispy-aloo-tikki-chaat': 'Delhi Street Style Crispy Aloo Tikki Chaat',
  'bina-maida-atta-veg-momos-in-kadhai': 'Whole Wheat Atta Veg Momos in Kadhai',
  'sabudana-khichdi-navratri-vrat': 'Non-Sticky Sabudana Khichdi Recipe (Navratri Vrat Special)',
  'restaurant-style-dal-makhani-cooker': 'Creamy Dal Makhani Recipe in Cooker (Restaurant Style)',
  'dhaba-style-rajma-chawal-cooker': 'Dhaba-Style Punjabi Rajma Chawal Recipe in Pressure Cooker',
  'restaurant-style-jeera-rice-fluffy': 'Restaurant-Style Jeera Rice Recipe (Fluffy Non-Sticky Basmati)',
  'indori-kanda-poha-10-min-breakfast': 'Indori & Mumbai Style Kanda Poha (15-Minute Soft Breakfast)',
  'royal-shahi-pulao': 'Shahi Vegetable Pulao (Nawabi Saffron Rice)',
  'tikka-dum-biryani': 'Paneer Tikka Dum Biryani Recipe (Smoky & Layered)',
  'imli-ki-chutney': 'Imli Ki Chutney Recipe (Sweet & Tangy Saunth)',
  'malai-kofta-curry': 'Malai Kofta Curry Recipe (Restaurant Style)',
  'panchamrit-recipe': "Panchamrit Recipe (Authentic 5-Ingredient Puja Prasad)",
  'ragi-ambali-recipe': "Ragi Ambali Recipe (Fermented Finger Millet Buttermilk)",
  'parsi-akuri-recipe': "Parsi Akuri Recipe (Creamy Spiced Scrambled Eggs)",
  'dhaniya-panjiri-recipe': "Dhaniya Panjiri Recipe (Janmashtami Bhog Prasad)",
  'kolkata-jhalmuri-recipe': "Kolkata Jhalmuri Recipe (5-Minute Street Puffed Rice Chaat)",
  'chakali-bhajani-recipe': "Chakali Bhajani Recipe & Crispy Diwali Chakli",
  'peri-peri-aloo-paratha': "Peri Peri Aloo Paratha Recipe (Spicy Fusion Stuffed Flatbread)",
  'makhan-mishri-recipe': "Makhan Mishri Recipe (Fresh Homemade White Butter Prasad)",
  'rajasthani-churma-ladoo': "Rajasthani Churma Ladoo Recipe (Atta Jaggery Ghee Ladoo)",
  'bihari-thekua-recipe': "Bihari Thekua Recipe (Crispy Chhath Puja Jaggery Cookies)"
};

export const SLUG_TO_HI_TITLE = {
  'kerala-style-payasam': 'केरल स्टाइल पायसम (चावल और गुड़ के साथ)',
  'mumbai-style-sev-puri': 'मुंबई स्टाइल सेव पूरी (पापड़ी और चटनी के साथ)',
  'maharashtrian-puran-poli': 'महाराष्ट्रीयन पूरण पोली (चना दाल और गुड़)',
  'homestyle-jalebi': 'घर जैसी कुरकुरी जलेबी (केसर चाशनी में)',
  'bengali-rasgulla': 'बंगाली रसगुल्ला (इलायची चाशनी में छेना)',
  'maharashtrian-kesar-shrikhand': 'महाराष्ट्रीयन केसर श्रीखंड (टंगे दही के साथ)',
  'gujarati-methi-thepla': 'गुजराती मेथी थेपला (मेथी के पत्तों के साथ)',
  'homestyle-rava-upma': 'घर जैसा रवा उपमा (सब्ज़ियों के साथ)',
  'homestyle-pepper-rasam': 'घर जैसा टमाटर काली मिर्च रसम (लहसुन के साथ)',
  'delhi-style-pani-puri': 'दिल्ली स्टाइल पानी पूरी (सूजी की पूरियाँ और पुदीना पानी के साथ)',
  'punjabi-aloo-paratha': 'पंजाबी आलू पराठा (मसालेदार आलू भरावन के साथ)',
  'homestyle-vegetable-sambar': 'घर जैसा सब्ज़ी सांबर (तूर दाल और इमली के साथ)',
  'masoor-dal-tadka': 'घर जैसा मसूर दाल तड़का (घी के तड़के के साथ)',
  'gujarati-khaman-dhokla': 'नरम और स्पंजी गुजराती खमन ढोकला (स्टीम्ड बेसन स्नैक)',
  'gulab-jamun': 'मिल्क पाउडर से बनी नरम गुलाब जामुन (घर का तरीका)',
  'karela-fry': 'करेला फ्राई (कम कड़वाहट, घर की विधि)',
  'veg-fried-rice': 'इंडो-चाइनीज़ वेज फ्राइड राइस (नॉन-स्टिकी, घर की विधि)',
  'pav-bhaji': 'मुंबई स्ट्रीट स्टाइल पाव भाजी (मक्खन टोस्ट के साथ)',
  'mumbai-vada-pav': 'मुंबई वड़ा पाव (सूखी लहसुन चटनी के साथ)',
  'veg-dum-biryani': 'सरल वेजिटेबल दम बिरयानी (घर की विधि)',
  'crispy-masala-dosa': 'कुरकुरा मसाला दोसा (आलू भरावन के साथ)',
  'hyderabadi-dum-biryani': 'शाही हैदराबादी दम बिरयानी',
  'butter-chicken': 'बटर चिकन मुर्ग मखनी',
  'paneer-butter-masala': 'शाही पनीर बटर मसाला',
  'mutton-dum-biryani': 'कोलकाता शाही मटन दम बिरयानी',
  'sheer-khurma': 'शाही केसरी शीर खुरमा',
  'veg-pulao': 'वेजीटेबल पुलाव रेसिपी (देसी घी बासमती)',
  'crispy-samosa': 'हलवाई स्टाइल क्रिस्पी समोसा बनाने की विधि',
  'kaju-katli': 'हलवाई स्टाइल काजू कतली',
  'besan-ladoo': 'दानेदार बेसन के लड्डू बनाने की विधि',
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
  'curd-rice': 'दही चावल (थायिर सादम) रेसिपी',
  'chole-bhature': 'अमृतसरी पिंडी छोले भटूरे रेसिपी',
  'aloo-gobhi-matar': 'ढाबा स्टाइल आलू गोभी मटर की सूखी सब्जी',
  'matar-paneer': 'शाही मटर पनीर ग्रेवी रेसिपी',
  'palak-paneer': 'लहसुनी पालक पनीर रेसिपी',
  'bhindi-do-pyaza': 'ढाबा स्टाइल चटपटी भिंडी दो प्याज़ा',
  'baingan-bharta': 'ढाबा स्टाइल स्मोकी बैंगन का भर्ता',
  'mix-veg-sabzi': 'रेस्टोरेंट स्टाइल मिक्स वेज सब्जी रेसिपी',
  '10-minute-paneer-stuffed-besan-cheela': '10-मिनट पनीर स्टफ्ड बेसन चीला',
  'bhandare-wali-aloo-tamatar-sabzi-cooker': 'भंडारे वाली आलू टमाटर की सब्जी (कुकर विधि)',
  'instant-suji-rava-uttapam-without-curd': 'बिना दही झटपट सूजी रवा उत्तपम रेसिपी',
  'dhaba-style-yellow-dal-tadka-15-mins': '15-मिनट ढाबा स्टाइल पीली दाल तड़का रेसिपी',
  'street-style-masala-maggi-roasted-peanuts': 'स्ट्रीट स्टाइल मसाला मैगी (मूंगफली और सब्जियाँ)',
  'bina-oven-tandoori-paneer-tikka-on-tawa': 'तवे पर बिना ओवन तंदूरी पनीर टिक्का',
  'halwai-style-crispy-khasta-moong-dal-kachori': 'हलवाई जैसी खस्ता मूंग दाल कचौरी बनाने की विधि',
  'mumbai-street-style-tawa-pulao-leftover-rice': 'बचे हुए चावल से मुंबई स्ट्रीट स्टाइल तवा पुलाव',
  'delhi-style-crispy-aloo-tikki-chaat': 'दिल्ली स्टाइल कुरकुरी आलू टिक्की चाट',
  'bina-maida-atta-veg-momos-in-kadhai': 'कढ़ाई में बिना मैदा गेहूं के आटे के वेज मोमोज़',
  'sabudana-khichdi-navratri-vrat': 'खिली-खिली साबूदाना खिचड़ी (नवरात्रि व्रत स्पेशल)',
  'restaurant-style-dal-makhani-cooker': 'क्रीमी दाल मखनी कुकर में (रेस्टोरेंट स्टाइल)',
  'dhaba-style-rajma-chawal-cooker': 'ढाबा स्टाइल पंजाबी राजमा चावल कुकर में',
  'restaurant-style-jeera-rice-fluffy': 'रेस्टोरेंट स्टाइल जीरा राइस (खिले-खिले बासमती चावल)',
  'indori-kanda-poha-10-min-breakfast': 'इंदौरी व मुंबई स्टाइल कांदा पोहा (15 मिनट में सॉफ्ट नाश्ता)',
  'royal-shahi-pulao': 'शाही वेज पुलाव (नवाबी केसरिया चावल)',
  'tikka-dum-biryani': 'पनीर टिक्का दम बिरयानी (स्मोकी लेयर्ड राइस)',
  'imli-ki-chutney': 'इमली की चटनी (खट्टी-मीठी सोंठ)',
  'malai-kofta-curry': 'मलाई कोफ्ता करी (रेस्टोरेंट स्टाइल)',
  'panchamrit-recipe': "पंचामृत रेसिपी (पूजा और जन्माष्टमी का पारंपरिक प्रसाद)",
  'ragi-ambali-recipe': "रागी अंबली रेसिपी (फर्मेंटेड नाचनी छाछ स्वास्थ्य पेय)",
  'parsi-akuri-recipe': "पारसी अकुरी रेसिपी (मलाईदार मसाला स्क्रैम्बल्ड एग्स)",
  'dhaniya-panjiri-recipe': "धनिया पंजीरी रेसिपी (जन्माष्टमी भोग स्पेशल प्रसाद)",
  'kolkata-jhalmuri-recipe': "कोलकाता झालमुड़ी रेसिपी (5 मिनट में तीखी मुरमुरा चाट)",
  'chakali-bhajani-recipe': "चकली भाजनी रेसिपी (दिवाली की कुरकुरी महाराष्ट्रीयन चकली)",
  'peri-peri-aloo-paratha': "पेरी पेरी आलू पराठा रेसिपी (तीखा फ्यूज़न भरवां पराठा)",
  'makhan-mishri-recipe': "माखन मिश्री रेसिपी (जन्माष्टमी स्पेशल ताज़ा सफेद मक्खन भोग)",
  'rajasthani-churma-ladoo': "राजस्थानी चूरमा लड्डू रेसिपी (गुड़ और देसी घी के लड्डू)",
  'bihari-thekua-recipe': "बिहारी ठेकुआ रेसिपी (छठ पूजा स्पेशल खस्ता गुड़ के ठेकुआ)"
};

export const RECIPE_HI_DESCRIPTIONS = {
  'kerala-style-payasam': 'चावल दूध में नरम उबालकर गुड़ और नारियल दूध से मीठा किया जाता है, ऊपर घी में तले काजू-किशमिश डाले जाते हैं। गरम परोसें।',
  'mumbai-style-sev-puri': 'चपटी कुरकुरी पापड़ी पर मसालेदार आलू, प्याज-टमाटर, हरी व इमली चटनी डालकर ऊपर सेव बरसाया जाता है। तुरंत परोसें, पापड़ी कुरकुरी रहेगी।',
  'maharashtrian-puran-poli': 'चना दाल-गुड़ का मीठा पूरण नरम गेहूं आटे में भरकर पतला बेलकर घी से सेंका जाता है। गरम घी डालकर परोसें।',
  'homestyle-jalebi': 'मैदा-दही का खमीर उठा घोल कुंडलियों में तलकर केसर चाशनी में डुबोया जाता है। कुरकुरी रसीली जलेबी गरम रबड़ी के साथ परोसें।',
  'bengali-rasgulla': 'फुल-क्रीम दूध फाड़कर छेना चिकना गूंथकर गोले बनाए जाते हैं और हल्की इलायची चाशनी में स्पंजी उबाले जाते हैं। खूब ठंडा करके चाशनी में परोसें।',
  'maharashtrian-kesar-shrikhand': 'टंगे गाढ़े दही को पिसी चीनी, केसर दूध और इलायची के साथ चिकना फेंटकर ठंडा किया जाता है। मेवों से सजाकर बहुत ठंडा परोसें।',
  'gujarati-methi-thepla': 'गेहूं के आटे में ताज़ी मेथी, दही और तिल गूंथकर पतला बेलकर तेल से सेंका जाता है। नरम थेपले दही-अचार के साथ गरम परोसें, सफ़र के लिए भी बढ़िया।',
  'homestyle-rava-upma': 'भुनी सूजी को उबलते पानी में प्याज, गाजर, मटर और राई तड़के के साथ पकाकर नरम फूला उपमा बनता है। नारियल चटनी या अचार के साथ गरम परोसें।',
  'homestyle-pepper-rasam': 'पके टमाटर और इमली का पानी कुटी काली मिर्च, जीरा और लहसुन के साथ उबालकर ऊपर राई तड़का लगाया जाता है। पतला तीखा सूप, चावल या सूप की तरह गरम परोसें।',
  'delhi-style-pani-puri': 'सूजी की कुरकुरी पूरियों में मसालेदार आलू-चना भरावन और इमली चटनी भरकर ठंडा पुदीना पानी डाला जाता है। परोसते ही खाएँ, पूरियाँ जल्दी नरम पड़ जाती हैं।',
  'punjabi-aloo-paratha': 'गेहूं के आटे की नरम लोई में उबले मसालेदार आलू भरकर बेलकर तवे पर घी से सुनहरा सेंका जाता है। दही, मक्खन या अचार के साथ रोज़ का नाश्ता।',
  'homestyle-vegetable-sambar': 'तूर दाल को नरम पकाकर इमली के पानी में सहजन, कद्दू, गाजर व आलू उबाले जाते हैं, सांबर पाउडर मिलता है और ऊपर सरसों का तड़का पड़ता है। चावल, इडली या डोसे के साथ रोज़ का खाना।',
  'masoor-dal-tadka': 'धुली मसूर दाल को नरम पकाकर प्याज-टमाटर के साथ मसाला मिलाया जाता है और ऊपर घी, जीरा व लहसुन का गरम तड़का डाला जाता है। चावल या रोटी के साथ रोज़ का आसान खाना।',
  'gujarati-khaman-dhokla': 'छना बेसन, धीरे मिला पानी, समय पर फ्रूट साल्ट और स्टीम से बना स्पंजी खमन ढोकला। गर्म सरसों-करी पत्ते के तड़के से नम और स्वादिष्ट—नाश्ते या चाय के साथ।',
  'gulab-jamun': 'मिल्क पाउडर, मैदा और घी से बना नरम आटा, धीमी आंच पर तली गोलियाँ और गर्म इलायची सिरप में भीगना—यही घर की गुलाब जामुन है।',
  'karela-fry': 'पतली कटी करेला को नमक लगाकर रखने, निचोड़ने और तेज़ भूनने से कड़वाहट कम होती है। किनारे हल्के कुरकुरे और मसालों की खुशबू—रोटी-दाल के साथ परोसें।',
  'veg-fried-rice': 'ठंडे और अलग किए चावल व तेज़ आंच से बनी इंडो-चाइनीज़ वेज फ्राइड राइस। सब्ज़ियाँ कुरकुरी रहती हैं, दाने चिपकते नहीं और सोया-लहसुन की खुशबू आती है।',
  'pav-bhaji': 'नरम पकाई और अच्छी तरह मैश सब्ज़ियाँ, धीमी आंच पर पके मसाले और ऊपर मक्खन की हल्की चमक—यही घर की पाव भाजी है। मक्खन से सेंके पाव, प्याज और नींबू के साथ परोसें।',
  'mumbai-vada-pav': 'मुंबई का लोकप्रिय शाम का नाश्ता—मसालेदार आलू का मोटा भरावन, हल्का बेसन खोल और सूखी लहसुन चटनी के साथ पाव। सरसों और करी पत्तों की खुशबू इसे घर पर भी वैसा ही बनाती है।',
  'veg-dum-biryani': 'रोज़ की सब्ज़ियों और 70 प्रतिशत उबले बासमती चावल से बनी सरल दम बिरयानी। खड़े मसालों की हल्की खुशबू, अलग दाने और धीमी भाप इसे रोज़ के खाने के लिए उपयोगी बनाती है।',
  'crispy-masala-dosa': 'घर की तवा पर बनने वाला कुरकुरा मसाला दोसा, जिसमें चावल-उड़द का खमीर वाला बैटर पतला फैलाकर सुनहरा किनारा बनाया जाता है। सरसों, करी पत्ते और हल्के मसालों वाला आलू भरावन नरम रहता है।',
  'hyderabadi-dum-biryani': 'शाही मुगलाई परंपरा का लाजवाब व्यंजन। लंबे दानेदार बासमती चावल, केसर युक्त गुनगुने दूध, कुरकुरी सुनहरी बरिस्ता प्याज और खास खड़े मसालों के साथ धीमी कोयला आंच पर पकी सुगंधित दम बिरयानी।',
  'butter-chicken': 'दिल्ली और पंजाब का विश्व प्रसिद्ध व्यंजन। तंदूरी फ्लेवर वाले रसीले चिकन के टुकड़ों को मखमली टमाटर-काजू की ग्रेवी, ताज़ा मक्खन, मलाई और भुनी कसूरी मेथी के साथ धीमी आंच पर पकाया जाता है।',
  'paneer-butter-masala': 'उत्तर भारतीय शाकाहारी दावतों का सबसे लोकप्रिय व्यंजन। ताज़ा नरम पनीर के टुकड़ों को मक्खन और काजू की मखमली ग्रेवी में हल्की मिठास और सुगंधित कसूरी मेथी के साथ तैयार किया जाता है।',
  'mutton-dum-biryani': 'धीमी आंच पर पका मखमली मटन, खुशबूदार केसरिया बासमती चावल, सुनहरे भुने आलू और मीठे इत्र की शाही सुगंध से भरपूर कोलकाता बिरयानी।',
  'sheer-khurma': 'ईद का पारंपरिक शाही मीठा पकवान। गाढ़े मलाईदार दूध में देसी घी में भुनी बारीक सेंवई, भीगे छुआरे और मेवों के साथ धीमी आंच पर पकाया गया।',
  'veg-pulao': 'शुद्ध देसी घी, खिले-खिले बासमती चावल, साबुत खड़े मसाले और ताज़ी रंग-बिरंगी सब्जियों से 50 मिनट में तैयार सुगंधित वेज पुलाव। रायता और पनीर करी के साथ बेहतरीन जोड़ी।',
  'crispy-samosa': 'असली हलवाई स्टाइल कुरकुरा समोसा बिना किसी बुलबुले (no blisters) के। शुद्ध घी के मोयन वाली खस्ता पपड़ी में हींग-अदरक, भुने धनिया और चटपटे आलू-मटर की भरवां स्टफिंग।',
  'kaju-katli': 'शाही भारतीय त्योहारों की सबसे प्रिय मिठाई। उच्च गुणवत्ता वाले काजू के बारीक पाउडर को एक-तार की चाशनी में पकाकर, चांदी के वर्क से सजाकर तैयार की गई मुंह में घुल जाने वाली कतली।',
  'besan-ladoo': 'देसी घी में धीमी आंच पर सिका दानेदार मोटे बेसन का लड्डू, खुशबूदार इलायची और तगार के कुरकुरेपन के साथ। बिना फ्रिज 4 हफ्ते तक ताज़ा रहने वाली दिवाली स्पेशल मिठाई।',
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
  'curd-rice': 'दक्षिण भारत का प्रसिद्ध दही चावल (थायिर सादम)। नरम मैश किए चावल, ताज़ा दही-दूध और देसी घी में राई, उड़द दाल, कढ़ी पत्ते व काजू के तड़के के साथ।',
  'chole-bhature': 'पंजाब का सबसे पसंदीदा स्ट्रीट फूड। गहरे रंग के चटपटे पिंडी छोले, चाय पत्ती की पोटली, अनारदाना और हींग-अदरक के लच्छों के तड़के के साथ तैयार किए गए।',
  'aloo-gobhi-matar': 'हाईवे ढाबा स्टाइल सूखी आलू गोभी मटर की सब्जी। सरसों के तेल में भुने सुनहरे गोभी के फूल, कुरकुरे आलू, मीठी हरी मटर और ताज़ा अदरक के लच्छों के साथ 35 मिनट में तैयार।',
  'matar-paneer': 'रेस्टोरेंट स्टाइल शाही मटर पनीर। प्याज-टमाटर, काजू और भुनी कसूरी मेथी की गाढ़ी मखमली ग्रेवी में मीठी हरी मटर और मुलायम पनीर के टुकड़े।',
  'palak-paneer': 'पौष्टिकता और स्वाद से भरपूर ढाबा स्पेशल डिश। ताज़ा हरी पालक की मखमली प्यूरी में नरम पनीर के टुकड़े और ऊपर से देसी घी में भुने हुए लहसुन का शानदार तड़का।',
  'bhindi-do-pyaza': 'बिना किसी चिपचिपापन के ढाबा स्टाइल चटपटी भिंडी दो प्याज़ा। दो बार भुने प्याज, अमचूर की खटास, अजवाइन और नींबू के रस के साथ 35 मिनट में तैयार।',
  'baingan-bharta': 'सीधी आंच पर भुने बैंगन से बना स्मोकी ढाबा स्टाइल बैंगन का भर्ता। भुने लहसुन, हरी मिर्च, प्याज-टमाटर की धीमी भुनाई और सरसों के तेल की सोंधी महक।',
  'mix-veg-sabzi': 'शादियों और रेस्टोरेंट जैसा शाही मिक्स वेज। गाजर, बीन्स, गोभी, मटर, शिमला मिर्च और सुनहरे पनीर को मखमली मखनी ग्रेवी में मिलाकर तैयार।',
  '10-minute-paneer-stuffed-besan-cheela': 'अजवाइन और हींग के स्वाद से भरपूर कुरकुरा बेसन चीला, जिसके अंदर भरा है ताज़ा चटपटा पनीर और हरा धनिया। 10 मिनट में तैयार हाई-प्रोटीन और ग्लूटेन-फ्री नाश्ता।',
  'bhandare-wali-aloo-tamatar-sabzi-cooker': 'बिना प्याज और बिना लहसुन के मंदिर और भंडारे वाली असली रसेदार आलू टमाटर की सब्जी। हाथ से फोड़े गए आलू, साबुत भुने धनिए, हींग और अमचूर के चटपटे तड़के में तैयार।',
  'instant-suji-rava-uttapam-without-curd': 'बिना दही और बिना घंटों फर्मेंटेशन के सिर्फ 15 मिनट में झटपट सूजी (रवा) उत्तपम। प्याज, टमाटर, शिमला मिर्च और कढ़ी पत्ते की टॉपिंग के साथ जालीदार सॉफ्ट नाश्ता।',
  'dhaba-style-yellow-dal-tadka-15-mins': '15 मिनट में कुकर और डबल तड़के वाली ढाबा स्टाइल पीली दाल तड़का (तूर व मूंग दाल)। देसी घी में लहसुन, साबुत लाल मिर्च और कश्मीरी मिर्च का स्मोकी छौंक।',
  'street-style-masala-maggi-roasted-peanuts': 'पहाड़ों और स्ट्रीट स्टाइल चटपटी मसाला मैगी मात्र ₹35 में। मक्खन में भुनी सब्जियां, पाव भाजी या मैजिक मसाला और ऊपर से कुरकुरी भुनी मूंगफली का अनोखा स्वाद।',
  'bina-oven-tandoori-paneer-tikka-on-tawa': 'घर के तवे पर बनाएं असली धुआंधार ढाबा स्टाइल तंदूरी पनीर टिक्का। गाढ़े टंगे दही, भुने बेसन, सरसों के तेल और कसूरी मेथी के मसाले में लिपटे रसीले पनीर के टुकड़े और जलते कोयले के असली धुंगार तड़के के साथ।',
  'halwai-style-crispy-khasta-moong-dal-kachori': 'हलवाईयों का सीक्रेट खस्ता कचौरी फॉर्मूला। शुद्ध देसी घी के मोयन वाली कुरकुरी परत में दरदरी पिसी मूंग दाल, भुनी सौंफ, हींग और खड़े मसालों की चटपटी सूखी भरावन। धीमी आंच पर तली हुई बिना फटने वाली कचौरी।',
  'mumbai-street-style-tawa-pulao-leftover-rice': 'मुंबई जुहू बीच का मशहूर चटपटा तवा पुलाव। बचे हुए ठंडे बासमती चावल को अमूल बटर, शिमला मिर्च, उबले आलू, हरी मटर और पाव भाजी मसाले के साथ तेज़ आंच पर 15 मिनट में तैयार किया गया स्वादिष्ट भोजन।',
  'delhi-style-crispy-aloo-tikki-chaat': 'चांदनी चौक जैसी करारी और कुरकुरी आलू टिक्की। ठंडे उबले आलुओं में भीगे पोहे की बाइंडिंग, अंदर भुनी हरी मटर की स्टफिंग, ऊपर से ठंडा मीठा दही, सोंठ और तीखी हरी चटनी का लाजवाब स्वाद।',
  'bina-maida-atta-veg-momos-in-kadhai': 'बिना स्टीमर और बिना मैदा के घर की कढ़ाई में साधारण छलनी पर भाप में पकाए गए पौष्टिक गेहूं के आटे के वेज मोमोज़। अंदर क्रंची सब्जियों की चटपटी स्टफिंग और तीखी लाल मोमोज़ चटनी के साथ।',
  'sabudana-khichdi-navratri-vrat': 'नवरात्रि व्रत स्पेशल खिली-खिली साबूदाना खिचड़ी। 1:1 के सही पानी में भीगा साबूदाना, दरदरी भुनी मूंगफली का सुरक्षात्मक लेप, जीरा, कढ़ी पत्ता और देसी घी में सिंकते आलू। बिना चिपके मोतियों जैसी खिली रेसिपी।',
  'restaurant-style-dal-makhani-cooker': 'ढाबा और रेस्टोरेंट जैसी मखमली दाल मखनी अब प्रेशर कुकर में 55 मिनट में। हथेलियों से रगड़कर धोई गई काली उड़द और राजमा, टमाटर की प्यूरी, ढेर सारा मक्खन, कसूरी मेथी और मलाई का जादुई संगम।',
  'dhaba-style-rajma-chawal-cooker': 'असली पंजाबी ढाबा स्टाइल रसेदार राजमा चावल कुकर में। कद्दूकस किए प्याज की धीमी भुनाई, साबुत खड़े मसाले और पके राजमा को मैश करके बनाई गई गाढ़ी मखमली तरी बिना किसी कॉर्नफ्लोर के।',
  'restaurant-style-jeera-rice-fluffy': 'शादियों और रेस्टोरेंट जैसा एक-एक दाना खिला हुआ जीरा राइस। पुराने बासमती चावल, देसी घी में चटकते जीरे व खड़े मसालों की खुशबू, और नींबू की कुछ बूंदों से चमकते हुए लंबे-लंबे मोती जैसे चावल।',
  'indori-kanda-poha-10-min-breakfast': 'इंदौर और मुंबई की गलियों का मशहूर सॉफ्ट कांदा पोहा। जाड़े पोहे को छलनी में धोकर पहले से सीज़न करने की ट्रिक, तली मूंगफली, मुलायम प्याज, उबले आलू और 2 मिनट की हल्की भाप से बनता है रुई जैसा कोमल नाश्ता।',
  'royal-shahi-pulao': 'नवाबी दावतों जैसा शाही वेज पुलाव। पुराने बासमती चावल की परतों में केसरिया दूध, देसी घी में तली बरिस्ता, कुरकुरे काजू-किशमिश, मुलायम पनीर और रंग-बिरंगी सब्जियों की शाही खुशबू।',
  'tikka-dum-biryani': 'रेस्टोरेंट स्टाइल पनीर टिक्का दम बिरयानी घर पर। तवे पर सेके स्मोकी मसाला पनीर, 70% उबले केसरिया बासमती चावल, तली प्याज और पुदीने की परतें, फिर धीमी दम आंच पर सीलबंद पकाई गई।',
  'imli-ki-chutney': 'समोसा, कचौरी, आलू टिक्की और दही भल्ले का स्वाद दोगुना करने वाली चमकदार खट्टी-मीठी इमली की चटनी। इमली, गुड़, भुना जीरा, सौंफ और सोंठ से बनी बाज़ार जैसी सोंठ चटनी।',
  'malai-kofta-curry': 'शादियों और रेस्टोरेंट जैसी मलाई कोफ्ता करी। काजू-किशमिश भरी मुलायम पनीर-आलू की कोफ्तियां, मखमली टमाटर-काजू की मखनी ग्रेवी, ताज़ी मलाई और कसूरी मेथी की भीनी खुशबू।',
  'panchamrit-recipe': "पंचामृत पूजा, सत्यनारायण कथा और जन्माष्टमी का सबसे पवित्र पांच-अमृत प्रसाद है। कच्चे गाय के दूध, ताज़े दही, शुद्ध देसी घी, शहद और मिश्री से बिना गैस जलाए सिर्फ 5 मिनट में तैयार होता है, जिसे तुलसी दल और सूखे मेवों से सजाया जाता है।",
  'ragi-ambali-recipe': "रागी अंबली (जिसे रागी कूज़ या नाचनी अंबली भी कहते हैं) दक्षिण भारत का बेहद पौष्टिक और पेट को ठंडा रखने वाला प्रोबायोटिक पेय है। रागी के आटे को पकाकर रात भर फर्मेंट किया जाता है और फिर ठंडी छाछ, छोटे प्याज, करी पत्ते और भुने जीरे के साथ परोसा जाता है।",
  'parsi-akuri-recipe': "मुंबई के मशहूर ईरानी कैफे स्टाइल पारसी अकुरी—मक्खन में भुने मीठे प्याज, जीरा, अदरक-लहसुन, टमाटर और ताज़ा धनिये के साथ धीमी आंच पर बने बेहद नरम और मलाईदार मसाला अंडे। मक्खन लगे गरम पाव के साथ परोसें।",
  'dhaniya-panjiri-recipe': "जन्माष्टमी का पारंपरिक धनिया पंजीरी प्रसाद—शुद्ध देसी घी में धीमी आंच पर भुना ताज़ा धनिया पाउडर, कुरकुरे मखाने, खरबूजे के बीज, बादाम, काजू, सूखा नारियल और बूरा चीनी से बना खुशबूदार व व्रत-अनुकूल भोग।",
  'kolkata-jhalmuri-recipe': "कोलकाता के स्ट्रीट स्टाइल जैसी तीखी और चटपटी झालमुड़ी घर पर 5 मिनट में बनाएं—कुरमुरा मुरमुरा, कच्ची घानी सरसों के तेल की झन्नाटेदार महक, भुना भाजा मसाला, मूंगफली, चनाचूर, उबले आलू, प्याज और नींबू का लाजवाब मेल।",
  'chakali-bhajani-recipe': "असली महाराष्ट्रीयन चकली भाजनी रेसिपी—चावल, चना दाल, उड़द दाल, मूंग दाल, जीरा और साबुत धनिये को भूनकर पिसे आटे से बनी दिवाली स्पेशल कुरकुरी, खस्ता और बिना तेल सोखे बनने वाली स्पाइरल चकली।",
  'peri-peri-aloo-paratha': "गेहूं के आटे से बना कुरकुरा पेरी पेरी आलू पराठा, जिसमें भरी है चटपटे पेरी-पेरी मसाले, भुने जीरे, अमचूर और ताज़े हरे धनिये वाली आलू की स्टफिंग। तवे पर मक्खन या घी के साथ सुनहरा सेंककर दही व अचार के साथ परोसें।",
  'makhan-mishri-recipe': "मथुरा-वृंदावन और जन्माष्टमी का पारंपरिक माखन मिश्री भोग—ठंडी मलाई या क्रीम को बर्फ के टुकड़ों के साथ 10 मिनट फेंटकर निकाले गए रुई जैसे सफेद मक्खन में धागे वाली मिश्री, केसर, पिस्ता और तुलसी दल का दिव्य प्रसाद।",
  'rajasthani-churma-ladoo': "असली राजस्थानी चूरमा लड्डू—दरदरे गेहूं के आटे और सूजी की मुठिया को शुद्ध देसी घी में सुनहरा तलकर दरदरा पीसा जाता है, फिर पिघले गुड़, इलायची, जायफल और सफेद खसखस के साथ गोल लड्डू बांधे जाते हैं।",
  'bihari-thekua-recipe': "छठ पूजा का पारंपरिक बिहारी ठेकुआ—बाहर से खस्ता और अंदर से बिस्किट जैसा मुलायम। गेहूं के आटे, शुद्ध गुड़, सौंफ, सूखे नारियल, इलायची और देसी घी के मोयन से बना यह प्रसाद सफर के लिए भी महीनों ताज़ा रहता है।"
};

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
