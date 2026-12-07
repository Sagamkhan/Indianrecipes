import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Flame, Search, Star, ChefHat, Users, Clock, Heart, 
  ArrowRight, Sparkles, Check, ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Scale, 
  ShieldCheck, CheckCircle2, Calendar, Utensils, Award, 
  Camera, FileText, Lock, Sliders, RotateCcw
} from 'lucide-react';
import { useRecipes } from '../context/RecipeContext';
import { useLanguage } from '../context/LanguageContext';
import { INDIAN_VEGETABLES, matchRecipesByVegetables } from '../data/fridgeVegetables';
import RecipeImage from '../components/RecipeImage';
import SEOHead from '../components/SEOHead';
import TrendingDiscoverySection from '../components/TrendingDiscoverySection';
import { HOMEPAGE_METADATA } from '../utils/seoMetadata';
import { generateWebSiteJsonLd, generateOrganizationJsonLd, generateItemListJsonLd } from '../utils/homepageSchemas';
import { getCleanRecipeTitle, getCleanRecipeDescription } from '../data/recipeTitlesI18n';
import { 
  formatTimeDisplay, 
  formatDifficulty, 
  formatServingsText, 
  formatCookedToday, 
  getLocalizedFestivalLabel 
} from '../utils/localizationFormatters';

// Rock-solid Fallback Placeholder Image (Guarantees zero broken icons or collapsed cards)
const DEFAULT_RECIPE_IMAGE = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80';

// Live Animated Ticker Messages for Hero Header
const HERO_TICKERS = [
  { badge: "India's 1st", icon: "🇮🇳", text: "India's 1st AI Smart Cooking & Pantry Platform" },
  { badge: "100% Tested", icon: "🔥", text: "57 Authentic Indian Recipes with Live Timers" },
  { badge: "Smart Pantry", icon: "🥗", text: "What's In My Fridge: Instant Zero-Waste Cooking" },
  { badge: "Exact Cost", icon: "₹", text: "Live Dish Cost Calculator & Serving Auto-Scaler" }
];

const HERO_TICKERS_HI = [
  { badge: "भारत का पहला", icon: "🇮🇳", text: "भारत का पहला स्मार्ट भारतीय रसोई और पैंट्री प्लेटफॉर्म" },
  { badge: "100% परखी हुई", icon: "🔥", text: "35 प्रामाणिक भारतीय रेसिपीज़ और लाइव टाइमर" },
  { badge: "स्मार्ट पैंट्री", icon: "🥗", text: "फ्रिज में क्या है: बिना किसी बर्बादी के तुरंत कुकिंग" },
  { badge: "सटीक लागत", icon: "₹", text: "लाइव राशन लागत कैलकुलेटर और सामग्री परिवर्तक" }
];

// Curated Hero Touch-Swipe & Auto-Slide Carousel Recipes (India's Top 5 Trending Recipes)
const HERO_SLIDER_RECIPES = [
  {
    id: 'trending-1',
    slug: 'hyderabadi-dum-biryani',
    rank: '#1 Trending in India',
    rankNumber: '01',
    title: 'Hyderabadi Shahi Dum Biryani',
    shortTitle: 'Shahi Dum Biryani',
    categoryLabel: '🔥 #1 Trending Dish',
    cuisine_region: 'Hyderabadi',
    cook_time_display: '45 min',
    prep_time_mins: 35,
    cook_time_mins: 45,
    difficulty: 'Medium',
    rating: 4.9,
    reviews: 1840,
    cooked_today: '1,840+ cooked today',
    trendBadge: '👑 National #1 Viral Dish',
    subtitle: 'Slow Cooked Spices',
    accentBadge: 'Dum Handi Special',
    image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=750&auto=format&fit=crop&q=72',
    description: 'Slow-cooked dum biryani layered with saffron-infused long grain basmati rice, crispy golden fried onions, desi ghee, and whole spices.'
  },
  {
    id: 'trending-2',
    slug: 'paneer-butter-masala',
    rank: '#2 Trending in India',
    rankNumber: '02',
    title: 'Restaurant Style Paneer Butter Masala',
    shortTitle: 'Paneer Butter Masala',
    categoryLabel: '🧈 #2 Trending Gravy',
    cuisine_region: 'North Indian',
    cook_time_display: '25 min',
    prep_time_mins: 15,
    cook_time_mins: 25,
    difficulty: 'Easy',
    rating: 4.9,
    reviews: 1520,
    cooked_today: '1,520+ cooked today',
    trendBadge: '🧈 Most Loved Veg Gravy',
    subtitle: 'Rich Cashew Makhani Gravy',
    accentBadge: 'Vegetarian Favorite',
    image_url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&auto=format&fit=crop&q=70',
    description: 'Velvety smooth tomato-cashew makhani gravy with tender cottage cheese cubes, finished with fragrant kasuri methi and fresh cream.'
  },
  {
    id: 'trending-3',
    slug: 'mutton-curry',
    rank: '#3 Trending in India',
    rankNumber: '03',
    title: 'Kolkata Shahi Mutton Dum Biryani',
    shortTitle: 'Kolkata Mutton Biryani',
    categoryLabel: '🍖 #3 Trending Feast',
    cuisine_region: 'Mughlai',
    cook_time_display: '60 min',
    prep_time_mins: 30,
    cook_time_mins: 60,
    difficulty: 'Hard',
    rating: 4.9,
    reviews: 1420,
    cooked_today: '1,420+ cooked today',
    trendBadge: '✨ Heritage Feast',
    subtitle: 'Fragrant Saffron & Meetha Ittar',
    accentBadge: 'Heritage',
    image_url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&auto=format&fit=crop&q=70',
    description: 'Tender baby goat pieces cooked in aromatic spices with fragrant saffron basmati rice, golden potatoes, and meetha ittar.'
  },
  {
    id: 'trending-4',
    slug: 'butter-chicken',
    rank: '#4 Trending in India',
    rankNumber: '04',
    title: 'Delhi Shahi Butter Chicken Makhani',
    shortTitle: 'Butter Chicken',
    categoryLabel: '🍗 #4 Trending Classic',
    cuisine_region: 'Delhi',
    cook_time_display: '35 min',
    prep_time_mins: 20,
    cook_time_mins: 35,
    difficulty: 'Medium',
    rating: 4.8,
    reviews: 1680,
    cooked_today: '1,680+ cooked today',
    trendBadge: '🍗 All-Time National Favorite',
    subtitle: 'Silky Velvet Makhani',
    accentBadge: 'Chef Signature',
    image_url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&auto=format&fit=crop&q=70',
    description: 'Charred tandoori chicken tikka pieces in a silky, mildly sweet buttery tomato gravy infused with fenugreek.'
  },
  {
    id: 'trending-5',
    slug: 'gulab-jamun',
    rank: '#5 Trending in India',
    rankNumber: '05',
    title: 'Shahi Kesari Sheer Khurma',
    shortTitle: 'Sheer Khurma',
    categoryLabel: '🍨 #5 Trending Dessert',
    cuisine_region: 'North Indian',
    cook_time_display: '25 min',
    prep_time_mins: 15,
    cook_time_mins: 25,
    difficulty: 'Easy',
    rating: 4.9,
    reviews: 950,
    cooked_today: '950+ cooked today',
    trendBadge: '✨ Festive Sweet',
    subtitle: 'Whole Milk & Roasted Nuts',
    accentBadge: 'Festive Delight',
    image_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=70',
    description: 'Traditional rich festive dessert made with whole milk, fine roasted vermicelli, soaked dry dates, and ghee-roasted nuts.'
  }
];

// Festival & Special Day Categories
const FESTIVAL_CATEGORIES = [
  { id: 'all', label: 'All Specials', icon: '✨', path: '/festivals' },
  { id: 'diwali', label: 'Diwali', icon: '🪔', path: '/festival/diwali-special-recipes' },
  { id: 'eid', label: 'Eid Special', icon: '🌙', path: '/festival/eid-special-recipes' },
  { id: 'holi', label: 'Holi', icon: '🎨', path: '/festival/holi-special-recipes' },
  { id: 'navratri', label: 'Navratri / Vrat', icon: '🙏', path: '/festival/navratri-durga-puja-special-recipes' },
  { id: 'ganesh-chaturthi', label: 'Ganesh Utsav', icon: '🐘', path: '/festival/ganesh-chaturthi-special-recipes' },
  { id: 'pongal-makar-sankranti', label: 'Makar Sankranti', icon: '🌾', path: '/festival/pongal-makar-sankranti-special-recipes' },
  { id: 'onam', label: 'Onam Sadya', icon: '🍃', path: '/festival/onam-special-recipes' },
];

// Rich Festival & Special Day Recipes Database
const FESTIVAL_RECIPES = [
  // Diwali
  {
    id: 'diwali-1',
    slug: 'kaju-katli',
    title: 'Silver Leaf Kaju Katli',
    category: 'diwali',
    categoryLabel: 'Diwali Special',
    prepTime: '20 min',
    cookTime: '15 min',
    difficulty: 'Easy',
    rating: 4.9,
    reviews: 642,
    image_url: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800&auto=format&fit=crop&q=80',
    description: 'Diamond cut delicate cashew fudge infused with cardamom and topped with traditional silver vark.',
    cuisine_region: 'North Indian',
    dietary_type: 'veg',
    servings: 6,
    ingredients: [
      { name: 'Cashew nuts (Kaju)', quantity: 250, unit: 'g' },
      { name: 'Sugar', quantity: 150, unit: 'g' },
      { name: 'Cardamom powder', quantity: 0.5, unit: 'tsp' },
      { name: 'Pure Ghee', quantity: 1, unit: 'tbsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Grind cashews into a fine dry powder without making it oily.', timer_seconds: 120, tip: 'Pulse in 5-second bursts.' },
      { step_number: 2, instruction: 'Dissolve sugar in water to make a one-string syrup, then mix cashew powder.', timer_seconds: 360, tip: 'Keep flame low and stir continuously.' },
      { step_number: 3, instruction: 'Knead warm dough on butter paper, roll flat, apply silver leaf, and slice diamonds.', timer_seconds: 300, tip: 'Slice while dough is still slightly warm.' }
    ]
  },
  {
    id: 'diwali-2',
    slug: 'besan-ladoo',
    title: 'Ghee Roasted Besan Ladoo',
    category: 'diwali',
    categoryLabel: 'Diwali Special',
    prepTime: '15 min',
    cookTime: '30 min',
    difficulty: 'Easy',
    rating: 4.8,
    reviews: 498,
    image_url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Laddu_Sweet.JPG/960px-Laddu_Sweet.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    description: 'Aromatic roasted gram flour spherical sweets flavored with green cardamom, roasted almonds, and desi ghee.',
    cuisine_region: 'North Indian',
    dietary_type: 'veg',
    servings: 8,
    ingredients: [
      { name: 'Besan (Gram Flour)', quantity: 2, unit: 'cups' },
      { name: 'Desi Ghee', quantity: 0.75, unit: 'cup' },
      { name: 'Boora / Tagar Sugar', quantity: 1, unit: 'cup' },
      { name: 'Cardamom & Almonds', quantity: 2, unit: 'tbsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Roast besan in desi ghee over low heat until nutty and golden brown.', timer_seconds: 900, tip: 'Never roast on high flame.' },
      { step_number: 2, instruction: 'Cool to lukewarm temperature, mix in tagar sugar and crushed cardamom.', timer_seconds: 300, tip: 'Warm flour melts sugar, so cool first.' },
      { step_number: 3, instruction: 'Shape firmly into tight round ladoos and garnish with almond slivers.', timer_seconds: 360, tip: 'Roll between palms for a glossy finish.' }
    ]
  },
  {
    id: 'diwali-3',
    slug: 'mawa-gujiya',
    title: 'Crispy Mawa Gujiya',
    category: 'diwali',
    categoryLabel: 'Diwali Special',
    prepTime: '30 min',
    cookTime: '25 min',
    difficulty: 'Medium',
    rating: 4.9,
    reviews: 580,
    image_url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Gujhia.JPG/960px-Gujhia.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    description: 'Crispy golden pastry pockets stuffed with slow-roasted khoya (mawa), dry coconut, raisins, and pistachios.',
    cuisine_region: 'Awadhi',
    dietary_type: 'veg',
    servings: 6,
    ingredients: [
      { name: 'All Purpose Flour (Maida)', quantity: 250, unit: 'g' },
      { name: 'Fresh Mawa (Khoya)', quantity: 200, unit: 'g' },
      { name: 'Powdered Sugar', quantity: 100, unit: 'g' },
      { name: 'Ghee for frying', quantity: 300, unit: 'ml' }
    ],
    steps: [
      { step_number: 1, instruction: 'Knead firm maida dough with ghee moyan and rest covered for 20 mins.', timer_seconds: 600, tip: 'Adequate ghee moyan helps create a flaky crust.' },
      { step_number: 2, instruction: 'Roast mawa until fragrant pink, cool and mix with sugar and chopped dry fruits.', timer_seconds: 400, tip: 'Do not overheat mawa.' },
      { step_number: 3, instruction: 'Roll thin puris, stuff with mawa, crimp edges with fork or mould, and deep fry golden.', timer_seconds: 500, tip: 'Fry on medium-low flame for crispy crust.' }
    ]
  },

  // Eid Special
  {
    id: 'eid-1',
    slug: 'hyderabadi-dum-biryani',
    title: 'Hyderabadi Chicken Dum Biryani',
    category: 'eid',
    categoryLabel: 'Eid Special',
    prepTime: '30 min',
    cookTime: '45 min',
    difficulty: 'Medium',
    rating: 5.0,
    reviews: 980,
    image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    description: 'Slow-cooked layered basmati rice and marinated tender chicken sealed with dough and steamed on fragrant dum.',
    cuisine_region: 'Hyderabadi',
    dietary_type: 'non_veg',
    servings: 5,
    ingredients: [
      { name: 'Basmati Rice', quantity: 500, unit: 'g' },
      { name: 'Chicken', quantity: 700, unit: 'g' },
      { name: 'Fried Onions (Birista)', quantity: 1, unit: 'cup' },
      { name: 'Saffron Milk', quantity: 0.25, unit: 'cup' },
      { name: 'Yogurt & Biryani Masala', quantity: 4, unit: 'tbsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Marinate chicken with yogurt, biryani spices, mint, coriander, and golden onions for 1 hour.', timer_seconds: 1800, tip: 'Longer marination tenderizes meat.' },
      { step_number: 2, instruction: 'Parboil whole-spice scented basmati rice to exactly 70% doneness and drain.', timer_seconds: 420, tip: 'Rice should still have a firm grain bite.' },
      { step_number: 3, instruction: 'Layer marinated chicken and rice with saffron milk and ghee; seal pot with foil and steam on dum.', timer_seconds: 1500, tip: 'First 5 mins high flame, then 20 mins on lowest heat.' }
    ]
  },
  {
    id: 'eid-2',
    slug: 'mutton-curry',
    title: 'Kolkata Shahi Mutton Dum Biryani',
    category: 'eid',
    categoryLabel: 'Eid Special',
    prepTime: '40 min',
    cookTime: '60 min',
    difficulty: 'Hard',
    rating: 4.9,
    reviews: 615,
    image_url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&auto=format&fit=crop&q=80',
    description: 'Tender baby goat pieces cooked in aromatic spices with fragrant saffron basmati rice, golden potatoes, and meetha ittar.',
    cuisine_region: 'Kolkata',
    dietary_type: 'non_veg',
    servings: 6,
    ingredients: [
      { name: 'Mutton (Goat Meat)', quantity: 800, unit: 'g' },
      { name: 'Long Grain Basmati', quantity: 500, unit: 'g' },
      { name: 'Fried Halved Potatoes', quantity: 3, unit: 'pieces' },
      { name: 'Kewra & Meetha Ittar', quantity: 3, unit: 'drops' },
      { name: 'Desi Ghee', quantity: 4, unit: 'tbsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Slow-cook marinated mutton with whole spices and brown onion paste until 85% tender.', timer_seconds: 2400, tip: 'Slow braising locks in bone marrow juices.' },
      { step_number: 2, instruction: 'Boil aromatic basmati rice with cloves, green cardamom, and bay leaves until 75% done.', timer_seconds: 420, tip: 'Strain immediately onto a wide platter.' },
      { step_number: 3, instruction: 'Layer mutton gravy, fried potatoes, rice, saffron milk, and meetha ittar; steam on dum over tawa.', timer_seconds: 1800, tip: 'Keep a heavy weight on the lid during dum.' }
    ]
  },
  {
    id: 'eid-3',
    slug: 'gulab-jamun',
    title: 'Shahi Sheer Khurma',
    category: 'eid',
    categoryLabel: 'Eid Special',
    prepTime: '15 min',
    cookTime: '25 min',
    difficulty: 'Easy',
    rating: 4.9,
    reviews: 432,
    image_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80',
    description: 'Traditional rich festive Eid dessert made with whole milk, fine roasted vermicelli, soaked dry dates (chhuara), and nuts.',
    cuisine_region: 'Mughlai',
    dietary_type: 'veg',
    servings: 4,
    ingredients: [
      { name: 'Full Cream Milk', quantity: 1, unit: 'liter' },
      { name: 'Fine Seviyan (Vermicelli)', quantity: 70, unit: 'g' },
      { name: 'Dry Dates (Chhuara)', quantity: 5, unit: 'pieces' },
      { name: 'Ghee & Mixed Nuts', quantity: 3, unit: 'tbsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Soak sliced dry dates in warm milk for 30 mins; roast nuts and seviyan in ghee until golden.', timer_seconds: 300, tip: 'Roast seviyan gently to avoid burning.' },
      { step_number: 2, instruction: 'Bring whole milk to a rolling boil and simmer on low heat until reduced by one-fourth.', timer_seconds: 720, tip: 'Stir bottom frequently.' },
      { step_number: 3, instruction: 'Add roasted seviyan, dates, nuts, sugar, and crushed cardamom; simmer for 8 minutes until creamy.', timer_seconds: 480, tip: 'Serve warm or chilled.' }
    ]
  },

  // Holi
  {
    id: 'holi-1',
    slug: 'gulab-jamun',
    title: 'Kesari Badaam Thandai',
    category: 'holi',
    categoryLabel: 'Holi Special',
    prepTime: '15 min',
    cookTime: '10 min',
    difficulty: 'Easy',
    rating: 4.8,
    reviews: 380,
    image_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80',
    description: 'Cooling Holi drink infused with ground almonds, fennel seeds, watermelon seeds, black pepper, and saffron.',
    cuisine_region: 'Banarasi',
    dietary_type: 'veg',
    servings: 4,
    ingredients: [
      { name: 'Chilled Milk', quantity: 1, unit: 'liter' },
      { name: 'Almonds & Pistachios', quantity: 0.5, unit: 'cup' },
      { name: 'Fennel (Saunf)', quantity: 1.5, unit: 'tbsp' },
      { name: 'Black Peppercorns', quantity: 1, unit: 'tsp' },
      { name: 'Kesar & Rose Petals', quantity: 1, unit: 'pinch' }
    ],
    steps: [
      { step_number: 1, instruction: 'Soak almonds, poppy seeds, fennel, and melon seeds in warm water for 2 hours.', timer_seconds: 300, tip: 'Peel almond skins for extra smooth drink.' },
      { step_number: 2, instruction: 'Grind into an ultra-smooth aromatic paste with black pepper and rose water.', timer_seconds: 240, tip: 'Add a splash of milk while grinding.' },
      { step_number: 3, instruction: 'Whisk paste with chilled boiled milk and saffron; strain and serve over crushed ice.', timer_seconds: 180, tip: 'Chill for 1 hour before serving.' }
    ]
  },
  {
    id: 'holi-2',
    slug: 'delhi-style-crispy-aloo-tikki-chaat',
    title: 'Delhi Dahi Bhalla Chaat',
    category: 'holi',
    categoryLabel: 'Holi Special',
    prepTime: '30 min',
    cookTime: '20 min',
    difficulty: 'Medium',
    rating: 4.9,
    reviews: 512,
    image_url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
    description: 'Soft urad dal vadas soaked in whipped yogurt, topped with tangy imli chutney and roasted cumin.',
    cuisine_region: 'Delhi Street Food',
    dietary_type: 'veg',
    servings: 5,
    ingredients: [
      { name: 'Urad Dal (Split Black Gram)', quantity: 1, unit: 'cup' },
      { name: 'Thick Curd (Dahi)', quantity: 500, unit: 'g' },
      { name: 'Sweet Tamarind Chutney', quantity: 4, unit: 'tbsp' },
      { name: 'Roasted Cumin & Chaat Masala', quantity: 2, unit: 'tsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Grind soaked urad dal with minimal water and beat vigorously until light and fluffy.', timer_seconds: 600, tip: 'Drop a small ball in water—if it floats, batter is ready.' },
      { step_number: 2, instruction: 'Deep fry rounded dumplings in medium oil until pale gold, then soak immediately in warm salted water.', timer_seconds: 420, tip: 'Water soak squeezes out excess oil.' },
      { step_number: 3, instruction: 'Squeeze water gently, submerge in sweetened curd, and drizzle with tamarind-mint chutneys.', timer_seconds: 240, tip: 'Dust roasted cumin on top.' }
    ]
  },
  {
    id: 'holi-3',
    slug: 'mawa-gujiya',
    title: 'Holi Khoya & Dry-Fruit Gujiya',
    category: 'holi',
    categoryLabel: 'Holi Special',
    prepTime: '25 min',
    cookTime: '20 min',
    difficulty: 'Medium',
    rating: 4.9,
    reviews: 440,
    image_url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Gujhia.JPG/960px-Gujhia.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    description: 'Festive crescent-shaped dumplings with a flaky pastry shell stuffed with roasted khoya, grated coconut, and cardamom.',
    cuisine_region: 'North Indian',
    dietary_type: 'veg',
    servings: 6,
    ingredients: [
      { name: 'Maida Flour', quantity: 250, unit: 'g' },
      { name: 'Mawa (Khoya)', quantity: 200, unit: 'g' },
      { name: 'Dry Coconut & Dry Fruits', quantity: 0.5, unit: 'cup' },
      { name: 'Desi Ghee', quantity: 250, unit: 'ml' }
    ],
    steps: [
      { step_number: 1, instruction: 'Make firm maida dough with ghee moyan; rest for 20 minutes.', timer_seconds: 400, tip: 'Firm dough holds crisp crimped edges.' },
      { step_number: 2, instruction: 'Roast mawa until fragrant, let cool completely, and toss with sugar, nuts, and cardamom.', timer_seconds: 360, tip: 'Never mix sugar in hot mawa.' },
      { step_number: 3, instruction: 'Roll disks, place stuffing, seal edges with water, crimp and fry on medium-low flame.', timer_seconds: 600, tip: 'Golden slow frying yields crunchy crust.' }
    ]
  },

  // Navratri / Vrat
  {
    id: 'navratri-1',
    slug: 'sabudana-khichdi-navratri-vrat',
    title: 'Non-Sticky Sabudana Khichdi',
    category: 'navratri',
    categoryLabel: 'Navratri / Vrat',
    prepTime: '15 min',
    cookTime: '15 min',
    difficulty: 'Easy',
    rating: 4.8,
    reviews: 420,
    image_url: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&auto=format&fit=crop&q=80',
    description: 'Perfect non-sticky tapioca pearls tossed with coarse roasted peanuts, boiled potatoes, green chillies, and sendha namak.',
    cuisine_region: 'Maharashtrian',
    dietary_type: 'veg',
    servings: 3,
    ingredients: [
      { name: 'Sabudana (Sago)', quantity: 1, unit: 'cup' },
      { name: 'Roasted Peanuts (Crushed)', quantity: 0.5, unit: 'cup' },
      { name: 'Boiled Potato', quantity: 1, unit: 'piece' },
      { name: 'Ghee & Green Chillies', quantity: 2, unit: 'tbsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Rinse sabudana 3 times to remove starch; soak with water level just matching the top for 5 hours.', timer_seconds: 300, tip: 'Drain excess water completely.' },
      { step_number: 2, instruction: 'Mix crushed roasted peanuts directly into drained sabudana before cooking.', timer_seconds: 120, tip: 'Peanuts coat pearls and prevent stickiness.' },
      { step_number: 3, instruction: 'Heat ghee, temper cumin, chillies and potatoes, add sabudana and cook covered for 4 minutes until translucent.', timer_seconds: 240, tip: 'Finish with lemon juice and fresh coriander.' }
    ]
  },
  {
    id: 'navratri-2',
    slug: 'sabudana-khichdi-navratri-vrat',
    title: 'Kuttu Puri & Vrat Wale Aloo',
    category: 'navratri',
    categoryLabel: 'Navratri / Vrat',
    prepTime: '20 min',
    cookTime: '20 min',
    difficulty: 'Easy',
    rating: 4.9,
    reviews: 360,
    image_url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
    description: 'Crispy buckwheat (kuttu) flatbreads paired with a comforting spiced potato curry tempered with cumin and rock salt (sendha namak).',
    cuisine_region: 'North Indian',
    dietary_type: 'veg',
    servings: 3,
    ingredients: [
      { name: 'Kuttu Atta (Buckwheat)', quantity: 1.5, unit: 'cups' },
      { name: 'Mashed Boiled Potatoes', quantity: 2, unit: 'pieces' },
      { name: 'Sendha Namak & Cumin', quantity: 1, unit: 'tsp' },
      { name: 'Desi Ghee', quantity: 200, unit: 'ml' }
    ],
    steps: [
      { step_number: 1, instruction: 'Knead kuttu flour with boiled mashed potato without adding water.', timer_seconds: 300, tip: 'Potato binds the gluten-free buckwheat dough.' },
      { step_number: 2, instruction: 'Pat between greased plastic sheets into round puris and fry in hot ghee until puffed.', timer_seconds: 240, tip: 'Fry on high heat so puris puff immediately.' },
      { step_number: 3, instruction: 'Simmer crushed boiled potatoes in cumin, tomato, and sendha namak gravy for 8 minutes.', timer_seconds: 480, tip: 'Garnish with fresh green coriander.' }
    ]
  },
  {
    id: 'navratri-3',
    slug: 'gulab-jamun',
    title: 'Samak Rice Kesari Kheer',
    category: 'navratri',
    categoryLabel: 'Navratri / Vrat',
    prepTime: '10 min',
    cookTime: '20 min',
    difficulty: 'Easy',
    rating: 4.8,
    reviews: 290,
    image_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80',
    description: 'Creamy barnyard millet pudding simmered with reduced whole milk, fragrant saffron, green cardamom, and toasted pistachios.',
    cuisine_region: 'North Indian',
    dietary_type: 'veg',
    servings: 4,
    ingredients: [
      { name: 'Samak Rice (Barnyard Millet)', quantity: 0.5, unit: 'cup' },
      { name: 'Whole Milk', quantity: 1, unit: 'liter' },
      { name: 'Sugar / Jaggery', quantity: 0.5, unit: 'cup' },
      { name: 'Saffron & Cardamom', quantity: 1, unit: 'pinch' }
    ],
    steps: [
      { step_number: 1, instruction: 'Rinse samak rice and saute lightly in 1 tsp ghee for 2 minutes.', timer_seconds: 120, tip: 'Light roasting gives nutty aroma.' },
      { step_number: 2, instruction: 'Add boiling full cream milk and simmer on low flame until rice grains turn soft and creamy.', timer_seconds: 720, tip: 'Stir frequently to prevent scorching.' },
      { step_number: 3, instruction: 'Stir in sugar, saffron soaked in warm milk, and crushed cardamom; cook 3 mins and serve.', timer_seconds: 180, tip: 'Garnish with slivered almonds.' }
    ]
  },

  // Ganesh Chaturthi
  {
    id: 'ganesh-1',
    slug: 'halwai-style-crispy-khasta-moong-dal-kachori',
    title: 'Amritsari Mathri & Meethi Feni',
    category: 'ganesh-chaturthi',
    categoryLabel: 'Ganesh Utsav',
    prepTime: '20 min',
    cookTime: '25 min',
    difficulty: 'Medium',
    rating: 4.9,
    reviews: 310,
    image_url: 'https://images.unsplash.com/photo-1589119908995-c6837fa14d48?w=800&auto=format&fit=crop&q=80',
    description: 'Traditional festive prasad feast featuring flaky spiced ajwain mathris and saffron-soaked sweet vermicelli feni.',
    cuisine_region: 'Punjabi',
    dietary_type: 'veg',
    servings: 4,
    ingredients: [
      { name: 'Maida & Ajwain', quantity: 2, unit: 'cups' },
      { name: 'Roasted Feni', quantity: 150, unit: 'g' },
      { name: 'Boiled Milk with Saffron', quantity: 500, unit: 'ml' },
      { name: 'Desi Ghee', quantity: 3, unit: 'tbsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Knead firm mathri dough with ajwain, black pepper, and ghee moyan; prick with fork.', timer_seconds: 360, tip: 'Pricking prevents puffing and ensures crispness.' },
      { step_number: 2, instruction: 'Deep fry mathri on low heat for 12 minutes until deep golden and crunchy.', timer_seconds: 720, tip: 'Cool completely before storing.' },
      { step_number: 3, instruction: 'Pour hot saffron milk over delicate roasted feni with sugar and dry fruits for Sargi.', timer_seconds: 180, tip: 'Feni cooks instantly upon absorbing warm milk.' }
    ]
  },
  {
    id: 'ganesh-2',
    slug: 'aloo-gobhi-matar',
    title: 'Punjabi Shahi Dum Aloo',
    category: 'ganesh-chaturthi',
    categoryLabel: 'Ganesh Utsav',
    prepTime: '15 min',
    cookTime: '25 min',
    difficulty: 'Easy',
    rating: 4.8,
    reviews: 415,
    image_url: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&auto=format&fit=crop&q=80',
    description: 'Golden baby potatoes simmered in a luscious curd and cashew gravy perfumed with roasted kasuri methi and whole spices.',
    cuisine_region: 'Punjabi',
    dietary_type: 'veg',
    servings: 4,
    ingredients: [
      { name: 'Baby Potatoes (Peeled & Pricked)', quantity: 500, unit: 'g' },
      { name: 'Whipped Curd (Yogurt)', quantity: 1, unit: 'cup' },
      { name: 'Cashew & Melon Seed Paste', quantity: 2, unit: 'tbsp' },
      { name: 'Mustard Oil / Ghee', quantity: 3, unit: 'tbsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Prick baby potatoes with a toothpick and shallow fry until crispy golden crust forms.', timer_seconds: 480, tip: 'Pricking allows gravy to penetrate.' },
      { step_number: 2, instruction: 'Whisk yogurt with turmeric, Kashmiri chili, and coriander powder; pour into tempered spices on low flame.', timer_seconds: 360, tip: 'Whisk continuously to prevent curd splitting.' },
      { step_number: 3, instruction: 'Drop potatoes into gravy, cover with foil seal and simmer on dum for 12 minutes.', timer_seconds: 720, tip: 'Potatoes soak up gravy and become succulent.' }
    ]
  },
  {
    id: 'ganesh-3',
    slug: 'mysore-pak',
    title: 'Varanasi Kesari Phirni',
    category: 'ganesh-chaturthi',
    categoryLabel: 'Ganesh Utsav',
    prepTime: '15 min',
    cookTime: '20 min',
    difficulty: 'Easy',
    rating: 4.9,
    reviews: 375,
    image_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80',
    description: 'Classic slow-cooked ground basmati rice pudding set in chilled earthenware shikoras, scented with saffron and rose water.',
    cuisine_region: 'Awadhi',
    dietary_type: 'veg',
    servings: 4,
    ingredients: [
      { name: 'Basmati Rice (Coarsely Ground)', quantity: 0.25, unit: 'cup' },
      { name: 'Full Cream Milk', quantity: 1, unit: 'liter' },
      { name: 'Kesar (Saffron)', quantity: 1, unit: 'pinch' },
      { name: 'Cardamom & Rose Water', quantity: 1, unit: 'tsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Soak basmati rice 30 mins, dry on towel, and grind coarsely like semolina.', timer_seconds: 300, tip: 'Do not grind to a fine flour.' },
      { step_number: 2, instruction: 'Whisk rice into warm milk and cook over gentle flame, stirring constantly until thick and velvety.', timer_seconds: 840, tip: 'Stirring prevents lumps at the base.' },
      { step_number: 3, instruction: 'Pour into unglazed clay bowls (sakoras), garnish with slivered pistachios, and chill for 3 hours.', timer_seconds: 180, tip: 'Clay pots absorb moisture giving a firm texture.' }
    ]
  },

  // Onam Sadya & Feasts
  {
    id: 'onam-1',
    slug: 'butter-chicken',
    title: 'Butter Chicken Masala',
    category: 'onam',
    categoryLabel: 'Onam Sadya',
    prepTime: '15 min',
    cookTime: '30 min',
    difficulty: 'Medium',
    rating: 4.9,
    reviews: 840,
    image_url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&auto=format&fit=crop&q=80',
    description: 'Tender marinated chicken pieces simmered in a velvety smooth tomato, butter, and cashew gravy infused with kasuri methi.',
    cuisine_region: 'Punjabi',
    dietary_type: 'non_veg',
    servings: 4,
    ingredients: [
      { name: 'Chicken', quantity: 600, unit: 'g' },
      { name: 'Butter', quantity: 50, unit: 'g' },
      { name: 'Tomato Puree', quantity: 1.5, unit: 'cups' },
      { name: 'Fresh Cream & Kasuri Methi', quantity: 3, unit: 'tbsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Sear spiced marinated chicken in a smoking hot pan until lightly charred.', timer_seconds: 480, tip: 'Charred edges give smoky tandoor flavor.' },
      { step_number: 2, instruction: 'Cook tomato reduction with butter, cashew paste, and garam masala until oil separates.', timer_seconds: 600, tip: 'Smooth sauce creates restaurant finish.' },
      { step_number: 3, instruction: 'Combine chicken into gravy, crush toasted kasuri methi, and stir in heavy cream.', timer_seconds: 300, tip: 'Simmer on low for 5 minutes.' }
    ]
  },
  {
    id: 'onam-2',
    slug: 'paneer-butter-masala',
    title: 'Shahi Paneer Butter Masala',
    category: 'onam',
    categoryLabel: 'Onam Sadya',
    prepTime: '10 min',
    cookTime: '25 min',
    difficulty: 'Easy',
    rating: 4.9,
    reviews: 730,
    image_url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&auto=format&fit=crop&q=80',
    description: 'Soft paneer cubes cooked in a tomato-butter gravy with aromatic spices.',
    cuisine_region: 'North Indian',
    dietary_type: 'veg',
    servings: 4,
    ingredients: [
      { name: 'Fresh Paneer', quantity: 300, unit: 'g' },
      { name: 'Butter & Ghee', quantity: 3, unit: 'tbsp' },
      { name: 'Tomatoes & Cashews', quantity: 4, unit: 'piece' },
      { name: 'Kashmiri Chili & Cream', quantity: 2, unit: 'tbsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Boil tomatoes with whole cashews and aromatics, then blend into an ultra-silky puree.', timer_seconds: 480, tip: 'Strain the puree for zero lumps.' },
      { step_number: 2, instruction: 'Cook the makhani puree in hot butter with Kashmiri chili powder and garam masala.', timer_seconds: 420, tip: 'Kashmiri chili gives vibrant orange color without burning heat.' },
      { step_number: 3, instruction: 'Gently drop paneer cubes, add fresh cream and toasted fenugreek; simmer 3 minutes.', timer_seconds: 180, tip: 'Never overcook paneer or it turns chewy.' }
    ]
  },
  {
    id: 'onam-3',
    slug: 'chole-bhature',
    title: 'Amritsari Pindi Chole Bhature',
    category: 'onam',
    categoryLabel: 'Onam Sadya',
    prepTime: '25 min',
    cookTime: '35 min',
    difficulty: 'Medium',
    rating: 4.9,
    reviews: 910,
    image_url: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',
    description: 'Dark, spice-rich chickpeas slow-cooked with tea leaf decoction and anardana, served alongside balloon-puffed crispy bhaturas.',
    cuisine_region: 'Punjabi',
    dietary_type: 'veg',
    servings: 4,
    ingredients: [
      { name: 'Kabuli Chana (Chickpeas)', quantity: 250, unit: 'g' },
      { name: 'Tea Bag / Amla for color', quantity: 1, unit: 'bag' },
      { name: 'Anardana (Pomegranate Seeds)', quantity: 1, unit: 'tbsp' },
      { name: 'Bhatura Dough (Fermented)', quantity: 4, unit: 'portions' }
    ],
    steps: [
      { step_number: 1, instruction: 'Pressure cook soaked chickpeas with tea pouch, black cardamom, and salt until very tender.', timer_seconds: 900, tip: 'Tea gives signature dark Amritsari color.' },
      { step_number: 2, instruction: 'Temper chole with crushed anardana, kasuri methi, ginger juliennes, and hing ghee tadka.', timer_seconds: 480, tip: 'Mash a few chickpeas to thicken gravy.' },
      { step_number: 3, instruction: 'Roll bhatura dough oval and deep fry in smoking hot oil, pressing down gently until puffed like a balloon.', timer_seconds: 180, tip: 'Hot oil is key to instant puffing.' }
    ]
  },

  // Pongal & Makar Sankranti
  {
    id: 'pongal-1',
    slug: 'crispy-samosa',
    title: 'Halwai Style Crispy Samosa',
    category: 'pongal-makar-sankranti',
    categoryLabel: 'Makar Sankranti & Pongal',
    prepTime: '25 min',
    cookTime: '25 min',
    difficulty: 'Medium',
    rating: 4.9,
    reviews: 620,
    image_url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
    description: 'Flaky pyramid crust filled with fragrant spiced potatoes, green peas, roasted cumin, and crushed coriander seeds.',
    cuisine_region: 'Punjabi',
    dietary_type: 'veg',
    servings: 6,
    ingredients: [
      { name: 'Maida (Flour)', quantity: 2, unit: 'cups' },
      { name: 'Boiled Potatoes', quantity: 4, unit: 'piece' },
      { name: 'Green Peas', quantity: 0.5, unit: 'cup' },
      { name: 'Ajwain & Ghee', quantity: 4, unit: 'tbsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Knead stiff flour dough with carom seeds and ghee; rest 30 mins.', timer_seconds: 600, tip: 'A stiff dough ensures crispy samosa crust.' },
      { step_number: 2, instruction: 'Saute crushed potatoes with roasted cumin, coriander, ginger, and green chillies.', timer_seconds: 360, tip: 'Do not mash potatoes completely.' },
      { step_number: 3, instruction: 'Shape cones, pack potato filling, seal water edge, and fry in warm-low oil slowly.', timer_seconds: 720, tip: 'Low and slow frying prevents oil bubbles.' }
    ]
  },
  {
    id: 'pongal-2',
    slug: 'punjabi-kadhi-pakora',
    title: 'Crispy Aloo Pyaaz Pakora',
    category: 'pongal-makar-sankranti',
    categoryLabel: 'Makar Sankranti & Pongal',
    prepTime: '15 min',
    cookTime: '15 min',
    difficulty: 'Easy',
    rating: 4.8,
    reviews: 480,
    image_url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
    description: 'Thinly sliced potatoes and onions coated in ajwain-spiced gram flour batter and fried extra crisp for festive winter evenings.',
    cuisine_region: 'North Indian',
    dietary_type: 'veg',
    servings: 4,
    ingredients: [
      { name: 'Besan (Gram Flour)', quantity: 1.5, unit: 'cups' },
      { name: 'Sliced Onions & Potatoes', quantity: 3, unit: 'cups' },
      { name: 'Ajwain & Red Chili', quantity: 1, unit: 'tsp' },
      { name: 'Rice Flour (for crunch)', quantity: 2, unit: 'tbsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Toss sliced onions and potatoes with salt and spices; let sit 5 mins to release moisture.', timer_seconds: 300, tip: 'Vegetable juice creates naturally crisp batter.' },
      { step_number: 2, instruction: 'Sprinkle besan and rice flour to lightly coat slices without adding extra water.', timer_seconds: 180, tip: 'Avoiding extra water helps keep pakoras crisp.' },
      { step_number: 3, instruction: 'Drop loose clusters into hot oil and fry until golden brown and crackling.', timer_seconds: 360, tip: 'Drain on paper towel and dust with chaat masala.' }
    ]
  },
  {
    id: 'pongal-3',
    slug: 'instant-suji-rava-uttapam-without-curd',
    title: 'Mini Rainbow Veg Uttapam',
    category: 'pongal-makar-sankranti',
    categoryLabel: 'Makar Sankranti & Pongal',
    prepTime: '10 min',
    cookTime: '15 min',
    difficulty: 'Easy',
    rating: 4.9,
    reviews: 260,
    image_url: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',
    description: 'Bite-sized fluffy fermented rice pancakes topped with colorful sweet corn, grated carrots, and mild cheese.',
    cuisine_region: 'South Indian',
    dietary_type: 'veg',
    servings: 3,
    ingredients: [
      { name: 'Idli / Dosa Batter', quantity: 2, unit: 'cups' },
      { name: 'Sweet Corn & Carrots', quantity: 0.5, unit: 'cup' },
      { name: 'Mild Cheese', quantity: 0.25, unit: 'cup' },
      { name: 'Butter for cooking', quantity: 2, unit: 'tbsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Pour small ladlefuls of batter onto greased tawa to create palm-sized rounds.', timer_seconds: 120, tip: 'Do not spread batter thin.' },
      { step_number: 2, instruction: 'Press diced sweet corn, carrots, and cheese gently into wet top batter.', timer_seconds: 180, tip: 'Pressing prevents toppings from falling off.' },
      { step_number: 3, instruction: 'Flip gently and cook until golden spots develop on both sides; pack with coconut chutney.', timer_seconds: 180, tip: 'Stays soft even when packed in lunchbox.' }
    ]
  }
];

export default function HomePage({ onSelectRecipe, onNavigate }) {
  const { t, currentLang = 'en' } = useLanguage() || { t: (k, d) => d || k, currentLang: 'en' };
  const { 
    recipes = [], 
    isRecipeSaved = () => false, 
    toggleSaveRecipe = () => {}, 
    selectedPantryIngredients = [], 
    togglePantryIngredient = () => {} 
  } = useRecipes() || {};

  // Search input state
  const [searchInput, setSearchInput] = useState('');
  const [poppedHeartId, setPoppedHeartId] = useState(null);

  // Automatic clean fallback image handler
  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = DEFAULT_RECIPE_IMAGE;
  };

  // Festival & Special Day Menu Category Filter State & Pagination
  const [activeCategory, setActiveCategory] = useState('all');
  const [festivalDisplayCount, setFestivalDisplayCount] = useState(8);
  const [fridgeDisplayCount, setFridgeDisplayCount] = useState(6);

  // Animated Live Ticker State for Hero Badge ("India's 1st...")
  const [tickerIndex, setTickerIndex] = useState(0);

  // Auto-Slide & Touch-Swipe State for Hero Recipe Card
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [isSliderPaused, setIsSliderPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchEndX, setTouchEndX] = useState(null);

  // Rotate Ticker every 3.2s (deferred startup to keep initial paint fast)
  useEffect(() => {
    let tickerInterval;
    const startTimer = setTimeout(() => {
      tickerInterval = setInterval(() => {
        setTickerIndex((prev) => (prev + 1) % HERO_TICKERS.length);
      }, 3200);
    }, 1500);
    return () => {
      clearTimeout(startTimer);
      if (tickerInterval) clearInterval(tickerInterval);
    };
  }, []);

  // Auto-slide Hero Carousel every 3.8s unless hovered or swiped (deferred startup)
  useEffect(() => {
    if (isSliderPaused) return;
    let slideTimer;
    const startTimer = setTimeout(() => {
      slideTimer = setInterval(() => {
        setHeroSlideIndex((prev) => (prev + 1) % HERO_SLIDER_RECIPES.length);
      }, 3800);
    }, 2000);
    return () => {
      clearTimeout(startTimer);
      if (slideTimer) clearInterval(slideTimer);
    };
  }, [isSliderPaused]);

  const nextHeroSlide = () => {
    setHeroSlideIndex((prev) => (prev + 1) % HERO_SLIDER_RECIPES.length);
  };

  const prevHeroSlide = () => {
    setHeroSlideIndex((prev) => (prev - 1 + HERO_SLIDER_RECIPES.length) % HERO_SLIDER_RECIPES.length);
  };

  const handleTouchStart = (e) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;
    const distance = touchStartX - touchEndX;
    if (distance > 40) {
      nextHeroSlide(); // Swiped left -> next slide
    } else if (distance < -40) {
      prevHeroSlide(); // Swiped right -> prev slide
    }
    setTouchStartX(null);
    setTouchEndX(null);
  };

  // Sync activeCategory with top Header 3D Menu Bar & URL query
  useEffect(() => {
    const handleFestivalFilter = (e) => {
      const catId = e.detail?.categoryId;
      if (catId) {
        setActiveCategory(catId);
        setFestivalDisplayCount(8);
        // Connect festival menu directly to hero slider recipes
        if (catId === 'eid') setHeroSlideIndex(2);
        else if (catId === 'diwali') setHeroSlideIndex(4);
        else if (catId === 'onam') setHeroSlideIndex(0);
        else if (catId === 'all') setHeroSlideIndex(0);
        else setHeroSlideIndex(1);

        setTimeout(() => {
          document.getElementById('festival-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    };
    window.addEventListener('zaayka:filter-festival', handleFestivalFilter);

    // Check URL hash / query on mount
    try {
      const hash = window.location.hash || '';
      const queryStr = hash.includes('?') ? hash.split('?')[1] : window.location.search.replace(/^\?/, '');
      const params = new URLSearchParams(queryStr);
      const fest = params.get('festival');
      if (fest) {
        setActiveCategory(fest);
        if (fest === 'eid') setHeroSlideIndex(2);
        else if (fest === 'diwali') setHeroSlideIndex(4);
        else if (fest === 'onam') setHeroSlideIndex(0);
        else setHeroSlideIndex(1);

        setTimeout(() => {
          document.getElementById('festival-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 200);
      }
    } catch (_) {}

    return () => window.removeEventListener('zaayka:filter-festival', handleFestivalFilter);
  }, []);

  // 23 Complete Indian Vegetables Fridge State
  const [selectedFridgeVegetables, setSelectedFridgeVegetables] = useState(['potato', 'tomato', 'onion']);
  const [showAllFridgeVeggies, setShowAllFridgeVeggies] = useState(false);

  const toggleFridgeVegetable = (vegId) => {
    setSelectedFridgeVegetables(prev => 
      prev.includes(vegId) ? prev.filter(id => id !== vegId) : [...prev, vegId]
    );
  };

  const clearAllFridgeVegetables = () => {
    setSelectedFridgeVegetables([]);
  };

  // Instant Live Matching Recipes for What's in My Fridge
  const matchedFridgeRecipes = useMemo(() => {
    return matchRecipesByVegetables(recipes, selectedFridgeVegetables);
  }, [recipes, selectedFridgeVegetables]);

  const scrollToFridgeResults = () => {
    const el = document.getElementById('fridge-matching-recipes');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTagClick = (tag) => {
    setSearchInput(tag);
    const matched = recipes.find(r => r.title.toLowerCase().includes(tag.toLowerCase()));
    if (matched) {
      onSelectRecipe(matched);
    } else {
      if (onNavigate) onNavigate('/recipes');
    }
  };

  const handleHeroSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    const found = recipes.find(r => 
      r.title.toLowerCase().includes(searchInput.toLowerCase()) ||
      r.cuisine_region?.toLowerCase().includes(searchInput.toLowerCase())
    );
    if (found) {
      onSelectRecipe(found);
    } else {
      if (onNavigate) onNavigate('/recipes');
    }
  };

  const handleHeartClick = (e, cardId) => {
    e.stopPropagation();
    toggleSaveRecipe(cardId);
    setPoppedHeartId(cardId);
    setTimeout(() => setPoppedHeartId(null), 400);
  };

  // Direct Recipe Routing: navigates directly to exact recipe detail / cooking mode
  const handleCookThisRecipe = (rec) => {
    const fullRecipe = recipes.find(r => r.slug === rec.slug || r.id === rec.id) || rec;
    onSelectRecipe(fullRecipe);
  };

  // Filtered Festival Recipes
  const displayedFestivalRecipes = useMemo(() => {
    if (activeCategory === 'all') {
      return FESTIVAL_RECIPES;
    }
    return FESTIVAL_RECIPES.filter(r => r.category === activeCategory);
  }, [activeCategory]);

  // Featured Cards for Section 4
  const featuredCards = useMemo(() => [
    recipes.find(r => r.slug === 'butter-chicken') || {
      id: 'rec-butter-chicken',
      slug: 'butter-chicken',
      title: 'Butter Chicken',
      rating: 4.8,
      reviews_count: 324,
      cook_time_display: '35 min',
      difficulty: 'Medium',
      image_url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&auto=format&fit=crop&q=80'
    },
    recipes.find(r => r.slug === 'paneer-butter-masala') || {
      id: 'rec-paneer-butter-masala',
      slug: 'paneer-butter-masala',
      title: 'Paneer Butter Masala',
      rating: 4.9,
      reviews_count: 512,
      cook_time_display: '25 min',
      difficulty: 'Easy',
      image_url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&auto=format&fit=crop&q=80'
    },
    recipes.find(r => r.slug === 'veg-pulao') || {
      id: 'rec-veg-pulao',
      slug: 'veg-pulao',
      title: 'Veg Pulao',
      rating: 4.5,
      reviews_count: 198,
      cook_time_display: '30 min',
      difficulty: 'Easy',
      image_url: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&auto=format&fit=crop&q=80'
    },
    recipes.find(r => r.slug === 'crispy-samosa') || {
      id: 'rec-crispy-samosa',
      slug: 'crispy-samosa',
      title: 'Crispy Samosa',
      rating: 4.6,
      reviews_count: 276,
      cook_time_display: '35 min',
      difficulty: 'Medium',
      image_url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80'
    }
  ], [recipes]);

  // Biryani Hero Recipe
  const biryaniRecipe = useMemo(() => recipes.find(r => r.slug === 'hyderabadi-dum-biryani' || r.title?.toLowerCase().includes('biryani')) || {
    id: 'rec-biryani-hero',
    title: 'Hyderabadi Dum Biryani',
    cook_time_display: '45 min',
    image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1000&auto=format&fit=crop&q=80'
  }, [recipes]);

  const homepageSchemas = useMemo(() => {
    return [
      generateWebSiteJsonLd(currentLang), 
      generateOrganizationJsonLd(),
      generateItemListJsonLd(HERO_SLIDER_RECIPES)
    ].filter(Boolean);
  }, [currentLang]);

  return (
    <div className="space-y-8 sm:space-y-12 lg:space-y-16 pb-12 sm:pb-16 font-sans text-[#1F2937] dark:text-neutral-100 selection:bg-[#F97316] selection:text-white w-full max-w-full overflow-hidden box-border">
      {/* 100% Google Rich Results SEO Head Manager */}
      <SEOHead
        title={currentLang === 'hi' ? HOMEPAGE_METADATA.hi.title : HOMEPAGE_METADATA.en.title}
        description={currentLang === 'hi' ? HOMEPAGE_METADATA.hi.description : HOMEPAGE_METADATA.en.description}
        canonical={currentLang === 'hi' ? '/hi' : '/'}
        ogType="website"
        schema={homepageSchemas}
      />

      
      {/* =========================================================================
          SECTION 1: SPLIT HERO BANNER WITH ANIMATED TICKER & TOUCH-SWIPE SLIDER
      ========================================================================= */}
      <section className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm p-4 sm:p-8 lg:p-10 transition-all duration-300 w-full max-w-full box-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          
          {/* Left Column (Staggered Fade-Up Entrance Animation) */}
          <div className="lg:col-span-7 space-y-3.5 sm:space-y-4 animate-fade-up">
            
            {/* Animated Live Ticker Badge: India's 1st AI Cooking Platform */}
            {(() => {
              const currentTickers = currentLang === 'hi' ? HERO_TICKERS_HI : HERO_TICKERS;
              const activeTicker = currentTickers[tickerIndex] || currentTickers[0];
              return (
                <div 
                  onClick={() => setTickerIndex((prev) => (prev + 1) % currentTickers.length)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-[#FFF2E5] via-[#FCEEE3] to-[#FFF7EE] dark:from-amber-950/50 dark:via-neutral-900 dark:to-amber-950/30 text-[#C2410C] dark:text-orange-300 border border-orange-200/90 dark:border-amber-900/60 text-xs font-black tracking-wide shadow-xs hover:shadow-warm transition-all duration-300 animate-badge-shimmer cursor-pointer select-none"
                  title="Click to cycle features"
                >
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#C2410C] text-white text-[11px] font-black shrink-0 shadow-xs animate-sparkle">
                    {activeTicker.icon}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-full bg-[#C2410C]/10 text-[#C2410C] dark:text-orange-300 text-[10px] font-extrabold uppercase tracking-wider border border-[#C2410C]/20 shrink-0">
                    {activeTicker.badge}
                  </span>
                  <span key={tickerIndex} className="font-bold text-[#1F2937] dark:text-neutral-100 text-[11px] sm:text-xs truncate max-w-[210px] sm:max-w-xs animate-slide-drop">
                    {activeTicker.text}
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-[#C2410C] animate-sparkle shrink-0 hidden sm:inline" />
                </div>
              );
            })()}

            {/* Main Headline & Accent Sub-headline (Syncs dynamically with Trending Recipe) */}
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1F2937] dark:text-white leading-tight tracking-tight">
                {t('heroHeadline', 'Authentic Indian Recipes & Step-by-Step Cooking Guide')}
              </h1>
              <p 
                onClick={() => onSelectRecipe(HERO_SLIDER_RECIPES[heroSlideIndex])}
                className="text-lg sm:text-2xl font-black bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#EA580C] bg-clip-text text-transparent tracking-tight inline-block cursor-pointer hover:opacity-90 transition-opacity"
              >
                {getCleanRecipeTitle(HERO_SLIDER_RECIPES[heroSlideIndex], currentLang)}
              </p>
            </div>

            {/* Subtitle — unique value-prop copy (no longer repeats the About/Footer mission paragraph) */}
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-xl font-normal">
              {currentLang === 'hi'
                ? 'असली घरों में परखा, मिनट में टाइम किया, और परिवार के लिए घटाया।'
                : 'Tested in real kitchens, timed to the minute, and scaled to your family.'}
            </p>

            {/* Interactive Search Bar (Fixed 100% Mobile Responsive, Never Overflows) */}
            <form onSubmit={handleHeroSearchSubmit} className="pt-1 sm:pt-2 w-full max-w-full">
              <div className="w-full max-w-full flex items-center bg-white dark:bg-[#140e0a] rounded-full p-1 sm:p-1.5 shadow-md border border-[#F3E5D8] dark:border-[#2E2E2E] overflow-hidden transition-all duration-300 focus-within:ring-2 focus-within:ring-[#C2410C] focus-within:shadow-warm">
                <div className="flex items-center gap-1.5 sm:gap-2 flex-1 min-w-0 pl-2.5 sm:pl-3">
                  <Search className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-500 shrink-0" />
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder={t('searchPlaceholder', 'Search recipes, ingredients...')}
                    className="min-w-0 flex-1 px-2 sm:px-3 text-xs sm:text-sm bg-transparent text-[#1F2937] dark:text-neutral-100 placeholder-neutral-500 outline-none font-medium"
                  />
                </div>
                
                {/* Search button shrink-0 */}
                <button
                  type="submit"
                  className="group shrink-0 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#C2410C] to-[#9A3412] hover:from-[#9A3412] hover:to-[#7C2D12] text-white text-xs sm:text-sm font-bold shadow-warm hover:shadow-warm-lg flex items-center gap-1 sm:gap-1.5 transition-all duration-200 transform active:scale-95 hover-shine-sweep cursor-pointer whitespace-nowrap"
                >
                  <span className="sm:hidden">{t('searchBtn', 'Search')}</span>
                  <span className="hidden sm:inline">{t('searchBtnText', 'Search Recipes')}</span>
                  <ArrowRight className="w-3.5 h-3.5 hidden sm:inline group-hover:translate-x-1.5 transition-transform duration-200" />
                </button>
              </div>
            </form>

            {/* Animated Stats Row: Compact grid on mobile */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-6 pt-2 text-[#1F2937] dark:text-neutral-200">
              <div className="flex items-center gap-2 p-1.5 sm:p-0 rounded-xl bg-[#FCEEE3]/30 dark:bg-neutral-800/30 sm:bg-transparent hover:-translate-y-0.5 transition-transform">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#FCEEE3] dark:bg-[#2E2E2E] flex items-center justify-center text-[#C2410C] shrink-0 shadow-2xs">
                  <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
                </div>
                <span className="text-[11px] sm:text-xs font-bold whitespace-nowrap">{t('statRecipes', '35 Tested Recipes')}</span>
              </div>

              <div className="flex items-center gap-2 p-1.5 sm:p-0 rounded-xl bg-[#FCEEE3]/30 dark:bg-neutral-800/30 sm:bg-transparent hover:-translate-y-0.5 transition-transform">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#FCEEE3] dark:bg-[#2E2E2E] flex items-center justify-center text-[#C2410C] shrink-0 shadow-2xs">
                  <ChefHat className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C2410C]" />
                </div>
                <span className="text-[11px] sm:text-xs font-bold whitespace-nowrap">{t('statChefs', '12+ Home Chefs')}</span>
              </div>

              <div className="flex items-center gap-2 p-1.5 sm:p-0 rounded-xl bg-[#FCEEE3]/30 dark:bg-neutral-800/30 sm:bg-transparent col-span-2 sm:col-span-1 hover:-translate-y-0.5 transition-transform">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#FCEEE3] dark:bg-[#2E2E2E] flex items-center justify-center text-[#C2410C] shrink-0 shadow-2xs">
                  <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C2410C]" />
                </div>
                <span className="text-[11px] sm:text-xs font-bold whitespace-nowrap">{t('statCooks', '1,200+ Home Cooks')}</span>
              </div>
            </div>

            {/* Trending Hashtags Row: Jumps directly to that trending rank */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-1 text-xs">
              <span className="text-neutral-600 dark:text-neutral-300 font-bold text-[11px] sm:text-xs flex items-center gap-1">
                <Flame className="w-3 h-3 text-[#C2410C] fill-[#C2410C]" />
                <span>{t('trendingLabel', 'Trending:')}</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {HERO_SLIDER_RECIPES.map((tRec, idx) => (
                  <button
                    key={tRec.id}
                    type="button"
                    onClick={() => setHeroSlideIndex(idx)}
                    className={`px-2.5 sm:px-3 py-1 rounded-full font-bold text-[11px] border transition-all duration-200 transform hover:-translate-y-0.5 active:scale-95 cursor-pointer shadow-2xs ${
                      heroSlideIndex === idx
                        ? 'bg-gradient-to-r from-[#C2410C] to-[#9A3412] text-white border-transparent shadow-warm'
                        : 'bg-[#FCEEE3] dark:bg-[#2E2E2E] hover:bg-[#C2410C] hover:text-white text-[#9A3412] dark:text-orange-300 border-[#F5DDD0] dark:border-neutral-700'
                    }`}
                  >
                    #{idx + 1} {getCleanRecipeTitle(tRec, currentLang)}
                  </button>
                ))}
              </div>
            </div>

            {/* Category hubs (above fold) */}
            <div className="pt-2">
              <p className="text-[11px] sm:text-xs font-bold text-neutral-600 dark:text-neutral-300 mb-2">
                {currentLang === 'hi' ? 'श्रेणी अनुसार देखें:' : 'Browse by category:'}
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { path: '/category/biryani-rice-dishes-recipes', en: 'Biryani & Rice', hi: 'बिरयानी और चावल' },
                  { path: '/category/paneer-recipes', en: 'Paneer Curries', hi: 'पनीर करी' },
                  { path: '/category/dal-sabzi-recipes', en: 'Dal & Sabzi', hi: 'दाल और सब्ज़ी' },
                  { path: '/category/street-food-chaat', en: 'Street Food & Snacks', hi: 'स्ट्रीट फूड और स्नैक्स' },
                  { path: '/category/mithai-sweets-recipes', en: 'Sweets & Desserts', hi: 'मिठाई और डेज़र्ट' },
                ].map((item) => {
                  const target = currentLang === 'hi' ? `/hi${item.path}` : item.path;
                  return (
                    <a
                      key={item.path}
                      href={target}
                      onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; e.preventDefault(); onNavigate && onNavigate(target); }}
                      className="px-3 py-1.5 rounded-full bg-white dark:bg-neutral-800 border border-[#F3E5D8] dark:border-neutral-700 text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 hover:border-[#C2410C] hover:text-[#C2410C] transition"
                    >
                      {currentLang === 'hi' ? item.hi : item.en}
                    </a>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Perfect-Fit Premium Trending Recipe Showcase Carousel */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-2 sm:pt-4 lg:pt-0 w-full">
            {/* Bold Vertical Orange Accent Panel behind card with warm pulsing glow */}
            <div className="absolute right-0 top-0 bottom-0 w-4/5 sm:w-3/4 bg-gradient-to-br from-[#F97316] via-[#EA580C] to-[#C2410C] rounded-3xl -rotate-3 transform translate-x-3 translate-y-3 opacity-90 hidden sm:block shadow-warm-lg pointer-events-none animate-pulse-glow" />
            
            {/* Subtle Aroma Steam Wisps Rising from Hot Food */}
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 flex items-center justify-center gap-3 z-30 pointer-events-none opacity-75">
              <span className="w-1.5 h-7 bg-gradient-to-t from-orange-300/60 to-transparent rounded-full animate-steam blur-[1px]" style={{ animationDelay: '0s', animationDuration: '3s' }} />
              <span className="w-2 h-9 bg-gradient-to-t from-amber-200/70 to-transparent rounded-full animate-steam blur-[1px]" style={{ animationDelay: '1.2s', animationDuration: '3.6s' }} />
              <span className="w-1.5 h-6 bg-gradient-to-t from-orange-300/50 to-transparent rounded-full animate-steam blur-[1px]" style={{ animationDelay: '2.1s', animationDuration: '3.2s' }} />
            </div>

            {/* Carousel Viewport Container: Perfect Aspect Ratio (4/5) with Touch-Swipe Support */}
            <div 
              className="relative z-10 w-full aspect-[4/5] sm:aspect-[4/4.5] lg:aspect-[4/5] max-w-md sm:max-w-lg rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white/95 dark:border-[#2E2E2E] cursor-pointer group select-none hover:shadow-warm-lg transition-all duration-300"
              onMouseEnter={() => setIsSliderPaused(true)}
              onMouseLeave={() => setIsSliderPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {/* Carousel Track: Smooth 60fps Sliding */}
              <div 
                className="w-full h-full flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${heroSlideIndex * 100}%)` }}
              >
                {HERO_SLIDER_RECIPES.map((recipe, index) => (
                  <a 
                    key={recipe.id}
                    href={currentLang === 'hi' ? `/hi/recipe/${recipe.slug}` : `/recipe/${recipe.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectRecipe(recipe);
                    }}
                    className="w-full h-full shrink-0 relative block"
                  >
                    <RecipeImage
                      src={recipe.image_url}
                      alt={recipe.title}
                      slug={recipe.slug}
                      priority={index === 0}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                      containerClassName="w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/30 pointer-events-none" />

                    {/* Top Floating Badge Strip */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none z-20">
                      <span className="inline-flex items-center gap-1.5 text-xs font-black px-3 py-1.5 rounded-full bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 text-white shadow-lg border border-white/20 animate-pulse">
                        <Flame className="w-3.5 h-3.5 fill-white text-white animate-sparkle" />
                        <span>{currentLang === 'hi' ? `#${index + 1} भारत में ट्रेंडिंग` : recipe.rank}</span>
                      </span>
                      <span className="text-[11px] font-black px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-amber-300 border border-amber-400/40 shadow-xs">
                        {recipe.rankNumber} / 05
                      </span>
                    </div>

                    {/* Bottom Glassmorphic Showcase Card Overlay */}
                    <div className="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4 z-20 bg-black/70 backdrop-blur-md border border-white/20 rounded-2xl p-3 sm:p-4 text-white space-y-2 shadow-2xl">
                      {/* Row 1: Viral Badge & Ratings */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] sm:text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-orange-500/80 text-white border border-orange-400/40 shadow-xs truncate max-w-[170px] sm:max-w-none">
                          {currentLang === 'hi' ? (index === 0 ? '👑 देश का #1 वायरल व्यंजन' : index === 1 ? '🧈 सबसे पसंदीदा वेज ग्रेवी' : index === 2 ? '✨ शाही दावत' : index === 3 ? '🍗 सर्वकालिक राष्ट्रीय पसंदीदा' : '🍨 शाही पर्व मिठाई') : recipe.trendBadge}
                        </span>
                        <div className="flex items-center gap-1 text-[11px] font-black text-amber-300 shrink-0">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{recipe.rating}</span>
                          <span className="text-white/60 font-normal">({recipe.reviews})</span>
                        </div>
                      </div>

                      {/* Row 2: Recipe Title */}
                      <h2 className="text-base sm:text-lg font-black leading-tight text-white group-hover:text-amber-200 transition-colors line-clamp-1 drop-shadow-md">
                        {getCleanRecipeTitle(recipe, currentLang)}
                      </h2>

                      {/* Row 3: Meta details */}
                      <div className="flex items-center justify-between text-[11px] text-neutral-300 pt-0.5">
                        <span className="flex items-center gap-1 font-medium">
                          <Clock className="w-3 h-3 text-amber-300" />
                          <span>{formatTimeDisplay((recipe.prep_time_mins && recipe.cook_time_mins) ? `${recipe.prep_time_mins + recipe.cook_time_mins} min` : recipe.cook_time_display, currentLang)}</span>
                        </span>
                        <span className="text-white/70">•</span>
                        <span className="font-semibold text-amber-200/90">
                          {currentLang === 'hi' ? ({ 'Hyderabadi': 'हैदराबादी', 'North Indian': 'उत्तर भारतीय', 'Mughlai': 'मुग़लई', 'Delhi': 'दिल्ली', 'Punjabi': 'पंजाबी', 'South Indian': 'दक्षिण भारतीय' }[recipe.cuisine_region] || recipe.cuisine_region) : recipe.cuisine_region}
                        </span>
                        <span className="text-white/70">•</span>
                        <span className="text-emerald-300 font-bold">
                          {currentLang === 'hi' ? `${recipe.reviews}+ लोगों ने आज बनाया` : recipe.cooked_today}
                        </span>
                      </div>

                      {/* Row 4: Cook Recipe CTA Button */}
                      <span
                        className="w-full py-2 sm:py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#C2410C] to-[#9A3412] group-hover:from-[#9A3412] group-hover:to-[#7C2D12] text-white text-xs sm:text-sm font-black shadow-warm flex items-center justify-center gap-1.5 transition-all duration-200 hover-shine-sweep"
                      >
                        <span>{t('cookTrendingRecipe', 'Cook This Trending Recipe')}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-200" />
                      </span>
                    </div>

                  </a>
                ))}
              </div>

              {/* Prev Navigation Arrow */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevHeroSlide();
                }}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/45 hover:bg-black/75 text-white backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-90 border border-white/20 shadow-md cursor-pointer opacity-90 hover:opacity-100"
                title="Previous Recipe"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Next Navigation Arrow */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextHeroSlide();
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/45 hover:bg-black/75 text-white backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-90 border border-white/20 shadow-md cursor-pointer opacity-90 hover:opacity-100"
                title="Next Recipe"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Pagination Dots (Vertical on top-right, or bottom dots) */}
              <div className="absolute top-14 right-3.5 z-20 flex flex-col gap-1.5 pointer-events-none">
                {HERO_SLIDER_RECIPES.map((_, dotIdx) => (
                  <span
                    key={dotIdx}
                    className={`rounded-full transition-all duration-300 ${
                      heroSlideIndex === dotIdx 
                        ? 'h-5 w-1.5 bg-[#F97316] shadow-xs' 
                        : 'h-1.5 w-1.5 bg-white/50'
                    }`}
                  />
                ))}
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 2: "WHAT'S IN MY FRIDGE" COMPLETE 23-VEGETABLE FINDER + INSTANT RESULTS
      ========================================================================= */}
      <section className="bg-white dark:bg-[#1E1E1E] rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm space-y-5 sm:space-y-6 transition-all duration-300 animate-fade-up w-full max-w-full box-border below-fold-section">
        
        {/* Header Strip */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCEEE3]/80 dark:bg-amber-950/40 backdrop-blur-sm text-[#9A3412] dark:text-orange-300 text-[11px] font-bold mb-1 shadow-sm border border-white/40 dark:border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-[#9A3412]" />
              <span>{t('fridgeBadge', 'Smart Indian Kitchen Pantry')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white tracking-tight">
              {t('fridgeTitle', "What's in My Fridge")}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {t('fridgeSubtitle', "Select any vegetables you have at home — we'll calculate exact and matching authentic Indian dishes instantly!")}
            </p>
          </div>

          {/* Action Tools & Counter Pill */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1.5 rounded-full bg-[#FCEEE3]/80 dark:bg-[#2A2A2A]/80 backdrop-blur-sm text-[#9A3412] dark:text-orange-300 text-xs font-bold border border-white/40 dark:border-white/10 shadow-sm">
              {currentLang === 'hi' ? `चुनी गई (${selectedFridgeVegetables.length} सब्जियां)` : `Selected (${selectedFridgeVegetables.length} veggies)`}
            </span>

            {selectedFridgeVegetables.length > 0 && (
              <button
                type="button"
                onClick={clearAllFridgeVegetables}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white dark:bg-[#2A2A2A] text-neutral-600 dark:text-neutral-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 border border-neutral-200 dark:border-neutral-700 text-xs font-semibold transition cursor-pointer"
                title="Clear selected vegetables"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t('clearAll', 'Clear All')}</span>
              </button>
            )}

            <button
              type="button"
              onClick={scrollToFridgeResults}
              className="group px-5 py-2 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold shadow-warm hover:shadow-warm-hover flex items-center justify-center gap-2 transition-all duration-200 transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            >
              <span>{currentLang === 'hi' ? `व्यंजन खोजें (${matchedFridgeRecipes.length})` : `Find Recipes (${matchedFridgeRecipes.length})`}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>
        </div>

        {/* 23 Complete Indian Vegetables Grid */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {INDIAN_VEGETABLES.slice(0, showAllFridgeVeggies ? INDIAN_VEGETABLES.length : 10).map((veg) => {
              const isSelected = selectedFridgeVegetables.includes(veg.id);
              return (
                <button
                  key={veg.id}
                  type="button"
                  onClick={() => toggleFridgeVegetable(veg.id)}
                  className={`min-h-[52px] px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all duration-200 flex items-center justify-between gap-2 border cursor-pointer select-none text-left ${
                    isSelected
                      ? 'border-[#F97316] bg-[#FCEEE3] text-[#C2410C] dark:bg-amber-950/60 dark:text-orange-300 shadow-xs ring-1 ring-[#F97316]'
                      : 'border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FDF8F2]/60 dark:bg-[#161616] text-[#1F2937] dark:text-neutral-300 hover:border-[#F97316]/50'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-base shrink-0">{veg.icon}</span>
                    <div className="truncate">
                      <span className="block leading-tight truncate">
                        {currentLang === 'hi' ? veg.hindiName : veg.name}
                      </span>
                      <span className="text-[10px] text-neutral-600 dark:text-neutral-300 font-medium block">
                        {currentLang === 'hi' ? veg.name : veg.hindiName}
                      </span>
                    </div>
                  </div>

                  {isSelected ? (
                    <Check className="w-4 h-4 text-[#C2410C] stroke-[3] shrink-0" />
                  ) : (
                    <span className="w-3.5 h-3.5 rounded-full border border-neutral-300 dark:border-neutral-700 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Expand / Collapse Button */}
          <div className="flex items-center justify-center pt-1">
            <button
              type="button"
              onClick={() => setShowAllFridgeVeggies(prev => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-[#FCEEE3] dark:hover:bg-neutral-700 text-xs font-bold text-neutral-700 dark:text-neutral-200 transition cursor-pointer border border-neutral-200 dark:border-neutral-700 shadow-2xs"
            >
              <span>
                {showAllFridgeVeggies 
                  ? (currentLang === 'hi' ? 'कम सब्जियां देखें' : 'Show Fewer Vegetables') 
                  : (currentLang === 'hi' ? `सभी सब्जियां देखें (+${INDIAN_VEGETABLES.length - 10} और)` : `Show All Vegetables (+${INDIAN_VEGETABLES.length - 10} more)`)}
              </span>
              {showAllFridgeVeggies ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* =====================================================================
            INSTANT LIVE MATCHING RECIPE RESULTS SECTION (Below Selector)
        ===================================================================== */}
        <div id="fridge-matching-recipes" className="pt-5 border-t border-[#F3E5D8] dark:border-[#2E2E2E] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-base sm:text-lg font-black text-[#1F2937] dark:text-white flex items-center gap-2">
                <Utensils className="w-4 h-4 text-[#C2410C]" />
                <span>{currentLang === 'hi' ? `उपलब्ध व्यंजन (${matchedFridgeRecipes.length} व्यंजन मिले)` : `Matching Recipes (${matchedFridgeRecipes.length} Dishes Found)`}</span>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-300">
                {selectedFridgeVegetables.length > 0 
                  ? (currentLang === 'hi' ? 'आपकी चुनी हुई सामग्री के आधार पर तैयार व्यंजन सूची।' : 'Dishes scored and sorted by how many of your chosen ingredients they use.') 
                  : (currentLang === 'hi' ? 'तुरंत स्वादिष्ट व्यंजन देखने के लिए ऊपर से सब्जियां चुनें।' : 'Select any vegetables above to see instant matching dishes.')}
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <a
                href={currentLang === 'hi' ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients'}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C] hover:text-[#9A3412] dark:text-orange-400 hover:underline"
              >
                <span>{currentLang === 'hi' ? 'संपूर्ण पैंट्री मैचर खोलें' : 'Open Full Pantry Matcher'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              {matchedFridgeRecipes.length > 0 && (
                <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-200 bg-emerald-100 dark:bg-emerald-900/60 px-3 py-1 rounded-full border border-emerald-300 dark:border-emerald-700 shrink-0">
                  {currentLang === 'hi' ? '✓ पकाने के लिए तैयार' : '✓ Ready to cook'}
                </span>
              )}
            </div>
          </div>

          {/* Results Grid */}
          {matchedFridgeRecipes.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {matchedFridgeRecipes.slice(0, fridgeDisplayCount).map((item) => {
                const r = item.recipe;
                const isSaved = isRecipeSaved(r.id);

                return (
                  <a
                    key={r.id || r.slug}
                    href={currentLang === 'hi' ? `/hi/recipe/${r.slug}` : `/recipe/${r.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectRecipe(r);
                    }}
                    className="bg-white/85 dark:bg-[#1E1E1E]/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/50 dark:border-white/10 shadow-sm hover:shadow-warm-lg hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group block cursor-pointer"
                  >
                    <div>
                      {/* Image Thumbnail & Badges */}
                      <div className="relative aspect-[16/9] overflow-hidden bg-[#FCEEE3] dark:bg-neutral-800">
                        <RecipeImage
                          src={r.image_url}
                          alt={r.title}
                          slug={r.slug}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                          containerClassName="w-full h-full"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                        {/* Top Badges */}
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5">
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-black uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                            </span>
                            <span>{currentLang === 'hi' ? `${item.matchCount} सब्जियां शामिल` : `Uses ${item.matchCount} veggies`}</span>
                          </span>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              toggleSaveRecipe(r.id);
                            }}
                            className={`p-1.5 rounded-full backdrop-blur-md transition-all duration-200 shadow-xs active:scale-90 cursor-pointer ${
                              isSaved 
                                ? 'bg-rose-500 text-white' 
                                : 'bg-white/80 dark:bg-black/60 text-neutral-700 dark:text-neutral-200 hover:text-rose-500'
                            }`}
                            title={isSaved ? 'Saved' : 'Save'}
                          >
                            <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`} />
                          </button>
                        </div>

                        {/* Bottom Cuisine Pill */}
                        <div className="absolute bottom-2 left-2.5">
                          <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold">
                            {currentLang === 'hi' ? 'पारंपरिक भारतीय' : (r.cuisine_region || 'Indian Classic')}
                          </span>
                        </div>
                      </div>

                      {/* Content Body */}
                      <div className="p-4 space-y-2.5">
                        <h3 className="text-sm font-black text-[#1F2937] dark:text-white leading-snug line-clamp-1 group-hover:text-[#C2410C] transition-colors">
                          {getCleanRecipeTitle(r, currentLang)}
                        </h3>

                        {/* Matched Veggies Strip */}
                        <div className="flex items-center gap-1 flex-wrap">
                          {item.matchedVeggies.map((v) => (
                            <span
                              key={v.id}
                              className="px-2 py-0.5 rounded-md bg-[#FCEEE3] dark:bg-amber-950/40 text-[#9A3412] dark:text-orange-300 text-[10px] font-bold border border-orange-200/50 hover:scale-105 transition-transform"
                            >
                              {v.icon} {currentLang === 'hi' ? v.hindiName : v.name}
                            </span>
                          ))}
                        </div>

                        {/* Meta row: Time, Servings */}
                        <div className="flex items-center gap-3 text-[11px] text-neutral-600 dark:text-neutral-300 pt-1 border-t border-[#F3E5D8]/60 dark:border-[#2E2E2E]">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#C2410C]" />
                            {(r.prep_time_mins || 15) + (r.cook_time_mins || 25)} {currentLang === 'hi' ? 'मिनट' : 'mins'}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3 text-neutral-500" />
                            {r.servings || 4} {currentLang === 'hi' ? 'लोगों के लिए' : 'Servings'}
                          </span>
                          <span className="flex items-center gap-1">
                            <ChefHat className="w-3 h-3 text-neutral-500" />
                            {formatDifficulty(r.difficulty || 'Easy', currentLang)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom CTA Button */}
                    <div className="p-4 pt-0">
                      <span
                        className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#C2410C] to-[#9A3412] group-hover:from-[#9A3412] group-hover:to-[#7C2D12] text-white text-xs font-bold transition-all duration-200 shadow-warm flex items-center justify-center gap-1.5"
                      >
                        <span>{currentLang === 'hi' ? 'यह व्यंजन बनाएं' : 'Cook This Recipe'}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                      </span>
                    </div>

                  </a>
                );
              })}
            </div>
            {matchedFridgeRecipes.length > fridgeDisplayCount && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setFridgeDisplayCount(prev => prev + 6)}
                  className="px-6 py-2.5 rounded-full bg-white dark:bg-[#2A2A2A] hover:bg-[#FCEEE3] dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-100 hover:text-[#C2410C] dark:hover:text-orange-400 font-bold text-xs sm:text-sm border border-neutral-300 dark:border-neutral-700 shadow-xs hover:shadow-warm transition-all duration-200 active:scale-95 flex items-center gap-2 cursor-pointer"
                >
                  <span>{currentLang === 'hi' ? `और फ्रिज रेसिपीज़ देखें (${matchedFridgeRecipes.length - fridgeDisplayCount} शेष)` : `Show More Fridge Recipes (${matchedFridgeRecipes.length - fridgeDisplayCount} remaining)`}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
          ) : (
            <div className="p-8 rounded-2xl bg-[#FDF8F2] dark:bg-[#161616] border border-[#F3E5D8] dark:border-[#2E2E2E] text-center space-y-2">
              <span className="text-3xl block">🥗</span>
              <p className="text-sm font-bold text-neutral-800 dark:text-neutral-200">
                {selectedFridgeVegetables.length === 0 
                  ? (currentLang === 'hi' ? 'कोई सब्जी नहीं चुनी गई' : 'No vegetables selected')
                  : (currentLang === 'hi' ? 'इस संयोजन के लिए कोई सटीक व्यंजन नहीं मिला' : 'No exact matches found for this combination')}
              </p>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 max-w-sm mx-auto">
                {selectedFridgeVegetables.length === 0 
                  ? (currentLang === 'hi' ? 'ऊपर से 2-3 सब्जियां (जैसे आलू, प्याज, या टमाटर) चुनें और तुरंत व्यंजन देखें।' : 'Tap 2 or 3 vegetables above (like Potato, Onion, or Tomato) to instantly see delicious recipes.')
                  : (currentLang === 'hi' ? 'स्वादिष्ट व्यंजनों के लिए आलू, टमाटर या पनीर जैसी मुख्य सब्जियां चुनें।' : 'Try selecting standard Indian kitchen staples like Potato (Aloo), Tomato, or Paneer to see delicious recipe ideas.')}
              </p>
            </div>
          )}
        </div>

      </section>

      {/* =========================================================================
          SECTION 3: INTERACTIVE "FESTIVAL & SPECIAL DAY MENU" (Direct to Proper Recipe)
      ========================================================================= */}
      <motion.section
        id="festival-section"
        className="space-y-6 scroll-mt-28 below-fold-section"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        
        {/* Header Row: Title, Subtitle & Direct Calendar Link */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCEEE3]/80 dark:bg-amber-950/40 backdrop-blur-sm text-[#9A3412] dark:text-orange-300 text-[11px] font-bold mb-2 shadow-sm border border-white/40 dark:border-white/10">
              <Calendar className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>{currentLang === 'hi' ? 'पारंपरिक पर्व और उत्सव के व्यंजन' : 'Authentic Festive & Occasion Dishes'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] dark:text-white tracking-tight">
              {t('festivalCalendarTitle', 'Festival & Special Day Menu')}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 mt-1 font-normal">
              {t('festivalCalendarSubtitle', 'Select any Indian festival or special occasion in the top 3D header bar to jump straight to its authentic recipe.')}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/festivals')}
            className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C] hover:text-[#9A3412] dark:text-orange-400 whitespace-nowrap transition cursor-pointer self-start sm:self-auto"
          >
            <span>{t('viewFullCalendar', 'View Full 2025–2026 Festival Calendar')}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-200" />
          </button>
        </div>

        {/* Festival Quick Pill Filters with Clean Links */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
          {FESTIVAL_CATEGORIES.map(cat => {
            const isActive = activeCategory === cat.id;
            return (
              <a
                key={cat.id}
                href={currentLang === 'hi' ? (cat.path === '/' ? '/hi' : `/hi${cat.path}`) : cat.path}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveCategory(cat.id);
                  setFestivalDisplayCount(8);
                  window.dispatchEvent(new CustomEvent('zaayka:filter-festival', { detail: { categoryId: cat.id } }));
                }}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition shadow-2xs active:scale-95 ${
                  isActive
                    ? 'bg-[#C2410C] text-white shadow-warm'
                    : 'bg-white dark:bg-[#1E1E1E] text-neutral-700 dark:text-neutral-200 border border-[#F3E5D8] dark:border-[#2E2E2E] hover:border-[#C2410C]'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{getLocalizedFestivalLabel(cat.id, cat.label, currentLang)}</span>
              </a>
            );
          })}
        </div>

        {/* Active Festival Filter Indicator */}
        {(() => {
          const currentCat = FESTIVAL_CATEGORIES.find(c => c.id === activeCategory) || FESTIVAL_CATEGORIES[0];
          return (
            <div className="flex items-center justify-between bg-white/70 dark:bg-[#1E1E1E]/70 backdrop-blur-sm px-4 py-2.5 rounded-2xl border border-white/40 dark:border-white/10 text-xs shadow-sm">
              <div className="flex items-center gap-2 font-bold text-[#1F2937] dark:text-neutral-200">
                <span className="text-base">{currentCat.icon}</span>
                <span>{getLocalizedFestivalLabel(currentCat.id, currentCat.label, currentLang)}</span>
                <span className="text-neutral-600 dark:text-neutral-300 font-normal">
                  ({displayedFestivalRecipes.length} {currentLang === 'hi' ? 'प्रामाणिक व्यंजन' : 'Authentic Dishes'})
                </span>
              </div>
              {activeCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('all');
                    window.dispatchEvent(new CustomEvent('zaayka:filter-festival', { detail: { categoryId: 'all' } }));
                  }}
                  className="text-xs font-bold text-[#C2410C] hover:text-[#9A3412] dark:text-orange-400 hover:underline cursor-pointer active:scale-95"
                >
                  {currentLang === 'hi' ? 'सभी खास व्यंजन देखें ↺' : 'Show All Specials ↺'}
                </button>
              )}
            </div>
          );
        })()}

        {/* Dynamic Recipe Cards Grid (Filtered Instantly by Category) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
          {displayedFestivalRecipes.slice(0, festivalDisplayCount).map((rec) => {
            const isSaved = isRecipeSaved(rec.id);
            const isPopped = poppedHeartId === rec.id;

            return (
              <a
                key={rec.id}
                href={currentLang === 'hi' ? `/hi/recipe/${rec.slug}` : `/recipe/${rec.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleCookThisRecipe(rec);
                }}
                className="group bg-white/85 dark:bg-[#1E1E1E]/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/50 dark:border-white/10 shadow-sm hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-2 transition-all duration-300 cursor-pointer flex flex-col justify-between block"
              >
                {/* Uniform Card Image Container (Aspect 16/10, Never Collapses or Stretches) */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#FCEEE3] dark:bg-neutral-800">
                  <RecipeImage
                    src={rec.image_url}
                    alt={rec.title}
                    slug={rec.slug}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    containerClassName="w-full h-full"
                  />

                  {/* Gradient shadow overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20 pointer-events-none" />

                  {/* Clean Badge Positioning: Top-Left Festival Tag Pill */}
                  <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-white/95 dark:bg-black/85 backdrop-blur-md text-[10px] font-black uppercase tracking-wider text-[#9A3412] dark:text-orange-300 shadow-sm">
                    {getLocalizedFestivalLabel(rec.category, rec.categoryLabel, currentLang)}
                  </span>

                  {/* Clean Badge Positioning: Top-Right Favorite Heart Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleHeartClick(e, rec.id);
                    }}
                    className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-all duration-200 cursor-pointer ${
                      isSaved
                        ? 'bg-[#C2410C] text-white shadow-md'
                        : 'bg-black/40 hover:bg-black/60 text-white'
                    } ${isPopped ? 'animate-heart-pop' : ''}`}
                    title={isSaved ? "Saved" : "Save to Favorites"}
                    aria-label="Save to Favorites"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-white stroke-white' : 'stroke-white'}`} />
                  </button>
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 space-y-3">
                  <div>
                    {/* Dish Name */}
                    <h3 className="text-sm sm:text-base font-bold text-[#1F2937] dark:text-white line-clamp-1 group-hover:text-[#C2410C] transition-colors">
                      {getCleanRecipeTitle(rec, currentLang)}
                    </h3>

                    {/* Metadata Row: Prep Time, Difficulty, Rating */}
                    <div className="flex items-center gap-2 mt-1.5 text-xs text-neutral-600 dark:text-neutral-300">
                      <span className="flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3 text-[#C2410C]" />
                        <span>{formatTimeDisplay(rec.prepTime || '20 min', currentLang)}</span>
                      </span>
                      <span>•</span>
                      <span className="font-semibold text-[#1F2937] dark:text-neutral-200">
                        {formatDifficulty(rec.difficulty || 'Easy', currentLang)}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-0.5 font-bold text-amber-500">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span>{rec.rating || 4.8}</span>
                      </span>
                    </div>

                    <p className="text-[11px] text-neutral-600 dark:text-neutral-300 line-clamp-2 mt-2 leading-relaxed">
                      {getCleanRecipeDescription(rec, currentLang)}
                    </p>
                  </div>

                  {/* Explicit Orange "Cook This Recipe →" Button */}
                  <div className="pt-2">
                    <span
                      className="group/btn w-full py-2 px-3 rounded-xl bg-[#FCEEE3] dark:bg-amber-950/40 group-hover:bg-[#C2410C] group-hover:text-white text-[#9A3412] dark:text-orange-300 text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 shadow-2xs"
                    >
                      <span>{currentLang === 'hi' ? 'यह व्यंजन बनाएं' : 'Cook This Recipe'}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1.5 transition-transform duration-200" />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {displayedFestivalRecipes.length > festivalDisplayCount && (
          <div className="flex justify-center pt-3">
            <button
              type="button"
              onClick={() => setFestivalDisplayCount(prev => prev + 8)}
              className="px-6 py-2.5 rounded-full bg-white dark:bg-[#1E1E1E] hover:bg-[#FCEEE3] dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-100 hover:text-[#C2410C] dark:hover:text-orange-400 font-bold text-xs sm:text-sm border border-neutral-300 dark:border-neutral-700 shadow-xs hover:shadow-warm transition-all duration-200 active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <span>{currentLang === 'hi' ? `और त्योहार रेसिपीज़ देखें (${displayedFestivalRecipes.length - festivalDisplayCount} शेष)` : `Show More Festival Recipes (${displayedFestivalRecipes.length - festivalDisplayCount} remaining)`}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}

      </motion.section>

      {/* =========================================================================
          SECTION 4: "FESTIVAL CALENDAR • FAMILY FAVORITES" RECIPE GRID
      ========================================================================= */}
      <section className="space-y-6 animate-fade-up below-fold-section">
        
        {/* Header Row */}
        <div className="flex items-center justify-between border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white tracking-tight">
              {t('familyFavoritesTitle', 'Festival Calendar • Family Favorites')}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 mt-0.5 font-normal">
              {t('familyFavoritesSubtitle', 'Most loved by home cooks this week')}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/family-favorites')}
            className="group text-xs sm:text-sm font-bold text-[#C2410C] hover:text-[#9A3412] dark:text-orange-400 flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span className="relative">
              {t('viewAll', 'View All')}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#C2410C] group-hover:w-full transition-all duration-200" />
            </span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>

        {/* 4-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
          {featuredCards.map((card) => {
            const isSaved = isRecipeSaved(card.id);
            const isPopped = poppedHeartId === card.id;
            const cardHref = currentLang === 'hi' ? `/hi/recipe/${card.slug || card.id}` : `/recipe/${card.slug || card.id}`;

            return (
              <a
                key={card.id}
                href={cardHref}
                onClick={(e) => {
                  if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return;
                  e.preventDefault();
                  onSelectRecipe(card);
                }}
                className="group bg-white/85 dark:bg-[#1E1E1E]/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/50 dark:border-white/10 shadow-sm hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-2 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#FCEEE3] dark:bg-neutral-800">
                  <RecipeImage
                    src={card.image_url}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    containerClassName="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />
                  
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      handleHeartClick(e, card.id);
                    }}
                    className={`absolute top-3 left-3 z-10 p-2 rounded-full backdrop-blur-md transition-all duration-200 cursor-pointer ${
                      isSaved
                        ? 'bg-[#C2410C] text-white shadow-md'
                        : 'bg-black/40 hover:bg-black/60 text-white'
                    } ${isPopped ? 'animate-heart-pop' : ''}`}
                    title={isSaved ? "Saved to Favorites" : "Save to Favorites"}
                    aria-label="Save to Favorites"
                  >
                    <Heart className={`w-4 h-4 ${isSaved ? 'fill-white stroke-white' : 'stroke-white'}`} />
                  </button>
                </div>

                <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 space-y-3">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#1F2937] dark:text-white line-clamp-1 group-hover:text-[#C2410C] transition-colors">
                      {getCleanRecipeTitle(card, currentLang)}
                    </h3>

                    <div className="flex items-center gap-1.5 mt-1 text-xs">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                      <span className="font-bold text-[#1F2937] dark:text-neutral-200">
                        {card.rating || 4.8} ★
                      </span>
                      <span className="text-[11px] text-neutral-600 dark:text-neutral-300">
                        ({card.reviews_count || 324} {currentLang === 'hi' ? 'रेटिंग्स' : 'reviews'})
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#F3E5D8]/70 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-300 font-medium flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#C2410C]" />
                      <span>{formatTimeDisplay((card.prep_time_mins && card.cook_time_mins) ? `${card.prep_time_mins + card.cook_time_mins} min` : (card.cook_time_display || '30 min'), currentLang)}</span>
                      <span>•</span>
                      <span className="font-semibold text-[#1F2937] dark:text-neutral-200">
                        {formatDifficulty(card.difficulty || 'Easy', currentLang)}
                      </span>
                    </div>

                    <span className="text-[11px] font-bold text-[#C2410C] dark:text-orange-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                      <span>{currentLang === 'hi' ? 'देखें' : 'View'}</span>
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>

                <div className="h-0.5 w-0 group-hover:w-full bg-[#C2410C] transition-all duration-300" />
              </a>
            );
          })}
        </div>

      </section>

      {/* =========================================================================
          SECTION 4.5: POPULAR & TRENDING SEARCHES / QUICK DISCOVERY
      ========================================================================= */}
      <TrendingDiscoverySection onNavigate={onNavigate} className="animate-fade-up below-fold-section" />

      {/* =========================================================================
          SECTION 5: "TRUSTED BY INDIAN FAMILIES" (Trust & Credibility Block)
      ========================================================================= */}
      <section id="trust-section" className="bg-white dark:bg-[#1E1E1E] rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm space-y-6 sm:space-y-8 animate-fade-up w-full max-w-full box-border below-fold-section">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold shadow-2xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{t('trustBadgeVerified', '✓ Home-Kitchen Tested Recipes')}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F2937] dark:text-white tracking-tight">
            {t('trustSectionTitle', 'Why 1,200+ Indian Families Trust Zaayka')}
          </h2>

          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
            {t('trustSectionSubtitle', 'Every recipe is tested in real home kitchens with accurate measurements, family-safe allergy tags, and zero-clutter cooking.')}
          </p>
        </div>

        {/* 4 Trust Pillar Cards (1 col mobile, 2 tablet, 4 desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          
          {/* Pillar 1 */}
          <div className="p-5 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900/60 border border-[#F3E5D8] dark:border-neutral-800 space-y-2.5 hover:-translate-y-1.5 transition-transform duration-200">
            <div className="w-10 h-10 rounded-xl bg-[#FCEEE3] dark:bg-neutral-800 text-[#C2410C] flex items-center justify-center shadow-xs">
              <ChefHat className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="text-sm font-bold text-[#1F2937] dark:text-white">
              {currentLang === 'hi' ? 'शेफ और गृहणियों द्वारा परखी हुई' : 'Chef & Home-Cook Verified'}
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {currentLang === 'hi' ? '57 प्रामाणिक रेसिपीज़, घरेलू रसोई के लिए चरण-दर-चरण निर्देशों के साथ।' : '57 authentic recipes with step-by-step instructions for home kitchens.'}
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="p-5 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900/60 border border-[#F3E5D8] dark:border-neutral-800 space-y-2.5 hover:-translate-y-1.5 transition-transform duration-200">
            <div className="w-10 h-10 rounded-xl bg-[#FCEEE3] dark:bg-neutral-800 text-[#C2410C] flex items-center justify-center shadow-xs">
              <Scale className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="text-sm font-bold text-[#1F2937] dark:text-white">
              {currentLang === 'hi' ? 'स्मार्ट मात्रा परिवर्तक' : 'Smart Serving Auto-Scaler'}
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {currentLang === 'hi' ? '1 से 20 लोगों के लिए बनाएं? सामग्री की मात्रा बिना किसी अनुमान के तुरंत बदल जाती है।' : 'Cooking for 1 to 20 servings? Ingredients automatically adjust with zero guesswork.'}
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="p-5 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900/60 border border-[#F3E5D8] dark:border-neutral-800 space-y-2.5 hover:-translate-y-1.5 transition-transform duration-200">
            <div className="w-10 h-10 rounded-xl bg-[#FCEEE3] dark:bg-neutral-800 text-[#C2410C] flex items-center justify-center shadow-xs">
              <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="text-sm font-bold text-[#1F2937] dark:text-white">
              {currentLang === 'hi' ? 'परिवार की एलर्जी और आहार सुरक्षा' : 'Family Allergy & Diet Safe'}
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {currentLang === 'hi' ? 'हर सदस्य के लिए स्पष्ट शाकाहारी, जैन, नट-फ्री और बच्चों के अनुकूल टैग्स।' : 'Clear Vegetarian, Jain, Nut-Free, and Kid-Friendly tags for every family member.'}
            </p>
          </div>

          {/* Pillar 4 */}
          <div className="p-5 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900/60 border border-[#F3E5D8] dark:border-neutral-800 space-y-2.5 hover:-translate-y-1.5 transition-transform duration-200">
            <div className="w-10 h-10 rounded-xl bg-[#FCEEE3] dark:bg-neutral-800 text-[#C2410C] flex items-center justify-center shadow-xs">
              <Flame className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="text-sm font-bold text-[#1F2937] dark:text-white">
              {currentLang === 'hi' ? 'विघ्न-मुक्त रसोई मोड' : 'Distraction-Free Cooking Mode'}
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {currentLang === 'hi' ? 'आवाज़ निर्देश, इनबिल्ट टाइमर और 100% विज्ञापन-मुक्त कुकिंग स्क्रीन।' : 'Voice-guided steps, built-in timers, and 100% ad-free cooking screens.'}
            </p>
          </div>

        </div>

        {/* Community Trust Proof Strip: Soft-peach rounded banner with 3 verified stat badges */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FCEEE3] dark:bg-amber-950/30 border border-[#F5DDD0] dark:border-amber-900/40">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#9A3412] dark:text-orange-300">
              <Check className="w-4 h-4 text-[#9A3412] stroke-[3]" />
              <span>{currentLang === 'hi' ? '✓ 92% परिवारों ने कहा आसान रेसिपीज़' : '✓ 92% Families Say Easy Recipes'}</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#9A3412] dark:text-orange-300">
              <Check className="w-4 h-4 text-[#9A3412] stroke-[3]" />
              <span>{currentLang === 'hi' ? '✓ 85% ने कहा बजट के अनुकूल' : '✓ 85% Say Budget-Friendly'}</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#9A3412] dark:text-orange-300">
              <Check className="w-4 h-4 text-[#9A3412] stroke-[3]" />
              <span>{currentLang === 'hi' ? '✓ 88% बच्चों को बेहद पसंद आया' : '✓ 88% Say Kids Loved It'}</span>
            </div>
          </div>
        </div>

        {/* Verified Family Reviews (3-Card Row) */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-300 text-center">
            {currentLang === 'hi' ? 'घरेलू रसोइयों की राय' : 'What Home Cooks Are Saying'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            {/* Review 1 */}
            <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 shadow-sm space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-neutral-700 dark:text-neutral-300 italic leading-relaxed">
                  "{currentLang === 'hi' ? 'हैदराबादी दम बिरयानी की माप इतनी सटीक है कि ससुराल वालों को खुशबू और स्वाद बेहद पसंद आया। ज़ायका अब मेरी रोज़ की रसोई साथी है।' : 'The measurements for Hyderabadi Dum Biryani are so accurate! My in-laws loved the aroma and flavor. Zaayka has become my daily kitchen guide.'}"
                </p>
              </div>

              <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#1F2937] dark:text-white block">Priya S.</span>
                  <span className="text-[10px] text-neutral-600 dark:text-neutral-400">{currentLang === 'hi' ? 'लखनऊ' : 'Lucknow'}</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 text-[10px] font-bold">
                  {currentLang === 'hi' ? '✓ सत्यापित घरेलू रसोइया' : '✓ Verified Home Cook'}
                </span>
              </div>
            </div>

            {/* Review 2 */}
            <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 shadow-sm space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-neutral-700 dark:text-neutral-300 italic leading-relaxed">
                  "{currentLang === 'hi' ? 'रसोई मोड कमाल का फीचर है। केवल चालू चरण और उल्टी गिनती टाइमर दिखने से पहली बार मेरा तड़का नहीं जला!' : 'Cooking Mode is a lifesaver. Being able to see only the current step with a countdown timer meant I didn\'t burn the tadka for the first time!'}"
                </p>
              </div>

              <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#1F2937] dark:text-white block">Rahul M.</span>
                  <span className="text-[10px] text-neutral-600 dark:text-neutral-400">{currentLang === 'hi' ? 'पुणे' : 'Pune'}</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 text-[10px] font-bold">
                  {currentLang === 'hi' ? '✓ सत्यापित घरेलू रसोइया' : '✓ Verified Home Cook'}
                </span>
              </div>
            </div>

            {/* Review 3 */}
            <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 shadow-sm space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-neutral-700 dark:text-neutral-300 italic leading-relaxed">
                  "{currentLang === 'hi' ? 'सटीक मसालों के साथ असली जैन रेसिपीज़ ढूंढना बहुत मुश्किल होता था। फ्रिज फीचर से 30 सेकंड में डिनर तय हो जाता है।' : 'Finding authentic Jain recipes with exact spice balance used to be so tough. The \'What\'s in My Fridge\' feature helps me decide dinner in 30 seconds.'}"
                </p>
              </div>

              <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#1F2937] dark:text-white block">Anjali K.</span>
                  <span className="text-[10px] text-neutral-600 dark:text-neutral-400">{currentLang === 'hi' ? 'जयपुर' : 'Jaipur'}</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 text-[10px] font-bold">
                  {currentLang === 'hi' ? '✓ सत्यापित घरेलू रसोइया' : '✓ Verified Home Cook'}
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Security & Quality Micro-Bar */}
        <div className="pt-4 border-t border-[#F3E5D8] dark:border-neutral-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center text-xs font-semibold text-neutral-600 dark:text-neutral-300">
            <div className="flex items-center justify-center gap-1.5">
              <Camera className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>{currentLang === 'hi' ? 'असली रसोई फोटो' : 'Real Kitchen Photos'}</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>{currentLang === 'hi' ? 'सटीक भारतीय माप' : 'Exact Indian Measurements'}</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>{currentLang === 'hi' ? 'मुफ्त प्रिंटेबल पीडीएफ' : 'Free Printable PDF Cards'}</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>{currentLang === 'hi' ? 'गोपनीयता-प्रथम मंच' : 'Privacy-First Platform'}</span>
            </div>
          </div>
        </div>

      </section>

      {/* About Zaayka - substantial homepage body copy */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="bg-white dark:bg-[#1E1E1E] rounded-3xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm p-6 sm:p-8 space-y-5">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white">
              {currentLang === 'hi' ? 'ज़ायका क्या है?' : 'What Zaayka Offers'}
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              {currentLang === 'hi'
                ? 'ज़ायका (zaayka.in) एक द्विभाषी भारतीय कुकिंग प्लेटफ़ॉर्म है, जहाँ अंग्रेज़ी और हिंदी में घरेलू रसोई के लिए रेसिपीज़ उपलब्ध हैं। हमारा लक्ष्य है कि हर रेसिपी स्पष्ट, उपयोगी और समझने में आसान हो। चाहे आप पनीर रेसिपी, दम बिरयानी या कुकर दाल ढूंढ रहे हों, हर चरण सादी घरेलू रसोई के लिए लिखा गया है। हर रेसिपी में सामग्री, चरण-दर-चरण विधि, समय, सर्विंग और उपयोगी कुकिंग संकेत दिए जाते हैं ताकि आप रसोई में आत्मविश्वास के साथ खाना बना सकें।'
                : 'Zaayka (zaayka.in) is a bilingual Indian cooking platform that publishes recipes in English and Hindi for everyday home kitchens. Our goal is to make recipes clear, useful, and easy to follow. Whether you want a paneer recipe, a weekend dum biryani recipe or a quick cooker dal, every step is written for an ordinary home kitchen. Each recipe includes ingredients, step-by-step instructions, timings, servings, and practical cooking cues so home cooks can understand what to do and what to look for while cooking. The site is designed for readers who want reliable guidance without unnecessary hype.'}
            </p>
            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              {currentLang === 'hi'
                ? 'ज़ायका (zaayka.in) — शाहरोज़ खान द्वारा स्वतंत्र भारतीय घर-खाना रेसिपी, स्टेप टाइमर और सामग्री लागत गाइड। यह zaykakatadka.com या अन्य समान नाम वाली वेबसाइट/चैनलों से संबंधित नहीं है।'
                : 'Zaayka (zaayka.in) — Independent Indian Home-Cooking Recipes, Step Timers & Ingredient Cost Guides by Shahroz Khan. It is unaffiliated with zaykakatadka.com or other similarly named food websites and channels.'}
            </p>
            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              {currentLang === 'hi'
                ? 'ज़ायका पर आपको कुकिंग टाइमर, ₹ कॉस्ट अनुमान, फ्रिज-पेंट्री मैचर, और रेसिपी श्रेणियों जैसे उपयोगी टूल मिलते हैं। कॉस्ट अनुमान योजना बनाने में मदद के लिए हैं; अंतिम कीमत शहर, मौसम और दुकान के अनुसार बदल सकती है। पोषण मान अनुमानित हैं और सामग्री/ब्रांड के अनुसार अलग हो सकते हैं।'
                : 'Alongside recipes, Zaayka offers practical tools such as cooking timers, an estimated ₹ cost calculator, and a fridge-pantry recipe matcher. These tools are meant to help with planning and cooking, not to replace your judgment in the kitchen. Cost estimates are planning guides based on our documented methodology; actual grocery prices vary by city, season, and store. Nutrition values, where shown, are estimates and can vary by ingredient brand, serving size, and cooking method.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-4 rounded-2xl bg-[#FFF8F3] dark:bg-neutral-900/40 border border-[#F3E5D8] dark:border-neutral-800 space-y-2">
              <h3 className="text-base font-bold text-[#C2410C] dark:text-orange-400">{currentLang === 'hi' ? 'हम रेसिपीज़ कैसे तैयार करते हैं' : 'How Recipes Are Tested'}</h3>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {currentLang === 'hi'
                  ? 'हम रेसिपीज़ को घरेलू रसोई के लिए स्पष्ट माप, समय, आंच संकेत और संवेदी संकेतों (रंग, बनावट, खुशबू) के साथ लिखते हैं। प्रकाशित करने से पहले रेसिपी हमारी संपादकीय समीक्षा प्रक्रिया से गुजरती है। विशिष्ट परीक्षण-रन संख्या, उपकरण मॉडल और प्रति-रेसिपी अंतिम परीक्षण तिथि: [लेखक से पुष्टि आवश्यक]।'
                  : 'Recipes on Zaayka are written with clear measurements, timings, heat cues, and sensory cues such as color, texture, aroma, or sound. Before publishing, recipes go through our editorial review process for clarity and completeness. We do not claim unverifiable lab tests or guaranteed outcomes. Specific test-run counts, equipment models, and per-recipe last kitchen-test dates: [needs real information from the author].'}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FFF8F3] dark:bg-neutral-900/40 border border-[#F3E5D8] dark:border-neutral-800 space-y-2">
              <h3 className="text-base font-bold text-[#C2410C] dark:text-orange-400">{currentLang === 'hi' ? 'नई रेसिपीज़ कितनी बार जोड़ते हैं' : 'How Often New Recipes Are Added'}</h3>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {currentLang === 'hi'
                  ? 'हम समय-समय पर नई रेसिपीज़ और अपडेट जोड़ते हैं। नई रेसिपी प्रकाशन आवृत्ति और अपडेट शेड्यूल: [लेखक से पुष्टि आवश्यक]। जब भी किसी रेसिपी में महत्वपूर्ण बदलाव होता है, हम तारीख/बदलाव रिकॉर्ड करने की प्रक्रिया का पालन करने का लक्ष्य रखते हैं।'
                  : 'We add new recipes and update existing ones over time. New recipe publication frequency and update schedule: [needs real information from the author]. When a recipe is meaningfully updated, our goal is to record what changed and why through our editorial process. Readers can report corrections or feedback at hello@zaayka.in.'}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#F3E5D8] dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/40 p-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 space-y-1">
            <h3 className="font-black text-[#C2410C] dark:text-orange-400 text-sm">
              {currentLang === 'hi' ? 'हाल के रेसिपी अपडेट' : 'Recent Recipe Updates'}
            </h3>
            <p className="leading-relaxed">
              {currentLang === 'hi'
                ? 'कुछ कुल समय विस्तृत चरण टाइमर और भिगोने/आराम/दम के पैसिव चरणों के अनुसार संशोधित किए गए हैं, जैसे जीरा चावल 12 से 45 मिनट और हैदराबादी बिरयानी 45 से 80 मिनट। सामग्री मात्रा और चरण क्रम नहीं बदले। सटीक पुनः-परीक्षण तिथियाँ: [लेखक से वास्तविक जानकारी आवश्यक]।'
                : 'Some totals were revised to match detailed step timers and passive stages such as soaking, resting and dum, for example Jeera Rice from 12 to 45 minutes and Hyderabadi Biryani from 45 to 80 minutes. Ingredient quantities and step order did not change. Exact re-test dates: [needs real information from the author].'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 border-t border-[#F3E5D8] dark:border-neutral-800 pt-4">
            <span><strong className="text-neutral-800 dark:text-neutral-200">{currentLang === 'hi' ? 'अंतिम अपडेट:' : 'Last updated:'}</strong> 7 December 2026</span>
            <span className="text-neutral-300 dark:text-neutral-700">•</span>
            <span><strong className="text-neutral-800 dark:text-neutral-200">{currentLang === 'hi' ? 'हाल की रेसिपीज़:' : 'Recent recipes:'}</strong> {currentLang === 'hi' ? '57 प्रकाशित रेसिपीज़ (EN + HI)' : '57 published recipes (EN + HI)'}</span>
            <span className="text-neutral-300 dark:text-neutral-700">•</span>
            <a href={currentLang === 'hi' ? '/hi/methodology' : '/methodology'} onClick={(e)=>{e.preventDefault(); onNavigate && onNavigate(currentLang==='hi'?'/hi/methodology':'/methodology');}} className="text-[#C2410C] font-semibold hover:underline">{currentLang === 'hi' ? 'कॉस्ट कार्यप्रणाली देखें' : 'View cost methodology'}</a>
          </div>
        </div>
      </section>

    </div>
  );
}
