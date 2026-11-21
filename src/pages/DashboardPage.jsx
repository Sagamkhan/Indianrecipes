import React, { useState, useMemo } from 'react';
import { 
  Lock, Mail, ArrowRight, ShieldCheck, Info, CheckCircle2, 
  Calendar as CalendarIcon, ChevronLeft, ChevronRight, 
  BarChart3, ChefHat, Refrigerator, Sparkles, Clock, Users,
  TrendingUp, Check, RefreshCw
} from 'lucide-react';
import { useRecipes } from '../context/RecipeContext';
import { useAuth } from '../context/AuthContext';

// October 2024 Seed Data for Cooking History
const OCT_2024_COOKED_DAYS = {
  5: { label: 'Veg Pulao', servings: 4, name: 'Veg Pulao', time: '5 Oct 2024 • 19:00', image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=300&auto=format&fit=crop&q=80' },
  9: { label: 'Curry & Rice', servings: 3, name: 'Curry & Rice', time: '9 Oct 2024 • 13:10', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&auto=format&fit=crop&q=80' },
  12: { label: 'Paneer Butter Masala', servings: 4, name: 'Paneer Butter Masala', time: '12 Oct 2024 • 20:15', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&auto=format&fit=crop&q=80' },
  14: { label: 'Biryani', servings: 5, name: 'Biryani', time: '14 Oct 2024 • 19:30', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&auto=format&fit=crop&q=80' },
  16: { label: 'Butter Chicken', servings: 4, name: 'Butter Chicken', time: '16 Oct 2024 • 20:30', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300&auto=format&fit=crop&q=80' },
  19: { label: 'Dal Makhani', servings: 4, name: 'Dal Makhani', time: '19 Oct 2024 • 12:45', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&auto=format&fit=crop&q=80' },
  21: { label: 'Masala Dosa', servings: 2, name: 'Masala Dosa', time: '21 Oct 2024 • 19:15', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=300&auto=format&fit=crop&q=80' },
  24: { label: 'Gulab Jamun', servings: 6, name: 'Gulab Jamun', time: '24 Oct 2024 • 18:00', image: 'https://images.unsplash.com/photo-1589119908995-c6837fa14d48?w=300&auto=format&fit=crop&q=80' },
  26: { label: 'Palak Paneer', servings: 4, name: 'Palak Paneer', time: '26 Oct 2024 • 20:00', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&auto=format&fit=crop&q=80' },
  28: { label: 'Aloo Gobi', servings: 3, name: 'Aloo Gobi', time: '28 Oct 2024 • 13:30', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&auto=format&fit=crop&q=80' },
  30: { label: 'Dum Biryani', servings: 5, name: 'Hyderabadi Dum Biryani', time: '30 Oct 2024 • 19:45', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&auto=format&fit=crop&q=80' }
};

const SEED_ACTIVITIES = [
  { id: 'act-1', name: 'Biryani', servings: 5, time: '14 Oct 2024 • 19:30', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&auto=format&fit=crop&q=80' },
  { id: 'act-2', name: 'Paneer Butter Masala', servings: 4, time: '12 Oct 2024 • 20:15', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&auto=format&fit=crop&q=80' },
  { id: 'act-3', name: 'Curry & Rice', servings: 3, time: '9 Oct 2024 • 13:10', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&auto=format&fit=crop&q=80' },
  { id: 'act-4', name: 'Veg Pulao', servings: 4, time: '5 Oct 2024 • 19:00', image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=300&auto=format&fit=crop&q=80' }
];

export default function DashboardPage({ onNavigate, onSelectRecipe }) {
  const { recipes } = useRecipes();
  const { user } = useAuth();

  // ---------------------------------------------------------------------------
  // Card 1: Login • OTP Interactive State
  // ---------------------------------------------------------------------------
  const [emailInput, setEmailInput] = useState('priya@zaayka.in');
  // First 4 filled with bold white digits 6, 3, 8, 1, last 2 dashed as requested
  const [otpDigits, setOtpDigits] = useState(['6', '3', '8', '1', '', '']);
  const [otpSentFeedback, setOtpSentFeedback] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(32);

  const handleOtpDigitChange = (index, value) => {
    const digit = value.replace(/[^0-9]/g, '').slice(-1);
    const updated = [...otpDigits];
    updated[index] = digit;
    setOtpDigits(updated);
  };

  const handleSendOtpClick = (e) => {
    e.preventDefault();
    setOtpSentFeedback(true);
    setTimeout(() => setOtpSentFeedback(false), 3000);
  };

  // ---------------------------------------------------------------------------
  // Card 2: Cooking History State
  // ---------------------------------------------------------------------------
  const [selectedDay, setSelectedDay] = useState(null);
  const [showFullHistory, setShowFullHistory] = useState(false);
  const [historyMonth, setHistoryMonth] = useState('October 2024');

  // October 2024 starts on Tuesday (index 2 when Sunday is 0), has 31 days
  const calendarGrid = useMemo(() => {
    // 2 empty slots for Sunday, Monday before 1st Oct
    const cells = [{ empty: true }, { empty: true }];
    for (let d = 1; d <= 31; d++) {
      const cooked = OCT_2024_COOKED_DAYS[d];
      cells.push({
        day: d,
        cooked: Boolean(cooked),
        label: cooked ? cooked.label : null
      });
    }
    // Pad to 35 cells (2 empty slots at end)
    while (cells.length < 35) {
      cells.push({ empty: true });
    }
    return cells;
  }, []);

  const displayedRecentActivities = useMemo(() => {
    if (selectedDay && OCT_2024_COOKED_DAYS[selectedDay]) {
      const item = OCT_2024_COOKED_DAYS[selectedDay];
      return [{ id: `sel-${selectedDay}`, name: item.name, servings: item.servings, time: item.time, image: item.image }];
    }
    if (showFullHistory) {
      return Object.entries(OCT_2024_COOKED_DAYS).map(([d, item]) => ({
        id: `full-${d}`,
        name: item.name,
        servings: item.servings,
        time: item.time,
        image: item.image
      }));
    }
    return SEED_ACTIVITIES;
  }, [selectedDay, showFullHistory]);

  // Today's Recipe object
  const todayRecipe = useMemo(() => {
    return recipes?.find(r => r.slug === 'butter-chicken' || r.title.toLowerCase().includes('butter chicken')) || {
      id: 'rec-butter-chicken-today',
      title: 'Butter Chicken Masala',
      description: 'Classic creamy tomato gravy with tender chicken',
      cook_time_mins: 45,
      servings: 4,
      image_url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&auto=format&fit=crop&q=80'
    };
  }, [recipes]);

  return (
    <div className="space-y-8 pb-16 max-w-7xl mx-auto px-4 sm:px-6">
      
      {/* =========================================================================
          TOP ROW: 2-COLUMN INTERACTIVE DASHBOARD CARDS (DARK THEME)
          Left: Login • OTP
          Right: Cooking History
      ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* -----------------------------------------------------------------------
            LEFT CARD: LOGIN • OTP
        ------------------------------------------------------------------------- */}
        <div className="lg:col-span-5 xl:col-span-5 bg-white dark:bg-[#1E1E1E] rounded-[16px] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm overflow-hidden">
          
          {/* Solid orange header bar with white lock icon and "Login • OTP" title */}
          <div className="bg-[#F97316] text-white px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-xs">
                <Lock className="w-4 h-4 text-white stroke-[2.5]" />
              </div>
              <h2 className="text-base font-extrabold tracking-tight text-white leading-tight">
                Login • OTP
              </h2>
            </div>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/20 text-white">
              Passwordless
            </span>
          </div>

          {/* Dark card body */}
          <div className="p-5 sm:p-6 space-y-5">
            
            {/* Subtitle row with orange envelope icon + "Send OTP via Email" */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-neutral-800 dark:text-white">
                <div className="w-6 h-6 rounded-md bg-[#FCEEE3] dark:bg-[#2A2018] flex items-center justify-center text-[#F97316]">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span>Send OTP via Email</span>
              </div>

              {/* Dark-tinted email input */}
              <div className="relative">
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-[#F9F4EF] dark:bg-[#161616] text-[#1E1E1E] dark:text-white placeholder-[#6B7280] dark:placeholder-[#A1A1AA] text-sm font-medium rounded-xl px-4 py-3.5 border border-[#EADBCC] dark:border-[#2E2E2E] focus:outline-none focus:ring-2 focus:ring-[#F97316] transition"
                />
              </div>

              {/* Full-width solid orange "Send OTP via Email →" button */}
              <button
                onClick={handleSendOtpClick}
                className="w-full bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.99] text-white font-extrabold py-3.5 px-4 rounded-xl shadow-warm hover:shadow-warm-hover transition flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <span>Send OTP via Email</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              {otpSentFeedback && (
                <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>OTP dispatched to {emailInput}!</span>
                </div>
              )}
            </div>

            {/* "Enter OTP" section with 6 dark square digit input boxes */}
            <div className="space-y-3 pt-2 border-t border-neutral-100 dark:border-[#2E2E2E]">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-neutral-900 dark:text-white">
                  Enter OTP
                </h3>
                <span className="text-[11px] text-neutral-400 dark:text-[#A1A1AA]">
                  6-Digit Verification
                </span>
              </div>

              {/* 6 Square digit boxes: First 4 filled with bold white digits 6, 3, 8, 1, last 2 dashed */}
              <div className="grid grid-cols-6 gap-2 sm:gap-2.5 py-1">
                {otpDigits.map((digit, idx) => {
                  const isFilled = Boolean(digit);
                  return (
                    <input
                      key={idx}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                      className={`h-13 sm:h-14 rounded-xl text-center text-xl sm:text-2xl font-black transition-all outline-none select-none ${
                        isFilled
                          ? 'bg-[#F9F4EF] dark:bg-[#161616] border border-[#CBD5E1] dark:border-[#3E3E3E] text-neutral-900 dark:text-white shadow-xs focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/30'
                          : 'border-2 border-dashed border-[#CBD5E1] dark:border-[#4E4E4E] bg-white/60 dark:bg-[#161616]/60 text-neutral-900 dark:text-white focus:border-solid focus:border-[#F97316]'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Countdown text: "OTP will expire in 5 minutes • Resend: (32s)" */}
              <p className="text-center text-xs text-neutral-500 dark:text-[#A1A1AA] pt-1">
                <span>OTP will expire in 5 minutes • </span>
                <span className="text-neutral-600 dark:text-neutral-300 font-semibold">
                  Resend: ({resendSeconds}s)
                </span>
              </p>
            </div>

            {/* Dark bordered info notice box with (i) icon */}
            <div className="rounded-xl p-3.5 bg-[#FCEEE3] dark:bg-[#161616] border border-[#F5DDD0] dark:border-[#2E2E2E] flex items-start gap-2.5">
              <div className="w-5 h-5 rounded-full bg-[#F97316]/10 dark:bg-amber-950/60 flex items-center justify-center shrink-0 mt-0.5 text-[#F97316] dark:text-[#FB923C]">
                <Info className="w-3.5 h-3.5 stroke-[2.5]" />
              </div>
              <p className="text-xs text-[#7C2D12] dark:text-neutral-200 leading-relaxed font-medium">
                <strong className="font-bold text-[#EA580C] dark:text-[#FB923C]">Note:</strong> Login required for Rating, Reviews and Family Favorites
              </p>
            </div>

          </div>

        </div>

        {/* -----------------------------------------------------------------------
            RIGHT CARD: COOKING HISTORY
        ------------------------------------------------------------------------- */}
        <div className="lg:col-span-7 xl:col-span-7 bg-white dark:bg-[#1E1E1E] rounded-[16px] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm overflow-hidden">
          
          {/* Solid orange header bar with white calendar icon and "Cooking History" title */}
          <div className="bg-[#F97316] text-white px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-xs">
                <CalendarIcon className="w-4 h-4 text-white stroke-[2.5]" />
              </div>
              <h2 className="text-base font-extrabold tracking-tight text-white leading-tight">
                Cooking History
              </h2>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/20 text-white">
              12 Cooked
            </span>
          </div>

          {/* Card Body */}
          <div className="p-5 sm:p-6 space-y-6">
            
            {/* Monthly Calendar Container */}
            <div className="bg-[#FAF6F0] dark:bg-[#161616] rounded-2xl p-4 sm:p-5 border border-[#EFE5D8] dark:border-[#2E2E2E] space-y-4">
              
              {/* Month Navigation Header: ← October 2024 → */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setHistoryMonth('September 2024')}
                  className="p-1.5 rounded-xl hover:bg-white dark:hover:bg-[#252525] text-neutral-600 dark:text-neutral-300 transition cursor-pointer"
                  title="Previous Month"
                  aria-label="Previous Month"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <h3 className="text-sm sm:text-base font-black text-neutral-900 dark:text-white tracking-tight">
                  ← {historyMonth} →
                </h3>

                <button
                  onClick={() => setHistoryMonth('November 2024')}
                  className="p-1.5 rounded-xl hover:bg-white dark:hover:bg-[#252525] text-neutral-600 dark:text-neutral-300 transition cursor-pointer"
                  title="Next Month"
                  aria-label="Next Month"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Weekday headers: Sun to Sat */}
              <div className="grid grid-cols-7 text-center border-b border-[#E8DCCF] dark:border-[#2E2E2E] pb-2 text-[11px] font-bold text-neutral-500 dark:text-[#A1A1AA]">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                  <div key={d}>{d}</div>
                ))}
              </div>

              {/* Calendar Grid: Solid orange circular highlights on cooked dates & orange inline dish labels */}
              <div className="grid grid-cols-7 gap-y-2 gap-x-1 sm:gap-x-1.5 pt-1">
                {calendarGrid.map((cell, idx) => {
                  if (cell.empty) {
                    return <div key={`empty-${idx}`} className="h-12 sm:h-14" />;
                  }

                  const isCooked = cell.cooked;
                  const isSelected = selectedDay === cell.day;

                  return (
                    <div
                      key={`day-${cell.day}`}
                      onClick={() => isCooked && setSelectedDay(selectedDay === cell.day ? null : cell.day)}
                      className={`min-h-[50px] sm:min-h-[58px] flex flex-col items-center justify-start rounded-xl p-0.5 transition select-none ${
                        isCooked ? 'cursor-pointer hover:scale-105' : 'cursor-default'
                      } ${
                        isSelected ? 'ring-2 ring-[#F97316] bg-orange-100/50 dark:bg-orange-950/40' : ''
                      }`}
                    >
                      {/* Date number: Solid orange circular highlight on cooked dates */}
                      {isCooked ? (
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#F97316] text-white font-black text-xs sm:text-sm flex items-center justify-center shadow-xs">
                          {cell.day}
                        </div>
                      ) : (
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full text-neutral-700 dark:text-neutral-400 font-medium text-xs flex items-center justify-center">
                          {cell.day}
                        </div>
                      )}

                      {/* Orange inline dish labels under date numbers */}
                      {isCooked && cell.label && (
                        <span className="text-[9px] sm:text-[10px] text-[#C2410C] dark:text-[#FB923C] font-bold truncate max-w-[46px] sm:max-w-[64px] text-center block mt-0.5 leading-tight">
                          {cell.label}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>

            {/* "Recent Recipe Activity" List */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-neutral-900 dark:text-white tracking-tight">
                  Recent Recipe Activity
                </h3>
                {selectedDay && (
                  <button
                    onClick={() => setSelectedDay(null)}
                    className="text-xs text-[#F97316] font-bold hover:underline"
                  >
                    Clear Filter ({selectedDay} Oct) ✕
                  </button>
                )}
              </div>

              {/* Activity rows */}
              <div className="space-y-2.5">
                {displayedRecentActivities.map((act) => (
                  <div
                    key={act.id}
                    onClick={() => onSelectRecipe && onSelectRecipe({ title: act.name, image_url: act.image })}
                    className="p-3 sm:p-3.5 rounded-xl border border-neutral-100 dark:border-[#2E2E2E] bg-white dark:bg-[#161616] hover:border-orange-200 dark:hover:border-neutral-700 shadow-xs transition flex items-center justify-between gap-3 cursor-pointer"
                  >
                    {/* Dish thumbnail */}
                    <img
                      src={act.image}
                      alt={act.name}
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border border-neutral-200 dark:border-neutral-700 shadow-xs shrink-0"
                    />

                    {/* Timestamp + Recipe Name + Servings */}
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] text-neutral-400 dark:text-[#A1A1AA] font-medium truncate">
                        {act.time}
                      </p>
                      <h4 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white truncate mt-0.5">
                        {act.name}{' '}
                        <span className="font-normal text-neutral-500 dark:text-[#A1A1AA] text-xs">
                          — for {act.servings} people
                        </span>
                      </h4>
                    </div>

                    {/* Muted dark-green ✓ Completed pill badge */}
                    <span className="shrink-0 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold flex items-center gap-1 shadow-xs">
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 stroke-[2.5]" />
                      <span>Completed</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom dark-tinted orange-bordered summary strip */}
            <div className="rounded-xl p-3.5 sm:p-4 bg-[#FCEEE3] dark:bg-[#161616] border border-[#F5DDD0] dark:border-[#F97316]/50 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#F97316]/10 dark:bg-orange-950/60 flex items-center justify-center shrink-0 text-[#F97316]">
                  <BarChart3 className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-black text-neutral-900 dark:text-white leading-tight">
                    12 recipes cooked this month
                  </p>
                  <p className="text-[11px] text-neutral-500 dark:text-[#A1A1AA] font-medium">
                    October 2024 activity log
                  </p>
                </div>
              </div>

              {/* Clickable orange link "View full history →" */}
              <button
                onClick={() => setShowFullHistory(!showFullHistory)}
                className="text-xs sm:text-sm font-bold text-[#F97316] hover:underline cursor-pointer flex items-center gap-1 shrink-0 transition"
              >
                <span>{showFullHistory ? 'Show Recent ↑' : 'View full history →'}</span>
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* =========================================================================
          BOTTOM ROW: 3-COLUMN QUICK SUMMARY CARDS (DARK THEME)
          Card 1: Today's Recipe
          Card 2: What's in My Fridge
          Card 3: Festival Calendar
      ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        
        {/* -----------------------------------------------------------------------
            CARD 1: TODAY'S RECIPE
        ------------------------------------------------------------------------- */}
        <div 
          onClick={() => onSelectRecipe && onSelectRecipe(todayRecipe)}
          className="bg-white dark:bg-[#1E1E1E] rounded-[16px] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm p-5 sm:p-6 flex flex-col justify-between hover:shadow-warm-hover transition cursor-pointer group"
        >
          {/* Card Header: Orange chef-hat icon + white heading */}
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-[#2E2E2E]">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#FCEEE3] dark:bg-[#2A2018] flex items-center justify-center text-[#F97316]">
                  <ChefHat className="w-4 h-4 stroke-[2.2]" />
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-neutral-900 dark:text-white tracking-tight">
                  Today's Recipe
                </h3>
              </div>

              {/* Solid orange "Trending Now" pill badge */}
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#F97316] text-white shadow-2xs">
                Trending Now
              </span>
            </div>

            {/* Centered dish photo */}
            <div className="relative w-full h-36 sm:h-40 rounded-xl overflow-hidden mt-4 bg-neutral-100 dark:bg-neutral-800">
              <img
                src={todayRecipe.image_url}
                alt={todayRecipe.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>

            {/* Title & Muted description */}
            <div className="pt-3 text-center space-y-1">
              <h4 className="text-base font-black text-neutral-900 dark:text-white tracking-tight">
                Butter Chicken Masala
              </h4>
              <p className="text-xs text-neutral-500 dark:text-[#A1A1AA] line-clamp-2">
                Classic creamy tomato gravy with tender chicken
              </p>
            </div>
          </div>

          {/* Meta row: "45 mins • 4 servings" */}
          <div className="pt-4 mt-3 border-t border-neutral-100 dark:border-[#2E2E2E] flex items-center justify-center gap-3 text-xs text-neutral-500 dark:text-[#A1A1AA] font-medium">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#F97316]" />
              <span>45 mins</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-[#F97316]" />
              <span>4 servings</span>
            </span>
          </div>

        </div>

        {/* -----------------------------------------------------------------------
            CARD 2: WHAT'S IN MY FRIDGE
        ------------------------------------------------------------------------- */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-[16px] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm p-5 sm:p-6 flex flex-col justify-between">
          
          <div>
            {/* Card Header: Orange fridge icon + white heading */}
            <div className="flex items-center gap-2 pb-3 border-b border-neutral-100 dark:border-[#2E2E2E]">
              <div className="w-7 h-7 rounded-lg bg-[#FCEEE3] dark:bg-[#2A2018] flex items-center justify-center text-[#F97316]">
                <Refrigerator className="w-4 h-4 stroke-[2.2]" />
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-neutral-900 dark:text-white tracking-tight">
                What's in My Fridge
              </h3>
            </div>

            {/* Clean bulleted list with green dot markers */}
            <ul className="space-y-3.5 pt-4">
              {[
                { name: 'Tomatoes', qty: '5 pcs' },
                { name: 'Paneer', qty: '200g' },
                { name: 'Onions', qty: '3 pcs' },
                { name: 'Cilantro', qty: 'Fresh' }
              ].map((item) => (
                <li key={item.name} className="flex items-center justify-between text-xs sm:text-sm">
                  <div className="flex items-center gap-2.5">
                    {/* Green dot marker */}
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <span className="font-bold text-neutral-800 dark:text-neutral-100">
                      {item.name}
                    </span>
                  </div>
                  <span className="text-neutral-500 dark:text-[#A1A1AA] font-medium text-xs">
                    — {item.qty}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom clickable orange link: "3 recipes you can cook →" */}
          <div className="pt-4 mt-4 border-t border-neutral-100 dark:border-[#2E2E2E]">
            <button
              onClick={() => onNavigate ? onNavigate('/fridge') : (window.location.hash = '/fridge')}
              className="text-xs sm:text-sm font-bold text-[#FB923C] hover:text-[#F97316] hover:underline flex items-center gap-1 cursor-pointer transition"
            >
              <span>3 recipes you can cook →</span>
            </button>
          </div>

        </div>

        {/* -----------------------------------------------------------------------
            CARD 3: FESTIVAL CALENDAR
        ------------------------------------------------------------------------- */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-[16px] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm p-5 sm:p-6 flex flex-col justify-between">
          
          <div>
            {/* Card Header: Orange calendar icon + white heading */}
            <div className="flex items-center gap-2 pb-3 border-b border-neutral-100 dark:border-[#2E2E2E]">
              <div className="w-7 h-7 rounded-lg bg-[#FCEEE3] dark:bg-[#2A2018] flex items-center justify-center text-[#F97316]">
                <CalendarIcon className="w-4 h-4 stroke-[2.2]" />
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-neutral-900 dark:text-white tracking-tight">
                Festival Calendar
              </h3>
            </div>

            {/* Clean bulleted list with orange dot markers */}
            <div className="space-y-4 pt-4">
              
              {/* Festival Item 1: Diwali */}
              <div className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#F97316] shrink-0 mt-1.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-black text-neutral-900 dark:text-white">
                    Diwali — Oct 31, 2024
                  </h4>
                  <p className="text-[11px] sm:text-xs text-neutral-500 dark:text-[#A1A1AA] mt-0.5">
                    Special sweets & snacks recipes
                  </p>
                </div>
              </div>

              {/* Festival Item 2: Karwa Chauth */}
              <div className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#F97316] shrink-0 mt-1.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-black text-neutral-900 dark:text-white">
                    Karwa Chauth — Oct 20, 2024
                  </h4>
                  <p className="text-[11px] sm:text-xs text-neutral-500 dark:text-[#A1A1AA] mt-0.5">
                    Traditional fasting recipes
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Bottom clickable orange link: "View all festivals →" */}
          <div className="pt-4 mt-4 border-t border-neutral-100 dark:border-[#2E2E2E]">
            <button
              onClick={() => onNavigate ? onNavigate('/festivals') : (window.location.hash = '/festivals')}
              className="text-xs sm:text-sm font-bold text-[#FB923C] hover:text-[#F97316] hover:underline flex items-center gap-1 cursor-pointer transition"
            >
              <span>View all festivals →</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
