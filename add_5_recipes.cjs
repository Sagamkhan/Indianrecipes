const fs = require('fs');
const path = 'src/data/initialRecipes.js';
const content = fs.readFileSync(path, 'utf8');

const recipes = `  {
    id: 'rec-veg-dum-biryani',
    slug: 'veg-dum-biryani',
    date_published: '2026-12-06',
    date_modified: '2026-12-06',
    title: 'Simple Vegetable Dum Biryani',
    title_hi: 'सिंपल वेजिटेबल दम बिरयानी',
    cuisine_region: 'Hyderabadi',
    dietary_type: 'veg',
    dietary_tags: ['Vegetarian', 'Nut-Free Option'],
    category_label: 'Eid & Celebration Special',
    difficulty: 'Medium',
    prep_time_mins: 30,
    cook_time_mins: 45,
    cook_time_display: '45 min',
    total_time_mins: 75,
    servings: 4,
    calories: 420,
    protein_g: 10,
    carbs_g: 68,
    fat_g: 12,
    fiber_g: 8,
    rating: 4.6,
    reviews_count: 0,
    featured_today: false,
    festival_tags: ['Sunday Feast', 'Celebration'],
    image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=85',
    substitution_tip: 'Use mixed frozen vegetables if fresh are unavailable. For a richer aroma, add a few drops of kewra water with saffron milk.',
    finishing_notes: {
      best_served_with: 'Cooled raita, sliced onions with lemon, and a simple salad.',
      storage_and_reheating: 'Refrigerator: 2 days in airtight container. Reheat: covered pan on low heat with a splash of water for 5–7 minutes, or microwave covered in short bursts.'
    },
    ingredients: [
      { name_en: 'Basmati Rice', name_hi: 'बासमती चावल', quantity: 2, unit: 'cups', cost_name: 'basmati rice', cost_unit: 'cup', category: 'Grains' },
      { name_en: 'Carrot (diced)', name_hi: 'गाजर (कटे हुए)', quantity: 1, unit: 'cup', cost_name: 'carrot', cost_unit: 'cup', category: 'Vegetables' },
      { name_en: 'Beans (chopped)', name_hi: 'बीन्स (कटी हुई)', quantity: 0.5, unit: 'cup', cost_name: 'beans', cost_unit: 'cup', category: 'Vegetables' },
      { name_en: 'Potato (diced)', name_hi: 'आलू (कटे हुए)', quantity: 1, unit: 'cup', cost_name: 'potato', cost_unit: 'cup', category: 'Vegetables' },
      { name_en: 'Cauliflower florets', name_hi: 'फूलगोभी के फूल', quantity: 1, unit: 'cup', cost_name: 'cauliflower', cost_unit: 'cup', category: 'Vegetables' },
      { name_en: 'Green Peas', name_hi: 'मटर', quantity: 0.5, unit: 'cup', cost_name: 'peas', cost_unit: 'cup', category: 'Vegetables' },
      { name_en: 'Curd (dahi)', name_hi: 'दही', quantity: 0.5, unit: 'cup', cost_name: 'curd', cost_unit: 'cup', category: 'Dairy' },
      { name_en: 'Onion (sliced)', name_hi: 'प्याज (कटा)', quantity: 2, unit: 'large', cost_name: 'onion', cost_unit: 'piece', category: 'Vegetables' },
      { name_en: 'Tomato (chopped)', name_hi: 'टमाटर (कटा)', quantity: 1, unit: 'piece', cost_name: 'tomato', cost_unit: 'piece', category: 'Vegetables' },
      { name_en: 'Ginger-garlic paste', name_hi: 'अदरक-लहसुन पेस्ट', quantity: 1.5, unit: 'tbsp', cost_name: 'ginger garlic paste', cost_unit: 'tbsp', category: 'Spices' },
      { name_en: 'Biryani masala', name_hi: 'बिरयानी मसाला', quantity: 2, unit: 'tsp', cost_name: 'biryani masala', cost_unit: 'tsp', category: 'Spices' },
      { name_en: 'Turmeric powder', name_hi: 'हल्दी पाउडर', quantity: 0.5, unit: 'tsp', cost_name: 'turmeric', cost_unit: 'tsp', category: 'Spices' },
      { name_en: 'Red chili powder', name_hi: 'लाल मिर्च पाउडर', quantity: 1, unit: 'tsp', cost_name: 'red chilli powder', cost_unit: 'tsp', category: 'Spices' },
      { name_en: 'Whole spices (bay leaf, cardamom, cloves, cinnamon)', name_hi: 'खड़े मसाले', quantity: 1, unit: 'tbsp', cost_name: 'garam masala', cost_unit: 'tbsp', category: 'Spices' },
      { name_en: 'Mint leaves', name_hi: 'पुदीना', quantity: 0.25, unit: 'cup', cost_name: 'mint', cost_unit: 'cup', category: 'Herbs' },
      { name_en: 'Coriander leaves', name_hi: 'धनिया', quantity: 0.25, unit: 'cup', cost_name: 'coriander', cost_unit: 'cup', category: 'Herbs' },
      { name_en: 'Saffron milk (saffron soaked in warm milk)', name_hi: 'केसर दूध', quantity: 2, unit: 'tbsp', cost_name: 'milk', cost_unit: 'tbsp', category: 'Dairy' },
      { name_en: 'Oil', name_hi: 'तेल', quantity: 3, unit: 'tbsp', cost_name: 'oil', cost_unit: 'tbsp', category: 'Fats' },
      { name_en: 'Ghee', name_hi: 'घी', quantity: 1, unit: 'tbsp', cost_name: 'ghee', cost_unit: 'tbsp', category: 'Fats' },
      { name_en: 'Salt', name_hi: 'नमक', quantity: 1.5, unit: 'tsp', cost_name: 'salt', cost_unit: 'tsp', category: 'Spices' }
    ],
    steps: [
      {
        step_number: 1,
        title_en: 'Soak and parboil rice',
        title_hi: 'चावल भिगोएं और उबालें',
        time_display: '20 mins',
        heat_level: 'High flame then simmer',
        timer_seconds: 1200,
        instruction_en: 'Rinse 2 cups basmati rice until water runs clear and soak for 20 minutes. Boil plenty of water with whole spices and 1 tsp salt. Add rice and cook until 70% done; grains should bend when pressed but still have a firm center. Drain immediately.',
        instruction_hi: '2 कप बासमती चावल को साफ पानी में धोकर 20 मिनट भिगोएं। पर्याप्त पानी में खड़े मसाले और 1 चम्मच नमक डालकर उबालें। चावल डालें और 70% पकने तक पकाएं; दाने दबाने पर मुड़ें पर बीच में थोड़ा कड़ा रहें। तुरंत छान लें।',
        tip_en: 'Undercook rice slightly; it finishes during dum.',
        tip_hi: 'चावल थोड़ा कम पकाएं; दम में पक जाएगा।'
      },
      {
        step_number: 2,
        title_en: 'Cook vegetable masala',
        title_hi: 'सब्जी मसाला बनाएं',
        time_display: '15 mins',
        heat_level: 'Medium flame',
        timer_seconds: 900,
        instruction_en: 'Heat oil and ghee in a heavy pan. Fry sliced onions until golden brown; remove half for layering. Add ginger-garlic paste and cook for 1 minute. Add tomatoes, turmeric, red chili powder, biryani masala, and salt. Cook until tomatoes soften. Add carrots, beans, potatoes, cauliflower, and peas with 2 tbsp water. Cover and cook on low heat for 8–10 minutes until vegetables are just tender.',
        instruction_hi: 'कढ़ाई में तेल और घी गर्म करें। कटी प्याज सुनहरी होने तक भूनें; आधी परत के लिए निकाल लें। अदरक-लहसुन पेस्ट डालकर 1 मिनट पकाएं। टमाटर, हल्दी, लाल मिर्च, बिरयानी मसाला और नमक डालें। टमाटर नरम होने तक पकाएं। गाजर, बीन्स, आलू, फूलगोभी और मटर डालकर 2 चम्मच पानी मिलाएं। ढककर धीमी आंच पर 8–10 मिनट पकाएं जब तक सब्जियां हल्की नरम हों।',
        tip_en: 'Vegetables should remain slightly firm before layering.',
        tip_hi: 'परत लगाने से पहले सब्जियां थोड़ी कड़ी रखें।'
      },
      {
        step_number: 3,
        title_en: 'Layer rice and vegetables',
        title_hi: 'चावल और सब्जी की परत लगाएं',
        time_display: '5 mins',
        heat_level: 'No heat',
        timer_seconds: 300,
        instruction_en: 'In a heavy-bottom pot, spread half the vegetable masala. Add a layer of half the parboiled rice. Sprinkle fried onions, mint, and coriander. Add remaining masala and top with remaining rice. Drizzle saffron milk and a few drops of ghee on top.',
        instruction_hi: 'गहरे बर्तन में आधा सब्जी मसाला फैलाएं। आधा उबला चावल डालें। भुनी प्याज, पुदीना और धनिया छिड़कें। बाकी मसाला और फिर बाकी चावल डालें। ऊपर से केसर दूध और थोड़ी घी डालें।',
        tip_en: 'Spread layers gently to keep rice grains separate.',
        tip_hi: 'परतें हल्के हाथ से लगाएं ताकि चावल के दाने अलग रहें।'
      },
      {
        step_number: 4,
        title_en: 'Dum cook on low heat',
        title_hi: 'धीमी आंच पर दम लगाएं',
        time_display: '20 mins',
        heat_level: 'Low flame',
        timer_seconds: 1200,
        instruction_en: 'Seal the pot with a tight lid (use dough or foil if needed). Cook on very low heat for 20 minutes. For even heat, place a tawa under the pot. Turn off heat and rest for 10 minutes before opening. When ready, rice should be fluffy and separate, and vegetables tender with a blended aroma.',
        instruction_hi: 'बर्तन को ढक्कन से कसकर बंद करें (जरूरत हो तो आटा या फॉयल लगाएं)। बहुत धीमी आंच पर 20 मिनट पकाएं। समान आंच के लिए बर्तन के नीचे तवा रखें। गैस बंद कर 10 मिनट रहने दें। तैयार होने पर चावल फूले हुए और अलग हों, सब्जियां नरम हों और खुशबू अच्छी आए।',
        tip_en: 'Aroma of whole spices and saffron should be noticeable when opened.',
        tip_hi: 'खोलते समय खड़े मसालों और केसर की खुशबू आनी चाहिए।'
      }
    ],
    helpful_tags: ['✅ Turned Out Perfect', '🌱 Vegetarian', '⏱️ Weekend Cook', '🥗 Family Meal'],
    outcome_tags: ['✅ Turned Out Perfect', '🌱 Vegetarian', '⏱️ Weekend Cook'],
    troubleshooting: [
      { problem_en: 'Rice turns mushy', cause_en: 'Rice was overcooked before layering or too much water used', fix_en: 'Parboil rice only to 70% doneness and drain well; use measured water for vegetables.' },
      { problem_en: 'Biryani tastes bland', cause_en: 'Insufficient salt or spices in layers', fix_en: 'Salt both rice water and vegetable masala; sprinkle biryani masala between layers.' },
      { problem_en: 'Vegetables are hard', cause_en: 'Undercooked vegetables before dum', fix_en: 'Cook vegetables until just tender in step 2 before layering.' },
      { problem_en: 'Bottom layer burns', cause_en: 'Heat too high during dum', fix_en: 'Use very low heat and place a tawa under the pot for even heat distribution.' }
    ],
    ingredient_substitutions: [
      { item_en: 'Basmati rice', item_hi: 'बासमती चावल', substitute_en: 'Sona masoori rice', substitute_hi: 'सोना मसूरी चावल', taste_impact_en: 'Slightly less fragrant and softer texture', taste_impact_hi: 'थोड़ी कम खुशबू और नरम बनावट' },
      { item_en: 'Curd', item_hi: 'दही', substitute_en: 'Coconut yogurt (vegan)', substitute_hi: 'नारियल दही (वीगन)', taste_impact_en: 'Mild coconut note', taste_impact_hi: 'हल्की नारियल की खुशबू' }
    ],
    storage_reheating: {
      fridge_days: 2,
      freezer_months: 0,
      reheating_instructions_en: 'Reheat in a covered pan on low heat with 1–2 tbsp water for 5–7 minutes, stirring gently once. Microwave in covered bowl with a splash of water in 60-second bursts.',
      reheating_instructions_hi: 'ढके पैन में धीमी आंच पर 1–2 चम्मच पानी डालकर 5–7 मिनट धीरे हिलाते हुए गर्म करें। ढके कटोरे में थोड़ा पानी डालकर माइक्रोवेव में 60 सेकंड के अंतराल में गर्म करें।'
    },
    serving_suggestions_en: 'Serve hot with cucumber raita, onion-lime salad, and papad.',
    serving_suggestions_hi: 'खीरे का रायता, प्याज-नींबू सलाद और पापड़ के साथ गर्म परोसें।',
    faqs_en: [
      'Can I make veg dum biryani without curd? Yes. Use 2 tablespoons of tomato puree and a splash of lemon juice for slight tang, though curd adds body to the masala.',
      'How do I know the rice is parboiled correctly? Grains should bend easily when pressed between fingers but still show a firm white core; they finish cooking in the dum step.',
      'Can I use a pressure cooker for dum? Avoid pressure cooking for dum biryani; use a heavy pot with a tight lid on low heat or a tawa underneath for gentle, even heat.',
      'Which vegetables work best? Carrots, beans, potatoes, cauliflower, and peas hold shape well. Avoid watery vegetables like zucchini that can make the layers soggy.',
      'Can I prepare this ahead? You can prepare the masala a day ahead and refrigerate. Parboil rice and layer just before dum cooking for best texture.'
    ],
    faqs_hi: [
      'क्या बिना दही के वेज दम बिरयानी बन सकती है? हां। 2 चम्मच टमाटर प्यूरी और थोड़ा नींबू का रस मिला सकते हैं, हालांकि दही मसाले को गाढ़ा करता है।',
      'कैसे पहचानें कि चावल सही उबले हैं? उंगलियों से दबाने पर दाने मुड़ जाएं पर बीच में हल्का सफेद कड़ा हिस्सा दिखे; दम में पूरी तरह पकेंगे।',
      'क्या प्रेशर कुकर में दम लगा सकते हैं? प्रेशर कुकर से बचें; भारी बर्तन में कसकर ढक्कन लगाकर धीमी आंच पर या नीचे तवा रखकर दम लगाएं।',
      'कौन सी सब्जियां बेहतर हैं? गाजर, बीन्स, आलू, फूलगोभी और मटर अच्छी रहती हैं। ज़ूकीनी जैसी पानी वाली सब्जियां परतों को गीला कर सकती हैं।',
      'क्या पहले से तैयार कर सकते हैं? मसाला एक दिन पहले बनाकर रख सकते हैं। चावल उबालकर परतें दम से ठीक पहले लगाएं ताकि टेक्सचर अच्छा रहे।'
    ],
    nutrition_note_en: 'Per-serving estimates: 420 kcal, 10 g protein, 68 g carbohydrates, 12 g fat, 8 g fiber. Values are approximate estimates from standard food composition tables and may vary by ingredients and cooking method. Not verified lab-tested outcomes.',
    nutrition_note_hi: 'प्रति सर्विंग अनुमान: 420 kcal, 10 g प्रोटीन, 68 g कार्बोहाइड्रेट, 12 g वसा, 8 g फाइबर। ये मानक खाद्य तालिकाओं के अनुमान हैं और सामग्री व पकाने के तरीके के अनुसार बदल सकते हैं। प्रयोगशाला परीक्षण नहीं।',
    last_tested: '[needs real information from the author]',
    last_tested_hi: '[लेखक से वास्तविक जानकारी आवश्यक]'
  },
  {
    id: 'rec-mumbai-vada-pav',
    slug: 'mumbai-vada-pav',
    date_published: '2026-12-06',
    date_modified: '2026-12-06',
    title: 'Mumbai Vada Pav with Dry Garlic Chutney',
    title_hi: 'मुंबई वडा पाव ड्राई लहसुन चटनी के साथ',
    cuisine_region: 'Mumbai Street Food',
    dietary_type: 'veg',
    dietary_tags: ['Vegetarian', 'Vegan Option', 'Nut-Free Option'],
    category_label: 'Snack & Street Food',
    difficulty: 'Easy',
    prep_time_mins: 20,
    cook_time_mins: 25,
    cook_time_display: '25 min',
    total_time_mins: 45,
    servings: 4,
    calories: 310,
    protein_g: 6,
    carbs_g: 42,
    fat_g: 13,
    fiber_g: 3,
    rating: 4.7,
    reviews_count: 0,
    featured_today: false,
    festival_tags: ['Monsoon Cravings'],
    image_url: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1200&q=85',
    substitution_tip: 'Use pav buns or soft dinner rolls if pav is unavailable. For vegan, use oil instead of ghee for toasting and check bun ingredients.',
    finishing_notes: {
      best_served_with: 'Green chutney, fried green chilies, and hot chai.',
      storage_and_reheating: 'Batata vada filling: refrigerate up to 1 day. Assemble just before serving. Reheat vadas in air fryer at 180°C for 4–5 minutes or oven at 180°C for 6–8 minutes to restore crispness.'
    },
    ingredients: [
      { name_en: 'Pav buns', name_hi: 'पाव बन्स', quantity: 4, unit: 'piece', cost_name: 'pav', cost_unit: 'piece', category: 'Grains' },
      { name_en: 'Potatoes (boiled, mashed)', name_hi: 'आलू (उबले, मसले)', quantity: 3, unit: 'piece', cost_name: 'potato', cost_unit: 'piece', category: 'Vegetables' },
      { name_en: 'Green chilies (chopped)', name_hi: 'हरी मिर्च (कटी)', quantity: 2, unit: 'piece', cost_name: 'green chili', cost_unit: 'piece', category: 'Spices' },
      { name_en: 'Ginger (grated)', name_hi: 'अदरक (कसा)', quantity: 1, unit: 'tbsp', cost_name: 'ginger', cost_unit: 'tbsp', category: 'Spices' },
      { name_en: 'Garlic (for chutney and filling)', name_hi: 'लहसुन', quantity: 8, unit: 'cloves', cost_name: 'garlic', cost_unit: 'clove', category: 'Spices' },
      { name_en: 'Mustard seeds', name_hi: 'राई', quantity: 1, unit: 'tsp', cost_name: 'mustard seeds', cost_unit: 'tsp', category: 'Spices' },
      { name_en: 'Curry leaves', name_hi: 'कढ़ी पत्ता', quantity: 8, unit: 'piece', cost_name: 'curry leaves', cost_unit: 'piece', category: 'Herbs' },
      { name_en: 'Turmeric powder', name_hi: 'हल्दी पाउडर', quantity: 0.5, unit: 'tsp', cost_name: 'turmeric', cost_unit: 'tsp', category: 'Spices' },
      { name_en: 'Asafoetida (hing)', name_hi: 'हींग', quantity: 0.25, unit: 'tsp', cost_name: 'hing', cost_unit: 'tsp', category: 'Spices' },
      { name_en: 'Lemon juice', name_hi: 'नींबू रस', quantity: 1, unit: 'tbsp', cost_name: 'lemon', cost_unit: 'tbsp', category: 'Vegetables' },
      { name_en: 'Coriander leaves (chopped)', name_hi: 'धनिया (कटा)', quantity: 2, unit: 'tbsp', cost_name: 'coriander', cost_unit: 'tbsp', category: 'Herbs' },
      { name_en: 'Besan (gram flour)', name_hi: 'बेसन', quantity: 1, unit: 'cup', cost_name: 'besan', cost_unit: 'cup', category: 'Grains' },
      { name_en: 'Rice flour (optional, for crisp coating)', name_hi: 'चावल का आटा (वैकल्पिक)', quantity: 2, unit: 'tbsp', cost_name: 'rice flour', cost_unit: 'tbsp', category: 'Grains' },
      { name_en: 'Red chili powder', name_hi: 'लाल मिर्च पाउडर', quantity: 0.5, unit: 'tsp', cost_name: 'red chilli powder', cost_unit: 'tsp', category: 'Spices' },
      { name_en: 'Baking soda', name_hi: 'बेकिंग सोडा', quantity: 0.25, unit: 'tsp', cost_name: 'baking soda', cost_unit: 'tsp', category: 'Spices' },
      { name_en: 'Salt', name_hi: 'नमक', quantity: 1.25, unit: 'tsp', cost_name: 'salt', cost_unit: 'tsp', category: 'Spices' },
      { name_en: 'Oil (for frying and chutney)', name_hi: 'तेल', quantity: 1.5, unit: 'cups', cost_name: 'oil', cost_unit: 'cup', category: 'Fats' },
      { name_en: 'Dry coconut (grated, for chutney)', name_hi: 'सूखा नारियल (कसा)', quantity: 0.25, unit: 'cup', cost_name: 'coconut', cost_unit: 'cup', category: 'Pantry' }
    ],
    steps: [
      {
        step_number: 1,
        title_en: 'Prepare potato filling (batata vada mix)',
        title_hi: 'आलू भरावन तैयार करें',
        time_display: '10 mins',
        heat_level: 'Medium flame',
        timer_seconds: 600,
        instruction_en: 'Heat 1 tbsp oil in a pan. Add mustard seeds; when they crackle, add hing, curry leaves, chopped green chilies, and grated ginger. Sauté for 30 seconds. Add turmeric and mashed potatoes with salt. Mix well and cook for 2 minutes. Turn off heat, add lemon juice and coriander leaves. Cool slightly and shape into 4 round balls.',
        instruction_hi: 'पैन में 1 चम्मच तेल गर्म करें। राई डालें, चटकने पर हींग, कढ़ी पत्ता, कटी हरी मिर्च और कसा अदरक डालें। 30 सेकंड भूनें। हल्दी और मसले आलू में नमक डालकर मिलाएं। 2 मिनट पकाएं। गैस बंद कर नींबू रस और धनिया डालें। थोड़ा ठंडा कर 4 गोल गेंदें बनाएं।',
        tip_en: 'Filling should be dry and firm so it holds shape in batter.',
        tip_hi: 'भरावन सूखा और कड़ा होना चाहिए ताकि बैटर में आकार बने रहे।'
      },
      {
        step_number: 2,
        title_en: 'Make dry garlic chutney',
        title_hi: 'सूखी लहसुन चटनी बनाएं',
        time_display: '8 mins',
        heat_level: 'Low flame',
        timer_seconds: 480,
        instruction_en: 'Dry roast grated dry coconut on low heat until light golden, about 3 minutes. Set aside. In the same pan, add a few drops of oil and roast garlic cloves until lightly browned. Cool both. Grind roasted garlic, dry coconut, red chili powder, and salt to a coarse powder. Drizzle 1 tsp oil and pulse once to bind slightly.',
        instruction_hi: 'कढ़ाई में कसा सूखा नारियल धीमी आंच पर हल्का सुनहरा होने तक 3 मिनट भूनें। निकाल लें। उसी पैन में थोड़ा तेल डालकर लहसुन के कलियों को हल्का भूरा भूनें। दोनों ठंडे करें। भुने लहसुन, नारियल, लाल मिर्च पाउडर और नमक को मोटा पाउडर बनाएं। 1 चम्मच तेल डालकर हल्का सा चलाएं।',
        tip_en: 'Chutney should be coarse and dry, not a paste.',
        tip_hi: 'चटनी मोटी और सूखी होनी चाहिए, पेस्ट नहीं।'
      },
      {
        step_number: 3,
        title_en: 'Make besan batter and fry vadas',
        title_hi: 'बेसन का बैटर बनाएं और वडा तलें',
        time_display: '15 mins',
        heat_level: 'Medium-high flame',
        timer_seconds: 900,
        instruction_en: 'In a bowl, mix besan, rice flour (if using), red chili powder, baking soda, and salt. Add water gradually to make a thick coating batter; it should coat the back of a spoon. Heat oil in a deep pan to medium-high (around 170–180°C). Dip each potato ball in batter and slide into oil. Fry in batches for 4–5 minutes, turning, until deep golden and crisp. Drain on paper towels.',
        instruction_hi: 'कटोरे में बेसन, चावल का आटा (यदि उपयोग करें), लाल मिर्च, बेकिंग सोडा और नमक मिलाएं। धीरे-धीरे पानी डालकर गाढ़ा बैटर बनाएं जो चमचे पर चिपके। कढ़ाई में तेल मध्यम-तेज़ गर्म करें (लगभग 170–180°C)। हर आलू गेंद को बैटर में डुबोकर तेल में डालें। बैच में 4–5 मिनट सुनहरा और कुरकुरा होने तक तलें। पेपर टॉवल पर निकालें।',
        tip_en: 'Oil should sizzle steadily; if it browns too fast, reduce heat.',
        tip_hi: 'तेल में लगातार आवाज आए; बहुत जल्दी भूरे हों तो आंच कम करें।'
      },
      {
        step_number: 4,
        title_en: 'Assemble vada pav',
        title_hi: 'वडा पाव असेंबल करें',
        time_display: '2 mins',
        heat_level: 'Low flame',
        timer_seconds: 120,
        instruction_en: 'Slice pav buns horizontally, keeping one edge attached. Lightly toast on a tawa with a few drops of oil or ghee if desired. Spread dry garlic chutney (and green chutney if using) inside. Place a hot vada in the bun, press gently, and serve immediately with fried green chilies.',
        instruction_hi: 'पाव को बीच से काटें, एक किनारा जुड़ा रखें। चाहें तो तवे पर थोड़ा तेल या घी लगाकर हल्का सेकें। अंदर सूखी लहसुन चटनी (और हरी चटनी) लगाएं। गरम वडा रखें, हल्का दबाएं और तुरंत तली हरी मिर्च के साथ परोसें।',
        tip_en: 'Assemble just before eating to keep pav soft and vada crisp.',
        tip_hi: 'खाने से ठीक पहले असेंबल करें ताकि पाव नरम और वडा कुरकुरा रहे।'
      }
    ],
    helpful_tags: ['✅ Turned Out Perfect', '🌱 Vegetarian', '⏱️ Quick Snack', '🧳 Travel Favorite'],
    outcome_tags: ['✅ Turned Out Perfect', '🌱 Vegetarian', '⏱️ Quick Snack'],
    troubleshooting: [
      { problem_en: 'Vadas absorb too much oil', cause_en: 'Oil not hot enough or batter too thin', fix_en: 'Heat oil to 170–180°C and use a thick batter that coats well.' },
      { problem_en: 'Vadas break in oil', cause_en: 'Filling too soft or coating too thin', fix_en: 'Cool filling completely and make batter thick enough to coat.' },
      { problem_en: 'Pav becomes soggy', cause_en: 'Assembled too early', fix_en: 'Assemble vada pav just before serving.' },
      { problem_en: 'Chutney tastes bitter', cause_en: 'Garlic or coconut over-roasted', fix_en: 'Roast on low heat and stop when lightly golden; cool before grinding.' }
    ],
    ingredient_substitutions: [
      { item_en: 'Pav buns', item_hi: 'पाव बन्स', substitute_en: 'Soft dinner rolls', substitute_hi: 'सॉफ्ट डिनर रोल्स', taste_impact_en: 'Slightly different texture, still acceptable', taste_impact_hi: 'थोड़ी अलग बनावट, फिर भी ठीक' },
      { item_en: 'Dry coconut', item_hi: 'सूखा नारियल', substitute_en: 'Roasted peanuts (coarse)', substitute_hi: 'भुने मूंगफली (दरदरे)', taste_impact_en: 'Nutty flavor, different from traditional chutney', taste_impact_hi: 'नट जैसा स्वाद, पारंपरिक चटनी से अलग' }
    ],
    storage_reheating: {
      fridge_days: 1,
      freezer_months: 0,
      reheating_instructions_en: 'Store vadas and filling separately in fridge up to 1 day. Reheat vadas in air fryer at 180°C for 4–5 minutes or oven at 180°C for 6–8 minutes. Toast pav fresh and assemble.',
      reheating_instructions_hi: 'वडा और भरावन अलग-अलग फ्रिज में 1 दिन रख सकते हैं। वडा एयर फ्रायर में 180°C पर 4–5 मिनट या ओवन में 180°C पर 6–8 मिनट गर्म करें। पाव ताजा सेकें और असेंबल करें।'
    },
    serving_suggestions_en: 'Serve with fried green chilies, green chutney, and a cup of hot tea.',
    serving_suggestions_hi: 'तली हरी मिर्च, हरी चटनी और गर्म चाय के साथ परोसें।',
    faqs_en: [
      'Can I bake the vadas instead of frying? You can air fry at 190°C for 12–15 minutes, turning halfway, but the texture is less crisp than deep-fried.',
      'How spicy is Mumbai vada pav? Heat comes mainly from green chilies in filling and chutney; adjust chilies to taste.',
      'Can I make the dry garlic chutney ahead? Yes, store in an airtight jar at room temperature for up to 1 week.',
      'Why is my batter not sticking? Batter may be too thin; add a little more besan. Also ensure potato balls are not wet.',
      'Is vada pav vegan? It can be vegan if you use oil (not ghee) for toasting and confirm pav buns have no dairy.'
    ],
    faqs_hi: [
      'क्या वडा बेक कर सकते हैं? एयर फ्रायर में 190°C पर 12–15 मिनट पलटते हुए बना सकते हैं, लेकिन तलने जितना कुरकुरा नहीं होगा।',
      'वडा पाव कितना तीखा होता है? तीखापन भरावन और चटनी की हरी/लाल मिर्च से आता है; स्वाद अनुसार कम-ज्यादा करें।',
      'क्या सूखी लहसुन चटनी पहले से बना सकते हैं? हां, एयरटाइट डिब्बे में कमरे के तापमान पर 1 सप्ताह तक रख सकते हैं।',
      'बैटर क्यों नहीं चिपक रहा? बैटर पतला हो सकता है; थोड़ा और बेसन मिलाएं। आलू की गेंदें गीली न हों।',
      'क्या वडा पाव वेगन है? अगर टोस्ट करने में तेल (घी नहीं) और पाव में डेयरी न हो तो वेगन बन सकता है।'
    ],
    nutrition_note_en: 'Per-serving estimates: 310 kcal, 6 g protein, 42 g carbohydrates, 13 g fat, 3 g fiber. Values are approximate estimates from standard food composition tables and may vary by ingredients and cooking method. Not verified lab-tested outcomes.',
    nutrition_note_hi: 'प्रति सर्विंग अनुमान: 310 kcal, 6 g प्रोटीन, 42 g कार्बोहाइड्रेट, 13 g वसा, 3 g फाइबर। ये मानक खाद्य तालिकाओं के अनुमान हैं और सामग्री व पकाने के तरीके के अनुसार बदल सकते हैं। प्रयोगशाला परीक्षण नहीं।',
    last_tested: '[needs real information from the author]',
    last_tested_hi: '[लेखक से वास्तविक जानकारी आवश्यक]'
  },
  {
    id: 'rec-mumbai-pav-bhaji',
    slug: 'pav-bhaji',
    date_published: '2026-12-06',
    date_modified: '2026-12-06',
    title: 'Mumbai Street-Style Pav Bhaji',
    title_hi: 'मुंबई स्ट्रीट स्टाइल पाव भाजी',
    cuisine_region: 'Mumbai Street Food',
    dietary_type: 'veg',
    dietary_tags: ['Vegetarian'],
    category_label: 'Street Food Classics',
    difficulty: 'Easy',
    prep_time_mins: 20,
    cook_time_mins: 30,
    cook_time_display: '30 min',
    total_time_mins: 50,
    servings: 4,
    calories: 380,
    protein_g: 9,
    carbs_g: 52,
    fat_g: 15,
    fiber_g: 7,
    rating: 4.8,
    reviews_count: 0,
    featured_today: false,
    festival_tags: ['Monsoon Cravings', 'Evening Snack'],
    image_url: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1200&q=85',
    substitution_tip: 'Use butter substitute for a lighter version, but traditional taste comes from butter. Add finely chopped capsicum for extra street-style flavor.',
    finishing_notes: {
      best_served_with: 'Buttered toasted pav, chopped onions, lemon wedges, and a dollop of butter on bhaji.',
      storage_and_reheating: 'Refrigerator: 2 days. Freeze bhaji (without pav) up to 1 month. Reheat on tawa with a splash of water and butter, mashing again until smooth.'
    },
    ingredients: [
      { name_en: 'Potatoes (boiled, mashed)', name_hi: 'आलू (उबले, मसले)', quantity: 2, unit: 'cup', cost_name: 'potato', cost_unit: 'cup', category: 'Vegetables' },
      { name_en: 'Cauliflower (boiled, mashed)', name_hi: 'फूलगोभी (उबली, मसी)', quantity: 1, unit: 'cup', cost_name: 'cauliflower', cost_unit: 'cup', category: 'Vegetables' },
      { name_en: 'Green peas (boiled)', name_hi: 'मटर (उबली)', quantity: 0.5, unit: 'cup', cost_name: 'peas', cost_unit: 'cup', category: 'Vegetables' },
      { name_en: 'Capsicum (finely chopped)', name_hi: 'शिमला मिर्च (बारीक कटी)', quantity: 0.5, unit: 'cup', cost_name: 'capsicum', cost_unit: 'cup', category: 'Vegetables' },
      { name_en: 'Onion (finely chopped)', name_hi: 'प्याज (बारीक कटा)', quantity: 1, unit: 'cup', cost_name: 'onion', cost_unit: 'cup', category: 'Vegetables' },
      { name_en: 'Tomatoes (finely chopped)', name_hi: 'टमाटर (बारीक कटे)', quantity: 1.5, unit: 'cup', cost_name: 'tomato', cost_unit: 'cup', category: 'Vegetables' },
      { name_en: 'Ginger-garlic paste', name_hi: 'अदरक-लहसुन पेस्ट', quantity: 1, unit: 'tbsp', cost_name: 'ginger garlic paste', cost_unit: 'tbsp', category: 'Spices' },
      { name_en: 'Pav bhaji masala', name_hi: 'पाव भाजी मसाला', quantity: 2, unit: 'tbsp', cost_name: 'pav bhaji masala', cost_unit: 'tbsp', category: 'Spices' },
      { name_en: 'Red chili powder', name_hi: 'लाल मिर्च पाउडर', quantity: 1, unit: 'tsp', cost_name: 'red chilli powder', cost_unit: 'tsp', category: 'Spices' },
      { name_en: 'Turmeric powder', name_hi: 'हल्दी पाउडर', quantity: 0.5, unit: 'tsp', cost_name: 'turmeric', cost_unit: 'tsp', category: 'Spices' },
      { name_en: 'Butter', name_hi: 'मक्खन', quantity: 4, unit: 'tbsp', cost_name: 'butter', cost_unit: 'tbsp', category: 'Fats' },
      { name_en: 'Oil', name_hi: 'तेल', quantity: 1, unit: 'tbsp', cost_name: 'oil', cost_unit: 'tbsp', category: 'Fats' },
      { name_en: 'Lemon juice', name_hi: 'नींबू रस', quantity: 1, unit: 'tbsp', cost_name: 'lemon', cost_unit: 'tbsp', category: 'Vegetables' },
      { name_en: 'Coriander leaves (chopped)', name_hi: 'धनिया (कटा)', quantity: 2, unit: 'tbsp', cost_name: 'coriander', cost_unit: 'tbsp', category: 'Herbs' },
      { name_en: 'Salt', name_hi: 'नमक', quantity: 1.25, unit: 'tsp', cost_name: 'salt', cost_unit: 'tsp', category: 'Spices' },
      { name_en: 'Pav buns', name_hi: 'पाव बन्स', quantity: 8, unit: 'piece', cost_name: 'pav', cost_unit: 'piece', category: 'Grains' }
    ],
    steps: [
      {
        step_number: 1,
        title_en: 'Boil and mash vegetables',
        title_hi: 'सब्जियां उबालें और मैश करें',
        time_display: '15 mins',
        heat_level: 'High flame then simmer',
        timer_seconds: 900,
        instruction_en: 'Boil potatoes, cauliflower, and green peas in salted water until soft (about 12–15 minutes). Drain and mash together with a potato masher until mostly smooth with some small bits for texture. Set aside.',
        instruction_hi: 'आलू, फूलगोभी और मटर को नमक वाले पानी में नरम होने तक उबालें (लगभग 12–15 मिनट)। छानकर मैशर से मैश करें; थोड़े छोटे टुकड़े टेक्सचर के लिए रखें। अलग रखें।',
        tip_en: 'Do not add too much water while boiling; drain well before mashing.',
        tip_hi: 'उबालते समय ज्यादा पानी न डालें; मैश से पहले अच्छी तरह छान लें।'
      },
      {
        step_number: 2,
        title_en: 'Prepare bhaji base on tawa',
        title_hi: 'तवे पर भाजी का बेस बनाएं',
        time_display: '15 mins',
        heat_level: 'Medium flame',
        timer_seconds: 900,
        instruction_en: 'Heat oil and 2 tbsp butter on a large tawa or pan. Add chopped onions and cook until soft and lightly golden. Add ginger-garlic paste and cook for 1 minute. Add capsicum and cook for 2 minutes. Add tomatoes, turmeric, red chili powder, pav bhaji masala, and salt. Cook until tomatoes turn soft and oil begins to separate, about 6–8 minutes.',
        instruction_hi: 'बड़े तवे या पैन में तेल और 2 चम्मच मक्खन गर्म करें। कटी प्याज डालकर नरम और हल्की सुनहरी होने तक पकाएं। अदरक-लहसुन पेस्ट डालकर 1 मिनट पकाएं। शिमला मिर्च डालकर 2 मिनट पकाएं। टमाटर, हल्दी, लाल मिर्च, पाव भाजी मसाला और नमक डालें। टमाटर नरम होकर तेल छोड़ने तक 6–8 मिनट पकाएं।',
        tip_en: 'Mash the tomato-onion mixture lightly on tawa for a smoother base.',
        tip_hi: 'चिकने बेस के लिए तवे पर टमाटर-प्याज के मिश्रण को हल्का मैश करें।'
      },
      {
        step_number: 3,
        title_en: 'Mash and cook bhaji',
        title_hi: 'भाजी मैश करें और पकाएं',
        time_display: '12 mins',
        heat_level: 'Medium flame',
        timer_seconds: 720,
        instruction_en: 'Add the mashed vegetables to the tawa. Pour about 1/2 cup water and mix well. Using a flat spatula, mash and mix continuously on medium heat for 8–10 minutes, adding water a little at a time to reach a thick, scoopable consistency. Add remaining butter and lemon juice. Cook for 2 more minutes. Bhaji should be glossy and fragrant with pav bhaji masala.',
        instruction_hi: 'तवे पर मैश की हुई सब्जियां डालें। लगभग 1/2 कप पानी डालकर मिलाएं। चपटे स्पैटुला से मध्यम आंच पर लगातार मैश और मिलाते हुए 8–10 मिनट पकाएं, जरूरत अनुसार थोड़ा पानी डालें। बाकी मक्खन और नींबू रस डालें। 2 मिनट और पकाएं। भाजी चमकदार हो और पाव भाजी मसाले की खुशबू आए।',
        tip_en: 'Consistent mashing on tawa gives the street-style texture.',
        tip_hi: 'तवे पर लगातार मैश करने से स्ट्रीट स्टाइल टेक्सचर मिलता है।'
      },
      {
        step_number: 4,
        title_en: 'Toast pav and serve',
        title_hi: 'पाव सेकें और परोसें',
        time_display: '3 mins',
        heat_level: 'Low-medium flame',
        timer_seconds: 180,
        instruction_en: 'Slit pav buns horizontally. On the same tawa, spread a little butter and toast pav until lightly crisp on the cut sides. Serve hot bhaji topped with a small piece of butter, chopped onions, coriander, and lemon wedges alongside toasted pav.',
        instruction_hi: 'पाव को बीच से काटें। उसी तवे पर थोड़ा मक्खन लगाकर कटी सतह हल्की कुरकुरी होने तक सेकें। गरम भाजी पर मक्खन का टुकड़ा, कटा प्याज, धनिया और नींबू के साथ पाव परोसें।',
        tip_en: 'Toast pav just before serving so they stay soft inside.',
        tip_hi: 'पाव खाने से ठीक पहले सेकें ताकि अंदर से नरम रहें।'
      }
    ],
    helpful_tags: ['✅ Turned Out Perfect', '🌱 Vegetarian', '⏱️ Quick Meal', '👨‍👩‍👧‍👦 Family Favorite'],
    outcome_tags: ['✅ Turned Out Perfect', '🌱 Vegetarian', '⏱️ Quick Meal'],
    troubleshooting: [
      { problem_en: 'Bhaji is too watery', cause_en: 'Too much water added or vegetables not drained well', fix_en: 'Cook on medium heat while mashing to evaporate excess moisture.' },
      { problem_en: 'Bhaji tastes flat', cause_en: 'Not enough pav bhaji masala or butter', fix_en: 'Add an extra teaspoon of pav bhaji masala and a knob of butter, then simmer for 2 minutes.' },
      { problem_en: 'Bhaji is lumpy', cause_en: 'Vegetables not mashed enough', fix_en: 'Mash thoroughly on tawa with the spatula, pressing down as you stir.' },
      { problem_en: 'Pav gets too hard', cause_en: 'Over-toasted on high heat', fix_en: 'Toast on low-medium heat with butter for a short time until just crisp on edges.' }
    ],
    ingredient_substitutions: [
      { item_en: 'Pav bhaji masala', item_hi: 'पाव भाजी मसाला', substitute_en: 'Garam masala + amchur (1 tbsp + 1 tsp)', substitute_hi: 'गरम मसाला + अमचूर (1 चम्मच + 1 चम्मच)', taste_impact_en: 'Less complex street-style flavor', taste_impact_hi: 'कम जटिल स्ट्रीट स्टाइल स्वाद' },
      { item_en: 'Butter', item_hi: 'मक्खन', substitute_en: 'Neutral oil + pinch of salt', substitute_hi: 'न्यूट्रल तेल + चुटकी नमक', taste_impact_en: 'Missing rich buttery finish', taste_impact_hi: 'मक्खन जैसी समृद्ध फिनिश नहीं मिलेगी' }
    ],
    storage_reheating: {
      fridge_days: 2,
      freezer_months: 1,
      reheating_instructions_en: 'Reheat bhaji in a pan or tawa on medium heat with 2–3 tbsp water and a small knob of butter, mashing until smooth and hot. Toast pav fresh before serving.',
      reheating_instructions_hi: 'भाजी को पैन या तवे पर मध्यम आंच पर 2–3 चम्मच पानी और थोड़ा मक्खन डालकर मैश करते हुए गर्म करें। परोसने से पहले पाव ताजा सेकें।'
    },
    serving_suggestions_en: 'Top with extra butter, finely chopped onions, coriander, and lemon wedges. Serve with toasted pav.',
    serving_suggestions_hi: 'ऊपर से मक्खन, बारीक कटा प्याज, धनिया और नींबू के साथ तवे पर सेके पाव परोसें।',
    faqs_en: [
      'Can I make pav bhaji without a tawa? Yes, use a large non-stick pan or kadai; mash and cook the same way.',
      'How do I get the red color like street vendors? Use Kashmiri red chili powder and a good pav bhaji masala; avoid excessive food coloring.',
      'Can I add other vegetables? Beetroot adds color, and finely chopped carrots can be added, but traditional uses potato, cauliflower, peas, capsicum.',
      'Why is my bhaji not smooth? Mash longer on the tawa and add small amounts of water while mixing to reach the right consistency.',
      'Can I freeze pav bhaji? Yes, freeze the bhaji (without pav) in portions for up to 1 month. Thaw and reheat with butter.'
    ],
    faqs_hi: [
      'क्या तवे के बिना पाव भाजी बना सकते हैं? हां, बड़े नॉन-स्टिक पैन या कड़ाही में उसी तरह मैश करके पका सकते हैं।',
      'स्ट्रीट जैसा लाल रंग कैसे आए? कश्मीरी लाल मिर्च पाउडर और अच्छा पाव भाजी मसाला उपयोग करें; ज्यादा कलरिंग से बचें।',
      'क्या अन्य सब्जियां डाल सकते हैं? चुकंदर रंग देता है और बारीक कटी गाजर डाल सकते हैं, लेकिन पारंपरिक में आलू, फूलगोभी, मटर, शिमला मिर्च होती है।',
      'भाजी स्मूद क्यों नहीं हो रही? तवे पर और मैश करें और मिलाते समय थोड़ा-थोड़ा पानी डालें।',
      'क्या पाव भाजी फ्रीज कर सकते हैं? हां, भाजी (बिना पाव) को 1 महीने तक फ्रीज करें। पिघलाकर मक्खन के साथ गर्म करें।'
    ],
    nutrition_note_en: 'Per-serving estimates: 380 kcal, 9 g protein, 52 g carbohydrates, 15 g fat, 7 g fiber. Values are approximate estimates from standard food composition tables and may vary by ingredients and cooking method. Not verified lab-tested outcomes.',
    nutrition_note_hi: 'प्रति सर्विंग अनुमान: 380 kcal, 9 g प्रोटीन, 52 g कार्बोहाइड्रेट, 15 g वसा, 7 g फाइबर। ये मानक खाद्य तालिकाओं के अनुमान हैं और सामग्री व पकाने के तरीके के अनुसार बदल सकते हैं। प्रयोगशाला परीक्षण नहीं।',
    last_tested: '[needs real information from the author]',
    last_tested_hi: '[लेखक से वास्तविक जानकारी आवश्यक]'
  },
  {
    id: 'rec-veg-fried-rice',
    slug: 'veg-fried-rice',
    date_published: '2026-12-06',
    date_modified: '2026-12-06',
    title: 'Indo-Chinese Veg Fried Rice',
    title_hi: 'इंडो-चाइनीज़ वेज फ्राइड राइस',
    cuisine_region: 'Indo-Chinese',
    dietary_type: 'veg',
    dietary_tags: ['Vegetarian', 'Vegan Option'],
    category_label: 'Indo-Chinese Favourites',
    difficulty: 'Easy',
    prep_time_mins: 15,
    cook_time_mins: 15,
    cook_time_display: '15 min',
    total_time_mins: 30,
    servings: 4,
    calories: 290,
    protein_g: 7,
    carbs_g: 48,
    fat_g: 8,
    fiber_g: 3,
    rating: 4.5,
    reviews_count: 0,
    featured_today: false,
    festival_tags: ['Weeknight Dinner'],
    image_url: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=1200&q=85',
    substitution_tip: 'Use day-old cooked rice for best results. For vegan, ensure soy sauce has no added animal products.',
    finishing_notes: {
      best_served_with: 'Gobi manchurian, chilli paneer, or a light soup.',
      storage_and_reheating: 'Refrigerator: 2 days in airtight container. Reheat in a hot wok or pan on high heat with a splash of water or oil, stirring quickly to avoid sogginess.'
    },
    ingredients: [
      { name_en: 'Cooked rice (day-old, cooled)', name_hi: 'पका चावल (एक दिन पुराना, ठंडा)', quantity: 3, unit: 'cup', cost_name: 'rice', cost_unit: 'cup', category: 'Grains' },
      { name_en: 'Carrot (finely chopped)', name_hi: 'गाजर (बारीक कटी)', quantity: 0.5, unit: 'cup', cost_name: 'carrot', cost_unit: 'cup', category: 'Vegetables' },
      { name_en: 'Beans (finely chopped)', name_hi: 'बीन्स (बारीक कटी)', quantity: 0.5, unit: 'cup', cost_name: 'beans', cost_unit: 'cup', category: 'Vegetables' },
      { name_en: 'Capsicum (finely chopped)', name_hi: 'शिमला मिर्च (बारीक कटी)', quantity: 0.5, unit: 'cup', cost_name: 'capsicum', cost_unit: 'cup', category: 'Vegetables' },
      { name_en: 'Cabbage (shredded)', name_hi: 'पत्ता गोभी (कटी)', quantity: 0.5, unit: 'cup', cost_name: 'cabbage', cost_unit: 'cup', category: 'Vegetables' },
      { name_en: 'Spring onion (chopped, whites and greens separated)', name_hi: 'स्प्रिंग अनियन (कटा, सफेद और हरा अलग)', quantity: 0.25, unit: 'cup', cost_name: 'spring onion', cost_unit: 'cup', category: 'Vegetables' },
      { name_en: 'Garlic (finely chopped)', name_hi: 'लहसुन (बारीक कटा)', quantity: 1, unit: 'tbsp', cost_name: 'garlic', cost_unit: 'tbsp', category: 'Spices' },
      { name_en: 'Ginger (finely chopped)', name_hi: 'अदरक (बारीक कटा)', quantity: 1, unit: 'tsp', cost_name: 'ginger', cost_unit: 'tsp', category: 'Spices' },
      { name_en: 'Soy sauce', name_hi: 'सोया सॉस', quantity: 1.5, unit: 'tbsp', cost_name: 'soy sauce', cost_unit: 'tbsp', category: 'Sauces' },
      { name_en: 'Vinegar', name_hi: 'विनेगर', quantity: 1, unit: 'tsp', cost_name: 'vinegar', cost_unit: 'tsp', category: 'Sauces' },
      { name_en: 'Black pepper powder', name_hi: 'काली मिर्च पाउडर', quantity: 0.5, unit: 'tsp', cost_name: 'black pepper', cost_unit: 'tsp', category: 'Spices' },
      { name_en: 'Oil', name_hi: 'तेल', quantity: 2, unit: 'tbsp', cost_name: 'oil', cost_unit: 'tbsp', category: 'Fats' },
      { name_en: 'Salt', name_hi: 'नमक', quantity: 0.75, unit: 'tsp', cost_name: 'salt', cost_unit: 'tsp', category: 'Spices' }
    ],
    steps: [
      {
        step_number: 1,
        title_en: 'Prep rice and vegetables',
        title_hi: 'चावल और सब्जियां तैयार करें',
        time_display: '5 mins',
        heat_level: 'No heat',
        timer_seconds: 300,
        instruction_en: 'Use day-old refrigerated rice; break up clumps with your fingers so grains are separate. Finely chop all vegetables uniformly for even cooking. Keep soy sauce, vinegar, pepper, and salt ready near the stove.',
        instruction_hi: 'एक दिन पुराना ठंडा चावल लें; उंगलियों से गांठें तोड़ें ताकि दाने अलग हों। सभी सब्जियां समान आकार में बारीक काटें। सोया सॉस, विनेगर, काली मिर्च और नमक स्टोव के पास रखें।',
        tip_en: 'Cold, dry rice fries better and does not turn mushy.',
        tip_hi: 'ठंडा और सूखा चावल बेहतर फ्राई होता है और गीला नहीं बनता।'
      },
      {
        step_number: 2,
        title_en: 'Stir-fry aromatics and vegetables',
        title_hi: 'खुशबूदार मसाले और सब्जियां भूनें',
        time_display: '6 mins',
        heat_level: 'High flame',
        timer_seconds: 360,
        instruction_en: 'Heat oil in a large wok or wide pan on high flame until shimmering. Add chopped garlic, ginger, and spring onion whites. Stir-fry for 20–30 seconds until fragrant. Add carrots and beans; stir-fry on high heat for 2 minutes. Add capsicum and cabbage; stir-fry for 2 more minutes until vegetables are crisp-tender.',
        instruction_hi: 'कड़ाही में तेल तेज आंच पर गर्म करें जब तक चमके। कटा लहसुन, अदरक और स्प्रिंग अनियन का सफेद भाग डालें। 20–30 सेकंड भूनें। गाजर और बीन्स डालकर तेज आंच पर 2 मिनट भूनें। शिमला मिर्च और पत्ता गोभी डालकर 2 मिनट और भूनें जब तक सब्जियां कुरकुरी-नरम हों।',
        tip_en: 'Keep heat high and stir continuously to avoid burning.',
        tip_hi: 'तेज आंच रखें और लगातार चलाते रहें ताकि जले नहीं।'
      },
      {
        step_number: 3,
        title_en: 'Add rice and sauces',
        title_hi: 'चावल और सॉस डालें',
        time_display: '4 mins',
        heat_level: 'High flame',
        timer_seconds: 240,
        instruction_en: 'Add the cold rice to the wok. Toss and break lumps gently with a spatula. Add soy sauce, vinegar, black pepper, and salt (use less salt if soy sauce is salty). Stir-fry on high heat for 2–3 minutes, tossing constantly so rice heats evenly and gets light toasting on some grains.',
        instruction_hi: 'कड़ाही में ठंडा चावल डालें। स्पैटुला से हल्के हाथ से मिलाएं। सोया सॉस, विनेगर, काली मिर्च और नमक डालें (सोया सॉस नमकीन हो तो कम नमक लें)। तेज आंच पर 2–3 मिनट लगातार चलाते हुए भूनें ताकि चावल समान गर्म हो और कुछ दाने हल्के टोस्ट हों।',
        tip_en: 'Toss quickly; do not let rice sit too long in one spot.',
        tip_hi: 'तेजी से चलाएं; चावल को एक जगह ज्यादा देर न रहने दें।'
      },
      {
        step_number: 4,
        title_en: 'Finish and serve',
        title_hi: 'अंतिम तैयारी और परोसें',
        time_display: '1 min',
        heat_level: 'High flame',
        timer_seconds: 60,
        instruction_en: 'Add spring onion greens and toss for 30 seconds. Taste and adjust seasoning if needed. Turn off heat. Rice grains should look separate, lightly glossy, and smell of soy with a hint of pepper; vegetables should remain crisp-tender.',
        instruction_hi: 'स्प्रिंग अनियन का हरा भाग डालकर 30 सेकंड चलाएं। स्वाद जांचें और जरूरत हो तो समायोजित करें। गैस बंद करें। चावल के दाने अलग, हल्के चमकदार दिखें और सोया-काली मिर्च की खुशबू आए; सब्जियां कुरकुरी-नरम रहें।',
        tip_en: 'Serve immediately for the best texture.',
        tip_hi: 'सबसे अच्छा टेक्सचर पाने के लिए तुरंत परोसें।'
      }
    ],
    helpful_tags: ['✅ Turned Out Perfect', '🌱 Vegetarian', '⏱️ Weeknight Fast', '🍱 Lunchbox Friendly'],
    outcome_tags: ['✅ Turned Out Perfect', '🌱 Vegetarian', '⏱️ Weeknight Fast'],
    troubleshooting: [
      { problem_en: 'Rice turns soggy', cause_en: 'Freshly cooked hot rice used or too much sauce added', fix_en: 'Use day-old cold rice and add sauces gradually while tossing on high heat.' },
      { problem_en: 'Rice sticks to pan', cause_en: 'Pan not hot enough or not enough oil', fix_en: 'Heat wok well before adding oil and keep heat high with constant tossing.' },
      { problem_en: 'Vegetables are mushy', cause_en: 'Overcooked or cut too large', fix_en: 'Cut vegetables finely and stir-fry briefly on high heat to keep crisp-tender.' },
      { problem_en: 'Dish tastes bland', cause_en: 'Insufficient soy sauce or seasoning', fix_en: 'Add soy sauce in small increments and finish with a pinch of pepper and salt to taste.' }
    ],
    ingredient_substitutions: [
      { item_en: 'Soy sauce', item_hi: 'सोया सॉस', substitute_en: 'Tamari (gluten-free)', substitute_hi: 'टमारी (ग्लूटेन-फ्री)', taste_impact_en: 'Similar umami, slightly different saltiness', taste_impact_hi: 'समान उमामी, थोड़ी अलग नमकीनता' },
      { item_en: 'Rice', item_hi: 'चावल', substitute_en: 'Brown rice (cooked and cooled)', substitute_hi: 'ब्राउन राइस (पका और ठंडा)', taste_impact_en: 'Chewier texture, nuttier flavor', taste_impact_hi: 'चबाने योग्य बनावट, नट जैसा स्वाद' }
    ],
    storage_reheating: {
      fridge_days: 2,
      freezer_months: 0,
      reheating_instructions_en: 'Reheat in a hot wok or pan on high heat with 1 tsp oil or a splash of water, tossing quickly for 2–3 minutes until hot. Avoid microwave if possible to prevent sogginess.',
      reheating_instructions_hi: 'हॉट वोक या पैन में तेज आंच पर 1 चम्मच तेल या थोड़ा पानी डालकर 2–3 मिनट तेजी से चलाते हुए गर्म करें। गीला होने से बचाने के लिए माइक्रोवेव से बचें।'
    },
    serving_suggestions_en: 'Serve hot with chilli gobi, manchurian, or tomato ketchup on the side.',
    serving_suggestions_hi: 'गरमागरम चिली गोभी, मंचूरियन या टोमैटो केचप के साथ परोसें।',
    faqs_en: [
      'Can I use freshly cooked rice? Fresh rice is usually too moist; if needed, spread it on a tray and cool in the fridge for 30 minutes before frying.',
      'How do I get restaurant-style smoky flavor? Use a very hot wok, do not overcrowd, and toss quickly; some home cooks add a tiny drop of sesame oil at the end.',
      'Is this recipe vegan? It can be vegan if you use vegan soy sauce and no animal-derived ingredients.',
      'Can I add eggs? Yes, push rice to one side, scramble an egg on the other, then mix in for egg fried rice.',
      'Why does my fried rice taste salty? Soy sauce brands vary; start with less, taste, and adjust. You can balance with a squeeze of lemon.'
    ],
    faqs_hi: [
      'क्या ताजा पका चावल उपयोग कर सकते हैं? ताजा चावल नमी वाला होता है; जरूरत हो तो ट्रे में फैलाकर 30 मिनट फ्रिज में ठंडा करें।',
      'रेस्टोरेंट जैसा स्मोकी फ्लेवर कैसे आए? बहुत गर्म वोक उपयोग करें, भीड़ न करें, तेजी से चलाएं; अंत में थोड़ा तिल का तेल डाल सकते हैं।',
      'क्या यह रेसिपी वेगन है? अगर वेगन सोया सॉस और कोई जानवर से बना तत्व न हो तो वेगन हो सकती है।',
      'क्या अंडा डाल सकते हैं? हां, चावल को एक तरफ करें, दूसरी तरफ अंडा भूनें फिर मिलाएं।',
      'फ्राइड राइस नमकीन क्यों लगता है? सोया सॉस ब्रांड अलग होते हैं; कम डालकर टेस्ट करें। नींबू का रस मिलाकर बैलेंस कर सकते हैं।'
    ],
    nutrition_note_en: 'Per-serving estimates: 290 kcal, 7 g protein, 48 g carbohydrates, 8 g fat, 3 g fiber. Values are approximate estimates from standard food composition tables and may vary by ingredients and cooking method. Not verified lab-tested outcomes.',
    nutrition_note_hi: 'प्रति सर्विंग अनुमान: 290 kcal, 7 g प्रोटीन, 48 g कार्बोहाइड्रेट, 8 g वसा, 3 g फाइबर। ये मानक खाद्य तालिकाओं के अनुमान हैं और सामग्री व पकाने के तरीके के अनुसार बदल सकते हैं। प्रयोगशाला परीक्षण नहीं।',
    last_tested: '[needs real information from the author]',
    last_tested_hi: '[लेखक से वास्तविक जानकारी आवश्यक]'
  },
  {
    id: 'rec-gulab-jamun',
    slug: 'gulab-jamun',
    date_published: '2026-12-06',
    date_modified: '2026-12-06',
    title: 'Khoya Gulab Jamun with Sugar Syrup',
    title_hi: 'खोया गुलाब जामुन शुगर सिरप के साथ',
    cuisine_region: 'Indian Sweets',
    dietary_type: 'veg',
    dietary_tags: ['Vegetarian'],
    category_label: 'Festive Sweets',
    difficulty: 'Medium',
    prep_time_mins: 25,
    cook_time_mins: 35,
    cook_time_display: '35 min',
    total_time_mins: 60,
    servings: 6,
    calories: 180,
    protein_g: 4,
    carbs_g: 30,
    fat_g: 6,
    fiber_g: 0,
    rating: 4.9,
    reviews_count: 0,
    featured_today: false,
    festival_tags: ['Diwali', 'Eid Special', 'Celebration'],
    image_url: 'https://images.unsplash.com/photo-1666190072053-c2b7f5b1c1c9?auto=format&fit=crop&w=1200&q=85',
    substitution_tip: 'If khoya is unavailable, use milk powder dough (milk powder, maida, ghee, milk) as an alternative, but texture will differ slightly.',
    finishing_notes: {
      best_served_with: 'Warm or at room temperature, garnished with chopped pistachios or almonds.',
      storage_and_reheating: 'Refrigerator: 5 days in syrup in airtight container. Serve warm by gently heating in syrup on low heat for a few minutes, or bring to room temperature.'
    },
    ingredients: [
      { name_en: 'Khoya (mawa), crumbled', name_hi: 'खोया (मावा), कसा हुआ', quantity: 1.5, unit: 'cup', cost_name: 'khoya', cost_unit: 'cup', category: 'Dairy' },
      { name_en: 'Maida (all-purpose flour)', name_hi: 'मैदा', quantity: 3, unit: 'tbsp', cost_name: 'maida', cost_unit: 'tbsp', category: 'Grains' },
      { name_en: 'Baking soda', name_hi: 'बेकिंग सोडा', quantity: 0.25, unit: 'tsp', cost_name: 'baking soda', cost_unit: 'tsp', category: 'Spices' },
      { name_en: 'Milk (as needed for dough)', name_hi: 'दूध (आवश्यकतानुसार)', quantity: 2, unit: 'tbsp', cost_name: 'milk', cost_unit: 'tbsp', category: 'Dairy' },
      { name_en: 'Ghee or oil (for frying)', name_hi: 'घी या तेल (तलने के लिए)', quantity: 2, unit: 'cups', cost_name: 'ghee', cost_unit: 'cup', category: 'Fats' },
      { name_en: 'Sugar', name_hi: 'चीनी', quantity: 2, unit: 'cup', cost_name: 'sugar', cost_unit: 'cup', category: 'Pantry' },
      { name_en: 'Water (for syrup)', name_hi: 'पानी (सिरप के लिए)', quantity: 2, unit: 'cup', cost_name: 'water', cost_unit: 'cup', category: 'Pantry' },
      { name_en: 'Cardamom powder', name_hi: 'इलायची पाउडर', quantity: 0.5, unit: 'tsp', cost_name: 'cardamom', cost_unit: 'tsp', category: 'Spices' },
      { name_en: 'Rose water (optional)', name_hi: 'गुलाब जल (वैकल्पिक)', quantity: 1, unit: 'tsp', cost_name: 'rose water', cost_unit: 'tsp', category: 'Pantry' },
      { name_en: 'Saffron strands (optional)', name_hi: 'केसर (वैकल्पिक)', quantity: 5, unit: 'piece', cost_name: 'saffron', cost_unit: 'piece', category: 'Spices' }
    ],
    steps: [
      {
        step_number: 1,
        title_en: 'Prepare sugar syrup',
        title_hi: 'चीनी का सिरप तैयार करें',
        time_display: '12 mins',
        heat_level: 'Medium flame',
        timer_seconds: 720,
        instruction_en: 'In a wide pan, combine 2 cups sugar and 2 cups water. Bring to a boil, stirring until sugar dissolves. Simmer for 8–10 minutes until syrup reaches one-string consistency: when a drop is cooled slightly and pressed between thumb and finger, a single thread forms and breaks with slight effort. Add cardamom powder, saffron (if using), and rose water. Turn off heat and keep warm.',
        instruction_hi: 'चौड़े पैन में 2 कप चीनी और 2 कप पानी मिलाएं। उबालें और घुलने तक चलाएं। 8–10 मिनट धीमी आंच पर पकाएं जब तक एक तार की चाशनी बने: थोड़ा ठंडा करके अंगूठे और उंगली के बीच खींचें तो एक तार बने और हल्के दबाव में टूटे। इलायची, केसर (यदि उपयोग करें) और गुलाब जल डालें। गैस बंद कर गर्म रखें।',
        tip_en: 'Syrup should be warm (not boiling hot) when adding fried jamuns.',
        tip_hi: 'तले जामुन डालते समय सिरप गर्म होना चाहिए, उबलता नहीं।'
      },
      {
        step_number: 2,
        title_en: 'Make smooth dough',
        title_hi: 'नरम आटा गूंथें',
        time_display: '8 mins',
        heat_level: 'No heat',
        timer_seconds: 480,
        instruction_en: 'Crumble khoya well to remove lumps. Add maida and baking soda; mix gently with fingertips. Add milk 1 teaspoon at a time and bring together into a soft, smooth dough. Do not knead hard; overworking makes jamuns dense. Cover and rest for 5 minutes.',
        instruction_hi: 'खोया को अच्छी तरह कूटकर गांठें हटाएं। मैदा और बेकिंग सोडा मिलाएं; उंगलियों से हल्के हाथ से मिलाएं। 1 चम्मच दूध डालकर नरम, चिकना आटा गूंथें। ज्यादा जोर से न गूंथें; ज्यादा गूंधने से जामुन सख्त हो जाते हैं। ढककर 5 मिनट रखें।',
        tip_en: 'Dough should be soft and slightly sticky; if too dry, add a few drops of milk.',
        tip_hi: 'आटा नरम और थोड़ा चिपचिपा होना चाहिए; सूखा लगे तो बूंद-बूंद दूध डालें।'
      },
      {
        step_number: 3,
        title_en: 'Shape and fry on low heat',
        title_hi: 'गोल करें और धीमी आंच पर तलें',
        time_display: '15 mins',
        heat_level: 'Low flame',
        timer_seconds: 900,
        instruction_en: 'Divide dough into small equal portions and roll into smooth balls with no cracks (cracks cause breaking in oil). Heat ghee or oil on very low flame; test with a small piece—it should rise slowly. Fry jamuns in batches, gently stirring, for 8–10 minutes until evenly deep golden brown. Remove and drain briefly.',
        instruction_hi: 'आटे को बराबर छोटे हिस्सों में बांटकर बिना दरार के चिकनी गोलियां बनाएं (दरार से तेल में फट सकते हैं)। घी या तेल बहुत धीमी आंच पर गर्म करें; एक छोटा टुकड़ा डालकर देखें—धीरे ऊपर आए। बैच में जामुन डालकर धीरे चलाते हुए 8–10 मिनट सुनहरा भूरा होने तक तलें। निकालकर थोड़ा छान लें।',
        tip_en: 'Low and slow frying gives even color and cooked centers.',
        tip_hi: 'धीमी आंच पर धीरे तलने से रंग समान आता है और अंदर से पकते हैं।'
      },
      {
        step_number: 4,
        title_en: 'Soak in warm syrup',
        title_hi: 'गर्म सिरप में भिगोएं',
        time_display: '20 mins (soaking)',
        heat_level: 'No heat (soaking)',
        timer_seconds: 1200,
        instruction_en: 'Add warm (not hot) fried jamuns to the warm sugar syrup. Soak for at least 20 minutes, gently turning once, until they absorb syrup and swell slightly. They should feel soft when pressed gently. Serve warm or at room temperature.',
        instruction_hi: 'तले जामुन को गर्म (उबलता नहीं) चीनी के सिरप में डालें। कम से कम 20 मिनट भिगोएं, बीच में एक बार हल्का घुमाएं। जामुन नरम हो जाएंगे और सिरप सोख लेंगे। गर्म या कमरे के तापमान पर परोसें।',
        tip_en: 'Do not add hot jamuns to very hot syrup or they may break; match warm temperatures.',
        tip_hi: 'बहुत गर्म जामुन बहुत गर्म सिरप में न डालें, टूट सकते हैं; तापमान लगभग समान रखें।'
      }
    ],
    helpful_tags: ['✅ Turned Out Perfect', '🌱 Vegetarian', '🎉 Festival Sweet', '🍬 Make Ahead'],
    outcome_tags: ['✅ Turned Out Perfect', '🌱 Vegetarian', '🎉 Festival Sweet'],
    troubleshooting: [
      { problem_en: 'Jamuns break in oil', cause_en: 'Cracks in dough balls or oil too hot', fix_en: 'Roll balls smoothly without cracks and fry on very low heat.' },
      { problem_en: 'Jamuns remain hard inside', cause_en: 'Fried on high heat or dough too dry', fix_en: 'Fry slowly on low heat and ensure dough is soft with enough milk.' },
      { problem_en: 'Jamuns do not absorb syrup', cause_en: 'Syrup too thick or jamuns added when cold', fix_en: 'Maintain one-string consistency and add jamuns to warm syrup.' },
      { problem_en: 'Jamuns turn dense', cause_en: 'Over-kneaded dough or too much maida', fix_en: 'Mix gently just until combined and measure maida accurately.' }
    ],
    ingredient_substitutions: [
      { item_en: 'Khoya', item_hi: 'खोया', substitute_en: 'Milk powder dough (1 cup milk powder + 2 tbsp maida + 1 tbsp ghee + milk)', substitute_hi: 'मिल्क पाउडर आटा (1 कप मिल्क पाउडर + 2 चम्मच मैदा + 1 चम्मच घी + दूध)', taste_impact_en: 'Slightly different flavor and texture, still pleasant', taste_impact_hi: 'थोड़ा अलग स्वाद और बनावट, फिर भी अच्छा' },
      { item_en: 'Rose water', item_hi: 'गुलाब जल', substitute_en: 'Kewra water (few drops)', substitute_hi: 'केवड़ा जल (कुछ बूंदें)', taste_impact_en: 'Different floral aroma', taste_impact_hi: 'अलग फूलों की खुशबू' }
    ],
    storage_reheating: {
      fridge_days: 5,
      freezer_months: 1,
      reheating_instructions_en: 'Store in syrup in an airtight container in fridge for up to 5 days. To serve warm, heat gently in syrup on low heat for 3–5 minutes. Can be frozen in syrup for up to 1 month; thaw in fridge overnight.',
      reheating_instructions_hi: 'सिरप सहित एयरटाइट डिब्बे में फ्रिज में 5 दिन रख सकते हैं। गर्म करने के लिए सिरप में धीमी आंच पर 3–5 मिनट गर्म करें। सिरप सहित 1 महीने तक फ्रीज कर सकते हैं; रातभर फ्रिज में पिघलाएं।'
    },
    serving_suggestions_en: 'Serve warm or at room temperature, garnished with chopped pistachios, almonds, or edible silver leaf.',
    serving_suggestions_hi: 'गर्म या कमरे के तापमान पर कटे पिस्ता, बादाम या चांदी के वर्क से सजाकर परोसें।',
    faqs_en: [
      'How do I know sugar syrup is one-string consistency? Cool a drop on a spoon, then press between thumb and finger; a single thread forms and breaks with gentle pressure.',
      'Why did my jamuns crack while frying? Dough balls had cracks or were rolled unevenly; smooth them well and avoid dry dough.',
      'Can I use store-bought khoya? Yes, use fresh unsweetened khoya. Crumble and check for any hard bits before mixing.',
      'Can I make gulab jamun ahead? Yes, they taste better after soaking for a few hours or overnight in syrup in the fridge.',
      'How do I prevent jamuns from becoming hard? Do not over-knead dough, fry on low heat, and soak in warm (not cold) syrup for adequate time.'
    ],
    faqs_hi: [
      'एक तार की चाशनी कैसे पहचानें? चम्मच पर बूंद ठंडी करें, अंगूठे-उंगली के बीच खींचें; एक तार बने और हल्के दबाव में टूटे।',
      'तलते समय जामुन क्यों फटे? आटे की गोलियों में दरार थी या असमान बनी थीं; चिकनी बनाएं और आटा सूखा न रखें।',
      'क्या बाजार का खोया उपयोग कर सकते हैं? हां, ताजा बिना मिठास वाला खोया लें। मिलाने से पहले गांठें हटा दें।',
      'क्या गुलाब जामुन पहले से बना सकते हैं? हां, सिरप में कुछ घंटे या रातभर रखने से स्वाद बढ़ता है।',
      'जामुन सख्त होने से कैसे रोकें? आटा ज्यादा न गूंथें, धीमी आंच पर तलें और गर्म सिरप में पर्याप्त समय भिगोएं।'
    ],
    nutrition_note_en: 'Per-serving estimates: 180 kcal, 4 g protein, 30 g carbohydrates, 6 g fat, 0 g fiber. Values are approximate estimates from standard food composition tables and may vary by ingredients and cooking method. Not verified lab-tested outcomes.',
    nutrition_note_hi: 'प्रति सर्विंग अनुमान: 180 kcal, 4 g प्रोटीन, 30 g कार्बोहाइड्रेट, 6 g वसा, 0 g फाइबर। ये मानक खाद्य तालिकाओं के अनुमान हैं और सामग्री व पकाने के तरीके के अनुसार बदल सकते हैं। प्रयोगशाला परीक्षण नहीं।',
    last_tested: '[needs real information from the author]',
    last_tested_hi: '[लेखक से वास्तविक जानकारी आवश्यक]'
  }
`;

const match = content.match(/const RAW_RECIPES = \[([\s\S]*?)\];\s*$/);
if (!match) {
  console.error('Could not find RAW_RECIPES end');
  process.exit(1);
}

const before = content.slice(0, match.index + match[0].length - 2);
const after = content.slice(match.index + match[0].length - 2);
const updated = before + ',\n' + recipes + '\n' + after;
fs.writeFileSync(path, updated, 'utf8');
console.log('Done');
