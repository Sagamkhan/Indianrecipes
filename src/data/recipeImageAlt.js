/**
 * Per-recipe hero image alt text & serving-pairing data.
 *
 * Three distinct, descriptive alt options are generated for every recipe in
 * English and Hindi. The first option is used as the visible hero image alt;
 * the full set is available for editorial, social and image-search use.
 *
 * This file only contains presentation copy. Recipe ingredients, quantities,
 * steps and timers are never touched here.
 */

const RECIPE_IMAGE_SPECS = {
  'hyderabadi-dum-biryani': {
    en: {
      dish: 'Hyderabadi chicken dum biryani',
      vessel: 'a copper handi',
      garnish: 'fried onions, mint and saffron strands',
      texture: 'fluffy saffron rice grains and tender chicken',
      pairing: 'mirchi ka salan and raita'
    },
    hi: {
      dish: 'हैदराबादी चिकन दम बिरयानी',
      vessel: 'तांबे की हांडी',
      garnish: 'तली बरिस्ता, पुदीना और केसर',
      texture: 'खिले केसरिया चावल और मुलायम चिकन',
      pairing: 'मिर्ची का सालन और रायता'
    }
  },
  'butter-chicken': {
    en: {
      dish: 'butter chicken',
      vessel: 'a black iron karahi',
      garnish: 'cream, kasuri methi and ginger juliennes',
      texture: 'silky orange tomato-cashew gravy and charred chicken',
      pairing: 'butter naan and onion salad'
    },
    hi: {
      dish: 'बटर चिकन',
      vessel: 'लोहे की कढ़ाई',
      garnish: 'क्रीम, कसूरी मेथी और अदरक',
      texture: 'मखमली टमाटर-काजू ग्रेवी और भुना चिकन',
      pairing: 'बटर नान और प्याज सलाद'
    }
  },
  'paneer-butter-masala': {
    en: {
      dish: 'shahi paneer butter masala',
      vessel: 'a copper serving bowl',
      garnish: 'cream and coriander',
      texture: 'soft paneer cubes in a glossy cashew-tomato gravy',
      pairing: 'tandoori roti and jeera rice'
    },
    hi: {
      dish: 'शाही पनीर बटर मसाला',
      vessel: 'तांबे के कटोरे',
      garnish: 'क्रीम और धनिया',
      texture: 'चमकदार काजू-टमाटर ग्रेवी में मुलायम पनीर',
      pairing: 'तंदूरी रोटी और जीरा राइस'
    }
  },
  'veg-pulao': {
    en: {
      dish: 'vegetable pulao',
      vessel: 'a brass serving platter',
      garnish: 'fried cashews, peas and coriander',
      texture: 'separate basmati grains, carrots, beans and peas',
      pairing: 'boondi raita and papad'
    },
    hi: {
      dish: 'शाही वेज पुलाव',
      vessel: 'पीतल की थाली',
      garnish: 'भुने काजू, मटर और धनिया',
      texture: 'खिले बासमती चावल, गाजर, बीन्स और मटर',
      pairing: 'बूंदी रायता और पापड़'
    }
  },
  'crispy-samosa': {
    en: {
      dish: 'crispy halwai-style samosas',
      vessel: 'a woven serving basket',
      garnish: 'tamarind chutney and sev',
      texture: 'golden flaky crust and potato-pea filling',
      pairing: 'imli chutney and hot chai'
    },
    hi: {
      dish: 'कुरकुरे हलवाई स्टाइल समोसे',
      vessel: 'बुनी हुई टोकरी',
      garnish: 'इमली की चटनी और सेव',
      texture: 'सुनहरी परतदार छाल और आलू-मटर भरावन',
      pairing: 'इमली की चटनी और गरम चाय'
    }
  },
  'kaju-katli': {
    en: {
      dish: 'kaju katli diamonds',
      vessel: 'a silver-lined mithai box',
      garnish: 'edible silver leaf and slivered pistachios',
      texture: 'smooth fudge-like cashew texture',
      pairing: 'a festive Diwali mithai platter'
    },
    hi: {
      dish: 'काजू कतली',
      vessel: 'चांदी की परत वाले मिठाई डिब्बे',
      garnish: 'चांदी का वर्क और पिस्ता',
      texture: 'चिकनी काजू फज की बनावट',
      pairing: 'दिवाली की मिठाई की थाली'
    }
  },
  'besan-ladoo': {
    en: {
      dish: 'danedar besan ladoos',
      vessel: 'a brass mithai tray',
      garnish: 'slivered almonds and pistachios',
      texture: 'craggy, grainy besan texture',
      pairing: 'Diwali prasad and chai'
    },
    hi: {
      dish: 'दानेदार बेसन लड्डू',
      vessel: 'पीतल की मिठाई ट्रे',
      garnish: 'बादाम और पिस्ता',
      texture: 'दानेदार बेसन की बनावट',
      pairing: 'दिवाली का प्रसाद और चाय'
    }
  },
  'mawa-gujiya': {
    en: {
      dish: 'crispy mawa gujiyas',
      vessel: 'a ceramic festive platter',
      garnish: 'powdered sugar and pistachio',
      texture: 'golden flaky crescent pastry and khoya filling',
      pairing: 'Holi celebrations and masala chai'
    },
    hi: {
      dish: 'खस्ता मावा गुजिया',
      vessel: 'सिरेमिक फेस्टिव थाली',
      garnish: 'पिसी चीनी और पिस्ता',
      texture: 'सुनहरी परतदार अर्धचंद्राकार पेस्ट्री और खोया भरावन',
      pairing: 'होली और मसाला चाय'
    }
  },
  'curd-rice': {
    en: {
      dish: 'South Indian curd rice',
      vessel: 'a traditional clay bowl',
      garnish: 'curry leaves, mustard seeds and pomegranate',
      texture: 'creamy yogurt-coated rice',
      pairing: 'pickle and papad'
    },
    hi: {
      dish: 'दक्षिण भारतीय दही चावल',
      vessel: 'मिट्टी के कटोरे',
      garnish: 'कढ़ी पत्ता, राई और अनार',
      texture: 'दही में लिपटे क्रीमी चावल',
      pairing: 'अचार और पापड़'
    }
  },
  'chole-bhature': {
    en: {
      dish: 'Amritsari chole bhature',
      vessel: 'a steel thali',
      garnish: 'sliced onions, green chilli and coriander',
      texture: 'dark thick chickpea gravy and puffed bhature',
      pairing: 'lassi and onion salad'
    },
    hi: {
      dish: 'अमृतसरी छोले भटूरे',
      vessel: 'स्टील की थाली',
      garnish: 'कटा प्याज, हरी मिर्च और धनिया',
      texture: 'गहरी गाढ़ी छोले की ग्रेवी और फूले भटूरे',
      pairing: 'लस्सी और प्याज सलाद'
    }
  },
  'aloo-gobhi-matar': {
    en: {
      dish: 'dhaba-style aloo gobi matar',
      vessel: 'a black iron kadhai',
      garnish: 'coriander and ginger juliennes',
      texture: 'dry crisp cauliflower, potato wedges and green peas',
      pairing: 'roti and dal tadka'
    },
    hi: {
      dish: 'ढाबा स्टाइल आलू गोभी मटर',
      vessel: 'लोहे की कढ़ाई',
      garnish: 'धनिया और अदरक',
      texture: 'सूखी खिली गोभी, आलू और हरी मटर',
      pairing: 'रोटी और दाल तड़का'
    }
  },
  'matar-paneer': {
    en: {
      dish: 'shahi matar paneer',
      vessel: 'a copper bowl',
      garnish: 'cream and kasuri methi',
      texture: 'soft paneer cubes and green peas in rich gravy',
      pairing: 'butter roti and pulao'
    },
    hi: {
      dish: 'शाही मटर पनीर',
      vessel: 'तांबे के कटोरे',
      garnish: 'क्रीम और कसूरी मेथी',
      texture: 'गाढ़ी ग्रेवी में मुलायम पनीर और हरी मटर',
      pairing: 'बटर रोटी और पुलाव'
    }
  },
  'palak-paneer': {
    en: {
      dish: 'lehsuni palak paneer',
      vessel: 'a cast-iron serving bowl',
      garnish: 'burnt garlic ghee tadka and cream',
      texture: 'vibrant green spinach gravy and soft paneer',
      pairing: 'tandoori roti and jeera rice'
    },
    hi: {
      dish: 'लहसुनी पालक पनीर',
      vessel: 'कास्ट आयरन कटोरे',
      garnish: 'जला लहसुन घी तड़का और क्रीम',
      texture: 'चमकदार हरी पालक ग्रेवी और मुलायम पनीर',
      pairing: 'तंदूरी रोटी और जीरा राइस'
    }
  },
  'bhindi-do-pyaza': {
    en: {
      dish: 'bhindi do pyaza',
      vessel: 'a black iron kadhai',
      garnish: 'coriander and amchur',
      texture: 'crisp non-slimy okra and caramelised onion petals',
      pairing: 'dal and roti'
    },
    hi: {
      dish: 'भिंडी दो प्याज़ा',
      vessel: 'लोहे की कढ़ाई',
      garnish: 'धनिया और अमचूर',
      texture: 'कुरकुरी बिना चिपचिपी भिंडी और कैरेमलाइज़्ड प्याज',
      pairing: 'दाल और रोटी'
    }
  },
  'baingan-bharta': {
    en: {
      dish: 'dhaba-style baingan bharta',
      vessel: 'a rustic clay bowl',
      garnish: 'coriander and a ghee drizzle',
      texture: 'smoky mashed eggplant with visible char',
      pairing: 'roti and onion salad'
    },
    hi: {
      dish: 'ढाबा स्टाइल बैंगन का भर्ता',
      vessel: 'मिट्टी के कटोरे',
      garnish: 'धनिया और घी',
      texture: 'धुआंदार मसला बैंगन',
      pairing: 'रोटी और प्याज सलाद'
    }
  },
  'mix-veg-sabzi': {
    en: {
      dish: 'shahi mix veg sabzi',
      vessel: 'a copper serving dish',
      garnish: 'cream and coriander',
      texture: 'colourful vegetables and paneer in makhani gravy',
      pairing: 'naan and jeera rice'
    },
    hi: {
      dish: 'शाही मिक्स वेज सब्जी',
      vessel: 'तांबे के कटोरे',
      garnish: 'क्रीम और धनिया',
      texture: 'मखनी ग्रेवी में रंगीन सब्जियां और पनीर',
      pairing: 'नान और जीरा राइस'
    }
  },
  '10-minute-paneer-stuffed-besan-cheela': {
    en: {
      dish: 'paneer-stuffed besan cheela',
      vessel: 'a ceramic breakfast plate',
      garnish: 'coriander and green chutney',
      texture: 'crisp golden gram-flour crepe and spiced paneer filling',
      pairing: 'mint chutney and masala chai'
    },
    hi: {
      dish: 'पनीर स्टफ्ड बेसन चीला',
      vessel: 'सिरेमिक नाश्ते की प्लेट',
      garnish: 'धनिया और हरी चटनी',
      texture: 'कुरकुरा सुनहरा बेसन चीला और मसालेदार पनीर भरावन',
      pairing: 'पुदीना चटनी और मसाला चाय'
    }
  },
  'bhandare-wali-aloo-tamatar-sabzi-cooker': {
    en: {
      dish: 'bhandare wali aloo tamatar sabzi',
      vessel: 'a steel serving bowl',
      garnish: 'coriander and hing tadka',
      texture: 'soft potato pieces in a thin tomato gravy',
      pairing: 'puri and kheer'
    },
    hi: {
      dish: 'भंडारे वाली आलू टमाटर सब्जी',
      vessel: 'स्टील के कटोरे',
      garnish: 'धनिया और हींग तड़का',
      texture: 'पतली टमाटर ग्रेवी में मुलायम आलू',
      pairing: 'पूरी और खीर'
    }
  },
  'instant-suji-rava-uttapam-without-curd': {
    en: {
      dish: 'instant suji rava uttapam',
      vessel: 'a cast-iron griddle',
      garnish: 'onion, tomato, chilli and coriander',
      texture: 'spongy golden surface with crunchy vegetables',
      pairing: 'coconut chutney and sambar'
    },
    hi: {
      dish: 'झटपट सूजी रवा उत्तपम',
      vessel: 'कास्ट आयरन तवे',
      garnish: 'प्याज, टमाटर, मिर्च और धनिया',
      texture: 'स्पंजी सुनहरी सतह और कुरकुरी सब्जियां',
      pairing: 'नारियल चटनी और सांबर'
    }
  },
  'dhaba-style-yellow-dal-tadka-15-mins': {
    en: {
      dish: 'dhaba-style yellow dal tadka',
      vessel: 'a copper bowl',
      garnish: 'ghee tadka, garlic and red chilli',
      texture: 'creamy yellow dal with a sizzling tempering',
      pairing: 'steamed rice and roti'
    },
    hi: {
      dish: 'ढाबा स्टाइल पीली दाल तड़का',
      vessel: 'तांबे के कटोरे',
      garnish: 'घी तड़का, लहसुन और लाल मिर्च',
      texture: 'मलाईदार पीली दाल और चटकता तड़का',
      pairing: 'स्टीम राइस और रोटी'
    }
  },
  'street-style-masala-maggi-roasted-peanuts': {
    en: {
      dish: 'street-style masala Maggi',
      vessel: 'a steel plate',
      garnish: 'roasted peanuts, coriander and lemon',
      texture: 'springy noodles, sautéed vegetables and crunchy peanuts',
      pairing: 'masala chai'
    },
    hi: {
      dish: 'स्ट्रीट स्टाइल मसाला मैगी',
      vessel: 'स्टील की प्लेट',
      garnish: 'भुनी मूंगफली, धनिया और नींबू',
      texture: 'लचीली नूडल्स, भुनी सब्जियां और कुरकुरी मूंगफली',
      pairing: 'मसाला चाय'
    }
  },
  'bina-oven-tandoori-paneer-tikka-on-tawa': {
    en: {
      dish: 'tandoori paneer tikka',
      vessel: 'a sizzling iron platter',
      garnish: 'onion rings, lemon and mint chutney',
      texture: 'charred paneer cubes and grilled peppers',
      pairing: 'mint chutney and laccha paratha'
    },
    hi: {
      dish: 'तंदूरी पनीर टिक्का',
      vessel: 'सिज़लिंग लोहे की प्लेट',
      garnish: 'प्याज, नींबू और पुदीना चटनी',
      texture: 'चटके हुए पनीर के टुकड़े और ग्रिल्ड शिमला मिर्च',
      pairing: 'पुदीना चटनी और लच्छा पराठा'
    }
  },
  'halwai-style-crispy-khasta-moong-dal-kachori': {
    en: {
      dish: 'khasta moong dal kachoris',
      vessel: 'a woven basket',
      garnish: 'aloo sabzi and imli chutney',
      texture: 'flaky golden crust and spiced moong dal filling',
      pairing: 'aloo sabzi and imli chutney'
    },
    hi: {
      dish: 'खस्ता मूंग दाल कचौरी',
      vessel: 'बुनी हुई टोकरी',
      garnish: 'आलू सब्जी और इमली चटनी',
      texture: 'परतदार सुनहरी छाल और मसालेदार मूंग दाल भरावन',
      pairing: 'आलू सब्जी और इमली चटनी'
    }
  },
  'mumbai-street-style-tawa-pulao-leftover-rice': {
    en: {
      dish: 'Mumbai street-style tawa pulao',
      vessel: 'a black iron tawa',
      garnish: 'coriander, lemon and sev',
      texture: 'fluffy rice with crunchy vegetables and pav bhaji masala',
      pairing: 'raita and papad'
    },
    hi: {
      dish: 'मुंबई स्ट्रीट स्टाइल तवा पुलाव',
      vessel: 'लोहे के तवे',
      garnish: 'धनिया, नींबू और सेव',
      texture: 'कुरकुरी सब्जियों के साथ खिले चावल और पाव भाजी मसाला',
      pairing: 'रायता और पापड़'
    }
  },
  'delhi-style-crispy-aloo-tikki-chaat': {
    en: {
      dish: 'Delhi-style aloo tikki chaat',
      vessel: 'a steel chaat plate',
      garnish: 'sweet dahi, imli chutney, green chutney and sev',
      texture: 'crisp golden potato patties under creamy yogurt',
      pairing: 'masala chai'
    },
    hi: {
      dish: 'दिल्ली स्टाइल आलू टिक्की चाट',
      vessel: 'स्टील की चाट प्लेट',
      garnish: 'मीठा दही, इमली चटनी, हरी चटनी और सेव',
      texture: 'कुरकुरी सुनहरी आलू टिक्की और मलाईदार दही',
      pairing: 'मसाला चाय'
    }
  },
  'bina-maida-atta-veg-momos-in-kadhai': {
    en: {
      dish: 'whole-wheat atta veg momos',
      vessel: 'a bamboo steamer',
      garnish: 'spicy red chutney and sesame seeds',
      texture: 'soft pleated dumplings with juicy vegetable filling',
      pairing: 'fiery red chutney and clear soup'
    },
    hi: {
      dish: 'गेहूं के आटे के वेज मोमोज़',
      vessel: 'बांस के स्टीमर',
      garnish: 'तीखी लाल चटनी और तिल',
      texture: 'मुलायम प्लीटेड डंपलिंग और रसीला सब्जी भरावन',
      pairing: 'तीखी लाल चटनी और सूप'
    }
  },
  'sabudana-khichdi-navratri-vrat': {
    en: {
      dish: 'sabudana khichdi',
      vessel: 'a steel bowl',
      garnish: 'roasted peanuts, coriander and lemon',
      texture: 'fluffy translucent tapioca pearls with potatoes',
      pairing: 'curd and vrat aloo sabzi'
    },
    hi: {
      dish: 'साबूदाना खिचड़ी',
      vessel: 'स्टील के कटोरे',
      garnish: 'भुनी मूंगफली, धनिया और नींबू',
      texture: 'खिले पारदर्शी साबूदाना और आलू',
      pairing: 'दही और व्रत आलू सब्जी'
    }
  },
  'restaurant-style-dal-makhani-cooker': {
    en: {
      dish: 'creamy dal makhani',
      vessel: 'a copper handi',
      garnish: 'cream, butter and coriander',
      texture: 'slow-cooked black lentils with a buttery finish',
      pairing: 'butter naan and jeera rice'
    },
    hi: {
      dish: 'क्रीमी दाल मखनी',
      vessel: 'तांबे की हांडी',
      garnish: 'क्रीम, मक्खन और धनिया',
      texture: 'धीमी आंच पर पकी काली उड़द दाल और मक्खन',
      pairing: 'बटर नान और जीरा राइस'
    }
  },
  'dhaba-style-rajma-chawal-cooker': {
    en: {
      dish: 'Punjabi rajma chawal',
      vessel: 'a steel thali',
      garnish: 'coriander, onion and lemon',
      texture: 'thick rajma gravy with fluffy basmati rice',
      pairing: 'onion salad and papad'
    },
    hi: {
      dish: 'पंजाबी राजमा चावल',
      vessel: 'स्टील की थाली',
      garnish: 'धनिया, प्याज और नींबू',
      texture: 'गाढ़ी राजमा ग्रेवी और खिले बासमती चावल',
      pairing: 'प्याज सलाद और पापड़'
    }
  },
  'restaurant-style-jeera-rice-fluffy': {
    en: {
      dish: 'fluffy jeera rice',
      vessel: 'a brass bowl',
      garnish: 'ghee-roasted cumin and coriander',
      texture: 'separate basmati grains with toasted cumin',
      pairing: 'dal tadka and raita'
    },
    hi: {
      dish: 'खिला-खिला जीरा राइस',
      vessel: 'पीतल के कटोरे',
      garnish: 'घी में भुना जीरा और धनिया',
      texture: 'अलग-अलग बासमती दाने और भुना जीरा',
      pairing: 'दाल तड़का और रायता'
    }
  },
  'indori-kanda-poha-10-min-breakfast': {
    en: {
      dish: 'Indori kanda poha',
      vessel: 'a steel breakfast plate',
      garnish: 'sev, peanuts, onion and lemon',
      texture: 'soft golden poha with crunchy peanuts',
      pairing: 'masala chai'
    },
    hi: {
      dish: 'इंदौरी कांदा पोहा',
      vessel: 'स्टील की नाश्ते की प्लेट',
      garnish: 'सेव, मूंगफली, प्याज और नींबू',
      texture: 'मुलायम सुनहरा पोहा और कुरकुरी मूंगफली',
      pairing: 'मसाला चाय'
    }
  },
  'royal-shahi-pulao': {
    en: {
      dish: 'shahi vegetable pulao',
      vessel: 'a brass handi',
      garnish: 'saffron, cashews, raisins and birista',
      texture: 'layered saffron rice with paneer and vegetables',
      pairing: 'raita and shahi curry'
    },
    hi: {
      dish: 'शाही रॉयल पुलाव',
      vessel: 'पीतल की हांडी',
      garnish: 'केसर, काजू, किशमिश और बरिस्ता',
      texture: 'केसरिया चावल, पनीर और सब्जियों की परत',
      pairing: 'रायता और शाही करी'
    }
  },
  'tikka-dum-biryani': {
    en: {
      dish: 'paneer tikka dum biryani',
      vessel: 'a sealed clay handi',
      garnish: 'mint, fried onions and saffron',
      texture: 'smoky paneer tikka and layered basmati rice',
      pairing: 'raita and mirchi ka salan'
    },
    hi: {
      dish: 'पनीर टिक्का दम बिरयानी',
      vessel: 'सीलबंद मिट्टी की हांडी',
      garnish: 'पुदीना, तली बरिस्ता और केसर',
      texture: 'स्मोकी पनीर टिक्का और परतदार बासमती चावल',
      pairing: 'रायता और मिर्ची का सालन'
    }
  },
  'imli-ki-chutney': {
    en: {
      dish: 'imli ki chutney',
      vessel: 'a glass serving jar',
      garnish: 'roasted cumin and fennel',
      texture: 'glossy thick sweet-and-tangy tamarind texture',
      pairing: 'samosa, kachori and chaat'
    },
    hi: {
      dish: 'इमली की चटनी',
      vessel: 'कांच के जार',
      garnish: 'भुना जीरा और सौंफ',
      texture: 'चमकदार गाढ़ी खट्टी-मीठी इमली',
      pairing: 'समोसा, कचौरी और चाट'
    }
  },
  'malai-kofta-curry': {
    en: {
      dish: 'malai kofta curry',
      vessel: 'a copper serving bowl',
      garnish: 'cream, coriander and slivered nuts',
      texture: 'soft paneer koftas in a silky tomato-cream gravy',
      pairing: 'butter naan and pulao'
    },
    hi: {
      dish: 'मलाई कोफ्ता करी',
      vessel: 'तांबे के कटोरे',
      garnish: 'क्रीम, धनिया और कटे मेवे',
      texture: 'मखमली टमाटर-क्रीम ग्रेवी में मुलायम पनीर कोफ्ते',
      pairing: 'बटर नान और पुलाव'
    }
  },
  'panchamrit-recipe': {
    "en": {
      "dish": "Panchamrit puja prasad",
      "vessel": "a polished silver katori bowl",
      "garnish": "tulsi leaves, saffron and slivered almonds",
      "texture": "creamy milk-curd nectar with raisins and nuts",
      "pairing": "Dhaniya Panjiri"
    },
    "hi": {
      "dish": "पंचामृत पूजा प्रसाद",
      "vessel": "चांदी की कटोरी",
      "garnish": "तुलसी दल, केसर और कटे बादाम",
      "texture": "क्रीमी दूध-दही का अमृत और मेवे",
      "pairing": "धनिया पंजीरी"
    }
  },
  'ragi-ambali-recipe': {
    "en": {
      "dish": "South Indian Ragi Ambali",
      "vessel": "an earthen clay cup",
      "garnish": "chopped shallots, curry leaves and roasted cumin",
      "texture": "smooth fermented finger millet buttermilk",
      "pairing": "mango pickle"
    },
    "hi": {
      "dish": "दक्षिण भारतीय रागी अंबली",
      "vessel": "मिट्टी के कुल्हड़",
      "garnish": "कटा प्याज, करी पत्ता और भुना जीरा",
      "texture": "फर्मेंटेड रागी और ठंडी छाछ",
      "pairing": "आम का अचार"
    }
  },
  'parsi-akuri-recipe': {
    "en": {
      "dish": "Parsi Akuri scrambled eggs",
      "vessel": "a cast-iron skillet",
      "garnish": "fresh coriander and green chili",
      "texture": "soft creamy spiced egg ribbons",
      "pairing": "buttered toasted pav"
    },
    "hi": {
      "dish": "पारसी अकुरी",
      "vessel": "कास्ट-आयरन पैन",
      "garnish": "ताज़ा हरा धनिया और हरी मिर्च",
      "texture": "मलाईदार मसाला स्क्रैम्बल्ड एग्स",
      "pairing": "बटर पाव"
    }
  },
  'dhaniya-panjiri-recipe': {
    "en": {
      "dish": "Janmashtami Dhaniya Panjiri",
      "vessel": "an ornate brass bowl",
      "garnish": "roasted makhana, pistachios and tulsi",
      "texture": "fragrant roasted coriander powder with dry fruits",
      "pairing": "Panchamrit"
    },
    "hi": {
      "dish": "जन्माष्टमी धनिया पंजीरी",
      "vessel": "पीतल के कटोरे",
      "garnish": "भुने मखाने, पिस्ता और तुलसी",
      "texture": "घी में भुना धनिया और सूखे मेवे",
      "pairing": "पंचामृत"
    }
  },
  'kolkata-jhalmuri-recipe': {
    "en": {
      "dish": "Kolkata street-style Jhalmuri",
      "vessel": "a folded paper cone",
      "garnish": "lime wedge, coriander and peanuts",
      "texture": "crisp puffed rice tossed with chanachur and potato",
      "pairing": "masala chai"
    },
    "hi": {
      "dish": "कोलकाता स्ट्रीट झालमुड़ी",
      "vessel": "कागज़ के कोन",
      "garnish": "नींबू, हरा धनिया और मूंगफली",
      "texture": "कुरमुरा मुरमुरा, चनाचूर और आलू",
      "pairing": "मसाला चाय"
    }
  },
  'chakali-bhajani-recipe': {
    "en": {
      "dish": "Maharashtrian Bhajani Chakli",
      "vessel": "a traditional brass plate",
      "garnish": "white sesame seeds",
      "texture": "crisp spiral pinwheels with sharp ridges",
      "pairing": "Diwali masala chai"
    },
    "hi": {
      "dish": "महाराष्ट्रीयन भाजनी चकली",
      "vessel": "पीतल की थाली",
      "garnish": "सफेद तिल",
      "texture": "कुरकुरी स्पाइरल चकली",
      "pairing": "दिवाली मसाला चाय"
    }
  },
  'peri-peri-aloo-paratha': {
    "en": {
      "dish": "Peri Peri Aloo Paratha",
      "vessel": "a rustic ceramic plate",
      "garnish": "melting white butter and coriander",
      "texture": "crisp blistered wheat flatbread with spicy red potato stuffing",
      "pairing": "boondi raita and pickle"
    },
    "hi": {
      "dish": "पेरी पेरी आलू पराठा",
      "vessel": "सिरेमिक प्लेट",
      "garnish": "सफेद मक्खन और हरा धनिया",
      "texture": "सुनहरा कुरकुरा पराठा और तीखा आलू भरावन",
      "pairing": "बूंदी रायता और अचार"
    }
  },
  'makhan-mishri-recipe': {
    "en": {
      "dish": "Janmashtami Makhan Mishri",
      "vessel": "an earthen clay matki pot",
      "garnish": "rock sugar crystals, pistachios and tulsi",
      "texture": "fluffy snow-white homemade butter",
      "pairing": "Panchamrit bhog"
    },
    "hi": {
      "dish": "जन्माष्टमी माखन मिश्री",
      "vessel": "मिट्टी की मटकी",
      "garnish": "मिश्री के दाने, पिस्ता और तुलसी",
      "texture": "रुई जैसा ताज़ा सफेद मक्खन",
      "pairing": "पंचामृत भोग"
    }
  },
  'rajasthani-churma-ladoo': {
    "en": {
      "dish": "Rajasthani Churma Ladoo",
      "vessel": "a hammered brass platter",
      "garnish": "white poppy seeds, pistachios and rose petals",
      "texture": "coarse golden wheat-jaggery ladoos",
      "pairing": "Dal Baati"
    },
    "hi": {
      "dish": "राजस्थानी चूरमा लड्डू",
      "vessel": "पीतल की थाली",
      "garnish": "सफेद खसखस, पिस्ता और गुलाब की पंखुड़ियां",
      "texture": "दरदरे गेहूं-गुड़ के लड्डू",
      "pairing": "दाल बाटी"
    }
  },
  'bihari-thekua-recipe': {
    "en": {
      "dish": "Bihari Chhath Puja Thekua",
      "vessel": "a woven bamboo basket",
      "garnish": "traditional leaf mould impressions",
      "texture": "crisp deep-golden wheat-jaggery cookies",
      "pairing": "evening tea"
    },
    "hi": {
      "dish": "बिहारी छठ पूजा ठेकुआ",
      "vessel": "बांस की टोकरी",
      "garnish": "पारंपरिक सांचे की डिज़ाइन",
      "texture": "खस्ता सुनहरे गुड़ के ठेकुआ",
      "pairing": "शाम की चाय"
    }
  },
  "gajar-ka-halwa-recipe": {
      "en": {
          "dish": "Gajar Ka Halwa",
          "vessel": "a hammered copper kadhai",
          "garnish": "roasted cashews, almonds, pistachios and mawa crumbs",
          "texture": "glossy ruby-red carrot halwa",
          "pairing": "warm rabri"
      },
      "hi": {
          "dish": "गाजर का हलवा",
          "vessel": "तांबे की कढ़ाई",
          "garnish": "भुने काजू, बादाम और पिस्ता",
          "texture": "चमकदार लाल दानेदार हलवा",
          "pairing": "गरम रबड़ी"
      }
  },
  "sarson-ka-saag-makki-roti": {
      "en": {
          "dish": "Punjabi Sarson Ka Saag and Makki Ki Roti",
          "vessel": "a brass thali and clay handi",
          "garnish": "white makhan and red chili garlic tadka",
          "texture": "velvety green saag and crisp corn rotis",
          "pairing": "sliced onions and jaggery"
      },
      "hi": {
          "dish": "पंजाबी सरसों का साग और मक्की की रोटी",
          "vessel": "मिट्टी की हांडी और पीतल की थाली",
          "garnish": "सफेद मक्खन और लाल मिर्च का तड़का",
          "texture": "मखमली हरा साग और सुनहरी मक्की की रोटी",
          "pairing": "कटा प्याज और गुड़"
      }
  },
  "til-gud-ladoo-recipe": {
      "en": {
          "dish": "Makar Sankranti Til Gud Ladoo",
          "vessel": "an ornate brass platter",
          "garnish": "toasted white sesame seeds and crushed peanuts",
          "texture": "golden-brown round sesame jaggery ladoos",
          "pairing": "masala chai"
      },
      "hi": {
          "dish": "मकर संक्रांति तिल गुड़ के लड्डू",
          "vessel": "सजी हुई पीतल की थाली",
          "garnish": "भुने सफेद तिल और मूंगफली के दाने",
          "texture": "सुनहरे गोल तिल-गुड़ के लड्डू",
          "pairing": "मसाला चाय"
      }
  },
  "kadai-paneer-recipe": {
      "en": {
          "dish": "restaurant-style Kadai Paneer",
          "vessel": "a black iron kadhai",
          "garnish": "fresh ginger juliennes and chopped coriander",
          "texture": "seared paneer cubes with crisp bell peppers in rich masala",
          "pairing": "garlic butter naan"
      },
      "hi": {
          "dish": "रेस्टोरेंट स्टाइल कढ़ाई पनीर",
          "vessel": "लोहे की कढ़ाई",
          "garnish": "अदरक के लच्छे और हरा धनिया",
          "texture": "भुने पनीर व कुरकुरी शिमला मिर्च की मसालेदार ग्रेवी",
          "pairing": "गार्लिक बटर नान"
      }
  },
  "indian-masala-chai-recipe": {
      "en": {
          "dish": "Indian Masala Chai",
          "vessel": "terracotta kulhad cups",
          "garnish": "subtle saffron strands and whole spices",
          "texture": "frothy caramel-brown spiced milk tea",
          "pairing": "crispy pakoras"
      },
      "hi": {
          "dish": "भारतीय मसाला चाय",
          "vessel": "मिट्टी के कुल्हड़",
          "garnish": "केसर के रेशे, अदरक और साबुत इलायची",
          "texture": "झागदार कड़क मसाला चाय",
          "pairing": "गरम पकौड़े"
      }
  },
  "garlic-butter-naan-tawa": {
      "en": {
          "dish": "tawa Garlic Butter Naan",
          "vessel": "a rustic wooden board",
          "garnish": "melted butter, minced garlic and fresh coriander",
          "texture": "blistered, soft puffed flatbreads",
          "pairing": "dal makhani"
      },
      "hi": {
          "dish": "तवा गार्लिक बटर नान",
          "vessel": "लकड़ी के बोर्ड",
          "garnish": "पिघला मक्खन, कटा लहसुन और हरा धनिया",
          "texture": "फूला हुआ तंदूरी चित्तीदार नान",
          "pairing": "दाल मखनी"
      }
  },
  "soft-idli-coconut-chutney": {
      "en": {
          "dish": "soft South Indian Idlis and Coconut Chutney",
          "vessel": "a banana leaf lined steel thali",
          "garnish": "mustard seeds and crisp curry leaves",
          "texture": "cloud-soft snow-white steamed rice cakes",
          "pairing": "steaming hot vegetable sambar"
      },
      "hi": {
          "dish": "सॉफ्ट इडली और नारियल चटनी",
          "vessel": "केले के पत्ते सजी स्टील की थाली",
          "garnish": "राई और करी पत्ते का तड़का",
          "texture": "रुई जैसी सफेद स्पंजी इडली",
          "pairing": "गरम सांभर"
      }
  },
  "tandoori-chicken-without-oven": {
      "en": {
          "dish": "smoky Tandoori Chicken without oven",
          "vessel": "a sizzling cast-iron platter",
          "garnish": "lemon wedges, pickled onion rings and fresh coriander",
          "texture": "charred vibrant crimson roasted chicken legs",
          "pairing": "green mint chutney"
      },
      "hi": {
          "dish": "तवा तंदूरी चिकन",
          "vessel": "सिज़लिंग कास्ट-आयरन प्लेट",
          "garnish": "नींबू, प्याज के छल्ले और धनिया पत्ती",
          "texture": "धुआंधार भुना हुआ लाल जूसी तंदूरी चिकन",
          "pairing": "हरी पुदीना चटनी"
      }
  },
  "chawal-ki-kheer-recipe": {
      "en": {
          "dish": "creamy saffron Chawal Ki Kheer",
          "vessel": "an ornate silver bowl",
          "garnish": "slivered pistachios, almonds, raisins and dried rose petals",
          "texture": "rabri-thick Indian rice pudding",
          "pairing": "warm poori and aloo sabzi"
      },
      "hi": {
          "dish": "केसरिया चावल की खीर",
          "vessel": "चांदी के कटोरे",
          "garnish": "पिस्ता, बादाम, किशमिश और गुलाब की पंखुड़ियाँ",
          "texture": "गाढ़ी रबड़ीदार खीर",
          "pairing": "गरम पूरी और आलू की सब्जी"
      }
  },
  "masala-moong-dal-khichdi": {
      "en": {
          "dish": "Masala Moong Dal Khichdi",
          "vessel": "a brass-lined earthen bowl",
          "garnish": "golden garlic ghee tadka, dried red chilies and coriander",
          "texture": "creamy golden lentil rice khichdi",
          "pairing": "roasted papad, yogurt and mango pickle"
      },
      "hi": {
          "dish": "मसाला मूंग दाल खिचड़ी",
          "vessel": "पीतल के मिट्टी वाले कटोरे",
          "garnish": "लहसुन-जीरा घी तड़का, लाल मिर्च और हरा धनिया",
          "texture": "मखमली सुनहरी दाल खिचड़ी",
          "pairing": "भुना पापड़, दही और आम का अचार"
      }
  }
};

export function getRecipeImageSpec(recipeOrSlug, lang = 'en') {
  const slug = typeof recipeOrSlug === 'string'
    ? recipeOrSlug
    : (recipeOrSlug?.slug || recipeOrSlug?.id || '');
  const spec = RECIPE_IMAGE_SPECS[slug];
  if (!spec) return null;
  return spec[lang === 'hi' ? 'hi' : 'en'];
}

export function getRecipeImageAltOptions(recipeOrSlug, lang = 'en') {
  const spec = getRecipeImageSpec(recipeOrSlug, lang);
  if (!spec) return [];

  if (lang === 'hi') {
    return [
      `${spec.dish} का क्लोज़-अप, ${spec.vessel} में ${spec.garnish} से सजा हुआ, ${spec.texture} के साथ।`,
      `${spec.pairing} के साथ परोसा गया ${spec.dish}, ऊपर ${spec.garnish}, देसी भारतीय थाली की तस्वीर।`,
      `${spec.vessel} में भाप उठाता ${spec.dish}, जिसमें ${spec.texture} और ${spec.garnish} साफ दिखाई दे रहे हैं, परोसने के लिए तैयार।`
    ];
  }

  return [
    `Close-up of freshly made ${spec.dish} in ${spec.vessel}, garnished with ${spec.garnish}, showing ${spec.texture}.`,
    `Freshly made ${spec.dish} served with ${spec.pairing}, topped with ${spec.garnish}, on a rustic Indian dining table.`,
    `Steaming ${spec.dish} in ${spec.vessel}, with ${spec.texture} and ${spec.garnish} clearly visible, ready to serve.`
  ];
}

export function getRecipePairing(recipeOrSlug, lang = 'en') {
  const spec = getRecipeImageSpec(recipeOrSlug, lang);
  return spec?.pairing || (lang === 'hi' ? 'गरम रोटी और दाल' : 'warm roti and dal');
}

export default RECIPE_IMAGE_SPECS;
