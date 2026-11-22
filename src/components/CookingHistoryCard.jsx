import React, { useState, useMemo } from 'react';
import { 
  Calendar as CalendarIcon, ChevronLeft, ChevronRight, 
  CheckCircle2, BarChart3, FileText, ArrowRight, Sparkles, 
  Filter, Utensils, Clock, ChevronDown, ChevronUp, UserCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// Sample Seed Cooking History Data (with exact requested seed items)
export const INITIAL_COOKING_HISTORY = [
  {
    id: 'ch-1',
    recipe_name: 'Biryani',
    servings: 5,
    cooked_at: '2024-10-14T19:30:00.000Z',
    display_date: '14 Oct 2024 • 19:30',
    day_number: 14,
    month: 9, // October (0-indexed: 9)
    year: 2024,
    inline_label: 'Biryani',
    status: 'Completed',
    image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'ch-2',
    recipe_name: 'Paneer Butter Masala',
    servings: 4,
    cooked_at: '2024-10-12T20:15:00.000Z',
    display_date: '12 Oct 2024 • 20:15',
    day_number: 12,
    month: 9,
    year: 2024,
    inline_label: 'Paneer Butter Masala',
    status: 'Completed',
    image_url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'ch-3',
    recipe_name: 'Curry & Rice',
    servings: 3,
    cooked_at: '2024-10-09T13:10:00.000Z',
    display_date: '9 Oct 2024 • 13:10',
    day_number: 9,
    month: 9,
    year: 2024,
    inline_label: 'Curry & Rice',
    status: 'Completed',
    image_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'ch-4',
    recipe_name: 'Veg Pulao',
    servings: 4,
    cooked_at: '2024-10-05T19:00:00.000Z',
    display_date: '5 Oct 2024 • 19:00',
    day_number: 5,
    month: 9,
    year: 2024,
    inline_label: 'Veg Pulao',
    status: 'Completed',
    image_url: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=300&auto=format&fit=crop&q=80'
  },
  // Additional 8 items in October 2024 to make total 12 recipes cooked this month
  {
    id: 'ch-5',
    recipe_name: 'Chana Masala',
    servings: 4,
    cooked_at: '2024-10-02T13:00:00.000Z',
    display_date: '2 Oct 2024 • 13:00',
    day_number: 2,
    month: 9,
    year: 2024,
    inline_label: 'Chana Masala',
    status: 'Completed',
    image_url: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'ch-6',
    recipe_name: 'Butter Chicken',
    servings: 4,
    cooked_at: '2024-10-16T20:30:00.000Z',
    display_date: '16 Oct 2024 • 20:30',
    day_number: 16,
    month: 9,
    year: 2024,
    inline_label: 'Butter Chicken',
    status: 'Completed',
    image_url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'ch-7',
    recipe_name: 'Dal Makhani',
    servings: 4,
    cooked_at: '2024-10-19T12:45:00.000Z',
    display_date: '19 Oct 2024 • 12:45',
    day_number: 19,
    month: 9,
    year: 2024,
    inline_label: 'Dal Makhani',
    status: 'Completed',
    image_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'ch-8',
    recipe_name: 'Masala Dosa',
    servings: 2,
    cooked_at: '2024-10-21T19:15:00.000Z',
    display_date: '21 Oct 2024 • 19:15',
    day_number: 21,
    month: 9,
    year: 2024,
    inline_label: 'Masala Dosa',
    status: 'Completed',
    image_url: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'ch-9',
    recipe_name: 'Gulab Jamun',
    servings: 6,
    cooked_at: '2024-10-24T18:00:00.000Z',
    display_date: '24 Oct 2024 • 18:00',
    day_number: 24,
    month: 9,
    year: 2024,
    inline_label: 'Gulab Jamun',
    status: 'Completed',
    image_url: 'https://images.unsplash.com/photo-1589119908995-c6837fa14d48?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'ch-10',
    recipe_name: 'Palak Paneer',
    servings: 4,
    cooked_at: '2024-10-26T20:00:00.000Z',
    display_date: '26 Oct 2024 • 20:00',
    day_number: 26,
    month: 9,
    year: 2024,
    inline_label: 'Palak Paneer',
    status: 'Completed',
    image_url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'ch-11',
    recipe_name: 'Aloo Gobi',
    servings: 3,
    cooked_at: '2024-10-28T13:30:00.000Z',
    display_date: '28 Oct 2024 • 13:30',
    day_number: 28,
    month: 9,
    year: 2024,
    inline_label: 'Aloo Gobi',
    status: 'Completed',
    image_url: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'ch-12',
    recipe_name: 'Hyderabadi Dum Biryani',
    servings: 5,
    cooked_at: '2024-10-30T19:45:00.000Z',
    display_date: '30 Oct 2024 • 19:45',
    day_number: 30,
    month: 9,
    year: 2024,
    inline_label: 'Dum Biryani',
    status: 'Completed',
    image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&auto=format&fit=crop&q=80'
  }
];

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function CookingHistoryCard({ className = '', onSelectRecipe }) {
  const { user } = useAuth();

  // Initialize Month/Year to October 2024 to match seed requirements
  const [currentDate, setCurrentDate] = useState(() => new Date(2024, 9, 1));
  const [selectedDayFilter, setSelectedDayFilter] = useState(null);
  const [showFullHistory, setShowFullHistory] = useState(false);

  // Month and Year values
  const currentMonthIndex = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const monthHeading = `${MONTH_NAMES[currentMonthIndex]} ${currentYear}`;

  // Month navigation handlers
  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonthIndex - 1, 1));
    setSelectedDayFilter(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonthIndex + 1, 1));
    setSelectedDayFilter(null);
  };

  const handleResetToOctober2024 = () => {
    setCurrentDate(new Date(2024, 9, 1));
    setSelectedDayFilter(null);
  };

  // Get all cooked records (Seed + Local Storage User Cooked Meals)
  const allRecords = useMemo(() => {
    let localHistory = [];
    try {
      const saved = localStorage.getItem('zaayka_cooking_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          localHistory = parsed.map(item => {
            const dateObj = item.created_at ? new Date(item.created_at) : new Date();
            return {
              id: item.id || `local-${Date.now()}-${Math.random()}`,
              recipe_name: item.recipe_name || item.title || 'Delicious Homemade Dish',
              cooked_date: item.cooked_date || dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              day_number: dateObj.getDate(),
              month: dateObj.getMonth(),
              year: dateObj.getFullYear(),
              meal_time: item.meal_time || 'Dinner',
              servings_cooked: item.servings_cooked || 4,
              rating: item.rating || 5,
              cooking_time_mins: item.cooking_time_mins || 35,
              status: 'Completed',
              image_url: item.image_url || 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&auto=format&fit=crop&q=80'
            };
          });
        }
      }
    } catch (e) {}

    return [...INITIAL_COOKING_HISTORY, ...localHistory];
  }, []);

  // Get cooked records for current month
  const monthlyRecords = useMemo(() => {
    return allRecords.filter(
      r => r.month === currentMonthIndex && r.year === currentYear
    );
  }, [allRecords, currentMonthIndex, currentYear]);

  // Map of day -> cooked items
  const cookedDaysMap = useMemo(() => {
    const map = {};
    monthlyRecords.forEach(rec => {
      if (!map[rec.day_number]) {
        map[rec.day_number] = [];
      }
      map[rec.day_number].push(rec);
    });
    return map;
  }, [monthlyRecords]);

  // Days in month calculation
  const { calendarCells, daysInMonth } = useMemo(() => {
    const totalDays = new Date(currentYear, currentMonthIndex + 1, 0).getDate();
    const firstDayOfWeek = new Date(currentYear, currentMonthIndex, 1).getDay(); // 0 = Sun
    
    const cells = [];
    // Padding before 1st of month
    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push({ day: null, key: `empty-${i}` });
    }
    // Days 1..N
    for (let d = 1; d <= totalDays; d++) {
      cells.push({ day: d, key: `day-${d}` });
    }
    return { calendarCells: cells, daysInMonth: totalDays };
  }, [currentYear, currentMonthIndex]);

  // Filtered recipe list to display in recent activity
  const displayedActivities = useMemo(() => {
    let list = monthlyRecords;
    if (selectedDayFilter !== null) {
      list = list.filter(r => r.day_number === selectedDayFilter);
    }
    // If not showing full history, show top 4 primary seed items
    if (!showFullHistory && selectedDayFilter === null) {
      return list.slice(0, 4);
    }
    return list;
  }, [monthlyRecords, selectedDayFilter, showFullHistory]);

  // Click on date in calendar
  const handleDayClick = (day) => {
    if (!day) return;
    if (selectedDayFilter === day) {
      setSelectedDayFilter(null); // toggle off
    } else {
      setSelectedDayFilter(day);
    }
  };

  return (
    <div className={`bg-white dark:bg-[#1E1E1E] rounded-[16px] border border-[#F2E8DC] dark:border-neutral-800 shadow-md shadow-orange-950/5 overflow-hidden transition-all duration-200 ${className}`}>
      
      {/* 1. Top Header Bar: Solid vibrant orange (#F97316) */}
      <div className="w-full bg-[#F97316] text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-xs">
            <CalendarIcon className="w-4 h-4 text-white stroke-[2.5]" />
          </div>
          <div>
            <h2 className="text-base font-extrabold tracking-tight text-white leading-tight">
              Cooking History
            </h2>
            <p className="text-[11px] text-orange-100 font-medium">
              Tracked Meals & Kitchen Log
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/20 text-white backdrop-blur-xs">
            {monthlyRecords.length} Cooked
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 sm:p-6 space-y-6">
        
        {/* 2. Interactive Monthly Cooking Calendar */}
        <div className="bg-[#FAF6F0] dark:bg-neutral-800/50 rounded-2xl p-4 sm:p-5 border border-[#EFE5D8] dark:border-neutral-700/80 space-y-4">
          
          {/* Month Navigation Bar */}
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrevMonth}
              className="p-1.5 rounded-xl hover:bg-white dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-300 transition shadow-xs active:scale-95"
              title="Previous Month"
              aria-label="Previous Month"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="text-center">
              <h3 className="text-sm sm:text-base font-black text-neutral-800 dark:text-neutral-100 tracking-tight">
                {monthHeading}
              </h3>
              {currentMonthIndex !== 9 || currentYear !== 2024 ? (
                <button
                  onClick={handleResetToOctober2024}
                  className="text-[10px] text-[#F97316] font-bold hover:underline"
                >
                  Back to October 2024
                </button>
              ) : (
                <span className="text-[10px] text-neutral-400 dark:text-neutral-500 font-medium">
                  Monthly Culinary Log
                </span>
              )}
            </div>

            <button
              onClick={handleNextMonth}
              className="p-1.5 rounded-xl hover:bg-white dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-300 transition shadow-xs active:scale-95"
              title="Next Month"
              aria-label="Next Month"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Weekday Row: 7-column header with bullet separators */}
          <div className="grid grid-cols-7 text-center border-b border-[#E8DCCF] dark:border-neutral-700 pb-2">
            {[
              { day: 'Sun', dot: true },
              { day: 'Mon', dot: true },
              { day: 'Tue', dot: true },
              { day: 'Wed', dot: true },
              { day: 'Thu', dot: true },
              { day: 'Fri', dot: true },
              { day: 'Sat', dot: false }
            ].map(({ day, dot }) => (
              <div key={day} className="flex items-center justify-center gap-1 text-[11px] font-bold text-neutral-400 dark:text-neutral-400">
                <span>{day}</span>
                {dot && <span className="text-neutral-300 dark:text-neutral-600 select-none">•</span>}
              </div>
            ))}
          </div>

          {/* Date Grid & Highlights */}
          <div className="grid grid-cols-7 gap-y-2 gap-x-1 sm:gap-x-1.5 pt-1">
            {calendarCells.map((cell) => {
              if (!cell.day) {
                return <div key={cell.key} className="h-12 sm:h-14" />;
              }

              const cookedItems = cookedDaysMap[cell.day] || [];
              const hasCooked = cookedItems.length > 0;
              const isSelected = selectedDayFilter === cell.day;
              // Primary key labels to highlight under the date number
              const primaryLabel = cookedItems[0]?.inline_label;

              return (
                <div
                  key={cell.key}
                  onClick={() => handleDayClick(cell.day)}
                  className={`min-h-[50px] sm:min-h-[58px] flex flex-col items-center justify-start rounded-xl p-0.5 cursor-pointer transition select-none ${
                    isSelected 
                      ? 'ring-2 ring-[#F97316] bg-orange-100/60 dark:bg-orange-950/40' 
                      : hasCooked 
                      ? 'hover:bg-orange-50/80 dark:hover:bg-neutral-700/50' 
                      : 'hover:bg-neutral-100/60 dark:hover:bg-neutral-700/30'
                  }`}
                  title={hasCooked ? `${cookedItems.length} recipe(s) cooked on ${cell.day} ${MONTH_NAMES[currentMonthIndex]}` : `${cell.day} ${MONTH_NAMES[currentMonthIndex]}`}
                >
                  {/* Date number badge */}
                  {hasCooked ? (
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#F97316] text-white font-black text-xs sm:text-sm flex items-center justify-center shadow-xs">
                      {cell.day}
                    </div>
                  ) : (
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full text-neutral-700 dark:text-neutral-300 font-semibold text-xs flex items-center justify-center">
                      {cell.day}
                    </div>
                  )}

                  {/* Inline Dish Label directly under date number */}
                  {hasCooked && primaryLabel && (
                    <span className="text-[9px] sm:text-[10px] text-neutral-700 dark:text-neutral-200 font-bold truncate max-w-[44px] sm:max-w-[62px] text-center block mt-0.5 leading-tight">
                      {primaryLabel}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Filter Indicator */}
          {selectedDayFilter !== null && (
            <div className="pt-2 flex items-center justify-between border-t border-[#E8DCCF] dark:border-neutral-700 text-xs">
              <span className="text-neutral-700 dark:text-neutral-200 font-medium">
                Filtered by: <strong className="text-[#F97316] font-bold">{selectedDayFilter} {MONTH_NAMES[currentMonthIndex]}</strong> ({displayedActivities.length} dish)
              </span>
              <button
                onClick={() => setSelectedDayFilter(null)}
                className="text-xs text-[#F97316] font-bold hover:underline"
              >
                Clear Filter ✕
              </button>
            </div>
          )}

        </div>

        {/* 3. Recent Recipe Activity List */}
        <div className="space-y-3.5">
          
          {/* Section Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-[#FCEEE3] dark:bg-neutral-800 flex items-center justify-center text-[#F97316]">
                <FileText className="w-3.5 h-3.5" />
              </div>
              <h3 className="text-sm font-extrabold text-neutral-900 dark:text-white tracking-tight">
                Recent Recipe Activity
              </h3>
            </div>

            <span className="text-xs text-neutral-400 dark:text-neutral-500 font-medium">
              Showing {displayedActivities.length} of {monthlyRecords.length}
            </span>
          </div>

          {/* Activity Rows */}
          <div className="space-y-2.5">
            {displayedActivities.length === 0 ? (
              <div className="p-6 text-center rounded-xl bg-orange-50/50 dark:bg-neutral-800/40 border border-orange-100 dark:border-neutral-700/60 text-xs space-y-2.5">
                <p className="text-neutral-600 dark:text-neutral-300 font-medium">
                  {selectedDayFilter !== null 
                    ? `No recipes recorded for Day ${selectedDayFilter}.`
                    : `No meals recorded for ${monthHeading} yet.`}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  {selectedDayFilter !== null ? (
                    <button
                      type="button"
                      onClick={() => setSelectedDayFilter(null)}
                      className="px-3.5 py-1.5 rounded-full bg-[#F97316] hover:bg-orange-600 text-white font-bold text-[11px] transition shadow-xs cursor-pointer"
                    >
                      Show All Month Dishes
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResetToOctober2024}
                      className="px-3.5 py-1.5 rounded-full bg-[#F97316] hover:bg-orange-600 text-white font-bold text-[11px] transition shadow-xs cursor-pointer"
                    >
                      View Sample History (Oct 2024)
                    </button>
                  )}
                </div>
              </div>
            ) : (
              displayedActivities.map((act) => (
                <div
                  key={act.id}
                  onClick={() => onSelectRecipe && onSelectRecipe(act)}
                  className="p-3 sm:p-3.5 rounded-xl border border-neutral-100 dark:border-neutral-800 hover:border-orange-200 dark:hover:border-neutral-700 bg-white dark:bg-neutral-800/80 shadow-xs hover:shadow-sm transition flex items-center justify-between gap-3"
                >
                  {/* Left: Circular dish thumbnail image */}
                  <div className="relative shrink-0">
                    <img
                      src={act.image_url}
                      alt={act.recipe_name}
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border border-neutral-200 dark:border-neutral-700 shadow-xs"
                      loading="lazy"
                    />
                  </div>

                  {/* Center: Top line with date/time muted, bottom line bold recipe name & servings */}
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] text-neutral-400 dark:text-neutral-400 font-medium truncate">
                      {act.display_date}
                    </p>
                    <h4 className="text-xs sm:text-sm font-bold text-neutral-800 dark:text-neutral-100 truncate mt-0.5">
                      {act.recipe_name}{' '}
                      <span className="font-normal text-neutral-500 dark:text-neutral-400 text-xs">
                        — for {act.servings} people
                      </span>
                    </h4>
                  </div>

                  {/* Right: Soft green pill badge with checkmark circle icon and text "Completed" */}
                  <div className="shrink-0">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/60 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold flex items-center gap-1 shadow-xs">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 stroke-[2.2]" />
                      <span>{act.status}</span>
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

        </div>

        {/* 4. Monthly Summary Footer Banner: Full-width soft peach/beige (#FCEEE3) */}
        <div className="rounded-xl p-3.5 sm:p-4 bg-[#FCEEE3] dark:bg-amber-950/30 border border-[#F5DDD0] dark:border-amber-900/30 flex items-center justify-between gap-3">
          
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#F97316]/10 dark:bg-amber-900/50 flex items-center justify-center shrink-0 text-[#F97316]">
              <BarChart3 className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-black text-neutral-900 dark:text-white leading-tight">
                {monthlyRecords.length} recipes cooked this month
              </p>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 font-medium">
                {selectedDayFilter !== null ? 'Filtering by selected date' : 'Full monthly activity log'}
              </p>
            </div>
          </div>

          {/* Clickable orange link "View full history →" */}
          <button
            onClick={() => {
              setShowFullHistory(prev => !prev);
              setSelectedDayFilter(null);
            }}
            className="text-xs sm:text-sm font-bold text-[#F97316] hover:underline cursor-pointer flex items-center gap-1 shrink-0 transition"
          >
            <span>{showFullHistory ? 'Show top 4 ↑' : 'View full history →'}</span>
          </button>

        </div>

      </div>

    </div>
  );
}
