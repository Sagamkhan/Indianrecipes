import React, { useState, useMemo } from 'react';
import { 
  Calendar as CalendarIcon, ChevronLeft, ChevronRight, 
  Sparkles, Heart, Clock, Star, Flame, Moon, Palette, 
  ArrowRight, CheckCircle2, Share2, Eye, Filter
} from 'lucide-react';
import { useRecipes } from '../context/RecipeContext';
import { useLanguage } from '../context/LanguageContext';
import SEOHead from '../components/SEOHead';
import { INDIAN_FESTIVALS } from '../data/festivals';
import { getCleanRecipeTitle, getCleanRecipeDescription } from '../data/recipeTitlesI18n';
import { getTotalMins } from '../utils/recipeTime.js';
import ListingSeoSection from '../components/ListingSeoSection';
import { FESTIVALS_HUB_SEO } from '../data/listingSeoContent';
import { generateFaqPageJsonLd } from '../utils/schemaGenerator';

// Helper to compute dynamic calendar days for any given year and month
function computeMonthCalendar(year, monthIndex) {
  // monthIndex: 0-indexed (9 for October, 10 for November, etc.)
  const firstDay = new Date(year, monthIndex, 1);
  const lastDay = new Date(year, monthIndex + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startWeekdayIndex = (firstDay.getDay() + 6) % 7; // Monday = 0, Sunday = 6

  // Previous month overflow days
  const prevMonthLastDay = new Date(year, monthIndex, 0).getDate();
  const prevMonthOverflow = [];
  for (let i = startWeekdayIndex - 1; i >= 0; i--) {
    prevMonthOverflow.push(prevMonthLastDay - i);
  }

  // Next month overflow to fill full 7-day grid rows (35 or 42)
  const totalCellsSoFar = prevMonthOverflow.length + daysInMonth;
  const targetTotal = totalCellsSoFar <= 35 ? 35 : 42;
  const nextMonthOverflow = [];
  for (let i = 1; i <= targetTotal - totalCellsSoFar; i++) {
    nextMonthOverflow.push(i);
  }

  return { daysInMonth, startWeekdayIndex, prevMonthOverflow, nextMonthOverflow };
}

// Complete 2025-2026 Festival Calendar definition spanning October 2025 to April 2026
export const FESTIVALS_DATA_2025_2026 = {
  '10-2025': {
    monthName: 'October 2025',
    ...computeMonthCalendar(2025, 9),
    festivalDates: {
      9: { name: 'Ram Navami Begins', label: 'Ram Navami Begins', tag: 'Navratri', color: 'orange', weekday: 'Thursday' },
      10: { name: 'Eid-e-Milad / Dussehra', label: 'Eid-e-Milad / Dussehra', tag: 'Eid', color: 'amber', weekday: 'Friday' },
      11: { name: 'Durga Ashtami', label: 'Durga Ashtami', tag: 'Durga Puja', color: 'orange', weekday: 'Saturday' },
      12: { name: 'Vijayadashami', label: 'Vijayadashami', tag: 'Dussehra', color: 'orange', weekday: 'Sunday' },
      14: { name: 'Karwa Chauth', label: 'Karwa Chauth', tag: 'Karwa Chauth', color: 'peach', weekday: 'Tuesday' },
      20: { name: 'Diwali', label: 'Diwali', tag: 'Diwali', color: 'burnt-orange', isPrimary: true, weekday: 'Monday' }
    }
  },
  '11-2025': {
    monthName: 'November 2025',
    ...computeMonthCalendar(2025, 10),
    festivalDates: {
      5: { name: 'Guru Nanak Jayanti', label: 'Gurpurab', tag: 'Gurpurab', color: 'orange', weekday: 'Wednesday' },
      15: { name: 'Dev Deepawali', label: 'Dev Diwali', tag: 'Dev Diwali', color: 'amber', weekday: 'Saturday' }
    }
  },
  '12-2025': {
    monthName: 'December 2025',
    ...computeMonthCalendar(2025, 11),
    festivalDates: {
      25: { name: 'Christmas', label: 'Christmas', tag: 'Christmas', color: 'emerald', weekday: 'Thursday' }
    }
  },
  '01-2026': {
    monthName: 'January 2026',
    ...computeMonthCalendar(2026, 0),
    festivalDates: {
      13: { name: 'Lohri', label: 'Lohri', tag: 'Lohri', color: 'orange', weekday: 'Tuesday' },
      14: { name: 'Makar Sankranti & Pongal', label: 'Makar Sankranti', tag: 'Harvest', color: 'amber', weekday: 'Wednesday' },
      23: { name: 'Vasant Panchami', label: 'Saraswati Puja', tag: 'Vasant Panchami', color: 'yellow', weekday: 'Friday' }
    }
  },
  '02-2026': {
    monthName: 'February 2026',
    ...computeMonthCalendar(2026, 1),
    festivalDates: {
      15: { name: 'Maha Shivratri', label: 'Maha Shivratri', tag: 'Shivratri', color: 'indigo', weekday: 'Sunday' }
    }
  },
  '03-2026': {
    monthName: 'March 2026',
    ...computeMonthCalendar(2026, 2),
    festivalDates: {
      14: { name: 'Holi', label: 'Holi', tag: 'Holi', color: 'pink', isPrimary: true, weekday: 'Friday' },
      19: { name: 'Chaitra Navratri', label: 'Navratri Begins', tag: 'Navratri', color: 'orange', weekday: 'Thursday' }
    }
  },
  '04-2026': {
    monthName: 'April 2026',
    ...computeMonthCalendar(2026, 3),
    festivalDates: {
      10: { name: 'Eid al-Fitr', label: 'Eid al-Fitr', tag: 'Eid', color: 'emerald', isPrimary: true, weekday: 'Friday' },
      14: { name: 'Baisakhi & Puthandu', label: 'Baisakhi', tag: 'Harvest', color: 'orange', weekday: 'Tuesday' }
    }
  }
};

// 3 Initial Festival Special Recipe Cards with full detail
export const FESTIVAL_RECIPES = [
  {
    id: 'fest-rec-1',
    slug: 'mawa-gujiya',
    title: 'Gujiya',
    festival_tag: 'Diwali',
    badge_type: 'normal',
    subtitle: 'Diwali Special • Sweet',
    rating: '4.9',
    reviews_count: 892,
    cook_time: '45 min',
    difficulty: 'Easy',
    cuisine_region: 'North Indian',
    image_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80',
    description: 'Golden, flaky handmade pastry crescents stuffed with rich mawa (khoya), roasted dry fruits, and aromatic green cardamom.',
    servings: 6,
    prep_time_mins: 20,
    cook_time_mins: 25,
    ingredients: [
      { name: 'Maida (Flour)', quantity: 2, unit: 'cups' },
      { name: 'Mawa (Khoya)', quantity: 200, unit: 'g' },
      { name: 'Sugar Powder', quantity: 1, unit: 'cup' },
      { name: 'Almonds & Pistachios', quantity: 0.5, unit: 'cup' },
      { name: 'Cardamom Powder', quantity: 1, unit: 'tsp' },
      { name: 'Desi Ghee', quantity: 3, unit: 'tbsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Roast mawa in a heavy pan until light golden; mix with nuts, sugar, and cardamom.', timer_seconds: 480 },
      { step_number: 2, instruction: 'Knead stiff dough with ghee and water, roll small discs, and fill with mawa mixture.', timer_seconds: 600 },
      { step_number: 3, instruction: 'Deep fry on medium-low flame until crispy and golden brown.', timer_seconds: 420 }
    ]
  },
  {
    id: 'fest-rec-2',
    slug: 'mutton-biryani',
    title: 'Mutton Biryani',
    festival_tag: 'Eid',
    badge_type: 'green',
    badge_text: 'Eid Special • Main Course',
    subtitle: 'Eid Special • Main Course',
    rating: '4.8',
    reviews_count: '1.2K',
    cook_time: '60 min',
    difficulty: 'Medium',
    cuisine_region: 'Awadhi & Mughlai',
    image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    description: 'Home-style preparation of tender marinated mutton slow-cooked with basmati rice, rich saffron milk, fried onions, and whole spices.',
    servings: 5,
    prep_time_mins: 25,
    cook_time_mins: 35,
    ingredients: [
      { name: 'Basmati Rice', quantity: 500, unit: 'g' },
      { name: 'Mutton', quantity: 600, unit: 'g' },
      { name: 'Yogurt', quantity: 1, unit: 'cup' },
      { name: 'Brown Fried Onions', quantity: 1.5, unit: 'cups' },
      { name: 'Saffron Milk', quantity: 0.25, unit: 'cup' },
      { name: 'Biryani Spices & Kewra', quantity: 2, unit: 'tbsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Marinate mutton with yogurt, ginger-garlic paste, and roasted spices for 2 hours.', timer_seconds: 600 },
      { step_number: 2, instruction: 'Par-boil basmati rice with whole spices until 70% done.', timer_seconds: 720 },
      { step_number: 3, instruction: 'Layer meat and rice in handi, seal with dough, and slow dum cook for 35 minutes.', timer_seconds: 2100 }
    ]
  },
  {
    id: 'fest-rec-3',
    slug: 'seviyan-kheer',
    title: 'Seviyan / Kheer',
    festival_tag: 'Holi',
    badge_type: 'pink',
    badge_text: 'Holi Special • Sweet',
    subtitle: 'Holi Special • Sweet',
    rating: '4.7',
    reviews_count: 756,
    cook_time: '25 min',
    difficulty: 'Easy',
    cuisine_region: 'Traditional Indian',
    image_url: 'https://images.unsplash.com/photo-1589119908995-c6837fa14d48?w=800&auto=format&fit=crop&q=80',
    description: 'Silky, creamy dessert made by simmering roasted thin vermicelli in cardamom-infused full cream milk, crowned with saffron and toasted nuts.',
    servings: 4,
    prep_time_mins: 5,
    cook_time_mins: 20,
    ingredients: [
      { name: 'Roasted Seviyan (Vermicelli)', quantity: 1, unit: 'cup' },
      { name: 'Full Cream Milk', quantity: 1, unit: 'liter' },
      { name: 'Sugar', quantity: 0.5, unit: 'cup' },
      { name: 'Saffron Strands', quantity: 10, unit: 'threads' },
      { name: 'Cardamom Powder', quantity: 0.5, unit: 'tsp' },
      { name: 'Ghee & Slivered Pistachios', quantity: 2, unit: 'tbsp' }
    ],
    steps: [
      { step_number: 1, instruction: 'Sauté seviyan in desi ghee for 2 minutes until aromatic and golden.', timer_seconds: 120 },
      { step_number: 2, instruction: 'Bring milk to a gentle boil, add roasted seviyan, and simmer on low for 10 minutes.', timer_seconds: 600 },
      { step_number: 3, instruction: 'Stir in sugar, saffron milk, and cardamom; garnish with toasted pistachios.', timer_seconds: 180 }
    ]
  }
];

export default function FestivalCalendarPage({ onSelectRecipe, onNavigate }) {
  const { isRecipeSaved, toggleSaveRecipe } = useRecipes();
  const { currentLang } = useLanguage();
  const isHi = currentLang === 'hi';

  // Full October 2025 - April 2026 month sequence
  const monthKeys = ['10-2025', '11-2025', '12-2025', '01-2026', '02-2026', '03-2026', '04-2026'];
  const [currentMonthIndex, setCurrentMonthIndex] = useState(0); // 0 = '10-2025' (October 2025)
  const activeMonthKey = monthKeys[currentMonthIndex];
  const activeMonthData = FESTIVALS_DATA_2025_2026[activeMonthKey] || FESTIVALS_DATA_2025_2026['10-2025'];

  // Active selected festival date (Default: 20 October 2025 for Diwali)
  const [selectedFestivalDate, setSelectedFestivalDate] = useState({
    day: 20,
    monthKey: '10-2025',
    name: 'Diwali',
    dateText: '20 October 2025 • Monday',
    tag: 'Diwali'
  });

  // Filter recipes based on selected festival (default empty = all 3 initial cards populated)
  const [recipeFilterTag, setRecipeFilterTag] = useState('');

  // Month navigation handlers
  const handlePrevMonth = () => {
    setCurrentMonthIndex(prev => (prev > 0 ? prev - 1 : monthKeys.length - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonthIndex(prev => (prev < monthKeys.length - 1 ? prev + 1 : 0));
  };

  // Jump to specific festival from Upcoming list
  const handleSelectUpcomingFestival = (festKey, day, festName, dateText, tag) => {
    const idx = monthKeys.indexOf(festKey);
    if (idx !== -1) {
      setCurrentMonthIndex(idx);
    }
    setSelectedFestivalDate({
      day,
      monthKey: festKey,
      name: festName,
      dateText,
      tag
    });
    setRecipeFilterTag(tag);
  };

  // Handle clicking a date cell
  const handleCellClick = (day) => {
    const fest = activeMonthData.festivalDates?.[day];
    if (fest) {
      setSelectedFestivalDate({
        day,
        monthKey: activeMonthKey,
        name: fest.name,
        dateText: `${day} ${activeMonthData.monthName} • ${fest.weekday || 'Festival Day'}`,
        tag: fest.tag
      });
      setRecipeFilterTag(fest.tag);
    } else {
      setSelectedFestivalDate({
        day,
        monthKey: activeMonthKey,
        name: 'Selected Date',
        dateText: `${day} ${activeMonthData.monthName}`,
        tag: ''
      });
    }
  };

  // Filtered recipes: when filter is set, show matching; if none or empty, show all 3 initial cards
  const displayedRecipes = useMemo(() => {
    if (!recipeFilterTag) return FESTIVAL_RECIPES;
    const filtered = FESTIVAL_RECIPES.filter(r => 
      r.festival_tag.toLowerCase().includes(recipeFilterTag.toLowerCase()) ||
      recipeFilterTag.toLowerCase().includes(r.festival_tag.toLowerCase())
    );
    return filtered.length > 0 ? filtered : FESTIVAL_RECIPES;
  }, [recipeFilterTag]);

  // Construct Calendar Grid cells
  const calendarCells = useMemo(() => {
    const { daysInMonth, prevMonthOverflow, nextMonthOverflow, festivalDates = {} } = activeMonthData;
    const cells = [];

    // 1. Previous month overflow
    prevMonthOverflow.forEach((day, i) => {
      cells.push({ day, type: 'overflow-prev', key: `prev-${i}` });
    });

    // 2. Current month days (1..daysInMonth)
    for (let d = 1; d <= daysInMonth; d++) {
      const fest = festivalDates[d];
      cells.push({
        day: d,
        type: 'current',
        key: `cur-${d}`,
        festival: fest
      });
    }

    // 3. Next month overflow
    nextMonthOverflow.forEach((day, i) => {
      cells.push({ day, type: 'overflow-next', key: `next-${i}` });
    });

    return cells;
  }, [activeMonthData]);

  const seoData = isHi ? FESTIVALS_HUB_SEO.hi : FESTIVALS_HUB_SEO.en;

  return (
    <div className="space-y-8 pb-16 max-w-7xl mx-auto px-4 sm:px-6">
      {/* 100% Google Rich Results SEO Head Manager */}
      <SEOHead
        title={isHi ? "भारतीय त्योहार रेसिपी 2026 — दिवाली, ईद, होली व नवरात्रि" : "Indian Festival Recipes 2026 — Diwali, Eid, Holi & Navratri"}
        description={isHi ? "भारतीय त्योहारों के पारंपरिक पकवान, व्रत की थाली, शुभ मुहूर्त और प्रामाणिक मिठाइयों की रेसिपीज़।" : "Explore auspicious Indian festival recipes with auspicious timings, traditional fasting (vrat) dishes, and authentic festive sweets for Diwali, Eid, Holi & Navratri."}
        canonical={isHi ? "/hi/festivals" : "/festivals"}
        breadcrumbs={[
          { name: isHi ? 'होम' : 'Home', item: isHi ? '/hi' : '/' },
          { name: isHi ? 'त्योहार' : 'Festivals', item: isHi ? '/hi/festivals' : '/festivals' }
        ]}
        schema={generateFaqPageJsonLd(seoData.faqs, isHi ? 'hi' : 'en')}
      />
      
      {/* =========================================================================
          1. PAGE HEADER
          Left-aligned Main Title: Bold dark burnt-orange heading "Festival Calendar • 2025-2026 Festivals"
          Subtitle: Warm gray text directly below: "Upcoming Indian Festivals, Dates & Festival Special Recipes"
      ========================================================================= */}
      <div className="space-y-1.5 pt-2 border-b border-[#F3E5D8] dark:border-[#2E2219] pb-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#C2410C] dark:text-orange-400 tracking-tight">
          {isHi ? "भारतीय त्योहार कैलेंडर • 2025-2026 त्योहार" : "Festival Calendar • 2025-2026 Festivals"}
        </h1>
        <p className="text-xs sm:text-sm text-[#6B7280] dark:text-neutral-400 font-medium">
          {isHi ? "आगामी भारतीय त्योहार, शुभ तिथियाँ एवं त्योहार स्पेशल रेसिपीज़" : "Upcoming Indian Festivals, Dates & Festival Special Recipes"}
        </p>
      </div>

      {/* =========================================================================
          2. TWO-COLUMN LAYOUT
          Left: Interactive Festival Calendar & Upcoming Festivals (7 cols)
          Right: Festival Special Recipes Panel (5 cols)
      ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* =======================================================================
            LEFT COLUMN — INTERACTIVE FESTIVAL CALENDAR CARD
        ======================================================================= */}
        <div className="lg:col-span-7 xl:col-span-7 space-y-6">
          
          {/* Main Pure White Rounded Card (16px radius) with subtle warm border and soft shadow */}
          <div className="bg-white dark:bg-[#1C1510] rounded-[16px] border border-[#F3E5D8] dark:border-[#2E2219] shadow-warm p-5 sm:p-6 space-y-5">
            
            {/* Calendar Header: Calendar icon next to bold title */}
            <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-orange-100 dark:bg-orange-950/60 text-[#F97316] flex items-center justify-center shrink-0">
                  <CalendarIcon className="w-4 h-4 stroke-[2.5]" />
                </div>
                <h2 className="text-sm sm:text-base font-extrabold text-neutral-900 dark:text-white tracking-tight">
                  {isHi ? "अक्टूबर - अप्रैल 2025-2026 • त्योहार कैलेंडर" : "October - April 2025-2026 • Festival Calendar"}
                </h2>
              </div>

              <span className="text-[11px] font-bold text-[#F97316] bg-[#FCEEE3] dark:bg-amber-950/40 px-2.5 py-1 rounded-full">
                {isHi ? "इंटरैक्टिव" : "Interactive"}
              </span>
            </div>

            {/* Month Switcher Bar: Centered soft-peach pill control with clickable arrows */}
            <div className="flex items-center justify-center py-1">
              <div className="bg-[#FCEEE3] dark:bg-amber-950/40 border border-[#F5DDD0] dark:border-amber-900/40 rounded-full px-4 py-1.5 flex items-center justify-between gap-5 shadow-2xs select-none">
                <button
                  onClick={handlePrevMonth}
                  className="p-1 rounded-full text-[#7C2D12] dark:text-amber-200 hover:bg-white/60 dark:hover:bg-neutral-800 transition active:scale-95 cursor-pointer"
                  title="Previous Month"
                  aria-label="Previous Month"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
                </button>

                <span className="text-xs sm:text-sm font-black text-[#7C2D12] dark:text-amber-200 tracking-tight min-w-[130px] text-center">
                  {isHi ? ({
                    '10-2025': 'अक्टूबर 2025',
                    '11-2025': 'नवंबर 2025',
                    '12-2025': 'दिसंबर 2025',
                    '01-2026': 'जनवरी 2026',
                    '02-2026': 'फरवरी 2026',
                    '03-2026': 'मार्च 2026',
                    '04-2026': 'अप्रैल 2026'
                  }[activeMonthKey] || activeMonthData.monthName) : activeMonthData.monthName}
                </span>

                <button
                  onClick={handleNextMonth}
                  className="p-1 rounded-full text-[#7C2D12] dark:text-amber-200 hover:bg-white/60 dark:hover:bg-neutral-800 transition active:scale-95 cursor-pointer"
                  title="Next Month"
                  aria-label="Next Month"
                >
                  <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>

            {/* Weekday Row: 7 solid orange rounded pill headers */}
            <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center select-none">
              {(isHi 
                ? ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि'] 
                : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
              ).map((day) => (
                <div
                  key={day}
                  className="bg-[#F97316] text-white font-extrabold text-[11px] sm:text-xs py-1.5 rounded-full shadow-2xs tracking-wide"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Interactive Date Grid */}
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2 pt-1 text-center">
              {calendarCells.map((cell) => {
                // 1. Overflow dates (Muted in light gray)
                if (cell.type !== 'current') {
                  return (
                    <div
                      key={cell.key}
                      className="min-h-[54px] sm:min-h-[60px] p-1 rounded-xl bg-neutral-50/50 dark:bg-neutral-900/30 text-neutral-300 dark:text-neutral-600 text-xs font-semibold flex items-center justify-center select-none"
                    >
                      {cell.day}
                    </div>
                  );
                }

                // 2. Current Month Dates
                const fest = cell.festival;
                const isSelected = selectedFestivalDate?.day === cell.day && selectedFestivalDate?.monthKey === activeMonthKey;
                const isPrimaryDiwali = (fest?.isPrimary && cell.day === 20 && activeMonthKey === '10-2025');

                // Primary Selected Festival Date (20 October 2025 - Diwali): Deep burnt orange with white text & small "Diwali" diya pill badge underneath
                if (isPrimaryDiwali || (isSelected && fest)) {
                  return (
                    <div
                      key={cell.key}
                      onClick={() => handleCellClick(cell.day)}
                      className="min-h-[54px] sm:min-h-[60px] p-1 rounded-xl bg-[#C2410C] text-white cursor-pointer transition shadow-md flex flex-col items-center justify-start scale-102 ring-2 ring-[#EA580C]"
                      title={`${cell.day}: ${fest.name}`}
                    >
                      <span className="text-xs sm:text-sm font-black text-white">
                        {cell.day}
                      </span>
                      <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-full bg-white/20 text-white mt-1 truncate max-w-[62px] flex items-center justify-center gap-0.5 leading-tight shadow-2xs">
                        <span>🪔</span>
                        <span className="truncate">{cell.day === 20 && activeMonthKey === '10-2025' ? 'Diwali' : fest.label}</span>
                      </span>
                    </div>
                  );
                }

                // Highlighted Festival Dates (Warm orange/peach rounded tiles with inline festival labels)
                if (fest) {
                  return (
                    <div
                      key={cell.key}
                      onClick={() => handleCellClick(cell.day)}
                      className="min-h-[54px] sm:min-h-[60px] p-1 rounded-xl bg-[#FAF0E6] dark:bg-orange-950/40 border border-[#F5DDD0] dark:border-orange-900/50 hover:bg-[#F5ECE0] dark:hover:bg-orange-900/40 text-neutral-800 dark:text-neutral-100 cursor-pointer transition shadow-2xs flex flex-col items-center justify-start hover:scale-102"
                      title={fest.name}
                    >
                      <span className="text-xs sm:text-sm font-extrabold text-[#C2410C] dark:text-orange-300">
                        {cell.day}
                      </span>
                      <span className="text-[9px] font-bold text-[#7C2D12] dark:text-amber-200 truncate max-w-[54px] sm:max-w-[62px] block mt-0.5 leading-tight">
                        {fest.label}
                      </span>
                    </div>
                  );
                }

                // Standard Regular Dates
                return (
                  <div
                    key={cell.key}
                    onClick={() => handleCellClick(cell.day)}
                    className={`min-h-[54px] sm:min-h-[60px] p-1 rounded-xl transition text-xs font-semibold flex items-center justify-center cursor-pointer select-none ${
                      isSelected
                        ? 'bg-orange-100 dark:bg-neutral-800 text-[#C2410C] dark:text-orange-300 ring-2 ring-orange-400'
                        : 'bg-white dark:bg-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    {cell.day}
                  </div>
                );
              })}
            </div>

            {/* Selected Festival Highlight Line: Centered text below the grid with diya icons on both sides */}
            <div className="py-2.5 px-4 rounded-xl bg-[#FCEEE3] dark:bg-amber-950/30 border border-[#F5DDD0] dark:border-amber-900/30 text-center">
              <p className="text-xs sm:text-sm font-black text-[#7C2D12] dark:text-amber-200 flex items-center justify-center gap-2 flex-wrap">
                <span className="text-base select-none">🪔</span>
                <span>• {selectedFestivalDate.name} — {selectedFestivalDate.dateText} •</span>
                <span className="text-base select-none">🪔</span>
              </p>
            </div>

            {/* Subtle horizontal divider */}
            <div className="border-b border-[#F3E5D8] dark:border-neutral-800 pt-1" />

            {/* Upcoming Festivals List */}
            <div className="space-y-3 pt-1">
              <h3 className="text-sm font-black text-neutral-900 dark:text-white uppercase tracking-wider">
                {isHi ? "आगामी प्रमुख त्योहार" : "Upcoming Festivals"}
              </h3>

              <div className="space-y-2.5">
                
                {/* 1. Colorful Splash Icon: Holi */}
                <div
                  onClick={() => handleSelectUpcomingFestival('03-2026', 14, isHi ? 'होली' : 'Holi', isHi ? '14 मार्च 2026 • शुक्रवार' : '14 March 2026 • Friday', 'Holi')}
                  className="p-3 sm:p-3.5 rounded-xl border border-neutral-100 dark:border-neutral-800 hover:border-pink-300 dark:hover:border-pink-900/50 bg-[#FAF5EE] dark:bg-neutral-800/60 hover:bg-[#F5ECE0] cursor-pointer transition flex items-center gap-3.5 shadow-2xs group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 via-rose-400 to-amber-300 text-white flex items-center justify-center shrink-0 shadow-xs text-lg group-hover:scale-105 transition-transform">
                    🎨
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs sm:text-sm font-black text-neutral-900 dark:text-white truncate">
                      {isHi ? "होली – 14 मार्च 2026 • शुक्रवार" : "Holi – 14 March 2026 • Friday"}
                    </h4>
                    <p className="text-xs text-[#6B7280] dark:text-neutral-400 font-medium truncate mt-0.5">
                      {isHi ? "रंगों का त्योहार • होली स्पेशल गुजिया व ठंडाई" : "Festival of Colors • Holi Special Recipes"}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-pink-500 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </div>

                {/* 2. Green Crescent Moon Icon: Eid al-Fitr */}
                <div
                  onClick={() => handleSelectUpcomingFestival('04-2026', 10, isHi ? 'ईद उल-फ़ितर' : 'Eid al-Fitr', isHi ? '10 अप्रैल 2026 • शुक्रवार' : '10 April 2026 • Friday', 'Eid')}
                  className="p-3 sm:p-3.5 rounded-xl border border-neutral-100 dark:border-neutral-800 hover:border-emerald-300 dark:hover:border-emerald-900/50 bg-[#FAF5EE] dark:bg-neutral-800/60 hover:bg-[#F5ECE0] cursor-pointer transition flex items-center gap-3.5 shadow-2xs group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shrink-0 shadow-xs text-lg group-hover:scale-105 transition-transform">
                    🌙
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs sm:text-sm font-black text-neutral-900 dark:text-white truncate">
                      {isHi ? "ईद उल-फ़ितर – 10 अप्रैल 2026 • शुक्रवार" : "Eid al-Fitr – 10 April 2026 • Friday"}
                    </h4>
                    <p className="text-xs text-[#6B7280] dark:text-neutral-400 font-medium truncate mt-0.5">
                      {isHi ? "मीठी ईद • सेवइयां, शीर खुरमा व शाही दावत" : "Sweet Eid • Seviyan, Biryani Special"}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-emerald-600 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </div>

                {/* 3. Lit Diya Icon: Diwali */}
                <div
                  onClick={() => handleSelectUpcomingFestival('10-2025', 20, isHi ? 'दिवाली' : 'Diwali', isHi ? '20 अक्टूबर 2025 • सोमवार' : '20 October 2025 • Monday', 'Diwali')}
                  className="p-3 sm:p-3.5 rounded-xl border border-neutral-100 dark:border-neutral-800 hover:border-orange-300 dark:hover:border-orange-900/50 bg-[#FAF5EE] dark:bg-neutral-800/60 hover:bg-[#F5ECE0] cursor-pointer transition flex items-center gap-3.5 shadow-2xs ring-1 ring-orange-300/40 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-[#F97316] text-white flex items-center justify-center shrink-0 shadow-xs text-lg group-hover:scale-105 transition-transform">
                    🪔
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs sm:text-sm font-black text-neutral-900 dark:text-white truncate">
                      {isHi ? "दिवाली – 20 अक्टूबर 2025 • सोमवार" : "Diwali – 20 October 2025 • Monday"}
                    </h4>
                    <p className="text-xs text-[#6B7280] dark:text-neutral-400 font-medium truncate mt-0.5">
                      {isHi ? "रोशनी का महापर्व • काजू कतली, बेसन लड्डू स्पेशल" : "Festival of Lights • Gujiya, Ladoo Special"}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#F97316] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </div>

              </div>
            </div>

          </div>

        </div>

        {/* =======================================================================
            RIGHT COLUMN — FESTIVAL SPECIAL RECIPES PANEL
        ======================================================================= */}
        <div className="lg:col-span-5 xl:col-span-5 space-y-5">
          
          {/* Section Header Row */}
          <div className="flex items-center justify-between pb-1">
            <h2 className="text-base sm:text-lg font-black text-neutral-900 dark:text-white tracking-tight">
              {isHi ? "त्योहार स्पेशल रेसिपीज़" : "Festival Special Recipes"}
            </h2>

            {/* Clickable Underlined Link: View All Festivals → */}
            <button
              onClick={() => setRecipeFilterTag('')}
              className="text-xs font-bold text-[#F97316] hover:underline flex items-center gap-1 cursor-pointer transition"
            >
              <span>{isHi ? "सभी त्योहार देखें →" : "View All Festivals →"}</span>
            </button>
          </div>

          {/* Active Filter Notice if filtered */}
          {recipeFilterTag && (
            <div className="flex items-center justify-between bg-[#FCEEE3] dark:bg-amber-950/40 border border-[#F5DDD0] dark:border-amber-900/40 px-3 py-1.5 rounded-xl text-xs font-bold text-[#7C2D12] dark:text-amber-200">
              <span>{isHi ? `${recipeFilterTag} खास व्यंजन (${displayedRecipes.length})` : `Showing ${recipeFilterTag} Specials (${displayedRecipes.length})`}</span>
              <button
                onClick={() => setRecipeFilterTag('')}
                className="text-[11px] underline hover:text-[#C2410C] cursor-pointer"
              >
                {isHi ? "फ़िल्टर हटाएं ✕" : "Clear filter ✕"}
              </button>
            </div>
          )}

          {/* Stacked Festival Recipe Cards */}
          <div className="space-y-4">
            {displayedRecipes.map((recipe) => {
              const isSaved = isRecipeSaved(recipe.id);
              // Single source: title/time/difficulty come from the linked recipe
              // when it exists in recipe data (fixture only as a fallback).
              const liveRecipe = recipes.find(r => r.slug === recipe.slug) || recipe;
              const recTitle = getCleanRecipeTitle(liveRecipe, isHi ? 'hi' : 'en') || liveRecipe.title;
              return (
                <div
                  key={recipe.id}
                  onClick={() => {
                    if (onSelectRecipe) onSelectRecipe(liveRecipe);
                  }}
                  className="bg-white dark:bg-[#1C1510] rounded-[16px] border border-[#F3E5D8] dark:border-[#2E2219] shadow-warm overflow-hidden hover:shadow-warm-hover transition cursor-pointer group"
                >
                  {/* Dish Hero Photo with floating white circular Heart icon */}
                  <div className="relative w-full h-44 sm:h-48 overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                    <img
                      src={recipe.image_url}
                      alt={recTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />

                    {/* Floating white circular Heart (Favorite) icon on top-right */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveRecipe(recipe.id);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 dark:bg-neutral-900/90 backdrop-blur-xs flex items-center justify-center shadow-md text-rose-500 hover:scale-110 active:scale-90 transition cursor-pointer"
                      title={isSaved ? 'Remove from favorites' : 'Save to favorites'}
                      aria-label={isSaved ? 'Remove from favorites' : 'Save to favorites'}
                    >
                      <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : 'text-neutral-600'}`} />
                    </button>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-4 space-y-2 text-center">
                    
                    {/* Badge for Mutton Biryani (green pill title badge) */}
                    {recipe.badge_type === 'green' && (
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 inline-flex items-center gap-1 shadow-2xs">
                        {recipe.badge_text || (isHi ? 'ईद स्पेशल • मुख्य पकवान' : 'Eid Special • Main Course')}
                      </span>
                    )}

                    {/* Badge for Seviyan / Kheer (soft pink/magenta pill title badge) */}
                    {recipe.badge_type === 'pink' && (
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-pink-100 text-pink-800 dark:bg-pink-950/80 dark:text-pink-300 border border-pink-200 dark:border-pink-800/60 inline-flex items-center gap-1 shadow-2xs">
                        {recipe.badge_text || (isHi ? 'होली स्पेशल • मिठाई' : 'Holi Special • Sweet')}
                      </span>
                    )}

                    {/* Centered bold recipe title */}
                    <h3 className="text-lg font-black text-neutral-900 dark:text-white tracking-tight">
                      {recTitle}
                    </h3>

                    {/* Colored festival/course category subtitle */}
                    <p className="text-xs font-semibold text-[#EA580C] dark:text-orange-400">
                      {recipe.subtitle}
                    </p>

                    {/* Yellow star rating with review count */}
                    <div className="flex items-center justify-center gap-1.5 text-xs">
                      <span className="flex items-center text-amber-500 font-bold">
                        ★ {recipe.rating}
                      </span>
                      <span className="text-[#6B7280] dark:text-neutral-400 font-medium">
                        ({recipe.reviews_count} {isHi ? 'रिव्यूज' : 'reviews'})
                      </span>
                    </div>

                    {/* Bottom metadata row (clock icon + cook time + difficulty + festival tag) */}
                    <div className="pt-3 border-t border-[#F3E5D8] dark:border-neutral-800 flex items-center justify-between text-xs text-[#6B7280] dark:text-neutral-400 font-medium">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#F97316]" />
                        {`${getTotalMins(liveRecipe)} min`}
                      </span>
                      <span>•</span>
                      <span>{liveRecipe.difficulty}</span>
                      <span>•</span>
                      <span className="font-bold text-[#F97316] bg-[#FCEEE3] dark:bg-amber-950/40 px-2.5 py-0.5 rounded-full text-[10px]">
                        {recipe.festival_tag}
                      </span>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA Button: Centered solid orange rounded button labeled "View All Recipes →" */}
          <button
            onClick={() => {
              if (onNavigate) {
                onNavigate(isHi ? '/hi/recipes' : '/recipes');
              } else {
                window.location.hash = isHi ? '/hi/recipes' : '/recipes';
              }
            }}
            className="w-full py-3.5 px-4 rounded-xl bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.99] text-white font-extrabold text-xs sm:text-sm shadow-warm hover:shadow-warm-hover transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{isHi ? "सभी रेसिपीज़ देखें →" : "View All Recipes →"}</span>
          </button>

        </div>

      </div>

      {/* =========================================================================
          3. DEDICATED FESTIVAL SPECIAL RECIPE HUBS DIRECTORY
      ========================================================================= */}
      <section className="bg-white dark:bg-[#1C1510] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2219] p-6 space-y-4 shadow-warm">
        <div className="border-b border-[#F3E5D8] dark:border-[#2E2219] pb-3 flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-[#1F2937] dark:text-white">
              {isHi ? 'भारतीय त्योहार एवं उत्सव विशेष रेसिपी संग्रह' : 'Explore Dedicated Festival Special Recipes'}
            </h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              {isHi ? 'हर त्योहार के लिए प्रामाणिक व परखे गए पारंपरिक पकवान और मिठाइयां' : 'Authentic Indian recipes, auspicious sweets, and fasting thalis for every celebration'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pt-1">
          {INDIAN_FESTIVALS.map(f => {
            const cleanName = (isHi && f.name_hi ? f.name_hi : f.name).split('(')[0].trim();
            const targetPath = isHi ? `/hi/festival/${f.slug}-special-recipes` : `/festival/${f.slug}-special-recipes`;
            return (
              <div
                key={f.id}
                onClick={() => onNavigate ? onNavigate(targetPath) : (window.location.hash = targetPath)}
                className="p-4 rounded-xl border border-[#F3E5D8] dark:border-[#2E2219] hover:border-orange-300 dark:hover:border-orange-800 bg-[#FAF5EE] dark:bg-neutral-800/40 hover:bg-[#F5ECE0] cursor-pointer transition flex flex-col justify-between group"
              >
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-[#C2410C] dark:text-orange-400 uppercase tracking-wider">
                    {f.date_display}
                  </span>
                  <h3 className="text-sm font-extrabold text-neutral-900 dark:text-white group-hover:text-[#C2410C] transition">
                    {cleanName}
                  </h3>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                    {isHi && f.description_hi ? f.description_hi : f.description}
                  </p>
                </div>
                <div className="pt-3 mt-2 border-t border-orange-100 dark:border-neutral-800 flex items-center justify-between text-xs font-bold text-[#C2410C] dark:text-orange-400">
                  <span>{isHi ? 'रेसिपीज़ देखें →' : 'View Recipes →'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* In-Depth Festive Culinary Overview & Visible FAQs (350+ words, <20% overlap) */}
      <ListingSeoSection seoData={seoData} isHi={isHi} />

    </div>
  );
}

