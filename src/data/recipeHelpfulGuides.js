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
