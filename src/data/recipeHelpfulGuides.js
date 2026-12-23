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
  },

  'butter-chicken': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Quick kitchen notes for velvety makhani gravy, smart swaps, leftovers and serving pairings.',

      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Boiling the gravy after adding cream',
            fix: 'Lower the flame before stirring in cream or butter. Hard boiling splits dairy and leaves an oily pool on top.'
          },
          {
            mistake: 'Using sour, watery tomatoes without cooking them down',
            fix: 'Use ripe red tomatoes, simmer with cashews until soft, blend smooth and strain through a fine sieve for restaurant sheen.'
          },
          {
            mistake: 'Dry, overcooked chicken pieces',
            fix: 'Use boneless thigh meat and sear on medium-high just until charred at the edges; finish simmering in gravy for 5–6 minutes only.'
          }
        ]
      },

      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Fresh malai or cashew paste',
            swap: 'Instead of heavy cream',
            impact: 'Lighter dairy note; whisk homemade malai smooth with 1 tbsp milk before adding.'
          },
          {
            ingredient: 'Jaggery or honey',
            swap: 'Instead of white sugar',
            impact: 'Adds mild caramel depth that balances tomato acidity; use half the sugar amount first.'
          },
          {
            ingredient: 'Roasted paneer or soya chunks',
            swap: 'Instead of chicken',
            impact: 'Keeps the same makhani base; simmer paneer only 3 minutes so it stays soft.'
          },
          {
            ingredient: 'Smoked paprika + pinch of cumin',
            swap: 'Instead of charcoal dhungar',
            impact: 'Gives subtle smokiness without lighting charcoal indoors.'
          }
        ]
      },

      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3–4 days',
        freezerDays: 'Up to 1 month (30 days)',
        storageNotes:
          'Cool completely within 2 hours and store in an airtight glass container. For freezing, leave out fresh cream garnish and add it only when reheating.',
        reheatingSteps: [
          'Stovetop: warm in a pan on low heat with 2–3 tbsp warm water or milk, stirring gently until simmering. Do not boil hard.',
          'Microwave: cover loosely and heat in 45–60 second bursts, stirring between intervals until piping hot.',
          'Reheat only once and discard leftovers left out past 2 hours.'
        ]
      },

      servingSuggestions: {
        heading: 'Serving Suggestions',
        items: [
          { pairing: 'Garlic naan or lachha paratha', why: 'Blistered flatbread scoops up the rich tomato-butter gravy cleanly.' },
          { pairing: 'Jeera basmati rice', why: 'Light, fluffy rice absorbs extra sauce without feeling heavy.' },
          { pairing: 'Sirke wala pyaz (pickled onions)', why: 'Crisp acidity cuts through butter and cream richness.' },
          { pairing: 'Cucumber-mint raita', why: 'Cools warm Kashmiri chili and garam masala notes.' },
          { pairing: 'Fresh lemon wedge', why: 'A squeeze right before serving brightens the entire bowl.' }
        ]
      },

      troubleshooting: {
        heading: 'Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Gravy tastes too sour', cause: 'Under-ripe tomatoes or short simmering', fix: 'Simmer 5 minutes longer and stir in 1/2 tsp sugar or honey.' },
          { problem: 'Gravy is too thin', cause: 'Too much water added while blending', fix: 'Simmer uncovered on low until it coats the back of a spoon.' },
          { problem: 'Cream curdled or split', cause: 'High heat when dairy was added', fix: 'Remove from flame, cool 1 minute, whisk in 2 tbsp warm milk.' },
          { problem: 'Chicken turned rubbery', cause: 'Over-simmering breast pieces', fix: 'Switch to thighs and simmer just 5–6 minutes in the gravy.' },
          { problem: 'Flat colour', cause: 'Regular chili used instead of Kashmiri', fix: 'Bloom 1 tsp Kashmiri red chili powder in warm butter at the end.' }
        ]
      }
    },

    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'मखमली मखनी ग्रेवी, आसान विकल्प, बचे हुए भोजन के भंडारण और परोसने के लिए व्यावहारिक सुझाव।',

      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के उपाय',
        items: [
          {
            mistake: 'क्रीम डालने के बाद ग्रेवी को तेज़ उबालना',
            fix: 'क्रीम या मक्खन मिलाते समय आँच धीमी कर दें। तेज़ उबाल से क्रीम फट सकती है और ऊपर तेल तैरने लगता है।'
          },
          {
            mistake: 'कच्चे या खट्टे टमाटर को बिना छाने इस्तेमाल करना',
            fix: 'पके लाल टमाटर को काजू के साथ नरम होने तक पकाएँ, बारीक पीसें और छन्नी से छान लें।'
          },
          {
            mistake: 'चिकन को ज़्यादा पकाकर सूखा कर देना',
            fix: 'बोनलेस थाई पीस लें और ग्रेवी में डालने के बाद केवल 5–6 मिनट धीमी आँच पर पकाएँ।'
          }
        ]
      },

      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'ताज़ी मलाई या काजू पेस्ट',
            swap: 'गाढ़ी क्रीम की जगह',
            impact: 'घर की मलाई को 1 बड़े चम्मच दूध के साथ फेंटकर डालें।'
          },
          {
            ingredient: 'गुड़ या शहद',
            swap: 'चीनी की जगह',
            impact: 'टमाटर की खटास को हल्की सौंधी मिठास के साथ संतुलित करता है।'
          },
          {
            ingredient: 'पनीर या सोया चंक्स',
            swap: 'चिकन की जगह',
            impact: 'वही मखनी ग्रेवी शाकाहारी बन जाती है; पनीर को सिर्फ़ 3 मिनट उबालें।'
          },
          {
            ingredient: 'भुना जीरा और स्मोक्ड पेपरिका',
            swap: 'कोयले के धुंगार की जगह',
            impact: 'घर के अंदर बिना कोयला जलाए हल्का स्मोकी स्वाद मिलता है।'
          }
        ]
      },

      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ लाइफ',
        fridgeDays: '3–4 दिन',
        freezerDays: '1 महीने (30 दिन) तक',
        storageNotes:
          '2 घंटे के भीतर ठंडा कर एयरटाइट काँच के डिब्बे में फ्रिज में रखें। फ्रीज़ करते समय ऊपर से क्रीम न डालें; गर्म करते वक्त ही मिलाएँ।',
        reheatingSteps: [
          'गैस पर: पैन में 2–3 बड़े चम्मच गर्म पानी या दूध मिलाकर धीमी आँच पर धीरे गर्म करें; तेज़ न उबालें।',
          'माइक्रोवेव: हल्के ढक्कन से ढककर 45–60 सेकंड के अंतराल में चलाते हुए गर्म करें।',
          'केवल एक बार ही दोबारा गर्म करें।'
        ]
      },

      servingSuggestions: {
        heading: 'परोसने के सुझाव',
        items: [
          { pairing: 'गार्लिक नान या लच्छा पराठा', why: 'गाढ़ी मखनी ग्रेवी को आराम से समेटने के लिए सबसे अच्छा जोड़।' },
          { pairing: 'जीरा बासमती चावल', why: 'खिले हुए हल्के चावल ग्रेवी के स्वाद को संतुलित रखते हैं।' },
          { pairing: 'सिरके वाला प्याज़', why: 'खट्टा कुरकुरापन मक्खन-क्रीम की भारीपन कम करता है।' },
          { pairing: 'खीरा-पुदीना रायता', why: 'गरम मसाले और मिर्च की तीखास को शांत करता है।' },
          { pairing: 'ताज़ा नींबू', why: 'परोसते समय कुछ बूँदें स्वाद को ताज़गी देती हैं।' }
        ]
      },

      troubleshooting: {
        heading: 'समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'ग्रेवी ज़्यादा खट्टी लगे', cause: 'कच्चे टमाटर या कम भुनना', fix: '5 मिनट और पकाएँ और आधा छोटा चम्मच चीनी या शहद मिलाएँ।' },
          { problem: 'ग्रेवी पतली रह जाए', cause: 'पीसते समय ज़्यादा पानी डालना', fix: 'बिना ढके धीमी आँच पर गाढ़ा होने तक पकाएँ।' },
          { problem: 'क्रीम फट जाए', cause: 'तेज़ आँच पर डेयरी डालना', fix: 'गैस बंद कर 1 मिनट ठंडा करें, फिर 2 बड़े चम्मच गुनगुना दूध फेंटें।' },
          { problem: 'चिकन सख़्त हो जाए', cause: 'ब्रेस्ट पीस ज़्यादा देर पकना', fix: 'थाई पीस इस्तेमाल करें और 5–6 मिनट से ज़्यादा न उबालें।' },
          { problem: 'रंग फीका लगे', cause: 'साधारण लाल मिर्च का उपयोग', fix: 'अंत में गुनगुने मक्खन में 1 छोटा चम्मच कश्मीरी मिर्च मिलाकर डालें।' }
        ]
      }
    }
  },

  'paneer-butter-masala': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Essential checks for soft paneer cubes, silky tomato-cashew gravy, swaps and reheating.',

      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Boiling paneer cubes for too long',
            fix: 'Soak cubed paneer in warm salted water for 10 minutes before cooking, and simmer in the gravy for just 2–3 minutes.'
          },
          {
            mistake: 'Skipping the strainer step',
            fix: 'Strain the blended tomato-cashew puree so tomato seeds and whole-spice flecks do not make the sauce grainy.'
          },
          {
            mistake: 'Adding kasuri methi straight from the packet',
            fix: 'Dry-toast kasuri methi for 20 seconds and crush between your palms so its aroma blooms cleanly.'
          }
        ]
      },

      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Melon seeds (magaz) or almonds', swap: 'Instead of cashews', impact: 'Gives creamy body with a slightly lighter nut flavour; soak and peel almonds first.' },
          { ingredient: 'Tofu (firm)', swap: 'Instead of paneer', impact: 'Dairy-free option; pan-sear lightly so pieces hold shape in gravy.' },
          { ingredient: 'Homemade malai', swap: 'Instead of heavy cream', impact: 'Equally rich; whisk smooth before stirring into warm gravy.' },
          { ingredient: 'Jain (no onion/garlic)', swap: 'Skip onion and garlic', impact: 'Add 1 tbsp extra soaked cashews and a pinch of hing for balanced body.' }
        ]
      },

      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: 'Up to 3 weeks (gravy only)',
        storageNotes:
          'Store cooled curry in an airtight container. Freeze only the gravy — paneer turns crumbly after thawing, so add fresh paneer when reheating.',
        reheatingSteps: [
          'Stovetop: simmer gently on low with 2 tbsp warm water or milk for 3–4 minutes until heated through.',
          'Microwave: heat covered in 45-second bursts, stirring gently so paneer cubes stay whole.',
          'Serve hot right away and reheat only once.'
        ]
      },

      servingSuggestions: {
        heading: 'Serving Suggestions',
        items: [
          { pairing: 'Butter naan or tandoori roti', why: 'Soft flatbread matches the velvety gravy texture.' },
          { pairing: 'Tawa phulka with ghee', why: 'A lighter everyday pairing for weeknight dinners.' },
          { pairing: 'Peas pulao or jeera rice', why: 'Mild spiced rice keeps paneer as the star.' },
          { pairing: 'Laccha onion with chaat masala', why: 'Crunchy contrast to smooth cashew-tomato sauce.' },
          { pairing: 'Mint-coriander chutney', why: 'Adds fresh herbaceous brightness on the side.' }
        ]
      },

      troubleshooting: {
        heading: 'Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Paneer feels rubbery', cause: 'Simmered too long or fried too hard', fix: 'Soak cubes in warm salted water and add only in the last 2–3 minutes.' },
          { problem: 'Grainy gravy texture', cause: 'Puree not strained or cashews under-soaked', fix: 'Soak cashews 20 minutes in hot water, blend longer, and strain.' },
          { problem: 'Too sweet', cause: 'Excess sugar or very sweet tomatoes', fix: 'Balance with a pinch of garam masala and a few drops of lemon juice.' },
          { problem: 'Butter separating on top', cause: 'Gravy boiled on high after adding butter', fix: 'Whisk in 2 tbsp warm milk off the flame to re-emulsify.' },
          { problem: 'Raw tomato taste', cause: 'Masala not cooked down before water', fix: 'Cook puree until glossy and slightly darker before thinning.' }
        ]
      }
    },

    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'मुलायम पनीर, रेशमी काजू-टमाटर ग्रेवी, आसान विकल्प और भंडारण के लिए उपयोगी सुझाव।',

      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के उपाय',
        items: [
          {
            mistake: 'पनीर के टुकड़ों को ज़्यादा देर उबालना',
            fix: 'पनीर को पकाने से पहले 10 मिनट गुनगुने नमकीन पानी में भिगोएँ और ग्रेवी में केवल 2–3 मिनट पकाएँ।'
          },
          {
            mistake: 'पिसी ग्रेवी को बिना छाने डालना',
            fix: 'टमाटर-काजू के पेस्ट को बारीक छन्नी से छान लें ताकि बीज और रेशे निकल जाएँ और ग्रेवी मखमली बने।'
          },
          {
            mistake: 'कसूरी मेथी को सीधे पैकेट से डालना',
            fix: 'इसे 20 सेकंड हल्का भूनकर हथेलियों से मसलकर डालें ताकि असली खुशबू उभरे।'
          }
        ]
      },

      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'मगज़ (खरबूजे के बीज) या बादाम', swap: 'काजू की जगह', impact: 'हल्के नटी स्वाद के साथ अच्छी गाढ़ी ग्रेवी देता है।' },
          { ingredient: 'फ़र्म टोफ़ू', swap: 'पनीर की जगह', impact: 'डेयरी-फ्री विकल्प; पहले हल्का सुनहरा सेंक लें।' },
          { ingredient: 'घर की ताज़ी मलाई', swap: 'हैवी क्रीम की जगह', impact: 'अच्छी तरह फेंटकर धीमी आँच पर मिलाएँ।' },
          { ingredient: 'जैन संस्करण', swap: 'प्याज़-लहसुन के बिना', impact: '1 बड़ा चम्मच अतिरिक्त भीगे काजू और चुटकी हींग मिलाएँ।' }
        ]
      },

      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ लाइफ',
        fridgeDays: '3 दिन',
        freezerDays: '3 सप्ताह तक (केवल ग्रेवी)',
        storageNotes:
          'ठंडी सब्ज़ी एयरटाइट डिब्बे में फ्रिज में रखें। फ्रीज़ केवल ग्रेवी करें — पिघलने के बाद पनीर बिखर सकता है।' ,
        reheatingSteps: [
          'गैस पर: 2 बड़े चम्मच गुनगुना पानी या दूध मिलाकर धीमी आँच पर 3–4 मिनट गर्म करें।',
          'माइक्रोवेव: ढककर 45 सेकंड के अंतराल में हल्के से चलाते हुए गर्म करें।',
          'सिर्फ़ एक बार ही दोबारा गर्म करें।'
        ]
      },

      servingSuggestions: {
        heading: 'परोसने के सुझाव',
        items: [
          { pairing: 'बटर नान या तंदूरी रोटी', why: 'मखनी ग्रेवी के साथ पारंपरिक और स्वादिष्ट जोड़ी।' },
          { pairing: 'घी लगा तवा फुल्का', why: 'रोज़मर्रा के हल्के खाने के लिए बेहतरीन विकल्प।' },
          { pairing: 'मटर पुलाव या जीरा चावल', why: 'हल्के सुगंधित चावल पनीर के स्वाद को उभारते हैं।' },
          { pairing: 'लच्छा प्याज़ और चाट मसाला', why: 'मुलायम ग्रेवी के साथ कुरकुरा स्वाद।' },
          { pairing: 'पुदीना-धनिया चटनी', why: 'थाली में ताज़गी और हल्का तीखापन जोड़ती है।' }
        ]
      },

      troubleshooting: {
        heading: 'समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'पनीर रबर जैसा सख़्त', cause: 'ज़्यादा उबालना या कड़ा तलना', fix: 'गुनगुने नमकीन पानी में भिगोएँ और अंत में 2–3 मिनट ही पकाएँ।' },
          { problem: 'ग्रेवी दानेदार लगे', cause: 'पेस्ट न छानना या काजू कम भीगना', fix: 'काजू 20 मिनट गर्म पानी में भिगोएँ, देर तक पीसें और छान लें।' },
          { problem: 'ज़्यादा मीठा स्वाद', cause: 'ज़्यादा चीनी या मीठे टमाटर', fix: 'चुटकी गरम मसाला और कुछ बूँदें नींबू रस मिलाकर संतुलित करें।' },
          { problem: 'मक्खन अलग तैरने लगे', cause: 'मक्खन डालने के बाद तेज़ उबाल', fix: 'आँच से हटाकर 2 बड़े चम्मच गुनगुना दूध फेंटें।' },
          { problem: 'टमाटर का कच्चा स्वाद', cause: 'मसाला कम भुनना', fix: 'पानी डालने से पहले प्यूरी को गाढ़ा और चमकदार होने तक पकाएँ।' }
        ]
      }
    }
  },

  'chole-bhature': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Practical tips for tender dark chole, puffed golden bhature, easy swaps and storage.',

      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Under-soaking chickpeas',
            fix: 'Soak kabuli chana at least 8 hours (overnight). Hurried soaking yields hard cores even after long pressure cooking.'
          },
          {
            mistake: 'Frying bhature in lukewarm oil',
            fix: 'Oil must be hot (around 190°C) when the dough drops in; gently press the centre with a slotted spoon so it puffs immediately.'
          },
          {
            mistake: 'Skipping dough resting time',
            fix: 'Rest kneaded bhatura dough covered for 2 hours so gluten relaxes and rolled discs do not shrink back.'
          }
        ]
      },

      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Dried amla pieces', swap: 'Instead of tea bags', impact: 'Gives authentic dark colour plus a pleasant tangy note.' },
          { ingredient: 'Half atta + half maida', swap: 'Instead of 100% maida', impact: 'Slightly nuttier bhature with more fibre; puff slightly less than pure maida.' },
          { ingredient: 'Tamarind pulp', swap: 'Instead of amchur/anardana', impact: 'Adds juicier tanginess; add 1 tbsp near the end of simmering.' },
          { ingredient: 'Instant dry yeast (pinch)', swap: 'Instead of baking soda', impact: 'Gives airy softness with longer rest (about 2 hours warm).' }
        ]
      },

      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3–4 days (chole)',
        freezerDays: 'Up to 2 months (chole only)',
        storageNotes:
          'Store chole and uncooked dough separately. Refrigerated bhatura dough stays good for 24 hours; fry fresh right before serving.',
        reheatingSteps: [
          'Chole (stovetop): simmer gently with 2–3 tbsp hot water and mash a few chickpeas to restore thick gravy.',
          'Chole (microwave): cover and heat in 1-minute bursts, stirring midway until steaming.',
          'Bhature: best eaten fresh; crisp leftover ones briefly in a dry hot tawa or air-fryer for 2 minutes.'
        ]
      },

      servingSuggestions: {
        heading: 'Serving Suggestions',
        items: [
          { pairing: 'Pickled carrot & green chili', why: 'Sharp Delhi-style crunch balances hearty chole.' },
          { pairing: 'Onion rings with lemon', why: 'Fresh sharpness cuts through fried bhature.' },
          { pairing: 'Salted or sweet lassi', why: 'Traditional cooling drink for a rich weekend meal.' },
          { pairing: 'Coriander-mint chutney', why: 'Brightens every bite of spiced masala gravy.' },
          { pairing: 'Fried green chilies', why: 'Classic dhaba touch for spice lovers.' }
        ]
      },

      troubleshooting: {
        heading: 'Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Bhature stay flat', cause: 'Oil too cool or dough rolled too thin', fix: 'Heat oil until shimmering hot and roll evenly to about 4 mm thick.' },
          { problem: 'Bhature soak oil', cause: 'Overcrowded pan or low oil temperature', fix: 'Fry one at a time in properly hot oil and drain on paper towels.' },
          { problem: 'Chole remain hard', cause: 'Old chickpeas or under-soaking', fix: 'Soak 8–10 hours and add a pinch of baking soda while pressure cooking.' },
          { problem: 'Gravy looks pale', cause: 'Tea bag or amla skipped', fix: 'Boil with 1 tea bag or 3–4 dried amla pieces tied in muslin.' },
          { problem: 'Dough springs back while rolling', cause: 'Insufficient resting time', fix: 'Cover with a damp cloth and rest 30 more minutes before rolling.' }
        ]
      }
    },

    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'गाढ़े-गहरे रंग के छोले, फूले-सुनहरे भटूरे, आसान विकल्प और भंडारण के उपयोगी टिप्स।',

      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के उपाय',
        items: [
          {
            mistake: 'काबुली चने को कम समय भिगोना',
            fix: 'छोले कम से कम 8 घंटे (रात भर) भिगोएँ, वरना सीटी लगाने के बाद भी अंदर से सख़्त रह जाते हैं।'
          },
          {
            mistake: 'ठंडे या गुनगुने तेल में भटूरे तलना',
            fix: 'तेल तेज़ गर्म होना चाहिए; भटूरा डालते ही झारे से बीच में हल्का दबाएँ ताकि तुरंत फूल जाए।'
          },
          {
            mistake: 'आटे को आराम दिए बिना बेलना',
            fix: 'गूँथे हुए भटूरे के आटे को ढककर कम से कम 2 घंटे रखें ताकि बेलते समय सिकुड़े नहीं।'
          }
        ]
      },

      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'सूखा आँवला', swap: 'टी बैग की जगह', impact: 'गहरा रंग और हल्की प्रामाणिक खटास देता है।' },
          { ingredient: 'आधा गेहूँ आटा + आधा मैदा', swap: 'पूरे मैदे की जगह', impact: 'थोड़ा पौष्टिक विकल्प; भटूरे थोड़े कम फूलते हैं पर स्वाद अच्छा रहता है।' },
          { ingredient: 'इमली का गूदा', swap: 'अमचूर या अनारदाना की जगह', impact: 'अच्छी रसीली खटास के लिए अंत में 1 बड़ा चम्मच मिलाएँ।' },
          { ingredient: 'चुटकी भर इंस्टेंट यीस्ट', swap: 'बेकिंग सोडा की जगह', impact: '2 घंटे रखने पर भटूरे बेहद नरम और जालीदार बनते हैं।' }
        ]
      },

      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ लाइफ',
        fridgeDays: '3–4 दिन (छोले)',
        freezerDays: '2 महीने तक (केवल छोले)',
        storageNotes:
          'छोले और बिना तला आटा अलग रखें। फ्रिज में रखा आटा 24 घंटे तक ठीक रहता है; परोसने से ठीक पहले ताज़ा तलें।',
        reheatingSteps: [
          'छोले (गैस): 2–3 बड़े चम्मच गर्म पानी मिलाकर धीमी आँच पर पकाएँ और कुछ चने हल्के मैश करें।',
          'छोले (माइक्रोवेव): ढककर 1-1 मिनट के अंतराल में चलाते हुए गर्म करें।',
          'भटूरे: ताज़ा खाना सबसे अच्छा है; बचे भटूरे को गर्म सूखे तवे या एयर-फ्रायर में 2 मिनट सेंकें।'
        ]
      },

      servingSuggestions: {
        heading: 'परोसने के सुझाव',
        items: [
          { pairing: 'गाजर और हरी मिर्च का अचार', why: 'दिल्ली स्टाइल खट्टा-तीखा स्वाद छोले के साथ कमाल लगता है।' },
          { pairing: 'नींबू लगा प्याज़', why: 'तले भटूरों के भारीपन को संतुलित करता है।' },
          { pairing: 'मीठी या नमकीन लस्सी', why: 'सप्ताहांत के भारी खाने के बाद ठंडक देती है।' },
          { pairing: 'धनिया-पुदीना चटनी', why: 'हर निवाले में ताज़गी बढ़ाती है।' },
          { pairing: 'तली हुई हरी मिर्च', why: 'तीखा पसंद करने वालों के लिए ढाबा स्टाइल टच।' }
        ]
      },

      troubleshooting: {
        heading: 'समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'भटूरे न फूलें', cause: 'तेल कम गर्म या बहुत पतला बेलना', fix: 'तेल अच्छी तरह गर्म करें और भटूरा लगभग 4 मिमी मोटा बेलें।' },
          { problem: 'भटूरों में तेल भर जाए', cause: 'धीमा तेल या एक साथ ज़्यादा डालना', fix: 'एक बार में एक भटूरा तेज़ गर्म तेल में तलें।' },
          { problem: 'छोले सख़्त रह जाएँ', cause: 'पुराने चने या कम भिगोना', fix: '8–10 घंटे भिगोएँ और उबालते समय चुटकी भर मीठा सोडा डालें।' },
          { problem: 'रंग हल्का रह जाए', cause: 'टी बैग या आँवला न डालना', fix: 'मलमल की पोटली में 1 टी बैग या 3–4 सूखे आँवले डालकर उबालें।' },
          { problem: 'बेलते समय आटा सिकुड़े', cause: 'कम आराम समय', fix: 'गीले कपड़े से ढककर 30 मिनट और रखें, फिर बेलें।' }
        ]
      }
    }
  },

  'crispy-samosa': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Halwai-style tips for blister-free crisp crust, spiced potato filling, swaps and reheating.',

      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Dropping samosas into smoking-hot oil',
            fix: 'Start frying in barely warm oil on low heat. High heat raises surface blisters and leaves raw dough inside.'
          },
          {
            mistake: 'Kneading a soft, wet dough',
            fix: 'Rub ghee/oil (moyan) into flour until it holds its fist shape, then add minimal cold water for a stiff dough.'
          },
          {
            mistake: 'Stuffing hot potato filling',
            fix: 'Cool the filling completely first; steam from hot aloo softens the crust and bursts seams in oil.'
          }
        ]
      },

      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Half whole wheat + half maida', swap: 'Instead of pure maida', impact: 'Heartier crust; keep moyan fat generous so it stays crisp.' },
          { ingredient: 'Peas, paneer or sweet corn', swap: 'Mixed with potato filling', impact: 'Adds texture; sauté out moisture before stuffing.' },
          { ingredient: 'Air-fryer (180°C, 15–18 mins)', swap: 'Instead of deep frying', impact: 'Lighter result; brush generously with oil before air-frying.' },
          { ingredient: 'Kasuri methi + amchur', swap: 'If pomegranate seeds missing', impact: 'Keeps the classic halwai sweet-tart aroma.' }
        ]
      },

      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '2 days (cooked)',
        freezerDays: 'Up to 1 month (par-fried or uncooked)',
        storageNotes:
          'Cool fried samosas on a rack before sealing. For freezing, place shaped samosas flat on a tray until solid, then bag airtight; fry straight from frozen on low heat.',
        reheatingSteps: [
          'Oven / air-fryer: heat at 170°C for 5–7 minutes until the crust turns flaky and crisp again.',
          'Tawa: warm on very low flame covered lightly for 4 minutes per side (avoid microwave — it turns crust soggy).',
          'Reheat only once for best texture.'
        ]
      },

      servingSuggestions: {
        heading: 'Serving Suggestions',
        items: [
          { pairing: 'Imli-khajoor (tamarind) chutney', why: 'Sweet-tangy glaze balances crisp warm spice.' },
          { pairing: 'Mint-coriander green chutney', why: 'Fresh sharpness cuts through fried pastry.' },
          { pairing: 'Adrak masala chai', why: 'Classic Indian evening snack pairing.' },
          { pairing: 'Crushed samosa chaat', why: 'Top with whisked curd, chutneys, onion and sev.' },
          { pairing: 'Fried salted green chilies', why: 'Traditional halwai accompaniment.' }
        ]
      },

      troubleshooting: {
        heading: 'Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Bubbles or blisters on crust', cause: 'Oil was too hot at the start', fix: 'Cool oil to low-warm before adding the next batch.' },
          { problem: 'Samosas burst open in oil', cause: 'Loose water seal or hot filling', fix: 'Brush edges with water, pinch firmly, and cool filling completely.' },
          { problem: 'Soft or soggy crust', cause: 'Not enough moyan fat or short fry time', fix: 'Use enough ghee/oil so flour binds in fist; fry slowly 12–15 minutes.' },
          { problem: 'Raw flour taste inside', cause: 'High flame browned outside too fast', fix: 'Maintain low-to-medium heat throughout frying.' },
          { problem: 'Filling tastes bland', cause: 'Under-seasoned boiled potatoes', fix: 'Taste filling warm and adjust salt, amchur and crushed coriander seeds.' }
        ]
      }
    },

    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'हलवाई जैसे बिना बबल वाले खस्ता समोसे, चटपटा आलू मसाला, विकल्प और रीहीट करने के टिप्स।',

      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के उपाय',
        items: [
          {
            mistake: 'तेज़ गर्म तेल में समोसे डाल देना',
            fix: 'समोसे हमेशा हल्के गुनगुने तेल में धीमी आँच पर डालें; तेज़ तेल से परत पर छाले पड़ते हैं और अंदर से कच्चे रह जाते हैं।'
          },
          {
            mistake: 'ज़्यादा नरम आटा गूँथना',
            fix: 'मोयन (घी/तेल) अच्छी तरह मिलाकर मुट्ठी बँधने पर बहुत कम ठंडे पानी से सख़्त आटा गूँथें।'
          },
          {
            mistake: 'गरम आलू भरावन भर देना',
            fix: 'भरावन को पूरी तरह ठंडा करके भरें, वरना भाप से पपड़ी नरम पड़ती है और तलते वक्त फट सकती है।'
          }
        ]
      },

      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'आधा गेहूँ आटा + आधा मैदा', swap: 'पूरे मैदे की जगह', impact: 'हल्का पौष्टिक विकल्प; खस्तापन के लिए मोयन सही मात्रा में रखें।' },
          { ingredient: 'मटर, पनीर या स्वीट कॉर्न', swap: 'आलू भरावन के साथ', impact: 'पहले नमी सुखा लें ताकि समोसा खस्ता रहे।' },
          { ingredient: 'एयर-फ्रायर (180°C, 15–18 मिनट)', swap: 'डीप फ्राई की जगह', impact: 'कम तेल का विकल्प; सेंकने से पहले हल्का तेल ब्रश करें।' },
          { ingredient: 'कसूरी मेथी और अमचूर', swap: 'अनारदाना न होने पर', impact: 'हलवाई जैसा खट्टा-सौंधा स्वाद बनाए रखता है।' }
        ]
      },

      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ लाइफ',
        fridgeDays: '2 दिन (तले हुए)',
        freezerDays: '1 महीने तक (कच्चे या अधतले)',
        storageNotes:
          'तले समोसे जाली पर पूरी तरह ठंडे करके डिब्बे में रखें। फ्रीज़ करने के लिए आकार देकर ट्रे में जमाएँ, फिर एयरटाइट बैग में रखें।',
        reheatingSteps: [
          'ओवन / एयर-फ्रायर: 170°C पर 5–7 मिनट गर्म करें ताकि परत फिर से कुरकुरी हो जाए।',
          'तवा: धीमी आँच पर दोनों तरफ 4-4 मिनट सेंकें (माइक्रोवेव से परत नरम पड़ जाती है)।',
          'अच्छे स्वाद के लिए केवल एक बार गर्म करें।'
        ]
      },

      servingSuggestions: {
        heading: 'परोसने के सुझाव',
        items: [
          { pairing: 'इमली-खजूर की मीठी चटनी', why: 'खट्टा-मीठा स्वाद गरम मसालेदार समोसे को संतुलित करता है।' },
          { pairing: 'पुदीना-धनिया हरी चटनी', why: 'ताज़गी और हल्का तीखापन बढ़ाती है।' },
          { pairing: 'अदरक वाली मसाला चाय', why: 'शाम के नाश्ते की सबसे पसंदीदा जोड़ी।' },
          { pairing: 'समोसा चाट', why: 'फेंटा दही, दोनों चटनियाँ, प्याज़ और सेव के साथ।' },
          { pairing: 'तली हुई नमकीन हरी मिर्च', why: 'असली हलवाई अंदाज़।' }
        ]
      },

      troubleshooting: {
        heading: 'समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'समोसे की सतह पर छाले', cause: 'शुरू में तेल ज़्यादा गर्म होना', fix: 'अगली खेप डालने से पहले तेल को हल्का ठंडा करें।' },
          { problem: 'तेल में समोसा फट जाना', cause: 'ढीली सील या गरम भरावन', fix: 'किनारों पर पानी लगाकर कसकर दबाएँ और भरावन ठंडा रखें।' },
          { problem: 'पपड़ी नरम पड़ जाना', cause: 'कम मोयन या तेज़ आँच पर जल्दी तलना', fix: 'सही मोयन दें और धीमी आँच पर 12–15 मिनट तलें।' },
          { problem: 'अंदर कच्चे आटे का स्वाद', cause: 'तेज़ आँच पर बाहर जल्दी सुनहरा होना', fix: 'पूरी तलाई धीमी से मध्यम आँच पर करें।' },
          { problem: 'भरावन फीका लगे', cause: 'आलू में कम मसाले या नमक', fix: 'भरने से पहले चखकर नमक, अमचूर और कुटा धनिया बढ़ाएँ।' }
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
