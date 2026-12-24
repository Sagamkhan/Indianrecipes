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
