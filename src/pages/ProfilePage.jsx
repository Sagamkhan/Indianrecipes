import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import EmailOtpLoginCard from '../components/EmailOtpLoginCard';
import CookingHistoryCard from '../components/CookingHistoryCard';
import SEOHead from '../components/SEOHead';
import { 
  User, ShieldCheck, Clock, LogOut, CheckCircle2, 
  Smartphone, Monitor
} from 'lucide-react';

export default function ProfilePage({ onNavigate, onSelectRecipe }) {
  const { user, logout, loginHistory } = useAuth();
  const { currentLang } = useLanguage();
  const isHi = currentLang === 'hi';

  const [showOtpCardManually, setShowOtpCardManually] = useState(false);

  const canonicalPath = isHi ? '/hi/profile' : '/profile';
  const userInitial = (user?.full_name || user?.email || 'Z').trim().charAt(0).toUpperCase();

  return (
    <div className="space-y-8 pb-16 max-w-7xl mx-auto">
      <SEOHead
        title={isHi ? 'कुकिंग इतिहास और खाता प्रोफ़ाइल' : 'Cooking History & Account Profile'}
        description={isHi
          ? 'ज़ायका पर अपनी पकाई गई रेसिपीज़ का इतिहास और खाता सेटिंग्स देखें।'
          : 'View your cooked recipes history, recent sessions, and profile preferences on Zaayka.'}
        canonical={canonicalPath}
        noindex={true}
        breadcrumbs={[
          { name: isHi ? 'होम' : 'Home', item: isHi ? '/hi' : '/' },
          { name: isHi ? 'प्रोफ़ाइल' : 'Profile', item: canonicalPath }
        ]}
      />
      
      {/* Page Title & Breadcrumb */}
      <div className="border-b border-brand-border dark:border-brand-darkBorder pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-black text-brand-charcoal dark:text-white flex items-center gap-2">
            <User className="w-6 h-6 text-[#F97316]" />
            <span>{isHi ? 'खाता और सुरक्षा डैशबोर्ड' : 'Account & Security Dashboard'}</span>
          </h1>
          <p className="text-xs text-brand-warmGray mt-0.5">
            {isHi
              ? 'अपने ईमेल OTP लॉगिन, कुकिंग इतिहास और सक्रिय सेशन को सुरक्षित रूप से देखें।'
              : 'Manage your Email OTP sign-in, cooking history, and active sessions.'}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            {isHi ? 'गोपनीयता सुरक्षा सक्रिय' : 'Privacy Protection Active'}
          </span>
        </div>
      </div>

      {/* 2-Column Responsive Dashboard Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Email OTP Login Card (or Active Profile Card) */}
        <div className="lg:col-span-5 xl:col-span-5 space-y-6">
          
          {(!user || showOtpCardManually) ? (
            <div className="space-y-3">
              {user && (
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-bold text-neutral-500">
                    {isHi ? 'खाता बदलें / नया OTP' : 'Switch Account / New OTP'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowOtpCardManually(false)}
                    className="text-xs text-[#F97316] font-bold hover:underline active:scale-95 transition-transform cursor-pointer"
                  >
                    {isHi ? 'प्रोफ़ाइल पर वापस' : 'Back to Profile'}
                  </button>
                </div>
              )}
              <EmailOtpLoginCard 
                onLoginSuccess={() => setShowOtpCardManually(false)}
              />
            </div>
          ) : (
            <div className="bg-white dark:bg-brand-darkCard rounded-[16px] border border-[#F2E8DC] dark:border-neutral-800 shadow-md p-6 space-y-6">
              
              {/* User Identity Header */}
              <div className="flex items-center gap-4">
                {user?.avatar_url ? (
                  <img
                    src={user.avatar_url}
                    alt={user?.full_name || 'User'}
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#F97316] shadow-sm"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-16 h-16 rounded-full bg-[#FCEEE3] dark:bg-orange-950/60 border-2 border-[#F97316] shadow-sm flex items-center justify-center text-xl font-black text-[#C2410C] dark:text-orange-300 shrink-0"
                  >
                    {userInitial}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-lg font-black text-neutral-900 dark:text-white truncate">
                      {user?.full_name || (isHi ? 'ज़ायका सदस्य' : 'Zaayka Member')}
                    </h2>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      user?.role === 'admin'
                        ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                        : user?.role === 'chef'
                        ? 'bg-orange-100 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300'
                        : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                    }`}>
                      {user?.role || (isHi ? 'सदस्य' : 'User')}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 font-medium truncate">
                    {user?.email}
                  </p>
                </div>
              </div>

              {/* Status indicator */}
              <div className="p-3.5 rounded-xl bg-[#FCEEE3] dark:bg-neutral-800/80 border border-[#F5DDD0] dark:border-neutral-700 flex items-center justify-between text-xs gap-2">
                <div className="flex items-center gap-2 text-neutral-800 dark:text-neutral-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{isHi ? 'ईमेल OTP द्वारा सत्यापित' : 'Authenticated via Email OTP'}</span>
                </div>
                <button
                  onClick={() => setShowOtpCardManually(true)}
                  className="text-[11px] text-[#F97316] hover:underline font-bold whitespace-nowrap cursor-pointer"
                >
                  {isHi ? 'खाता बदलें' : 'Change Account'}
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={logout}
                  className="w-full py-2.5 px-4 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-neutral-700 dark:text-neutral-300 hover:text-rose-600 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{isHi ? 'लॉग आउट करें' : 'Log Out of Session'}</span>
                </button>
              </div>

              {/* Security info note */}
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-500 dark:text-neutral-400 pt-2 border-t border-neutral-100 dark:border-neutral-800">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{isHi ? 'आपका डेटा सुरक्षित और निजी है' : 'Your account data is kept private and secure'}</span>
              </div>

            </div>
          )}

        </div>

        {/* RIGHT COLUMN: Cooking History & Recent Activity */}
        <div className="lg:col-span-7 xl:col-span-7 space-y-6">
          
          <CookingHistoryCard onSelectRecipe={onSelectRecipe} />

          {/* Login History & Security Activity Log */}
          <div className="bg-white dark:bg-brand-darkCard p-6 rounded-[16px] border border-[#F2E8DC] dark:border-neutral-800 shadow-md space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-3">
              <h2 className="text-base font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#F97316]" />
                <span>{isHi ? 'लॉगिन इतिहास और सुरक्षा सेशन' : 'Login History & Security Sessions'}</span>
              </h2>
              <span className="text-xs text-neutral-500 font-medium">
                {isHi ? `${loginHistory.length} सेशन दर्ज` : `${loginHistory.length} Sessions Logged`}
              </span>
            </div>

            {loginHistory.length === 0 ? (
              <p className="text-xs text-neutral-500 dark:text-neutral-400 py-4 text-center">
                {isHi ? 'अभी कोई लॉगिन सेशन दर्ज नहीं है।' : 'No login sessions logged yet.'}
              </p>
            ) : (
              <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
                {loginHistory.map((log) => (
                  <div key={log.id} className="py-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-[#F9F4EF] dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                        {log.device_type.includes('Mobile') ? (
                          <Smartphone className="w-4 h-4 text-[#F97316]" />
                        ) : (
                          <Monitor className="w-4 h-4 text-neutral-500" />
                        )}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
                          {log.device_type}
                        </h4>
                        <p className="text-[11px] text-neutral-500 mt-0.5">
                          {new Date(log.logged_in_at).toLocaleString(isHi ? 'hi-IN' : 'en-IN')}
                        </p>
                      </div>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                      {log.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
