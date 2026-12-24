import React from 'react';
import { useAuth } from '../context/AuthContext';
import EmailOtpLoginCard from '../components/EmailOtpLoginCard';
import SEOHead from '../components/SEOHead';
import { 
  Sparkles, ChefHat, CheckCircle2, Heart, Star, 
  ArrowLeft, ArrowRight, ShieldCheck, LogOut 
} from 'lucide-react';

export default function LoginPage({ onNavigate }) {
  const { user, logout } = useAuth();

  const handleNavigateHome = () => {
    if (onNavigate) {
      onNavigate('/');
    } else {
      window.location.hash = '/';
    }
  };

  const handleNavigateHistory = () => {
    if (onNavigate) {
      onNavigate('/history');
    } else {
      window.location.hash = '/history';
    }
  };

  const initials = (user?.full_name || user?.email || 'Z')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'Z';

  return (
    <div className="py-6 sm:py-10 max-w-5xl mx-auto px-4">
      <SEOHead
        title="Sign In — Zaayka"
        description="Sign in to your Zaayka account with a passwordless Email OTP."
        noindex={true}
      />
      
      {/* Top Back navigation */}
      <div className="mb-6 flex items-center justify-between">
        <button
          type="button"
          onClick={handleNavigateHome}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-500 hover:text-zaayka-600 transition-transform duration-150 hover:-translate-x-0.5 active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <span className="text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          100% Secure & Ad-Free Authentication
        </span>
      </div>

      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: The Email OTP Login Card */}
        <div className="lg:col-span-7 xl:col-span-6 w-full">
          {user ? (
            <div className="bg-white dark:bg-[#1E1E1E] rounded-[16px] border border-[#F2E8DC] dark:border-neutral-800 shadow-md p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-4">
                {user.avatar_url && /^https:\/\//i.test(user.avatar_url) ? (
                  <img
                    src={user.avatar_url}
                    alt={user.full_name || 'User'}
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#F97316] shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-[#FCEEE3] dark:bg-orange-950/50 text-[#C2410C] dark:text-orange-300 border-2 border-[#F97316] flex items-center justify-center text-xl font-black shadow-sm">
                    {initials}
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-black text-neutral-900 dark:text-white">
                      {user.full_name || 'Zaayka Member'}
                    </h2>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-orange-100 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300">
                      {user.role || 'Member'}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>You are currently authenticated via Supabase Email OTP.</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={handleNavigateHistory}
                  className="flex-1 bg-[#F97316] hover:bg-[#ea580c] text-white font-bold py-2.5 px-4 rounded-xl text-xs transition flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>View Account & History</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={logout}
                  className="bg-neutral-100 dark:bg-neutral-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-neutral-700 dark:text-neutral-300 hover:text-rose-600 font-bold py-2.5 px-4 rounded-xl text-xs transition flex items-center justify-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Log Out</span>
                </button>
              </div>

              {/* Option to re-test the OTP card */}
              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800">
                <p className="text-[11px] text-neutral-400 mb-3 font-medium">
                  Need to test the Email OTP login flow as another user?
                </p>
                <button
                  onClick={logout}
                  className="text-xs font-bold text-[#F97316] hover:underline"
                >
                  Sign Out & Open Login Card →
                </button>
              </div>
            </div>
          ) : (
            <EmailOtpLoginCard
              onLoginSuccess={() => {
                handleNavigateHistory();
              }}
            />
          )}
        </div>

        {/* Right Column: Culinary Membership Perks & Zero Ads Promise */}
        <div className="lg:col-span-5 xl:col-span-6 space-y-6">
          
          <div className="bg-gradient-to-br from-orange-50 via-amber-50/40 to-transparent dark:from-neutral-900 dark:via-neutral-900/40 p-6 sm:p-8 rounded-2xl border border-orange-100 dark:border-neutral-800 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-neutral-800 text-[#F97316] text-xs font-bold shadow-xs">
              <ChefHat className="w-4 h-4" />
              <span>Zaayka Rasoi Account</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white tracking-tight leading-tight">
              Unlock Your Personal Indian Kitchen
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Sign in with your email address using a secure, password-less 6-digit OTP. Enjoy distraction-free cooking without remembering complicated passwords.
            </p>

            {/* Feature List */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-lg bg-orange-100 dark:bg-orange-950/60 text-[#F97316] flex items-center justify-center shrink-0 mt-0.5">
                  <Heart className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
                    Save Parivar Ki Pasand (Family Favorites)
                  </h4>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                    Bookmark authentic recipes and tailor diet preferences (Jain, Diabetic, Low Oil).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Star className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
                    Rate & Review Dishes
                  </h4>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                    Share grandma's secret tips and leave ratings for community chefs.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
                    100% Ad-Free & Private Login
                  </h4>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                    Strict privacy rule: No ads are displayed on login/auth screens.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick FAQ / Security note */}
          <div className="p-4 rounded-xl bg-white dark:bg-[#1E1E1E] border border-neutral-200/70 dark:border-neutral-800 text-xs text-neutral-500 space-y-1">
            <p className="font-bold text-neutral-700 dark:text-neutral-300">
              Why Email OTP instead of password?
            </p>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
              Passwordless Email OTP protects you from credential leaks and phishing. Each 6-digit code is valid for 5 minutes and single-use only.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
