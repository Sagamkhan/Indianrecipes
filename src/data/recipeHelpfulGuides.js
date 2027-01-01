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
  },

  'restaurant-style-dal-makhani-cooker': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Practical tips for velvety dark dal makhani in a pressure cooker, easy swaps and safe storage.',

      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Skipping the vigorous hand-rub wash',
            fix: 'Soak whole black urad overnight, then rub the lentils between your palms and change the water 3–4 times so the dark bitterness rinses away and the colour stays rich.'
          },
          {
            mistake: 'Stopping right after the pressure cooker whistles',
            fix: 'Pressure cooking softens the lentils, but simmering uncovered on low for 20–25 minutes while gently mashing gives the signature creamy restaurant sheen.'
          },
          {
            mistake: 'Boiling hard after adding cream and butter',
            fix: 'Keep the flame lowest when folding in butter and cream, and stir steadily so the dairy emulsifies instead of splitting.'
          }
        ]
      },

      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Fresh homemade malai', swap: 'Instead of heavy cream', impact: 'Equally silky; whisk smooth with 1 tbsp milk before stirring in.' },
          { ingredient: 'Ghee + salted butter mix', swap: 'Instead of white makhan', impact: 'Keeps the buttery aroma when unsalted homemade butter is unavailable.' },
          { ingredient: 'Chitra rajma', swap: 'Instead of dark red rajma', impact: 'Softens slightly faster; mash gently to thicken the base.' },
          { ingredient: 'Smoked paprika pinch', swap: 'Instead of charcoal dhungar', impact: 'Delivers gentle smokiness without lighting charcoal indoors.' }
        ]
      },

      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '4 days',
        freezerDays: 'Up to 2 months',
        storageNotes:
          'Dal makhani thickens as it cools and tastes deeper the next day. Store in an airtight glass container; freeze without the final cream swirl.',
        reheatingSteps: [
          'Stovetop: add 1/3 cup hot water or milk, simmer gently on low for 6–8 minutes stirring often so the bottom does not catch.',
          'Microwave: cover loosely and heat in 1-minute bursts, stirring midway with a splash of hot water.',
          'Finish with a small knob of butter right before serving.'
        ]
      },

      servingSuggestions: {
        heading: 'Serving Suggestions',
        items: [
          { pairing: 'Butter naan or garlic kulcha', why: 'Thick smoky dal clings beautifully to blistered bread.' },
          { pairing: 'Steamed jeera rice', why: 'Comforting classic pairing for family dinners.' },
          { pairing: 'Laccha pyaz with lemon', why: 'Sharp crunch balances butter and cream richness.' },
          { pairing: 'Boondi raita', why: 'Cools warm Kashmiri chili and garam masala.' },
          { pairing: 'Tandoori roti', why: 'Wholesome everyday option with less heaviness.' }
        ]
      },

      troubleshooting: {
        heading: 'Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Dal stays grainy or watery', cause: 'Short simmering or no mashing', fix: 'Mash 15% of lentils against the pan wall and simmer low 15–20 minutes.' },
          { problem: 'Bottom starts scorching', cause: 'Thick dal on high heat', fix: 'Switch to the lowest flame, add hot water, and stir every 3 minutes.' },
          { problem: 'Dark bitter taste', cause: 'Black urad not washed well enough', fix: 'Balance with 1 tbsp butter and 2 tbsp cream, and rub lentils thoroughly next time.' },
          { problem: 'Lentils remain hard', cause: 'Insufficient soaking or old dal', fix: 'Soak 8–10 hours and add 2 extra whistles on low heat.' },
          { problem: 'Too heavy or rich', cause: 'Excess cream or butter', fix: 'Loosen with warm water and finish with crushed roasted kasuri methi and lemon drops.' }
        ]
      }
    },

    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'प्रेशर कुकर में मखमली रेस्टोरेंट स्टाइल दाल मखनी, आसान विकल्प और भंडारण के व्यावहारिक टिप्स।',

      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के उपाय',
        items: [
          {
            mistake: 'काली उड़द को अच्छी तरह रगड़कर न धोना',
            fix: 'रात भर भिगोने के बाद दाल को हथेलियों से मसलकर 3–4 बार साफ़ पानी से धोएँ, ताकि कसैलापन निकल जाए और रंग सुंदर आए।'
          },
          {
            mistake: 'कुकर की सीटी के तुरंत बाद गैस बंद कर देना',
            fix: 'सीटी से दाल गलती है, पर असली गाढ़ापन और मखमली स्वाद 20–25 मिनट धीमी आँच पर हल्के मैश करते हुए पकाने से आता है।'
          },
          {
            mistake: 'क्रीम-मक्खन डालकर तेज़ आँच पर उबालना',
            fix: 'मक्खन और क्रीम मिलाते समय आँच सबसे धीमी रखें और लगातार चलाएँ ताकि क्रीम फटे नहीं।'
          }
        ]
      },

      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'घर की ताज़ी मलाई', swap: 'हैवी क्रीम की जगह', impact: '1 बड़े चम्मच दूध के साथ फेंटकर डालें — वही मखमली बनावट मिलेगी।' },
          { ingredient: 'घी और बटर का मिश्रण', swap: 'सफ़ेद मक्खन की जगह', impact: 'घर का मक्खन न होने पर भी सुगंध और स्वाद बेहतरीन रहता है।' },
          { ingredient: 'चित्रा राजमा', swap: 'लाल राजमा की जगह', impact: 'जल्दी गलता है और ग्रेवी को अच्छा गाढ़ा करता है।' },
          { ingredient: 'चुटकी स्मोक्ड पेपरिका', swap: 'कोयले के धुंगार की जगह', impact: 'घर के अंदर बिना कोयला जलाए हल्का स्मोकी स्वाद देता है।' }
        ]
      },

      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ लाइफ',
        fridgeDays: '4 दिन',
        freezerDays: '2 महीने तक',
        storageNotes:
          'ठंडी होने पर दाल मखनी गाढ़ी हो जाती है और अगले दिन स्वाद और गहरा लगता है। फ्रीज़ करते समय ऊपर की क्रीम न मिलाएँ।',
        reheatingSteps: [
          'गैस पर: एक-तिहाई कप गर्म पानी या दूध मिलाकर धीमी आँच पर 6–8 मिनट चलाते हुए गर्म करें।',
          'माइक्रोवेव: हल्के ढक्कन से ढककर 1-1 मिनट के अंतराल में थोड़ा पानी मिलाकर गर्म करें।',
          'परोसने से ठीक पहले ऊपर से थोड़ा मक्खन डालें।'
        ]
      },

      servingSuggestions: {
        heading: 'परोसने के सुझाव',
        items: [
          { pairing: 'बटर नान या गार्लिक कुलचा', why: 'गाढ़ी स्मोकी दाल नान के साथ शानदार लगती है।' },
          { pairing: 'जीरा चावल', why: 'पारिवारिक खाने के लिए सबसे पसंदीदा जोड़।' },
          { pairing: 'नींबू लगा लच्छा प्याज़', why: 'मक्खन-क्रीम की समृद्धि को ताज़गी से संतुलित करता है।' },
          { pairing: 'बूंदी रायता', why: 'गरम मसाले और मिर्च की गरमाहट शांत करता है।' },
          { pairing: 'तंदूरी रोटी', why: 'रोज़मर्रा के लिए हल्का और स्वादिष्ट विकल्प।' }
        ]
      },

      troubleshooting: {
        heading: 'समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'दाल और पानी अलग दिखें', cause: 'कम पकाना या मैश न करना', fix: '15% दाल को कलछी से हल्का मैश कर धीमी आँच पर 15–20 मिनट और पकाएँ।' },
          { problem: 'तले में दाल लगने लगे', cause: 'गाढ़ी दाल और तेज़ आँच', fix: 'धीमी आँच पर थोड़ा गर्म पानी डालकर हर 3 मिनट में चलाएँ।' },
          { problem: 'हल्का कड़वा स्वाद', cause: 'साबुत उड़द ठीक से न धुलना', fix: '1 बड़ा चम्मच मक्खन और 2 बड़े चम्मच क्रीम मिलाकर संतुलित करें।' },
          { problem: 'दाल सख़्त रह जाए', cause: 'कम भिगोना या पुरानी दाल', fix: '8–10 घंटे भिगोएँ और 2 अतिरिक्त धीमी सीटी लगाएँ।' },
          { problem: 'बहुत भारी लगे', cause: 'ज़्यादा क्रीम या मक्खन', fix: 'गर्म पानी से पतला करें और भुनी कसूरी मेथी व कुछ बूँदें नींबू मिलाएँ।' }
        ]
      }
    }
  },

  'dhaba-style-rajma-chawal-cooker': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Essential notes for melt-in-mouth Punjabi rajma, thick masala gravy, swaps and reheating.',

      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Cooking rajma without soaking or using old stock',
            fix: 'Soak kidney beans at least 8–10 hours in plenty of water and discard the soaking water before pressure cooking.'
          },
          {
            mistake: 'Adding salt too early in hard water',
            fix: 'If your tap water is hard, cook rajma soft with just a pinch of baking soda first, then add full salt with the masala.'
          },
          {
            mistake: 'Leaving the gravy watery',
            fix: 'Lightly mash 2 ladlefuls of cooked rajma directly inside the cooker and simmer uncovered for 8–10 minutes until glossy.'
          }
        ]
      },

      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Jammu rajma', swap: 'Instead of chitra rajma', impact: 'Smaller beans with deeper earthy flavour; needs 1–2 extra whistles.' },
          { ingredient: 'Desi ghee', swap: 'Instead of mustard oil', impact: 'Milder nutty richness if you skip pungent mustard oil.' },
          { ingredient: 'Amchur (1/2 tsp)', swap: 'If tomatoes feel flat', impact: 'Restores classic dhaba tang without extra liquid.' },
          { ingredient: 'Black cardamom + bay leaf', swap: 'If garam masala is low', impact: 'Gives signature smoky North Indian base aroma.' }
        ]
      },

      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3–4 days',
        freezerDays: 'Up to 2 months (rajma only)',
        storageNotes:
          'Cool thoroughly within 2 hours and refrigerate rajma and steamed rice separately in airtight boxes. Rice keeps best for 2–3 days.',
        reheatingSteps: [
          'Rajma (stovetop): add 2–4 tbsp hot water and simmer on low 5 minutes, stirring so mashed beans do not stick.',
          'Rajma (microwave): heat covered in 1-minute intervals until steaming hot.',
          'Rice: sprinkle 1 tbsp water, cover and steam 2–3 minutes so grains stay fluffy.'
        ]
      },

      servingSuggestions: {
        heading: 'Serving Suggestions',
        items: [
          { pairing: 'Steamed basmati rice', why: 'The timeless Sunday rajma-chawal comfort combo.' },
          { pairing: 'Raw onion rings + lemon', why: 'Fresh crispness cuts through thick spiced gravy.' },
          { pairing: 'Green mango pickle', why: 'Classic Punjabi tangy kick on the side.' },
          { pairing: 'Roasted papad', why: 'Adds crunchy texture contrast to soft beans.' },
          { pairing: 'Fresh curd or cucumber raita', why: 'Balances warm ginger-chili masala.' }
        ]
      },

      troubleshooting: {
        heading: 'Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Rajma beans stay firm', cause: 'Insufficient soaking or hard water', fix: 'Soak 10 hours and add 1/8 tsp baking soda with 2 extra low whistles.' },
          { problem: 'Gravy is too thin', cause: 'Too much boiling water left in pot', fix: 'Mash a scoop of beans and simmer uncovered until thick.' },
          { problem: 'Sour tomato edge', cause: 'Puree not cooked until oil separates', fix: 'Sauté tomato masala 5 minutes longer and pinch in a touch of jaggery.' },
          { problem: 'Bland seasoning', cause: 'Salt held back while boiling', fix: 'Taste after simmering and add salt, amchur and crushed kasuri methi.' },
          { problem: 'Flat flavour', cause: 'Whole spices skipped', fix: 'Add a quick ghee tadka of cumin, ginger juliennes and Kashmiri chili.' }
        ]
      }
    },

    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'मुँह में घुलने वाले पंजाबी ढाबा स्टाइल राजमा, गाढ़ी ग्रेवी, आसान विकल्प और भंडारण सुझाव।',

      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के उपाय',
        items: [
          {
            mistake: 'राजमा को कम भिगोना',
            fix: 'राजमा को कम से कम 8–10 घंटे भरपूर पानी में भिगोएँ और उबालने से पहले भिगोया पानी बदल दें।'
          },
          {
            mistake: 'खारे पानी में शुरुआत में ज़्यादा नमक डालना',
            fix: 'यदि पानी सख़्त है तो पहले चुटकी भर बेकिंग सोडा के साथ राजमा गला लें, फिर मसाले में नमक मिलाएँ।'
          },
          {
            mistake: 'ग्रेवी को पतला ही छोड़ देना',
            fix: 'दो कलछी उबले राजमा कुकर में ही हल्के मैश करें और बिना ढके 8–10 मिनट धीमी आँच पर गाढ़ा करें।'
          }
        ]
      },

      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'जम्मू राजमा', swap: 'चित्रा राजमा की जगह', impact: 'गहरा स्वाद देता है; गलने में 1–2 अतिरिक्त सीटी लगती हैं।' },
          { ingredient: 'देसी घी', swap: 'सरसों के तेल की जगह', impact: 'तीखेपन की जगह सौंधा और हल्का स्वाद देता है।' },
          { ingredient: 'आधा छोटा चम्मच अमचूर', swap: 'टमाटर कम खट्टे हों तो', impact: 'बिना पानी बढ़ाए ढाबा स्टाइल खट्टापन लाता है।' },
          { ingredient: 'बड़ी इलायची और तेजपत्ता', swap: 'गरम मसाला कम होने पर', impact: 'पारंपरिक उत्तर भारतीय खुशबू देता है।' }
        ]
      },

      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ लाइफ',
        fridgeDays: '3–4 दिन',
        freezerDays: '2 महीने तक (केवल राजमा)',
        storageNotes:
          '2 घंटे में ठंडा कर राजमा और चावल को अलग-अलग एयरटाइट डिब्बे में फ्रिज में रखें। उबले चावल 2–3 दिन में इस्तेमाल कर लें।',
        reheatingSteps: [
          'राजमा (गैस): 2–4 बड़े चम्मच गर्म पानी डालकर धीमी आँच पर 5 मिनट चलाते हुए पकाएँ।',
          'राजमा (माइक्रोवेव): ढककर 1-1 मिनट के अंतराल में गर्म करें।',
          'चावल: 1 बड़ा चम्मच पानी छिड़ककर ढकें और 2–3 मिनट भाप में गर्म करें।'
        ]
      },

      servingSuggestions: {
        heading: 'परोसने के सुझाव',
        items: [
          { pairing: 'उबले बासमती चावल', why: 'रविवार के दोपहर के खाने की सदाबहार जोड़ी।' },
          { pairing: 'कच्चा प्याज़ और नींबू', why: 'गाढ़ी मसालेदार ग्रेवी के साथ ताज़ा कुरकुरापन।' },
          { pairing: 'कच्चे आम का अचार', why: 'पंजाबी थाली में खट्टा-चटपटा स्वाद जोड़ता है।' },
          { pairing: 'भुना पापड़', why: 'नरम राजमा-चावल के साथ कुरकुरा संतुलन।' },
          { pairing: 'खीरा रायता या सादा दही', why: 'अदरक-मिर्च की गर्मी को ठंडक देता है।' }
        ]
      },

      troubleshooting: {
        heading: 'समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'राजमा सख़्त रह जाएँ', cause: 'कम भिगोना या खारा पानी', fix: '10 घंटे भिगोएँ और चुटकी भर मीठा सोडा डालकर 2 अतिरिक्त सीटी लगाएँ।' },
          { problem: 'ग्रेवी पतली रह जाए', cause: 'उबालने का ज़्यादा पानी', fix: 'थोड़े राजमा मैश करें और खुला पकाकर गाढ़ा करें।' },
          { problem: 'टमाटर की खटास ज़्यादा लगे', cause: 'मसाला ठीक से न भुनना', fix: 'तेल अलग होने तक 5 मिनट और भूनें और चुटकी गुड़ मिलाएँ।' },
          { problem: 'स्वाद फीका लगे', cause: 'कम नमक या मसाला', fix: 'अंत में नमक, अमचूर और भुनी कसूरी मेथी चखकर मिलाएँ।' },
          { problem: 'खुशबू कम हो', cause: 'खड़े मसाले छूट जाना', fix: 'अंत में घी में जीरा, अदरक लच्छे और कश्मीरी मिर्च का तड़का दें।' }
        ]
      }
    }
  },

  'veg-pulao': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Quick kitchen checks for long separate basmati grains, balanced spice aroma and easy storage.',

      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Adding too much water',
            fix: 'For soaked aged basmati in a pot, use about 1.75 cups water per cup of rice (or 1.5 cups in a pressure cooker) so grains stay distinct.'
          },
          {
            mistake: 'Vigorous stirring after adding water',
            fix: 'Once rice goes in, stir gently once and leave covered; frequent stirring breaks soaked basmati into mush.'
          },
          {
            mistake: 'Skipping the resting step',
            fix: 'Keep the lid closed for 10 minutes after turning off heat, then fluff gently from the rim with a fork.'
          }
        ]
      },

      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Paneer cubes or soya chunks', swap: 'Extra protein add-in', impact: 'Pan-sear lightly first so pieces hold firm texture.' },
          { ingredient: 'Vegetable stock', swap: 'Instead of plain water', impact: 'Adds deeper savouriness without extra whole spices.' },
          { ingredient: 'Coconut milk (half)', swap: 'Part of cooking liquid', impact: 'Gives subtle South Indian richness; lower heat slightly.' },
          { ingredient: 'Cooking oil', swap: 'Instead of desi ghee', impact: 'Vegan option; add an extra green cardamom pod for fragrance.' }
        ]
      },

      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: 'Up to 1 month',
        storageNotes:
          'Spread leftover pulao slightly to cool within 2 hours, then pack in an airtight box. Keep raita separate.',
        reheatingSteps: [
          'Stovetop: place in a pan, sprinkle 2 tbsp water, cover and steam on lowest flame for 4–5 minutes.',
          'Microwave: cover with a damp paper towel and heat 1.5–2 minutes, fluffing gently with a fork.',
          'Reheat only once and do not leave rice at room temperature past 2 hours.'
        ]
      },

      servingSuggestions: {
        heading: 'Serving Suggestions',
        items: [
          { pairing: 'Boondi or cucumber raita', why: 'Classic cooling match for fragrant ghee rice.' },
          { pairing: 'Paneer butter masala or dal tadka', why: 'Makes a wholesome festive or guest menu.' },
          { pairing: 'Roasted papad & mango pickle', why: 'Adds crunch and sharp tang with zero extra effort.' },
          { pairing: 'Mint-coriander chutney', why: 'Fresh spicy lift for quick weekday lunches.' },
          { pairing: 'Kachumber salad', why: 'Bright lemony crunch balances soft vegetables.' }
        ]
      },

      troubleshooting: {
        heading: 'Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Sticky or mushy rice', cause: 'Too much water or fresh unaged rice', fix: 'Rinse until water runs clear, soak 20 minutes, and trim water ratio.' },
          { problem: 'Undercooked crunchy grains', cause: 'Steam leaked or water dried too fast', fix: 'Sprinkle 3 tbsp hot water, cover tightly, and steam 5 minutes on low.' },
          { problem: 'Vegetables turned grey/mushy', cause: 'Cut too small before sautéing', fix: 'Dice carrots and beans evenly and sauté briefly on medium-high.' },
          { problem: 'Bottom layer browned', cause: 'High flame after boiling started', fix: 'Lower heat immediately once covered and rest 10 minutes off flame.' },
          { problem: 'Flat aroma', cause: 'Whole spices added to cold fat', fix: 'Let cardamom, cloves and bay leaf crackle gently in warm ghee first.' }
        ]
      }
    },

    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'खिले-खिले बासमती दाने, संतुलित खड़े मसालों की खुशबू, आसान विकल्प और भंडारण सुझाव।',

      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के उपाय',
        items: [
          {
            mistake: 'ज़्यादा पानी डाल देना',
            fix: 'भीगे बासमती के लिए पतीले में 1 कप चावल पर 1.75 कप पानी (और कुकर में 1.5 कप) रखें ताकि दाने अलग-अलग रहें।'
          },
          {
            mistake: 'पकते चावल को बार-बार चलाना',
            fix: 'पानी डालने के बाद एक बार हल्के से मिलाकर ढक दें; बार-बार चलाने से दाने टूटकर चिपक जाते हैं।'
          },
          {
            mistake: 'पकने के तुरंत बाद ढक्कन खोल देना',
            fix: 'आँच बंद कर 10 मिनट ढका छोड़ें, फिर काँटे से किनारों की ओर से हल्के हाथ से फुलाएँ।'
          }
        ]
      },

      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'पनीर या सोया चंक्स', swap: 'अतिरिक्त प्रोटीन के लिए', impact: 'पहले हल्का सुनहरा सेंककर मिलाएँ ताकि टूटें नहीं।' },
          { ingredient: 'वेजिटेबल स्टॉक', swap: 'सादे पानी की जगह', impact: 'पुलाव में गहरा स्वादिष्ट फ्लेवर लाता है।' },
          { ingredient: 'आधा नारियल दूध', swap: 'पानी के आधे हिस्से की जगह', impact: 'हल्का दक्षिण भारतीय स्वाद और मुलायम खुशबू देता है।' },
          { ingredient: 'खाना पकाने का तेल', swap: 'देसी घी की जगह', impact: 'वीगन विकल्प; खुशबू के लिए 1 हरी इलायची बढ़ाएँ।' }
        ]
      },

      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ लाइफ',
        fridgeDays: '3 दिन',
        freezerDays: '1 महीने तक',
        storageNotes:
          '2 घंटे में ठंडा कर एयरटाइट डिब्बे में फ्रिज में रखें। रायता हमेशा अलग रखें।',
        reheatingSteps: [
          'गैस पर: पैन में 2 बड़े चम्मच पानी छिड़ककर ढकें और धीमी आँच पर 4–5 मिनट भाप दें।',
          'माइक्रोवेव: गीले पेपर टॉवल से ढककर 1.5–2 मिनट गर्म करें और काँटे से हल्का फुलाएँ।',
          'केवल एक बार गर्म करें और कमरे के तापमान पर 2 घंटे से ज़्यादा न छोड़ें।'
        ]
      },

      servingSuggestions: {
        heading: 'परोसने के सुझाव',
        items: [
          { pairing: 'बूंदी या खीरा रायता', why: 'सुगंधित घी पुलाव की सबसे क्लासिक जोड़ी।' },
          { pairing: 'पनीर बटर मसाला या दाल तड़का', why: 'मेहमानों के लिए पूरा और संतुलित भोजन बनता है।' },
          { pairing: 'भुना पापड़ और आम का अचार', why: 'बिना अतिरिक्त मेहनत के कुरकुरा और खट्टा स्वाद।' },
          { pairing: 'पुदीना-धनिया चटनी', why: 'लंचबॉक्स या हल्के खाने में ताज़गी लाती है।' },
          { pairing: 'कचूमर सलाद', why: 'नींबू वाला कुरकुरा स्वाद सब्ज़ियों को निखारता है।' }
        ]
      },

      troubleshooting: {
        heading: 'समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'चावल चिपचिपे हो जाएँ', cause: 'ज़्यादा पानी या नए चावल', fix: 'साफ़ पानी निकलने तक धोएँ, 20 मिनट भिगोएँ और पानी कम रखें।' },
          { problem: 'दाने कच्चे या कड़े रहें', cause: 'भाप निकलना या पानी कम', fix: '3 बड़े चम्मच गर्म पानी छिड़ककर कसकर ढकें और 5 मिनट धीमी आँच दें।' },
          { problem: 'सब्ज़ियाँ बहुत गल जाएँ', cause: 'बहुत बारीक काटना', fix: 'गाजर और बीन्स एक समान आकार में काटकर हल्का भूनें।' },
          { problem: 'तला जलने लगे', cause: 'उबाल के बाद तेज़ आँच', fix: 'ढकते ही आँच सबसे धीमी कर दें।' },
          { problem: 'खुशबू कम आए', cause: 'ठंडे घी में मसाले डालना', fix: 'गुनगुने घी में इलायची, लौंग और तेजपत्ता हल्का चटकाएँ।' }
        ]
      }
    }
  },

  'kaju-katli': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Halwai secrets for silky, non-sticky cashew dough, clean diamond cuts, swaps and storage.',

      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Grinding cashews continuously until they release oil',
            fix: 'Use dry room-temperature cashews and grind in short 3-second pulses, stopping to scrape and sift so you get airy powder instead of nut butter.'
          },
          {
            mistake: 'Cooking sugar syrup past one-string stage',
            fix: 'Watch for a single soft string between thumb and forefinger. Over-boiled syrup makes brittle, crumbly katli.'
          },
          {
            mistake: 'Leaving the dough uncovered while cooling',
            fix: 'Knead warm dough lightly with ghee on parchment and roll promptly while pliable so edges do not crack.'
          }
        ]
      },

      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Skip silver vark', swap: 'For home-made serving', impact: 'Completely optional; use saffron strands or pistachio dust for colour.' },
          { ingredient: 'Pinch of cardamom powder', swap: 'Instead of rose water', impact: 'Gives classic mild North Indian sweet aroma.' },
          { ingredient: 'Almonds (blanched & peeled)', swap: 'For badam katli variation', impact: 'Same method works cleanly with slightly nuttier bite.' },
          { ingredient: 'Organic raw sugar', swap: 'Instead of refined white sugar', impact: 'Slightly ivory-cream shade with milder sweetness.' }
        ]
      },

      storageAndReheating: {
        heading: 'Storage, Shelf Life & Serving Temperature',
        fridgeDays: 'Up to 2 weeks (airtight)',
        freezerDays: 'Up to 2 months',
        storageNotes:
          'Store layered between butter paper in a dry airtight tin. At cool room temperature it keeps well for 5–7 days; bring refrigerated pieces to room temperature for 15 minutes before serving.',
        reheatingSteps: [
          'If dough feels dry while rolling, knead in 1 tsp warm milk or water and 1/2 tsp ghee.',
          'Never microwave finished kaju katli — it turns sticky and loses clean edges.',
          'Serve at room temperature for the softest melt-in-mouth bite.'
        ]
      },

      servingSuggestions: {
        heading: 'Serving Suggestions',
        items: [
          { pairing: 'Diwali & Rakhi sweet box', why: 'Long shelf life and neat diamond slices travel beautifully.' },
          { pairing: 'Namkeen mathri or roasted makhana', why: 'Crisp savoury bite balances sweet cashew fudge.' },
          { pairing: 'Cardamom-saffron milk', why: 'Elevates festive evening dessert platters.' },
          { pairing: 'With fresh rose petals', why: 'Clean decorative finish without silver leaf.' },
          { pairing: 'Plain masala chai', why: 'Classic Indian tea-time hospitality treat.' }
        ]
      },

      troubleshooting: {
        heading: 'Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Cashew powder turned oily paste', cause: 'Continuous high-speed blending', fix: 'Use short pulses and chill cashews 15 minutes before grinding next batch.' },
          { problem: 'Katli stays sticky and soft', cause: 'Under-cooked sugar syrup or wet mixture', fix: 'Cook gently on low 2 more minutes until dough leaves pan cleanly.' },
          { problem: 'Hard or crumbly slices', cause: 'Syrup cooked past one-string stage', fix: 'Knead 1–2 tsp warm milk into the warm dough before rolling.' },
          { problem: 'Cracks while rolling', cause: 'Dough cooled too much', fix: 'Knead warm with a little ghee between two sheets of parchment.' },
          { problem: 'Blotchy grey-brown shade', cause: 'High flame scorched cashew paste', fix: 'Stay on lowest flame and stir nonstop in a heavy-bottom pan.' }
        ]
      }
    },

    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'हलवाई जैसी मुलायम, बिना चिपकने वाली काजू कतली, साफ़ डायमंड कटिंग और भंडारण के टिप्स।',

      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के उपाय',
        items: [
          {
            mistake: 'मिक्सी लगातार चलाकर काजू से तेल निकाल देना',
            fix: 'सूखे काजू को केवल 3-3 सेकंड के पल्स मोड में पीसें और छान लें, ताकि बारीक पाउडर बने — पेस्ट नहीं।'
          },
          {
            mistake: 'चीनी की चाशनी को एक तार से ज़्यादा पकाना',
            fix: 'अंगूठे और उँगली के बीच सिर्फ़ एक हल्का तार बनते ही काजू पाउडर डालें; ज़्यादा पकने पर कतली सख़्त हो जाती है।'
          },
          {
            mistake: 'मिश्रण को पूरी तरह ठंडा करके बेलना',
            fix: 'हल्का गुनगुना रहते ही बटर पेपर पर घी लगाकर मसलें और तुरंत बेलें ताकि किनारे न फटें।'
          }
        ]
      },

      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'चाँदी के वर्क को छोड़ दें', swap: 'घरेलू सजावट के लिए', impact: 'केसर के धागे या पिस्ता पाउडर से भी बहुत सुंदर दिखती है।' },
          { ingredient: 'चुटकी इलायची पाउडर', swap: 'गुलाब जल की जगह', impact: 'हल्की पारंपरिक भारतीय मिठाई की खुशबू देता है।' },
          { ingredient: 'छिले हुए बादाम', swap: 'बादाम कतली बनाने के लिए', impact: 'इसी विधि से स्वादिष्ट बादाम कतली तैयार होती है।' },
          { ingredient: 'ऑर्गेनिक खाँड / ब्राउन शुगर', swap: 'सफ़ेद चीनी की जगह', impact: 'रंग हल्का क्रीम आता है और मिठास संतुलित रहती है।' }
        ]
      },

      storageAndReheating: {
        heading: 'भंडारण, शेल्फ लाइफ और परोसने का तापमान',
        fridgeDays: '2 सप्ताह तक (एयरटाइट)',
        freezerDays: '2 महीने तक',
        storageNotes:
          'बटर पेपर की परत लगाकर सूखे एयरटाइट डिब्बे में रखें। ठंडे मौसम में बाहर 5–7 दिन ठीक रहती है; फ्रिज से निकालकर 15 मिनट बाद परोसें।',
        reheatingSteps: [
          'यदि बेलते समय मिश्रण सूखा लगे तो 1 छोटा चम्मच गुनगुना दूध और आधा छोटा चम्मच घी मिलाकर मसलें।',
          'बनी हुई काजू कतली को माइक्रोवेव न करें — वह चिपचिपी हो जाती है।',
          'सबसे अच्छे स्वाद के लिए कमरे के तापमान पर ही परोसें।'
        ]
      },

      servingSuggestions: {
        heading: 'परोसने के सुझाव',
        items: [
          { pairing: 'दिवाली और राखी मिठाई बॉक्स', why: 'लंबी शेल्फ लाइफ और साफ़ आकार उपहार के लिए उत्तम।' },
          { pairing: 'नमकीन मठरी या भुना मखाना', why: 'मीठे के साथ हल्का नमकीन-कुरकुरा संतुलन।' },
          { pairing: 'केसर-इलायची दूध', why: 'त्योहारी दावत की मिठास बढ़ाता है।' },
          { pairing: 'ताज़ी गुलाब की पंखुड़ियाँ', why: 'बिना वर्क के आकर्षक सजावट।' },
          { pairing: 'मसाला चाय', why: 'मेहमाननवाज़ी की क्लासिक भारतीय पसंद।' }
        ]
      },

      troubleshooting: {
        heading: 'समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'काजू पाउडर से तेल निकल जाए', cause: 'मिक्सी लगातार तेज़ चलाना', fix: 'पल्स मोड में पीसें और अगली बार काजू 15 मिनट फ्रिज में ठंडा करें।' },
          { problem: 'कतली चिपचिपी रहे', cause: 'चाशनी कम पकना या नमी', fix: 'धीमी आँच पर 2 मिनट और पकाएँ जब तक मिश्रण पैन न छोड़ दे।' },
          { problem: 'टुकड़े सख़्त या टूटें', cause: 'चाशनी एक तार से ज़्यादा पकी', fix: 'गुनगुने मिश्रण में 1–2 छोटे चम्मच गुनगुना दूध मिलाकर मसलें।' },
          { problem: 'बेलते वक्त किनारे फटें', cause: 'मिश्रण ज़्यादा ठंडा होना', fix: 'हल्का गुनगुना रहते ही दो बटर पेपर के बीच थोड़ा घी लगाकर बेलें।' },
          { problem: 'रंग हल्का भूरा हो जाए', cause: 'तेज़ आँच पर लगना', fix: 'भारी तले के पैन में सबसे धीमी आँच पर लगातार चलाते रहें।' }
        ]
      }
    }
  },
  'palak-paneer': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks to keep palak paneer bright emerald green, prevent rubbery paneer and handle storage cleanly.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Boiling spinach too long or skipping the ice bath',
            fix: 'Blanch spinach leaves for only 2 minutes, then plunge into ice-cold water immediately so the bright green chlorophyll stays locked.'
          },
          {
            mistake: 'Cooking the puree covered for too long',
            fix: 'Simmer the spinach puree uncovered on medium-low heat for 5–6 minutes; trapping steam dulls the vibrant green colour to olive-brown.'
          },
          {
            mistake: 'Simmering paneer cubes for 10+ minutes',
            fix: 'Add fresh or soaked paneer cubes only in the last 2–3 minutes so they stay pillowy soft instead of turning chewy.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Tofu (firm, pressed)',
            swap: 'Instead of paneer',
            impact: 'Lighter, dairy-free protein; pan-sear lightly first so it holds shape in the spinach gravy.'
          },
          {
            ingredient: 'Fresh malai or cashew cream',
            swap: 'Instead of heavy dairy cream',
            impact: 'Gives natural richness with 2 tbsp whisked malai or soaked cashew paste at the finish.'
          },
          {
            ingredient: 'No-onion-garlic (Jain/Satvik)',
            swap: 'Omit garlic and onion',
            impact: 'Use a pinch of hing and extra ginger with green chilli in ghee for a clean, aromatic spinach gravy.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '2–3 days',
        freezerDays: 'Up to 1 month (gravy base only)',
        storageNotes:
          'Cool completely and store in an airtight glass container. For freezing, freeze only the spiced spinach puree and add fresh paneer after thawing.',
        reheatingSteps: [
          'Stovetop: warm in a pan over low heat with 2 tbsp warm water, stirring gently so paneer does not break.',
          'Microwave: heat covered in 45-second bursts, stirring once halfway through.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Palak Paneer',
        items: [
          { pairing: 'Garlic butter naan or tandoori roti', why: 'Charred flatbread scoops up the velvety spinach puree without tearing.' },
          { pairing: 'Makki ki roti or whole wheat phulka', why: 'Earthy rotis balance the rich garlic-ghee tempering.' },
          { pairing: 'Steamed jeera rice and kachumber', why: 'Fluffy cumin rice and crisp cucumber-onion salad lighten the meal.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Gravy turned dark olive or brown', cause: 'Spinach over-boiled or simmered covered', fix: 'Blanch for 2 minutes only, shock in ice water, and cook uncovered.' },
          { problem: 'Spinach tastes slightly bitter', cause: 'Thick stems left on or undercooked puree', fix: 'Remove tough stems before blanching and simmer with a pinch of sugar and cream.' },
          { problem: 'Paneer feels rubbery', cause: 'Boiled too long in gravy', fix: 'Soak cubed paneer in warm salted water for 10 minutes and add only at the end.' },
          { problem: 'Gravy is too watery', cause: 'Extra blanching water blended in', fix: 'Squeeze blanched leaves lightly before grinding and simmer uncovered for 3–4 minutes.' },
          { problem: 'Raw garlic sharpness', cause: 'Garlic not sautéed long enough', fix: 'Sauté finely chopped garlic in ghee on low heat until golden-fragrant before pouring.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'चमकदार हरा रंग बनाए रखने, पनीर को नरम रखने और सही भंडारण के पाँच उपयोगी संदर्भ बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने का तरीका',
        items: [
          {
            mistake: 'पालक को ज़्यादा उबालना या बर्फ़ के पानी में न डालना',
            fix: 'पालक को उबलते पानी में सिर्फ़ 2 मिनट रखें और तुरंत बर्फ़ के ठंडे पानी में डालें ताकि गहरा हरा रंग बना रहे।'
          },
          {
            mistake: 'प्यूरी को ढककर देर तक पकाना',
            fix: 'पालक प्यूरी को बिना ढके मध्यम-धीमी आँच पर 5–6 मिनट ही पकाएँ; ढकने से भाप के कारण रंग फीका या काला पड़ जाता है।'
          },
          {
            mistake: 'पनीर को ग्रेवी में ज़्यादा देर उबालना',
            fix: 'ताज़ा या गुनगुने पानी में भीगा पनीर सबसे अंत में डालें और सिर्फ़ 2–3 मिनट पकाएँ ताकि वह रबर जैसा न हो।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के आसान विकल्प',
        items: [
          {
            ingredient: 'फ़र्म टोफू',
            swap: 'पनीर के स्थान पर',
            impact: 'हल्का और डेयरी-रहित विकल्प; ग्रेवी में डालने से पहले तवे पर हल्का सुनहरा सेंक लें।'
          },
          {
            ingredient: 'ताज़ी मलाई या काजू पेस्ट',
            swap: 'हैवी क्रीम के स्थान पर',
            impact: 'अंत में 2 बड़े चम्मच फेंटी मलाई या भीगे काजू का पेस्ट डालने से वही मखमली स्वाद आता है।'
          },
          {
            ingredient: 'सात्विक / बिना लहसुन-प्याज़',
            swap: 'लहसुन व प्याज़ हटाकर',
            impact: 'देसी घी में चुटकी भर हींग, अदरक और हरी मिर्च के तड़के से भी साफ़ व सुगंधित ग्रेवी बनती है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़ लाइफ़',
        fridgeDays: '2–3 दिन',
        freezerDays: '1 महीने तक (केवल ग्रेवी)',
        storageNotes:
          'पूरी तरह ठंडा करके एयरटाइट काँच के डिब्बे में रखें। फ्रीज़ करने के लिए केवल मसालेदार पालक ग्रेवी रखें और खाते समय ताज़ा पनीर मिलाएँ।',
        reheatingSteps: [
          'गैस पर: कड़ाही में 2 बड़े चम्मच गुनगुना पानी डालकर धीमी आँच पर हल्के हाथ से चलाते हुए गर्म करें।',
          'माइक्रोवेव में: ढककर 45-45 सेकंड के अंतराल में गर्म करें और बीच में एक बार चला दें।'
        ]
      },
      servingSuggestions: {
        heading: 'पालक पनीर के साथ क्या परोसें',
        items: [
          { pairing: 'गार्लिक बटर नान या तंदूरी रोटी', why: 'हल्की कुरकुरी रोटी मखमली पालक ग्रेवी के साथ बेहतरीन लगती है।' },
          { pairing: 'मक्के की रोटी या घी लगा फुल्का', why: 'सौंधी रोटी लहसुन-घी के तड़के को संतुलित करती है।' },
          { pairing: 'जीरा राइस और कचूमर सलाद', why: 'खिले चावल और ताज़ा सलाद पूरे भोजन को हल्का व संतुलित बनाते हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'ग्रेवी का रंग काला या भूरा पड़ जाए', cause: 'पालक ज़्यादा उबलना या ढककर पकाना', fix: 'सिर्फ़ 2 मिनट ब्लांच कर बर्फ़ के पानी में डालें और खुला रखकर पकाएँ।' },
          { problem: 'पालक में हल्का कड़वापन लगे', cause: 'मोटे डंठल रह जाना या अधपकी प्यूरी', fix: 'सख़्त डंठल हटाएँ और अंत में चुटकी भर चीनी व मलाई मिलाएँ।' },
          { problem: 'पनीर चिमड़ा या रबर जैसा हो', cause: 'तेज़ या लंबी उबाल', fix: 'पनीर को पहले 10 मिनट गुनगुने नमकीन पानी में भिगोएँ और अंत में डालें।' },
          { problem: 'ग्रेवी ज़्यादा पतली लगे', cause: 'पीसते वक्त अतिरिक्त पानी रह जाना', fix: 'ब्लांच पत्ते हल्के निचोड़कर पीसें और बिना ढके 3–4 मिनट पकाएँ।' },
          { problem: 'लहसुन की कच्ची गंध आए', cause: 'तड़का पर्याप्त न भुनना', fix: 'बारीक लहसुन को घी में धीमी आँच पर हल्का सुनहरा होने तक भूनें।' }
        ]
      }
    }
  },
  'matar-paneer': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five tested reference blocks for sweet green peas, rich onion-tomato bhunai, swaps, storage and serving.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Under-browning the onions before adding tomatoes',
            fix: 'Cook chopped onions on medium heat for 7–8 minutes until golden-brown; pale onions leave the gravy raw and overly sweet.'
          },
          {
            mistake: 'Adding paneer at the same time as raw peas',
            fix: 'Simmer green peas until tender first, then fold in paneer cubes for the final 3–4 minutes so paneer stays soft.'
          },
          {
            mistake: 'Adding cold curd directly to hot masala',
            fix: 'Lower the flame, whisk room-temperature curd smooth, and stir continuously for 2 minutes so the gravy never curdles.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Frozen green peas',
            swap: 'Instead of fresh winter peas',
            impact: 'Soak frozen peas in warm water for 2 minutes and add after the masala is cooked; they need half the simmer time.'
          },
          {
            ingredient: 'Cashew paste (1 tbsp)',
            swap: 'Instead of curd or cream',
            impact: 'Creates a nuttier, dairy-free richness without adding tanginess.'
          },
          {
            ingredient: 'Lightly pan-seared paneer',
            swap: 'Instead of raw paneer cubes',
            impact: 'Adds nutty edges and prevents crumbling; soak seared cubes in warm water for 10 minutes so they stay tender.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: 'Up to 1 month (gravy + peas)',
        storageNotes:
          'Store cooled curry in an airtight container. Freeze only the pea-masala gravy and add fresh paneer when reheating.',
        reheatingSteps: [
          'Stovetop: simmer gently on low heat with 2–3 tbsp hot water until heated through.',
          'Microwave: heat in a covered bowl for 1.5–2 minutes, stirring once midway.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Matar Paneer',
        items: [
          { pairing: 'Hot ghee phulkas or flaky parathas', why: 'Soft flatbreads soak up the home-style onion-tomato gravy.' },
          { pairing: 'Jeera rice or veg pulao', why: 'Fluffy basmati rice pairs naturally with the spiced tomato curry.' },
          { pairing: 'Crispy pooris and boondi raita', why: 'A classic festive North Indian lunch combination.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Gravy tastes sour or raw', cause: 'Tomatoes not cooked until oil separates', fix: 'Bhunao the tomato-spice masala on medium-low heat until oil glistens at the edges.' },
          { problem: 'Peas stay hard or wrinkled', cause: 'Old fresh peas or boiled with too much salt early', fix: 'Cover and simmer peas in warm water for 8–10 minutes before adding paneer.' },
          { problem: 'Gravy splits or looks grainy', cause: 'Cold curd added on high flame', fix: 'Always lower heat before adding whisked room-temperature curd and stir steadily.' },
          { problem: 'Paneer crumbles in the pan', cause: 'Very soft fresh paneer stirred vigorously', fix: 'Fold gently with a silicone spatula from the sides and simmer only 3 minutes.' },
          { problem: 'Too spicy for kids', cause: 'Excess red chilli or green chilli', fix: 'Stir in 1–2 tbsp fresh malai or milk and a pinch of sugar to soften the heat.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'मीठी हरी मटर, संतुलित प्याज़-टमाटर भुनाई और नरम पनीर के पाँच व्यावहारिक संदर्भ बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने का तरीका',
        items: [
          {
            mistake: 'प्याज़ को सुनहरा होने से पहले ही टमाटर डाल देना',
            fix: 'प्याज़ को मध्यम आँच पर 7–8 मिनट सुनहरा भूरा होने तक भूनें; अधभुने प्याज़ से ग्रेवी कच्ची और मीठी लगती है।'
          },
          {
            mistake: 'कच्ची मटर के साथ ही पनीर डाल देना',
            fix: 'पहले मटर को नरम पकने दें, फिर पनीर के टुकड़े अंत में डालकर सिर्फ़ 3–4 मिनट धीमी आँच पर उबालें।'
          },
          {
            mistake: 'तेज़ आँच पर ठंडा दही डाल देना',
            fix: 'आँच धीमी करके सामान्य तापमान का फेंटा दही डालें और 2 मिनट लगातार चलाएँ ताकि ग्रेवी फटे नहीं।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के आसान विकल्प',
        items: [
          {
            ingredient: 'फ्रोज़न हरी मटर',
            swap: 'ताज़ी मटर के स्थान पर',
            impact: 'इस्तेमाल से पहले 2 मिनट गर्म पानी में भिगोएँ; मसाला भुनने के बाद इन्हें पकने में आधा समय लगता है।'
          },
          {
            ingredient: 'काजू पेस्ट (1 बड़ा चम्मच)',
            swap: 'दही या क्रीम के स्थान पर',
            impact: 'बिना खटास बढ़ाए ग्रेवी को गाढ़ा और मलाईदार बनाता है।'
          },
          {
            ingredient: 'हल्का तला/सेंका पनीर',
            swap: 'कच्चे पनीर के स्थान पर',
            impact: 'अच्छा सुनहरा स्वाद देता है और टूटता नहीं; तलने के बाद 10 मिनट गुनगुने पानी में भिगो दें।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़ लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: '1 महीने तक (मटर और ग्रेवी)',
        storageNotes:
          'ठंडी सब्ज़ी को एयरटाइट डिब्बे में रखें। फ्रीज़ करने के लिए केवल मटर-ग्रेवी रखें और गर्म करते समय ताज़ा पनीर मिलाएँ।',
        reheatingSteps: [
          'गैस पर: 2–3 बड़े चम्मच गर्म पानी मिलाकर धीमी आँच पर हल्के उबाल तक गर्म करें।',
          'माइक्रोवेव में: ढके कटोरे में 1.5–2 मिनट गर्म करें और बीच में एक बार चला दें।'
        ]
      },
      servingSuggestions: {
        heading: 'मटर पनीर के साथ क्या परोसें',
        items: [
          { pairing: 'घी लगे तवा फुल्के या पराठे', why: 'मुलायम रोटियाँ घर-स्टाइल प्याज़-टमाटर ग्रेवी के साथ बेहतरीन लगती हैं।' },
          { pairing: 'जीरा राइस या वेज पुलाव', why: 'खिले बासमती चावल मसालेदार तरी को संतुलित करते हैं।' },
          { pairing: 'फूली पूरियाँ और बूंदी रायता', why: 'त्योहार या रविवार की दोपहर की पारंपरिक थाली बनती है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'ग्रेवी खट्टी या कच्ची लगे', cause: 'टमाटर-मसाला पूरा न भुनना', fix: 'मध्यम-धीमी आँच पर किनारों से तेल अलग दिखने तक भूनें।' },
          { problem: 'मटर सख़्त या सिकुड़ी रहे', cause: 'पुरानी मटर या पर्याप्त न उबलना', fix: 'पनीर डालने से पहले ढककर 8–10 मिनट धीमी आँच पर पकाएँ।' },
          { problem: 'ग्रेवी फटी-फटी दिखे', cause: 'तेज़ आँच पर ठंडा दही डालना', fix: 'गैस धीमी कर सामान्य तापमान का फेंटा दही डालें और लगातार चलाएँ।' },
          { problem: 'पनीर कड़ाही में टूट जाए', cause: 'तेज़ी से कलछी चलाना', fix: 'किनारों से हल्के हाथ से पलटें और पनीर डालने के बाद 3 मिनट ही उबालें।' },
          { problem: 'बच्चों के लिए ज़्यादा तीखी लगे', cause: 'मिर्च की मात्रा अधिक होना', fix: 'अंत में 1–2 बड़े चम्मच ताज़ी मलाई या दूध और चुटकी भर चीनी मिलाएँ।' }
        ]
      }
    }
  },
  'aloo-gobhi-matar': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick blocks for dry dhaba-style aloo gobhi matar — keeping florets intact, avoiding mushiness and storing leftovers.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Adding water to the dry sabzi',
            fix: 'Cook on low flame covered so the vegetables steam in their own moisture; adding water turns cauliflower mushy and dilutes spices.'
          },
          {
            mistake: 'Cutting potatoes larger than cauliflower florets',
            fix: 'Dice potatoes smaller than the florets so both turn fork-tender at the exact same time.'
          },
          {
            mistake: 'Putting raw cauliflower straight into the masala without searing',
            fix: 'Sauté florets and potatoes in hot oil for 3–4 minutes first to lock structure and give roasted dhaba edges.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Frozen peas',
            swap: 'Instead of fresh peas',
            impact: 'Rinse in warm water and fold in during the final 3 minutes so they stay bright green.'
          },
          {
            ingredient: 'Amchur (1/2 tsp)',
            swap: 'Instead of fresh lemon juice',
            impact: 'Gives a drier, earthy tang ideal for tiffins without adding extra moisture.'
          },
          {
            ingredient: 'Mustard oil (sarson ka tel)',
            swap: 'Instead of neutral oil',
            impact: 'Adds classic Punjabi dhaba aroma once heated to smoking point and cooled slightly.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '2–3 days',
        freezerDays: 'Not recommended (potatoes turn grainy)',
        storageNotes:
          'Spread cooled sabzi in a shallow airtight container; avoid sealing while hot or trapped steam will soften the florets.',
        reheatingSteps: [
          'Stovetop: warm uncovered in a wide pan on low heat for 3–4 minutes, tossing gently.',
          'Tiffin tip: pack only after cooling to room temperature so rotis and sabzi stay dry.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Aloo Gobhi Matar',
        items: [
          { pairing: 'Whole wheat phulka or ajwain paratha', why: 'Dry spiced vegetables wrap neatly into soft flatbreads.' },
          { pairing: 'Yellow dal tadka and steamed rice', why: 'Adds comforting protein and gravy alongside the dry sabzi.' },
          { pairing: 'Cucumber raita and green chilli pickle', why: 'Cooling curd balances the warm ginger-garam masala finish.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Cauliflower broke into mash', cause: 'Excess water or rough stirring', fix: 'Stir gently from the edges with a flat spatula and cook without added water.' },
          { problem: 'Sabzi sticks to the bottom', cause: 'Flame too high or thin pan', fix: 'Use a heavy kadhai on lowest flame and stir every 3 minutes.' },
          { problem: 'Potatoes stay hard inside', cause: 'Cut too thick or cooked uncovered', fix: 'Cut 1.5 cm cubes and cover tightly for 8–10 minutes on low heat.' },
          { problem: 'Tastes flat or chalky', cause: 'Missing acidity or ginger-kasuri methi', fix: 'Finish with amchur or lemon juice, julienned ginger, and crushed kasuri methi.' },
          { problem: 'Too oily at the bottom', cause: 'Excess oil during searing', fix: 'Tilt the pan slightly for 1 minute before serving or use 2 tbsp oil next time.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'बिना घुटी हुई खिली-खिली ढाबा स्टाइल आलू गोभी मटर बनाने और सही भंडारण के पाँच मुख्य बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने का तरीका',
        items: [
          {
            mistake: 'सूखी सब्ज़ी में पानी डाल देना',
            fix: 'सब्ज़ी को सबसे धीमी आँच पर ढककर उसकी अपनी भाप में पकाएँ; पानी डालने से गोभी गलकर लेई जैसी हो जाती है।'
          },
          {
            mistake: 'आलू के टुकड़े गोभी से बड़े काटना',
            fix: 'आलू को गोभी के फूलों से छोटा काटें ताकि दोनों एक साथ बराबर नरम पकें।'
          },
          {
            mistake: 'गोभी को हल्का भूनने के बजाय सीधे मसाले में उबालना',
            fix: 'पहले गरम तेल में गोभी-आलू को 3–4 मिनट सेंक लें ताकि किनारों पर सुनहरापन आए और फूल टूटें नहीं।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के आसान विकल्प',
        items: [
          {
            ingredient: 'फ्रोज़न हरी मटर',
            swap: 'ताज़ी मटर के स्थान पर',
            impact: 'गुनगुने पानी से धोकर अंतिम 3 मिनट में मिलाएँ ताकि रंग हरा और दाना साबुत रहे।'
          },
          {
            ingredient: 'अमचूर पाउडर (1/2 छोटा चम्मच)',
            swap: 'नींबू रस के स्थान पर',
            impact: 'टिफ़िन के लिए सूखी व सौंधी खटास देता है और सब्ज़ी में नमी नहीं बढ़ाता।'
          },
          {
            ingredient: 'सरसों का तेल',
            swap: 'सामान्य तेल के स्थान पर',
            impact: 'धुआँ उठने तक गर्म कर थोड़ा ठंडा करने के बाद तड़का लगाने से असली पंजाबी ढाबा स्वाद आता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़ लाइफ़',
        fridgeDays: '2–3 दिन',
        freezerDays: 'फ्रीज़ न करें (आलू दानेदार हो जाते हैं)',
        storageNotes:
          'पूरी तरह ठंडी होने के बाद ही एयरटाइट डिब्बे में रखें; गरम बंद करने पर भाप से गोभी नरम पड़ जाती है।',
        reheatingSteps: [
          'गैस पर: चौड़े तवे या कड़ाही में बिना ढके धीमी आँच पर 3–4 मिनट हल्के हाथ से चलाते हुए गर्म करें।',
          'टिफ़िन टिप: कमरे के तापमान पर आने के बाद ही पैक करें ताकि सब्ज़ी सूखी और खिली रहे।'
        ]
      },
      servingSuggestions: {
        heading: 'आलू गोभी मटर के साथ क्या परोसें',
        items: [
          { pairing: 'फुल्का या अजवाइन पराठा', why: 'सूखी मसालेदार सब्ज़ी नरम रोटियों और पराठों के साथ सबसे अच्छी लगती है।' },
          { pairing: 'दाल तड़का और सादा चावल', why: 'सूखी सब्ज़ी के साथ पतली दाल पूरा घरेलू भोजन बनाती है।' },
          { pairing: 'खीरे का रायता और हरी मिर्च अचार', why: 'ठंडा रायता अदरक व गरम मसाले की गर्माहट को संतुलित करता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'गोभी के फूल टूटकर भुरता बन गए', cause: 'ज़्यादा पानी या तेज़ी से चलाना', fix: 'चपटे चम्मच से किनारों से हल्का पलटें और बिना पानी के पकाएँ।' },
          { problem: 'सब्ज़ी तले में चिपक रही है', cause: 'आँच तेज़ या पतला बर्तन', fix: 'भारी तले की कड़ाही में सबसे धीमी आँच रखें और हर 3 मिनट में चलाएँ।' },
          { problem: 'आलू अंदर से कच्चे रह गए', cause: 'टुकड़े मोटे होना या ढककर न पकाना', fix: 'आलू छोटे काटें और 8–10 मिनट कड़ा ढक्कन लगाकर भाप में पकाएँ।' },
          { problem: 'स्वाद फीका लगे', cause: 'खटास या कसूरी मेथी की कमी', fix: 'अंत में अमचूर/नींबू, अदरक के लच्छे और भुनी कसूरी मेथी मिलाएँ।' },
          { problem: 'नीचे ज़्यादा तेल दिखे', cause: 'शुरुआत में अधिक तेल', fix: 'परोसने से पहले कड़ाही 1 मिनट तिरछी रखें ताकि अतिरिक्त तेल अलग हो जाए।' }
        ]
      }
    }
  },
  'baingan-bharta': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for smoky flame-roasted baingan bharta — picking eggplants, peeling cleanly, swaps and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Picking a heavy, seedy eggplant',
            fix: 'Choose a glossy purple bharta eggplant that feels noticeably light for its size; heavy ones are packed with bitter seeds.'
          },
          {
            mistake: 'Pureeing the roasted pulp in a mixer',
            fix: 'Mash roughly with a fork or potato masher so the bharta keeps its rustic, chunky dhaba texture.'
          },
          {
            mistake: 'Under-roasting the eggplant skin',
            fix: 'Char over direct flame until the entire skin is black, papery and the eggplant collapses soft all the way to the core.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Neutral oil + 1 tsp ghee',
            swap: 'Instead of mustard oil',
            impact: 'Milder flavour if mustard oil is unavailable, though mustard oil gives the signature Punjabi bite.'
          },
          {
            ingredient: 'Broiler / oven roast at 230°C',
            swap: 'Instead of direct gas flame',
            impact: 'Roast halved, oiled eggplants cut-side down for 30–35 minutes; finish with dhungar (hot charcoal smoke) for authentic aroma.'
          },
          {
            ingredient: 'Green peas (1/4 cup)',
            swap: 'Optional winter add-in',
            impact: 'Adds pops of natural sweetness to the smoky onion-tomato masala.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: 'Up to 1 month',
        storageNotes:
          'Store in a glass airtight container; smoky flavour deepens by day two. Thaw frozen bharta overnight in the fridge.',
        reheatingSteps: [
          'Stovetop: sauté in a hot skillet with 1 tsp ghee or butter for 3–4 minutes until steaming.',
          'Microwave: heat covered for 90 seconds, stir well, and top with fresh coriander.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Baingan Bharta',
        items: [
          { pairing: 'Thick tandoori roti or makki ki roti', why: 'Hearty flatbreads stand up to the chunky roasted eggplant.' },
          { pairing: 'Hot phulkas and sliced onion rings', why: 'Crisp raw onion and lemon cut through the smoky richness.' },
          { pairing: 'Dal fry and sweet lassi', why: 'Makes a complete rustic Punjabi dhaba thali.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Hard raw lumps inside bharta', cause: 'Eggplant not roasted long enough', fix: 'Sauté the mashed bharta covered on low flame for 6–8 minutes to soften any firm bits.' },
          { problem: 'Bitter taste', cause: 'Over-mature seedy eggplant or burnt garlic', fix: 'Pick light eggplants next time and stir in 1 tbsp fresh tomato puree + butter.' },
          { problem: 'No smoky dhaba aroma', cause: 'Baked without charring', fix: 'Roast directly over gas flame or give a quick 2-minute charcoal dhungar at the end.' },
          { problem: 'Too watery', cause: 'Peeled by soaking in water', fix: 'Steam covered for 5 minutes after roasting and peel dry with damp fingers instead of soaking.' },
          { problem: 'Pungent raw mustard oil smell', cause: 'Oil not heated to smoking point', fix: 'Heat mustard oil until faint smoke rises, cool 30 seconds, then add cumin and onions.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'धुएँदार ढाबा स्टाइल बैंगन भरता के लिए सही बैंगन चुनने, छिलका उतारने और भंडारण के पाँच मुख्य बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने का तरीका',
        items: [
          {
            mistake: 'भारी और ज़्यादा बीजों वाला बैंगन चुन लेना',
            fix: 'चमकदार बैंगनी और आकार के हिसाब से हल्का लगने वाला बैंगन चुनें; भारी बैंगन में कड़वे बीज ज़्यादा होते हैं।'
          },
          {
            mistake: 'भुने बैंगन को मिक्सी में पीस देना',
            fix: 'काँटे या मैशर से दरदरा मसलें ताकि भरते का असली ढाबा जैसा मोटा टेक्सचर बना रहे।'
          },
          {
            mistake: 'बैंगन को अधकच्चा भूनना',
            fix: 'सीधी आँच पर घुमाते हुए तब तक भूनें जब तक पूरा छिलका काला होकर छाले न पड़ जाएँ और बैंगन भीतर तक नरम न दबे।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के आसान विकल्प',
        items: [
          {
            ingredient: 'सामान्य तेल + 1 छोटा चम्मच घी',
            swap: 'सरसों के तेल के स्थान पर',
            impact: 'स्वाद हल्का रहता है; पारंपरिक पंजाबी महक के लिए सरसों का तेल ही सबसे अच्छा है।'
          },
          {
            ingredient: 'ओवन/एयर-फ्रायर रोस्टिंग (230°C)',
            swap: 'सीधी गैस लौ के स्थान पर',
            impact: 'तेल लगाकर 30–35 मिनट भूनें और अंत में गरम कोयले का धुँगार दें ताकि धुएँदार खुशबू आ जाए।'
          },
          {
            ingredient: 'हरी मटर (1/4 कप)',
            swap: 'सर्दियों में वैकल्पिक जोड़',
            impact: 'भुने बैंगन और प्याज़-टमाटर के मसाले में हल्की मीठी ताज़गी जोड़ती है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़ लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: '1 महीने तक',
        storageNotes:
          'काँच के एयरटाइट डिब्बे में रखें; अगले दिन धुएँदार स्वाद और निखर जाता है। फ्रीज़ किया भरता रात भर फ्रिज में पिघलाएँ।',
        reheatingSteps: [
          'गैस पर: कड़ाही में 1 छोटा चम्मच घी या मक्खन डालकर 3–4 मिनट अच्छी तरह भूनते हुए गर्म करें।',
          'माइक्रोवेव में: ढककर 90 सेकंड गर्म करें, बीच में चलाएँ और ऊपर से ताज़ा हरा धनिया डालें।'
        ]
      },
      servingSuggestions: {
        heading: 'बैंगन भरता के साथ क्या परोसें',
        items: [
          { pairing: 'मोटी तंदूरी रोटी या मक्के की रोटी', why: 'सौंधी रोटियाँ भुने बैंगन के गाढ़े मसाले के साथ बेहतरीन जमती हैं।' },
          { pairing: 'गरम फुल्का और नींबू वाले प्याज़', why: 'कच्चा प्याज़ धुएँदार स्वाद में कुरकुरापन जोड़ता है।' },
          { pairing: 'दाल फ्राई और मीठी लस्सी', why: 'पूरा देसी पंजाबी ढाबा भोजन तैयार हो जाता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'भरते में कच्ची गांठें लगें', cause: 'बैंगन अंदर तक न भुनना', fix: 'मसले हुए भरते को ढककर धीमी आँच पर 6–8 मिनट और पकाएँ।' },
          { problem: 'स्वाद हल्का कड़वा लगे', cause: 'बीजदार बैंगन या लहसुन जल जाना', fix: 'हल्का बैंगन चुनें और थोड़ा टमाटर प्यूरी व मक्खन मिलाकर पकाएँ।' },
          { problem: 'धुएँदार खुशबू कम आए', cause: 'सीधी आँच पर न भुनना', fix: 'गैस पर सीधा भूनें या अंत में 2 मिनट कोयले का धुँगार दें।' },
          { problem: 'भरता पानीदार हो जाए', cause: 'पानी में डुबोकर छीलना', fix: 'भूनने के बाद 5 मिनट ढककर रखें और पानी में डुबोए बिना सूखा छीलें।' },
          { problem: 'सरसों तेल की कच्ची झार आए', cause: 'तेल धुआँ उठने तक गर्म न होना', fix: 'तेल से हल्का धुआँ उठने दें, 30 सेकंड ठंडा करें, फिर जीरा-प्याज़ डालें।' }
        ]
      }
    }
  },
  'indori-kanda-poha-10-min-breakfast': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick blocks for fluffy, non-sticky Indori kanda poha — soaking control, swaps, reheating and classic toppings.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Soaking poha in a bowl of standing water',
            fix: 'Rinse thick poha in a colander under running water for 20–30 seconds and drain for 5 minutes; standing water turns it into mush.'
          },
          {
            mistake: 'Browning the onions like a curry base',
            fix: 'Sauté sliced onions for only 2 minutes until soft and translucent so they keep their sweet crunch.'
          },
          {
            mistake: 'Skipping the final 2-minute covered steam',
            fix: 'Sprinkle 1 tbsp water on top, cover tightly and steam on lowest flame for 2 minutes so every flake stays pillowy soft.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Red poha (thick)',
            swap: 'Instead of white jada poha',
            impact: 'Nuttier flavour and extra fibre; rinse 10 seconds longer and drain 7–8 minutes before tossing.'
          },
          {
            ingredient: 'Roasted cashews or chana dal',
            swap: 'Instead of peanuts',
            impact: 'Great nut-free or festive crunch; add right at the end before serving.'
          },
          {
            ingredient: 'Jaggery powder (1/2 tsp)',
            swap: 'Instead of white sugar',
            impact: 'Gives the same gentle Indori sweet-tangy balance with a warmer caramel note.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '1 day (24 hours)',
        freezerDays: 'Not recommended',
        storageNotes:
          'Store plain poha without sev or fresh coriander in an airtight container; add crispy sev and lemon only right before eating.',
        reheatingSteps: [
          'Stovetop: sprinkle 2 tsp water or milk, cover tightly, and steam on lowest flame for 3 minutes.',
          'Microwave: sprinkle 1 tsp water, cover with a damp paper towel, and heat for 45–60 seconds.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Indori Kanda Poha',
        items: [
          { pairing: 'Ratlami or nylon sev & Jeeravan masala', why: 'Adds signature crisp spice and authentic Indore street flavour.' },
          { pairing: 'Adrak-elaichi chai and hot jalebi', why: 'The classic Malwa breakfast pairing balancing savoury and sweet.' },
          { pairing: 'Pomegranate seeds and fresh lime', why: 'Juicy bursts brighten every warm forkful.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Poha turned sticky and lumpy', cause: 'Thin (patla) poha used or soaked too long', fix: 'Always buy thick (jada) poha and only rinse in a strainer.' },
          { problem: 'Flakes feel dry or chewy', cause: 'Not drained long enough or skipped steam', fix: 'Sprinkle 1–2 tbsp water, cover tightly, and steam on lowest heat for 2 minutes.' },
          { problem: 'Peanuts lost their crunch', cause: 'Fried with wet onions or steamed too long', fix: 'Fry peanuts first, set aside, and fold in just before serving.' },
          { problem: 'Turmeric looks patchy', cause: 'Added directly to dry pan spots', fix: 'Toss turmeric, salt and sugar with the damp poha in the colander beforehand.' },
          { problem: 'Potatoes stayed raw', cause: 'Cut too big for a 10-minute cook', fix: 'Dice potatoes into tiny 0.5 cm cubes or use boiled diced potatoes.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'खिले-खिले और रुई जैसे मुलायम इंदौरी कांदा पोहा बनाने, परोसने व दोबारा गर्म करने के पाँच उपयोगी बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने का तरीका',
        items: [
          {
            mistake: 'पोहे को कटोरे भर पानी में भिगोकर छोड़ देना',
            fix: 'मोटे पोहे को छलनी में 20–30 सेकंड बहते पानी से धोकर 5 मिनट निथरने दें; पानी में भिगोने से पोहा टूटकर लेई बन जाता है।'
          },
          {
            mistake: 'प्याज़ को सब्ज़ी की तरह भूरा भून देना',
            fix: 'कटे प्याज़ को सिर्फ़ 2 मिनट हल्का पारदर्शी होने तक पकाएँ ताकि उसकी मिठास और हल्का कुरकुरापन बना रहे।'
          },
          {
            mistake: 'अंत में 2 मिनट ढककर भाप देना भूल जाना',
            fix: 'ऊपर 1 बड़ा चम्मच पानी छिड़ककर कड़ा ढक्कन लगाएँ और सबसे धीमी आँच पर 2 मिनट भाप दें ताकि हर दाना मुलायम रहे।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के आसान विकल्प',
        items: [
          {
            ingredient: 'मोटा लाल पोहा',
            swap: 'सफ़ेद जाड़ा पोहा के स्थान पर',
            impact: 'ज़्यादा फ़ाइबर और सौंधा स्वाद देता है; धोने के बाद 7–8 मिनट निथरने दें।'
          },
          {
            ingredient: 'भुने काजू या रोस्टेड चना दाल',
            swap: 'मूंगफली के स्थान पर',
            impact: 'मूंगफली से एलर्जी होने पर भी वही कुरकुरापन मिलता है; परोसते समय मिलाएँ।'
          },
          {
            ingredient: 'गुड़ का पाउडर (1/2 छोटा चम्मच)',
            swap: 'चीनी के स्थान पर',
            impact: 'वही खट्टा-मीठा इंदौरी संतुलन और हल्की सौंधी मिठास देता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़ लाइफ़',
        fridgeDays: '1 दिन (24 घंटे)',
        freezerDays: 'फ्रीज़ न करें',
        storageNotes:
          'सेव और हरा धनिया डाले बिना पोहा एयरटाइट डिब्बे में रखें; कुरकुरी सेव और नींबू हमेशा खाते समय ऊपर से डालें।',
        reheatingSteps: [
          'गैस पर: 2 छोटे चम्मच पानी या दूध छिड़ककर ढकें और सबसे धीमी आँच पर 3 मिनट भाप दें।',
          'माइक्रोवेव में: 1 छोटा चम्मच पानी छिड़कें, गीले नैपकिन से ढककर 45–60 सेकंड गर्म करें।'
        ]
      },
      servingSuggestions: {
        heading: 'इंदौरी कांदा पोहा के साथ क्या परोसें',
        items: [
          { pairing: 'रतलामी या नायलॉन सेव और जीरावन मसाला', why: 'असली इंदौरी स्ट्रीट कुरकुरापन और चटपटा स्वाद लाता है।' },
          { pairing: 'अदरक-इलायची चाय और गरम जलेबी', why: 'मालवा का मशहूर सुबह का नमकीन-मीठा नाश्ता जोड़।' },
          { pairing: 'ताज़े अनार के दाने और नींबू', why: 'हर निवाले में ताज़गी और हल्की खटास भरते हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'पोहा चिपचिपा या गुच्छा बन गया', cause: 'पतला पोहा लेना या ज़्यादा देर भिगोना', fix: 'हमेशा मोटा (जाड़ा) पोहा लें और सिर्फ़ छलनी में धोकर तुरंत पानी छानें।' },
          { problem: 'दाने सूखे या सख़्त लगें', cause: 'कम नमी या भाप न देना', fix: 'ऊपर 1–2 बड़े चम्मच पानी छिड़ककर ढक्कन लगाकर 2 मिनट धीमी भाप दें।' },
          { problem: 'मूंगफली नरम पड़ गई', cause: 'गीले प्याज़ के साथ भुनना या भाप लगना', fix: 'मूंगफली पहले तलकर अलग निकालें और सबसे अंत में मिलाएँ।' },
          { problem: 'हल्दी का रंग कहीं गहरा कहीं हल्का', cause: 'सूखे पैन में सीधे हल्दी डालना', fix: 'भीगे पोहे में छलनी में ही नमक, चीनी और आधी हल्दी पहले मिला लें।' },
          { problem: 'आलू कच्चे रह गए', cause: 'टुकड़े बड़े कटे होना', fix: 'आलू आधे सेंटीमीटर के छोटे टुकड़ों में काटें या उबले आलू इस्तेमाल करें।' }
        ]
      }
    }
  },
  'veg-dum-biryani': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick blocks for non-sticky par-boiled rice, dum sealing, swaps, leftovers and serving veg dum biryani.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Cooking rice past 70% before layering',
            fix: 'Drain basmati while the centre still has a firm bite; the 15–18 minute dum steam finishes the grain without breaking it.'
          },
          {
            mistake: 'Leaving too much water in the vegetable-curd base',
            fix: 'Simmer the vegetable masala until thick before layering so excess liquid does not turn the bottom rice soggy.'
          },
          {
            mistake: 'Placing the handi directly over high flame during dum',
            fix: 'Set the sealed pot on a preheated heavy tawa over the lowest flame so heat distributes evenly without scorching.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Soya chunks or paneer cubes',
            swap: 'Protein add-in alongside vegetables',
            impact: 'Squeeze boiled soya chunks dry or lightly pan-sear paneer before folding into the gravy.'
          },
          {
            ingredient: 'Kewra water or turmeric milk',
            swap: 'Instead of saffron strands',
            impact: 'Adds floral biryani aroma or golden colour; use 1 tsp kewra or a pinch of turmeric in 2 tbsp warm milk.'
          },
          {
            ingredient: 'Coconut milk + lemon juice',
            swap: 'Instead of dairy curd',
            impact: 'Makes the biryani vegan while keeping the vegetable base creamy and tangy.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: 'Up to 1 month',
        storageNotes:
          'Cool within 2 hours and store in an airtight container separately from raita. Thaw frozen portions overnight in the fridge.',
        reheatingSteps: [
          'Stovetop: sprinkle 2 tbsp warm water or milk over rice in a covered pan and steam on lowest heat for 5 minutes.',
          'Microwave: cover with a damp paper towel and heat in 60-second bursts, fluffing gently with a fork.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Veg Dum Biryani',
        items: [
          { pairing: 'Boondi or cucumber-mint raita', why: 'Cool, spiced yogurt balances the warm whole-spice dum aroma.' },
          { pairing: 'Mirchi ka salan or baghara baingan', why: 'Nutty Hyderabadi-style gravies pair naturally with layered rice.' },
          { pairing: 'Roasted papad and lemon-onion rings', why: 'Adds crisp contrast and bright acidity to every plate.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Bottom layer scorched', cause: 'Direct flame without tawa or dry base', fix: 'Always place a heavy tawa under the pot and keep a little thick gravy at the bottom.' },
          { problem: 'Rice turned mushy and broken', cause: 'Boiled past 70% or stirred too soon', fix: 'Rest 10 minutes after dum and fluff gently from the edges with a flat spatula.' },
          { problem: 'Hard uncooked grains on top', cause: 'Lid seal leaked steam', fix: 'Sprinkle 2 tbsp hot water, seal tightly with foil, and steam 5 minutes on low.' },
          { problem: 'Curd curdled in vegetable base', cause: 'Cold curd added on high heat', fix: 'Lower flame, whisk curd smooth first, and stir steadily for 2 minutes.' },
          { problem: 'Mild aroma', cause: 'Old spices or skipped resting time', fix: 'Finish with toasted ghee, mint, coriander, and rest covered for 10 minutes.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'खिले चावल, सही दम सील, विकल्प और बची बिरयानी सहेजने के पाँच व्यावहारिक बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने का तरीका',
        items: [
          {
            mistake: 'परत लगाने से पहले ही चावल 70% से ज़्यादा पका देना',
            fix: 'चावल तब ही छान लें जब बीच में हल्की कनी रहे; 15–18 मिनट का दम बाकी पकाई अपने आप पूरी कर देगा।'
          },
          {
            mistake: 'सब्ज़ी-दही के मसाले में ज़्यादा पानी छोड़ देना',
            fix: 'मसाला गाढ़ा होने तक पकाएँ वरना अतिरिक्त पानी नीचे की चावल परत को गीला और चिपचिपा कर देगा।'
          },
          {
            mistake: 'दम के समय हांडी को सीधे तेज़ आँच पर रखना',
            fix: 'सील की हुई हांडी को गरम भारी तवे के ऊपर सबसे धीमी आँच पर रखें ताकि नीचे से जले नहीं।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के आसान विकल्प',
        items: [
          {
            ingredient: 'सोया चंक्स या पनीर के टुकड़े',
            swap: 'सब्ज़ियों के साथ प्रोटीन जोड़',
            impact: 'उबले सोया चंक्स निचोड़कर या पनीर को हल्का सेंककर ग्रेवी में मिलाएँ।'
          },
          {
            ingredient: 'केवड़ा जल या हल्दी वाला दूध',
            swap: 'केसर के स्थान पर',
            impact: '1 छोटा चम्मच केवड़ा खुशबू देता है और 2 बड़े चम्मच गुनगुने दूध में चुटकी हल्दी सुनहरा रंग लाती है।'
          },
          {
            ingredient: 'नारियल दूध + नींबू रस',
            swap: 'दही के स्थान पर',
            impact: 'पूरी तरह वीगन विकल्प जो ग्रेवी को मलाईदार और संतुलित रखता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़ लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: '1 महीने तक',
        storageNotes:
          'पूरी तरह ठंडी होने पर रायते से अलग एयरटाइट डिब्बे में रखें। फ्रीज़ की हुई बिरयानी रात भर फ्रिज में पिघलाएँ।',
        reheatingSteps: [
          'गैस पर: भारी पैन में 2 बड़े चम्मच गुनगुना पानी या दूध छिड़ककर ढकें और धीमी आँच पर 5 मिनट भाप दें।',
          'माइक्रोवेव में: हल्के गीले नैपकिन से ढककर 60-60 सेकंड गर्म करें और काँटे से हल्के खोलें।'
        ]
      },
      servingSuggestions: {
        heading: 'वेज दम बिरयानी के साथ क्या परोसें',
        items: [
          { pairing: 'बूंदी या खीरा-पुदीना रायता', why: 'ठंडा रायता खड़े मसालों की खुशबूदार गर्माहट को संतुलित करता है।' },
          { pairing: 'मिर्ची का सालन या बघारा बैंगन', why: 'मूंगफली-तिल वाली गाढ़ी ग्रेवी बिरयानी के साथ पारंपरिक मेल बनाती है।' },
          { pairing: 'भुना पापड़ और नींबू-प्याज़', why: 'थाली में कुरकुरापन और ताज़गी जोड़ते हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'नीचे की परत जल गई', cause: 'बिना तवे के तेज़ आँच', fix: 'हमेशा भारी तवे पर सबसे धीमी आँच रखें और तले में हल्की गाढ़ी ग्रेवी रखें।' },
          { problem: 'चावल टूटकर चिपक गए', cause: '70% से ज़्यादा उबलना या तुरंत चलाना', fix: 'दम के बाद 10 मिनट आराम दें और चपटे चम्मच से किनारों से खोलें।' },
          { problem: 'ऊपर के दाने कच्चे रह गए', cause: 'ढक्कन से भाप निकल जाना', fix: '2 बड़े चम्मच गरम पानी छिड़कें, फ़ॉइल से कसकर बंद करें और 5 मिनट धीमा दम दें।' },
          { problem: 'मसाले में दही फट गया', cause: 'तेज़ आँच पर ठंडा दही डालना', fix: 'गैस धीमी कर फेंटा दही डालें और 2 मिनट लगातार चलाएँ।' },
          { problem: 'खुशबू कम लगे', cause: 'आराम न देना', fix: 'ऊपर देसी घी, पुदीना व धनिया डालकर 10 मिनट ढका छोड़ें।' }
        ]
      }
    }
  },
  'gulab-jamun': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for crack-free milk powder gulab jamun, syrup consistency, frying heat and soaking.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Kneading the milk powder dough like chapati atta',
            fix: 'Bring the dough together very gently with fingertips; over-kneading develops gluten and makes jamuns dense and chewy.'
          },
          {
            mistake: 'Frying in hot oil or ghee',
            fix: 'Fry on the lowest flame while gently swirling the oil; high heat chars the outside while leaving a hard, raw centre.'
          },
          {
            mistake: 'Boiling the sugar syrup to a one-string thread',
            fix: 'Simmer 200 g sugar and 150 ml water only until sticky; thick syrup coats the outside instead of soaking inside.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Fresh khoya (mawa) — 150 g',
            swap: 'Instead of milk powder + milk',
            impact: 'Classic halwai richness; mash khoya completely smooth with 2 tbsp maida and a pinch of baking powder.'
          },
          {
            ingredient: 'Neutral sunflower oil',
            swap: 'Instead of pure ghee for frying',
            impact: 'Lighter finish; keep 1 tbsp ghee inside the dough for traditional aroma.'
          },
          {
            ingredient: 'Saffron strands',
            swap: 'Instead of rose water',
            impact: 'Adds warm festive colour and floral depth to the cardamom syrup.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '5 days (in syrup)',
        freezerDays: 'Not recommended',
        storageNotes:
          'Keep soaked jamuns submerged in syrup inside an airtight glass container in the fridge.',
        reheatingSteps: [
          'Stovetop: warm the jamuns with syrup in a small saucepan on lowest flame for 2–3 minutes.',
          'Microwave: heat a portion with syrup in a covered bowl for 20–30 seconds.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Gulab Jamun',
        items: [
          { pairing: 'Slivered pistachios and almonds', why: 'Adds nutty crunch against the soft, syrup-soaked spheres.' },
          { pairing: 'Cold vanilla ice cream', why: 'Warm jamun with melting ice cream is a favourite party dessert.' },
          { pairing: 'Thick rabri', why: 'Creates a rich festive North Indian sweet platter.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Hard lump inside the centre', cause: 'Fried too fast or dough over-kneaded', fix: 'Fry slowly on lowest flame for 7–8 minutes and soak in warm syrup.' },
          { problem: 'Jamuns cracked or broke in oil', cause: 'Dry dough, surface cracks or excess baking soda', fix: 'Add 1 tsp milk, roll smooth crack-free balls, and keep soda to a tiny pinch.' },
          { problem: 'Jamuns shrank or flattened after soaking', cause: 'Syrup too hot or too cold', fix: 'Drop warm jamuns into lukewarm-hot (not boiling) syrup and cover.' },
          { problem: 'Syrup crystallised on cooling', cause: 'Over-boiled syrup', fix: 'Add 2 tbsp hot water and 2 drops of lemon juice, then warm gently.' },
          { problem: 'Not soaking syrup', cause: 'Syrup too thick or dense balls', fix: 'Thin syrup slightly with warm water and simmer jamuns covered for 1 minute.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'बिना दरार वाले नरम गुलाब जामुन, सही चाशनी और धीमी आँच पर तलने के पाँच मुख्य बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने का तरीका',
        items: [
          {
            mistake: 'मिल्क पाउडर के आटे को रोटी की तरह कसकर गूँथना',
            fix: 'सिर्फ़ उँगलियों से हल्के हाथ से आटा इकट्ठा करें; ज़्यादा मसलने से जामुन सख़्त और रबर जैसे बनते हैं।'
          },
          {
            mistake: 'तेज़ गरम घी या तेल में तलना',
            fix: 'सबसे धीमी आँच पर चम्मच से घी घुमाते हुए तलें; तेज़ आँच पर बाहर का रंग काला हो जाता है और अंदर कच्ची गुठली रह जाती है।'
          },
          {
            mistake: 'चाशनी को एक तार या ज़्यादा गाढ़ा पका देना',
            fix: '200 ग्राम चीनी व 150 मिलीलीटर पानी को सिर्फ़ चिपचिपा होने तक उबालें ताकि चाशनी अंदर तक समा सके।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के आसान विकल्प',
        items: [
          {
            ingredient: 'ताज़ा खोया (मावा) — 150 ग्राम',
            swap: 'मिल्क पाउडर के स्थान पर',
            impact: 'पारंपरिक हलवाई स्वाद; मावे को चिकना मसलकर 2 बड़े चम्मच मैदा मिलाएँ।'
          },
          {
            ingredient: 'रिफ़ाइंड सनफ़्लावर तेल',
            swap: 'तलने के लिए घी के स्थान पर',
            impact: 'हल्का विकल्प; खुशबू के लिए आटे के अंदर 1 बड़ा चम्मच देसी घी ज़रूर मिलाएँ।'
          },
          {
            ingredient: 'केसर के धागे',
            swap: 'गुलाब जल के स्थान पर',
            impact: 'इलायची चाशनी में सुंदर सुनहरा रंग और शाही खुशबू देता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़ लाइफ़',
        fridgeDays: '5 दिन (चाशनी सहित)',
        freezerDays: 'फ्रीज़ न करें',
        storageNotes:
          'एयरटाइट काँच के डिब्बे में चाशनी में डुबोकर फ्रिज में रखें ताकि जामुन सूखें नहीं।',
        reheatingSteps: [
          'गैस पर: छोटी कड़ाही में चाशनी सहित धीमी आँच पर 2–3 मिनट हल्का गुनगुना करें।',
          'माइक्रोवेव में: ढके कटोरे में 20–30 सेकंड गर्म करके परोसें।'
        ]
      },
      servingSuggestions: {
        heading: 'गुलाब जामुन के साथ क्या परोसें',
        items: [
          { pairing: 'कटे पिस्ता और बादाम', why: 'नरम रसीले जामुन के ऊपर हल्का कुरकुरापन जोड़ते हैं।' },
          { pairing: 'ठंडी वनिला आइसक्रीम', why: 'गरम जामुन और ठंडी आइसक्रीम का मेल हर पार्टी में पसंद किया जाता है।' },
          { pairing: 'गाढ़ी रबड़ी', why: 'त्योहारों के लिए शाही उत्तर भारतीय मिठाई थाली बनती है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'अंदर सख़्त गुठली रह जाए', cause: 'तेज़ आँच पर तलना या कड़ा आटा', fix: 'सबसे धीमी आँच पर 7–8 मिनट तलें और गुनगुनी चाशनी में भिगोएँ।' },
          { problem: 'तेल में जामुन फट जाएँ', cause: 'सूखा आटा, दरार या ज़्यादा सोडा', fix: '1 छोटा चम्मच दूध मिलाकर चिकनी बिना दरार गोलियाँ बनाएँ और सोडा चुटकी भर ही रखें।' },
          { problem: 'भीगने के बाद पिचक जाएँ', cause: 'उबलती या बिल्कुल ठंडी चाशनी', fix: 'जामुन हमेशा हल्की गुनगुनी-गरम चाशनी में डालकर ढक दें।' },
          { problem: 'चाशनी में चीनी जम जाए', cause: 'चाशनी ज़्यादा पक जाना', fix: '2 बड़े चम्मच गरम पानी और 2 बूँद नींबू रस मिलाकर हल्का गर्म करें।' },
          { problem: 'चाशनी अंदर न सोखें', cause: 'गाढ़ी चाशनी या सख़्त गोलियाँ', fix: 'चाशनी में थोड़ा गरम पानी मिलाएँ और जामुन डालकर ढककर 1 मिनट धीमे पकाएँ।' }
        ]
      }
    }
  },
  'mumbai-vada-pav': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five practical blocks for crisp batata vada batter, dry garlic chutney, swaps and reheating Mumbai vada pav.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Mashing hot, wet potatoes into a paste',
            fix: 'Let boiled potatoes cool and dry for 15 minutes before mashing roughly; excess steam makes the vada greasy and soft.'
          },
          {
            mistake: 'Making the besan batter too thin or omitting rice flour',
            fix: 'Keep the batter thick enough to coat the back of a spoon and add 1 tbsp rice flour for lasting crispness.'
          },
          {
            mistake: 'Piling hot fried vadas on flat paper towels',
            fix: 'Drain on a wire rack so trapped steam escapes underneath instead of turning the crisp crust soggy.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Roasted peanuts (2 tbsp)',
            swap: 'Instead of grated coconut in dry chutney',
            impact: 'Classic Pune/Mumbai street-style nutty crunch; grind dry with roasted garlic and red chillies.'
          },
          {
            ingredient: 'Soft burger buns or dinner rolls',
            swap: 'Instead of ladi pav',
            impact: 'Slice horizontally and toast with salted butter on a hot tawa.'
          },
          {
            ingredient: 'Air-fryer / appe pan vadas',
            swap: 'Instead of deep frying',
            impact: 'Brush lightly with oil and bake at 190°C for 14–16 minutes for a lighter everyday snack.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '2–3 days (filling & green chutney); 14 days (dry garlic chutney)',
        freezerDays: 'Not recommended for assembled pav',
        storageNotes:
          'Store potato filling, chutneys, and pav separately; assemble only right before eating so the bread stays crisp-soft.',
        reheatingSteps: [
          'Air-fryer / Oven: re-crisp leftover fried vadas at 180°C for 4–5 minutes.',
          'Stovetop: warm vadas on a dry tawa on low heat for 3 minutes, then assemble inside butter-toasted pav.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Mumbai Vada Pav',
        items: [
          { pairing: 'Slit, fried and salted green chillies', why: 'The essential Mumbai street accompaniment for spice lovers.' },
          { pairing: 'Hot cutting adrak chai', why: 'Ginger tea cuts through the rich fried besan crust.' },
          { pairing: 'Extra dry red garlic chutney & green chutney', why: 'Lets everyone customise heat and tang inside each pav.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Batter slips off the potato ball', cause: 'Batter too watery or warm filling', fix: 'Add 1–2 tbsp sifted besan to thicken and cool potato balls before dipping.' },
          { problem: 'Vada turns soggy within minutes', cause: 'Oil not hot enough or omitted rice flour', fix: 'Fry in medium-hot oil and drain on a wire rack.' },
          { problem: 'Filling tastes bland', cause: 'Under-seasoned tempering', fix: 'Finish potato mash with fresh lemon juice, coriander, and salt to taste.' },
          { problem: 'Dry garlic chutney turns oily/pasty', cause: 'Ground continuously in mixer', fix: 'Pulse in 2-second bursts with completely cooled roasted ingredients.' },
          { problem: 'Pav tears while spreading chutney', cause: 'Too cold or dry', fix: 'Warm the pav on a buttered tawa for 30 seconds before slicing and filling.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'कुरकुरे बटाटा वड़ा, सूखी लाल लहसुन चटनी, विकल्प और ताज़ा परोसने के पाँच उपयोगी बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने का तरीका',
        items: [
          {
            mistake: 'गरम और गीले उबले आलू को तुरंत मसल देना',
            fix: 'उबले आलू को 15 मिनट ठंडा व सूखा होने दें, फिर दरदरा मसलें; भाप से भरावन गीला और तेल सोखने वाला बन जाता है।'
          },
          {
            mistake: 'बेसन का घोल पतला रखना या चावल का आटा न डालना',
            fix: 'घोल चम्मच पर परत चढ़ने लायक गाढ़ा रखें और कुरकुरेपन के लिए 1 बड़ा चम्मच चावल का आटा ज़रूर मिलाएँ।'
          },
          {
            mistake: 'तले गरम वड़ों को सीधे पेपर पर ढेर करना',
            fix: 'जाली (वायर रैक) पर निकालें ताकि नीचे की भाप निकल सके और वड़े नरम न पड़ें।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के आसान विकल्प',
        items: [
          {
            ingredient: 'भुनी मूंगफली (2 बड़े चम्मच)',
            swap: 'सूखी चटनी में नारियल के स्थान पर',
            impact: 'असली मुंबई-पुणे स्ट्रीट स्वाद देती है; भुने लहसुन और लाल मिर्च के साथ दरदरा पीसें।'
          },
          {
            ingredient: 'सॉफ्ट बर्गर बन या डिनर रोल',
            swap: 'लादी पाव के स्थान पर',
            impact: 'बीच से काटकर गरम तवे पर नमकीन मक्खन में सेंककर इस्तेमाल करें।'
          },
          {
            ingredient: 'अप्पे पैन या एयर-फ्रायर विधि',
            swap: 'डीप फ्राई के स्थान पर',
            impact: 'हल्का तेल लगाकर 190°C पर 14–16 मिनट पकाने से कम तेल वाला विकल्प तैयार होता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़ लाइफ़',
        fridgeDays: '2–3 दिन (भरावन व हरी चटनी); 14 दिन (सूखी लाल चटनी)',
        freezerDays: 'तैयार वड़ा पाव फ्रीज़ न करें',
        storageNotes:
          'आलू मसाला, दोनों चटनियाँ और पाव अलग-अलग रखें; हमेशा खाते समय ही गरम वड़ा भरकर परोसें।',
        reheatingSteps: [
          'एयर-फ्रायर / ओवन: बचे हुए वड़ों को 180°C पर 4–5 मिनट दोबारा कुरकुरा करें।',
          'तवे पर: धीमी आँच पर 3 मिनट सेंकें, फिर मक्खन में सिके पाव में चटनी के साथ भरें।'
        ]
      },
      servingSuggestions: {
        heading: 'मुंबई वड़ा पाव के साथ क्या परोसें',
        items: [
          { pairing: 'चीरा लगी तली नमकीन हरी मिर्च', why: 'तीखापन पसंद करने वालों के लिए वड़ा पाव का अनिवार्य साथी।' },
          { pairing: 'गरमा-गरम अदरक वाली कटिंग चाय', why: 'तले बेसन और मसालों के साथ शाम का परफेक्ट जोड़।' },
          { pairing: 'अतिरिक्त सूखी लहसुन और हरी चटनी', why: 'हर कोई अपने स्वाद के अनुसार तीखापन बढ़ा सकता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'आलू के गोले पर बेसन न चिपके', cause: 'घोल पतला या भरावन गरम होना', fix: '1–2 बड़े चम्मच छना बेसन मिलाकर घोल गाढ़ा करें और गोले ठंडे रखें।' },
          { problem: 'वड़ा जल्दी नरम पड़ जाए', cause: 'तेल कम गरम या चावल आटा न होना', fix: 'मध्यम-तेज़ तेल में तलें और जाली पर निकालें।' },
          { problem: 'भरावन फीका लगे', cause: 'तड़के में खटास-नमक कम होना', fix: 'आलू मसाले में ताज़ा नींबू रस, हरा धनिया और स्वादानुसार नमक मिलाएँ।' },
          { problem: 'सूखी लहसुन चटनी चिपचिपी बने', cause: 'मिक्सी लगातार चलाना', fix: 'भुनी सामग्री पूरी तरह ठंडी कर 2-2 सेकंड के पल्स मोड में पीसें।' },
          { problem: 'चटनी लगाते वक्त पाव टूटे', cause: 'सूखा या ठंडा पाव', fix: 'काटने से पहले मक्खन वाले तवे पर 30 सेकंड हल्का गरम कर लें।' }
        ]
      }
    }
  },
  'pav-bhaji': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for velvety street-style pav bhaji — mashing, colour without dye, buttered pav and leftovers.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Mashing vegetables after they cool down',
            fix: 'Mash boiled potatoes, cauliflower, peas and carrots while piping hot; cooled starch turns gummy and lumpy.'
          },
          {
            mistake: 'Using artificial red food colour instead of Kashmiri chilli',
            fix: 'Cook ripe red tomatoes thoroughly and bloom Kashmiri red chilli + pav bhaji masala in butter for natural deep amber-red colour.'
          },
          {
            mistake: 'Skipping the 8–10 minute low-flame simmer',
            fix: 'Simmering the mashed bhaji with hot water lets the spices marry with butter into a cohesive, glossy mash.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Beetroot (1/4 small, boiled)',
            swap: 'Natural colour booster',
            impact: 'Boil with the potatoes for a vibrant ruby street-cart tint with zero artificial dye.'
          },
          {
            ingredient: 'Sweet potato or lauki (bottle gourd)',
            swap: 'Instead of half the potatoes',
            impact: 'Lightens the bhaji while keeping the same creamy mashed consistency.'
          },
          {
            ingredient: 'Vegan butter or oil + nutritional yeast',
            swap: 'Instead of dairy butter',
            impact: 'Makes the dish dairy-free; finish with extra lemon juice and fresh coriander.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days (bhaji)',
        freezerDays: 'Up to 1 month (bhaji only)',
        storageNotes:
          'Cool the bhaji and store separately from chopped onions and pav. Pav bhaji tastes even deeper on day two.',
        reheatingSteps: [
          'Stovetop: warm in a pan on low heat with 3–4 tbsp hot water and 1 tsp butter, stirring until glossy.',
          'Microwave: heat covered for 90 seconds, stir well, and finish with fresh lemon juice.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Pav Bhaji',
        items: [
          { pairing: 'Tawa-toasted buttered ladi pav', why: 'Crisp masala-buttered edges hold the rich bhaji without getting soggy.' },
          { pairing: 'Finely chopped raw onions & lemon wedges', why: 'Essential crunch and bright tang that cut through the butter.' },
          { pairing: 'Chilled masala chaas or sweet lassi', why: 'Refreshes the palate alongside spiced street food.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Bhaji feels chunky or lumpy', cause: 'Vegetables mashed cold or under-boiled', fix: 'Add 1/4 cup hot water, warm through, and mash again with a flat potato masher.' },
          { problem: 'Bhaji is too watery', cause: 'Excess boiling water left in', fix: 'Simmer uncovered on medium-low heat for 5–6 minutes, stirring often.' },
          { problem: 'Too spicy or harsh masala', cause: 'Burnt spice powder', fix: 'Stir in 1 tbsp butter and 1 boiled mashed potato to mellow the heat.' },
          { problem: 'Pale brownish colour', cause: 'Under-cooked tomatoes or mild chilli', fix: 'Cook tomatoes until soft and bloom 1 tsp Kashmiri chilli powder in butter.' },
          { problem: 'Pav turns soggy on plate', cause: 'Toasted on low heat or served over bhaji', fix: 'Toast split pav on medium-hot buttered tawa until crisp-golden and serve beside bhaji.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'बिना कृत्रिम रंग के मखमली मुंबई पाव भाजी, मक्खनी पाव और भंडारण के पाँच व्यावहारिक बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने का तरीका',
        items: [
          {
            mistake: 'सब्ज़ियों को ठंडा होने के बाद मसलना',
            fix: 'उबले आलू, गोभी, मटर और गाजर को गरम रहते ही अच्छी तरह मसलें; ठंडी सब्ज़ी में गांठें रह जाती हैं।'
          },
          {
            mistake: 'रंग के लिए कृत्रिम लाल फूड कलर डालना',
            fix: 'पके लाल टमाटर अच्छी तरह पकाएँ और मक्खन में कश्मीरी लाल मिर्च व पाव भाजी मसाला भूनकर प्राकृतिक गहरा रंग लाएँ।'
          },
          {
            mistake: 'मसलने के बाद 8–10 मिनट धीमा उबाल न देना',
            fix: 'गरम पानी डालकर धीमी आँच पर उबालने से मसाले, मक्खन और सब्ज़ियाँ एकसार मखमली बनती हैं।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के आसान विकल्प',
        items: [
          {
            ingredient: 'चुकंदर (1/4 छोटा टुकड़ा, उबला)',
            swap: 'प्राकृतिक लाल रंग के लिए',
            impact: 'सब्ज़ियों के साथ उबालकर मसलने से बिना किसी केमिकल रंग के शानदार स्ट्रीट-स्टाइल रंग आता है।'
          },
          {
            ingredient: 'लौकी या शकरकंद',
            swap: 'आधे आलू के स्थान पर',
            impact: 'भाजी को हल्का रखता है और वही गाढ़ा मखमली टेक्सचर देता है।'
          },
          {
            ingredient: 'तेल + वीगन बटर',
            swap: 'डेयरी मक्खन के स्थान पर',
            impact: 'डेयरी-रहित विकल्प; ऊपर से ताज़ा नींबू रस और हरा धनिया बढ़ा दें।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़ लाइफ़',
        fridgeDays: '3 दिन (भाजी)',
        freezerDays: '1 महीने तक (केवल भाजी)',
        storageNotes:
          'भाजी को कटे प्याज़ और पाव से अलग एयरटाइट डिब्बे में रखें; अगले दिन इसका स्वाद और निखरता है।',
        reheatingSteps: [
          'गैस पर: 3–4 बड़े चम्मच गरम पानी और 1 छोटा चम्मच मक्खन डालकर धीमी आँच पर चलाते हुए गर्म करें।',
          'माइक्रोवेव में: ढककर 90 सेकंड गर्म करें, मिलाएँ और ताज़ा नींबू रस निचोड़ें।'
        ]
      },
      servingSuggestions: {
        heading: 'पाव भाजी के साथ क्या परोसें',
        items: [
          { pairing: 'तवे पर मक्खन में सिके लादी पाव', why: 'हल्के कुरकुरे मसालेदार पाव भाजी के साथ बेहतरीन लगते हैं।' },
          { pairing: 'बारीक कटा कच्चा प्याज़ और नींबू', why: 'मक्खन की चिकनाहट को संतुलित करने वाला ज़रूरी कुरकुरापन और खटास।' },
          { pairing: 'ठंडी मसाला छाछ या लस्सी', why: 'मसालेदार स्ट्रीट फूड के साथ ताज़गी देती है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'भाजी में बड़े टुकड़े या गांठें रहें', cause: 'सब्ज़ी कम उबलना या ठंडी मसलना', fix: '1/4 कप गरम पानी डालकर गर्म करें और मैशर से दोबारा मसलें।' },
          { problem: 'भाजी ज़्यादा पतली हो जाए', cause: 'अधिक पानी रह जाना', fix: 'बिना ढके मध्यम-धीमी आँच पर 5–6 मिनट चलाते हुए गाढ़ा करें।' },
          { problem: 'ज़्यादा तीखी लगे', cause: 'मसाला जलना या मिर्च अधिक होना', fix: '1 बड़ा चम्मच मक्खन और 1 उबला मसला आलू मिला दें।' },
          { problem: 'रंग फीका भूरा दिखे', cause: 'टमाटर कम पकना', fix: 'टमाटर पूरा गलाकर मक्खन में 1 छोटा चम्मच कश्मीरी मिर्च भूनें।' },
          { problem: 'पाव जल्दी नरम पड़ जाए', cause: 'कम आँच पर सेंकना', fix: 'मध्यम-तेज़ तवे पर मक्खन लगाकर सुनहरा-कुरकुरा सेंकें और अलग रखें।' }
        ]
      }
    }
  },
  'home-style-chicken-curry': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five practical blocks for rich onion-tomato bhunai, juicy bone-in chicken, swaps and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Adding tomatoes before onions turn golden-brown',
            fix: 'Cook finely chopped onions on medium heat until evenly golden; pale onions leave the curry sweet and watery.'
          },
          {
            mistake: 'Boiling bone-in chicken rapidly on high flame',
            fix: 'Sear the chicken in masala for 4–5 minutes, then cover and simmer on medium-low heat so the meat stays juicy and tender.'
          },
          {
            mistake: 'Pouring cold tap water into the hot bhuna masala',
            fix: 'Always add hot water (150 ml) so the cooking temperature stays steady and oil does not separate awkwardly.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Boneless chicken thighs (600 g)',
            swap: 'Instead of bone-in curry cut',
            impact: 'Cooks 5–6 minutes faster while staying moist; avoid chicken breast which dries out.'
          },
          {
            ingredient: 'Whisked curd (3 tbsp)',
            swap: 'Instead of tomatoes',
            impact: 'Stir in on lowest flame for a tangier North Indian style curry.'
          },
          {
            ingredient: 'Ghee (1 tbsp) + oil (1 tbsp)',
            swap: 'Instead of plain oil',
            impact: 'Adds rich homestyle aroma to the cumin and onion tempering.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: 'Up to 1 month',
        storageNotes:
          'Cool within 2 hours and refrigerate in a sealed glass container. Thaw frozen curry overnight in the fridge.',
        reheatingSteps: [
          'Stovetop: simmer gently on low heat with 2 tbsp water until steaming hot all the way to the bone.',
          'Microwave: heat covered in 60-second bursts, stirring once so gravy warms evenly.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Home-Style Chicken Curry',
        items: [
          { pairing: 'Steamed basmati rice or jeera rice', why: 'Soaks up the light, aromatic onion-tomato shorba cleanly.' },
          { pairing: 'Soft wheat phulkas or flaky parathas', why: 'Classic everyday North Indian dinner pairing.' },
          { pairing: 'Sirka pyaz (vinegar onions) & lemon', why: 'Crisp acidity brightens the warm garam masala finish.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Chicken feels rubbery or dry', cause: 'Simmered on high flame or overcooked', fix: 'Use bone-in cuts and simmer gently covered on medium-low for 18–22 minutes.' },
          { problem: 'Raw onion or tomato taste', cause: 'Masala not bhuna until oil separates', fix: 'Uncover and cook the gravy on medium heat for 4–5 minutes until oil glistens.' },
          { problem: 'Gravy is too thin', cause: 'Excess water added', fix: 'Simmer uncovered for 5 minutes or mash a few softened onion bits against the pan.' },
          { problem: 'Raw ginger-garlic smell', cause: 'Added with water instead of frying', fix: 'Sauté ginger-garlic paste with tomatoes for 3–4 minutes until fragrant.' },
          { problem: 'Too spicy', cause: 'Excess chilli powder', fix: 'Stir in 2 tbsp whisked curd or 1 tsp ghee + lemon juice off the heat.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'सही प्याज़-टमाटर भुनाई, रसीले चिकन, विकल्प और भंडारण के पाँच व्यावहारिक रसोई बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने का तरीका',
        items: [
          {
            mistake: 'प्याज़ सुनहरा होने से पहले ही टमाटर डाल देना',
            fix: 'बारीक कटे प्याज़ को मध्यम आँच पर एकसार सुनहरा भूनें; कच्चा प्याज़ तरी को पानीदार और मीठा बना देता है।'
          },
          {
            mistake: 'चिकन को तेज़ आँच पर उबालना',
            fix: 'मसाले में 4–5 मिनट कसने के बाद ढककर मध्यम-धीमी आँच पर पकाएँ ताकि चिकन नरम और रसीला रहे।'
          },
          {
            mistake: 'गरम भुने मसाले में ठंडा पानी डाल देना',
            fix: 'हमेशा गरम पानी (150 मिलीलीटर) डालें ताकि तापमान न गिरे और तरी व तेल का संतुलन बना रहे।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के आसान विकल्प',
        items: [
          {
            ingredient: 'बोनलेस चिकन थाई (600 ग्राम)',
            swap: 'हड्डी वाले चिकन के स्थान पर',
            impact: '5–6 मिनट जल्दी पकता है और रसीला रहता है; चिकन ब्रेस्ट से बचें क्योंकि वह सूख जाता है।'
          },
          {
            ingredient: 'फेंटा दही (3 बड़े चम्मच)',
            swap: 'टमाटर के स्थान पर',
            impact: 'धीमी आँच पर डालकर चलाने से हल्की खट्टी पंजाबी स्टाइल ग्रेवी बनती है।'
          },
          {
            ingredient: '1 बड़ा चम्मच देसी घी + 1 बड़ा चम्मच तेल',
            swap: 'केवल तेल के स्थान पर',
            impact: 'जीरा और प्याज़ के तड़के में घर जैसा सौंधा स्वाद बढ़ाता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़ लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: '1 महीने तक',
        storageNotes:
          '2 घंटे के भीतर ठंडा कर काँच के एयरटाइट डिब्बे में रखें। फ्रीज़ की हुई करी रात भर फ्रिज में पिघलाएँ।',
        reheatingSteps: [
          'गैस पर: कड़ाही में 2 बड़े चम्मच पानी डालकर धीमी आँच पर अच्छी तरह भाप उठने तक गर्म करें।',
          'माइक्रोवेव में: ढककर 60-60 सेकंड गर्म करें और बीच में एक बार चला दें।'
        ]
      },
      servingSuggestions: {
        heading: 'होम-स्टाइल चिकन करी के साथ क्या परोसें',
        items: [
          { pairing: 'बासमती चावल या जीरा राइस', why: 'हल्के, खुशबूदार शोरबे के साथ चावल सबसे अच्छा मेल है।' },
          { pairing: 'घी लगे फुल्के या पराठे', why: 'रोज़मर्रा के स्वादिष्ट भारतीय डिनर की पारंपरिक जोड़ी।' },
          { pairing: 'सिरके वाला प्याज़ और नींबू', why: 'गरम मसाले की गर्माहट में ताज़ा खटास और कुरकुरापन लाता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'चिकन सख़्त या सूखा लगे', cause: 'तेज़ आँच या ज़्यादा देर पकाना', fix: 'हड्डी वाले टुकड़े लें और ढककर मध्यम-धीमी आँच पर 18–22 मिनट ही पकाएँ।' },
          { problem: 'प्याज़ या टमाटर का कच्चा स्वाद', cause: 'तेल अलग होने तक न भुनना', fix: 'बिना ढके मध्यम आँच पर 4–5 मिनट और भूनें जब तक किनारों पर तेल चमके।' },
          { problem: 'तरी ज़्यादा पतली लगे', cause: 'पानी अधिक पड़ जाना', fix: 'बिना ढके 5 मिनट उबालें ताकि तरी मनचाही गाढ़ी हो जाए।' },
          { problem: 'अदरक-लहसुन की कच्ची गंध', cause: 'मसाले के साथ न भुनना', fix: 'टमाटर के साथ अदरक-लहसुन पेस्ट को 3–4 मिनट खुशबू आने तक भूनें।' },
          { problem: 'करी ज़्यादा तीखी हो गई', cause: 'मिर्च अधिक होना', fix: 'गैस बंद कर 2 बड़े चम्मच फेंटा दही या 1 छोटा चम्मच घी व नींबू मिलाएँ।' }
        ]
      }
    }
  },
  'punjabi-kadhi-pakora': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for lump-free kadhi, tender pakoras, tadka timing, swaps and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Adding dry besan straight into hot water or boiling curd',
            fix: 'Whisk besan with room-temperature curd and half the water until silky smooth before it touches heat, and strain if needed.'
          },
          {
            mistake: 'Simmering kadhi for only 2–3 minutes',
            fix: 'Simmer gently on low flame for 10–12 minutes, stirring every couple of minutes so raw besan cooks out and the gravy thickens.'
          },
          {
            mistake: 'Dropping pakoras in at the very start',
            fix: 'Add fried pakoras only in the last 3 minutes so they soak up flavour without turning mushy or breaking.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Buttermilk (chaas, 2.5 cups)',
            swap: 'Instead of curd + part of the water',
            impact: 'Whisks even faster with besan; use sour buttermilk and reduce added water proportionally.'
          },
          {
            ingredient: 'Spinach or potato pakoras',
            swap: 'Instead of onion pakoras',
            impact: 'Great for no-onion days or variety; keep pakoras bite-sized so they stay tender.'
          },
          {
            ingredient: 'Desi ghee (1.5 tbsp)',
            swap: 'Instead of oil for the final tadka',
            impact: 'Adds rich dhaba-style aroma to the cumin, hing, and curry leaf tempering.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: 'Not recommended (curd gravy separates)',
        storageNotes:
          'Cool within 2 hours and refrigerate in an airtight glass container; kadhi thickens as it chills.',
        reheatingSteps: [
          'Stovetop: warm in a saucepan on low heat with 2–3 tbsp water, stirring gently so pakoras stay intact.',
          'Microwave: cover and heat in 45-second bursts, stirring once halfway through.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Punjabi Kadhi Pakora',
        items: [
          { pairing: 'Steamed basmati rice or jeera rice', why: 'The classic comfort pairing that soaks up the tangy besan curry.' },
          { pairing: 'Roasted urad papad & pickled onions', why: 'Adds crisp crunch and sharp contrast to the creamy gravy.' },
          { pairing: 'Makki ki roti or plain phulka', why: 'Traditional winter Punjabi meal alongside a bowl of hot kadhi.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Lumps in the kadhi', cause: 'Besan not whisked smooth before heating', fix: 'Blend briefly with an immersion blender or pass through a fine strainer.' },
          { problem: 'Kadhi is too thick', cause: 'Besan continued thickening on cooling', fix: 'Whisk in 1/4 cup hot water and simmer 2 minutes on low flame.' },
          { problem: 'Pakoras feel hard inside', cause: 'Thick batter or fried on high heat', fix: 'Add 1 tbsp water to batter next time and simmer pakoras 3–4 minutes in kadhi.' },
          { problem: 'Kadhi tastes raw or bland', cause: 'Under-simmered or sweet fresh curd', fix: 'Simmer 5 minutes longer and stir in 1/2 tsp amchur or lemon juice at the end.' },
          { problem: 'Curd separated', cause: 'Boiled rapidly on high flame', fix: 'Always pour slurry into low-flame water and stir steadily.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'बिना गुठली चिकनी कढ़ी, नरम पकौड़े, तड़का और भंडारण के पाँच व्यावहारिक बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने का तरीका',
        items: [
          {
            mistake: 'गरम पानी में सीधे सूखा बेसन या बिना फेंटा घोल डालना',
            fix: 'गैस पर रखने से पहले ही बेसन को सामान्य तापमान की दही व आधे पानी में चिकना फेंट लें और ज़रूरत हो तो छान लें।'
          },
          {
            mistake: 'कढ़ी को सिर्फ़ 2–3 मिनट उबालकर बंद कर देना',
            fix: 'धीमी आँच पर 10–12 मिनट बीच-बीच में चलाते हुए पकाएँ ताकि बेसन का कच्चापन निकल जाए।'
          },
          {
            mistake: 'पकौड़ों को शुरुआत में ही कढ़ी में डाल देना',
            fix: 'तले पकौड़े अंत के 3 मिनट में ही डालें ताकि वे ग्रेवी सोख लें पर टूटें नहीं।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के आसान विकल्प',
        items: [
          {
            ingredient: 'खट्टी छाछ (2.5 कप)',
            swap: 'दही और थोड़े पानी के स्थान पर',
            impact: 'बेसन के साथ जल्दी फेंटती है; पानी की मात्रा उसी हिसाब से कम रखें।'
          },
          {
            ingredient: 'पालक या आलू के पकौड़े',
            swap: 'प्याज़ के पकौड़ों के स्थान पर',
            impact: 'बिना प्याज़ वाले दिनों के लिए बढ़िया विकल्प; पकौड़े छोटे आकार के बनाएँ।'
          },
          {
            ingredient: 'देसी घी (1.5 बड़ा चम्मच)',
            swap: 'तड़के में तेल के स्थान पर',
            impact: 'जीरा, हींग और करी पत्ते के तड़के में असली पंजाबी खुशबू लाता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़ लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: 'फ्रीज़ न करें (दही ग्रेवी फट जाती है)',
        storageNotes:
          'ठंडी होने पर एयरटाइट काँच के डिब्बे में रखें; ठंडी होने पर कढ़ी थोड़ी गाढ़ी हो जाती है।',
        reheatingSteps: [
          'गैस पर: 2–3 बड़े चम्मच पानी डालकर धीमी आँच पर हल्के हाथ से चलाते हुए गर्म करें।',
          'माइक्रोवेव में: ढककर 45-45 सेकंड गर्म करें और बीच में एक बार चला दें।'
        ]
      },
      servingSuggestions: {
        heading: 'पंजाबी कढ़ी पकौड़ा के साथ क्या परोसें',
        items: [
          { pairing: 'उबले बासमती चावल या जीरा राइस', why: 'खट्टी-मसालेदार कढ़ी के साथ सादे चावल सबसे ज़्यादा पसंद किए जाते हैं।' },
          { pairing: 'भुना पापड़ और सिरका प्याज़', why: 'मुलायम कढ़ी-चावल के साथ कुरकुरापन और ताज़गी देते हैं।' },
          { pairing: 'मक्के की रोटी या फुल्का', why: 'सर्दियों में गरमा-गरम कढ़ी के साथ पारंपरिक देसी भोजन।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'कढ़ी में गुठलियाँ बन जाएँ', cause: 'घोल ठीक से न फेंटना', fix: 'छलनी से छान लें या हैंड ब्लेंडर से हल्का चलाकर उबालें।' },
          { problem: 'कढ़ी बहुत गाढ़ी हो जाए', cause: 'ठंडी होने पर बेसन फूलना', fix: '1/4 कप गरम पानी मिलाकर धीमी आँच पर 2 मिनट उबालें।' },
          { problem: 'पकौड़े अंदर से सख़्त लगें', cause: 'गाढ़ा घोल या तेज़ आँच पर तलना', fix: 'पकौड़ों को कढ़ी में 3–4 मिनट धीमी आँच पर ढककर पकाएँ।' },
          { problem: 'खटास कम लगे', cause: 'मीठी ताज़ी दही का उपयोग', fix: 'अंत में 1/2 छोटा चम्मच अमचूर या नींबू का रस मिलाएँ।' },
          { problem: 'दही फट जाए', cause: 'तेज़ आँच पर घोल डालना', fix: 'हमेशा धीमी आँच पर ही घोल डालें और लगातार चलाते रहें।' }
        ]
      }
    }
  },
  'crispy-masala-dosa': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for golden dosa batter fermentation, tawa heat control, potato filling and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Spreading batter onto a dry, overheated tawa',
            fix: 'Sprinkle water on the hot tawa and wipe with a cloth right before pouring; an overly hot pan tears the batter.'
          },
          {
            mistake: 'Skipping chana dal and methi seeds',
            fix: 'Include 20 g chana dal and 2 g fenugreek seeds in the soak for golden caramelisation and lacy crispness.'
          },
          {
            mistake: 'Salting the entire batch of fermented batter before storing',
            fix: 'Only salt the portion you will cook today; salt speeds up souring in the refrigerator.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Poha (2 tbsp, soaked)',
            swap: 'Add while grinding rice',
            impact: 'Makes the dosa extra crisp outside while keeping the inner side soft.'
          },
          {
            ingredient: 'Desi ghee (1 tsp per dosa)',
            swap: 'Instead of oil on the tawa',
            impact: 'Creates rich South Indian hotel-style aroma and crunch.'
          },
          {
            ingredient: 'Paneer bhurji or grated cheese',
            swap: 'Instead of potato masala',
            impact: 'Quick high-protein filling variation using the exact same crisp dosa shell.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '4 days (unsalted batter); 3 days (potato masala)',
        freezerDays: 'Not recommended for crisp dosas',
        storageNotes:
          'Keep fermented batter in a tall airtight container with headroom in the fridge; bring a portion to room temperature 20 minutes before cooking.',
        reheatingSteps: [
          'Dosa: always cook fresh off the tawa; warm leftover potato masala covered on low flame with 1 tbsp water.',
          'Crisping tip: if a cooked dosa softens, reheat flat on a dry tawa for 45 seconds.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Crispy Masala Dosa',
        items: [
          { pairing: 'Fresh coconut-roasted chana dal chutney', why: 'Cool, creamy contrast to the crisp, hot masala dosa.' },
          { pairing: 'Hot vegetable sambar', why: 'Tangy lentil-tamarind broth completes the classic South Indian plate.' },
          { pairing: 'Tomato-onion kara chutney or gunpowder podi', why: 'Adds fiery red spice for street-style flavour.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Dosa sticks to the tawa', cause: 'Tawa too cold, too hot, or unseasoned', fix: 'Rub half an onion dipped in oil over the hot tawa, wipe, and pour batter.' },
          { problem: 'Dosa turns soft instead of crisp', cause: 'Batter too thick or low heat', fix: 'Thin batter slightly with water and cook on medium heat with oil around edges.' },
          { problem: 'Batter did not ferment', cause: 'Cold kitchen weather', fix: 'Keep covered inside a turned-off oven with the light on for 10–12 hours.' },
          { problem: 'Dosa stays pale white', cause: 'Omitted chana dal or methi seeds', fix: 'Spread thinner and drizzle a little ghee or oil while roasting.' },
          { problem: 'Potato masala is too dry', cause: 'Potatoes mashed without moisture', fix: 'Splash 2 tbsp water into the tempered masala and mix gently.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'सुनहरा कुरकुरा डोसा, तवे के तापमान का संतुलन, आलू मसाला और बैटर भंडारण के पाँच व्यावहारिक बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने का तरीका',
        items: [
          {
            mistake: 'बहुत तेज़ गरम सूखे तवे पर सीधे बैटर फैलाना',
            fix: 'घोल डालने से ठीक पहले गरम तवे पर पानी के छींटे मारकर कपड़े से पोंछें, वरना घोल चिपककर फटने लगता है।'
          },
          {
            mistake: 'चना दाल और मेथी दाना न डालना',
            fix: 'भिगोते समय 20 ग्राम चना दाल और 2 ग्राम मेथी दाना ज़रूर डालें — यही सुनहरा रंग और कुरकुरापन देते हैं।'
          },
          {
            mistake: 'पूरे बैटर में एक साथ नमक मिलाकर फ्रिज में रखना',
            fix: 'सिर्फ़ जितना बैटर तुरंत बनाना हो उतने में ही नमक मिलाएँ; नमक से फ्रिज में बैटर जल्दी खट्टा हो जाता है।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के आसान विकल्प',
        items: [
          {
            ingredient: 'भीगा पोहा (2 बड़े चम्मच)',
            swap: 'पीसते समय चावल के साथ मिलाएँ',
            impact: 'डोसे को बाहर से और ज़्यादा कुरकुरा और भीतर से मुलायम बनाता है।'
          },
          {
            ingredient: 'देसी घी (1 छोटा चम्मच प्रति डोसा)',
            swap: 'तेल के स्थान पर',
            impact: 'होटल जैसा सुनहरा रंग और शानदार खुशबू देता है।'
          },
          {
            ingredient: 'पनीर भुर्जी या कद्दूकस चीज़',
            swap: 'आलू मसाले के स्थान पर',
            impact: 'बच्चों और प्रोटीन पसंद करने वालों के लिए झटपट स्वादिष्ट भरावन विकल्प।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़ लाइफ़',
        fridgeDays: '4 दिन (बिना नमक वाला बैटर); 3 दिन (आलू मसाला)',
        freezerDays: 'पके डोसे फ्रीज़ न करें',
        storageNotes:
          'खमीर उठा बैटर ऊँचे एयरटाइट डिब्बे में फ्रिज में रखें; बनाने से 20 मिनट पहले ज़रूरत भर बैटर बाहर निकालें।',
        reheatingSteps: [
          'आलू मसाला: पैन में 1 बड़ा चम्मच पानी डालकर ढकें और धीमी आँच पर गर्म करें।',
          'डोसा: हमेशा ताज़ा सेकें; ठंडे डोसे को सूखे तवे पर 45 सेकंड सेककर हल्का कुरकुरा कर सकते हैं।'
        ]
      },
      servingSuggestions: {
        heading: 'क्रिस्पी मसाला डोसा के साथ क्या परोसें',
        items: [
          { pairing: 'ताज़ी नारियल-भुनी चना दाल चटनी', why: 'गरम कुरकुरे डोसे के साथ ठंडी मलाईदार चटनी का परफेक्ट मेल।' },
          { pairing: 'गरम वेजिटेबल सांभर', why: 'खट्टी-मसालेदार दाल डोसे के हर निवाले को पूरा करती है।' },
          { pairing: 'टमाटर की लाल कारा चटनी या पोडी', why: 'दक्षिण भारतीय स्ट्रीट स्टाइल तीखापन जोड़ती है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'डोसा तवे पर चिपक जाए', cause: 'तवा ठंडा, ज़्यादा गरम या चिकना न होना', fix: 'गरम तवे पर तेल में डूबा आधा प्याज़ रगड़ें, पोंछें और फिर घोल फैलाएँ।' },
          { problem: 'डोसा नरम पड़ जाए', cause: 'गाढ़ा घोल या धीमी आँच', fix: 'घोल में थोड़ा पानी मिलाएँ और मध्यम आँच पर किनारों पर तेल डालकर सेकें।' },
          { problem: 'खमीर न उठे', cause: 'मौसम ठंडा होना', fix: 'ढके बर्तन को बंद ओवन या गरम जगह पर 10–12 घंटे रखें।' },
          { problem: 'डोसा सफ़ेद रहे', cause: 'चना दाल/मेथी न होना या कम सिकना', fix: 'घोल पतला फैलाएँ और सेकते समय थोड़ा घी या तेल लगाएँ।' },
          { problem: 'आलू मसाला बहुत सूखा लगे', cause: 'नमी कम होना', fix: 'तड़के के बाद 2 बड़े चम्मच पानी छिड़ककर हल्के हाथ से मिलाएँ।' }
        ]
      }
    }
  },
  'gujarati-khaman-dhokla': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for spongy steamed khaman dhokla, Eno timing, tempering syrup and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Adding Eno fruit salt before the steamer is boiling',
            fix: 'Bring the steamer to a rolling boil and grease the tray first; once Eno hits lemon batter, pour and steam immediately.'
          },
          {
            mistake: 'Over-mixing after adding fruit salt',
            fix: 'Stir gently in one direction for 10–12 seconds until frothy; vigorous whisking knocks out the air bubbles.'
          },
          {
            mistake: 'Skipping the sweet-tangy tempering water',
            fix: 'Pour the 180 ml mustard-curry leaf sugar syrup over warm cut squares so the khaman turns juicy instead of dry.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Citric acid (nimbu phool, 1 tsp)',
            swap: 'Instead of fresh lemon juice',
            impact: 'Classic Gujarati farsan shop tang and even stronger rise with Eno.'
          },
          {
            ingredient: 'Baking soda (1/2 tsp)',
            swap: 'Instead of Eno fruit salt',
            impact: 'Works with the 2 tbsp lemon juice in the batter; mix swiftly and steam at once.'
          },
          {
            ingredient: 'Fine sooji (1 tbsp)',
            swap: 'Optional batter add-in',
            impact: 'Gives a slightly firmer, clean-slicing crumb if your besan is very fine.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: 'Not recommended',
        storageNotes:
          'Store tempered khaman squares in an airtight box in the fridge so they retain moisture.',
        reheatingSteps: [
          'Microwave: cover with a damp paper towel and heat for 20–30 seconds.',
          'Steamer: place squares in a heatproof plate over simmering water for 2–3 minutes.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Gujarati Khaman Dhokla',
        items: [
          { pairing: 'Green coriander-mint chutney', why: 'Fresh herb heat balances the sweet-savoury tempering syrup.' },
          { pairing: 'Tamarind-jaggery chutney & nylon sev', why: 'Turns teatime squares into a festive Gujarati farsan platter.' },
          { pairing: 'Masala chai or fried green chillies', why: 'Classic morning or evening snack accompaniment.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Dhokla turns dense and flat', cause: 'Old Eno, cold steamer, or over-mixed batter', fix: 'Use fresh Eno, stir gently in one direction, and steam over boiling water immediately.' },
          { problem: 'Reddish spots on top', cause: 'Turmeric reacting with excess soda', fix: 'Keep turmeric to 1/4 tsp and use lemon juice alongside Eno.' },
          { problem: 'Dhokla feels dry and chokes', cause: 'Skipped oil in batter or too little tempering water', fix: 'Add 1 tbsp oil to batter and spoon all 180 ml tempering liquid over warm squares.' },
          { problem: 'Sinks in the centre', cause: 'Lid opened too early or condensation dripped', fix: 'Keep lid closed for 12–15 minutes and wipe lid or use a cloth wrap.' },
          { problem: 'Soggy bottom', cause: 'Tray placed directly in water', fix: 'Use a steamer stand so the tray sits well above boiling water.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'जालीदार स्पंजी खमण ढोकला, ईनो का सही समय, तड़के का पानी और भंडारण के पाँच व्यावहारिक बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने का तरीका',
        items: [
          {
            mistake: 'स्टीमर उबलने से पहले ही बैटर में ईनो डाल देना',
            fix: 'पहले स्टीमर में पानी उबाल लें और थाली चिकनी कर लें; ईनो डालने के तुरंत बाद बिना रुके भाप में रखें।'
          },
          {
            mistake: 'ईनो डालने के बाद बैटर को ज़ोर से फेंटना',
            fix: 'सिर्फ़ एक ही दिशा में 10–12 सेकंड हल्के हाथ से मिलाएँ ताकि हवा के बुलबुले बने रहें।'
          },
          {
            mistake: 'मीठा-नमकीन तड़के का पानी कम डालना या छोड़ देना',
            fix: 'कटे गुनगुने ढोकले पर 180 मिलीलीटर राई-करी पत्ता-चीनी वाला तड़का पानी डालें ताकि हर टुकड़ा रसीला रहे।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के आसान विकल्प',
        items: [
          {
            ingredient: 'नींबू के फूल / साइट्रिक एसिड (1 छोटा चम्मच)',
            swap: 'ताज़े नींबू रस के स्थान पर',
            impact: 'गुजराती फ़रसाण दुकान जैसा तीखा स्वाद और ईनो के साथ बढ़िया फुलाव देता है।'
          },
          {
            ingredient: 'बेकिंग सोडा (1/2 छोटा चम्मच)',
            swap: 'ईनो फ्रूट सॉल्ट के स्थान पर',
            impact: 'बैटर में मौजूद 2 बड़े चम्मच नींबू रस के साथ मिलकर तुरंत झाग बनाता है।'
          },
          {
            ingredient: 'बारीक सूजी (1 बड़ा चम्मच)',
            swap: 'वैकल्पिक जोड़',
            impact: 'बहुत बारीक बेसन होने पर टुकड़ों को साफ़ कटने वाली बनावट देती है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़ लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: 'फ्रीज़ न करें',
        storageNotes:
          'तड़का पानी सहित एयरटाइट डिब्बे में फ्रिज में रखें ताकि नमी बनी रहे।',
        reheatingSteps: [
          'माइक्रोवेव में: गीले नैपकिन से ढककर 20–30 सेकंड गर्म करें।',
          'स्टीमर में: उबलते पानी के ऊपर प्लेट में रखकर 2–3 मिनट भाप दें।'
        ]
      },
      servingSuggestions: {
        heading: 'गुजराती खमण ढोकला के साथ क्या परोसें',
        items: [
          { pairing: 'हरी धनिया-पुदीना चटनी', why: 'तीखी ताज़ी चटनी मीठे-खट्टे ढोकले के स्वाद को निखारती है।' },
          { pairing: 'इमली की मीठी चटनी और नायलॉन सेव', why: 'चाय के नाश्ते को गुजराती फ़रसाण थाली में बदल देती है।' },
          { pairing: 'मसाला चाय और तली हरी मिर्च', why: 'सुबह या शाम के नाश्ते का पारंपरिक साथ।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'ढोकला फूला नहीं, सख़्त रहा', cause: 'पुराना ईनो, ठंडा स्टीमर या ज़्यादा फेंटना', fix: 'ताज़ा ईनो हल्के से एक दिशा में मिलाएँ और उबलते स्टीमर में तुरंत रखें।' },
          { problem: 'ऊपर लाल धब्बे दिखें', cause: 'हल्दी और ज़्यादा सोडा की प्रतिक्रिया', fix: 'हल्दी सिर्फ़ 1/4 छोटा चम्मच रखें और नींबू रस ज़रूर डालें।' },
          { problem: 'गले में सूखा लगे', cause: 'तेल या तड़के का पानी कम होना', fix: 'बैटर में 1 बड़ा चम्मच तेल और ऊपर से पूरा 180 मिलीलीटर तड़का पानी डालें।' },
          { problem: 'बीच से दब जाए', cause: 'जल्दी ढक्कन खोलना या भाप का पानी गिरना', fix: '12–15 मिनट ढक्कन न खोलें और ढक्कन पर सूती कपड़ा लपेटें।' },
          { problem: 'नीचे से गीला हो जाए', cause: 'थाली पानी को छू रही होना', fix: 'स्टीमर स्टैंड ऊँचा रखें ताकि पानी थाली में न घुसे।' }
        ]
      }
    }
  },
  'dahi-bhalla': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for feather-light whipped urad dal bhallas, soaking, sweet curd and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Adding too much water while grinding urad dal',
            fix: 'Grind soaked dhuli urad with only 1–2 tbsp ice-cold water at a time; watery batter drinks oil and makes flat vadas.'
          },
          {
            mistake: 'Skipping the 3–4 minute hand whipping step',
            fix: 'Whip the thick batter briskly until a drop floats on water; trapped air is what keeps bhallas spongy without baking soda.'
          },
          {
            mistake: 'Squeezing soaked bhallas hard with a fist',
            fix: 'Press gently between flat palms so excess water drains without crushing the soft crumb.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Urad dal + yellow moong dal (3:1)',
            swap: 'Instead of 100% urad dal',
            impact: 'Lighter on digestion while keeping the classic spongy bhalla bounce.'
          },
          {
            ingredient: 'Powdered jaggery (2 tbsp)',
            swap: 'Instead of white sugar in dahi',
            impact: 'Gives a warm caramelised sweetness; whisk until dissolved and chill well.'
          },
          {
            ingredient: 'Appe pan bhallas',
            swap: 'Instead of deep frying',
            impact: 'Cook in lightly greased appe moulds on low heat, then soak in warm water as usual.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days (unsoaked bhallas); 1–2 days (assembled)',
        freezerDays: 'Up to 1 month (unsoaked fried bhallas)',
        storageNotes:
          'Freeze dry fried bhallas in zip bags; soak directly in lukewarm salted water for 20 minutes before serving.',
        reheatingSteps: [
          'Always serve chilled: soak dry fried bhallas in lukewarm water for 15–20 minutes, squeeze gently, and top with cold dahi.',
          'Never microwave assembled dahi bhalla or the curd will split.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Dahi Bhalla',
        items: [
          { pairing: 'Imli-khajoor chutney & green mint chutney', why: 'Sweet-tangy and spicy chutneys create classic Delhi chaat balance.' },
          { pairing: 'Pomegranate seeds & nylon sev', why: 'Adds juicy crunch and vibrant colour over the white curd.' },
          { pairing: 'Papdi crisps or aloo tikki', why: 'Turns a simple bowl into a full wedding-style chaat platter.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Hard centre inside bhalla', cause: 'Batter under-whipped or fried on high heat', fix: 'Whip until a drop floats in water and fry on medium heat for 4–5 minutes.' },
          { problem: 'Bhallas break in soaking water', cause: 'Soaked in boiling water or squeezed too hard', fix: 'Use lukewarm water only and press gently between flat palms.' },
          { problem: 'Dahi turns watery', cause: 'Thin curd or not drained', fix: 'Use thick hung curd or whisk chilled dahi without extra water.' },
          { problem: 'Oily taste', cause: 'Oil not hot enough or watery batter', fix: 'Keep batter thick and fry in medium-hot oil.' },
          { problem: 'Bland inside', cause: 'Skipped soaking salt or ginger-chilli', fix: 'Add 1/2 tsp salt and a pinch of hing to the lukewarm soaking water.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'स्पंजी दही भल्ले, दाल फेंटने का तरीका, पानी में भिगोने और मीठी दही के पाँच व्यावहारिक बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने का तरीका',
        items: [
          {
            mistake: 'उड़द दाल पीसते समय ज़्यादा पानी डाल देना',
            fix: 'दाल को एक-एक चम्मच ठंडे पानी के साथ गाढ़ा पीसें; पतला घोल तेल सोखता है और भल्ले चपटे बनते हैं।'
          },
          {
            mistake: 'पिसी दाल को हाथ से 3–4 मिनट न फेंटना',
            fix: 'घोल को तब तक फेंटें जब तक कटोरी के पानी में डालने पर बूंद तैरने न लगे — इसी हवा से भल्ले मुलायम बनते हैं।'
          },
          {
            mistake: 'भीगे भल्लों को मुट्ठी से ज़ोर से निचोड़ना',
            fix: 'दोनों सीधी हथेलियों के बीच हल्का दबाकर पानी निकालें ताकि भल्ले टूटें नहीं।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के आसान विकल्प',
        items: [
          {
            ingredient: 'उड़द दाल + पीली मूंग दाल (3:1)',
            swap: 'केवल उड़द दाल के स्थान पर',
            impact: 'पचने में हल्का रहता है और भल्लों में स्पंजी बनावट बनी रहती है।'
          },
          {
            ingredient: 'पिसा गुड़ (2 बड़े चम्मच)',
            swap: 'दही में चीनी के स्थान पर',
            impact: 'हल्की सौंधी मिठास देता है; घुलने तक फेंटकर ठंडा करें।'
          },
          {
            ingredient: 'अप्पे पैन में कम तेल के भल्ले',
            swap: 'डीप फ्राई के स्थान पर',
            impact: 'कम घी/तेल में सेककर सामान्य गुनगुने पानी में भिगोकर इस्तेमाल करें।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, परोसना और शेल्फ़ लाइफ़',
        fridgeDays: '3 दिन (बिना भिगोए भल्ले); 1–2 दिन (तैयार)',
        freezerDays: '1 महीने तक (तले सूखे भल्ले)',
        storageNotes:
          'सूखे तले भल्लों को ज़िप बैग में फ्रीज़ करें; परोसने से 20 मिनट पहले गुनगुने नमक वाले पानी में भिगोएँ।',
        reheatingSteps: [
          'हमेशा ठंडा परोसें: सूखे भल्लों को 15–20 मिनट गुनगुने पानी में भिगोकर निचोड़ें और ऊपर ठंडी दही डालें।',
          'तैयार दही भल्ले को माइक्रोवेव न करें, वरना दही फट जाएगा।'
        ]
      },
      servingSuggestions: {
        heading: 'दही भल्ला के साथ क्या परोसें',
        items: [
          { pairing: 'इमली-खजूर और हरी पुदीना चटनी', why: 'मीठी, खट्टी और तीखी चटनियों से असली चाट स्वाद बनता है।' },
          { pairing: 'ताज़े अनार के दाने और नायलॉन सेव', why: 'ठंडी दही के ऊपर सुंदर रंग और कुरकुरापन देते हैं।' },
          { pairing: 'कुरकुरी पापड़ी या आलू टिक्की', why: 'पार्टी के लिए पूरी दिल्ली-स्टाइल चाट थाली बनाती है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'भल्ले के बीच सख़्त गांठ रहे', cause: 'दाल कम फेंटना या तेज़ आँच पर तलना', fix: 'पानी में बूंद तैरने तक फेंटें और मध्यम आँच पर 4–5 मिनट तलें।' },
          { problem: 'भिगोते समय भल्ले टूट जाएँ', cause: 'बहुत गरम पानी या ज़ोर से निचोड़ना', fix: 'सिर्फ़ गुनगुना पानी लें और सीधी हथेलियों से हल्का दबाएँ।' },
          { problem: 'दही पानीदार दिखे', cause: 'पतली दही का उपयोग', fix: 'गाढ़ी ताज़ी दही फेंटें और उसमें अतिरिक्त पानी न डालें।' },
          { problem: 'भल्ले ज़्यादा तेल पिएँ', cause: 'ठंडा तेल या पतला घोल', fix: 'घोल गाढ़ा रखें और मध्यम-तेज़ तेल में तलें।' },
          { problem: 'अंदर से फीका लगे', cause: 'भिगोने के पानी में नमक न डालना', fix: 'गुनगुने पानी में 1/2 छोटा चम्मच नमक और चुटकी हींग मिलाएँ।' }
        ]
      }
    }
  },
  'shahi-dum-aloo': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for golden baby potatoes, silky cashew-curd gravy, dum simmering and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Boiling baby potatoes until soft and splitting',
            fix: 'Par-boil only 75–80% so the skins peel cleanly without breaking, then prick with a fork and shallow-fry golden.'
          },
          {
            mistake: 'Pouring cold curd into boiling tomato-cashew gravy',
            fix: 'Lower the flame completely and whisk in room-temperature curd slowly, stirring steadily so the gravy stays silky.'
          },
          {
            mistake: 'Skipping the fork-pricking step',
            fix: 'Pricking every fried baby potato lets the royal cardamom-cashew gravy seep deep inside during dum cooking.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Halved medium potatoes',
            swap: 'Instead of baby potatoes',
            impact: 'Cut into uniform 3 cm chunks, par-boil, prick, and shallow-fry until golden.'
          },
          {
            ingredient: 'Melon seeds (magaz) or blanched almonds',
            swap: 'Instead of cashews',
            impact: 'Soak in warm water for 15 minutes and blend smooth for the same rich body.'
          },
          {
            ingredient: 'No-onion-garlic version',
            swap: 'Omit onions and garlic',
            impact: 'Use a pinch of hing with whole spices, ginger, tomatoes, cashew paste, and curd.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: 'Not recommended (potatoes turn grainy)',
        storageNotes:
          'Cool completely and store in an airtight glass container; flavours deepen by day two.',
        reheatingSteps: [
          'Stovetop: warm in a pan on low flame with 2 tbsp warm water or milk, stirring gently.',
          'Microwave: cover and heat in 45-second bursts, stirring once midway.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Shahi Dum Aloo',
        items: [
          { pairing: 'Butter naan or lachha paratha', why: 'Flaky, layered breads scoop up the thick cashew-curd gravy.' },
          { pairing: 'Fluffy jeera rice or veg pulao', why: 'Fragrant basmati rice pairs with the warm whole-spice aroma.' },
          { pairing: 'Cucumber raita & pickled onions', why: 'Adds crisp freshness beside the rich royal curry.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Curd curdled in gravy', cause: 'Added cold or on high heat', fix: 'Turn flame low, blend briefly if needed, and simmer gently.' },
          { problem: 'Potatoes bland inside', cause: 'Not pricked or skipped dum simmer', fix: 'Prick deeply with a fork and simmer covered on low heat for 10–12 minutes.' },
          { problem: 'Gravy sticks to bottom', cause: 'Cashew paste scorches on high heat', fix: 'Stir often on medium-low heat once cashew paste is added.' },
          { problem: 'Potatoes broke in pan', cause: 'Over-boiled before frying', fix: 'Par-boil just until a knife meets slight resistance.' },
          { problem: 'Gravy too thick', cause: 'Cashews thickened on standing', fix: 'Whisk in 2–3 tbsp hot water or milk and warm gently.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'सुनहरे बेबी आलू, मखमली काजू-दही ग्रेवी, धीमे दम और भंडारण के पाँच व्यावहारिक बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने का तरीका',
        items: [
          {
            mistake: 'बेबी आलू को पूरी तरह गलाकर उबाल देना',
            fix: 'आलू को सिर्फ़ 75–80% उबालें ताकि छिलका साफ़ उतरे और तलते समय टूटें नहीं।'
          },
          {
            mistake: 'तेज़ आँच पर ठंडा दही डाल देना',
            fix: 'आँच बिल्कुल धीमी कर सामान्य तापमान का फेंटा दही धीरे-धीरे मिलाएँ ताकि ग्रेवी फटे नहीं।'
          },
          {
            mistake: 'आलुओं को काँटे से गोदना (प्रिक करना) भूल जाना',
            fix: 'हर छोटे आलू में काँटे से छेद करें ताकि दम पर पकते समय मसाले और ग्रेवी अंदर तक रच-बस जाएँ।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के आसान विकल्प',
        items: [
          {
            ingredient: 'मध्यम आलू (मोटे टुकड़ों में कटे)',
            swap: 'बेबी आलू के स्थान पर',
            impact: 'एक बराबर टुकड़ों में काटकर अध-उबालें, गोदें और सुनहरा शैलो-फ्राई करें।'
          },
          {
            ingredient: 'खरबूजे के बीज (मगज़) या छिले बादाम',
            swap: 'काजू के स्थान पर',
            impact: '15 मिनट गुनगुने पानी में भिगोकर चिकना पीस लें — ग्रेवी वैसी ही रेशमी बनेगी।'
          },
          {
            ingredient: 'बिना प्याज़-लहसुन (सात्विक)',
            swap: 'प्याज़ व लहसुन हटाकर',
            impact: 'घी में चुटकी हींग, खड़े मसाले, अदरक, टमाटर, काजू पेस्ट और दही से शानदार ग्रेवी बनती है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़ लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: 'फ्रीज़ न करें (आलू दानेदार हो जाते हैं)',
        storageNotes:
          'ठंडा करके एयरटाइट काँच के डिब्बे में रखें; अगले दिन मसालों का स्वाद और गहरा हो जाता है।',
        reheatingSteps: [
          'गैस पर: 2 बड़े चम्मच गुनगुना पानी या दूध डालकर धीमी आँच पर हल्के हाथ से चलाते हुए गर्म करें।',
          'माइक्रोवेव में: ढककर 45-45 सेकंड गर्म करें और बीच में एक बार चला दें।'
        ]
      },
      servingSuggestions: {
        heading: 'शाही दम आलू के साथ क्या परोसें',
        items: [
          { pairing: 'बटर नान या लच्छा पराठा', why: 'परतदार रोटियाँ गाढ़ी काजू-दही ग्रेवी के साथ बेहतरीन लगती हैं।' },
          { pairing: 'खिले जीरा राइस या वेज पुलाव', why: 'खड़े मसालों की खुशबू के साथ बासमती चावल का शानदार मेल।' },
          { pairing: 'खीरे का रायता और नींबू वाला प्याज़', why: 'शाही गाढ़ी सब्ज़ी के साथ ताज़गी जोड़ते हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'ग्रेवी में दही फट जाए', cause: 'तेज़ आँच पर ठंडा दही डालना', fix: 'गैस धीमी करें, ज़रूरत हो तो हल्का ब्लेंड कर धीमी आँच पर पकाएँ।' },
          { problem: 'आलू अंदर से फीके लगें', cause: 'काँटे से छेद न करना या दम न देना', fix: 'गहराई से छेद करें और ढककर 10–12 मिनट धीमे दम पर पकाएँ।' },
          { problem: 'ग्रेवी तले में चिपके', cause: 'काजू पेस्ट का तेज़ आँच पर लगना', fix: 'काजू पेस्ट डालने के बाद मध्यम-धीमी आँच पर लगातार चलाएँ।' },
          { problem: 'आलू कड़ाही में टूट जाएँ', cause: 'ज़्यादा उबल जाना', fix: 'आलू तभी उतारें जब चाकू हल्की कनी के साथ अंदर जाए।' },
          { problem: 'ग्रेवी बहुत गाढ़ी हो जाए', cause: 'ठंडी होने पर काजू गाढ़ा होना', fix: '2–3 बड़े चम्मच गरम पानी या दूध मिलाकर धीमी आँच पर गर्म करें।' }
        ]
      }
    }
  },

  'veg-fried-rice': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for non-sticky grains, smoky wok-hei flavour, crisp veggies and reheating.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Using freshly cooked steaming-hot rice',
            fix: 'Spread cooked rice on a wide tray to cool and dry completely—day-old chilled rice fries into separate grains.'
          },
          {
            mistake: 'Cooking on low heat or overcrowding the pan',
            fix: 'Use a wide wok or kadhai on high flame so vegetables sear crisp instead of releasing water.'
          },
          {
            mistake: 'Pouring too much soy sauce directly onto one spot',
            fix: 'Drizzle soy sauce and vinegar around the hot rim and toss briskly from the bottom up.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Sona masoori or jasmine rice',
            swap: 'Instead of basmati rice',
            impact: 'Cook slightly al dente and chill before tossing for clean, non-mushy grains.'
          },
          {
            ingredient: 'Sweet corn, broccoli, or snow peas',
            swap: 'Instead of cabbage or beans',
            impact: 'Finely dice or blanch briefly so everything cooks in 3–4 minutes.'
          },
          {
            ingredient: 'White pepper or chilli flakes',
            swap: 'Instead of black pepper',
            impact: 'White pepper gives classic Indo-Chinese restaurant heat without dark specks.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: '1 month (in airtight portions)',
        storageNotes:
          'Cool quickly and refrigerate in an airtight box; never leave cooked rice at room temperature.',
        reheatingSteps: [
          'Stovetop wok: toss in a hot, lightly oiled pan for 2–3 minutes until steaming.',
          'Microwave: sprinkle 1 tsp water, cover loosely, and heat 60–90 seconds.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Veg Fried Rice',
        items: [
          { pairing: 'Veg Manchurian gravy', why: 'Tangy-savory Manchurian balls balance the smoky rice.' },
          { pairing: 'Chilli paneer or chilli gobhi', why: 'Adds crisp protein and bold Indo-Chinese spice.' },
          { pairing: 'Hot and sour soup & pickled green chillies', why: 'Completes a classic street-style combo.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Rice turns sticky or mushy', cause: 'Warm rice or low-flame steaming', fix: 'Use chilled, dried rice and toss fast on high heat.' },
          { problem: 'Vegetables turn limp and watery', cause: 'Pan too small or flame too low', fix: 'Cook in a wide wok on high heat for only 3–4 minutes.' },
          { problem: 'Flavour tastes flat', cause: 'Under-seasoned or missing vinegar', fix: 'Add a splash of vinegar, black pepper, and fresh spring onion greens.' },
          { problem: 'Rice sticks to pan bottom', cause: 'Pan not hot enough before adding oil', fix: 'Heat the wok smoking-hot first, swirl oil, then add aromatics.' },
          { problem: 'Too dark or overly salty', cause: 'Too much dark soy sauce', fix: 'Fold in extra plain cooked rice and shredded cabbage to balance.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'खिले-खिले चावल, सोंधे स्वाद, कुरकुरी सब्ज़ियों और दोबारा गर्म करने के पाँच ज़रूरी नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'ताज़े बने गरम भाप वाले चावल इस्तेमाल करना',
            fix: 'पके चावल को चौड़ी थाली में पूरी तरह ठंडा व सूखा करें—एक दिन पुराना फ्रिज का चावल सबसे अच्छा बनता है।'
          },
          {
            mistake: 'धीमी आँच पर या छोटे पैन में भूनना',
            fix: 'चौड़ी कड़ाही में तेज़ आँच पर भूनें ताकि सब्ज़ियाँ पानी न छोड़ें और कुरकुरी रहें।'
          },
          {
            mistake: 'सोया सॉस एक ही जगह ज़्यादा डाल देना',
            fix: 'गरम कड़ाही के किनारों से सोया सॉस व सिरका डालें और नीचे से ऊपर तेज़ी से टॉस करें।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'सोना मसूरी या जैस्मिन चावल',
            swap: 'बासमती चावल के बदले',
            impact: 'हल्का कड़ा पकाकर ठंडा करें ताकि दाने अलग रहें।'
          },
          {
            ingredient: 'स्वीट कॉर्न या ब्रोकोली',
            swap: 'पत्ता गोभी या बीन्स के बदले',
            impact: 'बारीक काटें ताकि 3–4 मिनट में बराबर पक जाएँ।'
          },
          {
            ingredient: 'सफ़ेद मिर्च पाउडर',
            swap: 'काली मिर्च के बदले',
            impact: 'रेस्टोरेंट जैसा तीखापन बिना काले धब्बों के मिलता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: '1 महीना (एयरटाइट डिब्बे में)',
        storageNotes:
          'पके चावल को कमरे के तापमान पर न छोड़ें; ठंडा होते ही एयरटाइट डिब्बे में फ्रिज में रखें।',
        reheatingSteps: [
          'कड़ाही में: हल्के तेल वाले तेज़ गरम पैन में 2–3 मिनट टॉस करें।',
          'माइक्रोवेव में: 1 छोटा चम्मच पानी छिड़ककर ढकें और 60–90 सेकंड गर्म करें।'
        ]
      },
      servingSuggestions: {
        heading: 'वेज फ्राइड राइस के साथ क्या परोसें',
        items: [
          { pairing: 'वेज मंचूरियन ग्रेवी', why: 'चटपटी ग्रेवी सोंधे चावल के साथ लाजवाब लगती है।' },
          { pairing: 'चिली पनीर या चिली गोभी', why: 'तीखापन और कुरकुरापन जोड़ता है।' },
          { pairing: 'हॉट एंड सॉर सूप और सिरके वाली मिर्च', why: 'पूरा इंडो-चाइनीज़ कॉम्बो बनाता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'चावल चिपचिपे हो जाएँ', cause: 'गरम चावल या धीमी आँच', fix: 'ठंडे व अलग चावल लेकर तेज़ आँच पर जल्दी टॉस करें।' },
          { problem: 'सब्ज़ियाँ नरम व गीली हो जाएँ', cause: 'धीमी आँच या भीड़भाड़', fix: 'चौड़े वॉक में तेज़ आँच पर केवल 3–4 मिनट भूनें।' },
          { problem: 'स्वाद फीका लगे', cause: 'सिरका या काली मिर्च कम होना', fix: 'थोड़ा सिरका, काली मिर्च और हरा स्प्रिंग अनियन मिलाएँ।' },
          { problem: 'चावल तले में चिपकें', cause: 'कड़ाही पर्याप्त गरम न होना', fix: 'पहले कड़ाही तेज़ गरम करें, फिर तेल घुमाकर लहसुन-सब्ज़ी डालें।' },
          { problem: 'रंग बहुत गहरा या ज़्यादा नमकीन', cause: 'सोया सॉस ज़्यादा गिरना', fix: 'थोड़े सादे ठंडे चावल और कटी पत्ता गोभी मिलाकर संतुलित करें।' }
        ]
      }
    }
  },

  'anda-curry': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for clean-peeling boiled eggs, rich onion-tomato gravy, and safe storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Adding whole unscored boiled eggs to the gravy',
            fix: 'Make 3–4 shallow vertical slits on each peeled egg so the spiced gravy coats and flavours the inside.'
          },
          {
            mistake: 'Rushing the onion-tomato bhunai',
            fix: 'Brown onions patiently and cook tomatoes with spices until oil separates cleanly—otherwise the curry tastes raw.'
          },
          {
            mistake: 'Boiling hard-boiled eggs too violently or too long',
            fix: 'Simmer gently for 10 minutes and plunge immediately into cold water for easy peeling without grey yolks.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Mustard oil or desi ghee',
            swap: 'Instead of neutral cooking oil',
            impact: 'Mustard oil adds dhaba-style pungency; ghee adds homestyle warmth.'
          },
          {
            ingredient: 'Pureed tomatoes',
            swap: 'Instead of finely chopped tomatoes',
            impact: 'Creates a smoother, restaurant-style gravy; cook an extra 2 minutes until thick.'
          },
          {
            ingredient: 'Roasted baby potatoes',
            swap: 'Alongside or instead of half the eggs',
            impact: 'Makes a hearty Bengali-style egg-potato curry without changing the masala.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '2 days',
        freezerDays: 'Not recommended (boiled egg whites turn rubbery)',
        storageNotes:
          'Cool within 1 hour and store in an airtight glass container in the refrigerator.',
        reheatingSteps: [
          'Stovetop: warm gently on low flame with 2 tbsp water until steaming.',
          'Microwave: slice eggs in half or prick slightly, cover, and heat in 30-second bursts.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Anda Curry',
        items: [
          { pairing: 'Steamed basmati rice or jeera rice', why: 'Soaks up the spiced onion-tomato shorba effortlessly.' },
          { pairing: 'Soft phulkas or tawa parathas', why: 'Perfect for scooping up thick masala and egg halves.' },
          { pairing: 'Sliced onion rings & lemon wedges', why: 'Adds crisp brightness to the comforting curry.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Eggs stick while peeling', cause: 'Very fresh eggs or skipped cold shock', fix: 'Plunge hot boiled eggs into ice-cold water for 5 minutes before peeling.' },
          { problem: 'Gravy tastes raw or watery', cause: 'Tomatoes undercooked before adding water', fix: 'Simmer uncovered for 5–6 minutes until oil separates at the edges.' },
          { problem: 'Eggs stay bland inside', cause: 'Not scored or simmered too briefly', fix: 'Make 3–4 slits and simmer eggs in gravy for 5 minutes, then rest covered.' },
          { problem: 'Gravy too spicy', cause: 'Extra red chilli powder', fix: 'Stir in 1–2 tbsp whisked curd or a small knob of butter on low flame.' },
          { problem: 'Masala burns while frying', cause: 'Heat too high without moisture', fix: 'Lower heat and add a 1 tbsp splash of warm water to deglaze.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'साफ़ छिलने वाले उबले अंडे, गाढ़ी प्याज़-टमाटर ग्रेवी और सुरक्षित भंडारण के पाँच मुख्य बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'बिना चीरा लगाए साबुत उबले अंडे तरी में डालना',
            fix: 'हर छिले अंडे पर 3–4 हल्के लंबे चीरे लगाएँ ताकि मसाला अंदर तक समा सके।'
          },
          {
            mistake: 'प्याज़-टमाटर की भुनाई में जल्दबाज़ी करना',
            fix: 'प्याज़ सुनहरा होने और टमाटर-मसालों से तेल अलग होने तक भूनें, वरना कच्चा स्वाद आएगा।'
          },
          {
            mistake: 'अंडों को बहुत तेज़ आँच पर ज़्यादा देर उबालना',
            fix: 'मध्यम उबाल पर 10 मिनट पकाएँ और तुरंत ठंडे पानी में डालें ताकि छिलका आसानी से उतरे।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'सरसों का तेल या देसी घी',
            swap: 'सामान्य तेल के बदले',
            impact: 'सरसों के तेल से ढाबे जैसा तीखा-सोंधा स्वाद आता है।'
          },
          {
            ingredient: 'टमाटर प्यूरी',
            swap: 'बारीक कटे टमाटर के बदले',
            impact: 'ग्रेवी ज़्यादा चिकनी बनती है; बस 2 मिनट अतिरिक्त भूनें।'
          },
          {
            ingredient: 'तले हुए उबले आलू',
            swap: 'आधे अंडों के साथ',
            impact: 'इसी मसाले में लाजवाब अंडा-आलू करी तैयार हो जाती है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '2 दिन',
        freezerDays: 'फ्रीज़ न करें (उबले अंडे रबड़ जैसे हो जाते हैं)',
        storageNotes:
          'ठंडा होने के बाद काँच के एयरटाइट डिब्बे में फ्रिज में रखें।',
        reheatingSteps: [
          'गैस पर: 2 बड़े चम्मच पानी डालकर धीमी आँच पर गरम होने तक पकाएँ।',
          'माइक्रोवेव में: अंडों को आधा काटकर या ढककर 30-30 सेकंड गर्म करें।'
        ]
      },
      servingSuggestions: {
        heading: 'अंडा करी के साथ क्या परोसें',
        items: [
          { pairing: 'उबले बासमती चावल या जीरा राइस', why: 'प्याज़-टमाटर की तरी के साथ सबसे आरामदायक मेल।' },
          { pairing: 'नरम फुल्के या तवा पराठा', why: 'मसाले और अंडे के साथ खाने के लिए बेहतरीन।' },
          { pairing: 'कटे प्याज़ के छल्ले और नींबू', why: 'ग्रेवी में ताज़गी और कुरकुरापन जोड़ते हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'अंडे का छिलका चिपके', cause: 'ठंडे पानी में न डालना', fix: 'उबालने के तुरंत बाद 5 मिनट बर्फ के ठंडे पानी में रखें।' },
          { problem: 'ग्रेवी पतली या कच्ची लगे', cause: 'टमाटर अच्छी तरह न भुनना', fix: 'बिना ढके 5–6 मिनट धीमी आँच पर तेल अलग होने तक पकाएँ।' },
          { problem: 'अंडे अंदर से फीके लगें', cause: 'चीरा न लगाना या कम पकाना', fix: '3–4 चीरे लगाकर तरी में 5 मिनट उबालें और 2 मिनट ढकें।' },
          { problem: 'करी बहुत तीखी हो जाए', cause: 'लाल मिर्च ज़्यादा पड़ना', fix: 'धीमी आँच पर 1–2 बड़े चम्मच फेंटी दही या थोड़ा मक्खन मिलाएँ।' },
          { problem: 'मसाला कड़ाही में लगे', cause: 'आँच बहुत तेज़ होना', fix: 'आँच धीमी करें और 1 बड़ा चम्मच गुनगुना पानी छिड़ककर चलाएँ।' }
        ]
      }
    }
  },

  'mutton-curry': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for tender bone-in mutton, deep onion bhunai, curd balance and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Skipping the curd marinade or rushing the searing step',
            fix: 'Marinate for at least 20–30 minutes and sear the mutton for 8–10 minutes until lightly browned before adding water.'
          },
          {
            mistake: 'Adding cold water to hot seared mutton',
            fix: 'Always pour hot water (2.5 cups) so the meat fibres do not seize and turn chewy.'
          },
          {
            mistake: 'Boiling furiously on high heat during the 50-minute simmer',
            fix: 'Keep a tight lid on low flame so connective tissue melts slowly into a rich, tender shorba.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Pressure cooker method',
            swap: 'Instead of 45–55 min pot simmer',
            impact: 'Cook 4–5 whistles on medium-low heat after searing, then release pressure naturally.'
          },
          {
            ingredient: 'Mustard oil',
            swap: 'Instead of neutral oil or ghee',
            impact: 'Smoke mustard oil briefly first for classic Bihari or Bengali mutton depth.'
          },
          {
            ingredient: 'Whole spices + ginger-garlic paste',
            swap: 'If out of garam masala powder',
            impact: 'Increase green cardamom, cloves, and cinnamon slightly and simmer covered.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: '1 month (in airtight portions)',
        storageNotes:
          'Mutton curry tastes even richer on day two; cool quickly before sealing and refrigerating.',
        reheatingSteps: [
          'Stovetop: reheat covered on low flame for 6–8 minutes with 2 tbsp water until piping hot.',
          'Microwave: cover and heat in 60-second bursts, stirring once halfway.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Mutton Curry',
        items: [
          { pairing: 'Steamed basmati rice or jeera rice', why: 'Soaks up the slow-simmered bone-marrow shorba.' },
          { pairing: 'Tandoori roti, khameeri roti, or bhakri', why: 'Sturdy breads hold up to rich, spiced meat gravy.' },
          { pairing: 'Sliced onions, green chillies & lemon', why: 'Cuts through the richness with bright crunch.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Mutton turns out tough', cause: 'Cold water added or under-simmered', fix: 'Cover tightly and simmer another 15–20 minutes on low heat with hot water.' },
          { problem: 'Gravy is too thin', cause: 'Too much water or under-browned onions', fix: 'Remove meat briefly, boil gravy uncovered for 5–6 minutes to reduce, then return meat.' },
          { problem: 'Curd splits in the pot', cause: 'Added on high heat without whisking', fix: 'Whisk curd smooth first and sear on medium heat while stirring.' },
          { problem: 'Raw onion sweetness lingers', cause: 'Onions not browned deeply enough', fix: 'Fry onions 10–12 minutes until deep golden before adding tomatoes.' },
          { problem: 'Too oily on top', cause: 'Natural fat rendered from goat cuts', fix: 'Skim excess oil with a spoon after resting 5 minutes off the heat.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'नरम-रसीले मटन, गहरी प्याज़ भुनाई, दही के संतुलन और भंडारण के पाँच व्यावहारिक नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'मैरिनेशन छोड़ देना या मटन को बिना कसे पानी डालना',
            fix: 'कम से कम 20–30 मिनट मैरिनेट करें और पानी डालने से पहले 8–10 मिनट मसाले में अच्छी तरह कसें।'
          },
          {
            mistake: 'गरम मटन में ठंडा पानी डाल देना',
            fix: 'हमेशा गरम पानी (2.5 कटोरी) डालें ताकि मांस के रेशे सख़्त न पड़ें।'
          },
          {
            mistake: 'धीमी आँच की जगह तेज़ आँच पर उबालना',
            fix: 'ढककर धीमी आँच पर 45–55 मिनट पकाएँ ताकि मटन हड्डी छोड़ दे और शोरबा गाढ़ा बने।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'प्रेशर कुकर विधि',
            swap: '45–55 मिनट कड़ाही में पकाने के बदले',
            impact: 'भूनने के बाद मध्यम-धीमी आँच पर 4–5 सीटी लगाएँ और भाप अपने आप निकलने दें।'
          },
          {
            ingredient: 'सरसों का तेल',
            swap: 'घी या सामान्य तेल के बदले',
            impact: 'धुआँ उठने तक गरम कर ठंडा करें—देसी मटन जैसा गहरा स्वाद आएगा।'
          },
          {
            ingredient: 'ताज़ा कुटा खड़ा गरम मसाला',
            swap: 'गरम मसाला पाउडर न होने पर',
            impact: 'इलायची, लौंग और दालचीनी हल्का कूटकर तड़के में डालें।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: '1 महीना (एयरटाइट डिब्बे में)',
        storageNotes:
          'मटन करी का स्वाद अगले दिन और गहरा हो जाता है; ठंडा कर एयरटाइट डिब्बे में रखें।',
        reheatingSteps: [
          'गैस पर: 2 बड़े चम्मच पानी डालकर ढकें और धीमी आँच पर 6–8 मिनट अच्छी तरह गर्म करें।',
          'माइक्रोवेव में: ढककर 60-60 सेकंड गर्म करें और बीच में चलाएँ।'
        ]
      },
      servingSuggestions: {
        heading: 'मटन करी के साथ क्या परोसें',
        items: [
          { pairing: 'उबले बासमती चावल या जीरा राइस', why: 'धीमे पके मटन के खुशबूदार शोरबे के साथ बेहतरीन।' },
          { pairing: 'तंदूरी रोटी, खमीरी रोटी या भाखरी', why: 'गाढ़ी मसालेदार तरी के साथ शानदार लगती हैं।' },
          { pairing: 'कटे प्याज़, हरी मिर्च और नींबू', why: 'तीखापन और ताज़गी संतुलित करते हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'मटन सख़्त रह जाए', cause: 'कम देर पकना या ठंडा पानी', fix: 'थोड़ा गरम पानी डालकर ढकें और 15–20 मिनट धीमी आँच पर और पकाएँ।' },
          { problem: 'तरी बहुत पतली रहे', cause: 'पानी ज़्यादा या प्याज़ कम भुनना', fix: 'मटन निकालकर तरी को 5–6 मिनट बिना ढके उबालकर गाढ़ा करें।' },
          { problem: 'दही फटा हुआ दिखे', cause: 'तेज़ आँच पर बिना फेंटे डालना', fix: 'दही को पहले चिकना फेंटें और मध्यम आँच पर लगातार चलाते हुए कसें।' },
          { problem: 'प्याज़ की कच्ची मिठास लगे', cause: 'प्याज़ गहरा सुनहरा न भुनना', fix: 'टमाटर डालने से पहले प्याज़ को 10–12 मिनट गहरा भूरा भूनें।' },
          { problem: 'ऊपर बहुत तेल तैरता दिखे', cause: 'मटन की चर्बी पिघलना', fix: 'गैस बंद कर 5 मिनट बाद चम्मच से अतिरिक्त तेल निकाल दें।' }
        ]
      }
    }
  },

  'fish-curry': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for intact flaky fish, cooked-through gravy, odour control and safe storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Stirring the pan aggressively with a ladle after adding fish',
            fix: 'Gently swirl the pan by its handles or nudge pieces softly so the delicate fish fillets stay whole.'
          },
          {
            mistake: 'Dropping fish into raw, un-simmered masala',
            fix: 'Simmer the onion-tomato gravy with water for 4–5 minutes first so the fish only needs 6–8 minutes.'
          },
          {
            mistake: 'Overcooking fish on high rolling boil',
            fix: 'Simmer gently covered on low-medium heat just until the flesh turns opaque and flakes cleanly.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Rohu, katla, surmai, or pomfret',
            swap: 'Any firm white fish cut',
            impact: 'Bone-in steaks add sweeter stock; boneless cubes cook 1–2 minutes faster.'
          },
          {
            ingredient: 'Mustard oil (kachi ghani)',
            swap: 'Instead of neutral cooking oil',
            impact: 'Smoke briefly until pale before cooling slightly for authentic coastal/eastern punch.'
          },
          {
            ingredient: 'Lemon juice or tamarind splash',
            swap: 'If tomatoes lack tang',
            impact: 'Add 1 tsp lemon juice off the heat to brighten the fish gravy.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '1 day (24 hours)',
        freezerDays: 'Not recommended (cooked fish turns watery and flaky-dry)',
        storageNotes:
          'Fish curry is best fresh; refrigerate leftovers promptly in a sealed glass container.',
        reheatingSteps: [
          'Stovetop: warm gently in a wide pan on low flame for 3–4 minutes without boiling.',
          'Microwave: cover and heat in 30-second bursts to avoid rubbery texture.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Fish Curry',
        items: [
          { pairing: 'Hot steamed white rice', why: 'Classic pairing that lets the light onion-tomato gravy shine.' },
          { pairing: 'Sliced red onions, lime & green chilli', why: 'Adds sharp freshness beside the savoury curry.' },
          { pairing: 'Crisp roasted papad or simple aloo bhaja', why: 'Provides crunch alongside tender fish.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Fish pieces break in gravy', cause: 'Stirred with a spoon or boiled too hard', fix: 'Swirl pan by handles only and simmer gently on low-medium flame.' },
          { problem: 'Fishy odour lingers', cause: 'Skipped turmeric-salt rub or raw oil', fix: 'Rub fish with turmeric-salt for 10 minutes and finish with fresh coriander.' },
          { problem: 'Gravy tastes watery', cause: 'Did not simmer gravy before adding fish', fix: 'Carefully lift fish out, reduce gravy 3–4 minutes, then return fish.' },
          { problem: 'Fish feels dry or chalky', cause: 'Cooked past 8–10 minutes', fix: 'Turn off flame as soon as flesh turns opaque and rest covered 2 minutes.' },
          { problem: 'Mustard oil tastes harsh', cause: 'Oil not heated to smoking point first', fix: 'Heat mustard oil until smoking, cool 1 minute, then add cumin and onions.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'साबुत नरम मछली के टुकड़े, पकी हुई तरी, गंध नियंत्रण और सुरक्षित भंडारण के पाँच मुख्य नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'मछली डालने के बाद करछी से बार-बार चलाना',
            fix: 'चम्मच चलाने के बजाय पैन के हैंडल पकड़कर हल्का घुमाएँ ताकि मछली के टुकड़े न टूटें।'
          },
          {
            mistake: 'कच्ची या बिना उबली तरी में मछली डाल देना',
            fix: 'पहले पानी डालकर तरी को 4–5 मिनट उबाल लें ताकि मछली को केवल 6–8 मिनट पकाना पड़े।'
          },
          {
            mistake: 'तेज़ उबाल पर मछली को ज़्यादा पका देना',
            fix: 'ढककर धीमी-मध्यम आँच पर केवल तब तक पकाएँ जब तक टुकड़े अपारदर्शी और नरम न हो जाएँ।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'रोहू, कतला, सुरमई या पॉमफ्रेट',
            swap: 'किसी भी कड़े सफ़ेद मछली के टुकड़े',
            impact: 'हड्डी वाले टुकड़े तरी को अधिक स्वादिष्ट बनाते हैं; बोनलेस 1–2 मिनट जल्दी पकते हैं।'
          },
          {
            ingredient: 'सरसों का तेल',
            swap: 'सामान्य तेल के बदले',
            impact: 'धुआँ उठने तक गरम कर हल्का ठंडा करें—पारंपरिक तीखा स्वाद मिलेगा।'
          },
          {
            ingredient: 'नींबू का रस',
            swap: 'टमाटर कम खट्टे होने पर',
            impact: 'गैस बंद कर 1 छोटा चम्मच नींबू रस डालें—स्वाद खिल उठेगा।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '1 दिन (24 घंटे)',
        freezerDays: 'फ्रीज़ न करें (पकी मछली पानी छोड़ देती है)',
        storageNotes:
          'फिश करी ताज़ी ही सबसे अच्छी लगती है; बची करी को तुरंत काँच के एयरटाइट डिब्बे में फ्रिज में रखें।',
        reheatingSteps: [
          'गैस पर: चौड़े पैन में धीमी आँच पर बिना तेज़ उबाले 3–4 मिनट धीरे गर्म करें।',
          'माइक्रोवेव में: ढककर 30-30 सेकंड गर्म करें ताकि मछली सख़्त न हो।'
        ]
      },
      servingSuggestions: {
        heading: 'फिश करी के साथ क्या परोसें',
        items: [
          { pairing: 'गरमा-गरम उबले सफ़ेद चावल', why: 'हल्की प्याज़-टमाटर तरी के साथ सबसे पारंपरिक मेल।' },
          { pairing: 'कटा लाल प्याज़, नींबू और हरी मिर्च', why: 'हर निवाले में ताज़गी और तीखापन जोड़ते हैं।' },
          { pairing: 'भुना पापड़ या सादा आलू भाजा', why: 'नरम मछली के साथ कुरकुरापन देता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'मछली के टुकड़े टूट जाएँ', cause: 'चम्मच से चलाना या तेज़ उबाल', fix: 'पैन के हैंडल से हिलाएँ और धीमी-मध्यम आँच पर पकाएँ।' },
          { problem: 'कच्ची गंध आए', cause: 'हल्दी-नमक मैरिनेड छोड़ना', fix: 'मछली पर 10 मिनट हल्दी-नमक लगाएँ और अंत में हरा धनिया डालें।' },
          { problem: 'तरी बहुत पतली लगे', cause: 'मछली डालने से पहले तरी न उबालना', fix: 'मछली धीरे निकालकर तरी 3–4 मिनट उबालें, फिर वापस रखें।' },
          { problem: 'मछली रूखी या सख़्त लगे', cause: '10 मिनट से ज़्यादा पकना', fix: 'रंग बदलते ही गैस बंद करें और 2 मिनट ढककर रख दें।' },
          { problem: 'सरसों के तेल की कड़वाहट', cause: 'तेल धुआँ उठने तक गरम न होना', fix: 'सरसों का तेल धुआँ उठने तक गरम करें, हल्का ठंडा कर जीरा डालें।' }
        ]
      }
    }
  },

  'mysore-pak': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for porous soft texture, syrup timing, stage-by-stage ghee folding and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Skipping sifting or using high flame while cooking besan',
            fix: 'Sift the besan first and stir continuously on medium flame so zero lumps form and the flour never scorches.'
          },
          {
            mistake: 'Dumping all the ghee in at once',
            fix: 'Fold ghee in 2–3 stages so the mixture aerates into a frothy, porous honeycomb texture.'
          },
          {
            mistake: 'Waiting to grease the tray after cooking finishes',
            fix: 'Grease your wide shallow tray before starting the sugar syrup—hot Mysore Pak sets fast.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'A2 or cow ghee',
            swap: 'Instead of regular buffalo ghee',
            impact: 'Gives a rich golden hue and delicate nutty aroma.'
          },
          {
            ingredient: 'Half ghee + half neutral oil',
            swap: 'If looking for lighter texture',
            impact: 'Stays slightly softer once cooled while keeping clean flavour.'
          },
          {
            ingredient: 'Nutmeg pinch or rose water drop',
            swap: 'If out of cardamom powder',
            impact: 'Adds subtle festive sweetness without overpowering besan.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '14 days (in airtight box)',
        freezerDays: '1 month (wrapped tightly)',
        storageNotes:
          'Keeps 7–10 days at cool room temperature in an airtight tin; bring chilled pieces to room temperature before serving.',
        reheatingSteps: [
          'Room temperature: best enjoyed without heating once set.',
          'Microwave (optional): warm 1–2 pieces for 8–10 seconds for a melt-in-mouth feel.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Mysore Pak',
        items: [
          { pairing: 'South Indian filter coffee', why: 'Bitter-roasted coffee balances the sweet ghee richness.' },
          { pairing: 'Festive Diwali mithai platter', why: 'Pairs beautifully beside kaju katli and besan ladoo.' },
          { pairing: 'Salted cashew or mixture namkeen', why: 'Crisp savoury contrast after a rich sweet bite.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Mixture turns hard and brittle', cause: 'Sugar syrup over-boiled or cooked too long', fix: 'Stop as soon as mixture froths and pulls cleanly from pan sides.' },
          { problem: 'Raw besan taste remains', cause: 'Cooked under 8 minutes on too-low heat', fix: 'Stir steadily on medium heat 8–10 minutes until nutty and frothy.' },
          { problem: 'Pieces crumble when cutting', cause: 'Cut while piping hot or too cool', fix: 'Let set slightly to warm-firm, score lines, then finish cooling.' },
          { problem: 'Lumps in the pak', cause: 'Unsifted besan or slow stirring', fix: 'Sift besan twice and whisk briskly as soon as it meets syrup.' },
          { problem: 'Dense and greasy instead of porous', cause: 'Ghee added all at once', fix: 'Add ghee in 2–3 stages, letting each batch aerate before the next.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'जालीदार नरम बनावट, चाशनी का सही समय, चरणबद्ध घी मिलाने और भंडारण के पाँच मुख्य बिंदु।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'बिना छाने बेसन लेना या तेज़ आँच पर पकाना',
            fix: 'बेसन को पहले छान लें और मध्यम आँच पर लगातार चलाते हुए पकाएँ ताकि गांठें न पड़ें और तले में न लगे।'
          },
          {
            mistake: 'सारा घी एक साथ डाल देना',
            fix: 'घी को 2–3 बार में थोड़ा-थोड़ा डालें ताकि मिश्रण में हवा भरे और जालीदार बनावट बने।'
          },
          {
            mistake: 'पकने के बाद ट्रे चिकनी करने की तैयारी करना',
            fix: 'चाशनी शुरू करने से पहले ही ट्रे पर घी लगा लें—गरम मैसूर पाक बहुत जल्दी जमने लगता है।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'गाय का देसी घी',
            swap: 'सामान्य घी के बदले',
            impact: 'प्राकृतिक सुनहरा रंग और सौंधी खुशबू देता है।'
          },
          {
            ingredient: 'आधा घी + आधा सादा तेल',
            swap: 'हल्की बनावट के लिए',
            impact: 'ठंडा होने के बाद भी टुकड़े नरम बने रहते हैं।'
          },
          {
            ingredient: 'चुटकी भर जायफल या गुलाब जल',
            swap: 'इलायची पाउडर न होने पर',
            impact: 'मिठाई को हल्की पारंपरिक खुशबू देता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '14 दिन (एयरटाइट डिब्बे में)',
        freezerDays: '1 महीना (अच्छी तरह लपेटकर)',
        storageNotes:
          'ठंडी सूखी जगह पर एयरटाइट डिब्बे में 7–10 दिन ठीक रहता है; फ्रिज से निकालकर सामान्य तापमान पर परोसें।',
        reheatingSteps: [
          'सामान्य तापमान: सेट होने के बाद बिना गर्म किए ही स्वादिष्ट लगता है।',
          'माइक्रोवेव (वैकल्पिक): 1–2 टुकड़ों को 8–10 सेकंड हल्का गुनगुना करें।'
        ]
      },
      servingSuggestions: {
        heading: 'मैसूर पाक के साथ क्या परोसें',
        items: [
          { pairing: 'दक्षिण भारतीय फ़िल्टर कॉफ़ी', why: 'कड़क कॉफ़ी के साथ घी की मिठास का संतुलन लाजवाब लगता है।' },
          { pairing: 'दिवाली की मिठाई थाली', why: 'काजू कतली और बेसन लड्डू के साथ खूब जँचता है।' },
          { pairing: 'नमकीन काजू या मिक्सचर', why: 'मीठे के बाद हल्का नमकीन स्वाद संतुलन देता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'पाक सख़्त या कड़ा बन जाए', cause: 'चाशनी ज़्यादा पकना', fix: 'झागदार होकर कड़ाही के किनारे छोड़ते ही तुरंत ट्रे में निकाल लें।' },
          { problem: 'बेसन का कच्चा स्वाद आए', cause: '8 मिनट से कम पकना', fix: 'मध्यम आँच पर 8–10 मिनट लगातार चलाते हुए सौंधी खुशबू आने तक पकाएँ।' },
          { problem: 'काटते समय टुकड़े बिखरें', cause: 'बहुत गरम या बहुत ठंडा काटना', fix: 'हल्का गुनगुना सेट होने पर निशान लगाएँ, फिर ठंडा कर अलग करें।' },
          { problem: 'मिश्रण में गांठें रह जाएँ', cause: 'बिना छना बेसन या धीरे चलाना', fix: 'बेसन दो बार छानें और चाशनी में डालते ही तेज़ी से मिलाएँ।' },
          { problem: 'जाली न बने और घी अलग दिखे', cause: 'सारा घी एक बार में डालना', fix: 'घी 2–3 चरणों में डालकर हर बार झाग उठने तक चलाएँ।' }
        ]
      }
    }
  },

  'homemade-garam-masala': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for gentle dry-roasting, cool grinding, aroma retention and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Roasting whole spices on medium-high flame until they smoke',
            fix: 'Toast on the lowest flame for 6 minutes until warm and nutty—smoking burns volatile oils and turns the blend bitter.'
          },
          {
            mistake: 'Grinding spices while still hot from the pan',
            fix: 'Spread toasted spices on a plate for 3 minutes until completely cool so steam does not clump the powder.'
          },
          {
            mistake: 'Running the mixer continuously until the jar heats up',
            fix: 'Pulse in 2–3 short bursts so the blades stay cool and preserve delicate cardamom aroma.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Black cardamom (badi elaichi) + bay leaf',
            swap: 'Optional smoky depth',
            impact: 'Add 1 black cardamom pod or 1 bay leaf for richer meat and biryani curries.'
          },
          {
            ingredient: 'Mace (javitri) or nutmeg pinch',
            swap: 'Festive Mughlai touch',
            impact: 'Adds floral warmth to paneer makhani, korma, and festive pulao.'
          },
          {
            ingredient: 'Mortar and pestle',
            swap: 'Instead of an electric spice grinder',
            impact: 'Coarsely crushed spices work well for tadkas and slow-simmered dals.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 'Up to 6 months (sealed jar)',
        freezerDays: 'Up to 9 months (airtight pouch)',
        storageNotes:
          'Store in a cool, dark cupboard in an airtight glass jar for 3–4 months; keep away from stove steam.',
        reheatingSteps: [
          'Never reheat the ground powder directly in dry hot oil—it burns in seconds.',
          'Sprinkle 1/4–1/2 tsp into curries during the final 2 minutes of simmering.'
        ]
      },
      servingSuggestions: {
        heading: 'Where to Use Homemade Garam Masala',
        items: [
          { pairing: 'Everyday dals, rajma, and chole', why: 'A final pinch lifts the whole pot right before serving.' },
          { pairing: 'Paneer curries and dry aloo sabzis', why: 'Adds balanced warmth without overpowering tomatoes.' },
          { pairing: 'Biryani, pulao, and stuffed parathas', why: 'Floral cardamom-clove notes shine in rice and dough.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Blend tastes bitter', cause: 'Spices scorched while roasting', fix: 'Stir in 1/2 tsp extra ground coriander and fennel to soften the bite.' },
          { problem: 'Powder turns clumpy', cause: 'Ground while warm or damp jar', fix: 'Spread on dry paper for 10 minutes, then sift and store in a bone-dry jar.' },
          { problem: 'Aroma feels weak', cause: 'Old whole spices or long continuous grinding', fix: 'Use fresh whole spices and pulse briefly in small batches.' },
          { problem: 'Coarse cardamom husks remain', cause: 'Short pulsing left fibrous pods', fix: 'Sift through a fine mesh sieve and re-pulse only the coarse bits.' },
          { problem: 'Too pungent in light dals', cause: 'Added too much at the start', fix: 'Reduce to 1/4 tsp and add only in the last 2 minutes of cooking.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'धीमी भुनाई, ठंडा पीसने, खुशबू बनाए रखने और सुरक्षित भंडारण के पाँच व्यावहारिक नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'तेज़ आँच पर मसालों को धुआँ उठने तक भूनना',
            fix: 'सबसे धीमी आँच पर 6 मिनट हल्का गरम होने तक भूनें—ज़्यादा भूनने से मसाला कड़वा हो जाता है।'
          },
          {
            mistake: 'गरम मसालों को तुरंत मिक्सी में पीस देना',
            fix: 'प्लेट में फैलाकर 3 मिनट पूरी तरह ठंडा करें ताकि भाप से पाउडर में गांठें न पड़ें।'
          },
          {
            mistake: 'ग्राइंडर को लगातार चलाकर जार गरम कर देना',
            fix: '2–3 छोटे पल्स में चलाएँ ताकि ब्लेड ठंडे रहें और इलायची की खुशबू बनी रहे।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'बड़ी इलायची और तेजपत्ता',
            swap: 'गहरे धुआँदार स्वाद के लिए',
            impact: 'बिरयानी व मटन करी के लिए 1 बड़ी इलायची या 1 तेजपत्ता मिला सकते हैं।'
          },
          {
            ingredient: 'जावित्री या जायफल',
            swap: 'शाही मुगलई खुशबू के लिए',
            impact: 'पनीर मखनी और शाही पुलाव में हल्की मीठी सुगंध जोड़ता है।'
          },
          {
            ingredient: 'सिलबट्टा या खलबट्टा',
            swap: 'इलेक्ट्रिक ग्राइंडर के बदले',
            impact: 'दरदरा कुटा मसाला तड़के और धीमी दालों में बहुत अच्छा लगता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, उपयोग और शेल्फ़-लाइफ़',
        fridgeDays: '6 महीने तक (एयरटाइट जार में)',
        freezerDays: '9 महीने तक (सीलबंद पाउच में)',
        storageNotes:
          'धूप और चूल्हे की भाप से दूर सूखे, अंधेरे स्थान पर काँच के एयरटाइट जार में 3–4 महीने ताज़ा रहता है।',
        reheatingSteps: [
          'पिसे गरम मसाले को कभी सूखे तेज़ गरम तेल में न डालें—यह सेकंडों में जल जाता है।',
          'सब्ज़ी या करी पकने के अंतिम 2 मिनट में 1/4–1/2 छोटा चम्मच छिड़कें।'
        ]
      },
      servingSuggestions: {
        heading: 'घर के गरम मसाले का उपयोग कहाँ करें',
        items: [
          { pairing: 'दाल तड़का, राजमा और छोले', why: 'अंत में चुटकी भर डालने से स्वाद और खुशबू खिल उठती है।' },
          { pairing: 'पनीर की सब्ज़ी और सूखे आलू', why: 'बिना तीखेपन के संतुलित गर्माहट देता है।' },
          { pairing: 'बिरयानी, पुलाव और भरवाँ पराठे', why: 'इलायची और लौंग की खुशबू चावल व आटे में खूब जँचती है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'मसाला कड़वा लगे', cause: 'भुनाई ज़्यादा हो जाना', fix: '1/2 छोटा चम्मच अतिरिक्त भुना धनिया व सौंफ़ पाउडर मिलाएँ।' },
          { problem: 'पाउडर में गांठें बनें', cause: 'गरम पीसना या जार में नमी', fix: 'सूखे कागज़ पर 10 मिनट फैलाएँ, छानकर सूखे जार में रखें।' },
          { problem: 'खुशबू कम लगे', cause: 'पुराने साबुत मसाले', fix: 'ताज़े साबुत मसाले लेकर छोटे बैच में पल्स करें।' },
          { problem: 'इलायची के छिलके मोटे बचें', cause: 'कम पल्स चलना', fix: 'बारीक छलनी से छानकर मोटे हिस्से को दोबारा पीस लें।' },
          { problem: 'हल्की दाल में स्वाद तेज़ लगे', cause: 'शुरुआत में ज़्यादा डालना', fix: 'केवल 1/4 छोटा चम्मच अंत के 2 मिनट में डालें।' }
        ]
      }
    }
  },

  'veg-manchurian': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for crisp double-fried balls, moisture control, dry vs gravy coating and reheating.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Adding extra water when binding chopped cabbage and carrots',
            fix: 'Mix vegetables with besan and salt first—natural vegetable juice binds the dough without turning it wet.'
          },
          {
            mistake: 'Single-frying only or dropping balls into cool oil',
            fix: 'Fry 6 minutes on medium heat, drain, then double-fry 3 minutes on high heat for lasting crunch.'
          },
          {
            mistake: 'Simmering balls inside gravy long before serving',
            fix: 'Keep the cornflour gravy ready and toss in the crisp balls only right before plating.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Maida + cornflour (2:1)',
            swap: 'Instead of besan (gram flour)',
            impact: 'Gives a lighter, classic street-cart Indo-Chinese crust.'
          },
          {
            ingredient: 'Finely grated cauliflower or French beans',
            swap: 'Alongside cabbage and carrot',
            impact: 'Adds sweet crunch; squeeze out any excess water before shaping.'
          },
          {
            ingredient: 'Red chilli sauce or schezwan paste',
            swap: 'For extra spicy Manchurian',
            impact: 'Stir 1 tsp into the garlic-soy glaze to balance sweet tomato ketchup.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '2 days (unsauced fried balls)',
        freezerDays: '1 month (unsauced fried balls)',
        storageNotes:
          'Store crisp fried balls and sauce separately in airtight boxes; sauced Manchurian turns soft quickly.',
        reheatingSteps: [
          'Crisp balls: air-fry or bake at 190°C for 4–5 minutes, or flash-fry 45 seconds.',
          'Sauce: warm in a pan with 1–2 tbsp water, then toss hot balls just before serving.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Veg Manchurian',
        items: [
          { pairing: 'Indo-Chinese veg fried rice', why: 'Classic street-style pairing for gravy Manchurian.' },
          { pairing: 'Veg hakka noodles', why: 'Silky garlicky sauce coats stir-fried noodles cleanly.' },
          { pairing: 'Chilli-vinegar & spring onion greens', why: 'Adds sharp tang over dry Manchurian starters.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Mixture feels too wet to roll', cause: 'Salted cabbage released water', fix: 'Squeeze out excess moisture and fold in 1 tbsp extra besan or cornflour.' },
          { problem: 'Balls break in hot oil', cause: 'Loose binding or oil too cool', fix: 'Press balls firmly, test oil with a small crumb, and do not stir for 1 minute.' },
          { problem: 'Balls turn soggy in gravy', cause: 'Skipped second fry or boiled too long', fix: 'Double-fry until crisp and toss into hot gravy right before serving.' },
          { problem: 'Gravy turns lumpy', cause: 'Dry cornflour added to hot pan', fix: 'Whisk cornflour smoothly with cold water first, then pour while stirring.' },
          { problem: 'Centres stay raw outside dark', cause: 'First fry oil was smoking-hot', fix: 'Cook first fry 6 minutes on medium heat, then crisp on high heat.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'दो बार तलकर कुरकुरे बॉल्स, नमी नियंत्रण, ड्राई व ग्रेवी वर्ज़न और दोबारा गर्म करने के पाँच नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'पत्ता गोभी और गाजर बांधते समय ऊपर से पानी डालना',
            fix: 'पहले सब्ज़ियों को बेसन व नमक के साथ मसलें—सब्ज़ियों की प्राकृतिक नमी से ही बॉल्स बंध जाएँगे।'
          },
          {
            mistake: 'केवल एक बार तलना या ठंडे तेल में डालना',
            fix: 'मध्यम तेल में 6 मिनट तलकर निकालें, फिर तेज़ आँच पर 3 मिनट दोबारा तलें ताकि करारापन बना रहे।'
          },
          {
            mistake: 'परोसने से बहुत पहले बॉल्स को ग्रेवी में उबाल देना',
            fix: 'ग्रेवी तैयार रखें और परोसने से ठीक पहले कुरकुरे बॉल्स उसमें मिलाएँ।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'मैदा + कॉर्नफ्लोर (2:1)',
            swap: 'बेसन के बदले',
            impact: 'ठेले जैसा हल्का और अधिक कुरकुरा बाहरी आवरण बनता है।'
          },
          {
            ingredient: 'बारीक कसी फूलगोभी या बीन्स',
            swap: 'पत्ता गोभी व गाजर के साथ',
            impact: 'अतिरिक्त नमी निचोड़कर मिलाएँ—स्वाद और बढ़िया होगा।'
          },
          {
            ingredient: 'रेड चिली सॉस या शेज़वान सॉस',
            swap: 'तीखे स्वाद के लिए',
            impact: 'टोमैटो केचप की मिठास संतुलित करने के लिए 1 छोटा चम्मच डालें।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '2 दिन (बिना सॉस के बॉल्स)',
        freezerDays: '1 महीना (बिना सॉस के बॉल्स)',
        storageNotes:
          'तले हुए बॉल्स और सॉस को अलग-अलग एयरटाइट डिब्बों में रखें; सॉस में डूबे बॉल्स जल्दी नरम पड़ते हैं।',
        reheatingSteps: [
          'बॉल्स: एयर-फ्रायर या ओवन में 190°C पर 4–5 मिनट गरम करें, या 45 सेकंड तेज़ तेल में तलें।',
          'सॉस: पैन में 1–2 बड़े चम्मच पानी के साथ गरम करें और परोसते समय बॉल्स टॉस करें।'
        ]
      },
      servingSuggestions: {
        heading: 'वेज मंचूरियन के साथ क्या परोसें',
        items: [
          { pairing: 'इंडो-चाइनीज़ वेज फ्राइड राइस', why: 'ग्रेवी मंचूरियन के साथ सबसे लोकप्रिय संयोजन।' },
          { pairing: 'वेज हक्का नूडल्स', why: 'लहसुनी सॉस नूडल्स के साथ शानदार लगती है।' },
          { pairing: 'सिरके वाली मिर्च और हरा प्याज़', why: 'ड्राई मंचूरियन स्टार्टर में चटपटापन जोड़ता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'मिश्रण बहुत गीला हो जाए', cause: 'नमक से पत्ता गोभी ने पानी छोड़ा', fix: 'अतिरिक्त पानी निचोड़ें और 1 बड़ा चम्मच बेसन या कॉर्नफ्लोर मिलाएँ।' },
          { problem: 'तेल में बॉल्स टूट जाएँ', cause: 'ढीला मिश्रण या ठंडा तेल', fix: 'बॉल्स कसकर गोल करें और तेल में डालने के बाद 1 मिनट न चलाएँ।' },
          { problem: 'ग्रेवी में बॉल्स नरम पड़ें', cause: 'दोबारा न तलना या ज़्यादा उबालना', fix: 'दो बार कुरकुरा तलें और परोसने से ठीक पहले ग्रेवी में डालें।' },
          { problem: 'ग्रेवी में गांठें पड़ें', cause: 'सूखा कॉर्नफ्लोर गरम पैन में डालना', fix: 'ठंडे पानी में घोल बनाकर चलाते हुए धीरे डालें।' },
          { problem: 'बाहर से काला पर अंदर कच्चा', cause: 'पहली बार तेल बहुत तेज़ होना', fix: 'पहली बार मध्यम आँच पर 6 मिनट पकाएँ, फिर तेज़ आँच पर कुरकुरा करें।' }
        ]
      }
    }
  },

  'eggless-ice-cream-cake': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for stovetop eggless sponge, clean layering, freezing and neat slicing.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Spreading ice cream over a warm cake layer',
            fix: 'Cool the stovetop sponge completely for at least 6 minutes so the ice cream stays creamy instead of soaking in.'
          },
          {
            mistake: 'Cooking the batter on medium-high flame',
            fix: 'Keep the flame on its lowest setting with a tight lid for 10 minutes so the bottom never scorches.'
          },
          {
            mistake: 'Over-melting the ice cream before assembling',
            fix: 'Soften at room temperature for just 2 minutes until spreadable—never liquid.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Mango, chocolate, or butterscotch ice cream',
            swap: 'Instead of vanilla ice cream',
            impact: 'Pairs cleanly with the mild vanilla-besan sponge base.'
          },
          {
            ingredient: 'Whole wheat flour (atta)',
            swap: 'Instead of half the maida',
            impact: 'Add 1 tbsp extra milk for a soft, wholesome crumb.'
          },
          {
            ingredient: 'Eno fruit salt (1/2 tsp)',
            swap: 'Instead of baking soda',
            impact: 'Fold in gently right before pouring into the buttered pan.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Serving & Freezer Shelf Life',
        fridgeDays: 'Not recommended (ice cream will melt)',
        freezerDays: '5–7 days (wrapped tightly)',
        storageNotes:
          'Wrap the assembled cake tray tightly with cling wrap or foil to prevent freezer ice crystals.',
        reheatingSteps: [
          'Do not heat—remove from the freezer 3–4 minutes before slicing.',
          'Dip a sharp knife in warm water and wipe dry between every slice for clean edges.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Eggless Ice Cream Cake',
        items: [
          { pairing: 'Warm chocolate fudge or caramel drizzle', why: 'Melts slightly over the chilled vanilla ice cream layer.' },
          { pairing: 'Toasted chopped almonds or cashews', why: 'Adds crisp nutty crunch to every soft bite.' },
          { pairing: 'Fresh sliced strawberries or mango cubes', why: 'Brightens the rich dessert for summer birthdays.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Cake bottom burns in pan', cause: 'Flame too high or thin pan', fix: 'Place a flat tawa under the pan and cook on lowest flame.' },
          { problem: 'Ice cream melts into sponge', cause: 'Cake was still warm', fix: 'Cool sponge completely before layering, then freeze immediately.' },
          { problem: 'Sponge turns dense', cause: 'Over-mixed batter or expired baking soda', fix: 'Fold dry ingredients gently and check baking soda freshness.' },
          { problem: 'Cake cracks when slicing', cause: 'Frozen rock-hard', fix: 'Let stand 3–4 minutes at room temperature and use a warm wiped knife.' },
          { problem: 'Ice crystals form on top', cause: 'Uncovered in freezer', fix: 'Cover surface tightly with parchment and cling film before freezing.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'गैस पर नरम एगलेस स्पंज, साफ़ आइसक्रीम परत, जमाने और स्लाइस काटने के पाँच व्यावहारिक नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'गुनगुने या गरम केक पर ही आइसक्रीम फैला देना',
            fix: 'केक को कम से कम 6 मिनट पूरी तरह ठंडा होने दें वरना आइसक्रीम पिघलकर स्पंज में समा जाएगी।'
          },
          {
            mistake: 'मध्यम या तेज़ आँच पर केक पकाना',
            fix: 'कसकर ढक्कन लगाकर सबसे धीमी आँच पर 10 मिनट पकाएँ ताकि तला बिल्कुल न जले।'
          },
          {
            mistake: 'आइसक्रीम को बहुत ज़्यादा पिघला देना',
            fix: 'केवल 2 मिनट बाहर रखकर हल्का नरम करें ताकि आसानी से फैले, पानी जैसी न हो।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'चॉकलेट, मैंगो या बटरस्कॉच आइसक्रीम',
            swap: 'वनीला आइसक्रीम के बदले',
            impact: 'हल्के वनीला स्पंज के साथ हर फ़्लेवर खूब जँचता है।'
          },
          {
            ingredient: 'गेहूँ का आटा',
            swap: 'आधे मैदे के बदले',
            impact: 'बस 1 बड़ा चम्मच अतिरिक्त दूध मिलाएँ ताकि केक नरम रहे।'
          },
          {
            ingredient: 'ईनो फ्रूट सॉल्ट (1/2 छोटा चम्मच)',
            swap: 'बेकिंग सोडा के बदले',
            impact: 'पैन में डालने से ठीक पहले हल्के हाथ से मिलाएँ।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, परोसने का तरीका और शेल्फ़-लाइफ़',
        fridgeDays: 'फ्रिज में न रखें (आइसक्रीम पिघल जाएगी)',
        freezerDays: '5–7 दिन (कसकर ढककर)',
        storageNotes:
          'फ़्रीज़र में बर्फ़ की परत जमने से बचाने के लिए केक को फ़ॉयल या एयरटाइट ढक्कन से अच्छी तरह बंद रखें।',
        reheatingSteps: [
          'इसे गर्म नहीं किया जाता—काटने से 3–4 मिनट पहले फ़्रीज़र से बाहर निकालें।',
          'साफ़ स्लाइस के लिए तेज़ चाकू को गुनगुने पानी में डुबोकर पोंछें और फिर काटें।'
        ]
      },
      servingSuggestions: {
        heading: 'एगलेस आइसक्रीम केक के साथ क्या परोसें',
        items: [
          { pairing: 'गरम चॉकलेट सॉस या कैरामेल ड्रिज़ल', why: 'ठंडी आइसक्रीम के ऊपर शानदार स्वाद देता है।' },
          { pairing: 'भुने कटे बादाम या काजू', why: 'मुलायम केक में हल्का कुरकुरापन जोड़ते हैं।' },
          { pairing: 'ताज़ा कटे आम या स्ट्रॉबेरी', why: 'गर्मियों की पार्टी के लिए ताज़गी भरा मेल।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'केक नीचे से जल जाए', cause: 'आँच तेज़ या पतला पैन', fix: 'पैन के नीचे तवा रखकर सबसे धीमी आँच पर पकाएँ।' },
          { problem: 'आइसक्रीम स्पंज में बह जाए', cause: 'केक पूरी तरह ठंडा न होना', fix: 'केक ठंडा होने के बाद ही आइसक्रीम फैलाकर तुरंत फ़्रीज़ करें।' },
          { problem: 'स्पंज सख़्त बने', cause: 'घोल ज़्यादा फेंटना या पुराना सोडा', fix: 'सूखी सामग्री हल्के हाथ से मिलाएँ और ताज़ा बेकिंग सोडा लें।' },
          { problem: 'काटते समय केक टूटे', cause: 'बहुत ज़्यादा जमा होना', fix: '3–4 मिनट बाहर रखकर गुनगुने पोंछे हुए चाकू से काटें।' },
          { problem: 'ऊपर बर्फ़ के कण जमें', cause: 'खुला रखकर फ़्रीज़ करना', fix: 'अच्छी तरह क्लिंग रैप या एयरटाइट डिब्बे में बंद रखें।' }
        ]
      }
    }
  },

  'kashmiri-mutton-rogan-josh': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for deep crimson colour, curd emulsification, tender slow-braising and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Skipping the initial mutton searing step in ghee and oil',
            fix: 'Brown the mutton for 12 minutes first so juices lock inside and the final rogan turns deep and glossy.'
          },
          {
            mistake: 'Adding cold curd onto high heat',
            fix: 'Drop the flame to its lowest setting and whisk in room-temperature smooth curd over 4 minutes so it never splits.'
          },
          {
            mistake: 'Using spicy regular chilli powder instead of Kashmiri chilli',
            fix: 'Kashmiri red chilli powder gives iconic ruby-red colour with gentle warmth—do not substitute hot cayenne 1:1.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Paprika + mild red chilli (3:1)',
            swap: 'If out of Kashmiri chilli powder',
            impact: 'Recreates the vibrant crimson rogan without excessive heat.'
          },
          {
            ingredient: 'Pressure cooker finish',
            swap: 'Instead of 60 min slow pot simmer',
            impact: 'Cook 4–5 whistles on medium-low heat, then simmer uncovered 8 minutes to reduce.'
          },
          {
            ingredient: 'Asafoetida (hing) & dry ginger (saunth)',
            swap: 'Traditional Kashmiri pandit touch',
            impact: 'Use a pinch of hing and 1/2 tsp saunf/saunth if skipping onions.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: '1 month (in airtight portions)',
        storageNotes:
          'Rogan Josh matures overnight in the fridge; cool quickly and store in an airtight glass dish.',
        reheatingSteps: [
          'Stovetop: warm covered on low flame for 6–8 minutes with 2 tbsp water.',
          'Microwave: cover loosely and heat in 60-second intervals, stirring once.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Kashmiri Mutton Rogan Josh',
        items: [
          { pairing: 'Steamed basmati or saffron pulao', why: 'Long fragrant grains soak up the rich ruby rogan.' },
          { pairing: 'Crisp tandoori roti or butter naan', why: 'Sturdy breads pair with slow-braised mutton.' },
          { pairing: 'Mint-coriander raita & sliced onions', why: 'Cools the palate alongside fennel-spiced gravy.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Curd splits into grainy flecks', cause: 'Added on high heat or unwhisked', fix: 'Turn flame off, stir briskly, and simmer on lowest heat 5 minutes.' },
          { problem: 'Meat is still chewy after 60 mins', cause: 'Tough cut or fast boiling', fix: 'Add 1/4 cup hot water, seal lid tight, and simmer 15–20 minutes longer.' },
          { problem: 'Gravy looks brown instead of red', cause: 'Too little Kashmiri chilli or burnt onions', fix: 'Bloom 1 tsp Kashmiri chilli in 1 tsp warm ghee and swirl on top.' },
          { problem: 'Too much oil floating on top', cause: 'Natural fat rendered during braise', fix: 'Rest 8 minutes off heat and spoon off excess rogan if preferred.' },
          { problem: 'Gravy too thin', cause: 'Skipped final uncovered reduction', fix: 'Simmer uncovered for 8 minutes while stirring gently until glossy.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'सुर्ख लाल रंग, दही मिलाने की सही विधि, धीमी आँच पर पकाने और भंडारण के पाँच मुख्य नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'शुरुआत में मटन को घी-तेल में भूने बिना मसाले डालना',
            fix: 'पहले 12 मिनट मटन को अच्छी तरह सुनहरा भूनें ताकि रस भीतर रहे और रोगन चमकदार बने।'
          },
          {
            mistake: 'तेज़ आँच पर ठंडी दही डाल देना',
            fix: 'आँच सबसे धीमी करें और सामान्य तापमान की चिकनी फेंटी दही 4 मिनट चलाते हुए मिलाएँ।'
          },
          {
            mistake: 'कश्मीरी मिर्च की जगह तीखी लाल मिर्च बराबर डालना',
            fix: 'कश्मीरी लाल मिर्च कम तीखी होकर गहरा सुर्ख रंग देती है; तीखी मिर्च कम मात्रा में लें।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'मीठी पैप्रिका + हल्की लाल मिर्च (3:1)',
            swap: 'कश्मीरी मिर्च न होने पर',
            impact: 'ज़्यादा तीखेपन के बिना सुंदर लाल रंग मिल जाता है।'
          },
          {
            ingredient: 'प्रेशर कुकर विधि',
            swap: '60 मिनट धीमी कड़ाही के बदले',
            impact: 'मध्यम-धीमी आँच पर 4–5 सीटी लगाएँ, फिर 8 मिनट खुला पकाकर गाढ़ा करें।'
          },
          {
            ingredient: 'हींग और सोंठ (सूखी अदरक)',
            swap: 'पारंपरिक कश्मीरी अंदाज़ के लिए',
            impact: 'प्याज़ के बिना भी सौंफ़ व सोंठ से असली स्वाद आता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: '1 महीना (एयरटाइट डिब्बे में)',
        storageNotes:
          'रोगन जोश अगले दिन और स्वादिष्ट लगता है; ठंडा कर काँच के एयरटाइट डिब्बे में रखें।',
        reheatingSteps: [
          'गैस पर: 2 बड़े चम्मच पानी डालकर ढकें और धीमी आँच पर 6–8 मिनट गर्म करें।',
          'माइक्रोवेव में: ढीला ढककर 60-60 सेकंड गर्म करें और बीच में चलाएँ।'
        ]
      },
      servingSuggestions: {
        heading: 'कश्मीरी मटन रोगन जोश के साथ क्या परोसें',
        items: [
          { pairing: 'उबले बासमती चावल या केसरिया पुलाव', why: 'खुशबूदार चावल के साथ सुर्ख रोगन लाजवाब लगता है।' },
          { pairing: 'तंदूरी रोटी या बटर नान', why: 'धीमे पके मटन और गाढ़ी ग्रेवी के लिए बढ़िया।' },
          { pairing: 'पुदीना रायता और कटे प्याज़', why: 'मसालों की गर्माहट के साथ ठंडक देते हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'दही ग्रेवी में फट जाए', cause: 'तेज़ आँच या बिना फेंटे डालना', fix: 'गैस बंद कर तेज़ी से चलाएँ, फिर सबसे धीमी आँच पर 5 मिनट पकाएँ।' },
          { problem: '60 मिनट बाद भी मटन कड़ा रहे', cause: 'तेज़ उबाल या सख़्त टुकड़े', fix: '1/4 कप गरम पानी डालकर कसकर ढकें और 15–20 मिनट और पकाएँ।' },
          { problem: 'रंग लाल के बजाय भूरा दिखे', cause: 'प्याज़ ज़्यादा भुना या मिर्च कम', fix: '1 छोटे चम्मच गुनगुने घी में 1 छोटा चम्मच कश्मीरी मिर्च घोलकर ऊपर डालें।' },
          { problem: 'ऊपर बहुत ज़्यादा तेल दिखे', cause: 'मटन की चर्बी पिघलना', fix: 'गैस बंद कर 8 मिनट बाद अतिरिक्त रोगन चम्मच से अलग कर सकते हैं।' },
          { problem: 'ग्रेवी बहुत पतली रहे', cause: 'अंत में खुला न पकाना', fix: 'ढक्कन हटाकर 8 मिनट धीमी आँच पर गाढ़ा होने तक पकाएँ।' }
        ]
      }
    }
  },

  'easy-fish-curry': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for choosing tomato vs coconut base, gentle poaching, intact fillets and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Adding wet, un-wiped fish straight into the gravy',
            fix: 'Pat fish steaks dry with kitchen paper first so they hold their shape and do not water down the curry.'
          },
          {
            mistake: 'Boiling coconut milk violently or stirring fish with a spoon',
            fix: 'Simmer coconut base gently on low-medium heat and swirl the pan by its handles instead of stirring.'
          },
          {
            mistake: 'Overcooking delicate white fish past 8–10 minutes',
            fix: 'Poach covered just 8 minutes until opaque and flaky, then turn off heat and rest 3 minutes.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Firm white fish (surmai, rohu, pomfret, cod)',
            swap: 'Bone-in steaks or boneless fillets',
            impact: 'Boneless fillets cook in 6–7 minutes; bone-in steaks take 8–9 minutes.'
          },
          {
            ingredient: 'Tomato base OR coconut milk base',
            swap: 'Pick one or blend half-and-half',
            impact: 'Tomato gives tangy North-style gravy; coconut gives mellow coastal richness.'
          },
          {
            ingredient: 'Curry leaves & mustard seeds',
            swap: 'Optional coastal tempering',
            impact: 'Pop in 30 ml oil before onions when making the coconut milk version.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '1 day (24 hours)',
        freezerDays: 'Not recommended (poached fish turns watery)',
        storageNotes:
          'Enjoy fresh on the day it is cooked; refrigerate leftovers promptly in a sealed glass container.',
        reheatingSteps: [
          'Stovetop: warm gently in a wide pan on low heat for 3–4 minutes without boiling.',
          'Microwave: cover loosely and heat in 30-second bursts so fish stays tender.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Easy Fish Curry',
        items: [
          { pairing: 'Steamed white or brown rice', why: 'Absorbs both tangy tomato and creamy coconut sauces.' },
          { pairing: 'Neer dosa, appam, or soft rotis', why: 'Light breads pair effortlessly with coastal coconut curry.' },
          { pairing: 'Lime wedges & sliced red onions', why: 'Brightens the curry right at the table.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Fish breaks into flakes in gravy', cause: 'Stirred with a ladle or boiled hard', fix: 'Swirl pan gently by handles and poach on low heat.' },
          { problem: 'Coconut curry splits', cause: 'Boiled too fast after adding coconut milk', fix: 'Lower flame immediately and swirl gently off heat.' },
          { problem: 'Sauce feels watery', cause: 'Wet fish or short base simmer', fix: 'Lift fish onto a plate, simmer sauce 3 minutes, then return fish.' },
          { problem: 'Fish tastes bland', cause: 'Under-seasoned base or short rest', fix: 'Rest covered 3 minutes off heat and finish with lemon and coriander.' },
          { problem: 'Fish turns dry or rubbery', cause: 'Poached longer than 10 minutes', fix: 'Remove from heat as soon as flesh turns opaque.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'टमाटर व नारियल बेस चुनने, धीमी आँच पर पकाने, साबुत टुकड़ों और भंडारण के पाँच मुख्य नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'गीली मछली को बिना पोंछे सीधे तरी में डालना',
            fix: 'मछली के टुकड़ों को किचन पेपर से अच्छी तरह पोंछ लें ताकि तरी पतली न हो और टुकड़े साबुत रहें।'
          },
          {
            mistake: 'नारियल का दूध तेज़ उबालना या चम्मच से चलाना',
            fix: 'धीमी आँच पर उबालें और मछली डालने के बाद चम्मच की जगह पैन के हैंडल से हल्का हिलाएँ।'
          },
          {
            mistake: 'नरम सफ़ेद मछली को 10 मिनट से ज़्यादा पकाना',
            fix: 'ढककर केवल 8 मिनट धीमी आँच पर पकाएँ, फिर गैस बंद कर 3 मिनट ढका रहने दें।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'सुरमई, रोहू या पॉमफ्रेट',
            swap: 'बोनलेस या हड्डी वाले टुकड़े',
            impact: 'बोनलेस टुकड़े 6–7 मिनट और हड्डी वाले 8–9 मिनट में पक जाते हैं।'
          },
          {
            ingredient: 'टमाटर बेस या नारियल दूध बेस',
            swap: 'अपनी पसंद का एक चुनें',
            impact: 'टमाटर से चटपटा स्वाद और नारियल दूध से मलाईदार तटीय स्वाद मिलता है।'
          },
          {
            ingredient: 'राई और करी पत्ता',
            swap: 'तटीय तड़के के लिए',
            impact: 'नारियल दूध वाली करी बनाते समय प्याज़ से पहले तेल में चटकाएँ।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '1 दिन (24 घंटे)',
        freezerDays: 'फ्रीज़ न करें (मछली पानी छोड़ देती है)',
        storageNotes:
          'ताज़ी खाने में सबसे स्वादिष्ट लगती है; बची करी तुरंत काँच के एयरटाइट डिब्बे में फ्रिज में रखें।',
        reheatingSteps: [
          'गैस पर: चौड़े पैन में धीमी आँच पर बिना उबाले 3–4 मिनट धीरे गर्म करें।',
          'माइक्रोवेव में: ढककर 30-30 सेकंड गर्म करें ताकि मछली नरम रहे।'
        ]
      },
      servingSuggestions: {
        heading: 'आसान फिश करी के साथ क्या परोसें',
        items: [
          { pairing: 'गरमा-गरम उबले चावल', why: 'टमाटर और नारियल दोनों तरह की तरी के साथ लाजवाब।' },
          { pairing: 'नीर डोसा, अप्पम या नरम रोटी', why: 'तटीय नारियल करी के साथ हल्का और स्वादिष्ट मेल।' },
          { pairing: 'नींबू के टुकड़े और कटा लाल प्याज़', why: 'परोसते समय स्वाद में ताज़गी लाते हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'मछली तरी में टूट जाए', cause: 'चम्मच से चलाना या तेज़ उबाल', fix: 'पैन को हैंडल से हिलाएँ और धीमी आँच पर पकाएँ।' },
          { problem: 'नारियल की ग्रेवी फट जाए', cause: 'तेज़ आँच पर उबालना', fix: 'आँच तुरंत धीमी करें और गैस बंद कर हल्के से घुमाएँ।' },
          { problem: 'तरी पतली लगे', cause: 'गीली मछली या कम उबाल', fix: 'मछली निकालकर तरी 3 मिनट पकाएँ, फिर वापस रखें।' },
          { problem: 'स्वाद हल्का लगे', cause: 'कम नमक या रेस्ट न देना', fix: 'गैस बंद कर 3 मिनट ढकें, ऊपर से नींबू व धनिया डालें।' },
          { problem: 'मछली रूखी हो जाए', cause: '10 मिनट से ज़्यादा पकना', fix: 'मछली सफ़ेद-अपारदर्शी होते ही तुरंत गैस बंद कर दें।' }
        ]
      }
    }
  },

  'lucknowi-chicken-biryani': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for fragrant 70% par-boiled rice, tender chicken yakhni, dum sealing and reheating.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Boiling basmati rice past 70% before layering',
            fix: 'Drain the rice at 7 minutes while the grain still has a firm white core—it finishes steaming on dum.'
          },
          {
            mistake: 'Cooking dum directly over an open flame without a tawa',
            fix: 'Place a heavy iron tawa under the sealed pot on the lowest flame so the bottom layer never scorches.'
          },
          {
            mistake: 'Digging a spoon straight into the centre right after dum',
            fix: 'Rest the pot 10 minutes off the heat, then fluff gently from the side edge to keep long grains intact.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Boneless chicken thighs',
            swap: 'Instead of bone-in pieces',
            impact: 'Part-cook for 10–12 minutes instead of 15 so thighs stay juicy.'
          },
          {
            ingredient: 'Kewra water or rose water (1/2 tsp)',
            swap: 'Optional Awadhi perfume',
            impact: 'Sprinkle over the top rice layer with saffron milk for authentic Nawabi aroma.'
          },
          {
            ingredient: 'Turmeric pinch in warm milk',
            swap: 'If out of saffron strands',
            impact: 'Adds gentle golden colour while cardamom and ghee carry the aroma.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: '1 month (in airtight portions)',
        storageNotes:
          'Cool quickly and store in a sealed glass container; flavours deepen by day two.',
        reheatingSteps: [
          'Stovetop: sprinkle 1–2 tbsp water or milk, cover tightly, and warm on low flame for 6–8 minutes.',
          'Microwave: cover with a damp paper towel and heat in 60-second bursts.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Lucknowi Chicken Biryani',
        items: [
          { pairing: 'Boondi or cucumber raita', why: 'Cool spiced yogurt balances the aromatic ghee and rice.' },
          { pairing: 'Mirchi ka salan or shorba', why: 'Adds tangy peanut-sesame richness beside delicate biryani.' },
          { pairing: 'Pickled onion rings & lemon wedges', why: 'Cuts through richness with crisp acidity.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Rice turns mushy or broken', cause: 'Over-boiled or stirred roughly', fix: 'Boil only 70% and fluff gently from the edge after resting.' },
          { problem: 'Bottom layer burns on dum', cause: 'Direct flame or dry pot base', fix: 'Use a heavy tawa underneath and keep 2–3 tbsp gravy at the bottom.' },
          { problem: 'Rice tastes under-seasoned', cause: 'Boiling water lacked enough salt', fix: 'Salt the rice boiling water generously—it should taste like mild seawater.' },
          { problem: 'Chicken stays tough', cause: 'Skipped curd marinade or short dum', fix: 'Marinate at least 20 minutes and part-cook 15 minutes before layering.' },
          { problem: 'Steam escapes during dum', cause: 'Loose lid', fix: 'Seal rim with foil or kneaded dough and weigh the lid down.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        '70% उबले खिले चावल, नरम चिकन यख़नी, दम लगाने और दोबारा गर्म करने के पाँच व्यावहारिक नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'परत लगाने से पहले चावल को 70% से ज़्यादा उबाल देना',
            fix: 'चावल को 7 मिनट में हल्की कनी रहते ही छान लें—बाकी भाप में दम पर पक जाएगा।'
          },
          {
            mistake: 'सीधे तेज़ आँच पर बिना तवे के दम लगाना',
            fix: 'हांडी के नीचे भारी तवा रखकर सबसे धीमी आँच पर दम दें ताकि तला बिल्कुल न जले।'
          },
          {
            mistake: 'दम के तुरंत बाद बीच में करछी चला देना',
            fix: 'गैस बंद कर 10 मिनट ढका रहने दें, फिर किनारे से हल्के हाथ से परोसें।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'बोनलेस चिकन थाई',
            swap: 'हड्डी वाले चिकन के बदले',
            impact: '15 की जगह 10–12 मिनट अधपका करें ताकि टुकड़े रसीले रहें।'
          },
          {
            ingredient: 'केवड़ा जल या गुलाब जल (1/2 छोटा चम्मच)',
            swap: 'नवाबी खुशबू के लिए',
            impact: 'केसरिया दूध के साथ ऊपर की परत पर छिड़कें।'
          },
          {
            ingredient: 'गुनगुने दूध में चुटकी भर हल्दी',
            swap: 'केसर न होने पर',
            impact: 'हल्का सुनहरा रंग मिलता है और इलायची-घी से खुशबू आती है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: '1 महीना (एयरटाइट डिब्बे में)',
        storageNotes:
          'ठंडा होते ही काँच के एयरटाइट डिब्बे में रखें; अगले दिन खुशबू और गहरी हो जाती है।',
        reheatingSteps: [
          'गैस पर: 1–2 बड़े चम्मच पानी या दूध छिड़ककर कसकर ढकें और धीमी आँच पर 6–8 मिनट गर्म करें।',
          'माइक्रोवेव में: गीले टिश्यू पेपर से ढककर 60-60 सेकंड गर्म करें।'
        ]
      },
      servingSuggestions: {
        heading: 'लखनवी चिकन बिरयानी के साथ क्या परोसें',
        items: [
          { pairing: 'बूंदी या खीरे का रायता', why: 'ठंडा दही घी और मसालेदार चावल के साथ बेहतरीन लगता है।' },
          { pairing: 'मिर्च का सालन या शोरबा', why: 'हल्की अवधी बिरयानी के साथ चटपटा स्वाद जोड़ता है।' },
          { pairing: 'सिरके वाला प्याज़ और नींबू', why: 'हर निवाले में ताज़गी लाता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'चावल टूटें या चिपकें', cause: 'ज़्यादा उबलना या ज़ोर से चलाना', fix: 'केवल 70% उबालें और दम के 10 मिनट बाद किनारे से निकालें।' },
          { problem: 'तले में बिरयानी जले', cause: 'तवा न रखना या ग्रेवी कम होना', fix: 'नीचे भारी तवा रखें और तले में 2–3 बड़े चम्मच ग्रेवी ज़रूर रखें।' },
          { problem: 'चावल फीके लगें', cause: 'उबलते पानी में नमक कम होना', fix: 'चावल उबालते समय पानी में पर्याप्त नमक डालें।' },
          { problem: 'चिकन सख़्त रह जाए', cause: 'दही मैरिनेशन छोड़ना', fix: '20 मिनट मैरिनेट कर 15 मिनट अधपका करके ही परत लगाएँ।' },
          { problem: 'दम की भाप बाहर निकले', cause: 'ढक्कन ढीला होना', fix: 'किनारों को फ़ॉयल या आटे से सील कर ऊपर भारी बर्तन रखें।' }
        ]
      }
    }
  },

  'malai-barfi': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for snowy-white milk reduction, sugar timing, firm setting and clean slicing.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Adding sugar right at the start while milk is still thin',
            fix: 'Reduce the milk for 25 minutes first—early sugar caramelises and turns the barfi brown instead of ivory-white.'
          },
          {
            mistake: 'Using a thin-bottomed pan or neglecting to scrape the sides',
            fix: 'Use a wide heavy kadhai and scrape dried malai back into the milk continuously so nothing scorches.'
          },
          {
            mistake: 'Cutting the barfi before it has cooled and set completely',
            fix: 'Let the tray rest 1–2 hours until firm so every square holds clean, sharp edges.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Full-fat cow milk + 2 tbsp milk powder',
            swap: 'If buffalo milk is unavailable',
            impact: 'Restores thick, creamy body and cuts reduction time by 5 minutes.'
          },
          {
            ingredient: 'Slivered almonds or rose petals',
            swap: 'Instead of pistachios',
            impact: 'Gives a festive garnish with gentle crunch.'
          },
          {
            ingredient: 'Kewra or rose water (1/4 tsp)',
            swap: 'Optional floral note',
            impact: 'Pairs cleanly with green cardamom for mithai-shop aroma.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Serving & Fridge/Freezer Shelf Life',
        fridgeDays: '5–7 days (airtight box)',
        freezerDays: '1 month (wrapped tightly)',
        storageNotes:
          'Because malai barfi is fresh milk-based, always refrigerate after setting.',
        reheatingSteps: [
          'Do not reheat—take chilled pieces out of the fridge 10 minutes before serving.',
          'Bring to cool room temperature for the softest, melt-in-mouth texture.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Malai Barfi',
        items: [
          { pairing: 'Festive Diwali or Rakhi mithai platter', why: 'Snowy white squares contrast beside besan ladoo and kaju katli.' },
          { pairing: 'Salted roasted cashews or namkeen', why: 'Crisp savoury bite balances sweet dairy richness.' },
          { pairing: 'Hot masala chai', why: 'Cardamom-scented barfi pairs naturally with spiced tea.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Barfi turns brown instead of white', cause: 'Sugar added too early or high flame', fix: 'Reduce milk first on medium heat, then add sugar at the end.' },
          { problem: 'Mixture does not set firmly', cause: 'Under-cooked after adding sugar', fix: 'Return to pan and cook 3–4 minutes until it leaves the sides cleanly.' },
          { problem: 'Burnt flecks at the bottom', cause: 'Thin pan or infrequent stirring', fix: 'Use a heavy kadhai and scrape the bottom with a flat spatula.' },
          { problem: 'Barfi turns chewy or hard', cause: 'Over-reduced past soft-ball stage', fix: 'Warm gently with 2 tbsp milk and re-set in the tray.' },
          { problem: 'Pieces stick to the tray', cause: 'Skipped greasing or cut too warm', fix: 'Grease tray with ghee or line with parchment and chill 1–2 hours.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'सफ़ेद रंग बनाए रखने, चीनी डालने के सही समय, बर्फी जमाने और साफ़ काटने के पाँच व्यावहारिक नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'दूध गाढ़ा होने से पहले ही शुरुआत में चीनी डाल देना',
            fix: 'पहले दूध को 25 मिनट गाढ़ा करें—जल्दी चीनी डालने से बर्फी सफ़ेद की जगह भूरी पड़ जाती है।'
          },
          {
            mistake: 'पतले तले की कड़ाही लेना या किनारों की मलाई न खुरचना',
            fix: 'चौड़ी भारी कड़ाही में लगातार चलाते हुए किनारों की मलाई दूध में मिलाते रहें।'
          },
          {
            mistake: 'पूरी तरह सेट होने से पहले ही बर्फी काट देना',
            fix: 'ट्रे को 1–2 घंटे ठंडा होकर सेट होने दें ताकि चौकोर टुकड़े साफ़ निकलें।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'गाय का दूध + 2 बड़े चम्मच मिल्क पाउडर',
            swap: 'भैंस का फ़ुल क्रीम दूध न मिलने पर',
            impact: 'गाढ़ापन बढ़ता है और पकाने का समय भी थोड़ा बचता है।'
          },
          {
            ingredient: 'कटे बादाम या सूखी गुलाब की पंखुड़ियाँ',
            swap: 'पिस्ता के बदले',
            impact: 'त्योहार के लिए सुंदर और स्वादिष्ट सजावट देता है।'
          },
          {
            ingredient: 'गुलाब जल या केवड़ा (1/4 छोटा चम्मच)',
            swap: 'हल्की मिठाई खुशबू के लिए',
            impact: 'इलायची के साथ हलवाई जैसा स्वाद लाता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, परोसने का तरीका और शेल्फ़-लाइफ़',
        fridgeDays: '5–7 दिन (एयरटाइट डिब्बे में)',
        freezerDays: '1 महीना (अच्छी तरह बंद करके)',
        storageNotes:
          'ताज़े दूध की मिठाई होने के कारण सेट होने के बाद इसे हमेशा फ्रिज में रखें।',
        reheatingSteps: [
          'इसे गर्म नहीं किया जाता—परोसने से 10 मिनट पहले फ्रिज से बाहर निकाल लें।',
          'सामान्य तापमान पर आने पर बर्फी फिर से नरम और मलाईदार हो जाती है।'
        ]
      },
      servingSuggestions: {
        heading: 'मलाई बर्फी के साथ क्या परोसें',
        items: [
          { pairing: 'दिवाली या राखी की मिठाई थाली', why: 'बेसन लड्डू और काजू कतली के साथ सफ़ेद बर्फी खूब जँचती है।' },
          { pairing: 'भुने नमकीन काजू या नमकीन', why: 'मीठे स्वाद के साथ हल्का नमकीन संतुलन देता है।' },
          { pairing: 'गरमा-गरम मसाला चाय', why: 'इलायची वाली मलाई बर्फी चाय के साथ लाजवाब लगती है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'बर्फी सफ़ेद के बजाय भूरी दिखे', cause: 'चीनी जल्दी डालना या तेज़ आँच', fix: 'दूध गाढ़ा होने के बाद ही मध्यम आँच पर चीनी मिलाएँ।' },
          { problem: 'बर्फी ठीक से जमे नहीं', cause: 'चीनी के बाद कम पकाना', fix: 'कड़ाही में वापस डालकर किनारे छोड़ने तक 3–4 मिनट और पकाएँ।' },
          { problem: 'तले में जले कण आएँ', cause: 'पतली कड़ाही या न चलाना', fix: 'भारी कड़ाही में चपटे कलछी से तला खुरचते हुए चलाएँ।' },
          { problem: 'बर्फी खिंची या सख़्त बने', cause: 'ज़रूरत से ज़्यादा पक जाना', fix: '2 बड़े चम्मच दूध डालकर धीमी आँच पर गर्म करें और फिर जमाएँ।' },
          { problem: 'टुकड़े ट्रे में चिपकें', cause: 'घी कम लगना या गरम काटना', fix: 'ट्रे में घी या बटर पेपर लगाएँ और 1–2 घंटे ठंडा होने दें।' }
        ]
      }
    }
  },

  'karela-sabzi': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for taming bitterness, caramelised onion balance, pan-frying and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Cooking karela immediately without salting and resting',
            fix: 'Rub sliced karela with 1 tbsp salt for 20 minutes and squeeze gently to remove bitter green juice.'
          },
          {
            mistake: 'Covering the pan tightly while pan-frying karela',
            fix: 'Fry open on medium heat for 12–15 minutes so moisture evaporates and edges turn crisp-tender.'
          },
          {
            mistake: 'Skipping amchur or adding it before karela is cooked',
            fix: 'Add amchur, garam masala, and optional jaggery at the end—tang and a touch of sweet balance bitterness.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Lemon juice (1 tsp) or raw mango grated',
            swap: 'Instead of amchur powder',
            impact: 'Brings the same bright tang; stir in lemon juice off the heat.'
          },
          {
            ingredient: 'Fennel powder (1/2 tsp)',
            swap: 'Optional stuffed-karela aroma',
            impact: 'Adds sweet anise warmth that pairs wonderfully with bitter gourd.'
          },
          {
            ingredient: '1/2 tsp sugar or dry dates',
            swap: 'Instead of jaggery',
            impact: 'Softens sharp bitterness without making the sabzi sweet.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '4–5 days',
        freezerDays: 'Not recommended (onions turn soft)',
        storageNotes:
          'Low-moisture karela sabzi keeps well in an airtight box in the fridge and travels great for tiffins.',
        reheatingSteps: [
          'Stovetop: warm in a dry pan on low-medium heat for 2–3 minutes.',
          'Microwave: heat uncovered 30–40 seconds so slices stay crisp-edged.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Karela Sabzi',
        items: [
          { pairing: 'Yellow dal tadka & phulkas', why: 'Classic comforting North Indian everyday thali.' },
          { pairing: 'Plain dahi or boondi raita', why: 'Cool yogurt softens the bold spiced bitterness.' },
          { pairing: 'Besan chilla or ajwain paratha', why: 'Crisp breads pair well with dry onion-karela masala.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Sabzi still tastes too bitter', cause: 'Short salt rest or skipped amchur', fix: 'Stir in 1/2 tsp extra amchur and 1/2 tsp jaggery, then simmer 2 minutes.' },
          { problem: 'Karela turns soggy', cause: 'Steamed with lid on or high moisture', fix: 'Squeeze salted slices dry first and fry uncovered.' },
          { problem: 'Sabzi turns too salty', cause: 'Salt from resting not rinsed/squeezed out', fix: 'Rinse salted karela briefly, squeeze well, and skip extra salt at the end.' },
          { problem: 'Onions burn before karela cooks', cause: 'Onions fried together too early', fix: 'Pan-fry karela 12–15 minutes first, then sauté onions separately or alongside.' },
          { problem: 'Slices remain tough', cause: 'Thick cuts or under-fried', fix: 'Slice evenly 3–4 mm thick and pan-fry until edges golden.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'कड़वाहट कम करने, प्याज़-अमचूर के संतुलन, सही भुनाई और भंडारण के पाँच व्यावहारिक नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'बिना नमक लगाकर रखे सीधे करेला पका देना',
            fix: 'कटे करेले पर 1 बड़ा चम्मच नमक लगाकर 20 मिनट रखें और हल्का निचोड़कर कड़वा रस निकालें।'
          },
          {
            mistake: 'भूनते समय कड़ाही को ढक्कन से ढक देना',
            fix: 'बिना ढके मध्यम आँच पर 12–15 मिनट भूनें ताकि नमी सूख जाए और किनारे कुरकुरे बनें।'
          },
          {
            mistake: 'अमचूर छोड़ देना या बहुत पहले डाल देना',
            fix: 'अंत में अमचूर, गरम मसाला और वैकल्पिक गुड़ मिलाएँ—खट्टा-मीठा स्वाद कड़वाहट संतुलित करता है।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'नींबू का रस (1 छोटा चम्मच) या कसी कच्ची कैरी',
            swap: 'अमचूर पाउडर के बदले',
            impact: 'समान खटास मिलती है; नींबू रस गैस बंद कर मिलाएँ।'
          },
          {
            ingredient: 'सौंफ़ पाउडर (1/2 छोटा चम्मच)',
            swap: 'भरवाँ करेले जैसी खुशबू के लिए',
            impact: 'हल्की मीठी खुशबू करेले के साथ बहुत अच्छी लगती है।'
          },
          {
            ingredient: '1/2 छोटा चम्मच चीनी',
            swap: 'गुड़ के बदले',
            impact: 'सब्ज़ी को मीठा किए बिना तीखी कड़वाहट नरम करती है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '4–5 दिन',
        freezerDays: 'फ्रीज़ न करें (प्याज़ नरम पड़ जाता है)',
        storageNotes:
          'कम नमी के कारण करेला सब्ज़ी फ्रिज में एयरटाइट डिब्बे में कई दिन ताज़ा रहती है और टिफ़िन के लिए बढ़िया है।',
        reheatingSteps: [
          'गैस पर: सूखे पैन में धीमी-मध्यम आँच पर 2–3 मिनट गर्म करें।',
          'माइक्रोवेव में: बिना ढके 30–40 सेकंड गर्म करें ताकि नरम न पड़े।'
        ]
      },
      servingSuggestions: {
        heading: 'करेला सब्ज़ी के साथ क्या परोसें',
        items: [
          { pairing: 'पीली दाल तड़का और फुल्के', why: 'रोज़ाना की सबसे संतुलित उत्तर भारतीय थाली।' },
          { pairing: 'ताज़ा दही या बूंदी रायता', why: 'ठंडा दही करेले की कड़वाहट को शांत करता है।' },
          { pairing: 'बेसन चीला या अजवाइन पराठा', why: 'सूखी प्याज़-करेला सब्ज़ी के साथ शानदार मेल।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'सब्ज़ी ज़्यादा कड़वी लगे', cause: 'नमक कम समय रखा या अमचूर कम', fix: '1/2 छोटा चम्मच अमचूर और थोड़ा गुड़ मिलाकर 2 मिनट पकाएँ।' },
          { problem: 'करेला गीला व नरम रहे', cause: 'ढककर पकाना या न निचोड़ना', fix: 'नमक लगे करेले निचोड़ें और खुला रखकर भूनें।' },
          { problem: 'नमक ज़्यादा हो जाए', cause: 'नमक लगाकर धोया न जाना', fix: 'नमक रखने के बाद हल्का धोकर निचोड़ें और ऊपर से नमक न डालें।' },
          { problem: 'प्याज़ जल्दी जल जाए', cause: 'करेले से पहले प्याज़ डालना', fix: 'पहले करेला 12–15 मिनट भूनें, फिर प्याज़-मसाला भूनकर मिलाएँ।' },
          { problem: 'टुकड़े कड़े रह जाएँ', cause: 'मोटे कटे होना', fix: '3–4 मिमी के एक बराबर पतले टुकड़े काटकर भूनें।' }
        ]
      }
    }
  },

  'karela-fry': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for crisp spiced rings, debittering, oil control and tiffin storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Skipping the 20-minute salt rest and palm squeeze',
            fix: 'Salting for 20 minutes draws out bitter liquid; squeezing gently keeps the thin rings crisp rather than soggy.'
          },
          {
            mistake: 'Overcrowding the skillet or turning heat too high',
            fix: 'Spread karela rings in a wide skillet on medium-low heat for 10 minutes so they crisp evenly without charring.'
          },
          {
            mistake: 'Adding amchur or lemon juice too early',
            fix: 'Acid slows softening—stir in amchur (or lemon juice) and garam masala only after the rings are crisp.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Besan (1 tbsp roasted)',
            swap: 'Optional crunchy coating',
            impact: 'Sprinkle in the last 2 minutes for crispy besan-coated karela rings.'
          },
          {
            ingredient: 'Mustard oil',
            swap: 'Instead of neutral oil',
            impact: 'Adds traditional North Indian punch to dry pan-fried karela.'
          },
          {
            ingredient: 'Chaat masala (1/2 tsp)',
            swap: 'Instead of amchur',
            impact: 'Gives tangy street-style zip; skip extra table salt if using chaat masala.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '5 days',
        freezerDays: 'Not recommended',
        storageNotes:
          'Dry pan-fried karela keeps exceptionally well in an airtight box for up to 5 days.',
        reheatingSteps: [
          'Stovetop: toast in a dry skillet on low flame for 2 minutes to bring back crispness.',
          'Air fryer: warm at 170°C for 2–3 minutes for ultra-crisp edges.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Karela Fry',
        items: [
          { pairing: 'Steamed rice & Punjabi kadhi', why: 'Crisp bitter-tangy rings balance creamy sour kadhi.' },
          { pairing: 'Dal-chawal & mango pickle', why: 'Adds crunch to soft everyday dal and rice.' },
          { pairing: 'Plain parathas & curd', why: 'Clean, fuss-free travel or office tiffin meal.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Rings turn limp after cooling', cause: 'Too much moisture left in slices', fix: 'Squeeze well after salting and pat dry on a clean towel before frying.' },
          { problem: 'Too salty', cause: 'Extra salt added after salting step', fix: 'Rinse squeezed slices briefly and pat dry before pan-frying.' },
          { problem: 'Spices burn in pan', cause: 'High flame on dry rings', fix: 'Keep heat medium-low and add spices after karela is half-cooked.' },
          { problem: 'Rings taste very bitter', cause: 'Seeds left intact in mature karela', fix: 'Scoop out hard mature seeds before salting and finish with amchur.' },
          { problem: 'Uneven browning', cause: 'Overlapping slices in small pan', fix: 'Use a wide skillet and toss every 2 minutes.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'कुरकुरे मसालेदार छल्ले, कड़वाहट हटाने, तेल नियंत्रण और टिफ़िन भंडारण के पाँच व्यावहारिक नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: '20 मिनट नमक लगाकर निचोड़ने का चरण छोड़ देना',
            fix: 'नमक कड़वा रस बाहर निकालता है; हल्का निचोड़ने से छल्ले गीले नहीं होते और कुरकुरे सिकते हैं।'
          },
          {
            mistake: 'छोटे पैन में भरकर या तेज़ आँच पर तलना',
            fix: 'चौड़े पैन में मध्यम-धीमी आँच पर 10 मिनट पकाएँ ताकि बिना जले बराबर कुरकुरे बनें।'
          },
          {
            mistake: 'अमचूर या नींबू रस शुरुआत में ही डाल देना',
            fix: 'खटास से करेला देर से पकता है—छल्ले कुरकुरे होने के बाद ही अमचूर व गरम मसाला मिलाएँ।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: '1 बड़ा चम्मच बेसन',
            swap: 'अतिरिक्त कुरकुरेपन के लिए',
            impact: 'पकने के अंतिम 2 मिनट में छिड़कें—बेसन वाले कुरकुरे छल्ले बनेंगे।'
          },
          {
            ingredient: 'सरसों का तेल',
            swap: 'सामान्य तेल के बदले',
            impact: 'सूखे करेले को पारंपरिक पंजाबी सोंधा स्वाद देता है।'
          },
          {
            ingredient: 'चाट मसाला (1/2 छोटा चम्मच)',
            swap: 'अमचूर के बदले',
            impact: 'चटपटा स्वाद देता है; ऊपर से अतिरिक्त नमक कम डालें।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '5 दिन',
        freezerDays: 'फ्रीज़ न करें',
        storageNotes:
          'सूखा तला करेला एयरटाइट डिब्बे में फ्रिज में 5 दिन तक ताज़ा और स्वादिष्ट रहता है।',
        reheatingSteps: [
          'गैस पर: सूखे तवे पर धीमी आँच पर 2 मिनट सेकें—फिर से कुरकुरा हो जाएगा।',
          'एयर-फ्रायर में: 170°C पर 2–3 मिनट गरम करें।'
        ]
      },
      servingSuggestions: {
        heading: 'करेला फ़्राई के साथ क्या परोसें',
        items: [
          { pairing: 'पंजाबी कढ़ी और उबले चावल', why: 'खट्टी कढ़ी के साथ कुरकुरे करेले का स्वाद कमाल लगता है।' },
          { pairing: 'दाल-चावल और आम का अचार', why: 'नरम दाल-चावल में करारापन जोड़ता है।' },
          { pairing: 'सादा पराठा और दही', why: 'सफ़र और टिफ़िन के लिए सबसे आसान व टिकाऊ भोजन।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'ठंडा होने पर छल्ले नरम पड़ें', cause: 'टुकड़ों में नमी रह जाना', fix: 'निचोड़ने के बाद किचन टॉवल से थपथपाकर सुखाएँ और खुला भूनें।' },
          { problem: 'नमक ज़्यादा लगे', cause: 'दो बार नमक पड़ जाना', fix: 'निचोड़े छल्लों को हल्का पानी से धोकर पोंछ लें और ऊपर नमक न डालें।' },
          { problem: 'मसाले तले में जलें', cause: 'तेज़ आँच पर सूखे मसाले', fix: 'मध्यम-धीमी आँच रखें और करेला आधा पकने पर मसाले डालें।' },
          { problem: 'बहुत कड़वा लगे', cause: 'पके सख़्त बीज न निकालना', fix: 'नमक लगाने से पहले सख़्त बीज निकाल दें और अंत में अमचूर डालें।' },
          { problem: 'कहीं कच्चा कहीं काला', cause: 'छोटे पैन में भीड़भाड़', fix: 'चौड़े तवे पर फैलाएँ और हर 2 मिनट में पलटें।' }
        ]
      }
    }
  },

  'chickpea-falafel-balls': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for raw-soaked chickpeas, coarse grinding, pan/air-fryer/oven cooking and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Using boiled or canned chickpeas instead of raw soaked chickpeas',
            fix: 'Soak dried kabuli chana 8–12 hours and grind raw—cooked chickpeas turn mushy and disintegrate in oil.'
          },
          {
            mistake: 'Grinding the mixture into a smooth wet paste',
            fix: 'Pulse in short bursts until coarse like wet sand so air pockets form and falafel cooks light and crisp.'
          },
          {
            mistake: 'Skipping the 15-minute resting time before shaping',
            fix: 'Resting lets the spices hydrate and baking soda activate for a fluffy interior.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Whole wheat flour or oat flour',
            swap: 'Instead of besan (gram flour)',
            impact: 'Binds wet onion moisture cleanly with a neutral nutty finish.'
          },
          {
            ingredient: 'Fresh mint leaves (10 g)',
            swap: 'Instead of parsley',
            impact: 'Adds refreshing green colour and cool herbal lift.'
          },
          {
            ingredient: 'Sesame seeds (1 tbsp)',
            swap: 'Optional outer crunch',
            impact: 'Fold into the mixture or press lightly onto patties before air-frying.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days (cooked) / 2 days (raw mix)',
        freezerDays: '1 month (shaped uncooked balls)',
        storageNotes:
          'Freeze uncooked falafel balls on a tray first, then bag them; cook straight from frozen with 2–3 extra minutes.',
        reheatingSteps: [
          'Air fryer / oven: heat at 180°C for 4–5 minutes to restore crisp crust.',
          'Skillet: warm gently with a brush of oil for 2 minutes per side.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Chickpea Falafel Balls',
        items: [
          { pairing: 'Hummus & warm pita or soft rotis', why: 'Classic wrap with cucumber, tomatoes, and pickled onions.' },
          { pairing: 'Mint-coriander green chutney or hung curd dip', why: 'Indian-style cool dip for crisp tea-time snacking.' },
          { pairing: 'Kachumber salad & lemon wedges', why: 'Adds fresh crunch alongside spiced chickpea balls.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Falafel falls apart in pan', cause: 'Used boiled chickpeas or too wet', fix: 'Use raw soaked chana only and fold in 1–2 tbsp besan to bind.' },
          { problem: 'Inside feels dense and heavy', cause: 'Ground to smooth paste or skipped soda', fix: 'Keep texture coarse/sandy and rest 15 minutes with baking soda.' },
          { problem: 'Baked/air-fried falafel looks dry', cause: 'No oil brushed on exterior', fix: 'Brush or spray lightly with neutral oil before air-frying or baking.' },
          { problem: 'Centres stay raw outside dark', cause: 'Pan oil too hot or balls too large', fix: 'Shape small 3 cm balls or slightly flattened patties and fry on medium heat.' },
          { problem: 'Mixture will not hold shape', cause: 'Too coarse or dry', fix: 'Pulse 2–3 times more with 1 tsp lemon juice or water and press firmly.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'कच्चे भीगे छोले, दरदरी पिसाई, पैन/एयर-फ्रायर/ओवन में पकाने और भंडारण के पाँच व्यावहारिक नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'कच्चे भीगे चने की जगह उबले या डिब्बाबंद छोले लेना',
            fix: 'सूखे काबुली चने 8–12 घंटे भिगोकर कच्चा ही पीसें—उबले छोले पैन में बिखर जाते हैं।'
          },
          {
            mistake: 'मिश्रण को बारीक चटनी जैसा पेस्ट पीस देना',
            fix: 'छोटे पल्स में दरदरा (रेत जैसा) पीसें ताकि अंदर से हल्का और बाहर से कुरकुरा बने।'
          },
          {
            mistake: 'पीसने के बाद 15 मिनट रखे बिना तुरंत गोल करना',
            fix: '15 मिनट रखने से मसाले रचते हैं और बेकिंग सोडा हल्कापन लाता है।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'गेहूँ का आटा या ओट्स पाउडर',
            swap: 'बेसन के बदले',
            impact: 'प्याज़ की नमी सोखकर मिश्रण को अच्छी तरह बांधता है।'
          },
          {
            ingredient: 'ताज़ा पुदीना (10 ग्राम)',
            swap: 'पार्सले के बदले',
            impact: 'ताज़ा हरा रंग और ठंडी खुशबू जोड़ता है।'
          },
          {
            ingredient: 'सफ़ेद तिल (1 बड़ा चम्मच)',
            swap: 'अतिरिक्त कुरकुरेपन के लिए',
            impact: 'मिश्रण में मिलाएँ या एयर-फ़्राई से पहले ऊपर हल्का दबाएँ।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '3 दिन (पके) / 2 दिन (कच्चा मिश्रण)',
        freezerDays: '1 महीना (कच्चे गोल बॉल्स)',
        storageNotes:
          'कच्चे बॉल्स को ट्रे में जमाकर ज़िप-लॉक बैग में रखें; बिना पिघलाए 2–3 मिनट अतिरिक्त पका लें।',
        reheatingSteps: [
          'एयर-फ्रायर / ओवन: 180°C पर 4–5 मिनट गरम करें—बाहरी परत फिर कुरकुरी होगी।',
          'तवे पर: हल्का तेल लगाकर दोनों तरफ़ 2–2 मिनट सेकें।'
        ]
      },
      servingSuggestions: {
        heading: 'छोले फ़लाफ़ल बॉल्स के साथ क्या परोसें',
        items: [
          { pairing: 'हमस और गरम पीटा ब्रेड या रोटी', why: 'खीरे, टमाटर और प्याज़ के साथ स्वादिष्ट रैप बनता है।' },
          { pairing: 'हरी धनिया-पुदीना चटनी या हंग कर्ड डिप', why: 'शाम के नाश्ते के लिए देसी और ताज़गी भरा डिप।' },
          { pairing: 'कचूमर सलाद और नींबू', why: 'मसालेदार फ़लाफ़ल के साथ हल्का कुरकुरा साथ।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'फ़लाफ़ल पैन में टूट जाएँ', cause: 'उबले छोले या ज़्यादा नमी', fix: 'केवल कच्चे भीगे चने लें और 1–2 बड़े चम्मच बेसन मिलाएँ।' },
          { problem: 'अंदर से भारी और सख़्त लगे', cause: 'बहुत बारीक पिसाई या सोडा छोड़ना', fix: 'दरदरा पीसें और बेकिंग सोडा डालकर 15 मिनट रखें।' },
          { problem: 'बेक/एयर-फ़्राई करने पर रूखे लगें', cause: 'बाहर तेल न लगाना', fix: 'पकाने से पहले ऊपर हल्का तेल ब्रश या स्प्रे करें।' },
          { problem: 'बाहर काला पर अंदर कच्चा', cause: 'तेज़ आँच या बड़े गोले', fix: 'छोटे गोले या हल्की चपटी टिक्की बनाकर मध्यम आँच पर सेकें।' },
          { problem: 'मिश्रण बंधे नहीं', cause: 'ज़्यादा सूखा या मोटा पिसा', fix: '1 छोटा चम्मच नींबू रस डालकर 2–3 बार और पल्स करें।' }
        ]
      }
    }
  },

  'edamame': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for crisp-tender steamed pods, fragrant garlic-chilli oil, and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Boiling edamame pods for 10+ minutes until waterlogged',
            fix: 'Steam for just 5–6 minutes so the beans stay vibrant emerald and crisp-tender.'
          },
          {
            mistake: 'Burning chopped garlic in smoking-hot oil',
            fix: 'Warm sesame or neutral oil on low heat for 30 seconds so garlic stays sweet and golden.'
          },
          {
            mistake: 'Tossing wet, undrained pods into the garlic oil',
            fix: 'Drain steamed pods thoroughly for 1 minute so the soy-chilli glaze clings cleanly.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Toasted sesame oil',
            swap: 'Instead of neutral cooking oil',
            impact: 'Adds nutty Asian bistro aroma; use half-and-half if it feels too strong.'
          },
          {
            ingredient: 'Tamari or gluten-free soy sauce',
            swap: 'Instead of regular soy sauce',
            impact: 'Keeps the snack gluten-free with the same umami depth.'
          },
          {
            ingredient: 'Togarashi or crushed black pepper',
            swap: 'Instead of red chilli flakes',
            impact: 'Changes heat from sharp chilli to warm, citrusy spice.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: 'Not recommended once cooked',
        storageNotes:
          'Store cooled leftover pods in an airtight box; they also taste great chilled straight from the fridge.',
        reheatingSteps: [
          'Skillet: toss on medium-low heat for 2 minutes until warmed through.',
          'Microwave: heat uncovered 30–40 seconds.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Edamame',
        items: [
          { pairing: 'Indo-Chinese veg fried rice', why: 'High-protein starter before a comforting rice bowl.' },
          { pairing: 'Veg manchurian or chilli paneer', why: 'Balances saucy Indo-Chinese mains with light crunch.' },
          { pairing: 'Iced lemon tea or sparkling lime', why: 'Refreshing pairing for salty-spicy pods.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Pods look dull olive-green', cause: 'Steamed too long', fix: 'Steam only 5–6 minutes and drain immediately.' },
          { problem: 'Garlic tastes bitter', cause: 'Oil was too hot', fix: 'Lower heat and sauté garlic gently for 30 seconds.' },
          { problem: 'Seasoning slides off pods', cause: 'Pods still dripping wet', fix: 'Drain well in a colander before tossing in garlic oil.' },
          { problem: 'Beans inside taste plain', cause: 'Skipped salt in steaming water', fix: 'Add 0.5 tsp salt while steaming and toss with soy sauce.' },
          { problem: 'Pods feel tough to pop', cause: 'Under-steamed from frozen', fix: 'Steam covered 1–2 minutes longer until pods give gently.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'चमकीली हरी फलियों, खुशबूदार लहसुन-मिर्च तेल, स्वाद संतुलन और भंडारण के पाँच मुख्य नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'फलियों को 10+ मिनट उबालकर ज़्यादा नरम कर देना',
            fix: 'केवल 5–6 मिनट भाप में पकाएँ ताकि दाने चमकीले हरे और हल्के कुरकुरे रहें।'
          },
          {
            mistake: 'तेज़ गरम तेल में लहसुन जला देना',
            fix: 'धीमी आँच पर केवल 30 सेकंड भूनें ताकि लहसुन सुनहरा व खुशबूदार रहे।'
          },
          {
            mistake: 'बिना पानी निथारे गीली फलियों को तेल में डालना',
            fix: 'छलनी में 1 मिनट अच्छी तरह पानी निकालें ताकि सोया-मिर्च का स्वाद छिलकों पर चिपके।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'रोस्टेड तिल का तेल',
            swap: 'सामान्य तेल के बदले',
            impact: 'रेस्टोरेंट जैसी सोंधी खुशबू देता है; हल्का रखने के लिए आधा सादा तेल मिलाएँ।'
          },
          {
            ingredient: 'तमारी या ग्लूटेन-फ़्री सोया सॉस',
            swap: 'सामान्य सोया सॉस के बदले',
            impact: 'समान स्वाद के साथ ग्लूटेन-फ़्री विकल्प।'
          },
          {
            ingredient: 'कुटी काली मिर्च',
            swap: 'चिली फ़्लेक्स के बदले',
            impact: 'हल्का और सुगंधित तीखापन देती है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: 'पकने के बाद फ़्रीज़ न करें',
        storageNotes:
          'ठंडी होने पर एयरटाइट डिब्बे में फ्रिज में रखें; इन्हें ठंडा खाना भी बहुत अच्छा लगता है।',
        reheatingSteps: [
          'पैन में: मध्यम-धीमी आँच पर 2 मिनट टॉस करें।',
          'माइक्रोवेव में: बिना ढके 30–40 सेकंड गर्म करें।'
        ]
      },
      servingSuggestions: {
        heading: 'एडामे के साथ क्या परोसें',
        items: [
          { pairing: 'वेज फ्राइड राइस', why: 'प्रोटीन से भरपूर हल्का स्टार्टर।' },
          { pairing: 'वेज मंचूरियन या चिली पनीर', why: 'मसालेदार मुख्य व्यंजन के साथ ताज़गी भरा साथ।' },
          { pairing: 'आइस्ड लेमन टी या नींबू सोडा', why: 'नमकीन-तीखी फलियों के साथ ठंडा पेय।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'फलियाँ फीके हरे रंग की दिखें', cause: 'ज़्यादा देर भाप लगना', fix: 'केवल 5–6 मिनट भाप दें और तुरंत निकाल लें।' },
          { problem: 'लहसुन कड़वा लगे', cause: 'तेल बहुत गरम होना', fix: 'धीमी आँच पर केवल 30 सेकंड हल्का भूनें।' },
          { problem: 'मसाला छिलके से फिसल जाए', cause: 'फलियों में पानी रहना', fix: 'छलनी में अच्छी तरह सुखाकर ही तेल में डालें।' },
          { problem: 'दाने अंदर से फीके लगें', cause: 'भाप के पानी में नमक न डालना', fix: 'भाप देते समय 0.5 छोटा चम्मच नमक ज़रूर डालें।' },
          { problem: 'दाने कड़े लगें', cause: 'फ्रोज़न फलियों को कम भाप मिलना', fix: 'ढककर 1–2 मिनट अतिरिक्त भाप दें।' }
        ]
      }
    }
  },

  'masala-edamame': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for seasoned shelled beans, dry spice coating, chaat balance and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Boiling shelled edamame in unsalted water',
            fix: 'Add 1 tsp salt to the 1 litre boiling water so the beans are seasoned from the inside out.'
          },
          {
            mistake: 'Adding chaat masala and chilli powder into wet beans',
            fix: 'Drain boiled edamame thoroughly in a colander first so dry spices coat every bean evenly.'
          },
          {
            mistake: 'Squeezing lemon juice while the pan is still sizzling hot',
            fix: 'Turn off the flame before tossing in lemon juice so its bright citrus tang stays fresh.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Amchur + black salt (kala namak)',
            swap: 'If out of chaat masala',
            impact: 'Creates the same zesty Indian street-snack tang.'
          },
          {
            ingredient: 'Fresh boiled green peas or sweet corn',
            swap: 'To stretch or mix with edamame',
            impact: 'Tosses cleanly in the exact same cumin-garlic-chaat tadka.'
          },
          {
            ingredient: 'Mustard oil',
            swap: 'Instead of neutral oil',
            impact: 'Adds pungent North Indian street-chaat warmth.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: 'Not recommended once boiled',
        storageNotes:
          'Refrigerate in an airtight box; great as a chilled protein snack or warm tiffin side.',
        reheatingSteps: [
          'Stovetop: warm in a dry skillet for 1–2 minutes until heated through.',
          'Microwave: heat uncovered 20–30 seconds.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Masala Edamame',
        items: [
          { pairing: 'Evening masala chai', why: 'Crunchy-tender spiced beans make a smart teatime snack.' },
          { pairing: 'Kachumber salad or sprout bowl', why: 'Boosts protein and zesty chaat flavour.' },
          { pairing: 'Mint-coriander chutney', why: 'Optional cool dip for extra freshness.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Beans taste bland inside', cause: 'Skipped salt in boiling water', fix: 'Boil in 1 litre water with 1 tsp salt for 3–4 minutes.' },
          { problem: 'Spices clump in one spot', cause: 'Beans not drained dry', fix: 'Drain 1 minute in a colander before tossing in oil.' },
          { problem: 'Turmeric tastes raw', cause: 'Added off the heat', fix: 'Toss beans with spices on medium-low heat for 2–3 minutes.' },
          { problem: 'Beans turn mushy', cause: 'Boiled longer than 4 minutes', fix: 'Drain at 3–4 minutes while beans still hold a crisp bite.' },
          { problem: 'Too salty', cause: 'Chaat masala + extra table salt', fix: 'Taste first before adding the final 1/4 tsp salt, and add more lemon.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'नमकीन उबाल, मसालेदार कोटिंग, चाट संतुलन और भंडारण के पाँच व्यावहारिक नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'बिना नमक वाले पानी में एडामे उबालना',
            fix: '1 लीटर पानी में 1 छोटा चम्मच नमक डालकर उबालें ताकि दाने अंदर तक नमकीन बनें।'
          },
          {
            mistake: 'गीले दानों पर चाट मसाला व मिर्च डाल देना',
            fix: 'छलनी में पानी अच्छी तरह निथारें ताकि सूखे मसाले हर दाने पर बराबर चिपकें।'
          },
          {
            mistake: 'तेज़ आँच पर ही नींबू का रस डाल देना',
            fix: 'गैस बंद करने के बाद नींबू रस मिलाएँ ताकि ताज़ी खटास बनी रहे।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'अमचूर + काला नमक',
            swap: 'चाट मसाला न होने पर',
            impact: 'बिल्कुल वही चटपटा भारतीय चाट स्वाद देता है।'
          },
          {
            ingredient: 'उबले स्वीट कॉर्न या हरी मटर',
            swap: 'एडामे के साथ मिलाने के लिए',
            impact: 'इसी जीरा-लहसुन तड़के में शानदार लगते हैं।'
          },
          {
            ingredient: 'सरसों का तेल',
            swap: 'सामान्य तेल के बदले',
            impact: 'देसी स्ट्रीट-चाट जैसा तीखा सोंधापन जोड़ता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: 'उबलने के बाद फ़्रीज़ न करें',
        storageNotes:
          'एयरटाइट डिब्बे में फ्रिज में रखें; ठंडा प्रोटीन स्नैक या गरम टिफ़िन दोनों रूप में बढ़िया लगता है।',
        reheatingSteps: [
          'पैन में: सूखे पैन में 1–2 मिनट चलाते हुए गर्म करें।',
          'माइक्रोवेव में: बिना ढके 20–30 सेकंड गर्म करें।'
        ]
      },
      servingSuggestions: {
        heading: 'मसाला एडामे के साथ क्या परोसें',
        items: [
          { pairing: 'शाम की मसाला चाय', why: 'हल्का, कुरकुरा और प्रोटीन से भरपूर नाश्ता।' },
          { pairing: 'कचूमर सलाद या स्प्राउट्स', why: 'सलाद में स्वाद और प्रोटीन बढ़ाता है।' },
          { pairing: 'हरी धनिया-पुदीना चटनी', why: 'अतिरिक्त ताज़गी के लिए बढ़िया डिप।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'दाने अंदर से फीके लगें', cause: 'उबालते समय नमक न डालना', fix: '1 लीटर पानी में 1 छोटा चम्मच नमक डालकर 3–4 मिनट उबालें।' },
          { problem: 'मसाला एक जगह चिपके', cause: 'दाने ठीक से न छानना', fix: 'छलनी में 1 मिनट सुखाकर ही तेल में डालें।' },
          { problem: 'हल्दी का कच्चा स्वाद आए', cause: 'गैस बंद कर मसाले डालना', fix: 'धीमी आँच पर 2–3 मिनट टॉस करें ताकि मसाले भुन जाएँ।' },
          { problem: 'दाने ज़्यादा गल जाएँ', cause: '4 मिनट से ज़्यादा उबालना', fix: '3–4 मिनट में हल्का कुरकुरा रहते ही छान लें।' },
          { problem: 'नमक ज़्यादा हो जाए', cause: 'चाट मसाला व सादा नमक दोनों पड़ना', fix: 'चखकर ही अतिरिक्त नमक डालें और थोड़ा नींबू रस बढ़ाएँ।' }
        ]
      }
    }
  },

  'induction-aloo-matar-sabzi': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for induction wattage control, tender potato wedges, masala bhunai and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Leaving the induction cooktop at high wattage during covered steaming',
            fix: 'Drop induction heat to low (300–500 W) as soon as you cover the pan so potatoes steam tender without scorching.'
          },
          {
            mistake: 'Cutting potato wedges into uneven sizes',
            fix: 'Cut all 3 potatoes into uniform medium wedges so every piece turns tender at the 8–10 minute mark.'
          },
          {
            mistake: 'Adding peas and potatoes before tomatoes release oil',
            fix: 'Cook ginger-garlic and tomatoes 5–6 minutes until glossy so the masala tastes rich, not raw.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Frozen green peas',
            swap: 'Instead of fresh winter matar',
            impact: 'Rinse in warm water and fold in during the last 5 minutes so they stay bright green.'
          },
          {
            ingredient: 'Desi ghee',
            swap: 'Instead of mustard oil',
            impact: 'Skip the smoking step and bloom cumin directly for a mellow homestyle taste.'
          },
          {
            ingredient: '1/2 cup hot water',
            swap: 'If you prefer semi-gravy over dry sabzi',
            impact: 'Add before the covered steam stage for a thicker rasedar potato-pea curry.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3–4 days',
        freezerDays: 'Not recommended (potatoes turn grainy)',
        storageNotes:
          'Cool completely and store in an airtight glass container in the fridge.',
        reheatingSteps: [
          'Induction/stovetop: warm covered on low heat with 1–2 tbsp water for 3–4 minutes.',
          'Microwave: cover loosely and heat in 45-second bursts, stirring once.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Induction Aloo Matar Sabzi',
        items: [
          { pairing: 'Soft phulkas or crisp pooris', why: 'Classic everyday North Indian sabzi-roti meal.' },
          { pairing: 'Jeera rice & yellow dal tadka', why: 'Turns a simple thali into a comforting lunch.' },
          { pairing: 'Plain dahi or cucumber raita', why: 'Cool contrast beside warm kasuri-methi masala.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Masala sticks to centre of pan', cause: 'Induction wattage too high', fix: 'Lower to 300–500 W, stir, and add a 1 tbsp splash of warm water.' },
          { problem: 'Potatoes stay hard after 10 mins', cause: 'Thick wedges or loose lid', fix: 'Sprinkle 2 tbsp hot water, seal lid tight, and steam 4–5 minutes more.' },
          { problem: 'Peas turn wrinkled and dull', cause: 'Frozen peas added too early', fix: 'Add thawed peas only for the final 5 minutes of steaming.' },
          { problem: 'Tomatoes taste raw', cause: 'Rushed ginger-garlic-tomato bhunai', fix: 'Sauté uncovered 5–6 minutes until oil separates at edges.' },
          { problem: 'Induction pan does not heat', cause: 'Non-magnetic cookware base', fix: 'Use a flat-bottomed stainless steel or tri-ply induction-ready kadhai.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'इंडक्शन तापमान नियंत्रण, एकसमान आलू के टुकड़े, मसाला भुनाई और भंडारण के पाँच नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'ढककर पकाते समय भी इंडक्शन को हाई वॉट पर रखना',
            fix: 'ढक्कन लगाते ही इंडक्शन को लो (300–500 W) कर दें ताकि बिना जले आलू अपनी भाप में नरम पकें।'
          },
          {
            mistake: 'आलू को छोटे-बड़े असमान टुकड़ों में काटना',
            fix: 'तीनों आलुओं को एक बराबर मध्यम टुकड़ों में काटें ताकि सब एक साथ 8–10 मिनट में पकें।'
          },
          {
            mistake: 'टमाटर से तेल अलग हुए बिना ही आलू-मटर डाल देना',
            fix: 'अदरक-लहसुन व टमाटर को 5–6 मिनट तेल छोड़ने तक भूनें ताकि कच्चापन न रहे।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'फ्रोज़न हरी मटर',
            swap: 'ताज़ी मटर के बदले',
            impact: 'गुनगुने पानी से धोकर अंतिम 5 मिनट में डालें ताकि हरा रंग बना रहे।'
          },
          {
            ingredient: 'देसी घी',
            swap: 'सरसों के तेल के बदले',
            impact: 'सीधे जीरा चटकाएँ—हल्का और सुगंधित घर जैसा स्वाद आएगा।'
          },
          {
            ingredient: '1/2 कटोरी गरम पानी',
            swap: 'रसेदार सब्ज़ी के लिए',
            impact: 'ढकने से पहले मिलाएँ—हल्की तरी वाली आलू-मटर बन जाएगी।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '3–4 दिन',
        freezerDays: 'फ़्रीज़ न करें (आलू दानेदार हो जाते हैं)',
        storageNotes:
          'ठंडी होने पर काँच के एयरटाइट डिब्बे में फ्रिज में रखें।',
        reheatingSteps: [
          'इंडक्शन/गैस पर: 1–2 बड़े चम्मच पानी डालकर ढकें और धीमी आँच पर 3–4 मिनट गर्म करें।',
          'माइक्रोवेव में: ढककर 45-45 सेकंड गर्म करें और बीच में चलाएँ।'
        ]
      },
      servingSuggestions: {
        heading: 'आलू मटर सब्ज़ी के साथ क्या परोसें',
        items: [
          { pairing: 'नरम फुल्के या गरम पूरी', why: 'रोज़ाना की सबसे पसंदीदा सब्ज़ी-रोटी जोड़ी।' },
          { pairing: 'जीरा राइस और पीली दाल तड़का', why: 'संपूर्ण और संतोषजनक दोपहर का भोजन।' },
          { pairing: 'ताज़ा दही या खीरे का रायता', why: 'मसालेदार कसूरी मेथी सब्ज़ी के साथ ठंडक देता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'पैन के बीच में मसाला चिपके', cause: 'इंडक्शन वॉट बहुत ज़्यादा होना', fix: '300–500 W पर लाएँ और 1 बड़ा चम्मच गरम पानी छिड़कें।' },
          { problem: '10 मिनट बाद भी आलू कड़े रहें', cause: 'मोटे टुकड़े या ढीला ढक्कन', fix: '2 बड़े चम्मच गरम पानी डालकर कसकर ढकें और 4–5 मिनट और पकाएँ।' },
          { problem: 'मटर का रंग फीका पड़े', cause: 'फ्रोज़न मटर बहुत पहले डालना', fix: 'धुली फ्रोज़न मटर केवल अंतिम 5 मिनट में मिलाएँ।' },
          { problem: 'टमाटर कच्चा लगे', cause: 'कम भुनाई', fix: 'बिना ढके 5–6 मिनट तेल अलग होने तक भूनें।' },
          { problem: 'इंडक्शन पर बर्तन न चले', cause: 'सामान्य एल्युमीनियम पैन', fix: 'फ़्लैट इंडक्शन-बेस स्टील या ट्राई-प्लाई कड़ाही इस्तेमाल करें।' }
        ]
      }
    }
  },

  'induction-veg-pulao': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for non-sticky basmati grains, induction heat stepping, dum timing and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Skipping the 20-minute soak or stirring hard after adding water',
            fix: 'Soak aged basmati 20 minutes, coat gently in ghee for 2 minutes, and never stir once boiling starts.'
          },
          {
            mistake: 'Using cold tap water or leaving induction on high after boiling',
            fix: 'Pour hot water, boil 5 minutes, then step down to low simmer (8 mins) and lowest dum heat (5 mins).'
          },
          {
            mistake: 'Fluffing immediately before resting',
            fix: 'Let the pot rest 5 minutes off the induction coil so fragile long grains firm up without breaking.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Sella (parboiled) basmati rice',
            swap: 'Instead of raw aged basmati',
            impact: 'Soak 30 minutes and add 1/4 cup extra water—nearly impossible to overcook.'
          },
          {
            ingredient: 'Paneer cubes or soya chunks',
            swap: 'For added protein',
            impact: 'Lightly pan-sear paneer cubes first and fold on top before the 5-minute dum.'
          },
          {
            ingredient: 'Regular cumin seeds (jeera)',
            swap: 'If out of shahi jeera',
            impact: 'Gives classic homestyle aroma with bay leaf, cardamom, and cinnamon.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: '1 month (in airtight portions)',
        storageNotes:
          'Cool quickly on a wide plate or shallow box before sealing and refrigerating.',
        reheatingSteps: [
          'Induction/stovetop: sprinkle 1–2 tbsp water, cover tightly, and warm on lowest heat 4–5 minutes.',
          'Microwave: cover with a damp paper towel and heat 60 seconds.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Induction Veg Pulao',
        items: [
          { pairing: 'Boondi or cucumber raita', why: 'Cool yogurt complements whole-spice ghee rice.' },
          { pairing: 'Roasted papad & mango pickle', why: 'Adds crisp crunch and tangy spice.' },
          { pairing: 'Dal tadka or paneer butter masala', why: 'Turns pulao into a rich festive dinner.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Bottom layer scorches on induction', cause: 'High wattage during simmer/dum', fix: 'Use a thick tri-ply pot and drop to the lowest heat setting for dum.' },
          { problem: 'Rice turns mushy', cause: 'Too much water or stirred while simmering', fix: 'Measure water carefully and keep lid closed without stirring.' },
          { problem: 'Grains stay slightly undercooked', cause: 'Skipped soaking or steam escaped', fix: 'Sprinkle 2 tbsp hot water, cover tight, and steam 3–4 minutes on lowest heat.' },
          { problem: 'Vegetables turn colourless', cause: 'Over-sautéed before adding rice', fix: 'Sauté mixed veggies only 4 minutes so they stay vibrant.' },
          { problem: 'Broken rice grains', cause: 'Rough stirring after ghee coating', fix: 'Lift gently from the side with a fork only after 5 minutes resting.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'खिले-खिले बासमती दाने, इंडक्शन तापमान चरण, दम लगाने और भंडारण के पाँच मुख्य नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'चावल 20 मिनट भिगोए बिना पकाना या उबाल के बाद बार-बार चलाना',
            fix: 'पुराना बासमती 20 मिनट भिगोएँ, 2 मिनट घी में कोट करें और पानी उबलने के बाद चम्मच न चलाएँ।'
          },
          {
            mistake: 'उबाल आने के बाद भी इंडक्शन की आँच कम न करना',
            fix: '5 मिनट उबालने के बाद 8 मिनट धीमी आँच और अंत में सबसे कम आँच पर 5 मिनट दम दें।'
          },
          {
            mistake: 'गैस/इंडक्शन बंद करते ही तुरंत चावल पलटना',
            fix: '5 मिनट ढका रहने दें ताकि भाप से दाने मज़बूत हो जाएँ और टूटें नहीं।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'सेला बासमती चावल',
            swap: 'कच्चे बासमती के बदले',
            impact: '30 मिनट भिगोएँ और 1/4 कटोरी अतिरिक्त पानी डालें—दाने बिल्कुल नहीं टूटेंगे।'
          },
          {
            ingredient: 'पनीर के टुकड़े या सोया चंक्स',
            swap: 'अधिक प्रोटीन के लिए',
            impact: 'पनीर हल्का सेककर दम से पहले ऊपर रखें।'
          },
          {
            ingredient: 'सामान्य जीरा',
            swap: 'शाही जीरा न होने पर',
            impact: 'तेजपत्ता, इलायची और दालचीनी के साथ घर जैसा स्वाद देता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: '1 महीना (एयरटाइट डिब्बे में)',
        storageNotes:
          'ठंडा होने पर एयरटाइट डिब्बे में फ्रिज में रखें; कमरे के तापमान पर न छोड़ें।',
        reheatingSteps: [
          'इंडक्शन/गैस पर: 1–2 बड़े चम्मच पानी छिड़ककर ढकें और सबसे धीमी आँच पर 4–5 मिनट गर्म करें।',
          'माइक्रोवेव में: गीले टिश्यू पेपर से ढककर 60 सेकंड गर्म करें।'
        ]
      },
      servingSuggestions: {
        heading: 'इंडक्शन वेज पुलाव के साथ क्या परोसें',
        items: [
          { pairing: 'बूंदी या खीरे का रायता', why: 'खड़े मसालों वाले घी पुलाव के साथ ठंडा व हल्का साथ।' },
          { pairing: 'भुना पापड़ और आम का अचार', why: 'कुरकुरापन और चटपटा स्वाद जोड़ता है।' },
          { pairing: 'दाल तड़का या पनीर बटर मसाला', why: 'त्योहार या दावत की थाली पूरी करता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'तले में चावल चिपकें', cause: 'इंडक्शन वॉट तेज़ रहना', fix: 'ट्राई-प्लाई भारी बर्तन लें और दम के समय सबसे कम वॉट रखें।' },
          { problem: 'चावल गीले व चिपचिपे बनें', cause: 'पानी ज़्यादा या बीच में चलाना', fix: 'सही नाप से गरम पानी डालें और ढक्कन बंद रखें।' },
          { problem: 'चावल में कनी रह जाए', cause: 'भिगोया न जाना या भाप निकलना', fix: '2 बड़े चम्मच गरम पानी छिड़ककर कसकर ढकें और 3–4 मिनट दम दें।' },
          { problem: 'सब्ज़ियाँ फीकी दिखें', cause: 'ज़्यादा देर भुनना', fix: 'चावल डालने से पहले सब्ज़ियाँ केवल 4 मिनट भूनें।' },
          { problem: 'दाने टूट जाएँ', cause: 'गरम-गरम में ज़ोर से चलाना', fix: '5 मिनट रेस्ट के बाद काँटे से किनारे से हल्के हाथ से चलाएँ।' }
        ]
      }
    }
  },

  'induction-dal-tadka-pan': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for pan-simmered lentils without a cooker, creamy whisking, garlic tadka and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Skipping the 30-minute lentil soak before pan cooking',
            fix: 'Soaking toor and moong dal 30 minutes cuts open-pan simmering to 18 minutes and cooks lentils evenly.'
          },
          {
            mistake: 'Boiling furiously on high induction wattage so foam overflows',
            fix: 'Bring to a boil for 8 minutes, skim foam, then drop to low simmer covered slightly ajar for 18 minutes.'
          },
          {
            mistake: 'Burning thin garlic slices in the final desi ghee tadka',
            fix: 'Keep ghee on low-medium heat for 2 minutes until garlic turns pale golden, then pour immediately.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Masoor dal (red lentils)',
            swap: 'Instead of dhuli moong dal',
            impact: 'Cooks even faster in a pan and gives a slightly sweeter, silky base.'
          },
          {
            ingredient: 'Oil + butter mix',
            swap: 'Instead of desi cow ghee',
            impact: 'Gives rich restaurant finish while keeping costs light.'
          },
          {
            ingredient: 'Extra cumin + black pepper',
            swap: 'If out of strong hing',
            impact: 'Keeps the tadka aromatic and gentle on digestion.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3–4 days',
        freezerDays: '1 month (in airtight portions)',
        storageNotes:
          'Dal thickens naturally in the fridge; thin with hot water when reheating.',
        reheatingSteps: [
          'Induction/stovetop: whisk in 2–4 tbsp hot water and simmer on low heat 3–4 minutes.',
          'Microwave: stir in 2 tbsp water, cover, and heat in 45-second bursts.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Induction Dal Tadka',
        items: [
          { pairing: 'Steamed basmati or jeera rice', why: 'Classic comforting dal-chawal bowl.' },
          { pairing: 'Hot phulkas, tandoori roti, or paratha', why: 'Scoops up creamy garlic-ghee dal effortlessly.' },
          { pairing: 'Aloo gobhi, bhindi, or roasted papad', why: 'Adds crisp texture beside velvety lentils.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Dal stays grainy after 20 mins', cause: 'Old lentils or skipped soak', fix: 'Add 1/2 cup hot water and simmer 8–10 minutes more, then whisk smooth.' },
          { problem: 'Dal overflows on induction', cause: 'High wattage with closed lid', fix: 'Drop to low wattage after boiling and leave the lid slightly cracked.' },
          { problem: 'Garlic tadka tastes bitter', cause: 'Garlic browned past golden', fix: 'Pull pan off the coil as soon as garlic edges turn light golden.' },
          { problem: 'Dal turns too thick on standing', cause: 'Lentil starch sets as it cools', fix: 'Whisk in hot water 2 tbsp at a time until pouring consistency.' },
          { problem: 'Lacks restaurant tang', cause: 'Skipped lemon juice at the end', fix: 'Squeeze fresh lemon juice off the heat right before serving.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'बिना कुकर पैन में दाल गलाने, क्रीमी मथने, लहसुन तड़का और भंडारण के पाँच मुख्य नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'पैन में पकाने से पहले दाल को 30 मिनट न भिगोना',
            fix: 'तूर और मूंग दाल 30 मिनट भिगोने से बिना कुकर के भी 18 मिनट में मखमली पक जाती है।'
          },
          {
            mistake: 'इंडक्शन को तेज़ रखकर झाग बाहर उफनने देना',
            fix: '8 मिनट उबालकर झाग हटाएँ, फिर ढक्कन हल्का खुला रखकर धीमी आँच पर 18 मिनट पकाएँ।'
          },
          {
            mistake: 'देसी घी के तड़के में पतले कटे लहसुन को जला देना',
            fix: 'धीमी-मध्यम आँच पर केवल हल्का सुनहरा होने तक (2 मिनट) भूनें और तुरंत दाल पर डालें।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'लाल मसूर दाल',
            swap: 'धुली मूंग दाल के बदले',
            impact: 'पैन में और जल्दी गलती है तथा हल्की मीठी क्रीमी बनावट देती है।'
          },
          {
            ingredient: 'तेल + मक्खन',
            swap: 'देसी गाय के घी के बदले',
            impact: 'रेस्टोरेंट जैसा मखमली स्वाद बिना भारीपन के देता है।'
          },
          {
            ingredient: 'अतिरिक्त जीरा + काली मिर्च',
            swap: 'हींग न होने पर',
            impact: 'तड़के की खुशबू और पाचन दोनों बेहतर रहते हैं।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '3–4 दिन',
        freezerDays: '1 महीना (एयरटाइट डिब्बे में)',
        storageNotes:
          'फ्रिज में रखने पर दाल गाढ़ी हो जाती है; गर्म करते समय थोड़ा गरम पानी मिलाएँ।',
        reheatingSteps: [
          'इंडक्शन/गैस पर: 2–4 बड़े चम्मच गरम पानी मिलाकर धीमी आँच पर 3–4 मिनट चलाएँ।',
          'माइक्रोवेव में: 2 बड़े चम्मच पानी डालकर ढकें और 45-45 सेकंड गर्म करें।'
        ]
      },
      servingSuggestions: {
        heading: 'इंडक्शन दाल तड़का के साथ क्या परोसें',
        items: [
          { pairing: 'उबले बासमती चावल या जीरा राइस', why: 'सबसे आरामदायक और लोकप्रिय दाल-चावल।' },
          { pairing: 'गरम फुल्के, तंदूरी रोटी या पराठा', why: 'लहसुनी घी तड़के वाली दाल के साथ बेहतरीन।' },
          { pairing: 'आलू गोभी, भिंडी या भुना पापड़', why: 'क्रीमी दाल के साथ कुरकुरापन जोड़ता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: '20 मिनट बाद भी दाल दानेदार रहे', cause: 'पुरानी दाल या कम भिगोना', fix: '1/2 कप गरम पानी डालकर 8–10 मिनट और पकाएँ, फिर मथ लें।' },
          { problem: 'इंडक्शन पर दाल उफन जाए', cause: 'तेज़ वॉट और बंद ढक्कन', fix: 'उबाल के बाद आँच धीमी करें और ढक्कन हल्का सा खुला रखें।' },
          { problem: 'लहसुन तड़का कड़वा लगे', cause: 'लहसुन ज़्यादा भूरा होना', fix: 'किनारे हल्के सुनहरे होते ही पैन इंडक्शन से हटा लें।' },
          { problem: 'दाल बहुत गाढ़ी हो जाए', cause: 'ठंडी होने पर दाल जमना', fix: 'गर्म करते समय 2–2 बड़े चम्मच गरम पानी मिलाएँ।' },
          { problem: 'ढाबे जैसा चटपटापन कम लगे', cause: 'अंत में नींबू रस न डालना', fix: 'गैस बंद करके ताज़ा नींबू रस और हरा धनिया मिलाएँ।' }
        ]
      }
    }
  },

  'mathri-meethi-feni': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for flaky khasta moyan, low-slow frying, crisp sweet feni and jar storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Kneading a soft roti-like dough instead of a stiff dough',
            fix: 'Use minimal water after rubbing in moyan—a firm, tight dough is what keeps mathri crisp and flaky.'
          },
          {
            mistake: 'Frying mathri in smoking-hot oil or forgetting to prick',
            fix: 'Prick discs with a fork so they do not puff like pooris, and fry low and slow for 10 minutes.'
          },
          {
            mistake: 'Over-browning sweet feni strands in the kadhai',
            fix: 'Flash-fry feni strands for just 3 minutes until pale golden; they crisp further as they cool.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Whole wheat flour (atta)',
            swap: 'Instead of half the maida',
            impact: 'Creates a wholesome, nutty mathri; add 1 tsp extra ghee moyan.'
          },
          {
            ingredient: 'Kasuri methi (1 tbsp crushed)',
            swap: 'Optional savoury flavour',
            impact: 'Makes fragrant methi-ajwain mathris for winter tea.'
          },
          {
            ingredient: 'Warm ghee moyan',
            swap: 'Instead of neutral oil moyan',
            impact: 'Gives classic melt-in-mouth halwai flakiness.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Serving & Shelf Life',
        fridgeDays: 'Not needed (store at cool room temperature)',
        freezerDays: '2 months (airtight tin)',
        storageNotes:
          'Cool completely before sealing mathri and meethi feni in separate airtight jars for 3–4 weeks.',
        reheatingSteps: [
          'Enjoy straight from the jar—never refrigerate crisp fried snacks.',
          'If slightly humid, crisp in a warm oven or air fryer at 160°C for 3 minutes and cool.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Mathri & Meethi Feni',
        items: [
          { pairing: 'Hot adrak-elaichi masala chai', why: 'Crisp savoury mathri and sweet feni are classic tea companions.' },
          { pairing: 'Tangy mango pickle (aam ka achar)', why: 'Traditional North Indian pairing for ajwain mathri.' },
          { pairing: 'Warm saffron milk (for feni)', why: 'Meethi feni softens delightfully when soaked in warm milk.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Mathri turns hard instead of flaky', cause: 'Too little moyan or soft dough', fix: 'Rub ghee until flour holds a fist shape and knead stiff.' },
          { problem: 'Mathri puffs up like poori', cause: 'Forgot to prick with a fork', fix: 'Prick both sides deeply before dropping into warm oil.' },
          { problem: 'Outside browns, inside raw', cause: 'Oil was too hot', fix: 'Drop oil heat to lowest and fry patiently for 10 minutes.' },
          { problem: 'Feni turns dark and bitter', cause: 'Sugar browned in hot oil', fix: 'Flash-fry feni strands 3 minutes on medium-low flame.' },
          { problem: 'Snacks turn soft in jar', cause: 'Sealed while still warm', fix: 'Cool completely on paper towels for 30 minutes before jarring.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'खस्ता मोयन, धीमी आँच पर तलने, कुरकुरी मीठी फेनी और जार भंडारण के पाँच व्यावहारिक नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'रोटी जैसा नरम आटा गूँथ लेना',
            fix: 'मोयन मसलने के बाद बहुत कम पानी से सख़्त आटा गूँथें—तभी मठरी खस्ता बनेगी।'
          },
          {
            mistake: 'काँटे से छेद किए बिना या तेज़ तेल में तलना',
            fix: 'दोनों तरफ़ काँटे से छेद करें ताकि पूरी जैसी न फूले और धीमी आँच पर 10 मिनट तलें।'
          },
          {
            mistake: 'मीठी फेनी को बहुत गहरा लाल तल देना',
            fix: 'फेनी के लच्छे केवल 3 मिनट हल्के सुनहरे होने तक तलें; ठंडी होने पर वे और कुरकुरी होती हैं।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'गेहूँ का आटा',
            swap: 'आधे मैदे के बदले',
            impact: 'सोंधा स्वाद आता है; बस 1 छोटा चम्मच अतिरिक्त घी का मोयन मिलाएँ।'
          },
          {
            ingredient: 'कसूरी मेथी (1 बड़ा चम्मच मसली हुई)',
            swap: 'नमकीन स्वाद बढ़ाने के लिए',
            impact: 'सर्दियों की चाय के लिए खुशबूदार मेथी मठरी बनती है।'
          },
          {
            ingredient: 'पिघला देसी घी',
            swap: 'तेल के मोयन के बदले',
            impact: 'हलवाई जैसी मुँह में घुलने वाली खस्ता परतें देता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, परोसने का तरीका और शेल्फ़-लाइफ़',
        fridgeDays: 'फ्रिज की ज़रूरत नहीं (सामान्य तापमान पर रखें)',
        freezerDays: '2 महीने (एयरटाइट डिब्बे में)',
        storageNotes:
          'पूरी तरह ठंडी होने के बाद मठरी और मीठी फेनी को अलग-अलग एयरटाइट जार में 3–4 सप्ताह तक रखें।',
        reheatingSteps: [
          'सीधे जार से निकालकर परोसें—खस्ता नमकीन को फ्रिज में न रखें।',
          'नमी लगने पर 160°C ओवन या एयर-फ्रायर में 3 मिनट गरम कर ठंडा करें।'
        ]
      },
      servingSuggestions: {
        heading: 'मठरी और मीठी फेनी के साथ क्या परोसें',
        items: [
          { pairing: 'गरमा-गरम अदरक-इलायची चाय', why: 'नमकीन मठरी और मीठी फेनी चाय के साथ सबसे बेहतरीन।' },
          { pairing: 'चटपटा आम का अचार', why: 'अजवाइन मठरी के साथ पारंपरिक उत्तर भारतीय जोड़ी।' },
          { pairing: 'गुनगुना केसरिया दूध (फेनी के लिए)', why: 'गुनगुने दूध में भिगोई मीठी फेनी बेहद स्वादिष्ट लगती है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'मठरी खस्ता की जगह कड़क बने', cause: 'कम मोयन या नरम आटा', fix: 'मुट्ठी बंधने जितना घी मसलें और सख़्त आटा गूँथें।' },
          { problem: 'मठरी पूरी की तरह फूल जाए', cause: 'काँटे से छेद न करना', fix: 'तलने से पहले दोनों तरफ़ अच्छे से गोद लें।' },
          { problem: 'बाहर लाल पर अंदर कच्ची', cause: 'तेल बहुत तेज़ गरम होना', fix: 'सबसे धीमी आँच पर 10 मिनट धैर्य से तलें।' },
          { problem: 'मीठी फेनी कड़वी व गहरी हो', cause: 'तेज़ आँच पर चीनी जलना', fix: 'मध्यम-धीमी आँच पर केवल 3 मिनट झटपट तलें।' },
          { problem: 'डिब्बे में नरम पड़ जाए', cause: 'गरम-गरम बंद कर देना', fix: '30 मिनट पूरी तरह ठंडी होने के बाद ही जार बंद करें।' }
        ]
      }
    }
  },

  'kesari-phirni': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for coarse rice grinding, lump-free simmering, saffron infusion and chilled setting.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Grinding soaked rice into a super-fine flour paste',
            fix: 'Pulse soaked short-grain rice into a coarse, semolina-like paste so phirni gets its signature velvety grain.'
          },
          {
            mistake: 'Pouring rice paste into boiling milk without whisking',
            fix: 'Lower heat and whisk steadily while adding rice paste, simmering 12 minutes so zero lumps form.'
          },
          {
            mistake: 'Serving phirni hot or adding sugar before rice softens',
            fix: 'Cook rice completely soft first, sweeten for 3 minutes, and chill 2–3 hours to set properly.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Broken basmati or govind bhog rice',
            swap: 'Any fragrant short-grain rice',
            impact: 'Gives authentic floral aroma and thickens milk naturally.'
          },
          {
            ingredient: 'Kewra water (1/2 tsp)',
            swap: 'Instead of rose water',
            impact: 'Lends classic Mughlai banquet fragrance.'
          },
          {
            ingredient: 'Jaggery syrup (off the heat)',
            swap: 'Instead of white sugar',
            impact: 'Cool phirni slightly before stirring in melted jaggery so milk never curdles.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Serving & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: 'Not recommended (milk custard separates)',
        storageNotes:
          'Cover bowls or earthen matkas with cling wrap once cooled so phirni does not form a thick skin or absorb fridge odours.',
        reheatingSteps: [
          'Always serve chilled—never reheat set phirni.',
          'If set too thick overnight, stir in 1 tbsp cold milk right before serving.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Kesari Phirni',
        items: [
          { pairing: 'After Lucknowi or Mutton Dum Biryani', why: 'Cool saffron custard refreshes the palate after spiced biryani.' },
          { pairing: 'Earthen matka bowls with rose petals', why: 'Clay pots absorb excess moisture and add earthy aroma.' },
          { pairing: 'Crisp salted mathri or khasta', why: 'Savoury crunch before or beside chilled sweet phirni.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Lumps formed in milk', cause: 'Rice paste added on high heat', fix: 'Whisk vigorously off heat or blend briefly, then simmer low.' },
          { problem: 'Milk scorched at bottom', cause: 'Thin pan or stopped stirring', fix: 'Use a heavy kadhai and scrape the base constantly while simmering.' },
          { problem: 'Phirni is too runny after chilling', cause: 'Simmered under 12 minutes', fix: 'Simmer uncovered until it coats the back of a spoon thickly.' },
          { problem: 'Rice grains feel hard', cause: 'Sugar added too early', fix: 'Always cook rice soft in milk before adding sugar.' },
          { problem: 'Thick skin formed on top', cause: 'Chilled uncovered in fridge', fix: 'Press plastic wrap gently onto the surface or cover bowls tightly.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'चावल की दरदरी पिसाई, बिना गुठली पकाने, केसर की खुशबू और ठंडा सेट करने के पाँच नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'भीगे चावल को बहुत बारीक आटे जैसा पीस देना',
            fix: 'सूजी जैसा हल्का दरदरा पीसें—यही फिरनी को असली मखमली और दानेदार बनावट देता है।'
          },
          {
            mistake: 'तेज़ उबलते दूध में बिना चलाए चावल पेस्ट डाल देना',
            fix: 'आँच धीमी कर लगातार चलाते हुए डालें और 12 मिनट पकाएँ ताकि कोई गुठली न बने।'
          },
          {
            mistake: 'चावल गलने से पहले ही चीनी डाल देना',
            fix: 'पहले चावल को दूध में पूरी तरह नरम पकाएँ, फिर चीनी डालकर 2–3 घंटे ठंडा सेट करें।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'टुकड़ा बासमती या गोविंद भोग चावल',
            swap: 'किसी भी छोटे खुशबूदार चावल के साथ',
            impact: 'दूध को प्राकृतिक रूप से गाढ़ा और सुगंधित बनाता है।'
          },
          {
            ingredient: 'केवड़ा जल (1/2 छोटा चम्मच)',
            swap: 'गुलाब जल के बदले',
            impact: 'शाही मुगलई दावत जैसी खुशबू देता है।'
          },
          {
            ingredient: 'पिघला गुड़ (गैस बंद करके)',
            swap: 'सफ़ेद चीनी के बदले',
            impact: 'फिरनी हल्की ठंडी होने पर मिलाएँ ताकि दूध फटे नहीं।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, परोसने का तरीका और शेल्फ़-लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: 'फ़्रीज़ न करें (दूध अलग हो जाता है)',
        storageNotes:
          'कटोरियों या कुल्हड़ों को ढककर फ्रिज में रखें ताकि ऊपर मोटी मलाई की परत न जमे।',
        reheatingSteps: [
          'फिरनी हमेशा ठंडी परोसी जाती है—इसे दोबारा गर्म न करें।',
          'अगर बहुत गाढ़ी जमे तो परोसने से पहले 1 बड़ा चम्मच ठंडा दूध मिला लें।'
        ]
      },
      servingSuggestions: {
        heading: 'केसरी फिरनी के साथ क्या परोसें',
        items: [
          { pairing: 'लखनवी या मटन दम बिरयानी के बाद', why: 'मसालेदार बिरयानी के बाद ठंडी केसर फिरनी सुकून देती है।' },
          { pairing: 'मिट्टी के कुल्हड़ और गुलाब की पंखुड़ियाँ', why: 'कुल्हड़ अतिरिक्त नमी सोखकर सौंधी खुशबू देता है।' },
          { pairing: 'खस्ता नमकीन मठरी', why: 'मीठी फिरनी के साथ हल्का नमकीन संतुलन।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'दूध में गुठलियाँ पड़ें', cause: 'तेज़ आँच पर पेस्ट डालना', fix: 'गैस से उतारकर तेज़ी से फेंटें और फिर धीमी आँच पर पकाएँ।' },
          { problem: 'तले में दूध जल जाए', cause: 'पतली कड़ाही या न चलाना', fix: 'भारी कड़ाही में लगातार तले तक चलाते रहें।' },
          { problem: 'ठंडी होने पर भी पतली रहे', cause: '12 मिनट से कम पकना', fix: 'चम्मच पर गाढ़ी परत चढ़ने तक धीमी आँच पर और पकाएँ।' },
          { problem: 'चावल के दाने कड़े लगें', cause: 'चीनी जल्दी डालना', fix: 'हमेशा चावल पूरी तरह गलने के बाद ही चीनी डालें।' },
          { problem: 'ऊपर मोटी पपड़ी जमे', cause: 'खुला रखकर ठंडा करना', fix: 'ढककर या क्लिंग रैप लगाकर फ्रिज में सेट करें।' }
        ]
      }
    }
  },

  'aloo-pyaaz-pakora': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for crisp-not-oily besan batter, even slicing, frying temperature and reheating.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Making a thin, runny besan batter',
            fix: 'Keep the batter thick enough to coat the back of a spoon—thin batter drips off and soaks up oil.'
          },
          {
            mistake: 'Frying in overly hot oil so onions burn while potatoes stay raw',
            fix: 'Maintain medium-hot oil so thin potato slices cook tender inside over 10 minutes as edges crisp golden.'
          },
          {
            mistake: 'Stacking hot pakoras directly in a deep bowl',
            fix: 'Drain on a wire rack or single layer of paper towels so steam does not turn them soggy.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Rice flour (2 tbsp)',
            swap: 'Added to the 1 cup besan',
            impact: 'Boosts extra-long-lasting street-stall crunch.'
          },
          {
            ingredient: 'Fresh spinach leaves or green chillies',
            swap: 'Folded into the same batter',
            impact: 'Turns the batch into mixed monsoon pakoras.'
          },
          {
            ingredient: 'Amchur or chaat masala (1/2 tsp)',
            swap: 'Optional tangy kick',
            impact: 'Dust over hot drained pakoras right before serving.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '2 days (cooked)',
        freezerDays: 'Not recommended (potatoes turn soggy)',
        storageNotes:
          'Best served straight from the kadhai; cool leftovers completely before refrigerating.',
        reheatingSteps: [
          'Air fryer / oven: heat at 180°C for 4–5 minutes to restore crispness.',
          'Avoid microwaving, which steams the besan crust soft.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Aloo Pyaaz Pakora',
        items: [
          { pairing: 'Steaming masala chai', why: 'The quintessential Indian monsoon teatime combo.' },
          { pairing: 'Green coriander-mint chutney', why: 'Cool, spicy dip cuts through fried richness.' },
          { pairing: 'Sweet tamarind-dates chutney', why: 'Tangy sweetness pairs with salty ajwain batter.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Pakoras soak up too much oil', cause: 'Oil too cool or runny batter', fix: 'Thicken batter with 1–2 tbsp besan and raise flame to medium-hot.' },
          { problem: 'Potatoes stay hard inside', cause: 'Thick slices or oil smoking-hot', fix: 'Slice potatoes 2–3 mm thin and fry steadily for 10 minutes.' },
          { problem: 'Pakoras turn soft fast', cause: 'Piled hot in a bowl', fix: 'Drain in a single layer on a wire rack and serve right away.' },
          { problem: 'Batter slips off slices', cause: 'Wet veggies or thin batter', fix: 'Rest coated salted slices 3 minutes in thick batter before frying.' },
          { problem: 'Onions burn bitter', cause: 'Oil overheated', fix: 'Keep oil at medium-hot (175°C) and turn pakoras often.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'बिना तेल पिए कुरकुरे पकौड़े, पतली कटाई, तलने का तापमान और परोसने के पाँच नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'बेसन का घोल बहुत पतला बना देना',
            fix: 'घोल इतना गाढ़ा रखें कि स्लाइस पर चिपके—पतला घोल तेल में फैल जाता है और पकौड़े तेल पीते हैं।'
          },
          {
            mistake: 'बहुत तेज़ तेल में तलना जिससे प्याज़ जले और आलू कच्चा रहे',
            fix: 'मध्यम-तेज़ तेल में लगभग 10 मिनट तलें ताकि पतले आलू अंदर तक पकें और किनारे सुनहरे रहें।'
          },
          {
            mistake: 'गरम पकौड़ों को गहरे कटोरे में एक के ऊपर एक रखना',
            fix: 'जाली या पेपर टॉवल पर एक परत में निकालें वरना भाप से पकौड़े नरम पड़ जाएँगे।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'चावल का आटा (2 बड़े चम्मच)',
            swap: '1 कप बेसन में मिलाने के लिए',
            impact: 'पकौड़े लंबे समय तक अतिरिक्त कुरकुरे बने रहते हैं।'
          },
          {
            ingredient: 'कटे पालक के पत्ते या हरी मिर्च',
            swap: 'इसी घोल में मिलाएँ',
            impact: 'मानसून के लिए स्वादिष्ट मिक्स पकौड़े तैयार हो जाते हैं।'
          },
          {
            ingredient: 'चाट मसाला या अमचूर',
            swap: 'ऊपर छिड़कने के लिए',
            impact: 'तलने के तुरंत बाद छिड़कने से चटपटा स्वाद आता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '2 दिन (पके हुए)',
        freezerDays: 'फ़्रीज़ न करें (आलू नरम पड़ जाते हैं)',
        storageNotes:
          'ताज़ा तलकर खाने में ही सबसे बढ़िया लगते हैं; बचे पकौड़े ठंडा कर एयरटाइट डिब्बे में रखें।',
        reheatingSteps: [
          'एयर-फ्रायर / ओवन: 180°C पर 4–5 मिनट गरम करें—फिर से कुरकुरे हो जाएँगे।',
          'माइक्रोवेव से बचें, इससे बेसन नरम व ढीला हो जाता है।'
        ]
      },
      servingSuggestions: {
        heading: 'आलू-प्याज़ पकौड़े के साथ क्या परोसें',
        items: [
          { pairing: 'गरमा-गरम मसाला चाय', why: 'बारिश और शाम के नाश्ते की सबसे प्रिय जोड़ी।' },
          { pairing: 'हरी धनिया-पुदीना चटनी', why: 'तीखी चटनी तले स्वाद में ताज़गी भरती है।' },
          { pairing: 'इमली-खजूर की मीठी चटनी', why: 'अजवाइन वाले नमकीन पकौड़ों के साथ खट्टा-मीठा मेल।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'पकौड़े ज़्यादा तेल पिएँ', cause: 'ठंडा तेल या पतला घोल', fix: 'घोल में 1–2 बड़े चम्मच बेसन मिलाएँ और तेल मध्यम-तेज़ रखें।' },
          { problem: 'आलू अंदर से कड़े रहें', cause: 'मोटे स्लाइस या बहुत तेज़ तेल', fix: 'आलू 2–3 मिमी पतले काटें और 10 मिनट मध्यम आँच पर तलें।' },
          { problem: 'पकौड़े जल्दी नरम पड़ें', cause: 'एक साथ ढेर लगाना', fix: 'जाली पर एक परत में निकालकर तुरंत परोसें।' },
          { problem: 'बेसन स्लाइस से छूट जाए', cause: 'गीली सब्ज़ी या पतला घोल', fix: 'गाढ़े घोल में लपेटकर 3 मिनट रखने के बाद ही तलें।' },
          { problem: 'प्याज़ कड़वे व काले हों', cause: 'तेल बहुत ज़्यादा गरम होना', fix: 'आँच मध्यम रखें और पकौड़ों को बार-बार पलटते रहें।' }
        ]
      }
    }
  },

  'mutton-dum-biryani': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for tender marinated mutton, crisp birista, 70% par-boiled rice and dum sealing.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Boiling basmati rice fully soft before layering',
            fix: 'Drain at 7 minutes (70% cooked) with a firm centre—the remaining 30% finishes during the 20-minute dum.'
          },
          {
            mistake: 'Skipping the 30-minute curd marinade or under-cooking mutton gravy',
            fix: 'Marinate well and cook mutton 25 minutes until nearly tender before layering, or meat stays chewy.'
          },
          {
            mistake: 'Placing the biryani pot directly on an open burner for dum',
            fix: 'Always rest the sealed pot over a hot flat tawa on lowest flame so bottom rice never burns.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Pressure cooker pre-cook (3 whistles)',
            swap: 'Instead of 25 min pot simmer for mutton',
            impact: 'Guarantees melt-in-mouth goat pieces before layering in your biryani handi.'
          },
          {
            ingredient: 'Kewra water (1/2 tsp)',
            swap: 'Optional festive aroma',
            impact: 'Add with saffron milk over the top layer for wedding-style fragrance.'
          },
          {
            ingredient: 'Store-bought fried onions (birista)',
            swap: 'When short on time',
            impact: 'Crisp packaged birista saves 10 minutes; drizzle 1 tbsp extra ghee on top.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: '1 month (in airtight portions)',
        storageNotes:
          'Cool within 1 hour and refrigerate in a sealed container; flavours deepen by day two.',
        reheatingSteps: [
          'Stovetop: sprinkle 2 tbsp water or milk, cover tightly, and warm on low flame 6–8 minutes.',
          'Microwave: cover with a damp paper towel and heat in 60-second bursts.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Mutton Dum Biryani',
        items: [
          { pairing: 'Cucumber or boondi raita', why: 'Cool yogurt balances rich mutton fat and warm spices.' },
          { pairing: 'Hyderabadi mirchi ka salan', why: 'Nutty-tangy gravy pairs classically with dum biryani.' },
          { pairing: 'Pickled onion rings & lemon wedges', why: 'Brightens every rich, ghee-scented spoonful.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Mutton stays tough after dum', cause: 'Under-cooked before layering', fix: 'Cook mutton 25 minutes (or 3 whistles) until 90% tender before layering.' },
          { problem: 'Rice turns mushy', cause: 'Boiled past 70% or watery gravy', fix: 'Par-boil only 7 minutes and reduce mutton gravy until thick.' },
          { problem: 'Bottom layer burns', cause: 'No tawa under pot or dry base', fix: 'Use a heavy tawa on lowest flame and keep gravy at the base.' },
          { problem: 'Rice looks dry and clumped', cause: 'Skipped ghee/oil drizzle on top', fix: 'Drizzle 1–2 tbsp melted ghee and saffron milk evenly over top rice.' },
          { problem: 'Biryani lacks aroma', cause: 'Loose lid let steam escape', fix: 'Seal rim tightly with foil or dough and rest 10 minutes after dum.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'नरम मैरिनेट मटन, कुरकुरी बरिस्ता, 70% उबले चावल और दम लगाने के पाँच व्यावहारिक नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'परत लगाने से पहले चावल को 100% पूरा गला देना',
            fix: '7 मिनट में (70% पकने पर) छान लें—बाकी 30% भाप से 20 मिनट के दम में पक जाएगा।'
          },
          {
            mistake: '30 मिनट मैरिनेशन छोड़ना या मटन को कम पकाकर परत लगाना',
            fix: 'मटन को पहले ही 25 मिनट ग्रेवी में लगभग नरम पका लें वरना दम के बाद भी कड़ा रहेगा।'
          },
          {
            mistake: 'बिना तवे के सीधे तेज़ आँच पर दम लगाना',
            fix: 'हांडी के नीचे गरम तवा रखकर सबसे धीमी आँच पर दम दें ताकि तला न जले।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'प्रेशर कुकर (3 सीटी)',
            swap: 'मटन को 25 मिनट कड़ाही में पकाने के बदले',
            impact: 'मटन बिल्कुल मखमली गल जाता है, फिर हांडी में चावल के साथ दम दें।'
          },
          {
            ingredient: 'केवड़ा जल (1/2 छोटा चम्मच)',
            swap: 'शाही खुशबू के लिए',
            impact: 'केसरिया दूध के साथ ऊपर की परत पर छिड़कें—दावत जैसी खुशबू आएगी।'
          },
          {
            ingredient: 'तैयार बरिस्ता (तली प्याज़)',
            swap: 'समय कम होने पर',
            impact: '10 मिनट बचते हैं; बस ऊपर 1 बड़ा चम्मच अतिरिक्त घी डाल दें।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: '1 महीना (एयरटाइट डिब्बे में)',
        storageNotes:
          'ठंडी होते ही एयरटाइट डिब्बे में फ्रिज में रखें; अगले दिन स्वाद और गहरा हो जाता है।',
        reheatingSteps: [
          'गैस पर: 2 बड़े चम्मच पानी या दूध छिड़ककर ढकें और धीमी आँच पर 6–8 मिनट गर्म करें।',
          'माइक्रोवेव में: गीले टिश्यू पेपर से ढककर 60-60 सेकंड गर्म करें।'
        ]
      },
      servingSuggestions: {
        heading: 'मटन दम बिरयानी के साथ क्या परोसें',
        items: [
          { pairing: 'खीरे या बूंदी का रायता', why: 'ठंडा रायता मसालेदार मटन और घी के साथ संतुलन बनाता है।' },
          { pairing: 'हैदराबादी मिर्च का सालन', why: 'दम बिरयानी के साथ पारंपरिक मूंगफली-तिल वाली ग्रेवी।' },
          { pairing: 'सिरके वाला प्याज़ और नींबू', why: 'हर निवाले में ताज़गी लाता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'दम के बाद भी मटन सख़्त रहे', cause: 'परत लगाने से पहले कम पकना', fix: 'मटन को पहले 25 मिनट (या 3 सीटी) लगभग पूरा गलाकर ही परत लगाएँ।' },
          { problem: 'चावल चिपचिपे हो जाएँ', cause: '70% से ज़्यादा उबालना या पतली ग्रेवी', fix: 'केवल 7 मिनट उबालें और मटन ग्रेवी गाढ़ी रखें।' },
          { problem: 'नीचे की परत जल जाए', cause: 'तवा न रखना या तला सूखा होना', fix: 'नीचे भारी तवा रखकर सबसे धीमी आँच पर दम दें।' },
          { problem: 'चावल सूखे दिखें', cause: 'ऊपर घी न डालना', fix: 'ऊपर 1–2 बड़े चम्मच पिघला घी और केसरिया दूध फैलाएँ।' },
          { problem: 'खुशबू कम आए', cause: 'ढक्कन से भाप निकल जाना', fix: 'फ़ॉयल या आटे से किनारा सील करें और दम के 10 मिनट बाद खोलें।' }
        ]
      }
    }
  },

  'sheer-khurma': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for golden ghee-roasted vermicelli, date-infused milk, consistency and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Adding thin vermicelli to boiling milk without roasting in ghee first',
            fix: 'Roast thin seviyan gently in 1 tbsp desi ghee for 5 minutes so strands stay separate instead of turning pasty.'
          },
          {
            mistake: 'Boiling dates and milk on high heat unattended',
            fix: 'Simmer chopped dates in milk on medium-low heat for 10 minutes while stirring so the milk does not scorch or boil over.'
          },
          {
            mistake: 'Cooking vermicelli until completely thick before turning off the flame',
            fix: 'Stop when slightly pourable—seviyan absorbs milk as it cools and thickens naturally.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Dried dates (chuhara), soaked & chopped',
            swap: 'Instead of soft seedless dates',
            impact: 'Traditional Eid choice; soak 2 hours in warm milk before simmering.'
          },
          {
            ingredient: '2 tbsp condensed milk (reduce sugar to 1/2 cup)',
            swap: 'For extra-rich creamy body',
            impact: 'Gives quick mithai-shop richness in half the simmering time.'
          },
          {
            ingredient: 'Saffron strands (1 pinch)',
            swap: 'Optional festive glow',
            impact: 'Adds golden colour alongside cardamom and rose water.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: 'Not recommended (milk and vermicelli separate)',
        storageNotes:
          'Cool completely and store in an airtight glass dish; keep extra roasted nuts dry to garnish fresh.',
        reheatingSteps: [
          'Stovetop: stir in 2–4 tbsp warm milk and heat gently on low flame for 3–4 minutes.',
          'Microwave: add a splash of milk, cover loosely, and heat 45 seconds.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Sheer Khurma',
        items: [
          { pairing: 'Crisp ghee-roasted almonds & pistachios', why: 'Scatter fresh on top just before serving for crunch.' },
          { pairing: 'Warm shahi tukda or festive dry fruits', why: 'Completes an Eid dessert spread.' },
          { pairing: 'After Mutton Dum Biryani or kebabs', why: 'Silky sweet milk dessert cools the palate after spiced meats.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Sheer khurma turns too thick', cause: 'Vermicelli absorbed milk on cooling', fix: 'Whisk in 1/4 to 1/2 cup warm milk gently before serving.' },
          { problem: 'Milk curdles slightly', cause: 'Sour dates or high boiling with sugar', fix: 'Simmer fresh milk gently and add sugar only after dates and seviyan cook.' },
          { problem: 'Vermicelli turns mushy', cause: 'Skipped ghee roasting or over-boiled', fix: 'Roast seviyan 5 minutes in ghee and simmer only 7 minutes.' },
          { problem: 'Nuts turn soft in the bowl', cause: 'Simmered all nuts inside milk', fix: 'Reserve ghee-roasted nuts on a plate and top right before serving.' },
          { problem: 'Too sweet', cause: 'Sweet dates + full sugar', fix: 'Thin with 1/2 cup warm unsweetened milk and a pinch of cardamom.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'घी में भुनी सेंवई, खजूर वाले दूध, सही गाढ़ेपन और भंडारण के पाँच व्यावहारिक नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'बिना घी में भुने कच्ची सेंवई सीधे दूध में डाल देना',
            fix: '1 बड़े चम्मच देसी घी में सेंवई को 5 मिनट हल्का सुनहरा भूनें ताकि दाने अलग रहें और लेई न बने।'
          },
          {
            mistake: 'खजूर और दूध को तेज़ आँच पर बिना चलाए उबालना',
            fix: 'मध्यम-धीमी आँच पर 10 मिनट चलाते हुए पकाएँ ताकि दूध तले में न लगे और उफने नहीं।'
          },
          {
            mistake: 'कड़ाही में ही बहुत ज़्यादा गाढ़ा होने तक पका लेना',
            fix: 'हल्का पतला रहते ही गैस बंद करें क्योंकि ठंडा होने पर सेंवई दूध सोखकर गाढ़ी हो जाती है।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'भिगोया और कटा छुहारा',
            swap: 'ताज़े बीज रहित खजूर के बदले',
            impact: 'पारंपरिक ईद स्वाद के लिए 2 घंटे गुनगुने दूध में भिगोकर पकाएँ।'
          },
          {
            ingredient: '2 बड़े चम्मच कंडेंस्ड मिल्क (चीनी 1/2 कटोरी करें)',
            swap: 'ज़्यादा क्रीमी गाढ़ेपन के लिए',
            impact: 'कम समय में रबड़ी जैसा स्वाद मिलता है।'
          },
          {
            ingredient: 'केसर के धागे (1 चुटकी)',
            swap: 'शाही रंग व खुशबू के लिए',
            impact: 'इलायची और गुलाब जल के साथ सुनहरा रंग लाता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: 'फ़्रीज़ न करें (दूध व सेंवई अलग हो जाते हैं)',
        storageNotes:
          'ठंडा होने पर काँच के एयरटाइट डिब्बे में रखें; भुने मेवे अलग रखकर परोसते समय ऊपर डालें।',
        reheatingSteps: [
          'गैस पर: 2–4 बड़े चम्मच गुनगुना दूध मिलाकर धीमी आँच पर 3–4 मिनट गर्म करें।',
          'माइक्रोवेव में: थोड़ा दूध डालकर ढीला ढकें और 45 सेकंड गर्म करें।'
        ]
      },
      servingSuggestions: {
        heading: 'शीर खुरमा के साथ क्या परोसें',
        items: [
          { pairing: 'घी में भुने कटे बादाम और पिस्ता', why: 'परोसते समय ऊपर डालने से हर चम्मच में कुरकुरापन आता है।' },
          { pairing: 'गरमा-गरम शाही टुकड़ा', why: 'ईद की दावत की मिठाई थाली को पूरा करता है।' },
          { pairing: 'मटन दम बिरयानी या कबाब के बाद', why: 'मसालेदार भोजन के बाद ठंडा या गुनगुना शीर खुरमा सुकून देता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'शीर खुरमा बहुत गाढ़ा हो जाए', cause: 'ठंडा होने पर सेंवई का दूध सोखना', fix: 'परोसने से पहले 1/4–1/2 कप गुनगुना दूध धीरे-धीरे मिलाएँ।' },
          { problem: 'दूध हल्का फटा दिखे', cause: 'तेज़ आँच पर चीनी या खजूर पकाना', fix: 'ताज़ा दूध धीमी आँच पर उबालें और अंत में चीनी डालें।' },
          { problem: 'सेंवई गलकर लेई बने', cause: 'बिना भुने डालना या ज़्यादा पकाना', fix: '5 मिनट घी में भूनें और दूध में केवल 7 मिनट पकाएँ।' },
          { problem: 'मेवे नरम पड़ जाएँ', cause: 'सारे मेवे दूध में उबाल देना', fix: 'भुने मेवे अलग प्लेट में रखें और परोसते समय ऊपर सजाएँ।' },
          { problem: 'बहुत ज़्यादा मीठा लगे', cause: 'मीठे खजूर और पूरी चीनी', fix: '1/2 कप बिना चीनी का गुनगुना दूध और थोड़ी इलायची मिलाएँ।' }
        ]
      }
    }
  },

  'kesari-thandai': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for silky nut-seed paste, gentle milk infusion, straining and chilled storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Grinding dry nuts, poppy seeds, and peppercorns without soaking',
            fix: 'Soak almonds, cashews, khus khus, fennel, and pepper for at least 30 minutes so they blend silky-smooth.'
          },
          {
            mistake: 'Boiling the nut-spiced milk violently on high heat',
            fix: 'Simmer gently for 5 minutes while stirring so cardamom and pepper infuse without scorching.'
          },
          {
            mistake: 'Serving thandai lukewarm right off the stove',
            fix: 'Strain and chill for at least 2 hours—thandai flavours bloom best ice-cold.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Melon seeds (magaz, 2 tbsp)',
            swap: 'Classic cooling boost',
            impact: 'Traditional Banarasi addition; soak and grind with the almonds and poppy seeds.'
          },
          {
            ingredient: 'Almond milk or oat milk',
            swap: 'For a dairy-free thandai',
            impact: 'Warm gently with the nut paste instead of boiling hard.'
          },
          {
            ingredient: 'Rose water (1/2 tsp)',
            swap: 'If out of dried rose petals',
            impact: 'Stir in off the heat for the same floral Holi fragrance.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Serving & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days (in sealed glass bottle)',
        freezerDays: 'Not recommended (dairy separates)',
        storageNotes:
          'Shake the chilled bottle well before pouring, as fine nut solids naturally settle at the bottom.',
        reheatingSteps: [
          'Always serve chilled—never reheat.',
          'You can freeze the ground nut-spice paste in ice cube trays for 1 month and blend into cold milk anytime.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Kesari Thandai',
        items: [
          { pairing: 'Baked or fried mawa gujiya', why: 'Crisp sweet gujiya and cool peppery thandai are Holi classics.' },
          { pairing: 'Dahi bhalla or aloo chaat', why: 'Refreshing spiced milk cools the palate after tangy chaat.' },
          { pairing: 'Namkeen mathri', why: 'Savoury crunch balances sweet saffron-almond milk.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Thandai feels gritty', cause: 'Short soaking or coarse grinding', fix: 'Soak poppy seeds 30+ mins, blend with cold milk, and strain through muslin.' },
          { problem: 'Too spicy from pepper', cause: 'Extra black peppercorns', fix: 'Dilute with 1/2 cup chilled milk and 1 tsp sugar.' },
          { problem: 'Milk scorched while simmering', cause: 'High flame on thick nut paste', fix: 'Stir continuously on low-medium flame for just 5 minutes.' },
          { problem: 'Nut layer separates in fridge', cause: 'Natural settling of almond paste', fix: 'Shake bottle briskly or stir well before serving.' },
          { problem: 'Lacks floral aroma', cause: 'Old spices or skipped rose petals', fix: 'Add 1/4 tsp fresh cardamom powder and a drop of rose water.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'चिकना बादाम-खसखस पेस्ट, धीमी आँच पर पकाने, छानने और ठंडा परोसने के पाँच मुख्य नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'बादाम, खसखस और काली मिर्च को बिना भिगोए पीसना',
            fix: 'कम से कम 30 मिनट भिगोकर पीसें ताकि पेस्ट बिल्कुल चिकना बने और गले में न लगे।'
          },
          {
            mistake: 'मेवे वाला दूध तेज़ आँच पर उबालना',
            fix: 'धीमी आँच पर केवल 5 मिनट चलाते हुए पकाएँ ताकि तले में न लगे।'
          },
          {
            mistake: 'ठंडाई को बिना ठंडा किए तुरंत परोस देना',
            fix: 'छानकर कम से कम 2 घंटे फ्रिज में ठंडा करें—ठंडी होने पर ही असली स्वाद खिलता है।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'खरबूजे के बीज (मगज, 2 बड़े चम्मच)',
            swap: 'पारंपरिक ठंडक के लिए',
            impact: 'बनारसी ठंडाई का मुख्य हिस्सा; बादाम-खसखस के साथ भिगोकर पीसें।'
          },
          {
            ingredient: 'बादाम या ओट मिल्क',
            swap: 'डेयरी-फ़्री ठंडाई के लिए',
            impact: 'तेज़ उबालने के बजाय हल्का गुनगुना कर छान लें।'
          },
          {
            ingredient: 'गुलाब जल (1/2 छोटा चम्मच)',
            swap: 'सूखी गुलाब पंखुड़ियों के बदले',
            impact: 'ठंडाई में वही ताज़ी फूलों की खुशबू देता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, परोसने का तरीका और शेल्फ़-लाइफ़',
        fridgeDays: '3 दिन (काँच की बंद बोतल में)',
        freezerDays: 'फ़्रीज़ न करें (दूध फट सकता है)',
        storageNotes:
          'फ्रिज में मेवे नीचे बैठ जाते हैं, इसलिए परोसने से पहले बोतल को अच्छी तरह हिला लें।',
        reheatingSteps: [
          'हमेशा ठंडी परोसें—इसे गर्म न करें।',
          'चाहें तो पिसा ठंडाई पेस्ट आइस-क्यूब ट्रे में 1 महीने फ़्रीज़ कर जब चाहें ठंडे दूध में घोलें।'
        ]
      },
      servingSuggestions: {
        heading: 'केसरी ठंडाई के साथ क्या परोसें',
        items: [
          { pairing: 'मावा गुझिया', why: 'होली पर खस्ता मीठी गुझिया के साथ ठंडी ठंडाई सबसे प्रिय जोड़ी है।' },
          { pairing: 'दही भल्ला या आलू चाट', why: 'चटपटी चाट के बाद केसरिया ठंडाई ताज़गी देती है।' },
          { pairing: 'नमकीन मठरी', why: 'मीठे-मसालेदार दूध के साथ कुरकुरा नमकीन साथ।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'पीने में दरदरापन लगे', cause: 'कम भिगोना या मोटा पीसना', fix: '30 मिनट भिगोकर बारीक पीसें और मलमल के कपड़े या छलनी से छानें।' },
          { problem: 'काली मिर्च का तीखापन ज़्यादा लगे', cause: 'मिर्च अधिक पड़ना', fix: '1/2 कप ठंडा दूध और 1 छोटा चम्मच चीनी मिला लें।' },
          { problem: 'दूध तले में लग जाए', cause: 'तेज़ आँच पर गाढ़ा पेस्ट', fix: 'धीमी आँच पर लगातार चलाते हुए केवल 5 मिनट पकाएँ।' },
          { problem: 'बोतल में परत अलग दिखे', cause: 'बादाम पेस्ट नीचे बैठना', fix: 'परोसने से पहले बोतल अच्छी तरह हिलाएँ।' },
          { problem: 'खुशबू कम लगे', cause: 'पुराने मसाले या गुलाब न डालना', fix: '1/4 छोटा चम्मच ताज़ी इलायची व 2 बूंद गुलाब जल मिलाएँ।' }
        ]
      }
    }
  },

  'kuttu-puri-aloo': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for crack-free kuttu dough, puffed frying, vrat aloo tempering and serving.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Kneading kuttu atta with cold water',
            fix: 'Always knead with 0.75 cup warm water and rest 15 minutes so gluten-free buckwheat binds smoothly.'
          },
          {
            mistake: 'Pressing hard with a rolling pin on dry flour',
            fix: 'Roll gently between greased plastic sheets or pat with oiled palms so edges never crack.'
          },
          {
            mistake: 'Letting kneaded kuttu dough sit for hours before frying',
            fix: 'Fry within 20–30 minutes—kuttu dough absorbs moisture and turns sticky if left too long.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: '1 small mashed boiled potato in the dough',
            swap: 'For extra-soft, easy-to-roll pooris',
            impact: 'Binds kuttu flour cleanly and keeps pooris pliable without cracking.'
          },
          {
            ingredient: 'Singhara (water chestnut) or rajgira flour',
            swap: 'Instead of kuttu atta',
            impact: 'Both are vrat-safe; use the same warm-water kneading method.'
          },
          {
            ingredient: 'Amchur or tomato (if allowed in your vrat)',
            swap: 'Instead of lemon juice',
            impact: 'Adds tangy contrast to cumin-ginger vrat potatoes.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '2 days (vrat aloo only)',
        freezerDays: 'Not recommended',
        storageNotes:
          'Eat kuttu pooris hot and crisp right away; store leftover vrat aloo in a sealed glass box.',
        reheatingSteps: [
          'Vrat aloo: warm in a small pan on low flame for 2–3 minutes with 1 tbsp water.',
          'Kuttu poori: re-crisp briefly in an air fryer at 175°C for 2 minutes if needed.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Kuttu Puri Aloo',
        items: [
          { pairing: 'Chilled cucumber-mint or pomegranate raita', why: 'Cools down warm buckwheat pooris during fasting.' },
          { pairing: 'Samak rice kheer or makhana kheer', why: 'Completes a traditional Navratri vrat thali.' },
          { pairing: 'Vrat green coriander chutney', why: 'Made with sendha namak, ginger, and lemon for fresh zing.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Dough cracks while rolling', cause: 'Cold water or dry dough', fix: 'Knead with warm water (or 1 mashed boiled potato) and roll on greased sheet.' },
          { problem: 'Pooris turn dark and soggy', cause: 'Oil too cool or dough rested too long', fix: 'Fry promptly in medium-hot oil so pooris puff quickly.' },
          { problem: 'Pooris do not puff up', cause: 'Rolled unevenly or cracked edges', fix: 'Keep rounds slightly thick (3 mm) and press gently with a slotted spoon in hot oil.' },
          { problem: 'Vrat aloo sticks to pan', cause: 'Dry pan or high flame', fix: 'Cook covered on low flame with a 2 tbsp splash of water.' },
          { problem: 'Pooris taste slightly bitter', cause: 'Old stored kuttu flour', fix: 'Always use fresh-milled kuttu atta stored in the fridge.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'बिना टूटे कुट्टू आटा गूँथने, फूली पूरियाँ तलने, व्रत आलू और परोसने के पाँच मुख्य नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'ठंडे पानी से कुट्टू का आटा गूँथना',
            fix: 'हमेशा 0.75 कटोरी गुनगुने पानी से गूँथकर 15 मिनट रखें ताकि बिना ग्लूटेन वाला आटा अच्छी तरह बंधे।'
          },
          {
            mistake: 'सूखे आटे पर ज़ोर से बेलन चलाना',
            fix: 'चिकनी पन्नी के बीच हल्के हाथ से बेलें या तेल लगे हाथों से थपथपाकर गोल करें।'
          },
          {
            mistake: 'गूँथे हुए कुट्टू आटे को घंटों रख छोड़ना',
            fix: '20–30 मिनट के भीतर तल लें—ज़्यादा देर रखने से आटा ढीला और चिपचिपा हो जाता है।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'आटे में 1 छोटा उबला मसला आलू',
            swap: 'आसानी से बेलने और नरम पूरी के लिए',
            impact: 'कुट्टू आटा बिल्कुल नहीं टूटता और पूरियाँ फूली-फूली बनती हैं।'
          },
          {
            ingredient: 'सिंघाड़ा या राजगिरा आटा',
            swap: 'कुट्टू आटे के बदले',
            impact: 'दोनों व्रत के लिए उपयुक्त हैं; गुनगुने पानी से ही गूँथें।'
          },
          {
            ingredient: 'अमचूर पाउडर',
            swap: 'नींबू रस के बदले',
            impact: 'जीरा-अदरक वाले व्रत आलू में चटपटी खटास लाता है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '2 दिन (केवल व्रत आलू)',
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes:
          'कुट्टू पूरी ताज़ी गरमा-गरम खाने में ही अच्छी लगती है; बचा हुआ व्रत आलू फ्रिज में रख सकते हैं।',
        reheatingSteps: [
          'व्रत आलू: पैन में 1 बड़ा चम्मच पानी डालकर धीमी आँच पर 2–3 मिनट गर्म करें।',
          'कुट्टू पूरी: ज़रूरत हो तो एयर-फ्रायर में 175°C पर 2 मिनट गरम करें।'
        ]
      },
      servingSuggestions: {
        heading: 'कुट्टू पूरी आलू के साथ क्या परोसें',
        items: [
          { pairing: 'ठंडा खीरा-पुदीना या अनार रायता', why: 'गरम कुट्टू पूरी के साथ पेट को ठंडक देता है।' },
          { pairing: 'समा चावल या मखाना खीर', why: 'नवरात्रि व्रत की संपूर्ण थाली तैयार करता है।' },
          { pairing: 'सेंधा नमक वाली हरी धनिया चटनी', why: 'ताज़गी और चटपटा स्वाद बढ़ाती है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'बेलते समय पूरी फट जाए', cause: 'ठंडा पानी या सूखा आटा', fix: 'गुनगुने पानी से गूँथें और चिकनी पन्नी पर हल्के हाथ से बेलें।' },
          { problem: 'पूरी ज़्यादा तेल पिए', cause: 'तेल ठंडा या आटा ज़्यादा गीला', fix: 'मध्यम-तेज़ तेल में तुरंत तलें और आटा सख़्त रखें।' },
          { problem: 'पूरी फूले नहीं', cause: 'किनारे फटना या असमान मोटाई', fix: '3 मिमी बराबर मोटाई रखें और तेल में कलछी से हल्का दबाएँ।' },
          { problem: 'व्रत आलू कड़ाही में चिपके', cause: 'तेज़ आँच या सूखा पैन', fix: '2 बड़े चम्मच पानी छिड़ककर ढकें और धीमी आँच पर पकाएँ।' },
          { problem: 'पूरी में हल्की कड़वाहट आए', cause: 'पुराना रखा कुट्टू आटा', fix: 'हमेशा ताज़ा पिसा हुआ कुट्टू आटा इस्तेमाल करें।' }
        ]
      }
    }
  },

  'seviyan-kheer': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for ghee-roasted vermicelli, creamy milk reduction, consistency and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Skipping the 5-minute ghee roast before boiling vermicelli in milk',
            fix: 'Roast thin seviyan gently in 1 tbsp desi ghee until golden so strands stay silky and separate.'
          },
          {
            mistake: 'Adding sugar while milk is boiling hard or before seviyan softens',
            fix: 'Simmer vermicelli 7 minutes until tender first, then stir in sugar on low heat for 3 minutes.'
          },
          {
            mistake: 'Cooking until very thick in the pan',
            fix: 'Turn off heat when slightly pourable—seviyan kheer thickens naturally as it cools.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Pre-roasted vermicelli (halve roasting time)',
            swap: 'Instead of raw thin seviyan',
            impact: 'Warm in ghee for just 2 minutes so it stays fragrant without darkening.'
          },
          {
            ingredient: 'Condensed milk (1/4 cup, halve sugar)',
            swap: 'For quick extra-creamy kheer',
            impact: 'Adds rich mithai-shop body in less simmering time.'
          },
          {
            ingredient: 'Jaggery syrup (warmed separately)',
            swap: 'Instead of white sugar',
            impact: 'Cool kheer slightly off the heat before stirring in jaggery so milk never curdles.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3 days',
        freezerDays: 'Not recommended (milk separates)',
        storageNotes:
          'Cool completely and store in an airtight glass container; enjoys well warm or chilled.',
        reheatingSteps: [
          'Stovetop: whisk in 2–3 tbsp warm milk and heat gently on low flame 3 minutes.',
          'Microwave: add a splash of milk, cover loosely, and heat 45 seconds.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Seviyan Kheer',
        items: [
          { pairing: 'Hot pooris & aloo sabzi', why: 'Classic Indian festive brunch combo for pooja and Sundays.' },
          { pairing: 'Crisp salted cashews or mathri', why: 'Savoury crunch balances sweet cardamom milk.' },
          { pairing: 'Fresh mango cubes or rose petals', why: 'Brightens chilled summer bowls.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Kheer turns solid or pasty', cause: 'Too much vermicelli or over-cooked', fix: 'Stir in 1/2 cup warm milk gently to loosen to creamy consistency.' },
          { problem: 'Milk scorches at bottom', cause: 'High heat or thin pan', fix: 'Use a heavy kadhai and stir frequently while reducing milk.' },
          { problem: 'Vermicelli tastes raw or stiff', cause: 'Simmered under 7 minutes', fix: 'Simmer on low heat 2–3 minutes more until strands turn silky.' },
          { problem: 'Raisins curdle the milk', cause: 'Sour raisins boiled long', fix: 'Toast raisins in ghee separately and add only at the very end.' },
          { problem: 'Kheer lacks richness', cause: 'Skipped initial 10-min milk reduction', fix: 'Simmer full-cream milk 10 minutes before adding vermicelli.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'घी में भुनी सेंवई, गाढ़ा मलाईदार दूध, सही बनावट और भंडारण के पाँच व्यावहारिक नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'बिना घी में भुने सेंवई को सीधे दूध में उबाल देना',
            fix: '1 बड़े चम्मच देसी घी में 5 मिनट सुनहरा भूनें ताकि सेंवई अलग-अलग रहे और चिपके नहीं।'
          },
          {
            mistake: 'सेंवई गलने से पहले ही चीनी डाल देना',
            fix: 'पहले दूध में सेंवई को 7 मिनट नरम पकाएँ, फिर धीमी आँच पर चीनी डालकर 3 मिनट पकाएँ।'
          },
          {
            mistake: 'कड़ाही में ही बहुत गाढ़ी होने तक पकाना',
            fix: 'हल्का पतला रहते ही गैस बंद करें—ठंडी होने पर सेंवई दूध सोखकर गाढ़ी हो जाती है।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'पहले से भुनी सेंवई',
            swap: 'कच्ची सेंवई के बदले',
            impact: 'घी में केवल 2 मिनट हल्का सेंकें ताकि जले नहीं और खुशबू आए।'
          },
          {
            ingredient: 'कंडेंस्ड मिल्क (1/4 कप, चीनी आधी करें)',
            swap: 'अधिक क्रीमी स्वाद के लिए',
            impact: 'कम समय में रबड़ी जैसा गाढ़ापन मिलता है।'
          },
          {
            ingredient: 'गुड़ की चाशनी (अलग से ठंडी की हुई)',
            swap: 'सफ़ेद चीनी के बदले',
            impact: 'खीर हल्की ठंडी होने पर मिलाएँ ताकि दूध न फटे।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '3 दिन',
        freezerDays: 'फ़्रीज़ न करें (दूध अलग हो जाता है)',
        storageNotes:
          'ठंडी होने पर काँच के एयरटाइट डिब्बे में रखें; यह गरम और ठंडी दोनों तरह स्वादिष्ट लगती है।',
        reheatingSteps: [
          'गैस पर: 2–3 बड़े चम्मच गुनगुना दूध मिलाकर धीमी आँच पर 3 मिनट गर्म करें।',
          'माइक्रोवेव में: थोड़ा दूध डालकर ढीला ढकें और 45 सेकंड गर्म करें।'
        ]
      },
      servingSuggestions: {
        heading: 'सेंवई खीर के साथ क्या परोसें',
        items: [
          { pairing: 'गरमा-गरम पूरी और आलू सब्ज़ी', why: 'पूजा और रविवार के नाश्ते की पारंपरिक जोड़ी।' },
          { pairing: 'खस्ता मठरी या नमकीन काजू', why: 'मीठी इलायची खीर के साथ हल्का नमकीन संतुलन।' },
          { pairing: 'ताज़ा आम के टुकड़े या गुलाब की पंखुड़ियाँ', why: 'ठंडी खीर में ताज़गी भरती हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'खीर बहुत गाढ़ी जम जाए', cause: 'सेंवई ने दूध सोख लिया', fix: 'परोसने से पहले 1/2 कप गुनगुना दूध धीरे-धीरे मिलाएँ।' },
          { problem: 'तले में दूध लग जाए', cause: 'तेज़ आँच या पतली कड़ाही', fix: 'भारी कड़ाही में लगातार चलाते हुए पकाएँ।' },
          { problem: 'सेंवई कड़क लगे', cause: '7 मिनट से कम उबलना', fix: 'धीमी आँच पर 2–3 मिनट और नरम होने तक पकाएँ।' },
          { problem: 'किशमिश से दूध फट जाए', cause: 'खट्टी किशमिश ज़्यादा उबालना', fix: 'किशमिश अलग घी में तलकर बिल्कुल अंत में डालें।' },
          { problem: 'खीर पतली और हल्की लगे', cause: 'शुरुआत में दूध 10 मिनट गाढ़ा न करना', fix: 'सेंवई से पहले फ़ुल क्रीम दूध को 10 मिनट धीमे पकाएँ।' }
        ]
      }
    }
  },

  'ukadiche-modak': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for crack-free rice-flour ukad dough, juicy coconut-jaggery saran, pleating and steaming.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Kneading the rice flour dough after it has gone cold',
            fix: 'Knead the steamed ukad while still warm (using greased palms) for 5 minutes until silky and crack-free.'
          },
          {
            mistake: 'Over-cooking the coconut-jaggery filling until dry and hard',
            fix: 'Cook just 5 minutes until jaggery melts and coats the coconut—over-cooking turns the saran chewy.'
          },
          {
            mistake: 'Steaming modaks longer than 10 minutes on dry plates',
            fix: 'Line the steamer with a greased banana leaf or parchment and steam exactly 10 minutes so skins stay soft.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Store-bought fine idiyappam / modak rice flour',
            swap: 'Instead of home-milled kolam rice flour',
            impact: 'Choose ultra-fine, silky rice flour so the ukad stretches without tearing.'
          },
          {
            ingredient: 'Nutmeg pinch (jaiphal) + toasted poppy seeds',
            swap: 'Classic Maharashtrian saran boost',
            impact: 'Adds traditional Ganesh Chaturthi warmth alongside cardamom.'
          },
          {
            ingredient: 'Water-only ukad (omit 0.25 cup milk)',
            swap: 'For dairy-free modaks',
            impact: 'Use 1.25 cups water total; modaks stay translucent and slightly firmer.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '2–3 days',
        freezerDays: '1 month (steamed & wrapped)',
        storageNotes:
          'Cool briefly and store in an airtight box in the fridge; cold rice flour firms up until reheated.',
        reheatingSteps: [
          'Steamer: steam over boiling water for 2–3 minutes until soft and warm again.',
          'Microwave: wrap in a damp paper towel and heat 20–30 seconds.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Ukadiche Modak',
        items: [
          { pairing: 'Warm melted desi ghee', why: 'Spoon 1/2 tsp pure ghee over split hot modaks—the classic way.' },
          { pairing: 'Saffron-cardamom warm milk', why: 'Gentle festive pairing for Ganesh Chaturthi prasad.' },
          { pairing: 'Salted poha chivda', why: 'Crisp savoury snack to balance sweet coconut-jaggery modaks.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Dough cracks while shaping cups', cause: 'Flour too coarse or dough dry/cold', fix: 'Knead warm with 1 tbsp warm water and grease palms with ghee.' },
          { problem: 'Modaks burst during steaming', cause: 'Thin spots in cup or wet filling', fix: 'Keep cup walls even, cool saran completely, and do not overfill.' },
          { problem: 'Filling turns hard inside', cause: 'Jaggery boiled past melt stage', fix: 'Turn off flame as soon as jaggery melts into coconut (~5 mins).' },
          { problem: 'Modaks stick to steamer plate', cause: 'Plate not greased', fix: 'Line with a ghee-brushed banana leaf or perforated parchment.' },
          { problem: 'Skins feel dry or rubbery', cause: 'Steamed past 10–12 minutes', fix: 'Dip modaks briefly in water before steaming and steam only 10 minutes.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'बिना दरार वाला चावल का आटा (उकड़), रसीला नारियल-गुड़ भरावन, चुन्नट मोड़ने और भाप में पकाने के पाँच नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'चावल के आटे को ठंडा होने के बाद मसलना',
            fix: 'उकड़ हल्का गुनगुना रहते ही घी लगे हाथों से 5 मिनट चिकना मसलें ताकि मोदक फटें नहीं।'
          },
          {
            mistake: 'नारियल-गुड़ का भरावन बहुत ज़्यादा पकाकर कड़ा कर देना',
            fix: 'केवल 5 मिनट गुड़ पिघलने व नमी सूखने तक पकाएँ—ज़्यादा पकाने से भरावन सख़्त हो जाता है।'
          },
          {
            mistake: '10 मिनट से ज़्यादा भाप देना या प्लेट चिकनी न करना',
            fix: 'घी लगे केले के पत्ते या बटर पेपर पर ठीक 10 मिनट भाप में पकाएँ ताकि परत मुलायम रहे।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'बारीक इडियप्पम या मोदक चावल का आटा',
            swap: 'घर के पिसे चावल आटे के बदले',
            impact: 'अति-बारीक आटा चुनें ताकि आटा बिना टूटे पतला फैल सके।'
          },
          {
            ingredient: 'चुटकी भर जायफल + भुना खसखस',
            swap: 'पारंपरिक सारण स्वाद के लिए',
            impact: 'गणेश चतुर्थी के मोदक में इलायची के साथ शाही खुशबू जोड़ता है।'
          },
          {
            ingredient: 'केवल पानी से उकड़ (दूध छोड़कर)',
            swap: 'डेयरी-फ़्री मोदक के लिए',
            impact: 'कुल 1.25 कटोरी पानी लें—मोदक अधिक पारदर्शी बनेंगे।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '2–3 दिन',
        freezerDays: '1 महीना (भाप में पके व पैक किए)',
        storageNotes:
          'ठंडा होने पर एयरटाइट डिब्बे में फ्रिज में रखें; दोबारा भाप देने पर फिर से नरम हो जाते हैं।',
        reheatingSteps: [
          'स्टीमर में: उबलते पानी की भाप पर 2–3 मिनट गर्म करें—ताज़े जैसे मुलायम हो जाएँगे।',
          'माइक्रोवेव में: गीले टिश्यू पेपर में लपेटकर 20–30 सेकंड गर्म करें।'
        ]
      },
      servingSuggestions: {
        heading: 'उकडीचे मोदक के साथ क्या परोसें',
        items: [
          { pairing: 'शुद्ध पिघला देसी घी', why: 'गरम मोदक पर आधा चम्मच देसी घी डालकर खाना पारंपरिक तरीका है।' },
          { pairing: 'केसर-इलायची वाला गुनगुना दूध', why: 'गणेश चतुर्थी प्रसाद के साथ हल्का और सुकून भरा मेल।' },
          { pairing: 'नमकीन पोहा चिवड़ा', why: 'मीठे मोदक के साथ कुरकुरा नमकीन संतुलन।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'आटा बेलते या मोड़ते समय फटे', cause: 'मोटा आटा या ठंडा/सूखा गूँथना', fix: 'गुनगुना रहते ही 1 बड़ा चम्मच गरम पानी व घी लगाकर मसलें।' },
          { problem: 'भाप में मोदक खुल जाएँ', cause: 'पतली परत या गीला भरावन', fix: 'चोटी अच्छी तरह दबाकर बंद करें और भरावन ठंडा करके भरें।' },
          { problem: 'अंदर का भरावन सख़्त हो', cause: 'गुड़ ज़्यादा देर पकाना', fix: 'गुड़ पिघलकर लिपटते ही (~5 मिनट) गैस बंद कर दें।' },
          { problem: 'थाली में मोदक चिपकें', cause: 'थाली चिकनी न होना', fix: 'घी लगा केला पत्ता या छेद वाला बटर पेपर बिछाएँ।' },
          { problem: 'परत सूखी या रबड़ जैसी लगे', cause: '10 मिनट से ज़्यादा भाप देना', fix: 'भाप देने से पहले मोदक पर हल्का पानी छिड़कें और केवल 10 मिनट पकाएँ।' }
        ]
      }
    }
  },

  'masoor-dal-tadka': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro:
        'Five quick reference blocks for 10-minute cooker-free lentils, smooth texture, crisp garlic tadka and storage.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          {
            mistake: 'Cooking masoor dal on high rolling boil until water evaporates too fast',
            fix: 'Simmer gently on medium-low heat for 10 minutes so the lentils turn creamy without sticking.'
          },
          {
            mistake: 'Adding red chilli powder into piping hot ghee on the flame',
            fix: 'Turn off the tadka flame after frying garlic golden, then stir in red chilli powder so it stays bright red.'
          },
          {
            mistake: 'Skipping the thorough rinse before boiling',
            fix: 'Rinse split red lentils 2–3 times until water runs clear to remove starchy surface foam.'
          }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          {
            ingredient: 'Half masoor + half yellow moong dal',
            swap: 'For an extra-light digestive dal',
            impact: 'Cooks in the same 10–12 minute pot simmer with milder flavour.'
          },
          {
            ingredient: 'Pinch of hing (asafoetida)',
            swap: 'Optional digestive boost',
            impact: 'Bloom in ghee right with cumin seeds for classic North Indian aroma.'
          },
          {
            ingredient: 'Fresh spinach leaves (1 cup chopped)',
            swap: 'Folded in during last 3 minutes',
            impact: 'Turns everyday dal into nutritious palak masoor dal.'
          }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: '3–4 days',
        freezerDays: '1 month (in airtight portions)',
        storageNotes:
          'Masoor dal thickens as it cools; stir in a splash of hot water when reheating.',
        reheatingSteps: [
          'Stovetop: whisk in 2–4 tbsp water and simmer on low flame for 3 minutes.',
          'Microwave: stir in 2 tbsp water, cover loosely, and heat 45 seconds.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Masoor Dal Tadka',
        items: [
          { pairing: 'Steamed basmati or jeera rice', why: 'Classic comforting 20-minute weeknight dal-chawal.' },
          { pairing: 'Soft phulkas & aloo bhujia', why: 'Simple homestyle dinner with crisp contrast.' },
          { pairing: 'Roasted papad & lemon wedges', why: 'Adds crunch and fresh citrus brightness.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Dal looks watery instead of creamy', cause: 'Simmered too briefly', fix: 'Mash gently with the back of a ladle and simmer 3–4 minutes uncovered.' },
          { problem: 'Tadka chilli powder turned dark', cause: 'Added over high flame', fix: 'Remove tadka pan from flame before adding red chilli powder.' },
          { problem: 'Dal sticks to pot bottom', cause: 'High heat or un-stirred', fix: 'Simmer on medium-low heat and stir every 3 minutes.' },
          { problem: 'Dal turns too thick in fridge', cause: 'Natural lentil starch setting', fix: 'Whisk in hot water 2 tbsp at a time while warming.' },
          { problem: 'Garlic in tadka tastes bitter', cause: 'Fried past golden', fix: 'Pull pan off flame as soon as garlic slices turn light golden.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro:
        'बिना कुकर 10 मिनट में दाल गलाने, क्रीमी बनावट, सुनहरे लहसुन तड़के और भंडारण के पाँच नियम।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          {
            mistake: 'तेज़ आँच पर पकाकर सारा पानी सुखा देना',
            fix: 'मध्यम-धीमी आँच पर 10 मिनट पकाएँ ताकि दाल बिना चिपके मखमली व क्रीमी बने।'
          },
          {
            mistake: 'गरम गैस पर ही घी में लाल मिर्च पाउडर डाल देना',
            fix: 'लहसुन सुनहरा होने पर गैस बंद करें, फिर लाल मिर्च पाउडर डालें ताकि रंग सुर्ख लाल रहे।'
          },
          {
            mistake: 'दाल को बिना अच्छी तरह धोए उबालना',
            fix: 'मसूर दाल को 2–3 बार साफ़ पानी से धोएँ ताकि झाग कम बने और स्वाद साफ़ आए।'
          }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          {
            ingredient: 'आधी मसूर + आधी धुली मूंग दाल',
            swap: 'और हल्की सुपाच्य दाल के लिए',
            impact: 'उतने ही 10–12 मिनट में पकती है और पेट के लिए बेहद हल्की रहती है।'
          },
          {
            ingredient: 'चुटकी भर हींग',
            swap: 'पाचन और खुशबू के लिए',
            impact: 'घी में जीरे के साथ डालें—असली घर जैसा तड़का बनता है।'
          },
          {
            ingredient: '1 कटोरी बारीक कटा पालक',
            swap: 'अंतिम 3 मिनट में मिलाएँ',
            impact: 'पौष्टिक पालक-मसूर दाल तैयार हो जाती है।'
          }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: '3–4 दिन',
        freezerDays: '1 महीना (एयरटाइट डिब्बे में)',
        storageNotes:
          'ठंडी होने पर मसूर दाल गाढ़ी हो जाती है; गर्म करते समय थोड़ा गरम पानी मिलाएँ।',
        reheatingSteps: [
          'गैस पर: 2–4 बड़े चम्मच पानी मिलाकर धीमी आँच पर 3 मिनट चलाएँ।',
          'माइक्रोवेव में: 2 बड़े चम्मच पानी डालकर ढीला ढकें और 45 सेकंड गर्म करें।'
        ]
      },
      servingSuggestions: {
        heading: 'मसूर दाल तड़का के साथ क्या परोसें',
        items: [
          { pairing: 'उबले बासमती चावल या जीरा राइस', why: '20 मिनट में तैयार होने वाला सबसे आरामदायक दाल-चावल।' },
          { pairing: 'नरम फुल्के और आलू भुजिया', why: 'सादा व स्वादिष्ट रात का भोजन।' },
          { pairing: 'भुना पापड़ और नींबू', why: 'कुरकुरापन और ताज़ी खटास जोड़ता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'दाल पानी जैसी पतली दिखे', cause: 'कम देर उबलना', fix: 'करछी के पिछले हिस्से से हल्का मथकर 3–4 मिनट खुला पकाएँ।' },
          { problem: 'तड़के की लाल मिर्च काली पड़ जाए', cause: 'तेज़ आँच पर डालना', fix: 'तड़का पैन गैस से उतारकर ही लाल मिर्च पाउडर डालें।' },
          { problem: 'दाल तले में चिपके', cause: 'तेज़ आँच या न चलाना', fix: 'मध्यम-धीमी आँच पर रखें और हर 3 मिनट में चलाएँ।' },
          { problem: 'फ्रिज में बहुत गाढ़ी हो जाए', cause: 'दाल का स्वाभाविक गाढ़ापन', fix: 'गर्म करते समय 2–2 बड़े चम्मच गरम पानी मिलाएँ।' },
          { problem: 'तड़के का लहसुन कड़वा लगे', cause: 'ज़्यादा भुन जाना', fix: 'हल्का सुनहरा होते ही तुरंत तड़का पैन उतार लें।' }
        ]
      }
    }
  },
  'besan-ladoo': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Melt-in-mouth besan ladoo depends on slow roasting over low heat and letting the mixture cool to warm before adding sugar.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Roasting besan on high heat', fix: 'Roast on the lowest flame for 18–22 minutes, stirring continuously so it turns nutty without burning.' },
          { mistake: 'Adding powdered sugar to hot besan', fix: 'Cool the roasted mixture until lukewarm (about 45°C) before mixing sugar, or it will melt and turn sticky.' },
          { mistake: 'Using too much ghee upfront', fix: 'Start with three-quarters of the ghee and add the rest gradually as the besan releases its own oil.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Coarse besan (mota besan)', swap: 'Fine besan + 2 tbsp fine rava (suji)', impact: 'Restores the classic danedar grainy texture.' },
          { ingredient: 'Boora / tagar', swap: 'Finely ground regular sugar', impact: 'Makes ladoos slightly smoother and less crystalline.' },
          { ingredient: 'Melon seeds (magaj)', swap: 'Finely chopped toasted cashews or almonds', impact: 'Adds a richer nutty crunch.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 21,
        freezerDays: 60,
        storageNotes: 'Store in an airtight steel or glass jar at cool room temperature for up to 2 weeks, or refrigerate up to 3 weeks.',
        reheatingSteps: [
          'Bring refrigerated ladoos to room temperature for 15 minutes before serving so the ghee softens.',
          'Do not microwave directly; gentle room-temperature warming preserves the crumbly texture.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Besan Ladoo',
        items: [
          { pairing: 'Masala chai or cardamom milk', why: 'Balances the rich roasted sweetness.' },
          { pairing: 'Festive thali with namkeen', why: 'Cuts the sweetness with savory crunch.' },
          { pairing: 'Roasted pistachios on top', why: 'Adds color and crisp contrast.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Ladoo sticks to the roof of the mouth', cause: 'Besan under-roasted', fix: 'Return mixture (before sugar) to low heat and roast 5 more minutes.' },
          { problem: 'Mixture is too runny to shape', cause: 'Excess ghee or sugar added while hot', fix: 'Chill 15 minutes or fold in 2 tbsp dry-roasted besan.' },
          { problem: 'Ladoos crumble and won’t bind', cause: 'Too dry or cooled completely', fix: 'Warm 1 tbsp ghee and knead it into the mixture.' },
          { problem: 'Bitter aftertaste', cause: 'Scorched besan at the pan bottom', fix: 'Use a heavy-bottomed kadhai and scrape corners constantly.' },
          { problem: 'Flat shape after resting', cause: 'Shaped while too warm', fix: 'Let mixture cool to lukewarm and re-roll after 10 minutes.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'मुँह में घुलने वाले बेसन लड्डू के लिए धीमी आँच पर धैर्य से भुनना और गुनगुने मिश्रण में ही चीनी मिलाना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'तेज़ आँच पर बेसन भूनना', fix: 'सबसे धीमी आँच पर 18–22 मिनट लगातार चलाते हुए भूनें ताकि बेसन जले बिना सुनहरा हो।' },
          { mistake: 'गरम बेसन में पिसी चीनी डालना', fix: 'मिश्रण को गुनगुना होने दें, वरना चीनी पिघलकर चिपचिपी हो जाएगी।' },
          { mistake: 'शुरू में ही सारा घी डाल देना', fix: 'पहले तीन-चौथाई घी डालें और भुनने के साथ ज़रूरत अनुसार बाकी घी मिलाएँ।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'मोटा बेसन', swap: 'सादा बेसन + 2 बड़े चम्मच बारीक सूजी', impact: 'दानेदार बनावट बरकरार रहती है।' },
          { ingredient: 'बूरा या तगार', swap: 'बारीक पिसी हुई सादी चीनी', impact: 'लड्डू थोड़े ज़्यादा चिकने बनते हैं।' },
          { ingredient: 'खरबूजे के बीज', swap: 'भुने और बारीक कटे काजू या बादाम', impact: 'अधिक मेवेदार स्वाद और क्रंच मिलता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 21,
        freezerDays: 60,
        storageNotes: 'एयरटाइट डिब्बे में कमरे के तापमान पर 2 सप्ताह और फ्रिज में 3 सप्ताह तक ताज़ा रहते हैं।',
        reheatingSteps: [
          'फ्रिज से निकालने के बाद 15 मिनट कमरे के तापमान पर रखें ताकि घी नरम हो जाए।',
          'माइक्रोवेव में सीधे गर्म न करें, इससे लड्डू बिखर सकते हैं।'
        ]
      },
      servingSuggestions: {
        heading: 'बेसन लड्डू के साथ क्या परोसें',
        items: [
          { pairing: 'मसाला चाय या इलायची वाला दूध', why: 'भुने बेसन की मिठास को संतुलित करता है।' },
          { pairing: 'नमकीन या मठरी के साथ त्योहारी थाली', why: 'मीठे और नमकीन का बढ़िया मेल बनता है।' },
          { pairing: 'कटे हुए पिस्ता की सजावट', why: 'रंग और हल्का कुरकुरापन जोड़ता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'लड्डू तालू में चिपके', cause: 'बेसन कच्चा रह जाना', fix: 'चीनी मिलाने से पहले धीमी आँच पर 5 मिनट और भूनें।' },
          { problem: 'मिश्रण बहुत पतला हो जाए', cause: 'ज़्यादा घी या गरम में चीनी डालना', fix: '15 मिनट फ्रिज में रखें या 2 बड़े चम्मच सूखा भुना बेसन मिलाएँ।' },
          { problem: 'लड्डू बँधे नहीं और बिखरें', cause: 'घी कम होना या मिश्रण ज़्यादा ठंडा होना', fix: '1 बड़ा चम्मच गरम घी मिलाकर फिर से बाँधें।' },
          { problem: 'कड़वा स्वाद आए', cause: 'तले में बेसन जल जाना', fix: 'भारी तले की कड़ाही में लगातार चलाते हुए भूनें।' },
          { problem: 'लड्डू रखने पर चपटे हो जाएँ', cause: 'ज़्यादा गरम में गोल करना', fix: 'मिश्रण हल्का ठंडा होने पर दोबारा गोल आकार दें।' }
        ]
      }
    }
  },
  'mawa-gujiya': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Crisp, blister-free mawa gujiya requires firm pastry dough with warm ghee moyan, dry roasted khoya filling, and low-heat frying.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Frying in piping hot oil', fix: 'Slide gujiyas into barely warm ghee or oil on low heat so the crust cooks slowly without bubbles.' },
          { mistake: 'Mixing sugar into hot khoya', fix: 'Cool roasted mawa completely before adding powdered sugar, or the filling turns watery and leaks.' },
          { mistake: 'Weak edge sealing', fix: 'Brush edges lightly with water or maida slurry and press firmly before pleating.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Fresh mawa / khoya', swap: 'Milk powder cooked with 2 tbsp ghee and 3 tbsp milk', impact: 'Gives a reliable, quick homemade khoya texture.' },
          { ingredient: 'Desiccated coconut', swap: '3 tbsp roasted fine suji', impact: 'Keeps the filling dry and extends shelf life.' },
          { ingredient: 'Deep-frying in ghee', swap: 'Neutral oil with 2 tbsp ghee in moyan', impact: 'Lighter finish while keeping traditional aroma.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 10,
        freezerDays: 30,
        storageNotes: 'Cool completely before sealing in an airtight tin; keeps crisp 5 days at room temperature or 10 days refrigerated.',
        reheatingSteps: [
          'Serve at room temperature for peak crispness, or warm 3 minutes in a 160°C oven/air fryer.',
          'Avoid microwaving as steam softens the flaky pastry.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Mawa Gujiya',
        items: [
          { pairing: 'Chilled kesar thandai', why: 'Classic festive pairing that refreshes the palate.' },
          { pairing: 'Namak pare or kachori', why: 'Savory crunch balances the rich sweet filling.' },
          { pairing: 'Warm masala chai', why: 'Complements cardamom and roasted nuts.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Gujiya bursts in oil', cause: 'Overfilling or trapped air pockets', fix: 'Fill only 1.5 tsp per pastry and press out air before sealing.' },
          { problem: 'Bubbles/blisters on crust', cause: 'Oil too hot or dough too soft', fix: 'Knead stiff dough and keep oil on lowest heat.' },
          { problem: 'Crust turns soggy after cooling', cause: 'Insufficient moyan or under-fried', fix: 'Use 1/4 cup ghee per 2 cups flour and fry until pale golden.' },
          { problem: 'Filling tastes dry and powdery', cause: 'Too much coconut or sugar', fix: 'Add 1 tbsp warm ghee and chopped raisins for moisture.' },
          { problem: 'Edges open while frying', cause: 'Dry sealing or thin rolling', fix: 'Use maida-water paste on edges and seal twice.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'खस्ता और बिना फफोले वाली मावा गुजिया के लिए सख्त आटा, ठंडा भुना खोया भरावन और धीमी आँच पर तलना ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'तेज़ गरम घी या तेल में तलना', fix: 'हल्के गुनगुने तेल में धीमी आँच पर तलें ताकि परत कुरकुरी बने और फफोले न पड़ें।' },
          { mistake: 'गरम मावे में चीनी मिलाना', fix: 'खोया पूरी तरह ठंडा होने के बाद ही पिसी चीनी डालें, वरना भरावन पानी छोड़ देगा।' },
          { mistake: 'किनारों को ढीला बंद करना', fix: 'किनारों पर पानी या मैदे का घोल लगाकर कसकर दबाएँ और फिर गूँथें।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'ताज़ा मावा या खोया', swap: '2 बड़े चम्मच घी और 3 बड़े चम्मच दूध में पका मिल्क पाउडर', impact: 'झटपट घर जैसा खोया तैयार होता है।' },
          { ingredient: 'सूखा नारियल बुरादा', swap: '3 बड़े चम्मच भुनी बारीक सूजी', impact: 'भरावन सूखा रहता है और शेल्फ़-लाइफ़ बढ़ती है।' },
          { ingredient: 'तलने के लिए देसी घी', swap: 'सादा तेल + मोयन में 2 बड़े चम्मच घी', impact: 'हल्कापन रहता है और खुशबू भी बनी रहती है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 10,
        freezerDays: 30,
        storageNotes: 'पूरी तरह ठंडी होने पर एयरटाइट डिब्बे में रखें; कमरे के तापमान पर 5 दिन और फ्रिज में 10 दिन ठीक रहती है।',
        reheatingSteps: [
          'सबसे अच्छे कुरकुरेपन के लिए कमरे के तापमान पर परोसें या 160°C ओवन में 3 मिनट गरम करें।',
          'माइक्रोवेव में गरम न करें, इससे परत नरम हो जाती है।'
        ]
      },
      servingSuggestions: {
        heading: 'मावा गुजिया के साथ क्या परोसें',
        items: [
          { pairing: 'ठंडी केसरिया ठंडाई', why: 'होली और त्योहारों का पारंपरिक मेल है।' },
          { pairing: 'नमकपारे या खस्ता मठरी', why: 'मीठे स्वाद के साथ नमकीन संतुलन देता है।' },
          { pairing: 'गरमा-गरम मसाला चाय', why: 'इलायची और मेवों का स्वाद उभरता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'तलते समय गुजिया फट जाए', cause: 'ज़्यादा भरावन या अंदर हवा रहना', fix: 'केवल 1.5 छोटे चम्मच भरावन रखें और हवा निकालकर बंद करें।' },
          { problem: 'ऊपरी परत पर दाने या फफोले आएँ', cause: 'तेल ज़्यादा गरम या आटा नरम होना', fix: 'सख्त आटा गूँथें और धीमी आँच पर तलें।' },
          { problem: 'ठंडी होकर नरम पड़ जाए', cause: 'मोयन कम होना या कम तलना', fix: '2 कप मैदे में 1/4 कप घी मोयन डालें और हल्का सुनहरा तलें।' },
          { problem: 'भरावन ज़्यादा सूखा लगे', cause: 'सूखा नारियल या चीनी अधिक होना', fix: '1 बड़ा चम्मच गुनगुना घी और किशमिश मिलाएँ।' },
          { problem: 'किनारे तेल में खुल जाएँ', cause: 'किनारों पर पानी कम लगना', fix: 'मैदा-पानी की लेई लगाकर किनारों को दो बार दबाएँ।' }
        ]
      }
    }
  },
  'curd-rice': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Creamy, non-sour curd rice stays soft even in a lunchbox when warm mashed rice is cooled with milk before folding in fresh yogurt.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Mixing curd into piping hot rice', fix: 'Cool cooked rice to lukewarm first, or the curd will curdle and separate.' },
          { mistake: 'Skipping milk in lunchbox curd rice', fix: 'Add 1/3 cup milk along with curd so it stays creamy and doesn’t turn sour over hours.' },
          { mistake: 'Using dry, undercooked rice', fix: 'Cook Sona Masoori rice slightly softer with extra water and mash while warm.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Sona Masoori rice', swap: 'Short-grain Ponni or well-cooked parboiled rice', impact: 'Provides the same soft, creamy base.' },
          { ingredient: 'Dairy milk', swap: 'Thin unsweetened coconut milk or extra water', impact: 'Keeps consistency smooth with mild sweetness.' },
          { ingredient: 'Sesame oil for tadka', swap: 'Desi ghee or neutral oil', impact: 'Ghee gives richer aroma while sesame keeps it traditional.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 2,
        freezerDays: 'Not recommended',
        storageNotes: 'Refrigerate in an airtight box up to 2 days; freezing is not recommended as yogurt splits on thawing.',
        reheatingSteps: [
          'Curd rice is best served chilled or at room temperature—do not boil or overheat.',
          'If thickened in the fridge, stir in 2–3 tbsp cold milk or water before serving.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Curd Rice',
        items: [
          { pairing: 'South Indian mango pickle (avakkai)', why: 'Spicy tang cuts through the cooling yogurt.' },
          { pairing: 'Crispy potato fry or papad', why: 'Adds crunch against the creamy rice.' },
          { pairing: 'Pomegranate seeds and grated carrot', why: 'Brings fresh sweetness and color.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Curd rice turns too thick by lunch', cause: 'Rice absorbs moisture as it sits', fix: 'Pack slightly looser by adding 2–3 tbsp extra milk.' },
          { problem: 'Tastes overly sour', cause: 'Old curd or warm weather fermentation', fix: 'Use fresh sweet curd and increase milk ratio.' },
          { problem: 'Curd splits into watery whey', cause: 'Added to hot rice', fix: 'Always cool rice to room temperature before mixing.' },
          { problem: 'Lumpy rice texture', cause: 'Rice mashed after cooling', fix: 'Mash rice lightly while still hot with a spoon.' },
          { problem: 'Tadka tastes raw or burnt', cause: 'Wrong oil temperature', fix: 'Crackle mustard seeds on medium heat, then switch off before curry leaves.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'लंचबॉक्स में भी क्रीमी और बिना खट्टा हुए दही चावल बनाने के लिए नरम पके चावल को ठंडा करके पहले दूध और फिर ताज़ा दही मिलाना ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'गरम-गरम चावल में दही मिलाना', fix: 'चावल को गुनगुना या ठंडा होने दें, वरना दही फटकर पानी छोड़ देगा।' },
          { mistake: 'टिफ़िन के लिए दूध न डालना', fix: 'दही के साथ 1/3 कप दूध ज़रूर मिलाएँ ताकि दही चावल खट्टे और सूखे न हों।' },
          { mistake: 'सूखे या कम पके चावल इस्तेमाल करना', fix: 'सोना मसूरी चावल को थोड़ा ज़्यादा पानी में नरम पकाएँ और गरम में हल्का मथ लें।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'सोना मसूरी चावल', swap: 'पोन्नी चावल या कोई भी नरम छोटे दाने का चावल', impact: 'उसी तरह का मलाईदार टेक्सचर मिलता है।' },
          { ingredient: 'गाय का दूध', swap: 'पतला नारियल का दूध या सादा पानी', impact: 'मिश्रण मुलायम बना रहता है।' },
          { ingredient: 'तिल का तेल (तड़के के लिए)', swap: 'देसी घी या रिफ़ाइंड तेल', impact: 'घी से सौंधी खुशबू और समृद्ध स्वाद आता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 2,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'फ्रिज में एयरटाइट डिब्बे में 2 दिन तक ताज़ा रहता है; इसे फ़्रीज़ न करें क्योंकि दही फट जाता है।',
        reheatingSteps: [
          'दही चावल ठंडा या कमरे के तापमान पर ही परोसा जाता है, इसे उबालें नहीं।',
          'फ्रिज में गाढ़ा हो जाए तो परोसने से पहले 2–3 बड़े चम्मच ठंडा दूध मिलाएँ।'
        ]
      },
      servingSuggestions: {
        heading: 'दही चावल के साथ क्या परोसें',
        items: [
          { pairing: 'दक्षिण भारतीय आम का अचार', why: 'तीखा और खट्टा अचार ठंडे दही के साथ बेहतरीन लगता है।' },
          { pairing: 'कुरकुरा आलू फ्राई या पापड़', why: 'नरम चावल के साथ कुरकुरापन जोड़ता है।' },
          { pairing: 'अनार के दाने और कद्दूकस गाजर', why: 'ताज़गी, हल्की मिठास और रंग बढ़ाते हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'दोपहर तक चावल बहुत गाढ़े हो जाएँ', cause: 'चावल का नमी सोख लेना', fix: 'पैक करते समय 2–3 बड़े चम्मच अतिरिक्त दूध मिलाएँ।' },
          { problem: 'स्वाद ज़्यादा खट्टा लगे', cause: 'खट्टा दही या गर्मी में खमीर उठना', fix: 'ताज़ा मीठा दही लें और दूध की मात्रा बढ़ाएँ।' },
          { problem: 'दही फटकर पानी अलग दिखे', cause: 'गरम चावल में दही डालना', fix: 'चावल को पूरी तरह ठंडा करके ही दही मिलाएँ।' },
          { problem: 'चावल में गुठलियाँ रह जाएँ', cause: 'ठंडा होने के बाद मथना', fix: 'चावल गरम रहते ही चम्मच से हल्का मथ लें।' },
          { problem: 'तड़का जल जाए या कच्चा रहे', cause: 'तेल का तापमान सही न होना', fix: 'मध्यम आँच पर राई चटकाएँ और गैस बंद कर करी पत्ता डालें।' }
        ]
      }
    }
  },
  'bhindi-do-pyaza': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Non-slimy bhindi do pyaza comes down to drying okra completely before slicing and searing it separately on medium-high heat before folding into the onion-tomato masala.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Slicing wet bhindi', fix: 'Wipe every pod bone-dry with a kitchen towel before chopping, or moisture triggers slime.' },
          { mistake: 'Covering the pan with a lid', fix: 'Always cook bhindi uncovered so steam escapes and the pods stay crisp.' },
          { mistake: 'Adding salt too early', fix: 'Salt draws out water; add it only after the bhindi is 80% seared and dry.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Mustard oil', swap: 'Groundnut or sunflower oil', impact: 'Milder aroma while searing okra just as well.' },
          { ingredient: 'Amchur (dry mango powder)', swap: '1 tsp fresh lemon juice at the end', impact: 'Cuts residual slime and adds bright tang.' },
          { ingredient: 'Red onions', swap: 'Shallots or yellow onions', impact: 'Slightly sweeter caramelization in the petals.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 3,
        freezerDays: 'Not recommended',
        storageNotes: 'Cool uncovered before boxing; refrigerate up to 3 days. Avoid freezing as thawed okra turns mushy.',
        reheatingSteps: [
          'Reheat uncovered in a dry wide pan on medium heat for 3–4 minutes to restore crispness.',
          'Avoid steaming with water; sprinkle a pinch of amchur if needed.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Bhindi Do Pyaza',
        items: [
          { pairing: 'Ghee-brushed phulka roti or paratha', why: 'Classic everyday North Indian comfort meal.' },
          { pairing: 'Dal tadka and steamed jeera rice', why: 'Turns dry sabzi into a complete thali.' },
          { pairing: 'Boondi raita', why: 'Cools the warm spices and caramelized onions.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Bhindi turns slimy', cause: 'Wet pods, covered pan, or early salt', fix: 'Increase heat, cook uncovered, and add 1 tsp lemon juice.' },
          { problem: 'Onion petals turn mushy', cause: 'Added too early with tomatoes', fix: 'Flash-sear onion petals separately and fold in during the last 2 minutes.' },
          { problem: 'Bhindi breaks into pieces', cause: 'Over-stirring with a sharp spatula', fix: 'Toss gently or use a flat silicone spatula.' },
          { problem: 'Spices burn before bhindi cooks', cause: 'Too little oil or high flame', fix: 'Sear bhindi first, remove it, then cook masala separately.' },
          { problem: 'Sabzi tastes bland', cause: 'Under-seasoned onion-tomato base', fix: 'Finish with crushed kasuri methi and a pinch of garam masala.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'बिना लसलसी और खिली-खिली भिंडी दो प्याज़ा बनाने के लिए भिंडी को पूरी तरह सुखाकर काटना और अलग से तेज़-मध्यम आँच पर भूनना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'गीली भिंडी काटना', fix: 'धोने के बाद हर भिंडी को कपड़े से पूरी तरह पोंछकर सुखाएँ, तभी काटें।' },
          { mistake: 'पकाते समय ढक्कन लगाना', fix: 'भिंडी हमेशा बिना ढके पकाएँ ताकि भाप बाहर निकले और लसलसापन न बने।' },
          { mistake: 'शुरू में ही नमक डाल देना', fix: 'नमक पानी छोड़ता है, इसलिए भिंडी 80% भुनने के बाद ही नमक डालें।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'सरसों का तेल', swap: 'मूंगफली या सूरजमुखी का तेल', impact: 'हल्की खुशबू के साथ भिंडी बराबर कुरकुरी बनती है।' },
          { ingredient: 'अमचूर पाउडर', swap: 'आख़िर में 1 छोटा चम्मच ताज़ा नींबू का रस', impact: 'लसलसापन रोकता है और ताज़ा खट्टापन देता है।' },
          { ingredient: 'लाल प्याज़', swap: 'सांभर प्याज़ या पीला प्याज़', impact: 'प्याज़ की पंखुड़ियों में हल्की मिठास आती है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 3,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'बिना ढके ठंडा करके एयरटाइट डिब्बे में 3 दिन तक फ्रिज में रखें; इसे फ़्रीज़ न करें।',
        reheatingSteps: [
          'चौड़े पैन में बिना ढके मध्यम आँच पर 3–4 मिनट भूनकर गरम करें।',
          'पानी छिड़ककर भाप में गर्म न करें वरना भिंडी नरम पड़ जाएगी।'
        ]
      },
      servingSuggestions: {
        heading: 'भिंडी दो प्याज़ा के साथ क्या परोसें',
        items: [
          { pairing: 'घी लगी फुल्का रोटी या पराठा', why: 'रोज़मर्रा के उत्तर भारतीय भोजन का बेहतरीन मेल है।' },
          { pairing: 'दाल तड़का और जीरा राइस', why: 'सूखी सब्ज़ी के साथ पूरी थाली तैयार हो जाती है।' },
          { pairing: 'बूंदी रायता', why: 'मसालों और भुने प्याज़ को ठंडक से संतुलित करता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'भिंडी में लसलसापन आ जाए', cause: 'नमी, ढककर पकाना या जल्दी नमक डालना', fix: 'ढक्कन हटाकर तेज़ आँच पर भूनें और 1 छोटा चम्मच नींबू रस डालें।' },
          { problem: 'प्याज़ की परतें गल जाएँ', cause: 'टमाटर के साथ शुरू में डालना', fix: 'प्याज़ की पंखुड़ियाँ अलग हल्की भूनकर आख़िरी 2 मिनट में मिलाएँ।' },
          { problem: 'भिंडी टूटकर मैश हो जाए', cause: 'बार-बार तेज़ी से चलाना', fix: 'चपटे स्पैचुला से हल्के हाथ से पलटें।' },
          { problem: 'भिंडी पकने से पहले मसाला जले', cause: 'कम तेल या एक साथ पकाना', fix: 'पहले भिंडी भूनकर निकाल लें, फिर मसाला पकाएँ।' },
          { problem: 'सब्ज़ी फीकी लगे', cause: 'मसाले और खटास की कमी', fix: 'आख़िर में भुनी कसूरी मेथी और थोड़ा गरम मसाला मिलाएँ।' }
        ]
      }
    }
  },
  'mix-veg-sabzi': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Restaurant-style mix veg shines when each vegetable is cooked to crisp-tender perfection first and then tossed in a rich, glossy onion-tomato-cashew gravy.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Cooking all vegetables together from raw', fix: 'Blanch or shallow-fry dense veggies (carrots, cauliflower, beans) first so nothing turns mushy.' },
          { mistake: 'Over-watering the gravy', fix: 'Keep the makhani-style base thick and velvety so it coats every piece instead of pooling.' },
          { mistake: 'Adding paneer too early', fix: 'Fold in lightly sautéed paneer cubes at the very end so they stay pillowy soft.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Fresh cream', swap: '2 tbsp cashew paste whisked with milk', impact: 'Delivers the same rich restaurant gloss.' },
          { ingredient: 'Shallow-frying veggies', swap: 'Air-frying at 190°C for 10 mins with 1 tsp oil', impact: 'Cuts oil while keeping roasted edges.' },
          { ingredient: 'French beans & carrots', swap: 'Baby corn, broccoli, or mushrooms', impact: 'Easy seasonal swap with great crunch.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 3,
        freezerDays: 'Not recommended',
        storageNotes: 'Refrigerate in an airtight container for up to 3 days; freezing softens cauliflower and potatoes.',
        reheatingSteps: [
          'Warm gently in a covered pan on low heat with 2 tbsp water or milk to loosen the gravy.',
          'Finish with crushed kasuri methi after reheating.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Mix Veg Sabzi',
        items: [
          { pairing: 'Butter naan or tandoori roti', why: 'Scoops up the thick restaurant-style masala.' },
          { pairing: 'Dal makhani and jeera rice', why: 'Completes a celebratory North Indian dinner.' },
          { pairing: 'Mint-onion laccha salad', why: 'Adds crisp freshness to the rich gravy.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Veggies turn mushy and broken', cause: 'Over-boiling in watery gravy', fix: 'Par-cook veggies to 80% and toss in thick gravy for just 2 minutes.' },
          { problem: 'Gravy tastes raw or acidic', cause: 'Under-cooked tomato puree', fix: 'Sauté tomato paste with oil until oil separates along the edges.' },
          { problem: 'Paneer turns rubbery', cause: 'Over-frying or boiling too long', fix: 'Soak fried paneer in warm salted water before folding in.' },
          { problem: 'Gravy looks separated', cause: 'Cream boiled on high heat', fix: 'Lower flame to minimum before stirring in cream.' },
          { problem: 'Flat restaurant flavor missing', cause: 'Skipped kasuri methi or butter finish', fix: 'Add 1 tsp roasted crushed kasuri methi and 1 tsp butter at the end.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'रेस्टोरेंट जैसी मिक्स वेज सब्ज़ी के लिए हर सब्ज़ी को अलग से हल्का भूनकर या उबालकर क्रिस्प रखना और गाढ़ी मसालेदार ग्रेवी में लपेटना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'सभी कच्ची सब्ज़ियों को एक साथ उबालना', fix: 'गाजर, गोभी और बीन्स को पहले हल्का भून लें या ब्लांच करें ताकि वे हलवा न बनें।' },
          { mistake: 'ग्रेवी को बहुत पतला रखना', fix: 'ग्रेवी गाढ़ी और मखमली रखें ताकि वह सब्ज़ियों पर अच्छी तरह लिपटे।' },
          { mistake: 'पनीर को शुरू में ही डाल देना', fix: 'हल्के भुने पनीर के टुकड़े सबसे आख़िर में डालें ताकि वे नरम बने रहें।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'ताज़ी क्रीम', swap: 'दूध में फेंटा हुआ 2 बड़े चम्मच काजू का पेस्ट', impact: 'रेस्टोरेंट जैसी मलाईदार चमक मिलती है।' },
          { ingredient: 'कड़ाही में तलना', swap: '190°C एयर फ्रायर में 1 छोटे चम्मच तेल के साथ 10 मिनट भूनना', impact: 'कम तेल में भी बढ़िया भुना स्वाद आता है।' },
          { ingredient: 'बीन्स और गाजर', swap: 'बेबी कॉर्न, ब्रोकली या मशरूम', impact: 'मौसम के अनुसार स्वादिष्ट बदलाव मिलता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 3,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'एयरटाइट डिब्बे में 3 दिन तक फ्रिज में रखें; फ़्रीज़ करने से गोभी और आलू का स्वाद बिगड़ जाता है।',
        reheatingSteps: [
          'पैन में 2 बड़े चम्मच पानी या दूध डालकर धीमी आँच पर ढककर गरम करें।',
          'गर्म करने के बाद ऊपर से थोड़ी कसूरी मेथी मसलकर डालें।'
        ]
      },
      servingSuggestions: {
        heading: 'मिक्स वेज सब्ज़ी के साथ क्या परोसें',
        items: [
          { pairing: 'बटर नान या तंदूरी रोटी', why: 'गाढ़ी मसालेदार ग्रेवी के साथ परफेक्ट लगता है।' },
          { pairing: 'दाल मखनी और जीरा राइस', why: 'दावत जैसी उत्तर भारतीय थाली पूरी करता है।' },
          { pairing: 'पुदीना-प्याज़ लच्छा सलाद', why: 'रिच ग्रेवी को ताज़गी और कुरकुरापन देता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'सब्ज़ियाँ गलकर टूट जाएँ', cause: 'ज़्यादा देर पानी में पकाना', fix: 'सब्ज़ियों को 80% पकाकर गाढ़ी ग्रेवी में केवल 2 मिनट मिलाएँ।' },
          { problem: 'ग्रेवी में टमाटर का कच्चा खट्टापन आए', cause: 'मसाला कम भुनना', fix: 'टमाटर पेस्ट को तेल अलग होने तक धीमी आँच पर भूनें।' },
          { problem: 'पनीर रबड़ जैसा सख्त हो जाए', cause: 'ज़्यादा तलना या उबालना', fix: 'तले पनीर को गुनगुने नमकीन पानी में भिगोकर फिर डालें।' },
          { problem: 'क्रीम डालने पर ग्रेवी फटी दिखे', cause: 'तेज़ आँच पर क्रीम उबालना', fix: 'आँच एकदम धीमी करके ही क्रीम मिलाएँ।' },
          { problem: 'होटल जैसा स्वाद न आए', cause: 'कसूरी मेथी या मक्खन की कमी', fix: 'अंत में भुनी कसूरी मेथी और 1 छोटा चम्मच मक्खन डालें।' }
        ]
      }
    }
  },
  '10-minute-paneer-stuffed-besan-cheela': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Crisp, tear-free paneer-stuffed besan cheela needs a lump-free flowing batter, a properly seasoned medium-hot tawa, and moist crumbled paneer filling.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Spreading batter on a smoking-hot tawa', fix: 'Sprinkle water to cool the tawa to medium-low before spreading so the batter glides evenly.' },
          { mistake: 'Making the batter too thick', fix: 'Whisk to a pourable dosa-like consistency; thick batter turns heavy and raw inside.' },
          { mistake: 'Flipping before the top dries', fix: 'Wait until the upper surface looks matte and edges lift cleanly before flipping.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Fresh paneer', swap: 'Crumbled tofu or grated boiled potato with chaat masala', impact: 'Makes it vegan or budget-friendly with similar bite.' },
          { ingredient: '100% besan', swap: 'Besan + 2 tbsp rice flour or fine suji', impact: 'Adds extra crispness around the edges.' },
          { ingredient: 'Ajwain (carom seeds)', swap: 'Roasted cumin seeds', impact: 'Milder flavor while still aiding digestion.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 2,
        freezerDays: 'Not recommended',
        storageNotes: 'Cheela is best fresh; refrigerate plain batter up to 2 days or cooked cheelas up to 2 days.',
        reheatingSteps: [
          'Reheat cooked cheela on a dry tawa for 1 minute per side to crisp the exterior.',
          'Add fresh coriander and a squeeze of lemon to the filling before serving.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Paneer Besan Cheela',
        items: [
          { pairing: 'Green coriander-mint chutney', why: 'Classic spicy-fresh dip for savory cheela.' },
          { pairing: 'Sweet-tangy tamarind chutney', why: 'Creates a street-style chaat contrast.' },
          { pairing: 'Hot ginger masala chai', why: 'Turns it into a filling 10-minute breakfast.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Cheela sticks to the tawa', cause: 'Cold tawa or dry surface', fix: 'Heat tawa well, wipe with an oiled onion half, then lower heat.' },
          { problem: 'Cheela tears while folding', cause: 'Batter spread too thin or undercooked', fix: 'Use a slightly thicker pour and cook 30 seconds longer.' },
          { problem: 'Raw gram flour taste', cause: 'Cooked too fast on high heat', fix: 'Cook on medium-low heat with a few drops of ghee.' },
          { problem: 'Paneer filling feels dry', cause: 'Over-cooked paneer or no veggies', fix: 'Toss grated paneer with finely chopped onion, tomato, and chaat masala.' },
          { problem: 'Lumps in the batter', cause: 'All water added at once', fix: 'Add water gradually while whisking into a smooth paste first.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'बिना टूटे कुरकुरा पनीर स्टफ्ड बेसन चीला बनाने के लिए बिना गुठलियों का बहता घोल, सही तापमान का तवा और मसालेदार कद्दूकस पनीर भरावन ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'बहुत तेज़ गरम तवे पर घोल फैलाना', fix: 'घोल डालने से पहले पानी के छींटे मारकर तवे को मध्यम-धीमा कर लें।' },
          { mistake: 'घोल को बहुत गाढ़ा रखना', fix: 'डोसे जैसा हल्का बहता घोल बनाएँ; गाढ़ा घोल अंदर से कच्चा और मोटा बनता है।' },
          { mistake: 'ऊपरी सतह सूखने से पहले पलटना', fix: 'जब ऊपर का हिस्सा सूखा दिखे और किनारे उठने लगें तभी पलटें।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'ताज़ा पनीर', swap: 'कद्दूकस टोफू या चाट मसाले वाला उबला आलू', impact: 'वीगन या किफ़ायती विकल्प के रूप में बढ़िया काम करता है।' },
          { ingredient: 'केवल बेसन', swap: 'बेसन + 2 बड़े चम्मच चावल का आटा या सूजी', impact: 'किनारे ज़्यादा कुरकुरे बनते हैं।' },
          { ingredient: 'अजवाइन', swap: 'भुना जीरा', impact: 'पाचन में मदद के साथ हल्का स्वाद देता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 2,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'ताज़ा चीला सबसे अच्छा लगता है; सादा घोल या पके चीले 2 दिन तक फ्रिज में रखे जा सकते हैं।',
        reheatingSteps: [
          'सूखे तवे पर दोनों तरफ़ 1-1 मिनट सेककर दोबारा कुरकुरा करें।',
          'परोसने से पहले भरावन पर ताज़ा धनिया और नींबू डालें।'
        ]
      },
      servingSuggestions: {
        heading: 'पनीर बेसन चीला के साथ क्या परोसें',
        items: [
          { pairing: 'हरी धनिया-पुदीना चटनी', why: 'तीखा और ताज़ा स्वाद चीले के साथ शानदार लगता है।' },
          { pairing: 'खट्टी-मीठी इमली की चटनी', why: 'शादी-पार्टी जैसा स्ट्रीट स्वाद देती है।' },
          { pairing: 'गरमा-गरम अदरक वाली चाय', why: '10 मिनट का संपूर्ण नाश्ता बनाती है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'चीला तवे पर चिपक जाए', cause: 'तवा ठंडा या सूखा होना', fix: 'तवा गरम कर तेल लगे प्याज़ से रगड़ें, फिर आँच धीमी करें।' },
          { problem: 'मोड़ते समय चीला फट जाए', cause: 'बहुत पतला फैलाना या कच्चा रहना', fix: 'थोड़ा गाढ़ा घोल फैलाएँ और 30 सेकंड ज़्यादा पकाएँ।' },
          { problem: 'बेसन का कच्चा स्वाद आए', cause: 'तेज़ आँच पर जल्दी पकाना', fix: 'मध्यम-धीमी आँच पर थोड़ा घी लगाकर पकाएँ।' },
          { problem: 'पनीर भरावन सूखा लगे', cause: 'सूखा पनीर या सब्ज़ियाँ न होना', fix: 'पनीर में बारीक प्याज़, टमाटर और चाट मसाला मिलाएँ।' },
          { problem: 'घोल में गुठलियाँ पड़ जाएँ', cause: 'एक साथ सारा पानी डालना', fix: 'पहले थोड़ा पानी डालकर गाढ़ा पेस्ट बनाएँ, फिर पतला करें।' }
        ]
      }
    }
  },
  'bhandare-wali-aloo-tamatar-sabzi-cooker': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Authentic bhandara-style aloo tamatar sabzi gets its signature thick, no-onion-garlic gravy from hand-crushed boiled potatoes and slow-simmered kasuri methi spices.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Cutting potatoes into neat cubes', fix: 'Hand-crush boiled potatoes into uneven chunks so the starch thickens the gravy naturally.' },
          { mistake: 'Burning whole spices in hot oil', fix: 'Toast hing, jeera, and crushed coriander on low heat so their aroma infuses without bitterness.' },
          { mistake: 'Skipping the open simmer after pressure cooking', fix: 'Boil uncovered for 3–4 minutes at the end so the gravy turns glossy and cohesive.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Desi country tomatoes', swap: 'Hybrid tomatoes + 1/2 tsp extra amchur', impact: 'Restores the classic tangy bhandara punch.' },
          { ingredient: 'Mustard oil', swap: 'Pure desi ghee', impact: 'Gives a rich temple-prasad aroma.' },
          { ingredient: 'Whole coriander seeds (crushed)', swap: '1.5 tsp coarse coriander powder', impact: 'Still delivers earthy warmth, though slightly milder.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 3,
        freezerDays: 'Not recommended',
        storageNotes: 'Refrigerate up to 3 days in an airtight container; freezing makes boiled potatoes grainy.',
        reheatingSteps: [
          'Reheat on low flame with 1/4 cup hot water as potato starch thickens the gravy in the fridge.',
          'Finish with fresh chopped coriander and a pinch of black salt.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Bhandare Wali Aloo Sabzi',
        items: [
          { pairing: 'Puffed hot bedmi or whole-wheat poori', why: 'The iconic halwai pairing for this sabzi.' },
          { pairing: 'Crispy suji halwa on the side', why: 'Traditional festive sweet-and-savory plate.' },
          { pairing: 'Green chili pickle', why: 'Adds sharp heat for spice lovers.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Gravy is too watery', cause: 'Potatoes diced instead of crushed', fix: 'Mash 3–4 potato chunks directly in the pot and simmer 3 minutes.' },
          { problem: 'Lacks tangy halwai punch', cause: 'Sweet tomatoes or missing amchur', fix: 'Stir in 1/2 tsp amchur and 1/4 tsp black salt.' },
          { problem: 'Tomatoes didn’t break down', cause: 'Added before salt or under-sautéed', fix: 'Cook chopped tomatoes with salt until mushy before adding water.' },
          { problem: 'Gravy tastes overly spicy', cause: 'Excess red chili or green chilies', fix: 'Add 1 tsp desi ghee and a little hot water to mellow the heat.' },
          { problem: 'Bottom scorches in cooker', cause: 'Thick starch settling on high flame', fix: 'Stir well before sealing and simmer on low after opening.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'हलवाई जैसी भंडारे वाली आलू-टमाटर सब्ज़ी की गाढ़ी बिना प्याज़-लहसुन ग्रेवी हाथ से तोड़े उबले आलू और भुनी कसूरी मेथी से बनती है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'आलू को चाकू से बराबर टुकड़ों में काटना', fix: 'उबले आलू हाथ से मसलकर तोड़ें ताकि स्टार्च से ग्रेवी अपने आप गाढ़ी हो।' },
          { mistake: 'तेज़ गरम तेल में खड़े मसाले जलाना', fix: 'हींग, जीरा और कुटा धनिया धीमी आँच पर भूनें ताकि कड़वाहट न आए।' },
          { mistake: 'सीटी खुलने के बाद खुला न उबालना', fix: 'अंत में 3–4 मिनट बिना ढक्कन उबालें ताकि तेल ऊपर आए और रसा गाढ़ा हो।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'देसी खट्टे टमाटर', swap: 'सामान्य टमाटर + 1/2 छोटा चम्मच अतिरिक्त अमचूर', impact: 'भंडारे जैसा चटपटा खट्टापन बना रहता है।' },
          { ingredient: 'सरसों का तेल', swap: 'शुद्ध देसी घी', impact: 'प्रसाद जैसी सौंधी खुशबू आती है।' },
          { ingredient: 'दरदरा कुटा साबुत धनिया', swap: '1.5 छोटे चम्मच मोटा धनिया पाउडर', impact: 'थोड़ा हल्का लेकिन वही देसी स्वाद मिलता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 3,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'एयरटाइट डिब्बे में 3 दिन तक फ्रिज में रखें; आलू के कारण इसे फ़्रीज़ न करें।',
        reheatingSteps: [
          'फ्रिज में रखने से रसा गाढ़ा हो जाता है, इसलिए 1/4 कप गरम पानी डालकर धीमी आँच पर उबालें।',
          'गर्म करने के बाद ताज़ा हरा धनिया और चुटकी भर काला नमक डालें।'
        ]
      },
      servingSuggestions: {
        heading: 'भंडारे वाली आलू सब्ज़ी के साथ क्या परोसें',
        items: [
          { pairing: 'गरमा-गरम फूली बेड़मी या आटे की पूरी', why: 'इस सब्ज़ी के साथ हलवाई स्टाइल पारंपरिक जोड़ी है।' },
          { pairing: 'सूजी का हलवा', why: 'भंडारे की थाली को मीठे-नमकीन से पूरा करता है।' },
          { pairing: 'हरी मिर्च का अचार', why: 'तीखेपन के शौकीनों के लिए बढ़िया स्वाद बढ़ाता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'ग्रेवी बहुत पतली रह जाए', cause: 'आलू को काटना, मसलना नहीं', fix: 'पैन में ही 3–4 आलू के टुकड़े मसलकर 3 मिनट उबालें।' },
          { problem: 'चटपटा खट्टा स्वाद न आए', cause: 'मीठे टमाटर या अमचूर कम होना', fix: '1/2 छोटा चम्मच अमचूर और 1/4 छोटा चम्मच काला नमक मिलाएँ।' },
          { problem: 'टमाटर कच्चे या खड़े दिखें', cause: 'नमक के बिना कम भुनना', fix: 'नमक डालकर टमाटर गलने तक अच्छी तरह भूनें।' },
          { problem: 'सब्ज़ी ज़्यादा तीखी हो जाए', cause: 'मिर्च अधिक पड़ जाना', fix: '1 छोटा चम्मच देसी घी और थोड़ा गरम पानी मिलाएँ।' },
          { problem: 'कुकर के तले में सब्ज़ी लगे', cause: 'गाढ़ा स्टार्च तेज़ आँच पर बैठना', fix: 'अच्छी तरह चलाकर धीमी आँच पर पकाएँ।' }
        ]
      }
    }
  },
  'instant-suji-rava-uttapam-without-curd': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Fluffy instant rava uttapam without curd works when fine suji hydrates in warm water for 10 minutes and lemon juice activates the baking soda right before pouring.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Pouring batter immediately without resting', fix: 'Rest suji in warm water for at least 10 minutes so the grains swell and cook evenly.' },
          { mistake: 'Adding Eno/soda into the entire bowl early', fix: 'Mix baking soda or Eno right before ladling onto the hot tawa for maximum fluff.' },
          { mistake: 'Using coarse semolina', fix: 'Pulse coarse suji in a grinder for 10 seconds if you don’t have fine Bombay rava.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Lemon juice', swap: '2 tbsp sour buttermilk or 1 tsp apple cider vinegar', impact: 'Provides the acid needed to activate baking soda.' },
          { ingredient: 'Fruit salt (Eno)', swap: '1/2 tsp baking soda + 1/2 tsp extra lemon juice', impact: 'Same airy porous texture without commercial salt.' },
          { ingredient: '2 tbsp rice flour', swap: '2 tbsp besan', impact: 'Adds golden color and nutty crisp edges.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 2,
        freezerDays: 'Not recommended',
        storageNotes: 'Refrigerate plain batter (without soda) up to 2 days; add soda only right before cooking.',
        reheatingSteps: [
          'Reheat cooked uttapam on a covered tawa on low heat for 1–2 minutes with a few drops of oil.',
          'Avoid microwaving uncovered or the edges turn chewy.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Instant Rava Uttapam',
        items: [
          { pairing: 'Coconut-roasted chana dal chutney', why: 'Creamy South Indian classic pairing.' },
          { pairing: 'Spicy tomato-garlic chutney', why: 'Adds bold tang to the mild semolina base.' },
          { pairing: 'Hot vegetable sambar', why: 'Turns quick breakfast into a comforting meal.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Uttapam turns dense and flat', cause: 'Batter too thick or stale soda', fix: 'Adjust to pourable consistency and add fresh Eno right before cooking.' },
          { problem: 'Toppings fall off when flipped', cause: 'Added after batter set', fix: 'Sprinkle veggies on wet batter and press lightly with a spatula.' },
          { problem: 'Sticks to the tawa', cause: 'Under-heated or ungreased pan', fix: 'Brush oil lightly and wait until bottom edges look golden before flipping.' },
          { problem: 'Grainy, raw center', cause: 'Skipped soaking time', fix: 'Let batter rest 10–15 minutes and cook covered on medium-low heat.' },
          { problem: 'Bitter soapy taste', cause: 'Too much baking soda', fix: 'Measure 1/2 tsp soda max per cup of suji and balance with lemon.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'बिना दही के फूला और नरम सूजी उत्तपम बनाने के लिए बारीक रवा को गुनगुने पानी में 10 मिनट भिगोना और सेकने से ठीक पहले नींबू व ईनो मिलाना ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'सूजी भिगोए बिना तुरंत उत्तपम बनाना', fix: 'गुनगुने पानी में कम से कम 10 मिनट भिगोएँ ताकि सूजी अच्छी तरह फूल जाए।' },
          { mistake: 'पूरे घोल में पहले से ईनो या सोडा डालना', fix: 'तवा गरम होने पर तवे पर डालने से ठीक पहले ही ईनो/सोडा मिलाएँ।' },
          { mistake: 'मोटी सूजी का सीधे इस्तेमाल करना', fix: 'मोटी सूजी हो तो मिक्सी में 10 सेकंड चलाकर बारीक कर लें।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'नींबू का रस', swap: '2 बड़े चम्मच खट्टा मट्ठा या 1 छोटा चम्मच सिरका', impact: 'बेकिंग सोडा को सक्रिय करने के लिए ज़रूरी खटास देता है।' },
          { ingredient: 'ईनो फ्रूट सॉल्ट', swap: '1/2 छोटा चम्मच बेकिंग सोडा + 1/2 छोटा चम्मच अतिरिक्त नींबू रस', impact: 'उसी तरह की जालीदार और फूली बनावट मिलती है।' },
          { ingredient: 'चावल का आटा', swap: '2 बड़े चम्मच बेसन', impact: 'किनारों पर सुनहरा रंग और सौंधापन लाता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 2,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'बिना ईनो/सोडा मिलाए घोल 2 दिन फ्रिज में रखें; पकाने से तुरंत पहले सोडा डालें।',
        reheatingSteps: [
          'पके उत्तपम को धीमी आँच पर ढककर तवे पर कुछ बूँद तेल के साथ 1–2 मिनट गरम करें।',
          'बिना ढके माइक्रोवेव न करें, वरना किनारे कड़े हो जाते हैं।'
        ]
      },
      servingSuggestions: {
        heading: 'इंस्टेंट रवा उत्तपम के साथ क्या परोसें',
        items: [
          { pairing: 'नारियल और भुनी चना दाल चटनी', why: 'दक्षिण भारतीय नाश्ते का पारंपरिक मेल है।' },
          { pairing: 'तीखी टमाटर-लहसुन चटनी', why: 'हल्के सूजी बेस में चटपटा स्वाद जोड़ती है।' },
          { pairing: 'गरमा-गरम सब्ज़ी सांबर', why: 'झटपट नाश्ते को संपूर्ण भोजन बनाता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'उत्तपम चपटा और सख्त बने', cause: 'घोल गाढ़ा या पुराना सोडा', fix: 'घोल को बहता रखें और तवे पर डालने से तुरंत पहले ताज़ा ईनो मिलाएँ।' },
          { problem: 'पलटते समय सब्ज़ियाँ गिर जाएँ', cause: 'सूखे घोल पर डालना', fix: 'गीले घोल पर सब्ज़ियाँ डालकर करछी से हल्का दबा दें।' },
          { problem: 'तवे पर चिपक जाए', cause: 'तवा ठंडा या सूखा होना', fix: 'हल्का तेल लगाएँ और किनारे सुनहरे होने पर ही पलटें।' },
          { problem: 'अंदर से दानेदार कच्चा लगे', cause: 'सूजी न भिगोना', fix: '10–15 मिनट भिगोकर मध्यम-धीमी आँच पर ढककर पकाएँ।' },
          { problem: 'साबुन जैसा कड़वा स्वाद आए', cause: 'ज़्यादा बेकिंग सोडा', fix: '1 कप सूजी में अधिकतम 1/2 छोटा चम्मच सोडा व नींबू रस ही डालें।' }
        ]
      }
    }
  },
  'dhaba-style-yellow-dal-tadka-15-mins': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Authentic dhaba-style yellow dal tadka gets its smoky richness from blending toor and moong dals and finishing with a dual garlic-ghee tempering.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Cooking only one dal without soaking', fix: 'Soak toor + moong dal for 15 minutes so both cook creamy in 3 whistles.' },
          { mistake: 'Adding red chili powder to smoking ghee', fix: 'Take the tadka pan off the flame before stirring in Kashmiri chili so it stays bright red.' },
          { mistake: 'Skipping the second final tadka', fix: 'Pouring a hot garlic-cumin-chili ghee tadka right at serving gives true dhaba aroma.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Toor + yellow moong mix', swap: 'Toor dal + masoor dal (50:50)', impact: 'Still cooks fast with a slightly nuttier body.' },
          { ingredient: 'Desi ghee', swap: 'Oil for base masala + 1 tbsp ghee for final tadka', impact: 'Keeps calories lighter while retaining ghee flavor.' },
          { ingredient: 'Whole dried red chilies', swap: '1/2 tsp coarse chili flakes', impact: 'Delivers gentle heat without whole pods.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 4,
        freezerDays: 30,
        storageNotes: 'Refrigerate up to 4 days or freeze in portions up to 1 month; dal thickens naturally on chilling.',
        reheatingSteps: [
          'Add 1/4 cup hot water per bowl and simmer gently on the stove until creamy.',
          'Finish with a squeeze of lemon juice and fresh cilantro.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Dhaba Yellow Dal Tadka',
        items: [
          { pairing: 'Fluffy jeera rice', why: 'The undisputed classic dhaba comfort combo.' },
          { pairing: 'Tandoori roti or laccha paratha', why: 'Holds the thick spiced dal effortlessly.' },
          { pairing: 'Vinegar-soaked onions and pickle', why: 'Brings crisp dhaba-table tang.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Dal stays grainy or watery', cause: 'Old dal or too few whistles', fix: 'Mash gently with a wooden mathani and simmer uncovered 4 minutes.' },
          { problem: 'Tadka looks dark and tastes bitter', cause: 'Burnt garlic or chili powder', fix: 'Pull tadka pan off heat when garlic turns pale gold, then add chili.' },
          { problem: 'Dal overflows cooker whistle', cause: 'Missing oil/turmeric in water', fix: 'Add 1 tsp ghee and 1/2 tsp turmeric to boiling water.' },
          { problem: 'Tastes flat', cause: 'Under-salted or missing sourness', fix: 'Add 1/2 tsp kasuri methi and fresh lemon juice.' },
          { problem: 'Very thick after cooling', cause: 'Lentil starch setting', fix: 'Thin with boiling water while reheating; never add cold water.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'असली ढाबा स्टाइल पीली दाल तड़का का स्वाद तूर व मूंग दाल के मेल और अंत में दिए गए लहसुन-घी के दोहरे तड़के से आता है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'बिना भिगोए एक ही दाल पकाना', fix: 'तूर और धुली मूंग दाल को 15 मिनट भिगोएँ ताकि 3 सीटी में मलाईदार गले।' },
          { mistake: 'खौलते घी में लाल मिर्च पाउडर डालना', fix: 'तड़का पैन गैस से उतारकर कश्मीरी मिर्च डालें ताकि रंग चमकदार लाल रहे।' },
          { mistake: 'परोसते समय दूसरा तड़का न लगाना', fix: 'अंत में गरम लहसुन-जीरा-मिर्च का तड़का ही ढाबे वाली खुशबू लाता है।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'तूर और पीली मूंग दाल', swap: 'तूर + लाल मसूर दाल (आधी-आधी)', impact: 'जल्दी पकती है और हल्का सौंधा स्वाद देती है।' },
          { ingredient: 'देसी घी', swap: 'तड़के के बेस में तेल + ऊपर से 1 बड़ा चम्मच घी', impact: 'कम घी में भी देसी स्वाद बना रहता है।' },
          { ingredient: 'साबुत सूखी लाल मिर्च', swap: '1/2 छोटा चम्मच कुटी लाल मिर्च', impact: 'तीखापन और रंग दोनों बराबर मिलते हैं।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 4,
        freezerDays: 30,
        storageNotes: 'फ्रिज में 4 दिन और फ़्रीज़र में 1 महीने तक रख सकते हैं; ठंडी होने पर दाल गाढ़ी हो जाती है।',
        reheatingSteps: [
          'प्रति कटोरी 1/4 कप गरम पानी मिलाकर धीमी आँच पर उबालें।',
          'गर्म करने के बाद थोड़ा नींबू का रस और हरा धनिया डालें।'
        ]
      },
      servingSuggestions: {
        heading: 'ढाबा पीली दाल तड़का के साथ क्या परोसें',
        items: [
          { pairing: 'खिले-खिले जीरा राइस', why: 'ढाबे का सबसे लोकप्रिय और आरामदायक मेल है।' },
          { pairing: 'तंदूरी रोटी या लच्छा पराठा', why: 'गाढ़ी मसालेदार दाल के साथ शानदार लगता है।' },
          { pairing: 'सिरके वाले प्याज़ और अचार', why: 'थाली में ताज़ा खट्टा क्रंच जोड़ते हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'दाल पानी जैसी पतली या खड़ी रहे', cause: 'दाल पुरानी होना या कम सीटी', fix: 'मथनी से हल्का मथकर 4 मिनट खुला उबालें।' },
          { problem: 'तड़का काला और कड़वा लगे', cause: 'लहसुन या मिर्च जल जाना', fix: 'लहसुन हल्का सुनहरा होते ही गैस बंद कर मिर्च डालें।' },
          { problem: 'कुकर की सीटी से पानी बाहर आए', cause: 'तेल या हल्दी न डालना', fix: 'उबालते समय 1 छोटा चम्मच घी और 1/2 छोटा चम्मच हल्दी डालें।' },
          { problem: 'स्वाद फीका लगे', cause: 'खटास या कसूरी मेथी की कमी', fix: '1/2 छोटा चम्मच कसूरी मेथी और नींबू का रस मिलाएँ।' },
          { problem: 'ठंडी होकर बहुत गाढ़ी हो जाए', cause: 'दाल का स्टार्च जमना', fix: 'दोबारा गरम करते समय हमेशा गरम पानी ही मिलाएँ।' }
        ]
      }
    }
  },
  'street-style-masala-maggi-roasted-peanuts': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Street-style masala Maggi stays springy and flavorful when vegetables are sautéed in butter first, water is measured carefully, and roasted peanuts are tossed in last.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Adding too much water', fix: 'Use 1.25 cups water per cake so noodles stay coated in masala instead of turning soupy.' },
          { mistake: 'Mixing peanuts before boiling', fix: 'Fold roasted peanuts in after switching off the flame so they stay crunchy.' },
          { mistake: 'Overcooking noodles past 2–3 minutes', fix: 'Remove from heat when a tiny bit of moisture remains; residual steam finishes it.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Salted butter', swap: 'Desi ghee or neutral oil', impact: 'Ghee gives rich street-cart aroma.' },
          { ingredient: 'Roasted peanuts', swap: 'Toasted cashews or crispy sev', impact: 'Same crunchy contrast on top.' },
          { ingredient: 'Green peas & capsicum', swap: 'Sweet corn or finely shredded cabbage', impact: 'Adds sweetness and quick street-style bite.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 1,
        freezerDays: 'Not recommended',
        storageNotes: 'Best eaten piping hot right off the pan; leftovers turn clumpy in the fridge beyond 24 hours.',
        reheatingSteps: [
          'Sprinkle 2 tbsp water in a covered pan and warm on low heat for 2 minutes, stirring gently.',
          'Top with fresh peanuts and butter just before eating.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Street-Style Masala Maggi',
        items: [
          { pairing: 'Hot kulhad masala chai', why: 'Classic Indian hill-station and monsoon combo.' },
          { pairing: 'Grated cheese or a fried egg', why: 'Makes it richer and higher in protein.' },
          { pairing: 'Pickled green chilies or lemon wedge', why: 'Brightens the savory spice blend.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Noodles turn mushy and sticky', cause: 'Too much water or over-boiling', fix: 'Measure 1.25 cups water per pack and cook uncovered on medium-high.' },
          { problem: 'Peanuts turn soggy', cause: 'Boiled with noodles', fix: 'Toast peanuts separately and sprinkle only at the end.' },
          { problem: 'Masala tastes bland with veggies', cause: 'Veggies dilute tastemaker', fix: 'Season veggies with a pinch of salt, turmeric, and chili powder.' },
          { problem: 'Noodles clump into a block', cause: 'Sat too long after cooking', fix: 'Stir in 1/2 tsp butter right before serving.' },
          { problem: 'Burnt masala at pan bottom', cause: 'Dry pan on high heat', fix: 'Add tastemaker directly into simmering water, not dry oil.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'स्ट्रीट स्टाइल मसाला मैगी को खिला-खिला और चटपटा बनाने के लिए मक्खन में सब्ज़ियाँ भूनना, नापकर पानी डालना और भुनी मूंगफली अंत में मिलाना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'बहुत ज़्यादा पानी डाल देना', fix: 'प्रति पैकेट 1.25 कप पानी डालें ताकि नूडल्स मसाले में लिपटे रहें, सूप न बनें।' },
          { mistake: 'उबालते समय ही मूंगफली डाल देना', fix: 'गैस बंद करने के बाद भुनी मूंगफली मिलाएँ ताकि कुरकुरापन बना रहे।' },
          { mistake: '3 मिनट से ज़्यादा उबालना', fix: 'हल्की नमी रहते ही गैस बंद कर दें, बची भाप से नूडल्स पक जाएँगे।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'नमकीन मक्खन', swap: 'देसी घी या सादा तेल', impact: 'घी से ठेले जैसी सौंधी खुशबू आती है।' },
          { ingredient: 'भुनी मूंगफली', swap: 'भुने काजू या बारीक सेव', impact: 'ऊपर से वही कुरकुरा स्वाद मिलता है।' },
          { ingredient: 'मटर और शिमला मिर्च', swap: 'स्वीट कॉर्न या बारीक कटी पत्तागोभी', impact: 'हल्की मिठास और बढ़िया क्रंच जोड़ता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 1,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'गरमा-गरम परोसना सबसे अच्छा है; फ्रिज में 1 दिन से ज़्यादा रखने पर नूडल्स चिपक जाते हैं।',
        reheatingSteps: [
          'पैन में 2 बड़े चम्मच पानी डालकर धीमी आँच पर ढककर 2 मिनट गरम करें।',
          'खाने से ठीक पहले ताज़ी भुनी मूंगफली और मक्खन डालें।'
        ]
      },
      servingSuggestions: {
        heading: 'स्ट्रीट स्टाइल मसाला मैगी के साथ क्या परोसें',
        items: [
          { pairing: 'कुल्हड़ मसाला चाय', why: 'पहाड़ों और मानसून का सबसे मशहूर भारतीय मेल है।' },
          { pairing: 'कद्दूकस चीज़ या भुना अंडा', why: 'स्वाद को ज़्यादा रिच और प्रोटीन से भरपूर बनाता है।' },
          { pairing: 'नींबू का रस और हरी मिर्च', why: 'मसालों को ताज़ा चटपटापन देता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'मैगी ज़्यादा गलकर चिपचिपी हो जाए', cause: 'ज़्यादा पानी या अधिक उबालना', fix: '1.25 कप पानी नापकर मध्यम-तेज़ आँच पर खुला पकाएँ।' },
          { problem: 'मूंगफली नरम पड़ जाए', cause: 'पानी में उबल जाना', fix: 'मूंगफली अलग से भूनकर सबसे अंत में ऊपर से डालें।' },
          { problem: 'सब्ज़ियाँ डालने से स्वाद फीका लगे', cause: 'मसाले का अनुपात कम पड़ना', fix: 'सब्ज़ियों में चुटकी भर नमक, हल्दी और लाल मिर्च अलग से डालें।' },
          { problem: 'मैगी एक साथ चिपककर गुच्छा बने', cause: 'रखे रहने से सूख जाना', fix: 'परोसने से पहले 1/2 छोटा चम्मच मक्खन मिलाएँ।' },
          { problem: 'तले में मसाला जल जाए', cause: 'सूखे तेल में मसाला डालना', fix: 'टेस्टमेकर हमेशा उबलते पानी में ही डालें।' }
        ]
      }
    }
  },
  'bina-oven-tandoori-paneer-tikka-on-tawa': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Smoky tawa tandoori paneer tikka relies on thick hung curd + roasted besan marinade that clings to dry paneer cubes without dripping.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Using watery regular yogurt', fix: 'Hang curd in muslin for 20–30 minutes so the marinade stays thick and clings to paneer.' },
          { mistake: 'Skipping roasted besan', fix: 'Toast besan lightly first; raw besan tastes chalky and doesn’t bind the spices.' },
          { mistake: 'Crowding cubes on a cold tawa', fix: 'Heat a heavy iron tawa hot and leave space between cubes so they char instead of steaming.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Mustard oil', swap: 'Neutral oil + 1/4 tsp smoked paprika', impact: 'Removes pungency while keeping warmth.' },
          { ingredient: 'Hung curd', swap: 'Thick Greek yogurt', impact: 'Zero straining time with identical cling.' },
          { ingredient: 'Charcoal dhungar smoke', swap: 'Hold skewered paneer directly over open gas flame 15 seconds', impact: 'Creates instant charred tandoor spots.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 2,
        freezerDays: 'Not recommended',
        storageNotes: 'Marinated cubes keep 24 hours in the fridge; cooked tikka stays good 2 days refrigerated.',
        reheatingSteps: [
          'Sear on a hot buttered tawa for 1–2 minutes per side until heated through.',
          'Sprinkle chaat masala and fresh lemon juice before serving.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Tawa Paneer Tikka',
        items: [
          { pairing: 'Yogurt-mint green chutney', why: 'Essential cooling restaurant-style dip.' },
          { pairing: 'Sumac or chaat-spiced onion rings', why: 'Adds crisp, sharp bite alongside soft paneer.' },
          { pairing: 'Rumali roti or mint paratha', why: 'Turns the starter into a hearty wrap.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Marinade slides off the paneer', cause: 'Watery yogurt or wet paneer', fix: 'Pat paneer dry and whisk in 1 tbsp extra roasted besan.' },
          { problem: 'Paneer turns hard and rubbery', cause: 'Overcooked on low heat', fix: 'Sear quickly on medium-high heat for just 2 minutes per side.' },
          { problem: 'Raw besan flavor', cause: 'Unroasted gram flour used', fix: 'Always dry-roast besan 2 minutes before whisking into curd.' },
          { problem: 'No smoky tandoori taste', cause: 'Cooked only on flat pan', fix: 'Finish with a 2-minute dhungar coal smoke or brief open-flame char.' },
          { problem: 'Veggies stay raw while paneer chars', cause: 'Thickly cut peppers/onions', fix: 'Cut capsicum and onion petals slightly smaller and sear alongside.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'तवे पर धुआँदार तंदूरी पनीर टिक्का के लिए टंगे हुए गाढ़े दही और भुने बेसन का मैरिनेड पनीर पर अच्छी तरह चिपकना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'पानी वाला पतला दही इस्तेमाल करना', fix: 'दही को 20–30 मिनट मलमल के कपड़े में टाँगें ताकि मैरिनेड गाढ़ा रहे।' },
          { mistake: 'कच्चा बेसन मिला देना', fix: 'बेसन को पहले हल्का भून लें, वरना मैरिनेड में कच्चा स्वाद आता है।' },
          { mistake: 'ठंडे तवे पर भीड़ लगाकर सेकना', fix: 'भारी लोहे का तवा अच्छी तरह गरम करें और टुकड़ों के बीच जगह रखें।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'सरसों का तेल', swap: 'सादा तेल + थोड़ा भुना जीरा व लाल मिर्च', impact: 'तीखी गंध के बिना बढ़िया स्वाद मिलता है।' },
          { ingredient: 'टंगा हुआ दही (हंग कर्ड)', swap: 'गाढ़ा ग्रीक योगर्ट', impact: 'बिना छाने तुरंत इस्तेमाल किया जा सकता है।' },
          { ingredient: 'कोयले का धुआँ (धुंगार)', swap: 'सींक में लगाकर गैस की लौ पर 15 सेकंड सेकना', impact: 'तुरंत तंदूरी चित्ती और धुआँदार स्वाद आता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 2,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'मैरिनेट किया पनीर 24 घंटे और सिका हुआ टिक्का 2 दिन तक फ्रिज में रखा जा सकता है।',
        reheatingSteps: [
          'गरम तवे पर थोड़ा मक्खन लगाकर दोनों तरफ़ 1–2 मिनट सेकें।',
          'परोसने से पहले चाट मसाला और ताज़ा नींबू रस छिड़कें।'
        ]
      },
      servingSuggestions: {
        heading: 'तवा पनीर टिक्का के साथ क्या परोसें',
        items: [
          { pairing: 'दही-पुदीना हरी चटनी', why: 'रेस्टोरेंट जैसा ठंडा और चटपटा साथ देती है।' },
          { pairing: 'चाट मसाले वाले प्याज़ के छल्ले', why: 'नरम पनीर के साथ कुरकुरा स्वाद जोड़ते हैं।' },
          { pairing: 'रुमाली रोटी या लच्छा पराठा', why: 'स्टार्टर को स्वादिष्ट रैप या मुख्य भोजन बनाता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'मैरिनेड पनीर से फिसल जाए', cause: 'पतला दही या गीला पनीर', fix: 'पनीर पोंछकर सुखाएँ और 1 बड़ा चम्मच भुना बेसन और मिलाएँ।' },
          { problem: 'पनीर सख्त और रबड़ जैसा लगे', cause: 'धीमी आँच पर ज़्यादा देर सेकना', fix: 'मध्यम-तेज़ आँच पर हर तरफ़ सिर्फ़ 2 मिनट सेकें।' },
          { problem: 'बेसन का कच्चा स्वाद आए', cause: 'बिना भुने बेसन डालना', fix: 'दही में मिलाने से पहले बेसन को 2 मिनट सूखा भूनें।' },
          { problem: 'तंदूरी धुएँ की खुशबू न आए', cause: 'सिर्फ़ तवे पर सेकना', fix: 'अंत में 2 मिनट कोयले का धुंगार दें या सीधी आँच पर हल्का सेकें।' },
          { problem: 'शिमला मिर्च कच्ची रह जाए', cause: 'बड़े और मोटे टुकड़े', fix: 'शिमला मिर्च व प्याज़ को बराबर मध्यम आकार में काटकर पकाएँ।' }
        ]
      }
    }
  },
  'halwai-style-crispy-khasta-moong-dal-kachori': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Flaky, puffed khasta moong dal kachori needs warm ghee moyan rubbed into flour, bone-dry spiced dal stuffing, and patient low-heat frying.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Dropping kachoris into hot oil', fix: 'Start in barely warm oil on low heat so the layers puff gradually without blistering.' },
          { mistake: 'Wet moong dal filling', fix: 'Roast pulsed moong dal with besan until completely dry and crumbly so kachoris stay crisp for days.' },
          { mistake: 'Thin spots while rolling or pressing', fix: 'Press edges gently with palms rather than a rolling pin to keep the center thick enough to hold filling.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'All-purpose flour (maida)', swap: '50% maida + 50% fine whole wheat flour', impact: 'Makes a heartier, slightly less flaky crust.' },
          { ingredient: 'Besan binder in filling', swap: '2 tbsp sattu (roasted gram flour)', impact: 'Absorbs moisture with an extra nutty aroma.' },
          { ingredient: 'Deep-frying', swap: 'Air-frying brushed kachoris at 170°C for 18–20 mins', impact: 'Lighter option with crisp outer shell.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 10,
        freezerDays: 30,
        storageNotes: 'Cool completely before storing; stays crisp 5 days at room temperature or 10 days in the fridge.',
        reheatingSteps: [
          'Re-crisp in a 160°C oven or air fryer for 4–5 minutes before serving.',
          'Avoid microwaving as trapped steam softens the flaky crust.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Khasta Moong Dal Kachori',
        items: [
          { pairing: 'Bhandara-style aloo tamatar sabzi', why: 'Classic North Indian breakfast pairing.' },
          { pairing: 'Tamarind-jaggery and green mint chutneys', why: 'Turns kachori into tangy chaat.' },
          { pairing: 'Hot ginger masala chai', why: 'Balances the warm fennel-hing spices.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Kachori bursts open in oil', cause: 'Weak seal or air pocket inside', fix: 'Pinch the top knot firmly and remove excess dough before flattening.' },
          { problem: 'Crust turns soggy within hours', cause: 'Under-fried on medium-high heat', fix: 'Fry slowly on low heat for 12–15 minutes until deep golden.' },
          { problem: 'Blisters on the surface', cause: 'Oil too hot when dropping kachoris', fix: 'Cool oil for 3 minutes between batches.' },
          { problem: 'Filling tastes bitter', cause: 'Scorched hing or fennel', fix: 'Roast spices on lowest flame and stir besan continuously.' },
          { problem: 'Kachori stays flat and dense', cause: 'Insufficient moyan or stiff dough', fix: 'Knead soft, pliable dough with 1/4 cup ghee per 2 cups flour.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'हलवाई जैसी फूली और खस्ता मूंग दाल कचौरी के लिए सही मोयन, सूखा भुना दाल भरावन और धीमी आँच पर धैर्य से तलना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'तेज़ गरम तेल में कचौरी डालना', fix: 'हल्के गुनगुने तेल में धीमी आँच पर तलें ताकि परतें फूले बिना फफोले के सिकें।' },
          { mistake: 'दाल का भरावन गीला रहना', fix: 'दरदरी पिसी मूंग दाल को बेसन के साथ पूरा सूखा होने तक भूनें।' },
          { mistake: 'बेलन से बहुत पतला बेलना', fix: 'हथेली से दबाकर आकार दें ताकि बीच का हिस्सा मोटा रहे और भरावन न फटे।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'मैदा', swap: 'आधा मैदा + आधा बारीक गेहूँ का आटा', impact: 'ज़्यादा पौष्टिक और हल्का खस्ता स्वाद मिलता है।' },
          { ingredient: 'बेसन (भरावन में)', swap: '2 बड़े चम्मच भुना चना सत्तू', impact: 'नमी सोखने के साथ सौंधी खुशबू बढ़ाता है।' },
          { ingredient: 'कड़ाही में तलना', swap: 'तेल लगाकर 170°C एयर फ्रायर में 18–20 मिनट सेकना', impact: 'कम तेल में भी कुरकुरी परत बनती है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 10,
        freezerDays: 30,
        storageNotes: 'पूरी तरह ठंडी होने पर डिब्बे में रखें; कमरे के तापमान पर 5 दिन और फ्रिज में 10 दिन ताज़ा रहती है।',
        reheatingSteps: [
          'परोसने से पहले 160°C ओवन या एयर फ्रायर में 4–5 मिनट गरम कर कुरकुरा करें।',
          'माइक्रोवेव न करें, भाप से परत नरम पड़ जाती है।'
        ]
      },
      servingSuggestions: {
        heading: 'खस्ता मूंग दाल कचौरी के साथ क्या परोसें',
        items: [
          { pairing: 'भंडारे वाली आलू-टमाटर सब्ज़ी', why: 'उत्तर भारत का सबसे पसंदीदा नाश्ता मेल है।' },
          { pairing: 'इमली-गुड़ और हरी पुदीना चटनी', why: 'कचौरी को चटपटी चाट में बदल देती है।' },
          { pairing: 'अदरक वाली गरम मसाला चाय', why: 'सौंफ और हींग के स्वाद को बेहतरीन साथ देती है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'कचौरी तेल में फट जाए', cause: 'किनारा ढीला बंद होना या अंदर हवा', fix: 'पोटली को ऊपर से कसकर मोड़ें और अतिरिक्त आटा हटा दें।' },
          { problem: 'कुछ घंटों में नरम पड़ जाए', cause: 'तेज़ आँच पर जल्दी निकालना', fix: 'धीमी आँच पर 12–15 मिनट सुनहरा होने तक तलें।' },
          { problem: 'ऊपरी परत पर दाने पड़ें', cause: 'तेल बहुत ज़्यादा गरम होना', fix: 'अगला बैच डालने से पहले तेल को 3 मिनट ठंडा होने दें।' },
          { problem: 'भरावन कड़वा लगे', cause: 'मसाले या हींग जल जाना', fix: 'सबसे धीमी आँच पर लगातार चलाते हुए भूनें।' },
          { problem: 'कचौरी फूले नहीं और चपटी रहे', cause: 'मोयन कम या आटा सख्त होना', fix: '2 कप आटे में 1/4 कप घी डालकर नरम लोचदार आटा गूँथें।' }
        ]
      }
    }
  },
  'mumbai-street-style-tawa-pulao-leftover-rice': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Authentic Mumbai tawa pulao gets its street-side magic from chilled, separated leftover rice, plenty of salted butter, and smoky pav bhaji masala.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Using freshly cooked hot rice', fix: 'Chill cooked rice for at least 2 hours so grains stay firm and separate on the tawa.' },
          { mistake: 'Tossing rice before masala is cooked', fix: 'Cook onion, tomato, capsicum, and pav bhaji masala in butter until glossy before adding rice.' },
          { mistake: 'Stirring aggressively with a sharp spoon', fix: 'Fold rice gently from the edges inward so long basmati grains don’t snap.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Pav bhaji masala', swap: '1 tsp garam masala + 1/2 tsp kitchen king + 1/2 tsp amchur', impact: 'Closely mimics the tangy street spice blend.' },
          { ingredient: 'Salted butter', swap: 'Desi ghee + a pinch of extra salt', impact: 'Richer aroma while keeping grains glossy.' },
          { ingredient: 'Leftover basmati rice', swap: 'Colam or sona masoori chilled rice', impact: 'Slightly shorter grains that still soak up masala well.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 2,
        freezerDays: 'Not recommended',
        storageNotes: 'Refrigerate in an airtight box up to 2 days; freezing makes cooked rice and potatoes crumbly.',
        reheatingSteps: [
          'Warm on a wide tawa or skillet with 1 tsp butter and 1 tbsp sprinkled water on medium heat.',
          'Finish with fresh lemon juice and chopped coriander.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Mumbai Tawa Pulao',
        items: [
          { pairing: 'Chilled cucumber-tomato raita', why: 'Cools the spicy buttered pav bhaji masala.' },
          { pairing: 'Roasted urad papad and pickle', why: 'Adds crisp street-thali crunch.' },
          { pairing: 'Beetroot-onion kachumber', why: 'Brings bright freshness to every bite.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Rice turns mushy and clumpy', cause: 'Warm freshly cooked rice used', fix: 'Spread rice on a plate to cool and dry before tossing.' },
          { problem: 'Lacks Mumbai street flavor', cause: 'Too little butter or pav bhaji masala', fix: 'Add 1 tbsp butter and 1/2 tsp pav bhaji masala on the side, then toss.' },
          { problem: 'Rice sticks to the tawa', cause: 'Dry pan or low fat', fix: 'Use a well-seasoned flat pan with butter + 1 tsp oil.' },
          { problem: 'Tastes overly tangy', cause: 'Excess tomatoes and lemon', fix: 'Balance with a pinch of sugar and extra butter.' },
          { problem: 'Veggies stay raw', cause: 'Added straight with rice', fix: 'Sauté capsicum, peas, and boiled potatoes 3 minutes before adding rice.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'मुंबई स्ट्रीट स्टाइल तवा पुलाव का असली स्वाद ठंडे खिले-खिले बचे चावल, भरपूर मक्खन और भुने हुए पाव भाजी मसाले से आता है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'ताज़ा गरम चावल तुरंत इस्तेमाल करना', fix: 'चावल को कम से कम 2 घंटे ठंडा होने दें ताकि दाने टूटे बिना अलग रहें।' },
          { mistake: 'मसाला पकने से पहले चावल डालना', fix: 'प्याज़, टमाटर और पाव भाजी मसाले को मक्खन में अच्छी तरह भूनने के बाद चावल मिलाएँ।' },
          { mistake: 'तेज़ी से चम्मच चलाकर चावल तोड़ना', fix: 'किनारों से हल्के हाथ से पलटते हुए मिलाएँ।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'पाव भाजी मसाला', swap: '1 छोटा चम्मच गरम मसाला + 1/2 छोटा चम्मच अमचूर', impact: 'चटपटा स्ट्रीट मसाला स्वाद मिल जाता है।' },
          { ingredient: 'नमकीन मक्खन', swap: 'देसी घी + चुटकी भर अतिरिक्त नमक', impact: 'चावल में चमक और सौंधी खुशबू बनी रहती है।' },
          { ingredient: 'बचा बासमती चावल', swap: 'कोलम या सोना मसूरी ठंडा चावल', impact: 'छोटे दाने भी मसाले को अच्छी तरह सोखते हैं।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 2,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'एयरटाइट डिब्बे में 2 दिन तक फ्रिज में रखें; उबले आलू के कारण फ़्रीज़ न करें।',
        reheatingSteps: [
          'तवे या कड़ाही में 1 छोटा चम्मच मक्खन और 1 बड़ा चम्मच पानी छिड़ककर मध्यम आँच पर गरम करें।',
          'परोसने से पहले ताज़ा नींबू रस और हरा धनिया डालें।'
        ]
      },
      servingSuggestions: {
        heading: 'मुंबई तवा पुलाव के साथ क्या परोसें',
        items: [
          { pairing: 'ठंडा खीरा-टमाटर रायता', why: 'तीखे पाव भाजी मसाले को ठंडक से संतुलित करता है।' },
          { pairing: 'भुना पापड़ और अचार', why: 'स्ट्रीट स्टाइल थाली में कुरकुरापन जोड़ता है।' },
          { pairing: 'प्याज़-चुकंदर कचूमर', why: 'हर निवाले में ताज़गी लाता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'चावल टूटकर गीले हो जाएँ', cause: 'गरम चावल डालना', fix: 'चावल को थाली में फैलाकर पूरी तरह ठंडा करके डालें।' },
          { problem: 'स्ट्रीट जैसा चटपटा स्वाद न आए', cause: 'मक्खन या पाव भाजी मसाला कम होना', fix: '1 बड़ा चम्मच मक्खन व 1/2 छोटा चम्मच मसाला भूनकर मिलाएँ।' },
          { problem: 'तवे पर चावल चिपके', cause: 'पैन सूखा होना', fix: 'मक्खन के साथ 1 छोटा चम्मच तेल डालकर पकाएँ।' },
          { problem: 'स्वाद ज़्यादा खट्टा लगे', cause: 'टमाटर और नींबू अधिक होना', fix: 'चुटकी भर चीनी और थोड़ा मक्खन मिलाकर संतुलित करें।' },
          { problem: 'सब्ज़ियाँ कच्ची रह जाएँ', cause: 'चावल के साथ डालना', fix: 'चावल डालने से पहले सब्ज़ियाँ 3 मिनट मक्खन में भून लें।' }
        ]
      }
    }
  },
  'delhi-style-crispy-aloo-tikki-chaat': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Ultra-crispy Delhi aloo tikki relies on chilled, dry boiled potatoes bound with soaked poha and slow-toasted in desi ghee on a heavy tawa.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Using hot, freshly boiled potatoes', fix: 'Chill boiled potatoes for 2–3 hours so moisture evaporates and tikkis don’t turn soggy.' },
          { mistake: 'Frying on high heat', fix: 'Toast slowly on medium-low heat in ghee so a thick, golden crust forms all the way around.' },
          { mistake: 'Skipping a dry binder like poha or cornflour', fix: 'Fold in rinsed, squeezed poha to absorb extra potato moisture.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Thick poha', swap: '2 tbsp cornflour or arrowroot (vrat-friendly)', impact: 'Creates an equally crisp, glass-like outer crust.' },
          { ingredient: 'Desi ghee', swap: 'Neutral oil + 1 tbsp ghee for aroma', impact: 'Lighter to digest while keeping street-chaat richness.' },
          { ingredient: 'Green peas stuffing', swap: 'Spiced chana dal or crumbled paneer filling', impact: 'Adds classic Old Delhi halwai bite.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 2,
        freezerDays: 14,
        storageNotes: 'Shape raw tikkis and refrigerate 2 days or freeze on a tray up to 2 weeks; crisp fresh to order.',
        reheatingSteps: [
          'Toast pre-cooked tikkis on a dry or lightly greased tawa for 3 minutes per side until crackling crisp.',
          'Assemble chaat toppings (curd, chutneys, sev) only right before serving.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Crispy Aloo Tikki Chaat',
        items: [
          { pairing: 'Sweet-tangy imli saunth & mint chutney', why: 'Essential dual chutneys for authentic chaat.' },
          { pairing: 'Chilled sweetened whisked curd', why: 'Balances the spicy, crispy potato patty.' },
          { pairing: 'Pomegranate, ginger juliennes & nylon sev', why: 'Adds fresh pop and crunch on top.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Tikki breaks apart on the tawa', cause: 'Wet potatoes or too little binder', fix: 'Knead in 1–2 tbsp cornflour or dry poha powder and chill 15 mins.' },
          { problem: 'Crust stays pale and soft', cause: 'Low oil or rushed flipping', fix: 'Drizzle ghee along edges and toast undisturbed 4 minutes per side.' },
          { problem: 'Oily, greasy interior', cause: 'Oil too cold when shallow-frying', fix: 'Ensure tawa is medium-hot before placing tikkis.' },
          { problem: 'Stuffing leaks out', cause: 'Thin potato outer layer', fix: 'Keep potato shell thick and pinch edges smoothly.' },
          { problem: 'Chaat turns soggy fast', cause: 'Assembled too early', fix: 'Pour curd and chutneys over piping hot tikki only at the table.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'दिल्ली जैसी करारी आलू टिक्की चाट के लिए ठंडे उबले आलू, नमी सोखने वाला पोहा और भारी तवे पर देसी घी में धीमी आँच पर सेकना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'गरम उबले आलू तुरंत मसलना', fix: 'उबले आलू को 2–3 घंटे फ्रिज में ठंडा करें ताकि नमी सूख जाए और टिक्की न टूटे।' },
          { mistake: 'तेज़ आँच पर जल्दी तलना', fix: 'मध्यम-धीमी आँच पर घी में धीरे-धीरे सेकें ताकि बाहर से मोटी कुरकुरी परत बने।' },
          { mistake: 'पोहा या कॉर्नफ्लोर न मिलाना', fix: 'भीगा और निचोड़ा पोहा मिलाने से आलू की अतिरिक्त नमी सूख जाती है।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'मोटा पोहा', swap: '2 बड़े चम्मच कॉर्नफ्लोर या अरारोट', impact: 'काँच जैसी करारी बाहरी परत बनती है।' },
          { ingredient: 'देसी घी', swap: 'सादा तेल + खुशबू के लिए 1 बड़ा चम्मच घी', impact: 'हल्का होने के साथ चाट जैसा स्वाद रहता है।' },
          { ingredient: 'हरे मटर का भरावन', swap: 'उबली चना दाल या मसाला पनीर भरावन', impact: 'पुरानी दिल्ली जैसा शाही स्वाद मिलता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 2,
        freezerDays: 14,
        storageNotes: 'कच्ची टिक्की बनाकर फ्रिज में 2 दिन और फ़्रीज़र में 2 सप्ताह रख सकते हैं; खाने से ठीक पहले सेकें।',
        reheatingSteps: [
          'सेकी हुई टिक्की को तवे पर बिना ज़्यादा तेल के दोनों तरफ़ 3-3 मिनट फिर से कुरकुरा करें।',
          'दही, चटनी और सेव हमेशा परोसते समय ही ऊपर से डालें।'
        ]
      },
      servingSuggestions: {
        heading: 'आलू टिक्की चाट के साथ क्या परोसें',
        items: [
          { pairing: 'खट्टी-मीठी इमली सोंठ और हरी चटनी', why: 'असली दिल्ली चाट का आधार हैं।' },
          { pairing: 'ठंडा मीठा फेंटा दही', why: 'गरम करारी टिक्की के साथ शानदार लगता है।' },
          { pairing: 'अनार दाने, अदरक लच्छे और बारीक सेव', why: 'ताज़गी और अतिरिक्त कुरकुरापन देते हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'तवे पर टिक्की बिखर जाए', cause: 'गीले आलू या बाइंडर की कमी', fix: '1–2 बड़े चम्मच अरारोट या पोहा पाउडर मिलाकर 15 मिनट ठंडा करें।' },
          { problem: 'टिक्की कुरकुरी न बने', cause: 'कम घी या जल्दी पलटना', fix: 'किनारों पर घी डालकर हर तरफ़ बिना छेड़े 4 मिनट सेकें।' },
          { problem: 'टिक्की बहुत तेल सोखे', cause: 'तवा ज़्यादा ठंडा होना', fix: 'तवा मध्यम गरम होने पर ही टिक्की रखें।' },
          { problem: 'भरावन बाहर निकल आए', cause: 'बाहरी परत पतली होना', fix: 'आलू की परत थोड़ी मोटी रखकर किनारे चिकने बंद करें।' },
          { problem: 'चाट जल्दी नरम पड़ जाए', cause: 'पहले से सजाकर रखना', fix: 'गरम टिक्की पर दही-चटनी खाने के ठीक समय डालें।' }
        ]
      }
    }
  },
  'bina-maida-atta-veg-momos-in-kadhai': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Soft, juicy whole-wheat atta veg momos steamed in a kadhai turn tender when cabbage-carrot moisture is squeezed out and dough is rolled thin at the edges.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Skipping squeezing moisture from salted veggies', fix: 'Salt finely minced cabbage, rest 10 minutes, and squeeze dry before mixing spices.' },
          { mistake: 'Kneading soft roti-like atta dough', fix: 'Knead a firm, stiff dough and rest it 20 minutes so wrappers hold pleats cleanly.' },
          { mistake: 'Over-steaming past 10–12 minutes', fix: 'Steam just until wrappers turn glossy and slightly translucent; over-steaming makes atta chewy.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: '100% chakki atta', swap: '80% fine atta + 20% suji', impact: 'Makes wrappers slightly firmer and less sticky.' },
          { ingredient: 'Soy sauce in filling', swap: '1/2 tsp black pepper + pinch of amchur', impact: 'Clean savory flavor without soy.' },
          { ingredient: 'Steamer basket', swap: 'Greased steel sieve (chalni) inside a covered kadhai', impact: 'Works in every Indian kitchen without special gear.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 2,
        freezerDays: 30,
        storageNotes: 'Refrigerate steamed momos up to 2 days (brushed lightly with oil), or freeze raw shaped momos up to 1 month.',
        reheatingSteps: [
          'Re-steam refrigerated momos in a covered kadhai over boiling water for 3 minutes until soft.',
          'Never microwave uncovered or whole-wheat wrappers turn hard and rubbery.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Atta Veg Momos',
        items: [
          { pairing: 'Fiery roasted tomato-red chili momo chutney', why: 'Essential tangy-spicy street-cart dip.' },
          { pairing: 'Clear hot veg manchow or ginger broth', why: 'Turns momos into a cozy winter dinner.' },
          { pairing: 'Chili garlic oil drizzle', why: 'Adds restaurant-style umami heat.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Wrappers turn hard and chewy', cause: 'Dough too soft or over-steamed', fix: 'Roll edges thin, keep center slightly thicker, and steam 10 mins max.' },
          { problem: 'Momos stick to the sieve', cause: 'Dry plate or cold steam', fix: 'Brush oil generously or line the sieve with cabbage leaves.' },
          { problem: 'Filling tastes watery', cause: 'Veggies not squeezed dry', fix: 'Press grated cabbage/carrots in a cloth and mix 1 tsp cornflour.' },
          { problem: 'Pleats open while steaming', cause: 'Dry edges or overfilling', fix: 'Dab edges lightly with water and pinch pleats firmly.' },
          { problem: 'Dough shrinks while rolling', cause: 'Skipped resting time', fix: 'Cover kneaded dough with a damp cloth for 20 minutes first.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'कड़ाही में बिना मैदे के नरम और रसीले आटे के वेज मोमोज़ बनाने के लिए सब्ज़ियों का पानी निचोड़ना और किनारों को पतला बेलना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'सब्ज़ियों का पानी निचोड़े बिना भरना', fix: 'बारीक पत्तागोभी-गाजर में नमक लगाकर 10 मिनट रखें और कसकर पानी निचोड़ दें।' },
          { mistake: 'रोटी जैसा नरम आटा गूँथना', fix: 'सख्त आटा गूँथकर 20 मिनट ढककर रखें ताकि मोमोज़ की चुन्नटें सुंदर बनें।' },
          { mistake: '12 मिनट से ज़्यादा भाप में पकाना', fix: 'परत चमकदार होते ही गैस बंद कर दें, वरना आटा सख्त और रबड़ जैसा हो जाएगा।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: '100% चक्की आटा', swap: '80% बारीक आटा + 20% बारीक सूजी', impact: 'परत ज़्यादा मजबूत बनती है और चिपकती नहीं।' },
          { ingredient: 'सोया सॉस', swap: '1/2 छोटा चम्मच काली मिर्च + चुटकी भर अमचूर', impact: 'बिना सॉस के भी बढ़िया चटपटा स्वाद आता है।' },
          { ingredient: 'स्टीमर', swap: 'कड़ाही में पानी के ऊपर तेल लगी स्टील छलनी', impact: 'बिना अलग बर्तन के हर घर में आसानी से भाप लगती है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 2,
        freezerDays: 30,
        storageNotes: 'पके मोमोज़ पर हल्का तेल लगाकर 2 दिन फ्रिज में रखें, या कच्चे मोमोज़ 1 महीने फ़्रीज़ करें।',
        reheatingSteps: [
          'कड़ाही में उबलते पानी के ऊपर छलनी रखकर 3 मिनट दोबारा भाप दें ताकि मोमोज़ नरम हो जाएँ।',
          'बिना ढके माइक्रोवेव न करें वरना आटे की परत कड़क हो जाती है।'
        ]
      },
      servingSuggestions: {
        heading: 'आटे के वेज मोमोज़ के साथ क्या परोसें',
        items: [
          { pairing: 'तीखी टमाटर-लाल मिर्च मोमोज़ चटनी', why: 'मोमोज़ का सबसे ज़रूरी और लोकप्रिय साथ है।' },
          { pairing: 'गरमा-गरम अदरक-लहसुन क्लियर सूप', why: 'शाम के नाश्ते को संपूर्ण भोजन बनाता है।' },
          { pairing: 'चिली गार्लिक ऑयल', why: 'हर बाइट में रेस्टोरेंट जैसा तीखा स्वाद जोड़ता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'मोमोज़ की परत सख्त हो जाए', cause: 'ज़्यादा देर स्टीम करना या मोटी लोई', fix: 'किनारे पतले बेलें और सिर्फ़ 10 मिनट भाप दें।' },
          { problem: 'छलनी में मोमोज़ चिपक जाएँ', cause: 'तेल कम लगना', fix: 'छलनी पर अच्छी तरह तेल लगाएँ या पत्तागोभी का पत्ता बिछाएँ।' },
          { problem: 'भरावन में पानी छूट जाए', cause: 'सब्ज़ियाँ सही से न निचोड़ना', fix: 'कपड़े से पानी निचोड़कर 1 छोटा चम्मच कॉर्नफ्लोर मिलाएँ।' },
          { problem: 'भाप में मोमोज़ खुल जाएँ', cause: 'किनारे सूखे होना या ज़्यादा भरावन', fix: 'किनारों पर हल्का पानी लगाकर कसकर बंद करें।' },
          { problem: 'बेलते समय आटा सिकुड़े', cause: 'आटे को आराम न देना', fix: 'गूँथने के बाद गीले कपड़े से ढककर 20 मिनट रखें।' }
        ]
      }
    }
  },
  'sabudana-khichdi-navratri-vrat': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Fluffy, pearl-separated sabudana khichdi depends on rinsing starch away, soaking with just enough water to cover, and tossing with crushed peanuts before cooking.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Soaking in excess water', fix: 'Rinse 3 times until clear, then add water only up to the sabudana level and soak 4–5 hours.' },
          { mistake: 'Skipping crushed peanuts before pan-tossing', fix: 'Coat soaked pearls with coarsely crushed roasted peanuts first so they never clump together.' },
          { mistake: 'Cooking too long on high heat', fix: 'Sauté covered on low heat just 3–4 minutes until pearls turn translucent.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Desi ghee', swap: 'Cold-pressed peanut oil (vrat-safe)', impact: 'Keeps khichdi lighter with nutty aroma.' },
          { ingredient: 'Boiled potato cubes', swap: 'Diced boiled sweet potato (shakarkandi)', impact: 'Adds natural sweetness for fasting.' },
          { ingredient: 'Sendha namak', swap: 'Regular salt (on non-fasting days)', impact: 'Identical seasoning balance.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 2,
        freezerDays: 'Not recommended',
        storageNotes: 'Best served warm immediately; refrigerate leftovers up to 2 days in an airtight box.',
        reheatingSteps: [
          'Sprinkle 1 tbsp water in a non-stick pan and warm covered on lowest heat for 2 minutes.',
          'Finish with fresh lemon juice and coriander so pearls stay supple.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Sabudana Khichdi',
        items: [
          { pairing: 'Chilled plain or cucumber dahi', why: 'Cools the peanut-ghee richness.' },
          { pairing: 'Vrat-friendly green coriander-peanut chutney', why: 'Adds fresh zing to every spoonful.' },
          { pairing: 'Roasted makhana or banana chips', why: 'Adds crisp contrast on a fasting plate.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Khichdi turns into a sticky lump', cause: 'Unrinsed starch or excess soaking water', fix: 'Drain soaked pearls in a colander 30 mins and coat with peanut powder.' },
          { problem: 'Pearls stay hard in the center', cause: 'Under-soaked sabudana', fix: 'Sprinkle 2 tbsp warm water, cover, and steam on lowest flame 3 minutes.' },
          { problem: 'Sticks to the bottom of the pan', cause: 'Dry pan or high flame', fix: 'Use a heavy non-stick pan with adequate ghee on low heat.' },
          { problem: 'Tastes bland', cause: 'Missing acidity or sugar balance', fix: 'Stir in 1/2 tsp sugar and 1 tbsp fresh lemon juice at the end.' },
          { problem: 'Potatoes break and turn mushy', cause: 'Over-boiled potatoes', fix: 'Crisp potato cubes in ghee first before adding sabudana.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'मोती जैसी खिली-खिली साबूदाना खिचड़ी के लिए स्टार्च धोना, बराबर नाप से भिगोना और पकाने से पहले दरदरी मूंगफली मिलाना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'ज़्यादा पानी में साबूदाना भिगोना', fix: '3 बार धोकर साबूदाने के स्तर तक ही पानी डालें और 4–5 घंटे भिगोएँ।' },
          { mistake: 'कड़ाही में डालने से पहले मूंगफली न मिलाना', fix: 'भीगे साबूदाने में दरदरी भुनी मूंगफली पहले ही मिला लें ताकि दाने चिपकें नहीं।' },
          { mistake: 'तेज़ आँच पर ज़्यादा देर पकाना', fix: 'धीमी आँच पर ढककर सिर्फ़ 3–4 मिनट पारदर्शी होने तक पकाएँ।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'देसी घी', swap: 'मूंगफली का तेल (व्रत के लिए उपयुक्त)', impact: 'हल्कापन और सौंधा स्वाद दोनों रहते हैं।' },
          { ingredient: 'उबले आलू', swap: 'उबली शकरकंद के टुकड़े', impact: 'व्रत में हल्की प्राकृतिक मिठास मिलती है।' },
          { ingredient: 'सेंधा नमक', swap: 'सादा नमक (बिना व्रत वाले दिन)', impact: 'स्वाद का संतुलन वैसा ही रहता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 2,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'गरम परोसना सबसे अच्छा है; बची खिचड़ी को एयरटाइट डिब्बे में 2 दिन तक फ्रिज में रखें।',
        reheatingSteps: [
          'नॉन-स्टिक पैन में 1 बड़ा चम्मच पानी छिड़ककर सबसे धीमी आँच पर ढककर 2 मिनट गरम करें।',
          'परोसने से पहले ताज़ा नींबू रस और हरा धनिया मिलाएँ।'
        ]
      },
      servingSuggestions: {
        heading: 'साबूदाना खिचड़ी के साथ क्या परोसें',
        items: [
          { pairing: 'ठंडा सादा या खीरा दही', why: 'घी और मूंगफली की गरमाहट को संतुलित करता है।' },
          { pairing: 'व्रत वाली हरी धनिया-मूंगफली चटनी', why: 'हर चम्मच में ताज़ा चटपटा स्वाद जोड़ती है।' },
          { pairing: 'भुने मखाने या केले के चिप्स', why: 'फलाहारी थाली में कुरकुरापन लाते हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'खिचड़ी चिपककर हलवा बन जाए', cause: 'स्टार्च न धोना या ज़्यादा पानी', fix: 'भिगोने के बाद 30 मिनट छलनी में रखें और मूंगफली पाउडर मिलाएँ।' },
          { problem: 'दाने अंदर से सख्त रह जाएँ', cause: 'साबूदाना कम भीगना', fix: '2 बड़े चम्मच गुनगुना पानी छिड़ककर 3 मिनट ढककर भाप दें।' },
          { problem: 'कड़ाही में चिपक जाए', cause: 'तेज़ आँच या कम घी', fix: 'भारी नॉन-स्टिक पैन में धीमी आँच पर पकाएँ।' },
          { problem: 'स्वाद फीका लगे', cause: 'खटास-मिठास की कमी', fix: 'आख़िर में 1/2 छोटा चम्मच चीनी और नींबू का रस डालें।' },
          { problem: 'आलू टूटकर मैश हो जाएँ', cause: 'ज़्यादा उबले आलू', fix: 'आलू के टुकड़ों को पहले घी में हल्का कुरकुरा भून लें।' }
        ]
      }
    }
  },
  'restaurant-style-jeera-rice-fluffy': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Long, separate restaurant-style jeera rice comes from rinsing aged basmati clear, soaking 20 minutes, and cooking in measured boiling water with ghee-toasted cumin.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Skipping the 20-minute soak', fix: 'Soaking lets aged basmati grains elongate evenly without snapping during boiling.' },
          { mistake: 'Stirring rice once it boils', fix: 'Stir gently only once after adding water, then cover and leave undisturbed.' },
          { mistake: 'Fluffing immediately off the flame', fix: 'Rest covered for 5 minutes after switching off heat so steam sets each grain.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Desi ghee', swap: '1 tbsp butter + 1 tsp neutral oil', impact: 'Keeps grains glossy with mild buttery richness.' },
          { ingredient: 'Regular cumin (jeera)', swap: 'Shahi jeera (imperial cumin)', impact: 'Delivers a finer, sweeter restaurant aroma.' },
          { ingredient: 'Lemon juice', swap: '1/2 tsp white vinegar', impact: 'Keeps grains bright white and non-sticky.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 3,
        freezerDays: 30,
        storageNotes: 'Cool flat on a tray before refrigerating up to 3 days or freezing in flat bags up to 1 month.',
        reheatingSteps: [
          'Sprinkle 1–2 tbsp water over rice and microwave covered for 90 seconds, or steam in a covered pan.',
          'Fluff gently with a fork and add a small dot of ghee.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Jeera Rice',
        items: [
          { pairing: 'Dhaba yellow dal tadka or dal fry', why: 'The most beloved everyday Indian comfort duo.' },
          { pairing: 'Rajma masala or kadai paneer', why: 'Soaks up thick, spiced gravies without overpowering them.' },
          { pairing: 'Boondi raita and roasted papad', why: 'Adds cooling creaminess and crisp crunch.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Rice turns mushy and sticky', cause: 'Too much water or over-soaking', fix: 'Use 1:1.75 rice-to-water ratio and drain soaked rice thoroughly.' },
          { problem: 'Grains break into short pieces', cause: 'Vigorous stirring while hot', fix: 'Fluff only with a fork after a 5-minute rest.' },
          { problem: 'Cumin seeds burn', cause: 'Ghee smoking before adding jeera', fix: 'Crack cumin on medium-low heat until fragrant, not black.' },
          { problem: 'Undercooked crunchy centers', cause: 'Lid lifted early or too little water', fix: 'Sprinkle 2 tbsp hot water, cover tightly, and steam 3 minutes on lowest heat.' },
          { problem: 'Dull, yellowish color', cause: 'Skipped lemon juice or burnt spices', fix: 'Add 1 tsp fresh lemon juice with the boiling water.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'रेस्टोरेंट जैसे लंबे और खिले-खिले जीरा राइस के लिए पुराने बासमती को साफ धोना, 20 मिनट भिगोना और नापकर उबलते पानी में धीमी भाप पर पकाना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'चावल को 20 मिनट न भिगोना', fix: 'भिगोने से बासमती के दाने बिना टूटे लंबे और बराबर पकते हैं।' },
          { mistake: 'उबालते समय बार-बार चलाना', fix: 'पानी डालने के बाद सिर्फ़ एक बार हल्का चलाएँ और ढककर छोड़ दें।' },
          { mistake: 'गैस बंद करते ही तुरंत परोसना', fix: '5 मिनट ढका रहने दें ताकि भाप से हर दाना अलग-अलग सेट हो जाए।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'देसी घी', swap: '1 बड़ा चम्मच मक्खन + 1 छोटा चम्मच सादा तेल', impact: 'दाने चमकदार और नरम बने रहते हैं।' },
          { ingredient: 'सादा जीरा', swap: 'शाही जीरा', impact: 'ज़्यादा महीन और दावत जैसी खुशबू आती है।' },
          { ingredient: 'नींबू का रस', swap: '1/2 छोटा चम्मच सफेद सिरका', impact: 'चावल बिल्कुल सफेद और बिना चिपके पकते हैं।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 3,
        freezerDays: 30,
        storageNotes: 'ठंडा करके एयरटाइट डिब्बे में 3 दिन फ्रिज में और 1 महीने फ़्रीज़र में रख सकते हैं।',
        reheatingSteps: [
          '1–2 बड़े चम्मच पानी छिड़ककर ढककर 90 सेकंड माइक्रोवेव या धीमी आँच पर भाप दें।',
          'काँटे (फ़ॉर्क) से हल्का अलग करें और थोड़ा घी डालें।'
        ]
      },
      servingSuggestions: {
        heading: 'जीरा राइस के साथ क्या परोसें',
        items: [
          { pairing: 'ढाबा स्टाइल पीली दाल तड़का', why: 'भारतीय घरों का सबसे पसंदीदा आरामदायक मेल है।' },
          { pairing: 'राजमा मसाला या कड़ाही पनीर', why: 'गाढ़ी मसालेदार ग्रेवी के साथ शानदार लगता है।' },
          { pairing: 'बूंदी रायता और भुना पापड़', why: 'ठंडक और कुरकुरापन दोनों जोड़ता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'चावल चिपचिपे और गीले बनें', cause: 'ज़्यादा पानी या अधिक भिगोना', fix: '1 कप चावल में 1.75 कप पानी नापकर डालें और छानकर भूनें।' },
          { problem: 'चावल के दाने टूट जाएँ', cause: 'गरम में ज़्यादा चलाना', fix: '5 मिनट आराम देने के बाद काँटे से हल्के हाथ से खोलें।' },
          { problem: 'जीरा जलकर काला पड़े', cause: 'बहुत तेज़ गरम घी', fix: 'मध्यम-धीमी आँच पर जीरा चटकाएँ, काला न होने दें।' },
          { problem: 'दाने अंदर से कड़े रह जाएँ', cause: 'भाप निकल जाना या कम पानी', fix: '2 बड़े चम्मच गरम पानी छिड़ककर 3 मिनट दम पर रखें।' },
          { problem: 'चावल सफेद न दिखें', cause: 'नींबू रस न डालना', fix: 'उबलते पानी में 1 छोटा चम्मच नींबू रस ज़रूर डालें।' }
        ]
      }
    }
  },
  'royal-shahi-pulao': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Fragrant royal shahi pulao balances saffron-infused basmati, crisp birista onions, and ghee-roasted paneer and nuts without turning heavy or clumpy.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Adding saffron strands dry', fix: 'Soak saffron in 2 tbsp warm milk for 15 minutes so its golden color and aroma bloom.' },
          { mistake: 'Frying nuts and paneer in the same pan too long', fix: 'Toast cashews, raisins, and paneer separately and fold in only after rice is cooked.' },
          { mistake: 'Over-crowding with wet vegetables', fix: 'Sauté carrots, peas, and beans lightly so they stay vibrant and don’t release water.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Saffron strands', swap: '1/4 tsp kewra water + pinch of turmeric', impact: 'Provides festive floral aroma at lower cost.' },
          { ingredient: 'Paneer cubes', swap: 'Roasted makhana (fox nuts) or soy chunks', impact: 'Keeps the royal texture with lighter protein.' },
          { ingredient: 'Warm milk', swap: 'Thin coconut milk', impact: 'Dairy-free richness with subtle sweetness.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 3,
        freezerDays: 'Not recommended',
        storageNotes: 'Refrigerate in an airtight container up to 3 days; freezing alters paneer and nut crunch.',
        reheatingSteps: [
          'Steam covered in a wide pan with 1 tbsp milk or water on low heat for 4 minutes.',
          'Top with reserved crisp birista and toasted cashews before serving.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Royal Shahi Pulao',
        items: [
          { pairing: 'Pineapple or boondi raita', why: 'Sweet-tangy yogurt cuts the rich ghee and nuts.' },
          { pairing: 'Paneer butter masala or dal makhani', why: 'Elevates the meal into a festive banquet.' },
          { pairing: 'Mint-coriander chutney and kachumber', why: 'Adds fresh herbaceous contrast.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Raisins burn and turn bitter', cause: 'Fried too long with cashews', fix: 'Fry cashews first, then toss raisins for just 5 seconds until plump.' },
          { problem: 'Rice turns soggy', cause: 'Milk + water total exceeded ratio', fix: 'Count saffron milk as part of the total cooking liquid.' },
          { problem: 'Paneer turns rubbery', cause: 'Boiled inside the rice', fix: 'Pan-sear paneer golden and fold in gently at the end.' },
          { problem: 'Birista onions taste bitter', cause: 'Over-browned in ghee', fix: 'Remove onions when medium golden; residual heat darkens them.' },
          { problem: 'Saffron color looks uneven', cause: 'Drizzled too early', fix: 'Drizzle saffron milk over 90%-cooked rice before final 5-min dum.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'शाही पुलाव में केसर वाले बासमती चावल, कुरकुरे बिरिस्ता प्याज़ और घी में भुने पनीर व मेवों का संतुलन ही इसे दावत लायक बनाता है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'केसर के धागे सूखे ही डाल देना', fix: 'केसर को 2 बड़े चम्मच गुनगुने दूध में 15 मिनट भिगोएँ ताकि रंग और खुशबू खिले।' },
          { mistake: 'मेवों और पनीर को चावल के साथ उबालना', fix: 'काजू, किशमिश और पनीर अलग से घी में भूनकर अंत में मिलाएँ।' },
          { mistake: 'ज़्यादा गीली सब्ज़ियाँ डालना', fix: 'गाजर, बीन्स और मटर को हल्का भून लें ताकि पानी न छूटे।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'केसर के धागे', swap: '1/4 छोटा चम्मच केवड़ा जल + चुटकी भर हल्दी', impact: 'कम खर्च में शाही खुशबू और रंग मिलता है।' },
          { ingredient: 'पनीर के टुकड़े', swap: 'घी में भुने मखाने', impact: 'हल्कापन और शाही कुरकुरापन देता है।' },
          { ingredient: 'गुनगुना दूध', swap: 'पतला नारियल का दूध', impact: 'डेयरी-फ्री क्रीमी मिठास देता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 3,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'एयरटाइट डिब्बे में 3 दिन तक फ्रिज में रखें; पनीर और मेवों के कारण फ़्रीज़ न करें।',
        reheatingSteps: [
          'पैन में 1 बड़ा चम्मच दूध या पानी छिड़ककर ढककर 4 मिनट धीमी आँच पर भाप दें।',
          'परोसने से पहले ऊपर से बिरिस्ता और भुने काजू डालें।'
        ]
      },
      servingSuggestions: {
        heading: 'शाही पुलाव के साथ क्या परोसें',
        items: [
          { pairing: 'अनानास या बूंदी का रायता', why: 'घी और मेवों की समृद्धि को ताज़गी से संतुलित करता है।' },
          { pairing: 'पनीर बटर मसाला या दाल मखनी', why: 'त्योहारी दावत की थाली पूरी करता है।' },
          { pairing: 'पुदीना चटनी और कचूमर सलाद', why: 'मीठे-सौंधे पुलाव में चटपटापन जोड़ता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'किशमिश जलकर कड़वी लगे', cause: 'काजू के साथ ज़्यादा देर भुनना', fix: 'पहले काजू भूनें, फिर किशमिश सिर्फ़ 5 सेकंड फूलने तक भूनें।' },
          { problem: 'चावल गीले और चिपचिपे बनें', cause: 'दूध और पानी मिलाकर ज़्यादा होना', fix: 'केसर वाला दूध कुल पानी के नाप में ही गिनें।' },
          { problem: 'पनीर सख्त हो जाए', cause: 'चावल के साथ उबलना', fix: 'पनीर को अलग सुनहरा तलकर अंत में हल्के हाथ से मिलाएँ।' },
          { problem: 'बिरिस्ता प्याज़ कड़वे लगें', cause: 'ज़्यादा गहरे भूरे हो जाना', fix: 'हल्का सुनहरा होते ही निकाल लें, गरमाहट से रंग अपने आप गहरा होगा।' },
          { problem: 'केसर का रंग एक जगह जमा रहे', cause: 'शुरू में ही डाल देना', fix: 'चावल 90% पकने पर ऊपर से केसर दूध छिड़ककर 5 मिनट दम दें।' }
        ]
      }
    }
  },
  'tikka-dum-biryani': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Paneer tikka dum biryani marries charred smoky tawa paneer with 75%-cooked fragrant basmati layered over spiced gravy and sealed for aromatic dum steaming.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Boiling biryani rice past 75% doneness', fix: 'Drain rice while a slight bite remains at the center so it finishes perfectly during dum.' },
          { mistake: 'Making the tikka gravy too dry', fix: 'Leave a generous, saucy masala base at the bottom so steam rises without scorching.' },
          { mistake: 'Skipping the tawa under the pot', fix: 'Place a heavy iron tawa beneath the handi during dum for even, burn-free heat.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Paneer tikka', swap: 'Marinated tandoori soya chaap or roasted cauliflower', impact: 'Absorbs smoky spices just as well.' },
          { ingredient: 'Saffron milk', swap: '1/4 tsp rose water + pinch of turmeric', impact: 'Gives classic royal aroma and golden streaks.' },
          { ingredient: 'Dough seal (parda)', swap: 'Tightly tucked foil + heavy lid', impact: 'Traps steam cleanly without kneading extra dough.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 3,
        freezerDays: 'Not recommended',
        storageNotes: 'Refrigerate in an airtight container up to 3 days; freezing makes paneer spongy.',
        reheatingSteps: [
          'Sprinkle 2 tbsp water or milk, cover tightly, and steam on a low-heat tawa for 5 minutes.',
          'Fluff vertically from bottom to top so all three colored layers show.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Paneer Tikka Dum Biryani',
        items: [
          { pairing: 'Burhani garlic raita or mint raita', why: 'Cools the smoky tandoori masala and spices.' },
          { pairing: 'Mirchi ka salan', why: 'Rich nutty-tangy gravy pairs traditionally with dum biryani.' },
          { pairing: 'Lemon wedges and pickled onions', why: 'Brightens every layered spoonful.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Bottom layer burns during dum', cause: 'Direct high flame or dry gravy', fix: 'Always keep a heavy tawa underneath and 1/4 cup moisture at the base.' },
          { problem: 'Rice turns mushy', cause: 'Over-boiled before layering', fix: 'Boil rice only 5–6 minutes (75% done) before draining.' },
          { problem: 'Paneer dries out', cause: 'Over-charred before layering', fix: 'Sear tikka quickly on high heat and nestle inside the gravy layer.' },
          { problem: 'Biryani lacks smoky flavor', cause: 'No dhungar or flame char', fix: 'Give the layered pot a 2-minute coal dhungar before sealing.' },
          { problem: 'Top rice layer stays dry', cause: 'Steam escaped during dum', fix: 'Seal lid tightly with foil and drizzle 1 tbsp ghee + saffron milk on top.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'पनीर टिक्का दम बिरयानी का असली स्वाद 75% पके बासमती चावल, धुआँदार तवा पनीर टिक्का और तवे पर धीमी आँच के दम से उभरता है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'चावल को 100% उबालकर परत लगाना', fix: 'चावल 75% पकने पर ही छान लें ताकि दम में दाने खिले रहें, हलवा न बनें।' },
          { mistake: 'नीचे की ग्रेवी को बहुत सूखा रखना', fix: 'तले में थोड़ी रसीली ग्रेवी रखें ताकि दम में भाप बने और मसाला जले नहीं।' },
          { mistake: 'हांडी के नीचे तवा न रखना', fix: 'सीधी आँच से बचाने के लिए हमेशा भारी तवा रखकर ही दम दें।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'पनीर टिक्का', swap: 'तंदूरी सोया चाप या भुनी गोभी', impact: 'उसी तरह धुआँदार मसालेदार स्वाद सोखती है।' },
          { ingredient: 'केसर दूध', swap: '1/4 छोटा चम्मच गुलाब जल + चुटकी भर हल्दी', impact: 'शाही खुशबू और सुनहरे चावल मिलते हैं।' },
          { ingredient: 'आटे की सील', swap: 'फॉयल पेपर और भारी ढक्कन', impact: 'बिना आटा गूँथे भाप अच्छी तरह बंद रहती है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 3,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'एयरटाइट डिब्बे में 3 दिन तक फ्रिज में रखें; पनीर के कारण फ़्रीज़ न करें।',
        reheatingSteps: [
          '2 बड़े चम्मच पानी या दूध छिड़ककर ढकें और तवे पर धीमी आँच पर 5 मिनट भाप दें।',
          'नीचे से ऊपर की ओर हल्के हाथ से निकालें ताकि रंग-बिरंगी परतें दिखें।'
        ]
      },
      servingSuggestions: {
        heading: 'पनीर टिक्का दम बिरयानी के साथ क्या परोसें',
        items: [
          { pairing: 'बुरहानी लहसुन रायता या पुदीना रायता', why: 'तंदूरी मसालों की गरमाहट को ठंडक देता है।' },
          { pairing: 'मिर्ची का सालन', why: 'दम बिरयानी के साथ पारंपरिक मूंगफली-तिल की ग्रेवी है।' },
          { pairing: 'नींबू के टुकड़े और सिरके वाले प्याज़', why: 'हर निवाले में ताज़गी बढ़ाते हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'नीचे की परत जल जाए', cause: 'सीधी आँच या सूखी ग्रेवी', fix: 'नीचे तवा रखें और बेस में 1/4 कप नमी ज़रूर रखें।' },
          { problem: 'चावल चिपककर टूट जाएँ', cause: 'ज़्यादा उबाल देना', fix: 'चावल सिर्फ़ 5–6 मिनट (75%) पकाकर तुरंत छानें।' },
          { problem: 'पनीर सूखा लगे', cause: 'ज़्यादा देर सेकना', fix: 'तेज़ आँच पर जल्दी सेककर मसाला ग्रेवी के अंदर दबाएँ।' },
          { problem: 'स्मोकी तंदूरी खुशबू न आए', cause: 'धुंगार न देना', fix: 'दम से पहले 2 मिनट कोयले का धुआँ दें।' },
          { problem: 'ऊपर के चावल सूखे रह जाएँ', cause: 'भाप बाहर निकल जाना', fix: 'ढक्कन कसकर बंद करें और ऊपर 1 बड़ा चम्मच घी डालें।' }
        ]
      }
    }
  },
  'imli-ki-chutney': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Glossy halwai-style imli ki chutney gets its balanced sweet-tangy depth from strained tamarind pulp simmered with grated jaggery, dry ginger (saunth), and roasted cumin.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Skipping straining the tamarind pulp', fix: 'Press soaked tamarind through a fine mesh sieve to remove all fibers and seeds.' },
          { mistake: 'Boiling until thick like jam while hot', fix: 'Switch off the flame when it coats the back of a spoon; it thickens much more as it cools.' },
          { mistake: 'Using only sugar instead of jaggery', fix: 'Jaggery (or 70:30 jaggery-sugar) gives the signature caramel color and chaat depth.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Seedless tamarind block', swap: '3 tbsp concentrated tamarind paste + 1.5 cups water', impact: 'Skips soaking and straining with identical tang.' },
          { ingredient: 'Jaggery (gur)', swap: 'Dark brown sugar or pitted dates (khajoor)', impact: 'Dates add natural thickness and fruity sweetness.' },
          { ingredient: 'Dry ginger powder (saunth)', swap: '1 tsp finely grated fresh ginger simmered and strained', impact: 'Fresh zing with slightly milder warmth.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 60,
        freezerDays: 180,
        storageNotes: 'Store in a sterilized dry glass jar in the fridge for up to 2 months or freeze in ice trays up to 6 months.',
        reheatingSteps: [
          'Always scoop with a clean, dry spoon; serve chilled or at room temperature for chaat.',
          'If thickened too much in the fridge, whisk in 1–2 tbsp warm water.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Imli Ki Chutney',
        items: [
          { pairing: 'Aloo tikki, samosa, or dahi bhalla', why: 'The indispensable sweet-tangy chaat drizzle.' },
          { pairing: 'Pani puri and sev puri', why: 'Balances spicy mint-chili water and crunchy sev.' },
          { pairing: 'Moong dal chilla or pakoras', why: 'Classic monsoon snack dip.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Chutney turns rock-hard when cold', cause: 'Over-boiled past spoon-coating stage', fix: 'Simmer briefly with 2–3 tbsp hot water until pourable.' },
          { problem: 'Too sour and sharp', cause: 'Very tart tamarind or low jaggery', fix: 'Simmer in 2–3 tbsp extra grated jaggery or sugar.' },
          { problem: 'Too sweet, lacks tang', cause: 'Excess jaggery', fix: 'Add 1/2 tsp amchur or extra tamarind pulp and simmer 3 mins.' },
          { problem: 'Gritty or fibrous mouthfeel', cause: 'Coarse strainer used', fix: 'Pass warm chutney once more through a fine tea strainer.' },
          { problem: 'Ferments or molds in jar', cause: 'Wet spoon or unsterilized jar', fix: 'Use a dry glass bottle and refrigerate immediately after cooling.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'हलवाई जैसी चमकदार खट्टी-मीठी इमली की चटनी के लिए छने हुए इमली के गूदे को गुड़, सोंठ और भुने जीरे के साथ सही गाढ़ेपन तक पकाना ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'इमली का गूदा सही से न छानना', fix: 'भीगी इमली को मसलकर बारीक छलनी से छानें ताकि रेशे और बीज बिल्कुल न रहें।' },
          { mistake: 'गरम में ही बहुत ज़्यादा गाढ़ा कर देना', fix: 'चम्मच पर पतली परत चढ़ते ही गैस बंद कर दें, ठंडी होकर यह और गाढ़ी होगी।' },
          { mistake: 'केवल सफेद चीनी का इस्तेमाल', fix: 'गुड़ (या गुड़ और चीनी दोनों) डालने से असली सोंठ जैसा रंग और स्वाद आता है।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'बीज रहित इमली', swap: '3 बड़े चम्मच इमली पेस्ट + 1.5 कप पानी', impact: 'बिना भिगोए और छाने तुरंत चटनी बन जाती है।' },
          { ingredient: 'गुड़', swap: 'ब्राउन शुगर या बीज रहित खजूर', impact: 'खजूर से प्राकृतिक गाढ़ापन और शाही मिठास मिलती है।' },
          { ingredient: 'सोंठ (सूखी अदरक पाउडर)', swap: '1 छोटा चम्मच कद्दूकस ताज़ा अदरक (छान लें)', impact: 'ताज़ी खुशबू और हल्का तीखापन देता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 60,
        freezerDays: 180,
        storageNotes: 'सूखे काँच के जार में फ्रिज में 2 महीने और फ़्रीज़र में 6 महीने तक सुरक्षित रहती है।',
        reheatingSteps: [
          'हमेशा सूखे और साफ चम्मच से निकालें; चाट के लिए ठंडी या सामान्य तापमान पर परोसें।',
          'ज़्यादा गाढ़ी हो जाए तो थोड़ा गुनगुना पानी मिलाकर फेंट लें।'
        ]
      },
      servingSuggestions: {
        heading: 'इमली की चटनी के साथ क्या परोसें',
        items: [
          { pairing: 'आलू टिक्की, समोसा और दही भल्ला', why: 'हर चाट का स्वाद दोगुना करने वाली अनिवार्य चटनी है।' },
          { pairing: 'पानी पूरी और सेव पूरी', why: 'तीखे पानी और सेव के साथ मीठा-खट्टा संतुलन देती है।' },
          { pairing: 'पकोड़े और बेसन चीला', why: 'शाम के नाश्ते के साथ बढ़िया डिप बनती है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'ठंडी होकर बहुत गाढ़ी जम जाए', cause: 'ज़्यादा देर उबाल देना', fix: '2–3 बड़े चम्मच गरम पानी मिलाकर हल्का उबाल लें।' },
          { problem: 'बहुत खट्टी लगे', cause: 'खट्टी इमली या गुड़ कम होना', fix: '2–3 बड़े चम्मच अतिरिक्त गुड़ डालकर 3 मिनट पकाएँ।' },
          { problem: 'ज़्यादा मीठी लगे', cause: 'गुड़ अधिक पड़ जाना', fix: '1/2 छोटा चम्मच अमचूर या थोड़ा इमली का पानी मिलाकर उबालें।' },
          { problem: 'चटनी में रेशे महसूस हों', cause: 'मोटी छलनी से छानना', fix: 'गुनगुनी चटनी को बारीक चाय छलनी से दोबारा छान लें।' },
          { problem: 'जल्दी खराब हो या फफूँद लगे', cause: 'गीला चम्मच या नमी वाला जार', fix: 'पूरी तरह ठंडी कर सूखे काँच के जार में फ्रिज में रखें।' }
        ]
      }
    }
  },
  'malai-kofta-curry': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Melt-in-mouth malai kofta curry stays crisp-outside and creamy-inside when paneer-potato koftas use minimal cornflour and are added to warm gravy right before serving.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Boiling koftas inside the gravy', fix: 'Never simmer koftas in the curry; place fried koftas in a bowl and pour hot gravy over them.' },
          { mistake: 'Using watery potatoes or warm paneer', fix: 'Use chilled dry boiled potatoes and well-drained grated paneer so koftas don’t burst in oil.' },
          { mistake: 'Adding too much cornflour', fix: 'Use only 2–3 tbsp cornflour for binding; excess flour makes koftas dense and rubbery.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Cornflour', swap: '2 tbsp maida or arrowroot powder', impact: 'Provides smooth binding with crisp golden crust.' },
          { ingredient: 'Fresh cream', swap: 'Malai whisked with 2 tbsp milk', impact: 'Identical velvety Mughlai richness.' },
          { ingredient: 'Deep-frying koftas', swap: 'Cook in greased appe pan (paniyaram) turning often', impact: 'Uses 80% less oil while keeping round shape.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 3,
        freezerDays: 14,
        storageNotes: 'Always store gravy and fried koftas separately—gravy keeps 3 days in the fridge (or 2 weeks frozen) and koftas 2 days.',
        reheatingSteps: [
          'Reheat gravy with 2 tbsp milk/water until simmering; crisp koftas 3 minutes in an air fryer or oven.',
          'Pour hot gravy over warm koftas just before bringing to the table.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Malai Kofta Curry',
        items: [
          { pairing: 'Garlic butter naan or lachha paratha', why: 'Best for scooping the silky cashew-tomato gravy.' },
          { pairing: 'Saffron jeera rice', why: 'Balances the rich Mughlai sauce.' },
          { pairing: 'Vinegar-soaked onion rings', why: 'Cuts through the creamy sweetness.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Koftas burst in hot oil', cause: 'Wet potatoes, trapped air, or cold oil', fix: 'Test one kofta first; if it cracks, knead in 1 tbsp cornflour.' },
          { problem: 'Koftas turn soggy in minutes', cause: 'Simmered in gravy', fix: 'Always pour hot gravy onto koftas only at serving time.' },
          { problem: 'Gravy tastes overly sweet', cause: 'Too many cashews/onions', fix: 'Add 1/4 tsp kasuri methi, black pepper, and a pinch of red chili.' },
          { problem: 'Gravy feels grainy', cause: 'Unstrained tomato-cashew puree', fix: 'Pass blended masala through a mesh strainer before simmering.' },
          { problem: 'Koftas feel dense and heavy', cause: 'Over-kneading or excess flour', fix: 'Mix lightly with fingertips and keep cornflour minimal.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'मुँह में घुलने वाली मलाई कोफ्ता करी के लिए सूखे आलू-पनीर में कम कॉर्नफ्लोर मिलाकर कोफ्ते तलना और परोसते समय ही ऊपर से गरम ग्रेवी डालना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'कोफ्तों को ग्रेवी में डालकर उबालना', fix: 'कोफ्तों को कभी ग्रेवी में न उबालें; बाउल में कोफ्ते रखकर ऊपर से गरम ग्रेवी डालें।' },
          { mistake: 'गीले आलू इस्तेमाल करना', fix: 'ठंडे और कम नमी वाले उबले आलू व सूखा पनीर लें ताकि तेल में कोफ्ते न फटें।' },
          { mistake: 'बहुत ज़्यादा कॉर्नफ्लोर डालना', fix: 'सिर्फ़ 2–3 बड़े चम्मच कॉर्नफ्लोर डालें, वरना कोफ्ते सख्त और आटे जैसे बनेंगे।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'कॉर्नफ्लोर', swap: '2 बड़े चम्मच मैदा या अरारोट', impact: 'कोफ्ते आसानी से बँधते हैं और सुनहरे तलते हैं।' },
          { ingredient: 'ताज़ी क्रीम', swap: 'दूध के साथ फेंटी घर की मलाई', impact: 'उसी तरह का मखमली और शाही स्वाद देती है।' },
          { ingredient: 'गहरे तेल में तलना', swap: 'अप्पे पैन में कम घी से घुमाकर सेकना', impact: '80% कम तेल में गोल और कुरकुरे कोफ्ते बनते हैं।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 3,
        freezerDays: 14,
        storageNotes: 'ग्रेवी और कोफ्ते हमेशा अलग रखें—ग्रेवी फ्रिज में 3 दिन (फ़्रीज़र में 2 सप्ताह) और कोफ्ते 2 दिन ठीक रहते हैं।',
        reheatingSteps: [
          'ग्रेवी में 2 बड़े चम्मच दूध/पानी डालकर उबालें और कोफ्तों को एयर फ्रायर में 3 मिनट गरम करें।',
          'खाने के ठीक समय कोफ्तों पर गरम ग्रेवी डालें।'
        ]
      },
      servingSuggestions: {
        heading: 'मलाई कोफ्ता करी के साथ क्या परोसें',
        items: [
          { pairing: 'गार्लिक बटर नान या लच्छा पराठा', why: 'मखमली काजू-टमाटर ग्रेवी के साथ बेहतरीन लगता है।' },
          { pairing: 'केसरिया जीरा राइस', why: 'शाही करी के स्वाद को हल्का और संतुलित रखता है।' },
          { pairing: 'सिरके वाले प्याज़ के छल्ले', why: 'क्रीमी मिठास को ताज़ा खट्टेपन से काटते हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'तलते समय कोफ्ते फट जाएँ', cause: 'गीले आलू या ठंडा तेल', fix: 'पहले एक कोफ्ता तलकर देखें; फटे तो 1 बड़ा चम्मच कॉर्नफ्लोर और मिलाएँ।' },
          { problem: 'कोफ्ते तुरंत गलकर टूट जाएँ', cause: 'ग्रेवी में उबाल देना', fix: 'परोसते समय ही कोफ्तों पर गरम ग्रेवी डालें।' },
          { problem: 'ग्रेवी ज़्यादा मीठी लगे', cause: 'काजू और प्याज़ अधिक होना', fix: 'कसूरी मेथी, काली मिर्च और थोड़ी लाल मिर्च मिलाएँ।' },
          { problem: 'ग्रेवी दरदरी दिखे', cause: 'प्यूरी न छानना', fix: 'पिसी हुई ग्रेवी को छलनी से छानकर पकाएँ।' },
          { problem: 'कोफ्ते अंदर से सख्त लगें', cause: 'ज़्यादा गूँथना या अधिक आटा', fix: 'हल्के हाथ से मिलाएँ और कॉर्नफ्लोर कम रखें।' }
        ]
      }
    }
  },
  'homestyle-vegetable-sambar': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Aromatic homestyle vegetable sambar gets its depth from mashed toor dal, simmered drumsticks and shallots, fresh tamarind extract, and a crackling curry-leaf tadka.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Boiling tamarind water with raw vegetables too early', fix: 'Cook veggies halfway in water first, then add tamarind extract so hard veggies soften properly.' },
          { mistake: 'Using unmashed grainy toor dal', fix: 'Whisk cooked dal until completely velvety before folding into the sambar pot.' },
          { mistake: 'Boiling hard after adding sambar powder', fix: 'Simmer gently for 4–5 minutes after adding spice powder so volatile aromas stay bright.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Sambar shallots (small onions)', swap: '1 medium red onion cut into thick petals', impact: 'Mildly sharper but works in any kitchen.' },
          { ingredient: 'Tamarind pulp', swap: '2 tbsp concentrated tamarind paste', impact: 'Consistent tang without soaking.' },
          { ingredient: 'Drumstick & pumpkin', swap: 'Brinjal, okra, carrots, or bottle gourd', impact: 'Easy seasonal vegetable rotation.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 4,
        freezerDays: 30,
        storageNotes: 'Refrigerate up to 4 days (flavor actually deepens on day 2) or freeze up to 1 month.',
        reheatingSteps: [
          'Thin with 1/4 cup hot water and bring to a gentle simmer on the stove.',
          'Add fresh chopped coriander after reheating.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Homestyle Sambar',
        items: [
          { pairing: 'Steamed idlis, medu vada, or crisp dosa', why: 'Classic South Indian tiffin pairing.' },
          { pairing: 'Hot steamed rice with 1 tsp desi ghee', why: 'Comforting everyday South Indian lunch.' },
          { pairing: 'Coconut chutney and potato podi fry', why: 'Completes the meal with cool and crisp textures.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Sambar tastes raw and sour', cause: 'Tamarind water under-boiled', fix: 'Simmer tamarind extract 6–7 minutes until raw smell disappears.' },
          { problem: 'Vegetables stay hard', cause: 'Acid added before cooking veggies', fix: 'Boil carrots, drumsticks, and pumpkin before pouring tamarind.' },
          { problem: 'Sambar looks watery and separated', cause: 'Dal not mashed smooth', fix: 'Whisk dal well and simmer 5 minutes with a pinch of rice flour if needed.' },
          { problem: 'Lacks aroma', cause: 'Old sambar powder or burnt hing', fix: 'Finish with fresh ghee tadka of mustard seeds, hing, and curry leaves.' },
          { problem: 'Too spicy or sharp', cause: 'Excess chili or tamarind', fix: 'Add 1/2 tsp jaggery and a splash of extra dal water.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'घर जैसे खुशबूदार सब्ज़ी सांबर का असली स्वाद अच्छी तरह मथी तूर दाल, नरम पकी सहजन-सब्ज़ियों, पकी इमली के रस और करी पत्ता-हींग के तड़के से आता है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'कच्ची सब्ज़ियों में शुरू में ही इमली डालना', fix: 'पहले सब्ज़ियों को आधा पका लें, तभी इमली का पानी डालें वरना सब्ज़ियाँ सख्त रह जाएँगी।' },
          { mistake: 'दाल को बिना मथे डालना', fix: 'पकी तूर दाल को अच्छी तरह फेंटकर चिकना करें ताकि सांबर गाढ़ा और एकसार बने।' },
          { mistake: 'सांबर पाउडर डालकर तेज़ उबालना', fix: 'सांबर पाउडर के बाद धीमी आँच पर सिर्फ़ 4–5 मिनट उबालें ताकि खुशबू बनी रहे।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'सांभर प्याज़ (छोटे प्याज़)', swap: 'मोटे टुकड़ों में कटा 1 मध्यम लाल प्याज़', impact: 'हर रसोई में आसानी से उपलब्ध विकल्प है।' },
          { ingredient: 'इमली का गूदा', swap: '2 बड़े चम्मच इमली पेस्ट', impact: 'बिना भिगोए तुरंत बराबर खटास देता है।' },
          { ingredient: 'सहजन और कद्दू', swap: 'बैंगन, भिंडी, गाजर या लौकी', impact: 'मौसम के अनुसार सब्ज़ियाँ बदल सकते हैं।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 4,
        freezerDays: 30,
        storageNotes: 'फ्रिज में 4 दिन (दूसरे दिन स्वाद और निखरता है) और फ़्रीज़र में 1 महीने तक रख सकते हैं।',
        reheatingSteps: [
          '1/4 कप गरम पानी डालकर धीमी आँच पर एक उबाल आने तक गरम करें।',
          'परोसने से पहले ताज़ा हरा धनिया डालें।'
        ]
      },
      servingSuggestions: {
        heading: 'सब्ज़ी सांबर के साथ क्या परोसें',
        items: [
          { pairing: 'गरम इडली, मेदू वड़ा या क्रिस्पी डोसा', why: 'दक्षिण भारतीय टिफ़िन का पारंपरिक मेल है।' },
          { pairing: 'उबले चावल और 1 छोटा चम्मच घी', why: 'दोपहर के भोजन के लिए बेहद आरामदायक थाली बनाता है।' },
          { pairing: 'नारियल चटनी और आलू फ्राई', why: 'स्वाद और टेक्सचर को पूरा करता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'इमली की कच्ची महक आए', cause: 'इमली पानी को कम उबालना', fix: 'इमली का रस 6–7 मिनट उबालने के बाद ही दाल मिलाएँ।' },
          { problem: 'सब्ज़ियाँ सख्त रह जाएँ', cause: 'खटास जल्दी डाल देना', fix: 'सब्ज़ियाँ नरम होने के बाद ही इमली डालें।' },
          { problem: 'दाल और पानी अलग दिखें', cause: 'दाल सही से न मथना', fix: 'दाल को मथकर 5 मिनट धीमी आँच पर उबालें।' },
          { problem: 'ताज़ी खुशबू न आए', cause: 'पुराना मसाला या हींग जलना', fix: 'अंत में राई, हींग और करी पत्ते का ताज़ा घी तड़का लगाएँ।' },
          { problem: 'ज़्यादा खट्टा या तीखा लगे', cause: 'इमली या मिर्च अधिक होना', fix: '1/2 छोटा चम्मच गुड़ मिलाकर 2 मिनट उबाल लें।' }
        ]
      }
    }
  },
  'punjabi-aloo-paratha': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Punjabi aloo paratha puffs up evenly without bursting when boiled potatoes are cooled dry, dough is as soft as the filling, and parathas are pressed gently from center to edges.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Using hot or watery boiled potatoes', fix: 'Cool boiled potatoes completely before grating so steam doesn’t wet the stuffing.' },
          { mistake: 'Kneading stiff roti dough', fix: 'Knead dough slightly softer than regular chapati dough so it stretches smoothly over the potato ball.' },
          { mistake: 'Adding salt to potato mix too early', fix: 'Mix salt right before stuffing so onions and potatoes don’t release water.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Desi ghee', swap: 'Salted butter or neutral cooking oil', impact: 'Butter gives dhaba richness; oil stays lighter.' },
          { ingredient: 'Amchur powder', swap: '1/2 tsp chaat masala or anardana powder', impact: 'Anardana adds authentic Punjabi tang.' },
          { ingredient: '100% whole wheat atta', swap: 'Atta + 2 tbsp besan', impact: 'Adds nutty aroma and extra crispness.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 2,
        freezerDays: 30,
        storageNotes: 'Refrigerate cooked parathas wrapped in parchment up to 2 days, or freeze interleaved with butter paper up to 1 month.',
        reheatingSteps: [
          'Reheat on a medium-hot tawa for 1 minute per side with a tiny dab of ghee until crisp.',
          'Avoid microwaving directly as it turns whole wheat chewy.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Punjabi Aloo Paratha',
        items: [
          { pairing: 'White makkhan (butter) & thick dahi', why: 'The iconic Punjabi dhaba breakfast combo.' },
          { pairing: 'Mango pickle and green chilies', why: 'Cuts through the rich butter and potato.' },
          { pairing: 'Sweet lassi or masala chai', why: 'Completes a hearty weekend brunch.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Stuffing oozes out while rolling', cause: 'Wet filling or uneven dough thickness', fix: 'Dust dough lightly, seal pleats tightly, and roll with gentle outward strokes.' },
          { problem: 'Paratha turns hard and leathery', cause: 'Cooked too long on low heat', fix: 'Roast on medium-high tawa until golden spots appear, then apply ghee.' },
          { problem: 'Thick raw dough knot in center', cause: 'Excess dough left after sealing', fix: 'Pinch off and remove the top dough knob before flattening.' },
          { problem: 'Potato filling tastes bland', cause: 'Under-seasoned spices', fix: 'Add crushed coriander seeds, ajwain, amchur, and finely minced green chilies.' },
          { problem: 'Paratha doesn’t puff', cause: 'Pinholes from lumps in potato', fix: 'Grate potatoes finely instead of mashing chunky.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'बिना फटे फूला हुआ पंजाबी आलू पराठा बनाने के लिए ठंडे कद्दूकस आलू, भरावन जितना ही नरम आटा और हल्के हाथ से किनारों की ओर बेलना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'गरम या गीले उबले आलू इस्तेमाल करना', fix: 'आलू को पूरी तरह ठंडा करके कद्दूकस करें ताकि भाप से भरावन गीला न हो।' },
          { mistake: 'सख्त आटा गूँथना', fix: 'रोटी से थोड़ा नरम आटा गूँथें ताकि बेलते समय वह आसानी से खिंच सके।' },
          { mistake: 'भरावन में पहले से नमक मिलाना', fix: 'पराठा बेलने से ठीक पहले नमक डालें ताकि प्याज़-आलू पानी न छोड़ें।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'देसी घी', swap: 'सफेद मक्खन या रिफ़ाइंड तेल', impact: 'मक्खन से ढाबा स्टाइल स्वाद और तेल से हल्कापन मिलता है।' },
          { ingredient: 'अमचूर पाउडर', swap: '1/2 छोटा चम्मच अनारदाना पाउडर या चाट मसाला', impact: 'अनारदाना असली पंजाबी खट्टापन लाता है।' },
          { ingredient: 'गेहूँ का आटा', swap: 'आटा + 2 बड़े चम्मच बेसन', impact: 'पराठे में सौंधी खुशबू और कुरकुरापन बढ़ता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 2,
        freezerDays: 30,
        storageNotes: 'पके पराठे बटर पेपर में लपेटकर 2 दिन फ्रिज में और 1 महीने फ़्रीज़र में रख सकते हैं।',
        reheatingSteps: [
          'मध्यम गरम तवे पर थोड़ा घी लगाकर दोनों तरफ़ 1-1 मिनट सेककर दोबारा कुरकुरा करें।',
          'माइक्रोवेव में गरम न करें वरना पराठा चिमड़ा हो जाता है।'
        ]
      },
      servingSuggestions: {
        heading: 'पंजाबी आलू पराठा के साथ क्या परोसें',
        items: [
          { pairing: 'ताज़ा सफेद मक्खन और गाढ़ा दही', why: 'पंजाबी ढाबे का सबसे मशहूर नाश्ता मेल है।' },
          { pairing: 'आम का अचार और हरी मिर्च', why: 'आलू और मक्खन के साथ चटपटा स्वाद देता है।' },
          { pairing: 'मीठी लस्सी या अदरक चाय', why: 'सुबह के भोजन को संपूर्ण बनाता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'बेलते समय भरावन बाहर आए', cause: 'गीला मसाला या ज़्यादा दबाव', fix: 'हल्का सूखा आटा लगाकर बीच से किनारों की ओर हल्के हाथ से बेलें।' },
          { problem: 'पराठा सख्त और कड़ा बने', cause: 'धीमी आँच पर ज़्यादा सेकना', fix: 'मध्यम-तेज़ तवे पर सुनहरी चित्ती आने पर घी लगाएँ।' },
          { problem: 'बीच में मोटा कच्चा आटा रहे', cause: 'लोई बंद करते समय ऊपर आटा इकट्ठा होना', fix: 'लोई बंद करके ऊपर का अतिरिक्त आटा तोड़कर हटा दें।' },
          { problem: 'भरावन फीका लगे', cause: 'मसाले और खटास कम होना', fix: 'दरदरा धनिया, अजवाइन, अमचूर और हरी मिर्च अच्छे से मिलाएँ।' },
          { problem: 'पराठा फूले नहीं', cause: 'आलू की गुठलियों से छेद होना', fix: 'आलू को हाथ से मसलने की बजाय बारीक कद्दूकस करें।' }
        ]
      }
    }
  },
  'delhi-style-pani-puri': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Crisp semolina puris and zesty chilled mint-tamarind pani come together best when suji dough rests well, puris fry evenly, and spiced water chills for an hour.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Using cold oil for suji puris', fix: 'Knead suji with warm oil, rest 20 minutes, and fry in medium-hot oil while gently pressing to puff.' },
          { mistake: 'Serving freshly blended pani warm', fix: 'Chill strained mint-coriander pani with black salt and boondi for 1 hour so flavors meld.' },
          { mistake: 'Stuffing puris ahead of time', fix: 'Keep puris, spiced potato-chana filling, and chilled pani separate until eating.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Homemade suji puris', swap: 'Store-bought air-fried or ready-to-fry golgappe', impact: 'Cuts prep time in half for parties.' },
          { ingredient: 'Tamarind pulp in pani', swap: '1 tsp amchur + 1 tbsp lemon juice', impact: 'Bright, green color without browning the mint water.' },
          { ingredient: 'Boiled black chana', swap: 'Boiled green moong or white peas (ragda)', impact: 'Classic Mumbai/Delhi street variation.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 3,
        freezerDays: 'Not recommended',
        storageNotes: 'Store crisp fried puris in an airtight tin up to 7 days; refrigerate strained pani up to 3 days.',
        reheatingSteps: [
          'If puris soften slightly in humidity, warm 2 minutes in a 150°C oven or air fryer and cool completely.',
          'Stir chilled pani well before serving as spices settle at the bottom.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Delhi Pani Puri',
        items: [
          { pairing: 'Sweet-tangy tamarind-date chutney', why: 'Lets guests customize sweet-and-spicy golgappas.' },
          { pairing: 'Crisp boondi floating in pani', why: 'Adds classic street-cart texture.' },
          { pairing: 'Spiced mashed potato & black chana', why: 'Hearty savory filling inside every crisp shell.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Puris stay flat and don’t puff', cause: 'Uneven rolling or cool oil', fix: 'Roll uniform thickness without creases and press gently with a slotted spoon in hot oil.' },
          { problem: 'Puris turn soft after cooling', cause: 'Under-fried on high heat', fix: 'Fry on medium-low until crisp golden, then cool uncovered before jarring.' },
          { problem: 'Mint pani tastes bitter', cause: 'Over-blended mint stems', fix: 'Use only tender leaves and blend with ice cubes.' },
          { problem: 'Pani lacks street-side punch', cause: 'Too little black salt or hing', fix: 'Add 1/2 tsp kala namak, roasted cumin, and a pinch of hing.' },
          { problem: 'Suji dough turns crumbly', cause: 'Insufficient kneading or water', fix: 'Knead with warm water for 5 minutes until smooth and pliable.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'दिल्ली स्टाइल पानी पूरी का मज़ा कुरकुरी सूजी की पूरियों और ठंडे तीखे-खट्टे पुदीना-इमली पानी से आता है, जिसे परोसने से पहले कम से कम 1 घंटे ठंडा किया गया हो।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'ठंडे तेल में सूजी की पूरी तलना', fix: 'गुनगुने तेल से सूजी गूँथें, 20 मिनट रखें और मध्यम-तेज़ तेल में हल्का दबाकर फुलाएँ।' },
          { mistake: 'ताज़ा पिसा पानी तुरंत गरम परोसना', fix: 'छने हुए पुदीना पानी को काला नमक और बूंदी के साथ 1 घंटे फ्रिज में ठंडा करें।' },
          { mistake: 'पूरियाँ पहले से भरकर रखना', fix: 'पूरी, आलू-चना मसाला और ठंडा पानी हमेशा अलग रखें और खाते समय भरें।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'घर की बनी सूजी पूरी', swap: 'बाज़ार के रेडी-टू-फ्राई गोलगप्पे', impact: 'पार्टी के समय तैयारी आधी हो जाती है।' },
          { ingredient: 'इमली का गूदा (पानी में)', swap: '1 छोटा चम्मच अमचूर + 1 बड़ा चम्मच नींबू रस', impact: 'पानी का हरा रंग चमकदार बना रहता है।' },
          { ingredient: 'उबले काले चने', swap: 'उबले साबुत मूंग या सफेद मटर (रगड़ा)', impact: 'स्वादिष्ट स्ट्रीट स्टाइल बदलाव मिलता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 3,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'कुरकुरी पूरियाँ एयरटाइट डिब्बे में 7 दिन और छना पानी फ्रिज में 3 दिन तक ताज़ा रहता है।',
        reheatingSteps: [
          'नमी से पूरियाँ नरम पड़ें तो 150°C ओवन या एयर फ्रायर में 2 मिनट रखकर ठंडा करें।',
          'परोसने से पहले ठंडे पानी को अच्छी तरह चला लें ताकि नीचे बैठा मसाला मिल जाए।'
        ]
      },
      servingSuggestions: {
        heading: 'दिल्ली पानी पूरी के साथ क्या परोसें',
        items: [
          { pairing: 'खट्टी-मीठी इमली-खजूर चटनी', why: 'तीखे और मीठे दोनों स्वाद का विकल्प देती है।' },
          { pairing: 'पानी में तैरती कुरकुरी बूंदी', why: 'असली ठेले जैसा लुक और स्वाद लाती है।' },
          { pairing: 'मसालेदार आलू-काला चना भरावन', why: 'हर पूरी को भरपूर और चटपटा बनाता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'पूरियाँ फूलें नहीं, पापड़ी बनें', cause: 'असमान बेलना या ठंडा तेल', fix: 'एकसार बेलें और गरम तेल में करछी से हल्का दबाकर फुलाएँ।' },
          { problem: 'ठंडी होकर नरम पड़ जाएँ', cause: 'तेज़ आँच पर जल्दी निकालना', fix: 'मध्यम-धीमी आँच पर सुनहरा कुरकुरा तलें और ठंडा होने पर डिब्बे में रखें।' },
          { problem: 'पुदीने का पानी कड़वा लगे', cause: 'डंठल पीसना या ज़्यादा देर चलाना', fix: 'सिर्फ़ ताज़ी पत्तियाँ बर्फ के टुकड़ों के साथ पीसें।' },
          { problem: 'पानी में ठेले जैसा चटाखा न आए', cause: 'काला नमक या हींग कम होना', fix: '1/2 छोटा चम्मच काला नमक, भुना जीरा और चुटकी भर हींग मिलाएँ।' },
          { problem: 'सूजी का आटा फटे और जुड़े नहीं', cause: 'कम गूँथना या ठंडा पानी', fix: 'गुनगुने पानी से 5 मिनट मसलकर चिकना आटा गूँथें।' }
        ]
      }
    }
  },
  'homestyle-pepper-rasam': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Comforting tomato pepper rasam gets its restorative punch from hand-crushed tomatoes, freshly pounded black pepper-cumin-garlic, and simmering only until frothy—never boiled hard.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Boiling rasam vigorously after adding spices', fix: 'Switch off the flame the moment froth rises at the edges so pepper and garlic aromas stay bright.' },
          { mistake: 'Using pre-ground pepper powder', fix: 'Coarsely pound whole black peppercorns, cumin, and garlic fresh for true therapeutic warmth.' },
          { mistake: 'Skipping squeezing tomatoes by hand', fix: 'Crush ripe tomatoes directly into tamarind water so skins release juice and body.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Cooked toor dal water', swap: '2 tbsp boiled masoor dal or skip for clear milagu rasam', impact: 'Skipping dal makes a sharper, lighter soup.' },
          { ingredient: 'Tamarind water', swap: '1 extra ripe country tomato + 1 tsp lemon juice', impact: 'Gentler acidity for sensitive stomachs.' },
          { ingredient: 'Desi ghee for tadka', swap: 'Cold-pressed sesame oil', impact: 'Keeps it dairy-free with traditional South Indian aroma.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 3,
        freezerDays: 14,
        storageNotes: 'Refrigerate in a steel or glass container up to 3 days; tastes even deeper the next day.',
        reheatingSteps: [
          'Warm gently on low heat until just steaming hot—stop before a rolling boil.',
          'Top with fresh torn coriander leaves.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Tomato Pepper Rasam',
        items: [
          { pairing: 'Steamed hot rice with 1 tsp ghee', why: 'Classic comforting South Indian meal.' },
          { pairing: 'Crispy potato roast (urulai roast) or papad', why: 'Crunchy contrast to thin, peppery broth.' },
          { pairing: 'Sip warm in a mug as a broth', why: 'Soothing remedy for colds and rainy evenings.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Rasam tastes flat and watery', cause: 'Too much water or boiled too long', fix: 'Simmer 2 mins with extra crushed pepper-cumin and fresh coriander.' },
          { problem: 'Raw tamarind smell', cause: 'Tamarind water not simmered first', fix: 'Boil tamarind-tomato extract 6 minutes before adding dal water.' },
          { problem: 'Bitter garlic taste', cause: 'Garlic burnt in ghee tadka', fix: 'Pound raw garlic with pepper into the broth; only fry mustard and curry leaves in tadka.' },
          { problem: 'Overly sour', cause: 'Very tart tamarind + tomatoes', fix: 'Dissolve a 1/2 tsp piece of jaggery and add 1/4 cup warm water.' },
          { problem: 'Pepper floats in clumps', cause: 'Fine powder dumped into hot liquid', fix: 'Use freshly crushed coarse pepper and stir well.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'घर जैसा टमाटर काली मिर्च रसम तभी सुगंधित बनता है जब पके टमाटर, ताज़ा कुटी काली मिर्च-जीरा-लहसुन को इमली पानी में झाग उठने तक ही पकाया जाए, तेज़ न उबाला जाए।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'रसम को तेज़ आँच पर देर तक उबालना', fix: 'किनारों पर झाग आते ही गैस बंद कर दें ताकि काली मिर्च और लहसुन की खुशबू न उड़े।' },
          { mistake: 'बाज़ार का पिसा काली मिर्च पाउडर डालना', fix: 'साबुत काली मिर्च, जीरा और लहसुन को ताज़ा दरदरा कूटकर डालें।' },
          { mistake: 'टमाटर को बिना मसले टुकड़ों में डालना', fix: 'पके टमाटरों को हाथ से मसलकर इमली पानी में मिलाएँ ताकि पूरा रस निकले।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'पकी तूर दाल का पानी', swap: '2 बड़े चम्मच मसूर दाल या बिना दाल का सादा रसम', impact: 'बिना दाल के हल्का और तीखा सूप जैसा बनता है।' },
          { ingredient: 'इमली का पानी', swap: '1 अतिरिक्त देसी टमाटर + 1 छोटा चम्मच नींबू रस', impact: 'हल्की और सौम्य खटास मिलती है।' },
          { ingredient: 'तड़के के लिए घी', swap: 'तिल का तेल', impact: 'पारंपरिक दक्षिण भारतीय खुशबू के साथ डेयरी-फ्री विकल्प है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 3,
        freezerDays: 14,
        storageNotes: 'स्टील या काँच के बर्तन में 3 दिन फ्रिज में और 2 सप्ताह फ़्रीज़र में रख सकते हैं।',
        reheatingSteps: [
          'धीमी आँच पर सिर्फ़ भाप उठने तक गरम करें, तेज़ उबाल न आने दें।',
          'ऊपर से ताज़ा हरा धनिया तोड़कर डालें।'
        ]
      },
      servingSuggestions: {
        heading: 'टमाटर काली मिर्च रसम के साथ क्या परोसें',
        items: [
          { pairing: 'गरम उबले चावल और 1 छोटा चम्मच घी', why: 'हल्का और सुकून देने वाला दक्षिण भारतीय भोजन है।' },
          { pairing: 'कुरकुरी आलू फ्राई या पापड़', why: 'पतले चटपटे रसम के साथ बढ़िया क्रंच देता है।' },
          { pairing: 'गुनगुना सूप की तरह कप में', why: 'सर्दी-जुकाम या बारिश की शाम के लिए बेहद आरामदायक है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'रसम पानी जैसा फीका लगे', cause: 'पानी ज़्यादा या खुशबू उड़ जाना', fix: 'ताज़ी कुटी काली मिर्च-जीरा और हरा धनिया डालकर 2 मिनट गरम करें।' },
          { problem: 'इमली की कच्ची महक आए', cause: 'इमली पानी कम पकना', fix: 'दाल का पानी मिलाने से पहले इमली-टमाटर को 6 मिनट उबालें।' },
          { problem: 'लहसुन कड़वा लगे', cause: 'तड़के में लहसुन जल जाना', fix: 'कुटा लहसुन सीधे रसम में डालें; तड़के में सिर्फ़ राई-हींग-करी पत्ता डालें।' },
          { problem: 'ज़्यादा खट्टा हो जाए', cause: 'खट्टी इमली और टमाटर', fix: '1/2 छोटा चम्मच गुड़ और 1/4 कप गरम पानी मिलाएँ।' },
          { problem: 'काली मिर्च ऊपर तैरती रहे', cause: 'सूखा पाउडर डालना', fix: 'ताज़ा दरदरा कूटकर मिलाएँ ताकि स्वाद रच-बस जाए।' }
        ]
      }
    }
  },
  'homestyle-rava-upma': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Fluffy, non-sticky homestyle rava upma relies on slow dry-roasting Bombay rava until fragrant, boiling 2.5x water with sautéed veggies, and pouring rava in a thin stream.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Under-roasting semolina', fix: 'Dry-roast rava on low heat for 5–6 minutes until aromatic and grainy—never brown.' },
          { mistake: 'Dumping all rava into boiling water at once', fix: 'Pour roasted rava slowly with one hand while stirring with the other to prevent lumps.' },
          { mistake: 'Using cold water', fix: 'Always pour roasted rava into rolling boiling water so grains swell immediately.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Bombay rava (coarse suji)', swap: 'Bansi rava (broken wheat semolina)', impact: 'Extra nutty, hearty, and virtually lump-proof.' },
          { ingredient: 'Desi ghee', swap: 'Coconut oil or groundnut oil', impact: 'Lighter dairy-free coastal aroma.' },
          { ingredient: 'Mixed veggies', swap: 'Just onions, green peas, and roasted cashews', impact: 'Quick 10-minute classic tiffin upma.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 2,
        freezerDays: 'Not recommended',
        storageNotes: 'Best served hot; refrigerate leftovers up to 2 days in a sealed container.',
        reheatingSteps: [
          'Sprinkle 2 tbsp hot water over upma, cover, and steam on low heat or microwave 60–90 seconds.',
          'Fluff with a fork and finish with 1/2 tsp ghee and lemon juice.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Homestyle Rava Upma',
        items: [
          { pairing: 'Coconut-chutney or mango pickle', why: 'Classic South Indian breakfast pairing.' },
          { pairing: 'Ripe banana or a sprinkle of sugar', why: 'Traditional sweet-savory contrast.' },
          { pairing: 'Crispy medu vada or masala chai', why: 'Completes a filling morning plate.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Upma turns sticky and pasty', cause: 'Under-roasted fine suji or excess water', fix: 'Use coarse rava, roast well in 1 tsp ghee, and measure 2.5 cups water per cup.' },
          { problem: 'Lumps form while stirring', cause: 'Rava dumped too fast', fix: 'Lower flame to minimum and trickle rava slowly while whisking.' },
          { problem: 'Grains feel dry and raw', cause: 'Too little water or lid lifted early', fix: 'Sprinkle 3 tbsp hot water, cover, and steam 2 minutes on lowest heat.' },
          { problem: 'Tastes bland', cause: 'Missing ginger, curry leaves, or lemon', fix: 'Finish with fresh lemon juice, coriander, and a spoon of ghee.' },
          { problem: 'Sticks to pan bottom', cause: 'High flame after adding rava', fix: 'Keep flame at lowest while steaming covered.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'खिला-खिला और बिना चिपका रवा उपमा बनाने के लिए मोटी सूजी को धीमी आँच पर खुशबू आने तक भूनना और उबलते पानी में धीरे-धीरे धार बनाकर मिलाना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'सूजी को कम भूनना', fix: 'धीमी आँच पर 5–6 मिनट सूखा या 1 चम्मच घी में भूनें, रंग भूरा न होने दें।' },
          { mistake: 'सारी सूजी एक साथ उबलते पानी में डालना', fix: 'एक हाथ से पतली धार से सूजी डालें और दूसरे हाथ से लगातार चलाते रहें।' },
          { mistake: 'ठंडे पानी में सूजी डालना', fix: 'हमेशा खौलते हुए पानी में ही भुनी सूजी डालें ताकि दाने तुरंत फूलें।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'मोटी बॉम्बे रवा', swap: 'बंसी रवा या दलिया रवा', impact: 'ज़्यादा दानेदार बनता है और गुठलियाँ नहीं पड़तीं।' },
          { ingredient: 'देसी घी', swap: 'नारियल या मूंगफली का तेल', impact: 'हल्का और डेयरी-फ्री तटीय स्वाद मिलता है।' },
          { ingredient: 'मिक्स सब्ज़ियाँ', swap: 'केवल प्याज़, मटर और भुने काजू', impact: '10 मिनट में झटपट क्लासिक उपमा तैयार होता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 2,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'गरम परोसना सबसे अच्छा है; बचा उपमा एयरटाइट डिब्बे में 2 दिन तक फ्रिज में रखें।',
        reheatingSteps: [
          '2 बड़े चम्मच गरम पानी छिड़ककर ढकें और धीमी आँच पर 2 मिनट भाप दें।',
          'काँटे से अलग करके थोड़ा घी और नींबू रस मिलाएँ।'
        ]
      },
      servingSuggestions: {
        heading: 'रवा उपमा के साथ क्या परोसें',
        items: [
          { pairing: 'नारियल चटनी या आम का अचार', why: 'दक्षिण भारतीय नाश्ते का पारंपरिक मेल है।' },
          { pairing: 'पका केला या चुटकी भर चीनी', why: 'नमकीन उपमा के साथ मीठा संतुलन देता है।' },
          { pairing: 'मेदू वड़ा या गरम चाय', why: 'सुबह का संपूर्ण और पौष्टिक नाश्ता बनाता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'उपमा चिपचिपा हलवा बन जाए', cause: 'बारीक सूजी या कम भुनना', fix: 'मोटी सूजी को अच्छे से भूनें और 1 कप रवा में 2.5 कप पानी नापें।' },
          { problem: 'उपमा में गुठलियाँ पड़ जाएँ', cause: 'एक साथ सूजी डाल देना', fix: 'आँच धीमी कर धीरे-धीरे चलाते हुए सूजी डालें।' },
          { problem: 'दाने कच्चे और सूखे लगें', cause: 'पानी कम होना', fix: '3 बड़े चम्मच गरम पानी छिड़ककर 2 मिनट ढककर भाप दें।' },
          { problem: 'स्वाद फीका लगे', cause: 'नींबू या करी पत्ते की कमी', fix: 'अंत में ताज़ा नींबू रस, धनिया और 1 छोटा चम्मच घी मिलाएँ।' },
          { problem: 'तले में चिपक जाए', cause: 'तेज़ आँच पर ढकना', fix: 'सूजी डालने के बाद आँच हमेशा सबसे धीमी रखें।' }
        ]
      }
    }
  },
  'gujarati-methi-thepla': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Soft, travel-friendly Gujarati methi thepla stays supple for days when dough is kneaded with fresh yogurt and oil—no water—and rolled thin before quick hot-tawa roasting.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Kneading dough with plain water', fix: 'Bind the flour using thick curd and oil so theplas stay soft for 4–5 days during travel.' },
          { mistake: 'Roasting slowly on low flame', fix: 'Cook on medium-high heat for just 30–40 seconds per side; slow roasting dries them into khakhra.' },
          { mistake: 'Using wet washed methi leaves', fix: 'Pat fenugreek leaves dry before chopping, or the dough turns sticky as it rests.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Fresh methi leaves', swap: '1/3 cup kasuri methi soaked 10 mins in warm water', impact: 'Works year-round with concentrated aroma.' },
          { ingredient: 'Fresh curd', swap: 'Thick buttermilk (chaas) + 1 tbsp extra oil', impact: 'Identical tender crumb.' },
          { ingredient: '2 tbsp besan', swap: '2 tbsp bajra or jowar flour', impact: 'Adds rustic Gujarati grain flavor.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 7,
        freezerDays: 30,
        storageNotes: 'Stack cooled theplas in foil or an airtight box; lasts 4 days at room temperature, 7 days refrigerated, or 1 month frozen.',
        reheatingSteps: [
          'Enjoy at room temperature for travel, or warm 20 seconds per side on a dry tawa.',
          'Never over-toast during reheating so they stay foldable.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Gujarati Methi Thepla',
        items: [
          { pairing: 'Chhundo (sweet-spicy mango pickle) & curd', why: 'The classic Gujarati breakfast and train-journey trio.' },
          { pairing: 'Sukhi bhaji (spiced dry potato)', why: 'Turns theplas into a hearty lunchbox meal.' },
          { pairing: 'Hot ginger masala chai', why: 'Balances the earthy bitterness of fenugreek.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Theplas turn crisp and stiff', cause: 'Cooked too long on low heat', fix: 'Increase heat to medium-high and press lightly with a folded cloth.' },
          { problem: 'Dough turns sticky after 10 mins', cause: 'Salt drawing moisture from methi', fix: 'Dust lightly with atta while rolling and cook immediately.' },
          { problem: 'Bitter methi taste', cause: 'Thick stems included or too little jaggery/curd', fix: 'Use only tender leaves and add 1 tsp jaggery or sugar to dough.' },
          { problem: 'Theplas crack at the edges', cause: 'Dough too dry or missing oil', fix: 'Knead in 1 tbsp curd and 1 tsp oil until smooth.' },
          { problem: 'Uneven browning', cause: 'Rolled unevenly or dry tawa', fix: 'Roll uniform thin circles and brush 1/2 tsp oil per side.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'सफ़र में भी कई दिनों तक नरम रहने वाले गुजराती मेथी थेपला बनाने के लिए आटे को पानी की बजाय दही व तेल से गूँथना और मध्यम-तेज़ आँच पर जल्दी सेकना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'सादे पानी से आटा गूँथना', fix: 'दही और तेल से आटा गूँथें ताकि थेपला 4–5 दिन तक नरम बना रहे।' },
          { mistake: 'धीमी आँच पर देर तक सेकना', fix: 'मध्यम-तेज़ तवे पर हर तरफ़ सिर्फ़ 30–40 सेकंड सेकें, वरना थेपला कड़क हो जाएगा।' },
          { mistake: 'गीली मेथी के पत्ते डालना', fix: 'मेथी धोकर अच्छी तरह सुखाकर ही काटें ताकि आटा चिपचिपा न हो।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'ताज़ी मेथी के पत्ते', swap: 'गुनगुने पानी में 10 मिनट भीगी 1/3 कप कसूरी मेथी', impact: 'हर मौसम में गहरी खुशबू के साथ बन जाता है।' },
          { ingredient: 'ताज़ा दही', swap: 'गाढ़ी छाछ + 1 बड़ा चम्मच अतिरिक्त तेल', impact: 'उसी तरह का नरम और मुलायम आटा बनता है।' },
          { ingredient: '2 बड़े चम्मच बेसन', swap: '2 बड़े चम्मच बाजरा या ज्वार का आटा', impact: 'पारंपरिक गुजराती स्वाद और पौष्टिकता बढ़ती है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 7,
        freezerDays: 30,
        storageNotes: 'ठंडा करके एयरटाइट डिब्बे में रखें; कमरे के तापमान पर 4 दिन, फ्रिज में 7 दिन और फ़्रीज़र में 1 महीने तक ठीक रहते हैं।',
        reheatingSteps: [
          'सफ़र में सामान्य तापमान पर खाएँ या सूखे तवे पर 20 सेकंड हल्का गरम करें।',
          'दोबारा सेकते समय ज़्यादा देर न रखें ताकि नरमाहट बनी रहे।'
        ]
      },
      servingSuggestions: {
        heading: 'गुजराती मेथी थेपला के साथ क्या परोसें',
        items: [
          { pairing: 'आम का छुंदा और ताज़ा दही', why: 'गुजराती नाश्ते और रेल सफ़र का सबसे लोकप्रिय साथ है।' },
          { pairing: 'सूखी आलू की भाजी', why: 'लंचबॉक्स के लिए संपूर्ण भोजन बनाता है।' },
          { pairing: 'अदरक वाली गरम मसाला चाय', why: 'मेथी के हल्के कड़वेपन को शानदार संतुलन देती है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'थेपला कड़ा और खाखरे जैसा बने', cause: 'धीमी आँच पर ज़्यादा सेकना', fix: 'मध्यम-तेज़ आँच पर जल्दी सेकें और कपड़े से हल्का दबाएँ।' },
          { problem: 'आटा रखने पर चिपचिपा हो जाए', cause: 'नमक से मेथी का पानी छोड़ना', fix: 'सूखा आटा लगाकर बेलें और तुरंत सेक लें।' },
          { problem: 'मेथी का कड़वा स्वाद आए', cause: 'मोटी डंठल या गुड़ न डालना', fix: 'सिर्फ़ पत्तियाँ लें और आटे में 1 छोटा चम्मच गुड़ मिलाएँ।' },
          { problem: 'बेलते समय किनारे फटें', cause: 'आटा सूखा या मोयन कम होना', fix: '1 बड़ा चम्मच दही और 1 छोटा चम्मच तेल डालकर फिर मसलें।' },
          { problem: 'थेपला कच्चा या असमान सिके', cause: 'मोटा बेलना या सूखा तवा', fix: 'पतली एकसार रोटी बेलकर दोनों तरफ़ 1/2 छोटा चम्मच तेल लगाएँ।' }
        ]
      }
    }
  },
  'maharashtrian-kesar-shrikhand': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Silky, restaurant-smooth kesar shrikhand starts with draining fresh curd overnight into thick chakka and whipping it gently with powdered sugar and warm saffron milk.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Using sour yogurt or straining at warm room temp', fix: 'Always hang fresh sweet curd inside the refrigerator for 6–8 hours so it never turns sour.' },
          { mistake: 'Blending chakka in a food processor', fix: 'Whisk by hand or press through a fine sieve; high-speed blades thin out yogurt and make it runny.' },
          { mistake: 'Using granulated sugar', fix: 'Use finely sifted powdered sugar so shrikhand stays glossy without gritty crystals.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Homemade hung curd (chakka)', swap: 'Plain strained Greek yogurt (hung 2 hours)', impact: 'Cuts straining time drastically with rich creaminess.' },
          { ingredient: 'Powdered sugar', swap: '2 tbsp honey + 2 tbsp powdered jaggery', impact: 'Warm caramel hue with lighter sweetness.' },
          { ingredient: 'Saffron & cardamom', swap: 'Alphonso mango puree (for Amrakhand)', impact: 'Instant festive mango variation.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 5,
        freezerDays: 'Not recommended',
        storageNotes: 'Store chilled in an airtight glass bowl up to 5 days; do not freeze as yogurt splits on thawing.',
        reheatingSteps: [
          'Always serve chilled straight from the refrigerator—never heat shrikhand.',
          'Stir lightly with a spoon if a drop of whey forms on top.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Kesar Shrikhand',
        items: [
          { pairing: 'Hot puffy whole-wheat pooris', why: 'The iconic Maharashtrian Shrikhand-Poori festive feast.' },
          { pairing: 'Batata bhaji and masala bhaat', why: 'Savory thali dishes balance the rich dessert.' },
          { pairing: 'Toasted pistachios and rose petals', why: 'Adds royal crunch and floral fragrance.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Shrikhand turns thin and runny', cause: 'Curd not hung long enough or machine-blended', fix: 'Line a strainer with paper towels and chill 2 hours to drain excess whey.' },
          { problem: 'Tastes overly sour', cause: 'Hung outside fridge in warm weather', fix: 'Fold in 2 tbsp whipped cream and 1 tbsp extra powdered sugar.' },
          { problem: 'Lumpy or grainy texture', cause: 'Skipped sieving chakka', fix: 'Press chakka through a fine metal mesh sieve with a spatula.' },
          { problem: 'Saffron color doesn’t show', cause: 'Strands added dry', fix: 'Crush saffron lightly and steep in 1 tbsp warm milk for 15 mins first.' },
          { problem: 'Too sweet after chilling', cause: 'Excess sugar added', fix: 'Whisk in 2 tbsp plain thick Greek yogurt to balance.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'मखमली और रेशमी केसर श्रीखंड बनाने के लिए ताज़े मीठे दही को फ्रिज में लटकाकर गाढ़ा चक्का बनाना और उसे मिक्सी की बजाय हाथ से या छलनी से फेंटना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'बाहर गरम कमरे में दही लटकाना', fix: 'दही को कपड़े में बाँधकर हमेशा फ्रिज के अंदर 6–8 घंटे लटकाएँ ताकि खट्टा न हो।' },
          { mistake: 'चक्के को मिक्सी में पीसना', fix: 'हाथ से फेंटें या छलनी से छानें; मिक्सी चलाने से श्रीखंड पतला हो जाता है।' },
          { mistake: 'दानेदार साबुत चीनी मिलाना', fix: 'छनी हुई बारीक पिसी चीनी मिलाएँ ताकि बनावट बिल्कुल चिकनी रहे।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'घर का बना चक्का', swap: '2 घंटे छना हुआ गाढ़ा ग्रीक योगर्ट', impact: 'कम समय में वही मलाईदार गाढ़ापन मिलता है।' },
          { ingredient: 'पिसी चीनी', swap: 'शहद या बारीक पिसा गुड़ पाउडर', impact: 'हल्का सुनहरा रंग और प्राकृतिक मिठास देता है।' },
          { ingredient: 'केसर और इलायची', swap: 'ताज़े अल्फांसो आम की प्यूरी (आम्रखंड)', impact: 'गर्मियों का बेहद स्वादिष्ट विकल्प बनता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 5,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'एयरटाइट काँच के डिब्बे में 5 दिन तक फ्रिज में रखें; इसे फ़्रीज़ न करें।',
        reheatingSteps: [
          'श्रीखंड हमेशा ठंडा ही परोसा जाता है, इसे कभी गर्म न करें।',
          'ऊपर थोड़ा पानी दिखे तो परोसने से पहले चम्मच से हल्का मिला लें।'
        ]
      },
      servingSuggestions: {
        heading: 'केसर श्रीखंड के साथ क्या परोसें',
        items: [
          { pairing: 'गरमा-गरम फूली हुई पूरी', why: 'महाराष्ट्र का सबसे प्रसिद्ध त्योहारी श्रीखंड-पूरी मेल है।' },
          { pairing: 'आलू भाजी और मसाला भात', why: 'मीठे श्रीखंड के साथ नमकीन थाली पूरी करता है।' },
          { pairing: 'कटे पिस्ता और सूखी गुलाब पंखुड़ियाँ', why: 'शाही सजावट और हल्का कुरकुरापन देती हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'श्रीखंड पतला हो जाए', cause: 'दही कम देर लटकाना या मिक्सी में चलाना', fix: 'छलनी में टिश्यू या कपड़ा रखकर 2 घंटे फ्रिज में पानी निथारें।' },
          { problem: 'ज़्यादा खट्टा लगे', cause: 'बाहर गर्मी में लटकाना', fix: '2 बड़े चम्मच फेंटी क्रीम और 1 बड़ा चम्मच पिसी चीनी मिलाएँ।' },
          { problem: 'दानेदार या गुठलीदार लगे', cause: 'चक्के को न छानना', fix: 'चक्के को बारीक स्टील छलनी से दबाकर निकालें।' },
          { problem: 'केसर का रंग न आए', cause: 'सूखे धागे डाल देना', fix: 'केसर मसलकर 1 बड़े चम्मच गुनगुने दूध में 15 मिनट भिगोकर डालें।' },
          { problem: 'ज़्यादा मीठा हो जाए', cause: 'चीनी अधिक पड़ना', fix: '2 बड़े चम्मच ताज़ा गाढ़ा दही (चक्का) फेंटकर मिलाएँ।' }
        ]
      }
    }
  },
  'bengali-rasgulla': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Spongy, melt-in-mouth Bengali rasgulla depends on soft cow-milk chenna kneaded until smooth (never oily) and boiled covered in a rolling thin sugar syrup.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Using full-fat buffalo milk or boiling curdled whey too long', fix: 'Use cow milk (or toned milk), curdle gently with diluted lemon juice, and rinse chenna immediately in cold water.' },
          { mistake: 'Over-kneading chenna until fat separates', fix: 'Knead with the heel of your palm for 6–8 minutes just until smooth and non-greasy.' },
          { mistake: 'Cooking in thick sugar syrup or opening the lid early', fix: 'Boil undisturbed for 12–15 minutes in a wide pot of thin 1:5 sugar-to-water syrup.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Lemon juice for curdling', swap: '2 tbsp white vinegar diluted in 1/4 cup water', impact: 'Produces soft, neutral-flavored chenna.' },
          { ingredient: '1 tsp cornflour/maida (optional)', swap: 'Pure chenna only (no flour)', impact: 'Pure chenna is lighter; 1 tsp cornflour helps beginners prevent cracking.' },
          { ingredient: 'White sugar syrup', swap: 'Date palm jaggery (nolen gur) syrup', impact: 'Creates winter-special Bengali Gur Rasgulla.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 7,
        freezerDays: 'Not recommended',
        storageNotes: 'Store submerged in its sugar syrup inside an airtight bowl in the fridge for up to 7 days.',
        reheatingSteps: [
          'Serve chilled or bring to room temperature; for warm rasgullas, simmer gently in their syrup for 2 minutes.',
          'Never microwave dry without syrup or they turn rubbery.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Bengali Rasgulla',
        items: [
          { pairing: 'Chilled malai rabri or mishti doi', why: 'Turns simple rasgulla into a Bengali festive dessert.' },
          { pairing: 'Saffron strands & crushed pistachios', why: 'Adds royal aroma and color.' },
          { pairing: 'Spicy kachori or nimki before dessert', why: 'Traditional Bengali tea-time contrast.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Rasgullas break or dissolve in syrup', cause: 'Wet chenna, under-kneaded, or cool syrup', fix: 'Ensure syrup is at a rolling boil before dropping one test ball first.' },
          { problem: 'Turn hard and chewy like rubber', cause: 'Over-boiled milk or buffalo milk chenna', fix: 'Hang chenna only 30 mins (keep slightly moist) and cook covered at steady boil.' },
          { problem: 'Shrink and flatten after cooling', cause: 'Lid opened too early or syrup too thick', fix: 'Drop cooked balls into a bowl of chilled water/thin syrup to lock sponge.' },
          { problem: 'Sour lemon taste in chenna', cause: 'Unrinsed curds', fix: 'Rinse drained chenna thoroughly under cool water before hanging.' },
          { problem: 'Centers stay dense', cause: 'Rolled balls with cracks or too big', fix: 'Roll smooth crack-free marble-sized balls as they double in size.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'स्पंजी और मुँह में घुलने वाले बंगाली रसगुल्ले के लिए गाय के दूध का नरम छेना, बिना घी छोड़े चिकना मसलना और पतली उबलती चाशनी में ढककर पकाना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'भैंस के गाढ़े दूध से छेना बनाना', fix: 'गाय का दूध या टोंड दूध इस्तेमाल करें और फाड़ने के तुरंत बाद छेने को ठंडे पानी से धो लें।' },
          { mistake: 'छेने को बहुत ज़्यादा देर मसलना', fix: 'हथेली से सिर्फ़ 6–8 मिनट चिकना होने तक मसलें, तेल या घी न निकलने दें।' },
          { mistake: 'गाढ़ी चाशनी में पकाना या जल्दी ढक्कन खोलना', fix: 'चौड़े बर्तन में 1:5 चीनी-पानी की पतली खौलती चाशनी में 12–15 मिनट बिना खोले पकाएँ।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'नींबू का रस', swap: '1/4 कप पानी में घुला 2 बड़े चम्मच सफेद सिरका', impact: 'नरम और बिना खटास वाला छेना बनता है।' },
          { ingredient: '1 छोटा चम्मच कॉर्नफ्लोर', swap: 'केवल शुद्ध छेना (बिना आटे के)', impact: 'शुद्ध छेना अधिक हल्का होता है; कॉर्नफ्लोर टूटने से बचाता है।' },
          { ingredient: 'सफेद चीनी की चाशनी', swap: 'खजूर गुड़ (नोलेन गुड़) की चाशनी', impact: 'सर्दियों का खास बंगाली गुड़ रसगुल्ला बनता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 7,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'चाशनी में डूबे हुए एयरटाइट डिब्बे में 7 दिन तक फ्रिज में ताज़ा रहते हैं।',
        reheatingSteps: [
          'ठंडा परोसें या गरम खाने के लिए अपनी ही चाशनी में 2 मिनट धीमी आँच पर गरम करें।',
          'बिना चाशनी के माइक्रोवेव न करें, वरना रसगुल्ले रबड़ जैसे हो जाएँगे।'
        ]
      },
      servingSuggestions: {
        heading: 'बंगाली रसगुल्ले के साथ क्या परोसें',
        items: [
          { pairing: 'ठंडी मलाई रबड़ी या मिष्टी दोई', why: 'त्योहारी बंगाली मिठाई की थाली पूरी करता है।' },
          { pairing: 'केसर के धागे और कटे पिस्ता', why: 'रंग और खुशबू बढ़ाते हैं।' },
          { pairing: 'नमकीन कचौरी या निमकी', why: 'पारंपरिक मीठे-नमकीन नाश्ते का मेल है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'रसगुल्ले चाशनी में बिखर जाएँ', cause: 'छेना गीला होना या चाशनी कम गरम', fix: 'तेज़ उबलती चाशनी में पहले एक गोला डालकर जाँचें।' },
          { problem: 'रबड़ जैसे सख्त हो जाएँ', cause: 'भैंस का दूध या ज़्यादा निचोड़ा छेना', fix: 'छेने को सिर्फ़ 30 मिनट टाँगें और तेज़ उबाल में ढककर पकाएँ।' },
          { problem: 'ठंडे होने पर पिचक जाएँ', cause: 'गाढ़ी चाशनी या जल्दी ढक्कन खोलना', fix: 'पकने के बाद रसगुल्ले को ठंडी पतली चाशनी में डालें।' },
          { problem: 'नींबू की खटास आए', cause: 'छेना न धोना', fix: 'छानने के तुरंत बाद साफ ठंडे पानी से अच्छी तरह धो लें।' },
          { problem: 'अंदर से गाँठ या सख्त रहे', cause: 'दरार वाले या बड़े गोले बनाना', fix: 'बिना दरार के छोटे कंचे जितने गोले बनाएँ, पककर दोगुने हो जाएँगे।' }
        ]
      }
    }
  },
  'homestyle-jalebi': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Crackling-crisp, juicy homestyle jalebi relies on a ribbon-smooth fermented or instant yogurt-Eno batter piped into medium-hot ghee and soaked briefly in warm 1-string syrup.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Frying in a deep curved kadhai', fix: 'Use a wide, flat-bottomed pan (tawa/jalebi tai) with 1 inch of ghee so spirals hold their shape.' },
          { mistake: 'Dipping jalebis into cold or boiling-hot syrup', fix: 'Keep 1-string saffron syrup warm (not hot) and dip crisp jalebis for just 20–30 seconds.' },
          { mistake: 'Making the batter too watery', fix: 'Batter should flow in a thick, continuous ribbon; thin batter fries into flat, crisp-less strips.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Overnight fermented batter', swap: 'Instant batter with 2 tbsp sour curd + 1/2 tsp Eno/baking powder', impact: 'Ready in 15 minutes with authentic tangy crunch.' },
          { ingredient: 'Saffron strands', swap: '1/4 tsp cardamom powder + pinch of turmeric', impact: 'Warm golden hue without artificial food coloring.' },
          { ingredient: 'Pure desi ghee', swap: '50% neutral oil + 50% desi ghee', impact: 'Lighter to eat while keeping traditional ghee aroma.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 3,
        freezerDays: 'Not recommended',
        storageNotes: 'Jalebi is at peak crispness hot; store leftovers in an airtight box up to 3 days refrigerated.',
        reheatingSteps: [
          'Re-crisp in a 170°C air fryer or dry pan for 2–3 minutes.',
          'Or warm gently in hot milk to enjoy traditional Doodh-Jalebi.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Homestyle Jalebi',
        items: [
          { pairing: 'Chilled thickened rabri', why: 'The iconic royal halwai Rabri-Jalebi pairing.' },
          { pairing: 'Indori poha or hot fafda', why: 'Classic sweet-and-savory Indian breakfast.' },
          { pairing: 'Warm spiced milk', why: 'Comforting winter morning treat.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Jalebis turn flat and don’t puff', cause: 'Thin batter or under-fermented', fix: 'Whisk in 1 tbsp maida and a pinch of baking powder.' },
          { problem: 'Turn soggy minutes after dipping', cause: 'Syrup too thin or soaked too long', fix: 'Boil syrup to sticky 1-string stage and dip only 20 seconds per side.' },
          { problem: 'Sugar crystallizes on jalebis', cause: 'Missing lemon juice in syrup', fix: 'Add 1/2 tsp fresh lemon juice while boiling the sugar syrup.' },
          { problem: 'Spirals break in ghee', cause: 'Ghee too cool or over-crowded pan', fix: 'Maintain medium-hot oil and pipe steadily in one continuous motion.' },
          { problem: 'Bitter, dark spots', cause: 'Oil overheating', fix: 'Keep heat on medium-low once spirals are piped.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'हलवाई जैसी कुरकुरी और रसीली जलेबी बनाने के लिए रिबन जैसा गाढ़ा घोल, चौड़े चपटे पैन में तलना और गुनगुनी एक तार की चाशनी में केवल 20–30 सेकंड डुबोना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'गहरी गोल कड़ाही में जलेबी तलना', fix: 'चौड़े और चपटे तले के पैन में 1 इंच घी/तेल लें ताकि जलेबी का आकार सुंदर रहे।' },
          { mistake: 'ठंडी या खौलती चाशनी में डुबोना', fix: 'एक तार की गुनगुनी चाशनी में जलेबी सिर्फ़ 20–30 सेकंड डुबोकर निकाल लें।' },
          { mistake: 'घोल को बहुत पतला रखना', fix: 'घोल रिबन की तरह लगातार गिरने वाला होना चाहिए, वरना जलेबी चपटी बनेगी।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'रात भर खमीर उठा घोल', swap: '2 बड़े चम्मच खट्टा दही + 1/2 छोटा चम्मच ईनो/बेकिंग पाउडर', impact: '15 मिनट में तुरंत कुरकुरी जलेबी तैयार होती है।' },
          { ingredient: 'केसर के धागे', swap: '1/4 छोटा चम्मच इलायची पाउडर + चुटकी भर हल्दी', impact: 'बिना कृत्रिम रंग के सुनहरा रंग और खुशबू मिलती है।' },
          { ingredient: 'शुद्ध देसी घी', swap: 'आधा सादा तेल + आधा देसी घी', impact: 'हल्कापन और घी की सौंधी खुशबू दोनों रहते हैं।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 3,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'जलेबी ताज़ा और गरम सबसे अच्छी लगती है; बची जलेबी 3 दिन तक फ्रिज में रख सकते हैं।',
        reheatingSteps: [
          '170°C एयर फ्रायर या सूखे पैन में 2–3 मिनट गरम कर फिर से कुरकुरा करें।',
          'या गरम दूध में डालकर पारंपरिक दूध-जलेबी का आनंद लें।'
        ]
      },
      servingSuggestions: {
        heading: 'जलेबी के साथ क्या परोसें',
        items: [
          { pairing: 'ठंडी गाढ़ी मलाई रबड़ी', why: 'रबड़ी-जलेबी का सबसे मशहूर शाही मेल है।' },
          { pairing: 'इंदौरी पोहा या गरम फाफड़ा', why: 'भारत का सबसे लोकप्रिय सुबह का नाश्ता है।' },
          { pairing: 'गरम केसरिया दूध', why: 'सर्दियों की सुबह के लिए बेहद आरामदायक मेल है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'जलेबी चपटी बने और फूले नहीं', cause: 'घोल पतला होना या खमीर कम उठना', fix: '1 बड़ा चम्मच मैदा और चुटकी भर बेकिंग पाउडर फेंटकर मिलाएँ।' },
          { problem: 'चाशनी में डालते ही नरम पड़ जाए', cause: 'चाशनी पतली होना या ज़्यादा देर डुबोना', fix: 'एक तार की चाशनी बनाकर सिर्फ़ 20 सेकंड डुबोएँ।' },
          { problem: 'ठंडी होकर चीनी जम जाए', cause: 'चाशनी में नींबू रस न डालना', fix: 'चाशनी उबालते समय 1/2 छोटा चम्मच नींबू का रस ज़रूर डालें।' },
          { problem: 'तेल में जलेबी टूट जाए', cause: 'घी कम गरम होना', fix: 'मध्यम-तेज़ आँच पर घी गरम होने पर ही जलेबी घुमाएँ।' },
          { problem: 'रंग ज़्यादा गहरा और कड़वा हो', cause: 'तेल बहुत ज़्यादा गरम होना', fix: 'जलेबी डालने के बाद आँच मध्यम-धीमी कर दें।' }
        ]
      }
    }
  },
  'maharashtrian-puran-poli': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Soft, melt-in-mouth puran poli requires cooking chana dal until mashable, grinding warm puran with jaggery until stiff, and kneading a very soft oiled outer dough.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Cooking puran too watery or leaving it crumbly', fix: 'Cook dal-jaggery mix until a spoon stands upright in the center without tilting.' },
          { mistake: 'Kneading stiff roti dough', fix: 'Knead soft, elastic dough with 3 tbsp oil and rest 30 minutes so it stretches effortlessly.' },
          { mistake: 'Grinding puran after it turns cold', fix: 'Mash or grind the cooked dal-jaggery mix while still warm for a silky, lump-free filling.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Chana dal', swap: '50% chana dal + 50% toor dal', impact: 'Makes a slightly lighter, quicker-cooking puran.' },
          { ingredient: 'Whole wheat atta', swap: '50% maida + 50% fine atta', impact: 'Stretches paper-thin without tearing.' },
          { ingredient: 'Kolhapuri jaggery', swap: 'Organic jaggery powder or 50:50 jaggery-sugar', impact: 'Easy melting with balanced caramel sweetness.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 7,
        freezerDays: 30,
        storageNotes: 'Keeps 3 days at room temperature, 7 days refrigerated, or 1 month frozen between parchment sheets.',
        reheatingSteps: [
          'Warm on a medium tawa for 30 seconds per side with 1/2 tsp desi ghee.',
          'Serve immediately while the jaggery filling is warm and fragrant.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Maharashtrian Puran Poli',
        items: [
          { pairing: 'Katachi amti (spiced dal-stock curry)', why: 'Traditional tangy-spicy Maharashtrian pairing using the dal water.' },
          { pairing: 'Warm milk & generous melted desi ghee', why: 'Classic comforting way to eat puran poli.' },
          { pairing: 'Crispy kurdai or batata bhaji', why: 'Adds savory crunch to the festive plate.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Puran turns watery when jaggery melts', cause: 'Dal not drained or under-cooked', fix: 'Cook dal-jaggery mix on low heat stirring until thick and glossy.' },
          { problem: 'Poli tears while rolling', cause: 'Stiff outer dough or lumpy puran', fix: 'Pass warm puran through a puran yantra/sieve and soften dough with oil.' },
          { problem: 'Puran feels dry and crumbles', cause: 'Over-cooked past spoon-standing stage', fix: 'Mash in 1 tbsp warm ghee or milk while warm.' },
          { problem: 'Outer layer turns hard', cause: 'Roasted too long on low heat', fix: 'Cook quickly on medium heat and brush ghee on both sides.' },
          { problem: 'Poli sticks to rolling board', cause: 'Using rice flour vs wheat flour', fix: 'Dust lightly with fine rice flour for smooth, tear-free rolling.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'नरम और मुँह में घुलने वाली पूरण पोली के लिए चना दाल को गुड़ के साथ चम्मच खड़ा रहने तक पकाना, गरम में ही बारीक पीसना और तेल लगाकर बेहद मुलायम आटा गूँथना ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'पूरण को पतला या ज़्यादा सूखा छोड़ देना', fix: 'दाल-गुड़ को तब तक पकाएँ जब तक बीच में चम्मच सीधा खड़ा न रह जाए।' },
          { mistake: 'रोटी जैसा सख्त आटा गूँथना', fix: '3 बड़े चम्मच तेल डालकर बहुत नरम आटा गूँथें और 30 मिनट ढककर रखें।' },
          { mistake: 'ठंडा होने के बाद पूरण पीसना', fix: 'पूरण गरम रहते ही छलनी या मैशर से पीसें ताकि कोई गुठली न रहे।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'चना दाल', swap: 'आधी चना दाल + आधी तूर दाल', impact: 'जल्दी पकती है और हल्कापन रहता है।' },
          { ingredient: 'गेहूँ का आटा', swap: 'आधा मैदा + आधा बारीक गेहूँ आटा', impact: 'बिना फटे कागज़ जैसी पतली पोली बेलती है।' },
          { ingredient: 'गुड़', swap: 'गुड़ पाउडर या आधा गुड़ व आधी चीनी', impact: 'जल्दी घुलता है और संतुलित मिठास देता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 7,
        freezerDays: 30,
        storageNotes: 'कमरे के तापमान पर 3 दिन, फ्रिज में 7 दिन और फ़्रीज़र में 1 महीने तक सुरक्षित रहती है।',
        reheatingSteps: [
          'मध्यम गरम तवे पर 1/2 छोटा चम्मच घी लगाकर दोनों तरफ़ 30-30 सेकंड गरम करें।',
          'इलायची-जायफल की खुशबू के साथ गरमा-गरम परोसें।'
        ]
      },
      servingSuggestions: {
        heading: 'पूरण पोली के साथ क्या परोसें',
        items: [
          { pairing: 'कटाची आमटी (दाल के पानी की तीखी करी)', why: 'बचे दाल पानी से बनने वाला पारंपरिक महाराष्ट्रीयन मेल है।' },
          { pairing: 'गुनगुना दूध और भरपूर देसी घी', why: 'पूरण पोली खाने का सबसे स्वादिष्ट और पारंपरिक तरीका है।' },
          { pairing: 'कुरकुरी कुरडई या आलू भाजी', why: 'त्योहारी थाली में नमकीन कुरकुरापन जोड़ती है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'गुड़ डालने पर पूरण पतला हो जाए', cause: 'दाल का पानी सही से न निथारना', fix: 'धीमी आँच पर लगातार चलाते हुए गाढ़ा होने तक पकाएँ।' },
          { problem: 'बेलते समय पोली फट जाए', cause: 'सख्त आटा या पूरण में दाने', fix: 'गरम पूरण को छलनी से छानें और आटे में थोड़ा तेल मसलें।' },
          { problem: 'पूरण बहुत सूखा और भुरभुरा लगे', cause: 'ज़्यादा पका देना', fix: 'गुनगुने पूरण में 1 बड़ा चम्मच घी या दूध मिलाएँ।' },
          { problem: 'बाहरी परत कड़क हो जाए', cause: 'धीमी आँच पर ज़्यादा सेकना', fix: 'मध्यम आँच पर जल्दी सेककर दोनों तरफ़ घी लगाएँ।' },
          { problem: 'चकले पर पोली चिपके', cause: 'कम पलोथन', fix: 'बेलते समय बारीक चावल का आटा हल्का छिड़ककर बेलें।' }
        ]
      }
    }
  },
  'mumbai-style-sev-puri': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Crispy, addictive Mumbai sev puri balances flat crisp papdis with spiced mashed potatoes, three distinct chutneys (sweet, spicy green, and fiery garlic), and a mound of fine nylon sev.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Assembling sev puri minutes ahead', fix: 'Layer potatoes and chutneys only right before serving so papdis stay crackling crisp.' },
          { mistake: 'Skipping the red garlic chutney', fix: 'Even a tiny dot of Kashmiri chili-garlic chutney gives true Mumbai Chowpatty depth.' },
          { mistake: 'Using thick besan sev instead of nylon sev', fix: 'Use ultra-fine nylon sev so it melts into every bite without overpowering the crisp papdi.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Flat papdis', swap: 'Crisp whole-wheat khakhra triangles or baked pita chips', impact: 'Lighter, zero-fry crunch.' },
          { ingredient: 'Boiled potato cubes', swap: 'Spiced boiled potato + boiled green moong', impact: 'Classic Mumbai street nutrition boost.' },
          { ingredient: 'Raw mango topping', swap: '1/2 tsp chaat masala + extra lemon juice', impact: 'Brings tangy zing when raw mango is out of season.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 4,
        freezerDays: 'Not recommended',
        storageNotes: 'Never store assembled sev puri; keep dry papdis and nylon sev in tins (2 weeks) and chutneys in the fridge (4–7 days).',
        reheatingSteps: [
          'Serve assembled sev puri immediately at room temperature—never heat.',
          'Refresh slightly soft papdis in a 150°C oven for 2 minutes and cool before plating.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Mumbai Sev Puri',
        items: [
          { pairing: 'Bhel puri or dahi batata puri', why: 'Creates a complete Mumbai chaat party platter.' },
          { pairing: 'Chilled nimbu pani or kokum sherbet', why: 'Refreshes the palate after spicy garlic chutney.' },
          { pairing: 'Roasted salted peanuts & pomegranate', why: 'Extra crunch and juicy burst on top.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Papdi turns soggy before eating', cause: 'Watery chutneys or early plating', fix: 'Thicken chutneys slightly and top with potato first as a moisture barrier.' },
          { problem: 'Lacks Mumbai Chowpatty flavor', cause: 'Missing red garlic chutney or kala namak', fix: 'Add a dot of garlic-chili paste and sprinkle chaat masala + black salt.' },
          { problem: 'Potatoes slide off the papdi', cause: 'Diced too large without mashing', fix: 'Lightly mash seasoned boiled potatoes so they stick cleanly to papdi.' },
          { problem: 'Too spicy for kids', cause: 'Heavy green and garlic chutneys', fix: 'Skip garlic chutney and add extra sweet imli chutney + whisked curd.' },
          { problem: 'Bland flat taste', cause: 'Under-seasoned potato layer', fix: 'Season potatoes with cumin powder, chaat masala, and lemon juice before topping.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'मुंबई स्टाइल सेव पूरी का असली मज़ा कुरकुरी पापड़ी पर मसालेदार आलू, तीन चटनियाँ (मीठी इमली, तीखी हरी और लहसुन-मिर्च चटनी) और बारीक नायलॉन सेव को ठीक खाने से पहले सजाने में है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'सेव पूरी को पहले से सजाकर रखना', fix: 'परोसने से ठीक पहले ही आलू और चटनियाँ लगाएँ ताकि पापड़ी कुरकुरी बनी रहे।' },
          { mistake: 'लाल लहसुन-मिर्च चटनी न डालना', fix: 'थोड़ी-सी कश्मीरी मिर्च-लहसुन की चटनी ही मुंबई चौपाटी जैसा असली स्वाद लाती है।' },
          { mistake: 'मोटी सेव का इस्तेमाल करना', fix: 'बहुत बारीक नायलॉन सेव डालें ताकि हर निवाले में घुल जाए और पापड़ी का क्रंच बना रहे।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'तली हुई पापड़ी', swap: 'रोस्टेड खाखरा के टुकड़े या बेक्ड चिप्स', impact: 'बिना तले हल्का और कुरकुरा विकल्प मिलता है।' },
          { ingredient: 'उबले आलू', swap: 'उबले आलू + उबले साबुत मूंग', impact: 'मुंबई स्ट्रीट जैसा पौष्टिक स्वाद मिलता है।' },
          { ingredient: 'कच्चा आम (कैरी)', swap: '1/2 छोटा चम्मच चाट मसाला + नींबू रस', impact: 'बिना मौसम के भी वही खट्टा स्वाद मिल जाता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 4,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'बनी हुई सेव पूरी न रखें; सूखी पापड़ी व सेव डिब्बे में 2 सप्ताह और चटनियाँ फ्रिज में 4–7 दिन रख सकते हैं।',
        reheatingSteps: [
          'सजी हुई सेव पूरी को तुरंत सामान्य तापमान पर परोसें, इसे गरम न करें।',
          'पापड़ी नरम पड़े तो 150°C ओवन में 2 मिनट सेककर ठंडा कर लें।'
        ]
      },
      servingSuggestions: {
        heading: 'मुंबई सेव पूरी के साथ क्या परोसें',
        items: [
          { pairing: 'भेल पूरी या दही बटाटा पूरी', why: 'मुंबई चाट पार्टी की पूरी थाली सजाता है।' },
          { pairing: 'ठंडा नींबू पानी या कोकम शरबत', why: 'तीखी लहसुन चटनी के बाद ताज़गी देता है।' },
          { pairing: 'मसाला मूंगफली और अनार के दाने', why: 'ऊपर से अतिरिक्त कुरकुरापन और मिठास जोड़ते हैं।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'पापड़ी तुरंत नरम पड़ जाए', cause: 'पतली चटनी या जल्दी सजाना', fix: 'सबसे पहले पापड़ी पर मसले आलू की परत रखें, फिर गाढ़ी चटनियाँ डालें।' },
          { problem: 'मुंबई चौपाटी जैसा स्वाद न आए', cause: 'लहसुन चटनी या काला नमक कम होना', fix: 'लहसुन-मिर्च चटनी की बूँद और चाट मसाला + काला नमक छिड़कें।' },
          { problem: 'आलू पापड़ी से फिसल जाएँ', cause: 'बड़े कटे टुकड़े', fix: 'उबले आलू को हल्का मसलकर चिपकाएँ।' },
          { problem: 'बच्चों के लिए ज़्यादा तीखी लगे', cause: 'हरी और लहसुन चटनी अधिक होना', fix: 'लहसुन चटनी हटाकर मीठी इमली चटनी और थोड़ा दही बढ़ाएँ।' },
          { problem: 'स्वाद फीका लगे', cause: 'आलू में मसाला कम होना', fix: 'आलू में भुना जीरा, चाट मसाला और नींबू रस पहले ही मिला लें।' }
        ]
      }
    }
  },
  'kerala-style-payasam': {
    en: {
      eyebrow: 'Practical Kitchen Guide',
      intro: 'Velvety Kerala-style palada or rice-jaggery payasam gets its rich caramel depth from slow-simmering raw red/matta rice in jaggery syrup and finishing with thin & thick coconut milk.',
      commonMistakes: {
        heading: '3 Common Mistakes and How to Avoid Them',
        items: [
          { mistake: 'Boiling payasam after adding thick first-press coconut milk', fix: 'Switch off the flame immediately once thick coconut milk is stirred in, or it will curdle and split.' },
          { mistake: 'Adding jaggery before rice is fully soft', fix: 'Cook rice completely tender in water/thin coconut milk first; jaggery stops rice grains from softening.' },
          { mistake: 'Using unstrained jaggery directly', fix: 'Melt jaggery in 1/2 cup water and strain out grit before pouring into the pot.' }
        ]
      },
      substitutions: {
        heading: 'Ingredient Substitutions',
        items: [
          { ingredient: 'Kerala matta / unakkalari rice', swap: 'Gobindobhog or broken basmati rice', impact: 'Cooks faster with fragrant floral notes.' },
          { ingredient: 'Fresh coconut milk', swap: 'Canned coconut milk (diluted 1:1 for second press, pure for first)', impact: 'Reliable richness year-round.' },
          { ingredient: 'Coconut bits (thenga kothu)', swap: 'Extra ghee-roasted cashews and raisins', impact: 'Delivers nutty crunch without slicing fresh coconut.' }
        ]
      },
      storageAndReheating: {
        heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
        fridgeDays: 3,
        freezerDays: 'Not recommended',
        storageNotes: 'Refrigerate in an airtight container up to 3 days; payasam thickens significantly when chilled.',
        reheatingSteps: [
          'Warm gently on the lowest flame with 2–3 tbsp warm water or thin coconut milk—do not boil.',
          'Stir in a fresh pinch of cardamom powder if desired.'
        ]
      },
      servingSuggestions: {
        heading: 'What to Serve With Kerala-Style Payasam',
        items: [
          { pairing: 'Crispy Kerala pappadam and ripe banana', why: 'Traditional Onam Sadhya sweet-and-salty finish.' },
          { pairing: 'Banana chips (upperi)', why: 'Crunchy contrast to the silky jaggery dessert.' },
          { pairing: 'Warm or chilled in a small bowl', why: 'Delicious both steaming hot and fridge-chilled.' }
        ]
      },
      troubleshooting: {
        heading: 'Quick Troubleshooting',
        columns: ['Problem', 'Cause', 'Fix'],
        rows: [
          { problem: 'Coconut milk curdles and splits', cause: 'Boiled after adding thick coconut milk', fix: 'Keep flame at zero when adding first-press milk; stir gently off heat.' },
          { problem: 'Rice stays hard in the center', cause: 'Jaggery added too early', fix: 'Always cook rice 100% soft before adding strained jaggery syrup.' },
          { problem: 'Payasam turns too thick like pudding', cause: 'Rice starch absorbing liquid', fix: 'Whisk in 1/4 cup warm thin coconut milk or water.' },
          { problem: 'Gritty mouthfeel', cause: 'Unstrained dark jaggery', fix: 'Always melt jaggery in water and pass through a fine tea strainer.' },
          { problem: 'Bottom scorches', cause: 'High heat on thin vessel', fix: 'Use a heavy uruli or thick-bottomed pot and stir every 3 minutes.' }
        ]
      }
    },
    hi: {
      eyebrow: 'व्यावहारिक रसोई गाइड',
      intro: 'मखमली केरल स्टाइल पायसम के लिए चावल को पहले पूरी तरह नरम पकाना, छना हुआ गुड़ मिलाना और सबसे अंत में गाढ़ा नारियल दूध डालकर बिना उबाले गैस बंद करना सबसे ज़रूरी है।',
      commonMistakes: {
        heading: '3 आम गलतियाँ और उनसे बचने के तरीके',
        items: [
          { mistake: 'गाढ़ा नारियल दूध डालकर उबालना', fix: 'पहला गाढ़ा नारियल दूध मिलाते ही गैस बंद कर दें, वरना दूध फट सकता है।' },
          { mistake: 'चावल गलने से पहले गुड़ डालना', fix: 'चावल को पानी या पतले नारियल दूध में पूरा नरम पकाने के बाद ही गुड़ डालें।' },
          { mistake: 'बिना छाने सीधे गुड़ डालना', fix: 'गुड़ को 1/2 कप पानी में पिघलाकर छलनी से छान लें ताकि कंकड़ या गंदगी न रहे।' }
        ]
      },
      substitutions: {
        heading: 'सामग्री के विकल्प',
        items: [
          { ingredient: 'केरल मट्टा या उनाक्कलरी चावल', swap: 'गोबिंदभोग या टूटा बासमती चावल', impact: 'जल्दी पकता है और खुशबूदार स्वाद देता है।' },
          { ingredient: 'ताज़ा नारियल दूध', swap: 'कैन वाला नारियल दूध (आधा पानी मिलाकर पतला, और सीधा गाढ़ा)', impact: 'हर समय बराबर मलाईदार स्वाद मिलता है।' },
          { ingredient: 'घी में भुने नारियल के टुकड़े', swap: 'अतिरिक्त भुने काजू और किशमिश', impact: 'आसानी से उपलब्ध और कुरकुरा स्वाद देता है।' }
        ]
      },
      storageAndReheating: {
        heading: 'भंडारण, दोबारा गर्म करना और शेल्फ़-लाइफ़',
        fridgeDays: 3,
        freezerDays: 'फ़्रीज़ न करें',
        storageNotes: 'एयरटाइट डिब्बे में 3 दिन तक फ्रिज में रखें; ठंडा होने पर पायसम काफी गाढ़ा हो जाता है।',
        reheatingSteps: [
          '2–3 बड़े चम्मच गरम पानी या पतला नारियल दूध डालकर सबसे धीमी आँच पर हल्का गरम करें, उबालें नहीं।',
          'चाहें तो चुटकी भर ताज़ी पिसी इलायची मिलाएँ।'
        ]
      },
      servingSuggestions: {
        heading: 'केरल स्टाइल पायसम के साथ क्या परोसें',
        items: [
          { pairing: 'कुरकुरा केरल पापड़म और पका केला', why: 'ओणम सद्या में मीठे-नमकीन का पारंपरिक मेल है।' },
          { pairing: 'केले के चिप्स', why: 'रेशमी पायसम के साथ कुरकुरा स्वाद जोड़ते हैं।' },
          { pairing: 'गरमा-गरम या फ्रिज का ठंडा', why: 'दोनों तापमान पर बेहद स्वादिष्ट लगता है।' }
        ]
      },
      troubleshooting: {
        heading: 'त्वरित समस्या-समाधान',
        columns: ['समस्या', 'कारण', 'समाधान'],
        rows: [
          { problem: 'नारियल का दूध फट जाए', cause: 'गाढ़ा दूध डालकर उबाल देना', fix: 'गाढ़ा दूध हमेशा गैस बंद करके या एकदम धीमी आँच पर मिलाएँ।' },
          { problem: 'चावल के दाने सख्त रह जाएँ', cause: 'गुड़ जल्दी डाल देना', fix: 'चावल 100% गलने के बाद ही छना गुड़ मिलाएँ।' },
          { problem: 'पायसम बहुत गाढ़ा हलवा बन जाए', cause: 'चावल का स्टार्च फूलना', fix: '1/4 कप गुनगुना पतला नारियल दूध या पानी मिलाकर चलाएँ।' },
          { problem: 'मुँह में रेत या कंकड़ जैसा लगे', cause: 'गुड़ न छानना', fix: 'गुड़ को पानी में घोलकर बारीक चाय छलनी से छानकर ही डालें।' },
          { problem: 'तले में पायसम चिपक जाए', cause: 'तेज़ आँच और पतला बर्तन', fix: 'भारी तले के बर्तन में हर 3 मिनट में चलाते हुए पकाएँ।' }
        ]
      }
    }
  },
  'panchamrit-recipe': {
    "en": {
      "eyebrow": "Practical Kitchen Guide",
      "intro": "Tested tips, smart swaps, storage notes, and quick fixes for Panchamrit Recipe (Authentic 5-Ingredient Puja Prasad) so it turns out right on your very first try.",
      "commonMistakes": {
        "heading": "3 Common Mistakes to Avoid",
        "items": [
          {
            "mistake": "Use fresh, non-sour curd so the milk does not curdle.",
            "fix": "Whisking the curd with mishri before adding milk prevents tiny white curd flecks from floating."
          },
          {
            "mistake": "Never boil or warm panchamrit; raw milk and honey should remain unheated.",
            "fix": "Chilled milk keeps the panchamrit refreshing and prevents souring during long pujas."
          },
          {
            "mistake": "Tear tulsi leaves gently by hand rather than cutting with a knife.",
            "fix": "Add dry fruits right before serving so they keep a pleasant crunch."
          }
        ]
      },
      "substitutions": {
        "heading": "Smart Ingredient Swaps",
        "items": [
          {
            "ingredient": "Raw cow milk, chilled",
            "swap": "Use grated organic jaggery instead of rock sugar (mishri) for a caramel note",
            "impact": "Keeps the core texture balanced with minimal flavor shift."
          },
          {
            "ingredient": "Fresh thick curd / dahi",
            "swap": "Adjust seasoning or dairy fat to taste",
            "impact": "Works cleanly for dietary or pantry needs."
          }
        ]
      },
      "storageAndReheating": {
        "heading": "Storage & Serving Notes",
        "fridgeDays": "Same day (up to 24 hrs chilled)",
        "freezerDays": "Not recommended (best fresh)",
        "storageNotes": "Panchamrit is best consumed fresh on the same day. Refrigerate leftovers in a clean glass or steel bowl for up to 24 hours; never heat it.",
        "reheatingSteps": [
          "Bring refrigerated portions gently toward room temperature or warm over low heat only when appropriate.",
          "Add fresh garnish (herbs, tulsi, or crunch) right before serving."
        ]
      },
      "servingSuggestions": {
      "heading": "Best Ways to Serve",
      "items": [
            {
                  "pairing": "Dhaniya Panjiri",
                  "why": "Classic Janmashtami pairing balancing cool dairy with warm roasted coriander."
            },
            {
                  "pairing": "Makhan Mishri",
                  "why": "Complements the five-nectar prasad on a festive Krishna bhog thali."
            },
            {
                  "pairing": "Makhana Kheer or Fruit Salad",
                  "why": "Light, satvik fasting accompaniments that keep the meal cooling."
            }
      ]
    },
      "troubleshooting": {
        "heading": "Quick Troubleshooting",
        "columns": [
          "Problem",
          "Cause",
          "Fix"
        ],
        "rows": [
          {
            "problem": "Texture feels off or uneven",
            "cause": "Temperature too high or rushed mixing",
            "fix": "Use low heat and follow the exact step order."
          },
          {
            "problem": "Flavor tastes flat",
            "cause": "Stale spices or missing finishing garnish",
            "fix": "Use fresh aromatics and add finishing garnish right before serving."
          },
          {
            "problem": "Lacks crispness or smoothness",
            "cause": "Incorrect moisture or resting time",
            "fix": "Measure liquid carefully and allow proper cooling/resting."
          },
          {
            "problem": "Stickiness or clumping",
            "cause": "Mixed while still hot or under-stirred",
            "fix": "Cool completely when instructed and stir continuously."
          },
          {
            "problem": "Burnt or bitter notes",
            "cause": "Pan too hot during roasting/frying",
            "fix": "Drop to lowest flame and use a heavy-bottomed vessel."
          }
        ]
      }
    },
    "hi": {
      "eyebrow": "व्यावहारिक रसोई गाइड",
      "intro": "पंचामृत रेसिपी (पूजा और जन्माष्टमी का पारंपरिक प्रसाद) को पहली ही बार में परफेक्ट बनाने के लिए आज़माए हुए टिप्स, विकल्प और स्टोरेज जानकारी।",
      "commonMistakes": {
        "heading": "3 आम गलतियाँ जो न करें",
        "items": [
          {
            "mistake": "दही ताज़ा और बिना खट्टापन वाला होना चाहिए ताकि दूध फटे नहीं।",
            "fix": "दूध डालने से पहले दही और मिश्री को फेंटने से दही के दाने अलग नहीं तैरते।"
          },
          {
            "mistake": "पंचामृत को कभी गर्म न करें; कच्चा दूध और शहद बिना पकाए ही मिलाए जाते हैं।",
            "fix": "ठंडा दूध रखने से लंबी पूजा के दौरान भी पंचामृत ताज़ा बना रहता है।"
          },
          {
            "mistake": "तुलसी के पत्ते चाकू से काटने के बजाय हाथ से ही तोड़कर डालें।",
            "fix": "मेवे परोसने से ठीक पहले डालें ताकि उनका कुरकुरापन बना रहे।"
          }
        ]
      },
      "substitutions": {
        "heading": "स्मार्ट सामग्री विकल्प",
        "items": [
          {
            "ingredient": "कच्चा गाय का दूध, ठंडा",
            "swap": "उपलब्धता के अनुसार ताज़ा घरेलू विकल्प लें",
            "impact": "स्वाद और बनावट संतुलित बनी रहती है।"
          },
          {
            "ingredient": "ताज़ा गाढ़ा दही",
            "swap": "स्वादानुसार मात्रा समायोजित करें",
            "impact": "घर की सामग्री से भी बढ़िया परिणाम मिलता है।"
          }
        ]
      },
      "storageAndReheating": {
        "heading": "स्टोरेज और परोसने के नियम",
        "fridgeDays": "उसी दिन ताज़ा (फ्रिज में 24 घंटे)",
        "freezerDays": "फ्रीज़र में रखने की सलाह नहीं",
        "storageNotes": "साफ एयरटाइट डिब्बे में रखें और परोसने से ठीक पहले ताज़ा गार्निश डालें।",
        "reheatingSteps": [
          "जरूरत होने पर बिल्कुल धीमी आंच पर हल्का गर्म करें या कमरे के तापमान पर लाएं।",
          "तुलसी, हरा धनिया या कुरकुरी सामग्री सबसे आखिर में डालें।"
        ]
      },
      "servingSuggestions": {
      "heading": "परोसने के बेहतरीन तरीके",
      "items": [
            {
                  "pairing": "धनिया पंजीरी",
                  "why": "जन्माष्टमी की पारंपरिक जोड़ी जो ठंडे पंचामृत के साथ सोंधी मिठास देती है।"
            },
            {
                  "pairing": "माखन मिश्री",
                  "why": "कान्हा की पूजा थाली में पंचामृत के साथ परोसा जाने वाला मुख्य भोग।"
            },
            {
                  "pairing": "मखाना खीर या फलाहार",
                  "why": "व्रत और पूजा के बाद हल्का व सात्विक आहार पूरा करने के लिए उत्तम।"
            }
      ]
    },
      "troubleshooting": {
        "heading": "तुरंत समाधान गाइड",
        "columns": [
          "समस्या",
          "कारण",
          "समाधान"
        ],
        "rows": [
          {
            "problem": "बनावट सही न बनना",
            "cause": "तेज़ आंच या जल्दबाज़ी",
            "fix": "धीमी आंच और सही क्रम का पालन करें।"
          },
          {
            "problem": "स्वाद फीका लगना",
            "cause": "पुराने मसाले या गार्निश की कमी",
            "fix": "ताज़े मसाले और अंतिम गार्निश का उपयोग करें।"
          },
          {
            "problem": "नमी या चिपचिपापन",
            "cause": "पानी का गलत माप",
            "fix": "नाप सटीक रखें और ठंडा होने का समय दें।"
          },
          {
            "problem": "गांठें पड़ना",
            "cause": "गर्म में मिलाना या कम चलाना",
            "fix": "लगातार चलाएं और निर्देशानुसार ठंडा करें।"
          },
          {
            "problem": "जलने या कड़वेपन का स्वाद",
            "cause": "भूनते समय तेज़ आंच",
            "fix": "भारी बर्तन और सबसे धीमी आंच का प्रयोग करें।"
          }
        ]
      }
    }
  },
  'ragi-ambali-recipe': {
    "en": {
      "eyebrow": "Practical Kitchen Guide",
      "intro": "Tested tips, smart swaps, storage notes, and quick fixes for Ragi Ambali Recipe (Fermented Finger Millet Buttermilk) so it turns out right on your very first try.",
      "commonMistakes": {
        "heading": "3 Common Mistakes to Avoid",
        "items": [
          {
            "mistake": "Check the bottom of the bowl so no dry flour settles.",
            "fix": "Always dissolve ragi in cold or room-temperature water first—hot water causes instant clumping."
          },
          {
            "mistake": "Do not walk away—ragi thickens quickly and can stick to the bottom.",
            "fix": "When the porridge turns dark, shiny, and leaves a clean coat on your spoon, the ragi is fully cooked."
          },
          {
            "mistake": "Always cool the porridge completely before adding buttermilk or fermenting.",
            "fix": "In very hot weather, 5 hours of fermentation is plenty; longer than 10 hours can make it overly sour."
          }
        ]
      },
      "substitutions": {
        "heading": "Smart Ingredient Swaps",
        "items": [
          {
            "ingredient": "Sprouted or plain ragi flour / finger millet",
            "swap": "If you are short on time for overnight fermentation, cook the ragi porridge, cool it completely to room temperature, and whisk directly with slightly sour homemade buttermilk for an instant summer cooler",
            "impact": "Keeps the core texture balanced with minimal flavor shift."
          },
          {
            "ingredient": "Water, for slurry and cooking",
            "swap": "Adjust seasoning or dairy fat to taste",
            "impact": "Works cleanly for dietary or pantry needs."
          }
        ]
      },
      "storageAndReheating": {
        "heading": "Storage & Serving Notes",
        "fridgeDays": "2–3 days refrigerated",
        "freezerDays": "Not recommended (best fresh)",
        "storageNotes": "Store the cooked fermented ragi base in the refrigerator for up to 3 days. Whisk with fresh buttermilk only right before drinking; never reheat after adding buttermilk.",
        "reheatingSteps": [
          "Bring refrigerated portions gently toward room temperature or warm over low heat only when appropriate.",
          "Add fresh garnish (herbs, tulsi, or crunch) right before serving."
        ]
      },
      "servingSuggestions": {
      "heading": "Best Ways to Serve",
      "items": [
            {
                  "pairing": "Spicy Mango Pickle (Avakaya)",
                  "why": "Sharp tang and heat cut through the earthy, cooling millet buttermilk."
            },
            {
                  "pairing": "Sun-Dried Mor Milagai (Curd Chilies)",
                  "why": "Crispy salty crunch that makes traditional Ragi Koozh shine."
            },
            {
                  "pairing": "Crispy Boiled & Tempered Peanuts",
                  "why": "Adds protein and crunch for a filling mid-morning summer meal."
            }
      ]
    },
      "troubleshooting": {
        "heading": "Quick Troubleshooting",
        "columns": [
          "Problem",
          "Cause",
          "Fix"
        ],
        "rows": [
          {
            "problem": "Texture feels off or uneven",
            "cause": "Temperature too high or rushed mixing",
            "fix": "Use low heat and follow the exact step order."
          },
          {
            "problem": "Flavor tastes flat",
            "cause": "Stale spices or missing finishing garnish",
            "fix": "Use fresh aromatics and add finishing garnish right before serving."
          },
          {
            "problem": "Lacks crispness or smoothness",
            "cause": "Incorrect moisture or resting time",
            "fix": "Measure liquid carefully and allow proper cooling/resting."
          },
          {
            "problem": "Stickiness or clumping",
            "cause": "Mixed while still hot or under-stirred",
            "fix": "Cool completely when instructed and stir continuously."
          },
          {
            "problem": "Burnt or bitter notes",
            "cause": "Pan too hot during roasting/frying",
            "fix": "Drop to lowest flame and use a heavy-bottomed vessel."
          }
        ]
      }
    },
    "hi": {
      "eyebrow": "व्यावहारिक रसोई गाइड",
      "intro": "रागी अंबली रेसिपी (फर्मेंटेड नाचनी छाछ स्वास्थ्य पेय) को पहली ही बार में परफेक्ट बनाने के लिए आज़माए हुए टिप्स, विकल्प और स्टोरेज जानकारी।",
      "commonMistakes": {
        "heading": "3 आम गलतियाँ जो न करें",
        "items": [
          {
            "mistake": "कटोरे के तले में सूखा आटा न जमे, अच्छी तरह फेंटें।",
            "fix": "रागी को हमेशा ठंडे या सामान्य पानी में घोलें; गर्म पानी में तुरंत गांठें पड़ जाती हैं।"
          },
          {
            "mistake": "लगातार चलाते रहें, रागी बहुत जल्दी गाढ़ी होकर तले में चिपक सकती है।",
            "fix": "जब घोल गहरा, चमकदार दिखने लगे और चम्मच पर परत चढ़ने लगे, तो रागी पूरी तरह पक चुकी है।"
          },
          {
            "mistake": "छाछ मिलाने से पहले रागी का पूरी तरह ठंडा होना जरूरी है।",
            "fix": "तेज़ गर्मी में 5 घंटे का फर्मेंटेशन काफी है; बहुत ज़्यादा देर रखने से खट्टापन बढ़ सकता है।"
          }
        ]
      },
      "substitutions": {
        "heading": "स्मार्ट सामग्री विकल्प",
        "items": [
          {
            "ingredient": "रागी का आटा / नाचनी",
            "swap": "उपलब्धता के अनुसार ताज़ा घरेलू विकल्प लें",
            "impact": "स्वाद और बनावट संतुलित बनी रहती है।"
          },
          {
            "ingredient": "पानी, घोल और पकाने के लिए",
            "swap": "स्वादानुसार मात्रा समायोजित करें",
            "impact": "घर की सामग्री से भी बढ़िया परिणाम मिलता है।"
          }
        ]
      },
      "storageAndReheating": {
        "heading": "स्टोरेज और परोसने के नियम",
        "fridgeDays": "2–3 दिन फ्रिज में",
        "freezerDays": "फ्रीज़र में रखने की सलाह नहीं",
        "storageNotes": "साफ एयरटाइट डिब्बे में रखें और परोसने से ठीक पहले ताज़ा गार्निश डालें।",
        "reheatingSteps": [
          "जरूरत होने पर बिल्कुल धीमी आंच पर हल्का गर्म करें या कमरे के तापमान पर लाएं।",
          "तुलसी, हरा धनिया या कुरकुरी सामग्री सबसे आखिर में डालें।"
        ]
      },
      "servingSuggestions": {
      "heading": "परोसने के बेहतरीन तरीके",
      "items": [
            {
                  "pairing": "तीखा आम का अचार",
                  "why": "अचार की खटास और तीखापन रागी अंबली के ठंडे स्वाद को बेहतरीन संतुलन देता है।"
            },
            {
                  "pairing": "भुनी या तली दही मिर्च",
                  "why": "दक्षिण भारतीय शैली में हर घूंट के साथ हल्का नमकीन कुरकुरापन जोड़ती है।"
            },
            {
                  "pairing": "भुनी मूंगफली या मुरमुरा",
                  "why": "सुबह के नाश्ते में प्रोटीन और हल्का क्रंच बढ़ाने के लिए बढ़िया।"
            }
      ]
    },
      "troubleshooting": {
        "heading": "तुरंत समाधान गाइड",
        "columns": [
          "समस्या",
          "कारण",
          "समाधान"
        ],
        "rows": [
          {
            "problem": "बनावट सही न बनना",
            "cause": "तेज़ आंच या जल्दबाज़ी",
            "fix": "धीमी आंच और सही क्रम का पालन करें।"
          },
          {
            "problem": "स्वाद फीका लगना",
            "cause": "पुराने मसाले या गार्निश की कमी",
            "fix": "ताज़े मसाले और अंतिम गार्निश का उपयोग करें।"
          },
          {
            "problem": "नमी या चिपचिपापन",
            "cause": "पानी का गलत माप",
            "fix": "नाप सटीक रखें और ठंडा होने का समय दें।"
          },
          {
            "problem": "गांठें पड़ना",
            "cause": "गर्म में मिलाना या कम चलाना",
            "fix": "लगातार चलाएं और निर्देशानुसार ठंडा करें।"
          },
          {
            "problem": "जलने या कड़वेपन का स्वाद",
            "cause": "भूनते समय तेज़ आंच",
            "fix": "भारी बर्तन और सबसे धीमी आंच का प्रयोग करें।"
          }
        ]
      }
    }
  },
  'parsi-akuri-recipe': {
    "en": {
      "eyebrow": "Practical Kitchen Guide",
      "intro": "Tested tips, smart swaps, storage notes, and quick fixes for Parsi Akuri Recipe (Creamy Spiced Scrambled Eggs) so it turns out right on your very first try.",
      "commonMistakes": {
        "heading": "3 Common Mistakes to Avoid",
        "items": [
          {
            "mistake": "Keep flame low-medium so butter does not brown or smoke.",
            "fix": "Unlike dry anda bhurji, Parsi akuri relies on sweet, soft onions—do not crisp or burn them."
          },
          {
            "mistake": "Let the pan cool slightly on very low heat before pouring eggs.",
            "fix": "Deseeding the tomatoes keeps the akuri creamy instead of watery."
          },
          {
            "mistake": "Never cook on high heat or scramble vigorously, or it turns into dry bhurji.",
            "fix": "Pulling the pan off the burner 20 seconds early is the true Irani cafe secret to custard-soft akuri."
          }
        ]
      },
      "substitutions": {
        "heading": "Smart Ingredient Swaps",
        "items": [
          {
            "ingredient": "Farm-fresh eggs",
            "swap": "Swap regular butter with ghee for a nuttier Irani-cafe aroma",
            "impact": "Keeps the core texture balanced with minimal flavor shift."
          },
          {
            "ingredient": "Unsalted butter or ghee",
            "swap": "Adjust seasoning or dairy fat to taste",
            "impact": "Works cleanly for dietary or pantry needs."
          }
        ]
      },
      "storageAndReheating": {
        "heading": "Storage & Serving Notes",
        "fridgeDays": "2–3 days refrigerated",
        "freezerDays": "Not recommended (best fresh)",
        "storageNotes": "Akuri tastes best fresh off the pan while still glossy and soft; avoid freezing or harsh microwaving.",
        "reheatingSteps": [
          "Bring refrigerated portions gently toward room temperature or warm over low heat only when appropriate.",
          "Add fresh garnish (herbs, tulsi, or crunch) right before serving."
        ]
      },
      "servingSuggestions": {
      "heading": "Best Ways to Serve",
      "items": [
            {
                  "pairing": "Butter-Toasted Ladi Pav or Brun Maska",
                  "why": "Crisp edges and soft crumb soak up the creamy spiced egg curds."
            },
            {
                  "pairing": "Irani Masala Chai",
                  "why": "Spiced milk tea completes the classic Mumbai Irani cafe breakfast."
            },
            {
                  "pairing": "Fresh Lime Wedge & Pickled Green Chilies",
                  "why": "Brightens the buttery richness with a clean acidic lift."
            }
      ]
    },
      "troubleshooting": {
        "heading": "Quick Troubleshooting",
        "columns": [
          "Problem",
          "Cause",
          "Fix"
        ],
        "rows": [
          {
            "problem": "Texture feels off or uneven",
            "cause": "Temperature too high or rushed mixing",
            "fix": "Use low heat and follow the exact step order."
          },
          {
            "problem": "Flavor tastes flat",
            "cause": "Stale spices or missing finishing garnish",
            "fix": "Use fresh aromatics and add finishing garnish right before serving."
          },
          {
            "problem": "Lacks crispness or smoothness",
            "cause": "Incorrect moisture or resting time",
            "fix": "Measure liquid carefully and allow proper cooling/resting."
          },
          {
            "problem": "Stickiness or clumping",
            "cause": "Mixed while still hot or under-stirred",
            "fix": "Cool completely when instructed and stir continuously."
          },
          {
            "problem": "Burnt or bitter notes",
            "cause": "Pan too hot during roasting/frying",
            "fix": "Drop to lowest flame and use a heavy-bottomed vessel."
          }
        ]
      }
    },
    "hi": {
      "eyebrow": "व्यावहारिक रसोई गाइड",
      "intro": "पारसी अकुरी रेसिपी (मलाईदार मसाला स्क्रैम्बल्ड एग्स) को पहली ही बार में परफेक्ट बनाने के लिए आज़माए हुए टिप्स, विकल्प और स्टोरेज जानकारी।",
      "commonMistakes": {
        "heading": "3 आम गलतियाँ जो न करें",
        "items": [
          {
            "mistake": "आंच मध्यम-धीमी रखें ताकि मक्खन जले नहीं।",
            "fix": "सूखी अंडा भुर्जी के उलट पारसी अकुरी में प्याज को नरम और मीठा रखा जाता है, कुरकुरा नहीं।"
          },
          {
            "mistake": "अंडे डालने से पहले आंच बिल्कुल धीमी कर दें।",
            "fix": "टमाटर के बीज निकालने से अकुरी पानी नहीं छोड़ती और मलाईदार रहती है।"
          },
          {
            "mistake": "तेज़ आंच पर न पकाएं, वरना यह सूखी भुर्जी बन जाएगी।",
            "fix": "पूरी तरह सूखने से 20 सेकंड पहले ही गैस बंद कर देना ईरानी कैफे जैसी क्रीमी अकुरी का असली राज़ है।"
          }
        ]
      },
      "substitutions": {
        "heading": "स्मार्ट सामग्री विकल्प",
        "items": [
          {
            "ingredient": "ताज़े अंडे",
            "swap": "उपलब्धता के अनुसार ताज़ा घरेलू विकल्प लें",
            "impact": "स्वाद और बनावट संतुलित बनी रहती है।"
          },
          {
            "ingredient": "मक्खन या देसी घी",
            "swap": "स्वादानुसार मात्रा समायोजित करें",
            "impact": "घर की सामग्री से भी बढ़िया परिणाम मिलता है।"
          }
        ]
      },
      "storageAndReheating": {
        "heading": "स्टोरेज और परोसने के नियम",
        "fridgeDays": "2–3 दिन फ्रिज में",
        "freezerDays": "फ्रीज़र में रखने की सलाह नहीं",
        "storageNotes": "साफ एयरटाइट डिब्बे में रखें और परोसने से ठीक पहले ताज़ा गार्निश डालें।",
        "reheatingSteps": [
          "जरूरत होने पर बिल्कुल धीमी आंच पर हल्का गर्म करें या कमरे के तापमान पर लाएं।",
          "तुलसी, हरा धनिया या कुरकुरी सामग्री सबसे आखिर में डालें।"
        ]
      },
      "servingSuggestions": {
      "heading": "परोसने के बेहतरीन तरीके",
      "items": [
            {
                  "pairing": "मक्खन में सिके लादी पाव या टोस्ट",
                  "why": "मलाईदार अकुरी को पोछकर खाने के लिए नरम व कुरकुरा ब्रेड सबसे बेहतर है।"
            },
            {
                  "pairing": "ईरानी मसाला चाय",
                  "why": "मुंबई के पुराने ईरानी कैफे जैसा परफेक्ट मॉर्निंग कॉम्बो बनाता है।"
            },
            {
                  "pairing": "ताज़ा नींबू और हरी मिर्च",
                  "why": "मक्खन की रिचनेस को ताज़गी और हल्का तीखापन देता है।"
            }
      ]
    },
      "troubleshooting": {
        "heading": "तुरंत समाधान गाइड",
        "columns": [
          "समस्या",
          "कारण",
          "समाधान"
        ],
        "rows": [
          {
            "problem": "बनावट सही न बनना",
            "cause": "तेज़ आंच या जल्दबाज़ी",
            "fix": "धीमी आंच और सही क्रम का पालन करें।"
          },
          {
            "problem": "स्वाद फीका लगना",
            "cause": "पुराने मसाले या गार्निश की कमी",
            "fix": "ताज़े मसाले और अंतिम गार्निश का उपयोग करें।"
          },
          {
            "problem": "नमी या चिपचिपापन",
            "cause": "पानी का गलत माप",
            "fix": "नाप सटीक रखें और ठंडा होने का समय दें।"
          },
          {
            "problem": "गांठें पड़ना",
            "cause": "गर्म में मिलाना या कम चलाना",
            "fix": "लगातार चलाएं और निर्देशानुसार ठंडा करें।"
          },
          {
            "problem": "जलने या कड़वेपन का स्वाद",
            "cause": "भूनते समय तेज़ आंच",
            "fix": "भारी बर्तन और सबसे धीमी आंच का प्रयोग करें।"
          }
        ]
      }
    }
  },
  'dhaniya-panjiri-recipe': {
    "en": {
      "eyebrow": "Practical Kitchen Guide",
      "intro": "Tested tips, smart swaps, storage notes, and quick fixes for Dhaniya Panjiri Recipe (Janmashtami Bhog Prasad) so it turns out right on your very first try.",
      "commonMistakes": {
        "heading": "3 Common Mistakes to Avoid",
        "items": [
          {
            "mistake": "Dry coconut browns in seconds; take it off as soon as it turns pale gold.",
            "fix": "Melon seeds pop quickly—keep stirring or cover briefly for 10 seconds."
          },
          {
            "mistake": "Never leave coriander powder unattended on high flame—burnt coriander tastes bitter.",
            "fix": "Freshly ground whole coriander seeds give far brighter aroma than old packaged powder."
          },
          {
            "mistake": "Ensure the mixture is 100% cool before storing in an airtight jar.",
            "fix": "Mixing boora into warm coriander melts the sugar into hard clumps—patience until completely cool keeps panjiri light and fluffy."
          }
        ]
      },
      "substitutions": {
        "heading": "Smart Ingredient Swaps",
        "items": [
          {
            "ingredient": "Coriander powder",
            "swap": "Replace boora (tagar) with powdered jaggery or grated mishri",
            "impact": "Keeps the core texture balanced with minimal flavor shift."
          },
          {
            "ingredient": "Pure desi ghee",
            "swap": "Adjust seasoning or dairy fat to taste",
            "impact": "Works cleanly for dietary or pantry needs."
          }
        ]
      },
      "storageAndReheating": {
        "heading": "Storage & Serving Notes",
        "fridgeDays": "2–3 days refrigerated",
        "freezerDays": "Not recommended (best fresh)",
        "storageNotes": "Keeps crisp in a clean airtight glass jar at room temperature for up to 3 weeks.",
        "reheatingSteps": [
          "Bring refrigerated portions gently toward room temperature or warm over low heat only when appropriate.",
          "Add fresh garnish (herbs, tulsi, or crunch) right before serving."
        ]
      },
      "servingSuggestions": {
      "heading": "Best Ways to Serve",
      "items": [
            {
                  "pairing": "Chilled Panchamrit",
                  "why": "Balances the dry roasted coriander crumble with cooling milk-curd nectar."
            },
            {
                  "pairing": "Freshly Churned Makhan Mishri",
                  "why": "Essential trio on every Janmashtami midnight bhog platter."
            },
            {
                  "pairing": "Warm Milk or Masala Chai (post-fast)",
                  "why": "Turns leftover panjiri into a nourishing digestive winter snack."
            }
      ]
    },
      "troubleshooting": {
        "heading": "Quick Troubleshooting",
        "columns": [
          "Problem",
          "Cause",
          "Fix"
        ],
        "rows": [
          {
            "problem": "Texture feels off or uneven",
            "cause": "Temperature too high or rushed mixing",
            "fix": "Use low heat and follow the exact step order."
          },
          {
            "problem": "Flavor tastes flat",
            "cause": "Stale spices or missing finishing garnish",
            "fix": "Use fresh aromatics and add finishing garnish right before serving."
          },
          {
            "problem": "Lacks crispness or smoothness",
            "cause": "Incorrect moisture or resting time",
            "fix": "Measure liquid carefully and allow proper cooling/resting."
          },
          {
            "problem": "Stickiness or clumping",
            "cause": "Mixed while still hot or under-stirred",
            "fix": "Cool completely when instructed and stir continuously."
          },
          {
            "problem": "Burnt or bitter notes",
            "cause": "Pan too hot during roasting/frying",
            "fix": "Drop to lowest flame and use a heavy-bottomed vessel."
          }
        ]
      }
    },
    "hi": {
      "eyebrow": "व्यावहारिक रसोई गाइड",
      "intro": "धनिया पंजीरी रेसिपी (जन्माष्टमी भोग स्पेशल प्रसाद) को पहली ही बार में परफेक्ट बनाने के लिए आज़माए हुए टिप्स, विकल्प और स्टोरेज जानकारी।",
      "commonMistakes": {
        "heading": "3 आम गलतियाँ जो न करें",
        "items": [
          {
            "mistake": "सूखा नारियल सेकंडों में जल सकता है, हल्का सुनहरा होते ही निकाल लें।",
            "fix": "मगज के बीज चटकते हैं, इसलिए लगातार चलाते हुए भूनें।"
          },
          {
            "mistake": "धनिया बहुत जल्दी जलकर कड़वा हो जाता है, इसलिए आंच बिल्कुल धीमी रखें।",
            "fix": "ताज़े पिसे साबुत धनिये से बाज़ार के पुराने पाउडर की तुलना में कहीं ज़्यादा अच्छी महक आती है।"
          },
          {
            "mistake": "जार में भरने से पहले पंजीरी का पूरी तरह ठंडा होना जरूरी है।",
            "fix": "गर्म धनिये में चीनी या बूरा मिलाने से वह पिघलकर चिपक जाता है, इसलिए पूरी तरह ठंडा होने पर ही मिलाएं।"
          }
        ]
      },
      "substitutions": {
        "heading": "स्मार्ट सामग्री विकल्प",
        "items": [
          {
            "ingredient": "धनिया पाउडर",
            "swap": "उपलब्धता के अनुसार ताज़ा घरेलू विकल्प लें",
            "impact": "स्वाद और बनावट संतुलित बनी रहती है।"
          },
          {
            "ingredient": "शुद्ध देसी घी",
            "swap": "स्वादानुसार मात्रा समायोजित करें",
            "impact": "घर की सामग्री से भी बढ़िया परिणाम मिलता है।"
          }
        ]
      },
      "storageAndReheating": {
        "heading": "स्टोरेज और परोसने के नियम",
        "fridgeDays": "2–3 दिन फ्रिज में",
        "freezerDays": "फ्रीज़र में रखने की सलाह नहीं",
        "storageNotes": "साफ एयरटाइट डिब्बे में रखें और परोसने से ठीक पहले ताज़ा गार्निश डालें।",
        "reheatingSteps": [
          "जरूरत होने पर बिल्कुल धीमी आंच पर हल्का गर्म करें या कमरे के तापमान पर लाएं।",
          "तुलसी, हरा धनिया या कुरकुरी सामग्री सबसे आखिर में डालें।"
        ]
      },
      "servingSuggestions": {
      "heading": "परोसने के बेहतरीन तरीके",
      "items": [
            {
                  "pairing": "ठंडा पंचामृत",
                  "why": "सूखी भुनी पंजीरी के साथ ठंडा पंचामृत पारंपरिक जन्माष्टमी भोग पूरा करता है।"
            },
            {
                  "pairing": "ताज़ा माखन मिश्री",
                  "why": "श्रीकृष्ण पूजा की थाली में पंजीरी के साथ सर्वोत्तम जोड़ी।"
            },
            {
                  "pairing": "गुनगुना दूध या अदरक चाय",
                  "why": "व्रत खोलने के बाद या शाम को पौष्टिक नाश्ते की तरह बेहद स्वादिष्ट।"
            }
      ]
    },
      "troubleshooting": {
        "heading": "तुरंत समाधान गाइड",
        "columns": [
          "समस्या",
          "कारण",
          "समाधान"
        ],
        "rows": [
          {
            "problem": "बनावट सही न बनना",
            "cause": "तेज़ आंच या जल्दबाज़ी",
            "fix": "धीमी आंच और सही क्रम का पालन करें।"
          },
          {
            "problem": "स्वाद फीका लगना",
            "cause": "पुराने मसाले या गार्निश की कमी",
            "fix": "ताज़े मसाले और अंतिम गार्निश का उपयोग करें।"
          },
          {
            "problem": "नमी या चिपचिपापन",
            "cause": "पानी का गलत माप",
            "fix": "नाप सटीक रखें और ठंडा होने का समय दें।"
          },
          {
            "problem": "गांठें पड़ना",
            "cause": "गर्म में मिलाना या कम चलाना",
            "fix": "लगातार चलाएं और निर्देशानुसार ठंडा करें।"
          },
          {
            "problem": "जलने या कड़वेपन का स्वाद",
            "cause": "भूनते समय तेज़ आंच",
            "fix": "भारी बर्तन और सबसे धीमी आंच का प्रयोग करें।"
          }
        ]
      }
    }
  },
  'kolkata-jhalmuri-recipe': {
    "en": {
      "eyebrow": "Practical Kitchen Guide",
      "intro": "Tested tips, smart swaps, storage notes, and quick fixes for Kolkata Jhalmuri Recipe (5-Minute Street Puffed Rice Chaat) so it turns out right on your very first try.",
      "commonMistakes": {
        "heading": "3 Common Mistakes to Avoid",
        "items": [
          {
            "mistake": "Do not brown the puffed rice.",
            "fix": "Crisp muri is the foundation of authentic jhalmuri—never use warm muri with cold veggies."
          },
          {
            "mistake": "Deseed tomatoes so they do not make the puffed rice soggy.",
            "fix": "Using pungent unheated mustard oil (or a spoon of mango pickle oil) gives that unmistakable Kolkata street zing."
          },
          {
            "mistake": "Eat right away—jhalmuri loses crunch if left sitting.",
            "fix": "Tossing in a tall steel tin or covered bowl coats every grain evenly in seconds."
          }
        ]
      },
      "substitutions": {
        "heading": "Smart Ingredient Swaps",
        "items": [
          {
            "ingredient": "Crisp puffed rice / muri",
            "swap": "If you do not have Bengali bhaja masala, mix equal parts roasted cumin powder, chaat masala, and black salt",
            "impact": "Keeps the core texture balanced with minimal flavor shift."
          },
          {
            "ingredient": "Raw kachi ghani mustard oil",
            "swap": "Adjust seasoning or dairy fat to taste",
            "impact": "Works cleanly for dietary or pantry needs."
          }
        ]
      },
      "storageAndReheating": {
        "heading": "Storage & Serving Notes",
        "fridgeDays": "Same day (up to 24 hrs chilled)",
        "freezerDays": "Not recommended (best fresh)",
        "storageNotes": "Jhalmuri turns soggy within 10 minutes once wet ingredients and mustard oil are tossed—always mix fresh right before eating.",
        "reheatingSteps": [
          "Bring refrigerated portions gently toward room temperature or warm over low heat only when appropriate.",
          "Add fresh garnish (herbs, tulsi, or crunch) right before serving."
        ]
      },
      "servingSuggestions": {
      "heading": "Best Ways to Serve",
      "items": [
            {
                  "pairing": "Hot Masala Chai or Darjeeling Tea",
                  "why": "Crisp mustard-spiced puffed rice pairs naturally with brisk evening tea."
            },
            {
                  "pairing": "Gondhoraj Lime Wedge",
                  "why": "Adds unmistakable floral Bengali citrus aroma right before eating."
            },
            {
                  "pairing": "Crispy Beguni or Aloo Chop",
                  "why": "Turns quick street chaat into a full Kolkata monsoon adda spread."
            }
      ]
    },
      "troubleshooting": {
        "heading": "Quick Troubleshooting",
        "columns": [
          "Problem",
          "Cause",
          "Fix"
        ],
        "rows": [
          {
            "problem": "Texture feels off or uneven",
            "cause": "Temperature too high or rushed mixing",
            "fix": "Use low heat and follow the exact step order."
          },
          {
            "problem": "Flavor tastes flat",
            "cause": "Stale spices or missing finishing garnish",
            "fix": "Use fresh aromatics and add finishing garnish right before serving."
          },
          {
            "problem": "Lacks crispness or smoothness",
            "cause": "Incorrect moisture or resting time",
            "fix": "Measure liquid carefully and allow proper cooling/resting."
          },
          {
            "problem": "Stickiness or clumping",
            "cause": "Mixed while still hot or under-stirred",
            "fix": "Cool completely when instructed and stir continuously."
          },
          {
            "problem": "Burnt or bitter notes",
            "cause": "Pan too hot during roasting/frying",
            "fix": "Drop to lowest flame and use a heavy-bottomed vessel."
          }
        ]
      }
    },
    "hi": {
      "eyebrow": "व्यावहारिक रसोई गाइड",
      "intro": "कोलकाता झालमुड़ी रेसिपी (5 मिनट में तीखी मुरमुरा चाट) को पहली ही बार में परफेक्ट बनाने के लिए आज़माए हुए टिप्स, विकल्प और स्टोरेज जानकारी।",
      "commonMistakes": {
        "heading": "3 आम गलतियाँ जो न करें",
        "items": [
          {
            "mistake": "मुरमुरे का रंग भूरा न होने दें।",
            "fix": "कुरकुरा मुरमुरा ही असली झालमुड़ी की जान है; सेंकने के बाद ठंडा करके ही मिलाएं।"
          },
          {
            "mistake": "टमाटर के बीज निकाल दें ताकि मुरमुरा गीला न पड़े।",
            "fix": "कच्चे सरसों के तेल (या आम के अचार के तेल की 1 चम्मच) से असली कोलकाता स्ट्रीट वाला स्वाद आता है।"
          },
          {
            "mistake": "तुरंत खाएं, वरना कुछ ही मिनटों में मुरमुरा नरम हो जाएगा।",
            "fix": "बड़े डिब्बे में ढक्कन लगाकर हिलाने से हर दाने पर मसाला और तेल बराबर लगता है।"
          }
        ]
      },
      "substitutions": {
        "heading": "स्मार्ट सामग्री विकल्प",
        "items": [
          {
            "ingredient": "कुरमुरा मुरमुरा / मुड़ी",
            "swap": "उपलब्धता के अनुसार ताज़ा घरेलू विकल्प लें",
            "impact": "स्वाद और बनावट संतुलित बनी रहती है।"
          },
          {
            "ingredient": "कच्ची घानी सरसों का तेल",
            "swap": "स्वादानुसार मात्रा समायोजित करें",
            "impact": "घर की सामग्री से भी बढ़िया परिणाम मिलता है।"
          }
        ]
      },
      "storageAndReheating": {
        "heading": "स्टोरेज और परोसने के नियम",
        "fridgeDays": "उसी दिन ताज़ा (फ्रिज में 24 घंटे)",
        "freezerDays": "फ्रीज़र में रखने की सलाह नहीं",
        "storageNotes": "साफ एयरटाइट डिब्बे में रखें और परोसने से ठीक पहले ताज़ा गार्निश डालें।",
        "reheatingSteps": [
          "जरूरत होने पर बिल्कुल धीमी आंच पर हल्का गर्म करें या कमरे के तापमान पर लाएं।",
          "तुलसी, हरा धनिया या कुरकुरी सामग्री सबसे आखिर में डालें।"
        ]
      },
      "servingSuggestions": {
      "heading": "परोसने के बेहतरीन तरीके",
      "items": [
            {
                  "pairing": "गरम मसाला या दार्जिलिंग चाय",
                  "why": "शाम की चाय के साथ तीखी सरसों वाली झालमुड़ी सबसे बेहतरीन लगती है।"
            },
            {
                  "pairing": "ताज़ा नींबू की फांक",
                  "why": "खाने से ठीक पहले निचोड़ने पर झालमुड़ी का चटपटा स्वाद दोगुना हो जाता है।"
            },
            {
                  "pairing": "कुरकुरी पकौड़ी या आलू चॉप",
                  "why": "बरसात के मौसम में कोलकाता स्ट्रीट स्टाइल शाम का नाश्ता पूरा करती है।"
            }
      ]
    },
      "troubleshooting": {
        "heading": "तुरंत समाधान गाइड",
        "columns": [
          "समस्या",
          "कारण",
          "समाधान"
        ],
        "rows": [
          {
            "problem": "बनावट सही न बनना",
            "cause": "तेज़ आंच या जल्दबाज़ी",
            "fix": "धीमी आंच और सही क्रम का पालन करें।"
          },
          {
            "problem": "स्वाद फीका लगना",
            "cause": "पुराने मसाले या गार्निश की कमी",
            "fix": "ताज़े मसाले और अंतिम गार्निश का उपयोग करें।"
          },
          {
            "problem": "नमी या चिपचिपापन",
            "cause": "पानी का गलत माप",
            "fix": "नाप सटीक रखें और ठंडा होने का समय दें।"
          },
          {
            "problem": "गांठें पड़ना",
            "cause": "गर्म में मिलाना या कम चलाना",
            "fix": "लगातार चलाएं और निर्देशानुसार ठंडा करें।"
          },
          {
            "problem": "जलने या कड़वेपन का स्वाद",
            "cause": "भूनते समय तेज़ आंच",
            "fix": "भारी बर्तन और सबसे धीमी आंच का प्रयोग करें।"
          }
        ]
      }
    }
  },
  'chakali-bhajani-recipe': {
    "en": {
      "eyebrow": "Practical Kitchen Guide",
      "intro": "Tested tips, smart swaps, storage notes, and quick fixes for Chakali Bhajani Recipe & Crispy Diwali Chakli so it turns out right on your very first try.",
      "commonMistakes": {
        "heading": "3 Common Mistakes to Avoid",
        "items": [
          {
            "mistake": "Never grind warm roasted grains; steam makes the flour damp.",
            "fix": "Sieve the ground bhajani flour twice—coarse grit causes chaklis to snap in the press."
          },
          {
            "mistake": "Keep the dough covered with a damp cloth so it does not dry out.",
            "fix": "Too much mohan makes chaklis disintegrate in oil; stick strictly to 3 tbsp per 2 cups flour."
          },
          {
            "mistake": "Frying on low heat makes chakli oily; frying on high heat leaves the inside soft.",
            "fix": "When oil bubbles almost stop and the chakli sinks slightly, it is crisp all the way to the core."
          }
        ]
      },
      "substitutions": {
        "heading": "Smart Ingredient Swaps",
        "items": [
          {
            "ingredient": "Kolam or parboiled rice, washed & dried",
            "swap": "If you cannot mill whole grains, use 2 cups store-bought bhajani flour (or 1",
            "impact": "Keeps the core texture balanced with minimal flavor shift."
          },
          {
            "ingredient": "Chana dal",
            "swap": "Adjust seasoning or dairy fat to taste",
            "impact": "Works cleanly for dietary or pantry needs."
          }
        ]
      },
      "storageAndReheating": {
        "heading": "Storage & Serving Notes",
        "fridgeDays": "2–3 days refrigerated",
        "freezerDays": "Not recommended (best fresh)",
        "storageNotes": "Cool completely and store in an airtight steel tin at room temperature for up to 4 weeks.",
        "reheatingSteps": [
          "Bring refrigerated portions gently toward room temperature or warm over low heat only when appropriate.",
          "Add fresh garnish (herbs, tulsi, or crunch) right before serving."
        ]
      },
      "servingSuggestions": {
      "heading": "Best Ways to Serve",
      "items": [
            {
                  "pairing": "Spiced Ginger Masala Chai",
                  "why": "Savory ajwain-sesame crunch cuts through sweet milky tea."
            },
            {
                  "pairing": "Diwali Faral Platter (Karanji & Besan Ladoo)",
                  "why": "Provides savory balance alongside festive Marathi sweets."
            },
            {
                  "pairing": "Tangy Green Coriander Chutney",
                  "why": "Great party dip when serving warm freshly fried chaklis."
            }
      ]
    },
      "troubleshooting": {
        "heading": "Quick Troubleshooting",
        "columns": [
          "Problem",
          "Cause",
          "Fix"
        ],
        "rows": [
          {
            "problem": "Texture feels off or uneven",
            "cause": "Temperature too high or rushed mixing",
            "fix": "Use low heat and follow the exact step order."
          },
          {
            "problem": "Flavor tastes flat",
            "cause": "Stale spices or missing finishing garnish",
            "fix": "Use fresh aromatics and add finishing garnish right before serving."
          },
          {
            "problem": "Lacks crispness or smoothness",
            "cause": "Incorrect moisture or resting time",
            "fix": "Measure liquid carefully and allow proper cooling/resting."
          },
          {
            "problem": "Stickiness or clumping",
            "cause": "Mixed while still hot or under-stirred",
            "fix": "Cool completely when instructed and stir continuously."
          },
          {
            "problem": "Burnt or bitter notes",
            "cause": "Pan too hot during roasting/frying",
            "fix": "Drop to lowest flame and use a heavy-bottomed vessel."
          }
        ]
      }
    },
    "hi": {
      "eyebrow": "व्यावहारिक रसोई गाइड",
      "intro": "चकली भाजनी रेसिपी (दिवाली की कुरकुरी महाराष्ट्रीयन चकली) को पहली ही बार में परफेक्ट बनाने के लिए आज़माए हुए टिप्स, विकल्प और स्टोरेज जानकारी।",
      "commonMistakes": {
        "heading": "3 आम गलतियाँ जो न करें",
        "items": [
          {
            "mistake": "गरम अनाज न पीसें, भाप से आटा गीला हो सकता है।",
            "fix": "पिसी भाजनी को दो बार बारीक छलनी से छान लें, मोटा दाना रहने पर चकली सांचे से निकलते समय टूटती है।"
          },
          {
            "mistake": "आटे को गीले कपड़े से ढककर रखें ताकि वह सूखे नहीं।",
            "fix": "ज्यादा मोयन डालने से चकली तेल में बिखर जाती है, इसलिए माप सटीक रखें।"
          },
          {
            "mistake": "कम आंच पर चकली तेल पी लेती है और तेज़ आंच पर अंदर से नरम रह जाती है।",
            "fix": "जब तेल में बुलबुले शांत हो जाएं, तो समझें चकली अंदर तक पूरी तरह कुरकुरी हो गई है।"
          }
        ]
      },
      "substitutions": {
        "heading": "स्मार्ट सामग्री विकल्प",
        "items": [
          {
            "ingredient": "कोलम या सादा चावल, धोकर सुखाया",
            "swap": "उपलब्धता के अनुसार ताज़ा घरेलू विकल्प लें",
            "impact": "स्वाद और बनावट संतुलित बनी रहती है।"
          },
          {
            "ingredient": "चना दाल",
            "swap": "स्वादानुसार मात्रा समायोजित करें",
            "impact": "घर की सामग्री से भी बढ़िया परिणाम मिलता है।"
          }
        ]
      },
      "storageAndReheating": {
        "heading": "स्टोरेज और परोसने के नियम",
        "fridgeDays": "2–3 दिन फ्रिज में",
        "freezerDays": "फ्रीज़र में रखने की सलाह नहीं",
        "storageNotes": "साफ एयरटाइट डिब्बे में रखें और परोसने से ठीक पहले ताज़ा गार्निश डालें।",
        "reheatingSteps": [
          "जरूरत होने पर बिल्कुल धीमी आंच पर हल्का गर्म करें या कमरे के तापमान पर लाएं।",
          "तुलसी, हरा धनिया या कुरकुरी सामग्री सबसे आखिर में डालें।"
        ]
      },
      "servingSuggestions": {
      "heading": "परोसने के बेहतरीन तरीके",
      "items": [
            {
                  "pairing": "अदरक वाली मसाला चाय",
                  "why": "तिल और अजवाइन की कुरकुरी चकली गरम चाय के साथ शानदार लगती है।"
            },
            {
                  "pairing": "दिवाली फराळ थाली (गुजिया व बेसन लड्डू)",
                  "why": "त्योहारी मिठाइयों के साथ नमकीन और खस्ता संतुलन देती है।"
            },
            {
                  "pairing": "तीखी हरी धनिया चटनी",
                  "why": "ताज़ी तली चकली को स्नैक स्टार्टर की तरह परोसने के लिए बढ़िया।"
            }
      ]
    },
      "troubleshooting": {
        "heading": "तुरंत समाधान गाइड",
        "columns": [
          "समस्या",
          "कारण",
          "समाधान"
        ],
        "rows": [
          {
            "problem": "बनावट सही न बनना",
            "cause": "तेज़ आंच या जल्दबाज़ी",
            "fix": "धीमी आंच और सही क्रम का पालन करें।"
          },
          {
            "problem": "स्वाद फीका लगना",
            "cause": "पुराने मसाले या गार्निश की कमी",
            "fix": "ताज़े मसाले और अंतिम गार्निश का उपयोग करें।"
          },
          {
            "problem": "नमी या चिपचिपापन",
            "cause": "पानी का गलत माप",
            "fix": "नाप सटीक रखें और ठंडा होने का समय दें।"
          },
          {
            "problem": "गांठें पड़ना",
            "cause": "गर्म में मिलाना या कम चलाना",
            "fix": "लगातार चलाएं और निर्देशानुसार ठंडा करें।"
          },
          {
            "problem": "जलने या कड़वेपन का स्वाद",
            "cause": "भूनते समय तेज़ आंच",
            "fix": "भारी बर्तन और सबसे धीमी आंच का प्रयोग करें।"
          }
        ]
      }
    }
  },
  'peri-peri-aloo-paratha': {
    "en": {
      "eyebrow": "Practical Kitchen Guide",
      "intro": "Tested tips, smart swaps, storage notes, and quick fixes for Peri Peri Aloo Paratha Recipe (Spicy Fusion Stuffed Flatbread) so it turns out right on your very first try.",
      "commonMistakes": {
        "heading": "3 Common Mistakes to Avoid",
        "items": [
          {
            "mistake": "Do not make the dough sticky or runny.",
            "fix": "Matching the softness of the dough to the potato filling stops the paratha from tearing while rolling."
          },
          {
            "mistake": "Taste the filling before salting—most peri-peri blends are salty.",
            "fix": "Chilling boiled potatoes for 2 hours before grating eliminates moisture so the filling never leaks."
          },
          {
            "mistake": "Roll from the edges outward rather than pressing hard in the center.",
            "fix": "Press the edges gently with a spatula while roasting so the rim cooks crisp too."
          }
        ]
      },
      "substitutions": {
        "heading": "Smart Ingredient Swaps",
        "items": [
          {
            "ingredient": "Whole wheat flour / atta",
            "swap": "No store-bought peri-peri mix? Blend 1 tsp smoked paprika or Kashmiri chili, 1/2 tsp garlic powder, 1/2 tsp oregano, 1/4 tsp black pepper, and 1/2 tsp amchur",
            "impact": "Keeps the core texture balanced with minimal flavor shift."
          },
          {
            "ingredient": "Boiled potatoes, cooled & grated",
            "swap": "Adjust seasoning or dairy fat to taste",
            "impact": "Works cleanly for dietary or pantry needs."
          }
        ]
      },
      "storageAndReheating": {
        "heading": "Storage & Serving Notes",
        "fridgeDays": "2–3 days refrigerated",
        "freezerDays": "Not recommended (best fresh)",
        "storageNotes": "Stays soft in an insulated casserole for 4 hours for school/office tiffins. Refrigerate extra parathas 2 days and crisp on a hot tawa.",
        "reheatingSteps": [
          "Bring refrigerated portions gently toward room temperature or warm over low heat only when appropriate.",
          "Add fresh garnish (herbs, tulsi, or crunch) right before serving."
        ]
      },
      "servingSuggestions": {
      "heading": "Best Ways to Serve",
      "items": [
            {
                  "pairing": "Chilled Boondi or Cucumber Raita",
                  "why": "Cool spiced yogurt tames the smoky peri-peri heat."
            },
            {
                  "pairing": "Homemade White Butter (Makhan)",
                  "why": "Melts into the hot blistered crust for classic dhaba richness."
            },
            {
                  "pairing": "Punjabi Mango Pickle & Mint Chutney",
                  "why": "Adds tangy, herbaceous contrast for lunchbox or brunch."
            }
      ]
    },
      "troubleshooting": {
        "heading": "Quick Troubleshooting",
        "columns": [
          "Problem",
          "Cause",
          "Fix"
        ],
        "rows": [
          {
            "problem": "Texture feels off or uneven",
            "cause": "Temperature too high or rushed mixing",
            "fix": "Use low heat and follow the exact step order."
          },
          {
            "problem": "Flavor tastes flat",
            "cause": "Stale spices or missing finishing garnish",
            "fix": "Use fresh aromatics and add finishing garnish right before serving."
          },
          {
            "problem": "Lacks crispness or smoothness",
            "cause": "Incorrect moisture or resting time",
            "fix": "Measure liquid carefully and allow proper cooling/resting."
          },
          {
            "problem": "Stickiness or clumping",
            "cause": "Mixed while still hot or under-stirred",
            "fix": "Cool completely when instructed and stir continuously."
          },
          {
            "problem": "Burnt or bitter notes",
            "cause": "Pan too hot during roasting/frying",
            "fix": "Drop to lowest flame and use a heavy-bottomed vessel."
          }
        ]
      }
    },
    "hi": {
      "eyebrow": "व्यावहारिक रसोई गाइड",
      "intro": "पेरी पेरी आलू पराठा रेसिपी (तीखा फ्यूज़न भरवां पराठा) को पहली ही बार में परफेक्ट बनाने के लिए आज़माए हुए टिप्स, विकल्प और स्टोरेज जानकारी।",
      "commonMistakes": {
        "heading": "3 आम गलतियाँ जो न करें",
        "items": [
          {
            "mistake": "आटा ज़्यादा गीला न हो वरना बेलने में चिपकेगा।",
            "fix": "आटा और आलू की स्टफिंग एक जैसी नरम होने पर बेलते समय पराठा बिल्कुल नहीं फटता।"
          },
          {
            "mistake": "नमक डालने से पहले चख लें, क्योंकि पेरी-पेरी मसाले में पहले से नमक होता है।",
            "fix": "उबले आलू को ठंडा करके कद्दूकस करने से नमी नहीं रहती और भरावन बाहर नहीं निकलता।"
          },
          {
            "mistake": "बीच में ज़ोर लगाने के बजाय किनारों की तरफ से हल्के हाथ से बेलें।",
            "fix": "सेंकते समय किनारों को पलटे से हल्का दबाएं ताकि किनारे भी अच्छे से सिकें।"
          }
        ]
      },
      "substitutions": {
        "heading": "स्मार्ट सामग्री विकल्प",
        "items": [
          {
            "ingredient": "गेहूं का आटा",
            "swap": "उपलब्धता के अनुसार ताज़ा घरेलू विकल्प लें",
            "impact": "स्वाद और बनावट संतुलित बनी रहती है।"
          },
          {
            "ingredient": "उबले आलू, ठंडे और कद्दूकस किए",
            "swap": "स्वादानुसार मात्रा समायोजित करें",
            "impact": "घर की सामग्री से भी बढ़िया परिणाम मिलता है।"
          }
        ]
      },
      "storageAndReheating": {
        "heading": "स्टोरेज और परोसने के नियम",
        "fridgeDays": "2–3 दिन फ्रिज में",
        "freezerDays": "फ्रीज़र में रखने की सलाह नहीं",
        "storageNotes": "साफ एयरटाइट डिब्बे में रखें और परोसने से ठीक पहले ताज़ा गार्निश डालें।",
        "reheatingSteps": [
          "जरूरत होने पर बिल्कुल धीमी आंच पर हल्का गर्म करें या कमरे के तापमान पर लाएं।",
          "तुलसी, हरा धनिया या कुरकुरी सामग्री सबसे आखिर में डालें।"
        ]
      },
      "servingSuggestions": {
      "heading": "परोसने के बेहतरीन तरीके",
      "items": [
            {
                  "pairing": "ठंडा बूंदी या खीरा रायता",
                  "why": "ठंडा दही पेरी-पेरी मसाले के तीखेपन को बेहतरीन तरीके से संतुलित करता है।"
            },
            {
                  "pairing": "ताज़ा सफेद मक्खन",
                  "why": "गरम पराठे पर पिघलकर ढाबा स्टाइल स्वाद और मुलायमियत देता है।"
            },
            {
                  "pairing": "आम का अचार और पुदीना चटनी",
                  "why": "नाश्ते और टिफिन में खट्टा-चटपटा स्वाद बढ़ाने के लिए उत्तम।"
            }
      ]
    },
      "troubleshooting": {
        "heading": "तुरंत समाधान गाइड",
        "columns": [
          "समस्या",
          "कारण",
          "समाधान"
        ],
        "rows": [
          {
            "problem": "बनावट सही न बनना",
            "cause": "तेज़ आंच या जल्दबाज़ी",
            "fix": "धीमी आंच और सही क्रम का पालन करें।"
          },
          {
            "problem": "स्वाद फीका लगना",
            "cause": "पुराने मसाले या गार्निश की कमी",
            "fix": "ताज़े मसाले और अंतिम गार्निश का उपयोग करें।"
          },
          {
            "problem": "नमी या चिपचिपापन",
            "cause": "पानी का गलत माप",
            "fix": "नाप सटीक रखें और ठंडा होने का समय दें।"
          },
          {
            "problem": "गांठें पड़ना",
            "cause": "गर्म में मिलाना या कम चलाना",
            "fix": "लगातार चलाएं और निर्देशानुसार ठंडा करें।"
          },
          {
            "problem": "जलने या कड़वेपन का स्वाद",
            "cause": "भूनते समय तेज़ आंच",
            "fix": "भारी बर्तन और सबसे धीमी आंच का प्रयोग करें।"
          }
        ]
      }
    }
  },
  'makhan-mishri-recipe': {
    "en": {
      "eyebrow": "Practical Kitchen Guide",
      "intro": "Tested tips, smart swaps, storage notes, and quick fixes for Makhan Mishri Recipe (Fresh Homemade White Butter Prasad) so it turns out right on your very first try.",
      "commonMistakes": {
        "heading": "3 Common Mistakes to Avoid",
        "items": [
          {
            "mistake": "Do not run the mixer continuously—overheating melts the butterfat.",
            "fix": "Chilling the bowl in the freezer for 10 minutes beforehand helps butter separate twice as fast."
          },
          {
            "mistake": "Use chilled water in summer and room-temperature water in peak winter.",
            "fix": "Save the leftover milky liquid (chaas)—it makes great kadhi or soft chapati dough."
          },
          {
            "mistake": "Add mishri right before bhog so the crystals do not dissolve.",
            "fix": "Keep mishri in small crunchy crystals rather than powder—that sweet crunch against creamy butter is classic."
          }
        ]
      },
      "substitutions": {
        "heading": "Smart Ingredient Swaps",
        "items": [
          {
            "ingredient": "Chilled fresh malai or heavy cream",
            "swap": "You can churn fresh full-fat malai collected over 2–3 days, or use chilled heavy whipping cream (35% fat) for instant snow-white makhan",
            "impact": "Keeps the core texture balanced with minimal flavor shift."
          },
          {
            "ingredient": "Ice-cold water & 5–6 ice cubes",
            "swap": "Adjust seasoning or dairy fat to taste",
            "impact": "Works cleanly for dietary or pantry needs."
          }
        ]
      },
      "storageAndReheating": {
        "heading": "Storage & Serving Notes",
        "fridgeDays": "2–3 days refrigerated",
        "freezerDays": "Not recommended (best fresh)",
        "storageNotes": "Store plain white makhan submerged in cold water in the fridge for up to 4 days; add mishri crystals right before serving.",
        "reheatingSteps": [
          "Bring refrigerated portions gently toward room temperature or warm over low heat only when appropriate.",
          "Add fresh garnish (herbs, tulsi, or crunch) right before serving."
        ]
      },
      "servingSuggestions": {
      "heading": "Best Ways to Serve",
      "items": [
            {
                  "pairing": "Dhaniya Panjiri & Panchamrit",
                  "why": "Completes the sacred Janmashtami bhog thali."
            },
            {
                  "pairing": "Hot Tandoori or Whole-Wheat Roti",
                  "why": "Plain leftover white makhan melts beautifully over everyday flatbreads."
            },
            {
                  "pairing": "Fresh Tulsi Leaves & Saffron",
                  "why": "Traditional aromatic garnish that elevates purity and flavor."
            }
      ]
    },
      "troubleshooting": {
        "heading": "Quick Troubleshooting",
        "columns": [
          "Problem",
          "Cause",
          "Fix"
        ],
        "rows": [
          {
            "problem": "Texture feels off or uneven",
            "cause": "Temperature too high or rushed mixing",
            "fix": "Use low heat and follow the exact step order."
          },
          {
            "problem": "Flavor tastes flat",
            "cause": "Stale spices or missing finishing garnish",
            "fix": "Use fresh aromatics and add finishing garnish right before serving."
          },
          {
            "problem": "Lacks crispness or smoothness",
            "cause": "Incorrect moisture or resting time",
            "fix": "Measure liquid carefully and allow proper cooling/resting."
          },
          {
            "problem": "Stickiness or clumping",
            "cause": "Mixed while still hot or under-stirred",
            "fix": "Cool completely when instructed and stir continuously."
          },
          {
            "problem": "Burnt or bitter notes",
            "cause": "Pan too hot during roasting/frying",
            "fix": "Drop to lowest flame and use a heavy-bottomed vessel."
          }
        ]
      }
    },
    "hi": {
      "eyebrow": "व्यावहारिक रसोई गाइड",
      "intro": "माखन मिश्री रेसिपी (जन्माष्टमी स्पेशल ताज़ा सफेद मक्खन भोग) को पहली ही बार में परफेक्ट बनाने के लिए आज़माए हुए टिप्स, विकल्प और स्टोरेज जानकारी।",
      "commonMistakes": {
        "heading": "3 आम गलतियाँ जो न करें",
        "items": [
          {
            "mistake": "मिक्सी को लगातार न चलाएं, गर्माहट से मक्खन पिघल सकता है।",
            "fix": "कटोरे को पहले 10 मिनट फ्रीजर में ठंडा करने से मक्खन दोगुनी तेज़ी से निकलता है।"
          },
          {
            "mistake": "गर्मियों में बर्फ का पानी और कड़ाके की ठंड में सामान्य पानी इस्तेमाल करें।",
            "fix": "बची हुई छाछ को फेंके नहीं, इससे स्वादिष्ट कढ़ी या नरम रोटी का आटा गूंथ सकते हैं।"
          },
          {
            "mistake": "मिश्री ठीक भोग लगाने से पहले डालें ताकि वह मक्खन में घुले नहीं।",
            "fix": "मिश्री को पाउडर बनाने के बजाय छोटे दानों के रूप में डालें, मक्खन के साथ इसका क्रंच बहुत अच्छा लगता है।"
          }
        ]
      },
      "substitutions": {
        "heading": "स्मार्ट सामग्री विकल्प",
        "items": [
          {
            "ingredient": "ठंडी ताज़ी मलाई या हेवी क्रीम",
            "swap": "उपलब्धता के अनुसार ताज़ा घरेलू विकल्प लें",
            "impact": "स्वाद और बनावट संतुलित बनी रहती है।"
          },
          {
            "ingredient": "बर्फ का ठंडा पानी और 5–6 बर्फ के टुकड़े",
            "swap": "स्वादानुसार मात्रा समायोजित करें",
            "impact": "घर की सामग्री से भी बढ़िया परिणाम मिलता है।"
          }
        ]
      },
      "storageAndReheating": {
        "heading": "स्टोरेज और परोसने के नियम",
        "fridgeDays": "2–3 दिन फ्रिज में",
        "freezerDays": "फ्रीज़र में रखने की सलाह नहीं",
        "storageNotes": "साफ एयरटाइट डिब्बे में रखें और परोसने से ठीक पहले ताज़ा गार्निश डालें।",
        "reheatingSteps": [
          "जरूरत होने पर बिल्कुल धीमी आंच पर हल्का गर्म करें या कमरे के तापमान पर लाएं।",
          "तुलसी, हरा धनिया या कुरकुरी सामग्री सबसे आखिर में डालें।"
        ]
      },
      "servingSuggestions": {
      "heading": "परोसने के बेहतरीन तरीके",
      "items": [
            {
                  "pairing": "धनिया पंजीरी और पंचामृत",
                  "why": "जन्माष्टमी की संपूर्ण पूजा थाली का अनिवार्य हिस्सा।"
            },
            {
                  "pairing": "गरम रोटी या पराठा",
                  "why": "बचे हुए सादे सफेद मक्खन को रोज़ के खाने में लगाने से स्वाद दोगुना होता है।"
            },
            {
                  "pairing": "ताज़े तुलसी दल और केसर",
                  "why": "पारंपरिक सुगंध और पावनता के लिए सबसे उत्तम गार्निश।"
            }
      ]
    },
      "troubleshooting": {
        "heading": "तुरंत समाधान गाइड",
        "columns": [
          "समस्या",
          "कारण",
          "समाधान"
        ],
        "rows": [
          {
            "problem": "बनावट सही न बनना",
            "cause": "तेज़ आंच या जल्दबाज़ी",
            "fix": "धीमी आंच और सही क्रम का पालन करें।"
          },
          {
            "problem": "स्वाद फीका लगना",
            "cause": "पुराने मसाले या गार्निश की कमी",
            "fix": "ताज़े मसाले और अंतिम गार्निश का उपयोग करें।"
          },
          {
            "problem": "नमी या चिपचिपापन",
            "cause": "पानी का गलत माप",
            "fix": "नाप सटीक रखें और ठंडा होने का समय दें।"
          },
          {
            "problem": "गांठें पड़ना",
            "cause": "गर्म में मिलाना या कम चलाना",
            "fix": "लगातार चलाएं और निर्देशानुसार ठंडा करें।"
          },
          {
            "problem": "जलने या कड़वेपन का स्वाद",
            "cause": "भूनते समय तेज़ आंच",
            "fix": "भारी बर्तन और सबसे धीमी आंच का प्रयोग करें।"
          }
        ]
      }
    }
  },
  'rajasthani-churma-ladoo': {
    "en": {
      "eyebrow": "Practical Kitchen Guide",
      "intro": "Tested tips, smart swaps, storage notes, and quick fixes for Rajasthani Churma Ladoo Recipe (Atta Jaggery Ghee Ladoo) so it turns out right on your very first try.",
      "commonMistakes": {
        "heading": "3 Common Mistakes to Avoid",
        "items": [
          {
            "mistake": "Do not make thick balls—they stay raw inside.",
            "fix": "Keeping the dough stiff and pressing thin muthiyas ensures they fry crisp all the way to the center."
          },
          {
            "mistake": "Cool muthiyas completely before grinding so the crumbs stay dry.",
            "fix": "Slow frying on low flame gives the wheat flour that rich nutty roasted flavor."
          },
          {
            "mistake": "Shape ladoos while the mixture is comfortably warm.",
            "fix": "Never boil the jaggery—boiling makes the churma ladoos rock-hard once cooled."
          }
        ]
      },
      "substitutions": {
        "heading": "Smart Ingredient Swaps",
        "items": [
          {
            "ingredient": "Coarse whole wheat flour / mota atta",
            "swap": "If coarse wheat flour (mota atta) is not available, mix 1",
            "impact": "Keeps the core texture balanced with minimal flavor shift."
          },
          {
            "ingredient": "Fine semolina / sooji",
            "swap": "Adjust seasoning or dairy fat to taste",
            "impact": "Works cleanly for dietary or pantry needs."
          }
        ]
      },
      "storageAndReheating": {
        "heading": "Storage & Serving Notes",
        "fridgeDays": "2–3 days refrigerated",
        "freezerDays": "Not recommended (best fresh)",
        "storageNotes": "Keeps fresh in an airtight steel container at room temperature for up to 15 days.",
        "reheatingSteps": [
          "Bring refrigerated portions gently toward room temperature or warm over low heat only when appropriate.",
          "Add fresh garnish (herbs, tulsi, or crunch) right before serving."
        ]
      },
      "servingSuggestions": {
      "heading": "Best Ways to Serve",
      "items": [
            {
                  "pairing": "Rajasthani Panchmel Dal & Baati",
                  "why": "Iconic trio where sweet ghee ladoos balance spicy garlic-tempered dal."
            },
            {
                  "pairing": "Warm Saffron Milk",
                  "why": "Makes a comforting festive dessert after a light dinner."
            },
            {
                  "pairing": "Dry-Roasted Cashews & Pistachios",
                  "why": "Adds extra festive crunch on Ganesh Chaturthi platters."
            }
      ]
    },
      "troubleshooting": {
        "heading": "Quick Troubleshooting",
        "columns": [
          "Problem",
          "Cause",
          "Fix"
        ],
        "rows": [
          {
            "problem": "Texture feels off or uneven",
            "cause": "Temperature too high or rushed mixing",
            "fix": "Use low heat and follow the exact step order."
          },
          {
            "problem": "Flavor tastes flat",
            "cause": "Stale spices or missing finishing garnish",
            "fix": "Use fresh aromatics and add finishing garnish right before serving."
          },
          {
            "problem": "Lacks crispness or smoothness",
            "cause": "Incorrect moisture or resting time",
            "fix": "Measure liquid carefully and allow proper cooling/resting."
          },
          {
            "problem": "Stickiness or clumping",
            "cause": "Mixed while still hot or under-stirred",
            "fix": "Cool completely when instructed and stir continuously."
          },
          {
            "problem": "Burnt or bitter notes",
            "cause": "Pan too hot during roasting/frying",
            "fix": "Drop to lowest flame and use a heavy-bottomed vessel."
          }
        ]
      }
    },
    "hi": {
      "eyebrow": "व्यावहारिक रसोई गाइड",
      "intro": "राजस्थानी चूरमा लड्डू रेसिपी (गुड़ और देसी घी के लड्डू) को पहली ही बार में परफेक्ट बनाने के लिए आज़माए हुए टिप्स, विकल्प और स्टोरेज जानकारी।",
      "commonMistakes": {
        "heading": "3 आम गलतियाँ जो न करें",
        "items": [
          {
            "mistake": "मोटी लोई न बनाएं, वरना अंदर से कच्ची रह सकती है।",
            "fix": "आटा सख्त रखने और पतली मुठिया बनाने से वे अंदर तक अच्छी तरह सिकती हैं।"
          },
          {
            "mistake": "पीसने से पहले मुठिया को पूरी तरह ठंडा होने दें।",
            "fix": "धीमी आंच पर तलने से आटे में सोंधी भुनी हुई मिठास और खुशबू आती है।"
          },
          {
            "mistake": "मिश्रण के गुनगुने रहते ही लड्डू बांध लें।",
            "fix": "गुड़ को कभी उबालें नहीं, वरना ठंडा होने पर लड्डू पत्थर जैसे सख्त हो जाएंगे।"
          }
        ]
      },
      "substitutions": {
        "heading": "स्मार्ट सामग्री विकल्प",
        "items": [
          {
            "ingredient": "दरदरा गेहूं का आटा",
            "swap": "उपलब्धता के अनुसार ताज़ा घरेलू विकल्प लें",
            "impact": "स्वाद और बनावट संतुलित बनी रहती है।"
          },
          {
            "ingredient": "बारीक सूजी",
            "swap": "स्वादानुसार मात्रा समायोजित करें",
            "impact": "घर की सामग्री से भी बढ़िया परिणाम मिलता है।"
          }
        ]
      },
      "storageAndReheating": {
        "heading": "स्टोरेज और परोसने के नियम",
        "fridgeDays": "2–3 दिन फ्रिज में",
        "freezerDays": "फ्रीज़र में रखने की सलाह नहीं",
        "storageNotes": "साफ एयरटाइट डिब्बे में रखें और परोसने से ठीक पहले ताज़ा गार्निश डालें।",
        "reheatingSteps": [
          "जरूरत होने पर बिल्कुल धीमी आंच पर हल्का गर्म करें या कमरे के तापमान पर लाएं।",
          "तुलसी, हरा धनिया या कुरकुरी सामग्री सबसे आखिर में डालें।"
        ]
      },
      "servingSuggestions": {
      "heading": "परोसने के बेहतरीन तरीके",
      "items": [
            {
                  "pairing": "राजस्थानी पंचमेल दाल और बाटी",
                  "why": "मसालेदार दाल-बाटी के साथ मीठे घी के चूरमा लड्डू पारंपरिक संगत हैं।"
            },
            {
                  "pairing": "गुनगुना केसरिया दूध",
                  "why": "रात के खाने के बाद या त्योहार पर परोसने के लिए स्वादिष्ट मेल।"
            },
            {
                  "pairing": "भुने काजू और पिस्ता",
                  "why": "गणेश चतुर्थी के भोग की थाली में शाही सजावट के लिए।"
            }
      ]
    },
      "troubleshooting": {
        "heading": "तुरंत समाधान गाइड",
        "columns": [
          "समस्या",
          "कारण",
          "समाधान"
        ],
        "rows": [
          {
            "problem": "बनावट सही न बनना",
            "cause": "तेज़ आंच या जल्दबाज़ी",
            "fix": "धीमी आंच और सही क्रम का पालन करें।"
          },
          {
            "problem": "स्वाद फीका लगना",
            "cause": "पुराने मसाले या गार्निश की कमी",
            "fix": "ताज़े मसाले और अंतिम गार्निश का उपयोग करें।"
          },
          {
            "problem": "नमी या चिपचिपापन",
            "cause": "पानी का गलत माप",
            "fix": "नाप सटीक रखें और ठंडा होने का समय दें।"
          },
          {
            "problem": "गांठें पड़ना",
            "cause": "गर्म में मिलाना या कम चलाना",
            "fix": "लगातार चलाएं और निर्देशानुसार ठंडा करें।"
          },
          {
            "problem": "जलने या कड़वेपन का स्वाद",
            "cause": "भूनते समय तेज़ आंच",
            "fix": "भारी बर्तन और सबसे धीमी आंच का प्रयोग करें।"
          }
        ]
      }
    }
  },
  'bihari-thekua-recipe': {
    "en": {
      "eyebrow": "Practical Kitchen Guide",
      "intro": "Tested tips, smart swaps, storage notes, and quick fixes for Bihari Thekua Recipe (Crispy Chhath Puja Jaggery Cookies) so it turns out right on your very first try.",
      "commonMistakes": {
        "heading": "3 Common Mistakes to Avoid",
        "items": [
          {
            "mistake": "Strain the jaggery syrup to remove any natural impurities.",
            "fix": "The fist-clump test (mutthi bandhna) guarantees crisp, khasta thekuas."
          },
          {
            "mistake": "Avoid making the discs too thin or they turn hard.",
            "fix": "Do not use all the jaggery water if the dough binds early—the stiffer the mix, the crisper the cookie."
          },
          {
            "mistake": "Never fry on high heat—jaggery browns rapidly on the outside while leaving the center doughy.",
            "fix": "Thekuas feel slightly soft straight out of the oil—they turn biscuit-crisp as they cool!"
          }
        ]
      },
      "substitutions": {
        "heading": "Smart Ingredient Swaps",
        "items": [
          {
            "ingredient": "Whole wheat flour / atta",
            "swap": "No wooden thekua mould (saancha)? Press the dough rounds with the back of a fork, a slotted ladle, or a clean new comb to create classic leaf-and-rib patterns",
            "impact": "Keeps the core texture balanced with minimal flavor shift."
          },
          {
            "ingredient": "Organic jaggery, grated",
            "swap": "Adjust seasoning or dairy fat to taste",
            "impact": "Works cleanly for dietary or pantry needs."
          }
        ]
      },
      "storageAndReheating": {
        "heading": "Storage & Serving Notes",
        "fridgeDays": "2–3 days refrigerated",
        "freezerDays": "Not recommended (best fresh)",
        "storageNotes": "Cool completely on a wire rack and store in an airtight tin for up to 3–4 weeks.",
        "reheatingSteps": [
          "Bring refrigerated portions gently toward room temperature or warm over low heat only when appropriate.",
          "Add fresh garnish (herbs, tulsi, or crunch) right before serving."
        ]
      },
      "servingSuggestions": {
      "heading": "Best Ways to Serve",
      "items": [
            {
                  "pairing": "Hot Evening Masala Chai",
                  "why": "Fennel-scented crisp cookies dip and pair wonderfully with tea."
            },
            {
                  "pairing": "Chhath Puja Fruit & Soop Platter",
                  "why": "Traditional prasad served alongside seasonal fruits and sugarcane."
            },
            {
                  "pairing": "Glass of Warm Milk",
                  "why": "Wholesome, refined-sugar-free snack for kids and travel."
            }
      ]
    },
      "troubleshooting": {
        "heading": "Quick Troubleshooting",
        "columns": [
          "Problem",
          "Cause",
          "Fix"
        ],
        "rows": [
          {
            "problem": "Texture feels off or uneven",
            "cause": "Temperature too high or rushed mixing",
            "fix": "Use low heat and follow the exact step order."
          },
          {
            "problem": "Flavor tastes flat",
            "cause": "Stale spices or missing finishing garnish",
            "fix": "Use fresh aromatics and add finishing garnish right before serving."
          },
          {
            "problem": "Lacks crispness or smoothness",
            "cause": "Incorrect moisture or resting time",
            "fix": "Measure liquid carefully and allow proper cooling/resting."
          },
          {
            "problem": "Stickiness or clumping",
            "cause": "Mixed while still hot or under-stirred",
            "fix": "Cool completely when instructed and stir continuously."
          },
          {
            "problem": "Burnt or bitter notes",
            "cause": "Pan too hot during roasting/frying",
            "fix": "Drop to lowest flame and use a heavy-bottomed vessel."
          }
        ]
      }
    },
    "hi": {
      "eyebrow": "व्यावहारिक रसोई गाइड",
      "intro": "बिहारी ठेकुआ रेसिपी (छठ पूजा स्पेशल खस्ता गुड़ के ठेकुआ) को पहली ही बार में परफेक्ट बनाने के लिए आज़माए हुए टिप्स, विकल्प और स्टोरेज जानकारी।",
      "commonMistakes": {
        "heading": "3 आम गलतियाँ जो न करें",
        "items": [
          {
            "mistake": "गुड़ का पानी हमेशा छानकर इस्तेमाल करें ताकि कंकड़ या रेत न रहे।",
            "fix": "आटे की मुट्ठी बंधना इस बात की निशानी है कि ठेकुआ एकदम खस्ता बनेगा।"
          },
          {
            "mistake": "ठेकुआ बहुत पतला न दबाएं वरना वह कड़ा हो सकता है।",
            "fix": "सारा गुड़ पानी एक साथ न डालें; आटा जितना सख्त व दरदरा रहेगा, ठेकुआ उतना ही खस्ता बनेगा।"
          },
          {
            "mistake": "तेज़ आंच पर न तलें, वरना गुड़ बाहर से तुरंत काला पड़ जाएगा और अंदर से कच्चा रहेगा।",
            "fix": "गर्म तेल से निकलते समय ठेकुआ हल्के नरम लगते हैं, ठंडा होते ही वे बिस्किट जैसे खस्ता हो जाते हैं।"
          }
        ]
      },
      "substitutions": {
        "heading": "स्मार्ट सामग्री विकल्प",
        "items": [
          {
            "ingredient": "गेहूं का आटा",
            "swap": "उपलब्धता के अनुसार ताज़ा घरेलू विकल्प लें",
            "impact": "स्वाद और बनावट संतुलित बनी रहती है।"
          },
          {
            "ingredient": "कद्दूकस किया गुड़",
            "swap": "स्वादानुसार मात्रा समायोजित करें",
            "impact": "घर की सामग्री से भी बढ़िया परिणाम मिलता है।"
          }
        ]
      },
      "storageAndReheating": {
        "heading": "स्टोरेज और परोसने के नियम",
        "fridgeDays": "2–3 दिन फ्रिज में",
        "freezerDays": "फ्रीज़र में रखने की सलाह नहीं",
        "storageNotes": "साफ एयरटाइट डिब्बे में रखें और परोसने से ठीक पहले ताज़ा गार्निश डालें।",
        "reheatingSteps": [
          "जरूरत होने पर बिल्कुल धीमी आंच पर हल्का गर्म करें या कमरे के तापमान पर लाएं।",
          "तुलसी, हरा धनिया या कुरकुरी सामग्री सबसे आखिर में डालें।"
        ]
      },
      "servingSuggestions": {
      "heading": "परोसने के बेहतरीन तरीके",
      "items": [
            {
                  "pairing": "शाम की गरम मसाला चाय",
                  "why": "सौंफ की खुशबू वाले खस्ता ठेकुआ चाय के साथ बिस्किट से भी बेहतर लगते हैं।"
            },
            {
                  "pairing": "छठ पूजा का सूप व फलाहार",
                  "why": "मौसमी फलों और गन्ने के साथ पारंपरिक रूप से परोसा जाने वाला प्रसाद।"
            },
            {
                  "pairing": "गुनगुना दूध",
                  "why": "सफर और बच्चों के लिए बिना रिफाइंड चीनी का पौष्टिक स्नैक।"
            }
      ]
    },
      "troubleshooting": {
        "heading": "तुरंत समाधान गाइड",
        "columns": [
          "समस्या",
          "कारण",
          "समाधान"
        ],
        "rows": [
          {
            "problem": "बनावट सही न बनना",
            "cause": "तेज़ आंच या जल्दबाज़ी",
            "fix": "धीमी आंच और सही क्रम का पालन करें।"
          },
          {
            "problem": "स्वाद फीका लगना",
            "cause": "पुराने मसाले या गार्निश की कमी",
            "fix": "ताज़े मसाले और अंतिम गार्निश का उपयोग करें।"
          },
          {
            "problem": "नमी या चिपचिपापन",
            "cause": "पानी का गलत माप",
            "fix": "नाप सटीक रखें और ठंडा होने का समय दें।"
          },
          {
            "problem": "गांठें पड़ना",
            "cause": "गर्म में मिलाना या कम चलाना",
            "fix": "लगातार चलाएं और निर्देशानुसार ठंडा करें।"
          },
          {
            "problem": "जलने या कड़वेपन का स्वाद",
            "cause": "भूनते समय तेज़ आंच",
            "fix": "भारी बर्तन और सबसे धीमी आंच का प्रयोग करें।"
          }
        ]
      }
    }
  },

  "gajar-ka-halwa-recipe": {
      "en": {
          "eyebrow": "Practical Kitchen Guide",
          "intro": "Essential tips for grain, natural khoya reduction, sugar timing, and storage so your winter Gajar Ka Halwa rivals classic sweet shops.",
          "commonMistakes": {
              "heading": "3 Common Mistakes & Fixes",
              "items": [
                  {
                      "mistake": "Adding sugar together with milk",
                      "fix": "Reduce milk completely first; adding sugar early toughens carrot fibers and prevents caramel sheen."
                  },
                  {
                      "mistake": "Grating carrots on the finest blade",
                      "fix": "Use the medium-coarse grater holes so finished halwa retains a rich, chewy halwai texture."
                  },
                  {
                      "mistake": "Simmering on very high flame unattended",
                      "fix": "Use medium-low heat and scrape the pot bottom every 3 minutes to stop milk solids from scorching."
                  }
              ]
          },
          "substitutions": {
              "heading": "Smart Ingredient Swaps",
              "items": [
                  {
                      "ingredient": "Full-cream milk",
                      "swap": "500 ml milk + 150 g fresh khoya",
                      "impact": "Cuts milk-reduction simmering time almost in half while keeping rich dairy body."
                  },
                  {
                      "ingredient": "White sugar",
                      "swap": "Grated organic jaggery (gur)",
                      "impact": "Turn flame off before stirring in jaggery so the milk solids never curdle."
                  },
                  {
                      "ingredient": "Red Delhi carrots",
                      "swap": "Sweet orange carrots",
                      "impact": "Use slightly less sugar (120 g) and simmer 5 mins longer for deep golden color."
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "Storage & Reheating",
              "fridgeDays": "5–6 days in airtight container",
              "freezerDays": "Up to 1 month in freezer-safe box",
              "storageNotes": "Cool completely to room temperature before sealing so condensation does not dilute the ghee gloss.",
              "reheatingSteps": [
                  "Place desired portion in a heavy pan over low flame with 1 tsp desi ghee or 1 tbsp warm milk.",
                  "Stir gently for 3–4 minutes until heated through and glossy; microwave in 30-second bursts if in a hurry."
              ]
          },
          "servingSuggestions": {
              "heading": "Best Serving Pairings",
              "items": [
                  {
                      "pairing": "Vanilla Ice Cream Scoop",
                      "why": "Warm spiced halwa melting into chilled vanilla cream is a classic wedding-buffet favorite."
                  },
                  {
                      "pairing": "Fresh Malai or Rabri",
                      "why": "Unsweetened chilled rabri balances the caramelized sweetness beautifully."
                  },
                  {
                      "pairing": "Roasted Pistachios & Silver Vark",
                      "why": "Adds festive crunch and royal presentation for Diwali or winter guests."
                  }
              ]
          },
          "troubleshooting": {
              "heading": "Quick Troubleshooting",
              "columns": [
                  "Problem",
                  "Cause",
                  "Fix"
              ],
              "rows": [
                  {
                      "problem": "Halwa looks watery after adding sugar",
                      "cause": "Sugar draws moisture out of carrots",
                      "fix": "Cook uncovered on medium heat 6–8 minutes until moisture dries and ghee glistens."
                  },
                  {
                      "problem": "Carrots feel tough or rubbery",
                      "cause": "Sugar added before carrots softened in milk",
                      "fix": "Add 1/4 cup warm milk and simmer covered for 5 minutes to tenderize."
                  },
                  {
                      "problem": "Mushy paste-like texture",
                      "cause": "Carrots grated too finely or cooked in pressure cooker",
                      "fix": "Bhuno uncovered with 1 tbsp ghee to evaporate excess water and firm texture."
                  },
                  {
                      "problem": "Faint burnt smell at bottom",
                      "cause": "Milk solids stuck under high heat",
                      "fix": "Stop scraping bottom; transfer unburnt top layer to a clean kadhai and finish."
                  },
                  {
                      "problem": "Lacks sweet-shop shine",
                      "cause": "Not enough ghee during final bhunai",
                      "fix": "Stir in 1 tbsp melted desi ghee at the very end for instant gloss and aroma."
                  }
              ]
          }
      },
      "hi": {
          "eyebrow": "रसोई की उपयोगी गाइड",
          "intro": "सही दाना, बिना खोया गाढ़ापन, चीनी डालने का सही समय और स्टोर करने के आसान तरीके।",
          "commonMistakes": {
              "heading": "3 आम गलतियाँ और सुधार",
              "items": [
                  {
                      "mistake": "दूध और चीनी एक साथ डाल देना",
                      "fix": "पहले दूध को पूरी तरह सूखने दें, तभी चीनी डालें वरना गाजर के लच्छे सख्त रह जाते हैं।"
                  },
                  {
                      "mistake": "गाजर को बहुत बारीक कद्दूकस करना",
                      "fix": "मध्यम-मोटे ग्रेटर का उपयोग करें ताकि हलवा हलवाई जैसा दानेदार बने, लेई न बने।"
                  },
                  {
                      "mistake": "तेज़ आंच पर बिना चलाए छोड़ना",
                      "fix": "धीमी-मध्यम आंच रखें और हर 3 मिनट में तले से चलाएं ताकि दूध जले नहीं।"
                  }
              ]
          },
          "substitutions": {
              "heading": "सामग्री के आसान विकल्प",
              "items": [
                  {
                      "ingredient": "750 मिली दूध",
                      "swap": "400 मिली दूध + 150 ग्राम ताज़ा खोया",
                      "impact": "पकने का समय आधा हो जाता है और स्वाद उतना ही शाही रहता है।"
                  },
                  {
                      "ingredient": "सफेद चीनी",
                      "swap": "कसा हुआ गुड़",
                      "impact": "आंच बंद करके गुड़ मिलाएं ताकि दूध के दाने फटें नहीं।"
                  },
                  {
                      "ingredient": "लाल देसी गाजर",
                      "swap": "नारंगी गाजर",
                      "impact": "चीनी 2 चम्मच कम रखें और 5 मिनट अधिक भूनें।"
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "स्टोरेज और गर्म करने की विधि",
              "fridgeDays": "फ्रिज में 5 से 6 दिन",
              "freezerDays": "फ्रीज़र में 1 महीना",
              "storageNotes": "पूरी तरह ठंडा होने पर ही एयरटाइट डिब्बे में रखें ताकि भाप का पानी न बने।",
              "reheatingSteps": [
                  "पैन में 1 छोटा चम्मच देसी घी या 1 बड़ा चम्मच दूध डालकर धीमी आंच पर 3–4 मिनट गर्म करें।",
                  "माइक्रोवेव में 30-30 सेकंड के अंतराल में चलाकर भी गर्म कर सकते हैं।"
              ]
          },
          "servingSuggestions": {
              "heading": "परोसने के बेहतरीन तरीके",
              "items": [
                  {
                      "pairing": "वनीला आइसक्रीम",
                      "why": "गरमा-गरम हलवे के साथ ठंडी आइसक्रीम शादी-दावत जैसा मज़ा देती है।"
                  },
                  {
                      "pairing": "ताज़ी मलाई या रबड़ी",
                      "why": "हल्की मीठी रबड़ी हलवे की मिठास को संतुलित करती है।"
                  },
                  {
                      "pairing": "भुने पिस्ता और काजू",
                      "why": "हर कटोरी को कुरकुरा स्वाद और शाही लुक देते हैं।"
                  }
              ]
          },
          "troubleshooting": {
              "heading": "त्वरित समाधान तालिका",
              "columns": [
                  "समस्या",
                  "कारण",
                  "समाधान"
              ],
              "rows": [
                  {
                      "problem": "चीनी के बाद हलवा पतला लग रहा है",
                      "cause": "चीनी पिघलकर पानी छोड़ती है",
                      "fix": "मध्यम आंच पर बिना ढके 7–8 मिनट घी चमकने तक भूनें।"
                  },
                  {
                      "problem": "गाजर के लच्छे कड़े रह गए",
                      "cause": "दूध सूखने से पहले चीनी डाल दी गई",
                      "fix": "1/4 कप गरम दूध डालकर ढककर 5 मिनट धीमे पकाएं।"
                  },
                  {
                      "problem": "हलवा बहुत चिपचिपा या लेई जैसा बना",
                      "cause": "गाजर बहुत बारीक घिसी गई थी",
                      "fix": "1 बड़ा चम्मच घी डालकर खुली आंच पर अच्छी तरह सुखाएं।"
                  },
                  {
                      "problem": "तले से हल्की जलने की गंध",
                      "cause": "दूध नीचे बैठ गया",
                      "fix": "नीचे खुरचें नहीं, ऊपर का साफ हलवा दूसरे पैन में निकाल लें।"
                  },
                  {
                      "problem": "चमक और खुशबू कम लग रही है",
                      "cause": "अंत में भुनाई व घी कम रह गया",
                      "fix": "आखिर में 1 बड़ा चम्मच शुद्ध घी डालकर 2 मिनट भून लें।"
                  }
              ]
          }
      }
  },

  "sarson-ka-saag-makki-roti": {
      "en": {
          "eyebrow": "Practical Kitchen Guide",
          "intro": "Master the ratio of three winter greens, silky aalan thickening, and crack-free Makki Ki Roti on a standard kitchen tawa.",
          "commonMistakes": {
              "heading": "3 Common Mistakes & Fixes",
              "items": [
                  {
                      "mistake": "Using only mustard greens without palak or bathua",
                      "fix": "Always blend 2 parts sarson with 1 part palak and bathua to remove bitterness and add smoothness."
                  },
                  {
                      "mistake": "Kneading makki flour with cold tap water",
                      "fix": "Use hot water so cornmeal starches gelatinize and bind into pliable, crack-free rotis."
                  },
                  {
                      "mistake": "Pureeing greens totally smooth in a high-speed mixer",
                      "fix": "Pulse briefly 2–3 times or mash by hand with a madhani for rustic dhaba grain."
                  }
              ]
          },
          "substitutions": {
              "heading": "Smart Ingredient Swaps",
              "items": [
                  {
                      "ingredient": "Fresh bathua leaves",
                      "swap": "Radish greens (mooli patta) or extra palak",
                      "impact": "Keeps the triple-green earthy sharpness with year-round availability."
                  },
                  {
                      "ingredient": "White homemade butter (makhan)",
                      "swap": "Salted table butter + 1 tsp desi ghee",
                      "impact": "Provides creamy richness; reduce salt in tadka slightly."
                  },
                  {
                      "ingredient": "Pure makki roti",
                      "swap": "3 parts makki + 1 part wheat atta",
                      "impact": "Makes rolling easy for beginners while holding corn flavor."
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "Storage & Reheating",
              "fridgeDays": "4–5 days (saag without tadka lasts longest)",
              "freezerDays": "Up to 1 month (boiled base)",
              "storageNotes": "Store untempered saag base in airtight glass jars and temper only each day’s portion fresh in ghee.",
              "reheatingSteps": [
                  "Warm 2 tbsp desi ghee in a pan with fresh chopped garlic, onion, and red chili.",
                  "Stir in chilled saag with 2 tbsp hot water and simmer 4–5 minutes until bubbling."
              ]
          },
          "servingSuggestions": {
              "heading": "Best Serving Pairings",
              "items": [
                  {
                      "pairing": "Jaggery (Gur) & Salted Chaas",
                      "why": "Sweet gur cuts mustard bitterness and aides winter digestion after ghee-rich saag."
                  },
                  {
                      "pairing": "Pickled Red Onions & Green Chilies",
                      "why": "Crisp acidity brightens every rich bite of saag and roti."
                  },
                  {
                      "pairing": "Sizzling Garlic Red Chili Tadka",
                      "why": "Poured straight onto each serving bowl for dramatic smoky aroma."
                  }
              ]
          },
          "troubleshooting": {
              "heading": "Quick Troubleshooting",
              "columns": [
                  "Problem",
                  "Cause",
                  "Fix"
              ],
              "rows": [
                  {
                      "problem": "Saag tastes slightly bitter",
                      "cause": "Old sarson leaves or missing palak/aalan",
                      "fix": "Stir in 1 tsp sugar or tiny pinch of jaggery plus 1 tbsp white butter."
                  },
                  {
                      "problem": "Water separates from greens",
                      "cause": "Raw makki atta not simmered long enough",
                      "fix": "Mix 1 tbsp makki atta in warm water and simmer saag 8 minutes more."
                  },
                  {
                      "problem": "Makki roti tears while lifting",
                      "cause": "Dough too dry or rolled on dry board",
                      "fix": "Press between two damp parchment/cloth sheets and flip onto tawa directly."
                  },
                  {
                      "problem": "Roti tastes dry and crumbly",
                      "cause": "Cooked too long on low flame without ghee",
                      "fix": "Keep dough moist and brush both sides generously with ghee on tawa."
                  },
                  {
                      "problem": "Stems remain stringy",
                      "cause": "Tough outer peel left on thick sarson stalks",
                      "fix": "Pulse 3 seconds briefly with immersion blender and simmer 5 minutes."
                  }
              ]
          }
      },
      "hi": {
          "eyebrow": "रसोई की उपयोगी गाइड",
          "intro": "सरसों, पालक और बथुआ का सही अनुपात, मखमली आलन और बिना फटे मक्की की रोटी बनाने के आसान नुस्खे।",
          "commonMistakes": {
              "heading": "3 आम गलतियाँ और सुधार",
              "items": [
                  {
                      "mistake": "केवल सरसों का साग पकाना",
                      "fix": "सरसों में पालक और बथुआ ज़रूर मिलाएं, इससे कड़वाहट खत्म होती है और मखमली स्वाद आता है।"
                  },
                  {
                      "mistake": "ठंडे पानी से मक्की का आटा गूंथना",
                      "fix": "खौलते गुनगुने पानी से गूंथें ताकि आटा बंधे और रोटी किनारों से टूटे नहीं।"
                  },
                  {
                      "mistake": "मिक्सी में पूरा बारीक पीस देना",
                      "fix": "मथनी से घोंटें या मिक्सी सिर्फ 2 सेकंड पल्स पर चलाएं ताकि हल्का दाना बना रहे।"
                  }
              ]
          },
          "substitutions": {
              "heading": "सामग्री के आसान विकल्प",
              "items": [
                  {
                      "ingredient": "ताज़ा बथुआ",
                      "swap": "नरम मूली के पत्ते या थोड़ा अधिक पालक",
                      "impact": "साग में सर्दियों का पारंपरिक देसी स्वाद बरकरार रहता है।"
                  },
                  {
                      "ingredient": "सफेद मक्खन",
                      "swap": "पीला मक्खन + 1 चम्मच देसी घी",
                      "impact": "स्वाद बढ़िया रहता है, बस तड़के में नमक थोड़ा कम डालें।"
                  },
                  {
                      "ingredient": "सादा मक्की आटा",
                      "swap": "3 कप मक्की + 1/2 कप गेहूं आटा",
                      "impact": "शुरुआत करने वालों के लिए रोटी बेलना बहुत आसान हो जाता है।"
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "स्टोरेज और गर्म करने की विधि",
              "fridgeDays": "फ्रिज में 4 से 5 दिन",
              "freezerDays": "फ्रीज़र में 1 महीना (बिना तड़के के)",
              "storageNotes": "बिना तड़के वाला उबला साग एयरटाइट जार में रखें और हर बार ताज़ा तड़का लगाएं।",
              "reheatingSteps": [
                  "पैन में 2 बड़े चम्मच घी, लहसुन व प्याज भूनें और ठंडा साग डालें।",
                  "2 चम्मच गरम पानी मिलाकर 4–5 मिनट धीमे उबालें।"
              ]
          },
          "servingSuggestions": {
              "heading": "परोसने के बेहतरीन तरीके",
              "items": [
                  {
                      "pairing": "गुड़ और मसाला छाछ",
                      "why": "गुड़ साग के स्वाद को निखारता है और पाचन में मदद करता है।"
                  },
                  {
                      "pairing": "सिरके वाला प्याज व हरी मिर्च",
                      "why": "कुरकुरा खट्टापन घी-मक्खन के स्वाद को संतुलित करता है।"
                  },
                  {
                      "pairing": "ऊपर से लाल मिर्च का तड़का",
                      "why": "हर प्लेट पर ढाबे जैसा ज़ायका और सुगंध लाता है।"
                  }
              ]
          },
          "troubleshooting": {
              "heading": "त्वरित समाधान तालिका",
              "columns": [
                  "समस्या",
                  "कारण",
                  "समाधान"
              ],
              "rows": [
                  {
                      "problem": "साग में हल्का कड़वापन है",
                      "cause": "पत्ते पके हुए थे या पालक कम था",
                      "fix": "1/2 छोटा चम्मच गुड़ व 1 बड़ा चम्मच सफेद मक्खन मिलाएं।"
                  },
                  {
                      "problem": "पानी और साग अलग दिख रहे हैं",
                      "cause": "आलन कम पका या आटा कम था",
                      "fix": "1 बड़ा चम्मच मक्की आटा घोलकर 8 मिनट धीमे पकाएं।"
                  },
                  {
                      "problem": "मक्की की रोटी तवे पर डालते वक्त टूटी",
                      "cause": "आटा ठंडा या सूखा गूंथा था",
                      "fix": "गीले कपड़े या बटर पेपर पर बेलकर सीधे हाथ से तवे पर पलटें।"
                  },
                  {
                      "problem": "रोटी सूखी व कड़ी हो गई",
                      "cause": "बहुत कम घी व ज़्यादा देर सूखी सिकाई",
                      "fix": "मध्यम आंच पर पकाएं और दोनों तरफ भरपूर घी लगाएं।"
                  },
                  {
                      "problem": "साग में रेशे महसूस हो रहे हैं",
                      "cause": "डंठल ठीक से नहीं छिले थे",
                      "fix": "हैंड ब्लेंडर से 3 सेकंड हल्का घुमाकर 5 मिनट उबालें।"
                  }
              ]
          }
      }
  },

  "til-gud-ladoo-recipe": {
      "en": {
          "eyebrow": "Practical Kitchen Guide",
          "intro": "Get the exact sesame-to-jaggery ratio and soft-ball syrup check so your Makar Sankranti Til Ladoos stay soft to bite.",
          "commonMistakes": {
              "heading": "3 Common Mistakes & Fixes",
              "items": [
                  {
                      "mistake": "Roasting sesame on high heat until brown",
                      "fix": "Roast strictly on low flame 5–6 mins until puffed and lightly ivory, or seeds turn bitter."
                  },
                  {
                      "mistake": "Boiling jaggery until brittle crack stage",
                      "fix": "Turn stove off right at frothy soft-ball stage so ladoos stay soft to chew."
                  },
                  {
                      "mistake": "Letting mix cool completely before shaping",
                      "fix": "Shape while warm using lightly water-moistened palms; warm pan 15 sec if batch stiffens."
                  }
              ]
          },
          "substitutions": {
              "heading": "Smart Ingredient Swaps",
              "items": [
                  {
                      "ingredient": "Crushed peanuts",
                      "swap": "Roasted cashews or almonds",
                      "impact": "Adds rich festive nuttiness and crunch."
                  },
                  {
                      "ingredient": "White sesame seeds",
                      "swap": "Half white + half black sesame",
                      "impact": "Deeper earthy flavor prized in UP/Bihar winter recipes."
                  },
                  {
                      "ingredient": "Cardamom powder",
                      "swap": "1/4 tsp dry ginger powder (sonth)",
                      "impact": "Extra winter warmth and classic Punjabi/Rajasthani aroma."
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "Storage & Freshness",
              "fridgeDays": "Not needed (keeps well outside)",
              "freezerDays": "Up to 2 months sealed",
              "storageNotes": "Never pack warm; cool 30 minutes on a plate before transferring to a dry steel or glass jar.",
              "reheatingSteps": [
                  "Serve straight at room temperature; no reheating required.",
                  "If winter cold firms them slightly, leave near kitchen stove warmth 5 mins before serving."
              ]
          },
          "servingSuggestions": {
              "heading": "Best Serving Pairings",
              "items": [
                  {
                      "pairing": "Hot Masala Chai",
                      "why": "Toasted sesame and spiced ginger chai make an unbeatable January afternoon snack."
                  },
                  {
                      "pairing": "Makar Sankranti Festive Platter",
                      "why": "Serve alongside moong dal khichdi and peanut chikki for traditional Uttarayan feasts."
                  },
                  {
                      "pairing": "Warm Milk at Night",
                      "why": "Traditional winter calcium-and-iron bedtime energy boost."
                  }
              ]
          },
          "troubleshooting": {
              "heading": "Quick Troubleshooting",
              "columns": [
                  "Problem",
                  "Cause",
                  "Fix"
              ],
              "rows": [
                  {
                      "problem": "Ladoos are too hard to bite",
                      "cause": "Jaggery cooked too long into hard candy stage",
                      "fix": "Break and pulse lightly in mixer with 1 tbsp warm ghee to form soft ladoos or eat as gajak."
                  },
                  {
                      "problem": "Sesame mix will not stick",
                      "cause": "Too little jaggery or mixture cooled down",
                      "fix": "Warm gently 15 sec with 1 tbsp melted jaggery and bind immediately."
                  },
                  {
                      "problem": "Bitter aftertaste",
                      "cause": "Til roasted too dark",
                      "fix": "Always cool roasted til immediately on a flat plate off hot kadhai."
                  },
                  {
                      "problem": "Palms burning while rolling",
                      "cause": "Rolled immediately off boiling heat",
                      "fix": "Wait 60 seconds and dip fingertips lightly in cool water before rolling each ladoo."
                  },
                  {
                      "problem": "Ladoos flatten on plate",
                      "cause": "Shaped while syrup was still too hot and runny",
                      "fix": "Re-roll once lightly after 2 minutes as they begin setting."
                  }
              ]
          }
      },
      "hi": {
          "eyebrow": "रसोई की उपयोगी गाइड",
          "intro": "सही तिल-गुड़ अनुपात, नरम चाशनी जांच और बिना हाथ जलाए फटाफट लड्डू बांधने का तरीका।",
          "commonMistakes": {
              "heading": "3 आम गलतियाँ और सुधार",
              "items": [
                  {
                      "mistake": "तिल को तेज़ आंच पर लाल भूनना",
                      "fix": "धीमी आंच पर सिर्फ 5–6 मिनट चटकने व फूलने तक भूनें वरना कड़वापन आएगा।"
                  },
                  {
                      "mistake": "गुड़ को बहुत ज़्यादा उबाल देना",
                      "fix": "पिघलते ही झाग आने पर नरम गोली जांचें और तुरंत आंच बंद करें।"
                  },
                  {
                      "mistake": "ठंडा होने का इंतजार करना",
                      "fix": "हल्का गुनगुना रहते ही हाथों में थोड़ा पानी लगाकर झटपट लड्डू बांधें।"
                  }
              ]
          },
          "substitutions": {
              "heading": "सामग्री के आसान विकल्प",
              "items": [
                  {
                      "ingredient": "भुनी मूंगफली",
                      "swap": "कटे भुने बादाम या काजू",
                      "impact": "शाही स्वाद और कुरकुरापन मिलता है।"
                  },
                  {
                      "ingredient": "सफेद तिल",
                      "swap": "आधा सफेद + आधा काला तिल",
                      "impact": "पारंपरिक सोंधा स्वाद और अधिक आयरन।"
                  },
                  {
                      "ingredient": "इलायची पाउडर",
                      "swap": "1/4 छोटा चम्मच सोंठ पाउडर",
                      "impact": "सर्दियों के लिए शरीर को अतिरिक्त गर्माहट देता है।"
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "स्टोरेज व ताज़गी",
              "fridgeDays": "फ्रिज की ज़रूरत नहीं",
              "freezerDays": "2 महीने (सील डिब्बे में)",
              "storageNotes": "लड्डुओं को 30 मिनट प्लेट में पूरी तरह ठंडा होने दें, फिर सूखे डिब्बे में भरें।",
              "reheatingSteps": [
                  "सामान्य तापमान पर ही परोसें; गर्म करने की ज़रूरत नहीं होती।",
                  "यदि ठंड से हल्के सख्त लगें तो 10 मिनट गुनगुनी रसोई में रखें।"
              ]
          },
          "servingSuggestions": {
              "heading": "परोसने के बेहतरीन तरीके",
              "items": [
                  {
                      "pairing": "गरमा-गरम मसाला चाय",
                      "why": "जनवरी की शाम में चाय और तिल के लड्डू सबसे बेहतरीन जोड़ी हैं।"
                  },
                  {
                      "pairing": "मकर संक्रांति खिचड़ी थाली",
                      "why": "सकराती खिचड़ी और मूंगफली चिक्की के साथ पारंपरिक भोग।"
                  },
                  {
                      "pairing": "सर्दियों में गुनगुना दूध",
                      "why": "कैल्शियम व आयरन से भरपूर सुबह-शाम का पौष्टिक स्नैक।"
                  }
              ]
          },
          "troubleshooting": {
              "heading": "त्वरित समाधान तालिका",
              "columns": [
                  "समस्या",
                  "कारण",
                  "समाधान"
              ],
              "rows": [
                  {
                      "problem": "लड्डू पत्थर जैसे सख्त हो गए",
                      "cause": "गुड़ ज़्यादा पककर कड़क हो गया",
                      "fix": "हल्का तोड़कर 1 चम्मच घी संग नरम कर लें या गजक की तरह खाएं।"
                  },
                  {
                      "problem": "मिश्रण बिखर रहा है, बंध नहीं रहा",
                      "cause": "मिश्रण ठंडा हो गया या गुड़ कम था",
                      "fix": "15 सेकंड धीमे गर्म करें या 1 बड़ा चम्मच पिघला गुड़ मिलाएं।"
                  },
                  {
                      "problem": "हल्का कड़वा स्वाद",
                      "cause": "तिल ज़्यादा भुन गए",
                      "fix": "अगली बार चटकते ही गरम कढ़ाई से तुरंत थाली में निकालें।"
                  },
                  {
                      "problem": "हाथ बहुत जल रहे हैं",
                      "cause": "बिल्कुल गरम मिश्रण छू लिया",
                      "fix": "60 सेकंड रुकें और उंगलियों पर हल्का ठंडा पानी लगाएं।"
                  },
                  {
                      "problem": "लड्डू गोल नहीं टिकते, चपटे होते हैं",
                      "cause": "चाशनी अभी बहुत पतली गर्म थी",
                      "fix": "2 मिनट बाद हल्का ठंडा होने पर दोबारा हाथ से गोल कर दें।"
                  }
              ]
          }
      }
  },

  "kadai-paneer-recipe": {
      "en": {
          "eyebrow": "Practical Kitchen Guide",
          "intro": "Three fast kitchen principles for smoky kadai aroma, crunchy bell peppers, and soft paneer every time.",
          "commonMistakes": {
              "heading": "3 Common Mistakes & Fixes",
              "items": [
                  {
                      "mistake": "Using store-bought fine coriander powder",
                      "fix": "Dry-toast whole dhania seeds and pound coarsely so citrusy spice oils burst in hot butter."
                  },
                  {
                      "mistake": "Simmering capsicum from start with tomatoes",
                      "fix": "Flash-sear veggies separately on high heat and fold in only for the final 2 minutes."
                  },
                  {
                      "mistake": "Over-frying paneer until rubbery",
                      "fix": "Toss paneer in hot oil/butter just 2 mins until golden edges appear, then remove immediately."
                  }
              ]
          },
          "substitutions": {
              "heading": "Smart Ingredient Swaps",
              "items": [
                  {
                      "ingredient": "Fresh paneer",
                      "swap": "Firm pressed tofu (extra-firm)",
                      "impact": "Vegan-friendly protein swap that sears cleanly with crisp edges."
                  },
                  {
                      "ingredient": "Green capsicum",
                      "swap": "Mixed red, yellow & green bell peppers",
                      "impact": "Adds colorful restaurant presentation and subtle sweetness."
                  },
                  {
                      "ingredient": "Semi-dry gravy",
                      "swap": "Add 1/2 cup extra hot water + 2 tbsp cream",
                      "impact": "Converts semi-dry kadai style into rich gravy for jeera rice."
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "Storage & Reheating",
              "fridgeDays": "2–3 days refrigerated",
              "freezerDays": "Not recommended (capsicum softens)",
              "storageNotes": "Store in a sealed glass box; paneer absorbs moisture overnight so keep 2 tbsp water handy when warming.",
              "reheatingSteps": [
                  "Warm in a wide pan over medium-low heat with 2 tbsp water for 3–4 minutes.",
                  "Finish with a small dot of butter and pinch of fresh kasuri methi."
              ]
          },
          "servingSuggestions": {
              "heading": "Best Serving Pairings",
              "items": [
                  {
                      "pairing": "Tawa Garlic Butter Naan",
                      "why": "Soft blistered flatbreads scoop up chunky tomato-pepper masala effortlessly."
                  },
                  {
                      "pairing": "Fluffy Jeera Rice & Boondi Raita",
                      "why": "Cooling yogurt raita balances bold crushed pepper and chili heat."
                  },
                  {
                      "pairing": "Pickled Onion Rings (Sirka Pyaz)",
                      "why": "Crisp vinegar tang lifts rich butter flavors immediately."
                  }
              ]
          },
          "troubleshooting": {
              "heading": "Quick Troubleshooting",
              "columns": [
                  "Problem",
                  "Cause",
                  "Fix"
              ],
              "rows": [
                  {
                      "problem": "Capsicum went mushy and brownish",
                      "cause": "Simmered too long in covered pan",
                      "fix": "Always sear separately uncovered and add in last 2 minutes."
                  },
                  {
                      "problem": "Gravy tastes sour/raw",
                      "cause": "Tomato puree not cooked until oil separated",
                      "fix": "Simmer tomato base 3–4 more minutes with 1/4 tsp sugar to round acidity."
                  },
                  {
                      "problem": "Lacks restaurant aroma",
                      "cause": "Skipped whole roasted coriander or kasuri methi",
                      "fix": "Crush 1 tsp roasted coriander + 1 tsp toasted kasuri methi over hot dish."
                  },
                  {
                      "problem": "Paneer broke into crumbles",
                      "cause": "Vigorous stirring on boil",
                      "fix": "Fold paneer gently with a silicone spatula from bottom edges."
                  },
                  {
                      "problem": "Too spicy for kids",
                      "cause": "Hot red chilies ground with seeds",
                      "fix": "Deseed Kashmiri chilies before roasting or swirl in 2 tbsp fresh cream."
                  }
              ]
          }
      },
      "hi": {
          "eyebrow": "रसोई की उपयोगी गाइड",
          "intro": "ताज़ा कढ़ाई मसाला, कुरकुरी शिमला मिर्च और नरम पनीर बनाने की आसान ट्रिक्स।",
          "commonMistakes": {
              "heading": "3 आम गलतियाँ और सुधार",
              "items": [
                  {
                      "mistake": "सादा पिसा धनिया पाउडर डालना",
                      "fix": "साबुत धनिया व लाल मिर्च भूनकर दरदरा कूटें, यही असली कढ़ाई स्वाद देता है।"
                  },
                  {
                      "mistake": "शिमला मिर्च को टमाटर के साथ शुरू में पकाना",
                      "fix": "शिमला मिर्च अलग तेज़ आंच पर भूनें और आखिरी 2 मिनट में ही मिलाएं।"
                  },
                  {
                      "mistake": "पनीर को बहुत देर तक तलना",
                      "fix": "सिर्फ 2 मिनट हल्का सुनहरा होने तक भूनें वरना पनीर रबर जैसा हो जाता है।"
                  }
              ]
          },
          "substitutions": {
              "heading": "सामग्री के आसान विकल्प",
              "items": [
                  {
                      "ingredient": "पनीर",
                      "swap": "फर्म टोफू",
                      "impact": "वीगन और हाई-प्रोटीन विकल्प जो आसानी से सुनहरा भुनता है।"
                  },
                  {
                      "ingredient": "हरी शिमला मिर्च",
                      "swap": "लाल, पीली और हरी शिमला मिर्च",
                      "impact": "डिश और रंगीन व रेस्टोरेंट जैसी बनती है।"
                  },
                  {
                      "ingredient": "सेमी-ड्राई ग्रेवी",
                      "swap": "1/2 कप गरम पानी + 2 चम्मच क्रीम",
                      "impact": "चावल के साथ परोसने के लिए हल्की गाढ़ी ग्रेवी बन जाती है।"
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "स्टोरेज व रीहीटिंग",
              "fridgeDays": "फ्रिज में 2–3 दिन",
              "freezerDays": "फ्रीज़ न करें (शिमला मिर्च नरम हो जाती है)",
              "storageNotes": "एयरटाइट डिब्बे में रखें; रात भर में पनीर ग्रेवी सोख लेता है इसलिए गर्म करते वक्त थोड़ा पानी डालें।",
              "reheatingSteps": [
                  "पैन में 2 बड़े चम्मच पानी डालकर धीमी आंच पर 3–4 मिनट गर्म करें।",
                  "ऊपर से थोड़ा मक्खन व कसूरी मेथी छिड़कें।"
              ]
          },
          "servingSuggestions": {
              "heading": "परोसने के बेहतरीन तरीके",
              "items": [
                  {
                      "pairing": "तवा गार्लिक बटर नान",
                      "why": "ताज़ा भुने मसाले वाली सेमी-ग्रेवी के साथ सबसे बेहतरीन जोड़ी।"
                  },
                  {
                      "pairing": "जीरा राइस और बूंदी रायता",
                      "why": "ठंडा रायता कढ़ाई मसाले के तीखेपन को संतुलित करता है।"
                  },
                  {
                      "pairing": "सिरके वाला प्याज",
                      "why": "होटल जैसा खट्टा-मीठा क्रंच हर बाइट में स्वाद बढ़ाता है।"
                  }
              ]
          },
          "troubleshooting": {
              "heading": "त्वरित समाधान तालिका",
              "columns": [
                  "समस्या",
                  "कारण",
                  "समाधान"
              ],
              "rows": [
                  {
                      "problem": "शिमला मिर्च गलकर नरम हो गई",
                      "cause": "ढककर देर तक पकाया गया",
                      "fix": "हमेशा तेज़ खुली आंच पर अलग भूनकर अंत में मिलाएं।"
                  },
                  {
                      "problem": "ग्रेवी में खट्टापन लग रहा है",
                      "cause": "टमाटर ठीक से नहीं भुने",
                      "fix": "तेल छूटने तक 3–4 मिनट और भूनें और 1/4 चम्मच चीनी डालें।"
                  },
                  {
                      "problem": "होटल जैसी खुशबू नहीं आ रही",
                      "cause": "ताज़ा कुटा धनिया या कसूरी मेथी कम है",
                      "fix": "अंत में भुनी कसूरी मेथी व ताज़ा कढ़ाई मसाला छिड़कें।"
                  },
                  {
                      "problem": "पनीर के टुकड़े टूट गए",
                      "cause": "बहुत तेज़ी से चम्मच चलाया गया",
                      "fix": "किनारों से हल्के हाथ से पलटें।"
                  },
                  {
                      "problem": "बच्चों के लिए तीखा ज़्यादा है",
                      "cause": "तीखी लाल मिर्च के बीज साथ कुट गए",
                      "fix": "बीज हटाकर कश्मीरी मिर्च लें या 2 चम्मच ताज़ी मलाई मिलाएं।"
                  }
              ]
          }
      }
  },

  "indian-masala-chai-recipe": {
      "en": {
          "eyebrow": "Practical Kitchen Guide",
          "intro": "Simple rules for copper color, zero curdling, and aromatic tapri froth in 12 minutes.",
          "commonMistakes": {
              "heading": "3 Common Mistakes & Fixes",
              "items": [
                  {
                      "mistake": "Boiling milk, water, ginger, and tea leaves all at once",
                      "fix": "Boil spices in water first, brew leaves briefly, then simmer milk last for clean aroma and zero splitting."
                  },
                  {
                      "mistake": "Adding too many whole spices (cloves/black pepper)",
                      "fix": "Stick to 3 cardamoms, 2 cloves, and tiny cinnamon per 2 cups so spice heat stays soothing."
                  },
                  {
                      "mistake": "Letting boiled tea sit or reheating later",
                      "fix": "Strain and serve immediately; reheating turns tea bitter and dulls cardamom aroma."
                  }
              ]
          },
          "substitutions": {
              "heading": "Smart Ingredient Swaps",
              "items": [
                  {
                      "ingredient": "Fresh ginger",
                      "swap": "1/4 tsp dry ginger powder (sonth) + tulsi leaves",
                      "impact": "Soothing throat-warming winter herbal note."
                  },
                  {
                      "ingredient": "Whole dairy milk",
                      "swap": "Oat barista milk or rich soy milk",
                      "impact": "Add plant milk off high boil at end so it stays creamy without separating."
                  },
                  {
                      "ingredient": "Refined white sugar",
                      "swap": "Organic jaggery added off flame",
                      "impact": "Gives earthy caramel sweetness without curdling hot milk."
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "Serving & Freshness Rules",
              "fridgeDays": "Not recommended (always brew fresh)",
              "freezerDays": "Store homemade dry chai spice mix 2 months",
              "storageNotes": "Pre-toast cardamom, cloves, and cinnamon to grind a dry jar mix, then add fresh grated ginger daily.",
              "reheatingSteps": [
                  "Keep hot brewed chai inside an insulated steel thermos up to 2 hours.",
                  "Avoid boiling leftover milk tea in a microwave or pan."
              ]
          },
          "servingSuggestions": {
              "heading": "Best Serving Pairings",
              "items": [
                  {
                      "pairing": "Aloo Pyaaz Pakora or Samosa",
                      "why": "Classic monsoon & winter evening snack combo across India."
                  },
                  {
                      "pairing": "Toasted Bun Maska / Khari Biscuits",
                      "why": "Mumbai Irani cafe classic for dipping into frothy chai."
                  },
                  {
                      "pairing": "Til Gud Ladoo or Mathri",
                      "why": "Crisp savory or nutty-sweet contrast alongside hot spiced tea."
                  }
              ]
          },
          "troubleshooting": {
              "heading": "Quick Troubleshooting",
              "columns": [
                  "Problem",
                  "Cause",
                  "Fix"
              ],
              "rows": [
                  {
                      "problem": "Milk curdled when ginger was added",
                      "cause": "Raw ginger boiled directly in cold milk",
                      "fix": "Always boil ginger in water 3 minutes BEFORE pouring milk."
                  },
                  {
                      "problem": "Tea looks pale and watery",
                      "cause": "Too much water or weak leaf-tea ratio",
                      "fix": "Use 1:1 water-to-milk and simmer CTC leaves 90 sec before milk."
                  },
                  {
                      "problem": "Bitter astringent taste",
                      "cause": "Tea leaves boiled too long at high heat",
                      "fix": "Reduce total tea-leaf boiling time to 4–5 minutes total."
                  },
                  {
                      "problem": "Cannot taste spices",
                      "cause": "Whole pods added uncrushed",
                      "fix": "Split cardamom shells open and pound lightly so seeds infuse water."
                  },
                  {
                      "problem": "Chai boiled over stove",
                      "cause": "Milk foam ignored on high flame",
                      "fix": "Drop flame to low as soon as foam rises and ladle-aerate calmly."
                  }
              ]
          }
      },
      "hi": {
          "eyebrow": "रसोई की उपयोगी गाइड",
          "intro": "बिना दूध फटे कड़क रंग और झागदार टपरी मसाला चाय बनाने का सटीक तरीका।",
          "commonMistakes": {
              "heading": "3 आम गलतियाँ और सुधार",
              "items": [
                  {
                      "mistake": "पानी, दूध, पत्ती और अदरक सब एक साथ डाल देना",
                      "fix": "पहले पानी में अदरक-मसाले उबालें, फिर पत्ती और सबसे अंत में दूध डालें।"
                  },
                  {
                      "mistake": "लौंग या काली मिर्च ज़्यादा डाल देना",
                      "fix": "2 कप में सिर्फ 2 लौंग और 3 इलायची काफी हैं वरना स्वाद कड़वा व तीखा लगेगा।"
                  },
                  {
                      "mistake": "ठंडी चाय को बार-बार उबालकर पीना",
                      "fix": "चाय हमेशा ताज़ी बनाएं; दोबारा उबालने से पत्ती कसैली हो जाती है।"
                  }
              ]
          },
          "substitutions": {
              "heading": "सामग्री के आसान विकल्प",
              "items": [
                  {
                      "ingredient": "ताज़ा अदरक",
                      "swap": "1/4 छोटा चम्मच सोंठ पाउडर व तुलसी पत्ता",
                      "impact": "गले के लिए बेहद आरामदायक सर्दियों वाली चाय बनती है।"
                  },
                  {
                      "ingredient": "फुल-क्रीम दूध",
                      "swap": "गाढ़ा टोंड दूध या मिल्क पाउडर घोल",
                      "impact": "टोंड दूध हो तो पानी थोड़ा कम (150 मिली) रखें ताकि गाढ़ापन बना रहे।"
                  },
                  {
                      "ingredient": "सफेद चीनी",
                      "swap": "गुड़ (आंच बंद करने के बाद)",
                      "impact": "गुड़ से देसी मिठास मिलती है और दूध भी नहीं फटता।"
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "ताज़गी व रखरखाव",
              "fridgeDays": "ताज़ी पिएं (स्टोर न करें)",
              "freezerDays": "सूखा चाय मसाला 2 महीने डिब्बे में रखें",
              "storageNotes": "अदरक रोज़ ताज़ा कूटकर डालें और सूखे मसालों का पाउडर एयरटाइट डिब्बे में रख सकते हैं।",
              "reheatingSteps": [
                  "गर्म रखने के लिए छानी हुई चाय को थर्मस फ्लास्क में 2 घंटे तक रख सकते हैं।",
                  "बची हुई चाय को दोबारा गैस पर न खौलाएं।"
              ]
          },
          "servingSuggestions": {
              "heading": "परोसने के बेहतरीन तरीके",
              "items": [
                  {
                      "pairing": "गरमा-गरम समोसा या आलू-प्याज पकौड़ा",
                      "why": "बारिश व सर्दियों की शाम का सबसे प्रिय भारतीय नाश्ता।"
                  },
                  {
                      "pairing": "बटर बन मस्का या खारी बिस्किट",
                      "why": "झागदार चाय में डुबोकर खाने का ईरानी कैफे स्टाइल मज़ा।"
                  },
                  {
                      "pairing": "खस्ता मठरी या तिल के लड्डू",
                      "why": "हल्के नमकीन या गुड़ के स्वाद संग कड़क चाय बेहतरीन लगती है।"
                  }
              ]
          },
          "troubleshooting": {
              "heading": "त्वरित समाधान तालिका",
              "columns": [
                  "समस्या",
                  "कारण",
                  "समाधान"
              ],
              "rows": [
                  {
                      "problem": "चाय में दूध फट गया",
                      "cause": "कच्चे दूध के साथ अदरक उबाला गया",
                      "fix": "अदरक हमेशा पानी में 3 मिनट उबालने के बाद ही दूध डालें।"
                  },
                  {
                      "problem": "चाय फीकी व पानी जैसी लगी",
                      "cause": "पानी ज़्यादा या पत्ती कम थी",
                      "fix": "दूध व पानी बराबर रखें और दूध से पहले पत्ती 2 मिनट पकाएं।"
                  },
                  {
                      "problem": "चाय कड़वी लग रही है",
                      "cause": "पत्ती बहुत ज़्यादा देर उबल गई",
                      "fix": "दूध डालने के बाद धीमे सिर्फ 3 मिनट ही उबालें।"
                  },
                  {
                      "problem": "इलायची-दालचीनी की महक नहीं आई",
                      "cause": "साबुत दाने बिना कूटे डाले गए",
                      "fix": "इलायची को छिलके सहित हल्का दरदरा कूटकर उबलते पानी में डालें।"
                  },
                  {
                      "problem": "चाय उबलकर बाहर गिर गई",
                      "cause": "तेज़ आंच पर ध्यान हट गया",
                      "fix": "उफान आते ही आंच धीमी कर कड़छी से फेंटें।"
                  }
              ]
          }
      }
  },

  "garlic-butter-naan-tawa": {
      "en": {
          "eyebrow": "Practical Kitchen Guide",
          "intro": "Fix sticking issues, achieve airy tandoor bubbles, and keep tawa naans soft on any gas stove.",
          "commonMistakes": {
              "heading": "3 Common Mistakes & Fixes",
              "items": [
                  {
                      "mistake": "Using a non-stick coated tawa",
                      "fix": "Switch to a plain cast-iron or aluminum skillet so water-dampened dough bonds firmly."
                  },
                  {
                      "mistake": "Leaving dry dusting flour on underside",
                      "fix": "Brush away extra flour with your hand before wetting thoroughly with water."
                  },
                  {
                      "mistake": "Cooking on very low heat",
                      "fix": "Keep flame medium-high so steam expands quickly inside dough to form pillowy bubbles."
                  }
              ]
          },
          "substitutions": {
              "heading": "Smart Ingredient Swaps",
              "items": [
                  {
                      "ingredient": "100% all-purpose maida",
                      "swap": "50% maida + 50% whole-wheat atta",
                      "impact": "Heartier nutty flavor and higher fiber with minimal chewiness."
                  },
                  {
                      "ingredient": "Finely minced garlic",
                      "swap": "Kalonji (nigella seeds) + sesame seeds",
                      "impact": "Makes classic butter naan when cooking for garlic-free meals."
                  },
                  {
                      "ingredient": "Gas burner inversion",
                      "swap": "Broil 2 mins under hot oven grill",
                      "impact": "Works cleanly on induction cooktops using an oven broiler."
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "Storage & Reheating",
              "fridgeDays": "2 days wrapped airtight",
              "freezerDays": "1 month stacked with parchment",
              "storageNotes": "Brush lightly with melted butter before storing so surface never dries out.",
              "reheatingSteps": [
                  "Sprinkle 2 drops of water onto a hot pan and lay naan down.",
                  "Cover tightly with a lid for 20 seconds until steam restores pillowy softness."
              ]
          },
          "servingSuggestions": {
              "heading": "Best Serving Pairings",
              "items": [
                  {
                      "pairing": "Kadai Paneer or Paneer Butter Masala",
                      "why": "Smoky blistered garlic crust elevates rich spiced gravies."
                  },
                  {
                      "pairing": "Creamy Dal Makhani",
                      "why": "Classic North Indian dinner feast favorite."
                  },
                  {
                      "pairing": "Butter Chicken & Pickled Onions",
                      "why": "Restaurant-perfect pairing for weekend family dinners."
                  }
              ]
          },
          "troubleshooting": {
              "heading": "Quick Troubleshooting",
              "columns": [
                  "Problem",
                  "Cause",
                  "Fix"
              ],
              "rows": [
                  {
                      "problem": "Naan fell off upside-down tawa",
                      "cause": "Non-stick surface or dry underside",
                      "fix": "Use iron tawa, remove dusting flour, wet underside generously."
                  },
                  {
                      "problem": "Naan is stiff and chewy",
                      "cause": "Dough kneaded stiff or baked too slowly",
                      "fix": "Make dough softer with warm milk and cook quickly on medium-high flame."
                  },
                  {
                      "problem": "Garlic burnt black before dough browned",
                      "cause": "Garlic held too close to bare flame",
                      "fix": "Hold inverted tawa 3–4 inches above flame and keep moving continuously."
                  },
                  {
                      "problem": "No bubbles puffed up",
                      "cause": "Old baking powder or zero resting time",
                      "fix": "Check baking powder expiry and rest kneaded dough full 20–30 minutes."
                  },
                  {
                      "problem": "Bottom stayed raw/doughy",
                      "cause": "Tawa wasn’t hot enough before sticking",
                      "fix": "Pre-heat iron tawa nicely and wait full 45 seconds before inverting."
                  }
              ]
          }
      },
      "hi": {
          "eyebrow": "रसोई की उपयोगी गाइड",
          "intro": "लोहे के तवे पर बिना गिरे नान चिपकाने और तंदूरी फूलापन पाने की पूरी विधि।",
          "commonMistakes": {
              "heading": "3 आम गलतियाँ और सुधार",
              "items": [
                  {
                      "mistake": "नॉन-स्टिक तवे का इस्तेमाल करना",
                      "fix": "हमेशा सादा लोहे का तवा लें, तभी गीला नान उल्टा करने पर चिपका रहेगा।"
                  },
                  {
                      "mistake": "निचली सतह पर सूखा आटा छोड़े रखना",
                      "fix": "पानी लगाने से पहले हाथ से अतिरिक्त सूखा आटा झाड़ लें।"
                  },
                  {
                      "mistake": "बहुत धीमी आंच पर सेकना",
                      "fix": "मध्यम-तेज़ आंच रखें ताकि भाप से नान तुरंत फूले और नरम रहे।"
                  }
              ]
          },
          "substitutions": {
              "heading": "सामग्री के आसान विकल्प",
              "items": [
                  {
                      "ingredient": "100% मैदा",
                      "swap": "आधा मैदा + आधा गेहूं आटा",
                      "impact": "ज़्यादा पौष्टिक और घर के रोज़ाना खाने के लिए बढ़िया।"
                  },
                  {
                      "ingredient": "लहसुन",
                      "swap": "कलौंजी और सफेद तिल",
                      "impact": "बिना लहसुन वाला क्लासिक बटर नान तैयार होता है।"
                  },
                  {
                      "ingredient": "गैस फ्लेम",
                      "swap": "ओवन ग्रिल मोड (इंडक्शन के लिए)",
                      "impact": "अगर इंडक्शन है तो तवे के बाद ओवन में 2 मिनट ऊपर से सेक लें।"
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "स्टोरेज व रीहीटिंग",
              "fridgeDays": "फ्रिज में 2 दिन",
              "freezerDays": "फ्रीज़र में 1 महीना",
              "storageNotes": "हल्का मक्खन लगाकर एल्युमिनियम फॉयल या एयरटाइट बॉक्स में रखें।",
              "reheatingSteps": [
                  "गरम तवे पर 2 बूंद पानी छिड़ककर नान रखें।",
                  "ढक्कन से 20 सेकंड ढक दें ताकि भाप से तुरंत ताज़ा नरम हो जाए।"
              ]
          },
          "servingSuggestions": {
              "heading": "परोसने के बेहतरीन तरीके",
              "items": [
                  {
                      "pairing": "कढ़ाई पनीर या पनीर बटर मसाला",
                      "why": "ताज़ा मक्खन-लहसुन वाला नान ग्रेवी का स्वाद कई गुना बढ़ाता है।"
                  },
                  {
                      "pairing": "क्रीमी दाल मखनी",
                      "why": "परिवार की वीकेंड दावत की सबसे पसंदीदा जोड़ी।"
                  },
                  {
                      "pairing": "बटर चिकन और सिरका प्याज",
                      "why": "रेस्टोरेंट जैसा पूरा उत्तर भारतीय कॉम्बो।"
                  }
              ]
          },
          "troubleshooting": {
              "heading": "त्वरित समाधान तालिका",
              "columns": [
                  "समस्या",
                  "कारण",
                  "समाधान"
              ],
              "rows": [
                  {
                      "problem": "नान तवे से फिसल कर गिर गया",
                      "cause": "नॉन-स्टिक तवा या पानी कम था",
                      "fix": "लोहे के तवे पर सूखा आटा हटाकर पूरा गीला करके चिपकाएं।"
                  },
                  {
                      "problem": "नान ठंडा होते ही सख्त हो गया",
                      "cause": "आटा कड़ा था या धीमे ज़्यादा सुखाया",
                      "fix": "आटा नरम रखें और तेज़ आंच पर जल्दी सेकें।"
                  },
                  {
                      "problem": "लहसुन काला जल गया",
                      "cause": "आंच के बहुत करीब तवा रखा गया",
                      "fix": "तवे को आंच से 3–4 इंच ऊपर रखकर लगातार घुमाते रहें।"
                  },
                  {
                      "problem": "नान में बुलबुले नहीं उठे",
                      "cause": "बेकिंग पाउडर पुराना या आराम कम मिला",
                      "fix": "ताज़ा बेकिंग पाउडर लें और आटे को 25 मिनट ढककर रखें।"
                  },
                  {
                      "problem": "नीचे से कच्चा रह गया",
                      "cause": "तवा ठीक से गरम नहीं था",
                      "fix": "पहले गरम तवे पर पूरा 45 सेकंड पकाएं, फिर ही उल्टा करें।"
                  }
              ]
          }
      }
  },

  "soft-idli-coconut-chutney": {
      "en": {
          "eyebrow": "Practical Kitchen Guide",
          "intro": "Exact 4:1 ratio, cold-water grinding, winter fermentation hacks, and non-separating coconut chutney.",
          "commonMistakes": {
              "heading": "3 Common Mistakes & Fixes",
              "items": [
                  {
                      "mistake": "Stirring fermented batter hard before pouring",
                      "fix": "Gently scoop from the top without beating out airy fermentation bubbles."
                  },
                  {
                      "mistake": "Grinding rice too smooth like paste",
                      "fix": "Leave rice slightly gritty like fine sooji so idlis rise tall and spongy rather than gummy."
                  },
                  {
                      "mistake": "Steaming longer than 12 minutes",
                      "fix": "Stick to 10 minutes on medium-high boil; over-steaming toughens exterior."
                  }
              ]
          },
          "substitutions": {
              "heading": "Smart Ingredient Swaps",
              "items": [
                  {
                      "ingredient": "Parboiled idli rice",
                      "swap": "2 cups idli rava + 1 cup urad dal",
                      "impact": "Soak idli rava 30 mins, squeeze dry, and mix into frothy ground urad dal effortlessly."
                  },
                  {
                      "ingredient": "Fresh grated coconut",
                      "swap": "Thawed frozen coconut chunks",
                      "impact": "Use lukewarm water for grinding so natural milk releases smoothly."
                  },
                  {
                      "ingredient": "Natural 10-hour ferment",
                      "swap": "Instant Rava Idli with curd + Eno",
                      "impact": "Zero soaking needed when short on time."
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "Storage & Reheating",
              "fridgeDays": "Batter: 4–5 days; Steamed idlis: 3 days",
              "freezerDays": "Steamed idlis freeze well 1 month",
              "storageNotes": "Store un-salted batter if keeping beyond 3 days to prevent over-souring.",
              "reheatingSteps": [
                  "Re-steam chilled idlis for 2 minutes in a covered steamer or pan with 2 tbsp boiling water.",
                  "Or wrap in a damp paper towel and microwave 25 seconds until cloud-soft."
              ]
          },
          "servingSuggestions": {
              "heading": "Best Serving Pairings",
              "items": [
                  {
                      "pairing": "Homestyle Vegetable Sambar",
                      "why": "Tangy tamarind-toor dal sambar turns breakfast into a complete South Indian tiffin meal."
                  },
                  {
                      "pairing": "Spicy Kara (Tomato-Onion) Chutney",
                      "why": "Savory heat contrasts soothing white coconut chutney like Udupi hotels."
                  },
                  {
                      "pairing": "Gunpowder Podi & Ghee",
                      "why": "Sprinkled over mini idlis drizzled with warm ghee."
                  }
              ]
          },
          "troubleshooting": {
              "heading": "Quick Troubleshooting",
              "columns": [
                  "Problem",
                  "Cause",
                  "Fix"
              ],
              "rows": [
                  {
                      "problem": "Batter failed to rise overnight",
                      "cause": "Cold kitchen or dead iodized salt inhibition",
                      "fix": "Move to warm spot wrapped in blanket 4–6 hours; add 1/2 tsp baking soda only as last resort."
                  },
                  {
                      "problem": "Idlis turned hard and rubbery",
                      "cause": "Urad dal not whipped fluffy enough",
                      "fix": "Ensure blender doesn’t overheat and pass water-float test next batch."
                  },
                  {
                      "problem": "Idlis stuck to steel plates",
                      "cause": "Unmoulded piping hot straight off stove",
                      "fix": "Cool 2 minutes off heat and slide a water-dipped spoon edge underneath."
                  },
                  {
                      "problem": "Batter smells overly sour",
                      "cause": "Fermented too long in warm weather",
                      "fix": "Turn sour batter into crispy Onion Uttapam or Masala Dosa."
                  },
                  {
                      "problem": "Coconut chutney splits watery",
                      "cause": "Missing roasted chana dal binder",
                      "fix": "Blend 1–2 tbsp roasted dalia/chana dal directly into chutney."
                  }
              ]
          }
      },
      "hi": {
          "eyebrow": "रसोई की उपयोगी गाइड",
          "intro": "4:1 दाल-चावल अनुपात, ठंड में फर्मेंटेशन के आसान उपाय और होटल जैसी नारियल चटनी।",
          "commonMistakes": {
              "heading": "3 आम गलतियाँ और सुधार",
              "items": [
                  {
                      "mistake": "फर्मेंट बैटर को तेज़ी से फेंटना",
                      "fix": "ऊपर से हल्के हाथ से कड़छी भरें, हिलाने से झाग और हवा निकल जाती है।"
                  },
                  {
                      "mistake": "चावल को बिल्कुल चिकना पेस्ट पीस देना",
                      "fix": "चावल को हल्का सूजी जैसा दरदरा रखें तभी इडली स्पंजी व जालीदार बनती है।"
                  },
                  {
                      "mistake": "15–20 मिनट तक भाप में छोड़े रखना",
                      "fix": "सिर्फ 10 मिनट भाप दें वरना इडली कड़ी हो जाएगी।"
                  }
              ]
          },
          "substitutions": {
              "heading": "सामग्री के आसान विकल्प",
              "items": [
                  {
                      "ingredient": "इडली चावल",
                      "swap": "इडली रवा (सूजी)",
                      "impact": "30 मिनट भिगोकर निचोड़ लें और पिसी उड़द दाल में मिलाकर फर्मेंट करें।"
                  },
                  {
                      "ingredient": "ताज़ा नारियल",
                      "swap": "फ्रोज़न नारियल के टुकड़े",
                      "impact": "गुनगुने पानी संग पीसने से ताज़ा क्रीमी स्वाद मिलता है।"
                  },
                  {
                      "ingredient": "रात भर का फर्मेंट",
                      "swap": "इंस्टेंट रवा उत्तपम/इडली विधि",
                      "impact": "जल्दबाजी में दही व ईनो से तुरंत भी बना सकते हैं।"
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "स्टोरेज व रीहीटिंग",
              "fridgeDays": "बैटर: 4–5 दिन; बनी इडली: 3 दिन",
              "freezerDays": "पकी इडली 1 महीने तक फ्रीज़ करें",
              "storageNotes": "अगर बैटर कई दिन रखना हो तो बिना नमक डाले फ्रिज में रखें ताकि खट्टापन कम रहे।",
              "reheatingSteps": [
                  "ठंडी इडली को 2 बड़े चम्मच पानी वाले स्टीमर या कढ़ाई में 2 मिनट दोबारा भाप दें।",
                  "गीले सूती कपड़े या टिश्यू में लपेटकर 25 सेकंड माइक्रोवेव भी कर सकते हैं।"
              ]
          },
          "servingSuggestions": {
              "heading": "परोसने के बेहतरीन तरीके",
              "items": [
                  {
                      "pairing": "गरमा-गरम वेजिटेबल सांभर",
                      "why": "इडली को सांभर में डुबोकर खाने से पूरा दक्षिण भारतीय स्वाद मिलता है।"
                  },
                  {
                      "pairing": "तीखी लाल टमाटर-प्याज चटनी",
                      "why": "नारियल चटनी के साथ होटल जैसा दो-रंगी स्वाद।"
                  },
                  {
                      "pairing": "घी और इडली पोडी (गनपाउडर)",
                      "why": "गरम इडली पर देसी घी व मसाला पोडी टिफिन के लिए लाजवाब है।"
                  }
              ]
          },
          "troubleshooting": {
              "heading": "त्वरित समाधान तालिका",
              "columns": [
                  "समस्या",
                  "कारण",
                  "समाधान"
              ],
              "rows": [
                  {
                      "problem": "बैटर फूला नहीं",
                      "cause": "ठंडा मौसम या बहुत कम समय",
                      "fix": "गर्म तौलिए में लपेटकर 4–5 घंटे और रखें।"
                  },
                  {
                      "problem": "इडली कड़ी व चपटी बनी",
                      "cause": "उड़द दाल ठीक से झागदार नहीं पिसी",
                      "fix": "ठंडे पानी संग पीसें व पानी में बूंद तैरने का टेस्ट ज़रूर करें।"
                  },
                  {
                      "problem": "सांचे में इडली चिपक गई",
                      "cause": "तुरंत खोलते ही निकाला गया",
                      "fix": "गैस बंद करके 2 मिनट रुकें और गीले चम्मच से निकालें।"
                  },
                  {
                      "problem": "बैटर ज़्यादा खट्टा हो गया",
                      "cause": "गर्मी में अधिक देर फर्मेंट हुआ",
                      "fix": "उसी बैटर से कुरकुरा दोसा या प्याज उत्तपम बना लें।"
                  },
                  {
                      "problem": "नारियल चटनी से पानी अलग हुआ",
                      "cause": "भुनी चना दाल (दलिया) नहीं डाली",
                      "fix": "2 बड़े चम्मच भुनी चना दाल डालकर दोबारा चला लें।"
                  }
              ]
          }
      }
  },

  "tandoori-chicken-without-oven": {
      "en": {
          "eyebrow": "Practical Kitchen Guide",
          "intro": "Master moisture-free hung curd, covered pan juiciness, and real gas-flame tandoor char without an oven.",
          "commonMistakes": {
              "heading": "3 Common Mistakes & Fixes",
              "items": [
                  {
                      "mistake": "Using watery unstrained yogurt",
                      "fix": "Hang curd in muslin cloth 2 hours so thick chakka holds spices cleanly on the chicken."
                  },
                  {
                      "mistake": "Charring raw chicken on high flame first",
                      "fix": "Always cook through covered on medium-low skillet first, then finish 60 sec over direct flame."
                  },
                  {
                      "mistake": "Using chicken without deep slits",
                      "fix": "Cut 3 deep bone-length slashes so ginger-garlic and chili flavor penetrate deep inside."
                  }
              ]
          },
          "substitutions": {
              "heading": "Smart Ingredient Swaps",
              "items": [
                  {
                      "ingredient": "Gas flame char",
                      "swap": "Air fryer 200°C 15 mins OR oven 220°C 22 mins",
                      "impact": "Hands-free crisp edges for induction kitchens."
                  },
                  {
                      "ingredient": "Mustard oil",
                      "swap": "Smoked ghee or neutral oil + 1/4 tsp extra chili",
                      "impact": "Milder aroma while still coating masala nicely."
                  },
                  {
                      "ingredient": "Chicken leg quarters",
                      "swap": "Bone-in thighs or boneless tikka cubes",
                      "impact": "Reduce covered cook time to 8–10 mins for smaller pieces."
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "Storage & Reheating",
              "fridgeDays": "3 days cooked; 24 hrs raw marinated",
              "freezerDays": "Up to 2 months cooked or raw marinated",
              "storageNotes": "Never refreeze thawed raw meat; marinate fresh for best tenderness.",
              "reheatingSteps": [
                  "Warm on a lightly buttered hot pan covered for 3–4 minutes over low flame.",
                  "Never blast uncovered in microwave or edges dry out chewy."
              ]
          },
          "servingSuggestions": {
              "heading": "Best Serving Pairings",
              "items": [
                  {
                      "pairing": "Green Mint-Coriander Chutney",
                      "why": "Bright yogurt-mint heat cuts through rich smoky spices."
                  },
                  {
                      "pairing": "Lachedaar Masala Onion Rings & Lemon",
                      "why": "Essential dhaba finish squeezing fresh lime over hot buttered legs."
                  },
                  {
                      "pairing": "Garlic Butter Naan & Dal Makhani",
                      "why": "Complete North Indian restaurant feast spread at home."
                  }
              ]
          },
          "troubleshooting": {
              "heading": "Quick Troubleshooting",
              "columns": [
                  "Problem",
                  "Cause",
                  "Fix"
              ],
              "rows": [
                  {
                      "problem": "Meat still pinkish near bone",
                      "cause": "Covered pan stage skipped or too short",
                      "fix": "Cover skillet with 2 tbsp water and cook 5 more minutes on low heat."
                  },
                  {
                      "problem": "Marinade pooled into watery soup",
                      "cause": "Yogurt wasn’t hung/strained",
                      "fix": "Add 1 tbsp roasted besan into marinade next time to absorb moisture."
                  },
                  {
                      "problem": "Dry stringy meat",
                      "cause": "Cooked uncovered at high heat too long",
                      "fix": "Always roast covered first and baste generously with butter."
                  },
                  {
                      "problem": "Pale color",
                      "cause": "Regular spicy chili used instead of Kashmiri",
                      "fix": "Whisk Kashmiri chili into mustard oil before mixing into curd."
                  },
                  {
                      "problem": "Mild smoke missing",
                      "cause": "Skipped direct flame or coal dhungar",
                      "fix": "Hold pieces briefly over flame with tongs or apply 2-min charcoal dhungar."
                  }
              ]
          }
      },
      "hi": {
          "eyebrow": "रसोई की उपयोगी गाइड",
          "intro": "बिना पानी छोड़े गाढ़ा मैरिनेशन, अंदर तक जूसी सिकाई और तंदूरी स्मोकी चार पाने का तरीका।",
          "commonMistakes": {
              "heading": "3 आम गलतियाँ और सुधार",
              "items": [
                  {
                      "mistake": "पानी वाला पतला दही इस्तेमाल करना",
                      "fix": "दही को सूती कपड़े में 2 घंटे बांधकर हंग कर्ड बनाएं तभी मसाला चिपकेगा।"
                  },
                  {
                      "mistake": "कच्चे चिकन को सीधे तेज़ आंच पर जलाना",
                      "fix": "पहले ढककर तवे पर पूरा पकाएं, फिर अंत में 1 मिनट सीधी आंच पर चार करें।"
                  },
                  {
                      "mistake": "चिकन में गहरे कट न लगाना",
                      "fix": "हड्डी तक 3 गहरे कट लगाएं ताकि नमक-मसाला अंदर तक समा जाए।"
                  }
              ]
          },
          "substitutions": {
              "heading": "सामग्री के आसान विकल्प",
              "items": [
                  {
                      "ingredient": "गैस तवा",
                      "swap": "एयर फ्रायर (200°C पर 15–18 मिनट)",
                      "impact": "इंडक्शन रसोई में बिना झंझट कुरकुरा तंदूरी चिकन बनता है।"
                  },
                  {
                      "ingredient": "सरसों का तेल",
                      "swap": "देसी घी या रिफाइंड + 1/4 चम्मच कश्मीरी मिर्च",
                      "impact": "हल्का स्वाद पसंद करने वालों के लिए बढ़िया विकल्प।"
                  },
                  {
                      "ingredient": "लेग पीस",
                      "swap": "बोनलेस चिकन थाई पीस",
                      "impact": "तवे पर ढककर सिर्फ 8–10 मिनट पकाएं।"
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "स्टोरेज व रीहीटिंग",
              "fridgeDays": "पका चिकन फ्रिज में 3 दिन",
              "freezerDays": "फ्रीज़र में 2 महीने",
              "storageNotes": "अधिक जूसी स्वाद के लिए मैरिनेट किया कच्चा चिकन 24 घंटे के भीतर पका लें।",
              "reheatingSteps": [
                  "हल्के मक्खन वाले पैन में ढककर धीमी आंच पर 3–4 मिनट गरम करें।",
                  "माइक्रोवेव में बिना ढके गरम करने से चिकन सख्त हो जाता है।"
              ]
          },
          "servingSuggestions": {
              "heading": "परोसने के बेहतरीन तरीके",
              "items": [
                  {
                      "pairing": "दही वाली हरी पुदीना चटनी",
                      "why": "ताज़ी पुदीना चटनी और नींबू तंदूरी स्वाद को दोगुना निखारते हैं।"
                  },
                  {
                      "pairing": "लच्छा प्याज व नींबू के टुकड़े",
                      "why": "हर ढाबे की तरह परोसने से पहले चाट मसाला व नींबू छिड़कें।"
                  },
                  {
                      "pairing": "गार्लिक बटर नान व दाल मखनी",
                      "why": "मेहमानों के लिए शानदार पंजाबी डिनर थाली।"
                  }
              ]
          },
          "troubleshooting": {
              "heading": "त्वरित समाधान तालिका",
              "columns": [
                  "समस्या",
                  "कारण",
                  "समाधान"
              ],
              "rows": [
                  {
                      "problem": "हड्डी के पास से चिकन कच्चा है",
                      "cause": "ढककर पकाने का समय कम था",
                      "fix": "पैन में 2 चम्मच पानी डालकर ढककर 5 मिनट धीमे और पकाएं।"
                  },
                  {
                      "problem": "तवे पर मसाला पानी बनकर बह गया",
                      "cause": "दही पूरा निचोड़ा नहीं था",
                      "fix": "मैरिनेशन में 1 बड़ा चम्मच भुना बेसन मिला लें।"
                  },
                  {
                      "problem": "चिकन सूखा व रेशेदार लगा",
                      "cause": "बिना ढके तेज़ आंच पर देर तक पकाया",
                      "fix": "हमेशा ढककर पकाएं और बीच में मक्खन ब्रश करें।"
                  },
                  {
                      "problem": "लाल तंदूरी रंग नहीं आया",
                      "cause": "कश्मीरी मिर्च कम थी",
                      "fix": "सरसों तेल में कश्मीरी लाल मिर्च पहले फेंटें।"
                  },
                  {
                      "problem": "स्मोकी खुशबू नहीं आई",
                      "cause": "अंत में आंच या कोयले का धुआं नहीं दिया",
                      "fix": "चिमटे से गैस पर सेकें या 2 मिनट कोयले की धूंगार दें।"
                  }
              ]
          }
      }
  },

  "chawal-ki-kheer-recipe": {
      "en": {
          "eyebrow": "Practical Kitchen Guide",
          "intro": "Get foolproof rice-to-milk ratios, zero-scorch boiling, and chilled-or-hot serving perfection.",
          "commonMistakes": {
              "heading": "3 Common Mistakes & Fixes",
              "items": [
                  {
                      "mistake": "Using too much rice (1/2+ cup per liter)",
                      "fix": "Keep strictly 65–75 g rice per 1.25 liters milk so kheer stays creamy rather than pasty."
                  },
                  {
                      "mistake": "Adding sugar before rice grains are completely soft",
                      "fix": "Mash a grain between fingers first; sugar slows softening if added early."
                  },
                  {
                      "mistake": "Pouring milk into a bone-dry hot pot",
                      "fix": "Swirl 2 tbsp cold water inside the empty vessel first to stop milk proteins burning."
                  }
              ]
          },
          "substitutions": {
              "heading": "Smart Ingredient Swaps",
              "items": [
                  {
                      "ingredient": "White sugar",
                      "swap": "Grated organic jaggery (gur) added off flame",
                      "impact": "Makes Bengali Nolen Gur style winter kheer without curdling hot milk."
                  },
                  {
                      "ingredient": "Short-grain rice",
                      "swap": "Makhana or sago (sabudana)",
                      "impact": "Delicious Navratri vrat-fasting variation using the same reduced saffron milk."
                  },
                  {
                      "ingredient": "Regular whole milk",
                      "swap": "1 L milk + 100 g condensed milk",
                      "impact": "Shortcut festive creaminess; omit granulated sugar completely."
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "Storage & Reheating",
              "fridgeDays": "3–4 days covered",
              "freezerDays": "Not recommended (milk separates upon thawing)",
              "storageNotes": "Cover cleanly in glass bowls once cool; kheer tastes richer on day 2 once cardamom and saffron infuse overnight.",
              "reheatingSteps": [
                  "Stir in 2–4 tbsp milk to loosen chilled kheer to pouring consistency.",
                  "Warm gently on low flame 3 minutes without boiling furiously, or serve cold straight from fridge."
              ]
          },
          "servingSuggestions": {
              "heading": "Best Serving Pairings",
              "items": [
                  {
                      "pairing": "Hot Crisp Bedmi Poori & Aloo Sabzi",
                      "why": "Classic North Indian festival brunch balance of savory spice and chilled kheer."
                  },
                  {
                      "pairing": "Fresh Rose Petals & Silver Vark",
                      "why": "Turns humble rice pudding into royal Diwali/Eid prasad presentation."
                  },
                  {
                      "pairing": "Garam Mango Slices (Summer)",
                      "why": "Chilled cardamom kheer with sweet Alphonso mango is a nostalgic summer treat."
                  }
              ]
          },
          "troubleshooting": {
              "heading": "Quick Troubleshooting",
              "columns": [
                  "Problem",
                  "Cause",
                  "Fix"
              ],
              "rows": [
                  {
                      "problem": "Kheer turned solid/too thick overnight",
                      "cause": "Rice soaked up residual liquid",
                      "fix": "Whisk in 1/4 to 1/2 cup warm or cold milk smoothly before serving."
                  },
                  {
                      "problem": "Rice grains still feel crunchy in center",
                      "cause": "Sugar added early or simmered too short",
                      "fix": "Add 1/2 cup hot water/milk and simmer 10 more minutes on low heat."
                  },
                  {
                      "problem": "Milk burnt slightly at bottom",
                      "cause": "High flame without stirring",
                      "fix": "Stop stirring bottom; gently ladle unburnt kheer into a clean pot with 1 extra cardamom pod."
                  },
                  {
                      "problem": "Looks thin and watery",
                      "cause": "Uncrushed long rice or short simmer",
                      "fix": "Mash 2 tbsp cooked rice against pot wall and simmer 8 mins uncovered."
                  },
                  {
                      "problem": "Milk curdled when adding jaggery/raisins",
                      "cause": "Sourness reacted at boiling temperature",
                      "fix": "Always turn flame off and wait 3 mins before folding jaggery or sour raisins."
                  }
              ]
          }
      },
      "hi": {
          "eyebrow": "रसोई की उपयोगी गाइड",
          "intro": "बिना जले व बिना खोया के रबड़ी जैसी गाढ़ी चावल की खीर बनाने का पक्का फॉर्मूला।",
          "commonMistakes": {
              "heading": "3 आम गलतियाँ और सुधार",
              "items": [
                  {
                      "mistake": "दूध की तुलना में बहुत ज़्यादा चावल डाल देना",
                      "fix": "सवा लीटर दूध में सिर्फ 70–75 ग्राम चावल डालें तभी खीर मलाईदार बनेगी।"
                  },
                  {
                      "mistake": "चावल गलने से पहले ही चीनी डाल देना",
                      "fix": "चावल उंगली से मसलकर जांचें—पूरा गलने पर ही चीनी मिलाएं।"
                  },
                  {
                      "mistake": "सूखे गरम पतीले में सीधा दूध डालना",
                      "fix": "हमेशा पहले पतीले में 2 चम्मच ठंडा पानी घुमाएं ताकि दूध न लगे।"
                  }
              ]
          },
          "substitutions": {
              "heading": "सामग्री के आसान विकल्प",
              "items": [
                  {
                      "ingredient": "चीनी",
                      "swap": "कसा गुड़ (गैस बंद करके गुनगुने में)",
                      "impact": "सर्दियों की खास गुड़ वाली खीर बनती है और दूध फटता नहीं।"
                  },
                  {
                      "ingredient": "सादा दूध",
                      "swap": "1 लीटर दूध + 1/2 कप कंडेंस्ड मिल्क",
                      "impact": "जल्दबाज़ी में झटपट गाढ़ापन—तब अलग से चीनी न डालें।"
                  },
                  {
                      "ingredient": "चावल",
                      "swap": "भुने मखाने",
                      "impact": "व्रत उपवास के लिए मखाना खीर तैयार हो जाती है।"
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "स्टोरेज व रीहीटिंग",
              "fridgeDays": "फ्रिज में 3–4 दिन",
              "freezerDays": "फ्रीज़ न करें (दूध फट जाता है)",
              "storageNotes": "ठंडी होकर ढक्कन लगाकर रखें; अगले दिन केसर और इलायची का स्वाद और निखरता है।",
              "reheatingSteps": [
                  "गर्म करते समय 2–4 बड़े चम्मच दूध मिलाकर गाढ़ापन सही करें।",
                  "धीमी आंच पर 3 मिनट गर्म करें या फ्रिज से ठंडी ही परोसें।"
              ]
          },
          "servingSuggestions": {
              "heading": "परोसने के बेहतरीन तरीके",
              "items": [
                  {
                      "pairing": "गरमा-गरम पूरी और आलू की सब्जी",
                      "why": "त्योहारों और भंडारे की सबसे प्रसिद्ध पारंपरिक भारतीय थाली।"
                  },
                  {
                      "pairing": "गुलाब की पंखुड़ियाँ व केसर",
                      "why": "पूजा प्रसाद व मेहमानों के लिए शानदार सजावट।"
                  },
                  {
                      "pairing": "मिट्टी के कुल्हड़ में ठंडी खीर",
                      "why": "कुल्हड़ की सौंधी खुशबू खीर को शाही बनाती है।"
                  }
              ]
          },
          "troubleshooting": {
              "heading": "त्वरित समाधान तालिका",
              "columns": [
                  "समस्या",
                  "कारण",
                  "समाधान"
              ],
              "rows": [
                  {
                      "problem": "रखने के बाद खीर बहुत गाढ़ी जम गई",
                      "cause": "चावल ने दूध सोख लिया",
                      "fix": "परोसते समय 1/4 कप गुनगुना या ठंडा दूध मिला दें।"
                  },
                  {
                      "problem": "चावल के दाने कड़े रह गए",
                      "cause": "चीनी जल्दी डाल दी या कम उबला",
                      "fix": "1/2 कप गरम दूध डालकर धीमी आंच पर 10 मिनट और पकाएं।"
                  },
                  {
                      "problem": "नीचे तले में दूध हल्का चिपक गया",
                      "cause": "तेज़ आंच और कम चलाना",
                      "fix": "तला खुरचें नहीं, ऊपर की साफ खीर दूसरे बर्तन में पलट लें।"
                  },
                  {
                      "problem": "खीर बहुत पतली पानी जैसी है",
                      "cause": "चावल बिना मसले व कम देर पकी",
                      "fix": "थोड़े पके चावल चम्मच से मसलें और 8 मिनट धीमे और उबालें।"
                  },
                  {
                      "problem": "किशमिश/गुड़ से दूध फट गया",
                      "cause": "उबलते दूध में डाला गया",
                      "fix": "हमेशा गैस बंद कर 2 मिनट बाद ही गुड़ या किशमिश मिलाएं।"
                  }
              ]
          }
      }
  },

  "masala-moong-dal-khichdi": {
      "en": {
          "eyebrow": "Practical Kitchen Guide",
          "intro": "Exact 1:1 dal-rice ratio, water measurements for flowing restaurant texture, and crisp garlic tadka timing.",
          "commonMistakes": {
              "heading": "3 Common Mistakes & Fixes",
              "items": [
                  {
                      "mistake": "Using only 2 cups water like plain steamed rice",
                      "fix": "Use 3.5–4 cups water per 1 cup dal+rice so khichdi stays flowing and creamy."
                  },
                  {
                      "mistake": "Pouring cold water to thin leftover thick khichdi",
                      "fix": "Always stir in boiling hot water so texture remains uniform without splitting."
                  },
                  {
                      "mistake": "Burning Kashmiri chili inside sizzling tadka",
                      "fix": "Remove tadka pan from flame before stirring red chili powder into hot ghee."
                  }
              ]
          },
          "substitutions": {
              "heading": "Smart Ingredient Swaps",
              "items": [
                  {
                      "ingredient": "Yellow moong dal",
                      "swap": "Split black urad dal (for Makar Sankranti) or toor dal",
                      "impact": "Adds hearty earthy winter taste traditional to UP/Bihar."
                  },
                  {
                      "ingredient": "White rice",
                      "swap": "Broken wheat dalia or foxtail millet",
                      "impact": "High-fiber diabetic-friendly one-pot meal option."
                  },
                  {
                      "ingredient": "Pure desi ghee",
                      "swap": "Cold-pressed groundnut oil + pinch of vegan butter",
                      "impact": "Plant-based dairy-free comfort bowl."
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "Storage & Reheating",
              "fridgeDays": "2 days refrigerated cleanly",
              "freezerDays": "Up to 3 weeks",
              "storageNotes": "Starch thickens rapidly as khichdi cools—always stir in hot water while reheating.",
              "reheatingSteps": [
                  "Place khichdi in a saucepan with 1/4 to 1/2 cup boiling water and stir smooth over low flame.",
                  "Top with 1 tsp fresh desi ghee and serve with crisp papad."
              ]
          },
          "servingSuggestions": {
              "heading": "Best Serving Pairings",
              "items": [
                  {
                      "pairing": "Roasted Papad, Curd & Mango Pickle",
                      "why": "The iconic four-partner Indian comfort plate (\"Khichdi ke chaar yaar\")."
                  },
                  {
                      "pairing": "Kadhi Pakora (Gujarati/Punjabi)",
                      "why": "Tangy yogurt kadhi poured alongside warm khichdi is unforgettable."
                  },
                  {
                      "pairing": "Baingan Bhaja or Aloo Chokha",
                      "why": "Crisp pan-fried eggplant or spiced mashed potato completes Eastern Indian feasts."
                  }
              ]
          },
          "troubleshooting": {
              "heading": "Quick Troubleshooting",
              "columns": [
                  "Problem",
                  "Cause",
                  "Fix"
              ],
              "rows": [
                  {
                      "problem": "Khichdi turned dry like pulao",
                      "cause": "Less than 3x water used",
                      "fix": "Stir 1/2 cup boiling water gently over low heat for 2 mins until creamy."
                  },
                  {
                      "problem": "Dal grains remained firm",
                      "cause": "Salt/tomato added or under-cooked",
                      "fix": "Add 1/3 cup hot water and cook 1 more whistle."
                  },
                  {
                      "problem": "Cooker spat starchy foam out",
                      "cause": "Cooked on roaring high heat or overfilled",
                      "fix": "Add 1 tsp ghee inside water and cook on steady medium flame."
                  },
                  {
                      "problem": "Bland patient-food taste",
                      "cause": "Missing garlic tadka and ginger-onion sauté",
                      "fix": "Top with sizzling garlic, cumin, hing, and red chili in ghee."
                  },
                  {
                      "problem": "Burnt bottom layer",
                      "cause": "Water dried during 3rd whistle",
                      "fix": "Spoon out unburnt upper layer and add hot water + fresh tadka."
                  }
              ]
          }
      },
      "hi": {
          "eyebrow": "रसोई की उपयोगी गाइड",
          "intro": "होटल जैसी क्रीमी दाल खिचड़ी के लिए पानी का सटीक माप, 3 सीटी की टाइमिंग और सुनहरा घी तड़का।",
          "commonMistakes": {
              "heading": "3 आम गलतियाँ और सुधार",
              "items": [
                  {
                      "mistake": "सादे चावल की तरह सिर्फ दोगुना पानी डालना",
                      "fix": "1 कप दाल-चावल में 3.5 से 4 कप पानी डालें तभी मलाईदार खिचड़ी बनेगी।"
                  },
                  {
                      "mistake": "गाढ़ी खिचड़ी में ठंडा पानी मिलाना",
                      "fix": "हमेशा खौलता गरम पानी मिलाएं ताकि दाल और पानी एकसार घुल जाएं।"
                  },
                  {
                      "mistake": "गर्म घी में गैस चालू रखकर मिर्च पाउडर डालना",
                      "fix": "तड़का पैन को गैस से उतारकर लाल मिर्च डालें वरना रंग काला पड़ जाता है।"
                  }
              ]
          },
          "substitutions": {
              "heading": "सामग्री के आसान विकल्प",
              "items": [
                  {
                      "ingredient": "पीली मूंग दाल",
                      "swap": "काली छिलका उड़द दाल (संक्रांति विशेष) या तूर दाल",
                      "impact": "यूपी-बिहार की पारंपरिक मकर संक्रांति खिचड़ी तैयार होती है।"
                  },
                  {
                      "ingredient": "सफेद चावल",
                      "swap": "गेहूं का दलिया या मिलेट",
                      "impact": "उच्च फाइबर और वज़न घटाने के लिए बढ़िया विकल्प।"
                  },
                  {
                      "ingredient": "देसी घी",
                      "swap": "मूंगफली या तिल का तेल",
                      "impact": "वीगन व डेयरी-फ्री भोजन के लिए उपयुक्त।"
                  }
              ]
          },
          "storageAndReheating": {
              "heading": "स्टोरेज व रीहीटिंग",
              "fridgeDays": "फ्रिज में 2 दिन",
              "freezerDays": "फ्रीज़र में 3 सप्ताह",
              "storageNotes": "ठंडी होकर खिचड़ी बहुत गाढ़ी हो जाती है, इसलिए गरम करते वक्त पानी मिलाना आवश्यक है।",
              "reheatingSteps": [
                  "पैन में 1/3 कप उबलता गरम पानी डालकर धीमी आंच पर चलाते हुए मखमली करें।",
                  "ऊपर 1 चम्मच ताज़ा घी डालकर पापड़ के साथ परोसें।"
              ]
          },
          "servingSuggestions": {
              "heading": "परोसने के बेहतरीन तरीके",
              "items": [
                  {
                      "pairing": "दही, पापड़, घी और आम का अचार",
                      "why": "मशहूर कहावत \"खिचड़ी के चार यार\" के साथ पूरा भारतीय स्वाद।"
                  },
                  {
                      "pairing": "गरमा-गरम कढ़ी",
                      "why": "गुजराती स्टाइल कढ़ी-खिचड़ी रात के खाने के लिए लाजवाब है।"
                  },
                  {
                      "pairing": "आलू चोखा या बैंगन भाजा",
                      "why": "सकराती दावत में कुरकुरा और मसालेदार साथ।"
                  }
              ]
          },
          "troubleshooting": {
              "heading": "त्वरित समाधान तालिका",
              "columns": [
                  "समस्या",
                  "कारण",
                  "समाधान"
              ],
              "rows": [
                  {
                      "problem": "खिचड़ी पुलाव जैसी सूखी बन गई",
                      "cause": "पानी कम डाला गया था",
                      "fix": "आधा कप खौलता पानी मिलाकर धीमी आंच पर 2 मिनट घोंटें।"
                  },
                  {
                      "problem": "दाल के दाने कड़े रह गए",
                      "cause": "कम सीटी या बिना भिगोए पकाया",
                      "fix": "1/3 कप गरम पानी डालकर 1 सीटी और लगवाएं।"
                  },
                  {
                      "problem": "सीटी से पानी बाहर निकल आया",
                      "cause": "तेज़ आंच या कुकर छोटा था",
                      "fix": "पानी के साथ 1 छोटा चम्मच घी डालें और मध्यम आंच पर पकाएं।"
                  },
                  {
                      "problem": "स्वाद फीका और मरीज़ों जैसा लगा",
                      "cause": "लहसुन तड़का और मसाला भुनाई कम थी",
                      "fix": "ऊपर से कटा लहसुन, हींग व जीरे का देसी घी तड़का लगाएं।"
                  },
                  {
                      "problem": "नीचे से हल्की जल गई",
                      "cause": "पानी सूख गया था",
                      "fix": "ऊपर की साफ खिचड़ी अलग निकालकर थोड़ा गरम पानी व तड़का मिलाएं।"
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
