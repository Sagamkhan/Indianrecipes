import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { supabaseUrl, updateSupabaseCredentials, isConfigured } from '../lib/supabase';
import EmailOtpLoginCard from '../components/EmailOtpLoginCard';
import CookingHistoryCard from '../components/CookingHistoryCard';
import SEOHead from '../components/SEOHead';
import { 
  User, ShieldCheck, Clock, Key, LogOut, CheckCircle2, 
  Smartphone, Monitor, Globe, Database, Sparkles, RefreshCw,
  Mail, ChevronRight, Lock
} from 'lucide-react';

export default function ProfilePage({ onNavigate, onSelectRecipe }) {
  const { user, loginDemo, logout, loginHistory } = useAuth();
  const { t } = useLanguage();

  const [supabaseUrlInput, setSupabaseUrlInput] = useState('');
  const [supabaseKeyInput, setSupabaseKeyInput] = useState('');
  const [showConfigSuccess, setShowConfigSuccess] = useState(false);
  const [showOtpCardManually, setShowOtpCardManually] = useState(false);

  const handleSaveSupabase = (e) => {
    e.preventDefault();
    if (supabaseUrlInput && supabaseKeyInput) {
      updateSupabaseCredentials(supabaseUrlInput, supabaseKeyInput);
      setShowConfigSuccess(true);
      setTimeout(() => setShowConfigSuccess(false), 3000);
    }
  };

  return (
    <div className="space-y-8 pb-16 max-w-7xl mx-auto">
      <SEOHead
        title="Cooking History & Account Profile"
        description="View your cooked recipes history, completed kitchen challenges, and profile preferences on Zaayka."
        canonical="/history"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'History', item: '/history' }
        ]}
      />
      
      {/* Page Title & Breadcrumb */}
      <div className="border-b border-brand-border dark:border-brand-darkBorder pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-black text-brand-charcoal dark:text-white flex items-center gap-2">
            <User className="w-6 h-6 text-[#F97316]" />
            <span>Account & Security Dashboard</span>
          </h1>
          <p className="text-xs text-brand-warmGray mt-0.5">
            Manage your Supabase Email OTP authentication, sessions, and database credentials.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            Zero-Ad Privacy Shield Active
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
                    Switch Account / New OTP
                  </span>
                  <motion.button
                    onClick={() => setShowOtpCardManually(false)}
                    whileHover={{ x: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="text-xs text-[#F97316] font-bold hover:underline"
                  >
                    Back to Profile
                  </motion.button>
                </div>
              )}
              {/* Pure white 16px rounded Email OTP Card */}
              <EmailOtpLoginCard 
                onLoginSuccess={() => setShowOtpCardManually(false)}
              />
            </div>
          ) : (
            <div className="bg-white dark:bg-brand-darkCard rounded-[16px] border border-[#F2E8DC] dark:border-neutral-800 shadow-md p-6 space-y-6">
              
              {/* User Identity Header */}
              <div className="flex items-center gap-4">
                <img
                  src={user?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                  alt={user?.full_name || 'User'}
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#F97316] shadow-sm"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-lg font-black text-neutral-900 dark:text-white">
                      {user?.full_name || 'Zaayka Member'}
                    </h2>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      user?.role === 'admin'
                        ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                        : user?.role === 'chef'
                        ? 'bg-orange-100 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300'
                        : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                    }`}>
                      {user?.role || 'User'}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 font-medium">
                    {user?.email}
                  </p>
                </div>
              </div>

              {/* Status indicator */}
              <div className="p-3.5 rounded-xl bg-[#FCEEE3] dark:bg-neutral-800/80 border border-[#F5DDD0] dark:border-neutral-700 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-neutral-800 dark:text-neutral-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Authenticated via Email OTP</span>
                </div>
                <button
                  onClick={() => setShowOtpCardManually(true)}
                  className="text-[11px] text-[#F97316] hover:underline font-bold"
                >
                  Change Account
                </button>
              </div>

              {/* Quick Role Tester Bar */}
              <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200/70 dark:border-neutral-700 space-y-2">
                <span className="text-[10px] font-bold text-neutral-400 dark:text-neutral-400 uppercase tracking-wider block">
                  Quick Role Switcher (Demo Simulator)
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => loginDemo('admin')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition text-center ${
                      user?.role === 'admin' 
                        ? 'bg-amber-600 text-white font-bold shadow-xs' 
                        : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100'
                    }`}
                  >
                    👑 Admin
                  </button>
                  <button
                    onClick={() => loginDemo('chef')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition text-center ${
                      user?.role === 'chef' 
                        ? 'bg-[#F97316] text-white font-bold shadow-xs' 
                        : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100'
                    }`}
                  >
                    👨‍🍳 Chef
                  </button>
                  <button
                    onClick={() => loginDemo('user')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition text-center ${
                      user?.role === 'user' 
                        ? 'bg-emerald-600 text-white font-bold shadow-xs' 
                        : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100'
                    }`}
                  >
                    🍴 Foodie
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={logout}
                  className="w-full py-2.5 px-4 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-neutral-700 dark:text-neutral-300 hover:text-rose-600 text-xs font-bold transition flex items-center justify-center gap-1.5"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out of Session</span>
                </button>
              </div>

              {/* Security info note */}
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-400 pt-2 border-t border-neutral-100 dark:border-neutral-800">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Secured by Supabase • Your data is safe and private</span>
              </div>

            </div>
          )}

        </div>

        {/* RIGHT COLUMN: Cooking History Calendar & Recent Activity (Prompt #4) */}
        <div className="lg:col-span-7 xl:col-span-7 space-y-6">
          
          {/* Cooking History Module Card */}
          <CookingHistoryCard onSelectRecipe={onSelectRecipe} />

          {/* Login History & Security Activity Log */}
          <div className="bg-white dark:bg-brand-darkCard p-6 rounded-[16px] border border-[#F2E8DC] dark:border-neutral-800 shadow-md space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-3">
              <h2 className="text-base font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#F97316]" />
                <span>Login History & Security Sessions</span>
              </h2>
              <span className="text-xs text-neutral-500 font-medium">
                {loginHistory.length} Sessions Logged
              </span>
            </div>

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
                        IP: {log.ip_address} • {new Date(log.logged_in_at).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                    {log.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Supabase Connection Settings */}
          <div className="bg-white dark:bg-brand-darkCard p-6 rounded-[16px] border border-[#F2E8DC] dark:border-neutral-800 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <h2 className="text-base font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                  <Database className="w-5 h-5 text-emerald-600" />
                  <span>Supabase Cloud Integration</span>
                </h2>
                <p className="text-xs text-neutral-500">
                  Connect live Supabase PostgreSQL & Auth instance for real email OTP delivery.
                </p>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                isConfigured 
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' 
                  : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
              }`}>
                {isConfigured ? 'Connected' : 'Offline / Local Simulation'}
              </span>
            </div>

            <form onSubmit={handleSaveSupabase} className="space-y-3 pt-2">
              <div>
                <label className="text-[10px] font-bold text-neutral-400 block mb-1 uppercase tracking-wider">
                  Supabase Project URL
                </label>
                <input
                  type="text"
                  value={supabaseUrlInput}
                  onChange={(e) => setSupabaseUrlInput(e.target.value)}
                  placeholder="https://your-project-id.supabase.co"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F4EF] dark:bg-neutral-800/80 border border-[#EADBCC] dark:border-neutral-700 text-xs text-neutral-800 dark:text-neutral-200 outline-none focus:ring-2 focus:ring-[#F97316]"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-neutral-400 block mb-1 uppercase tracking-wider">
                  Supabase Anon Key
                </label>
                <input
                  type="password"
                  value={supabaseKeyInput}
                  onChange={(e) => setSupabaseKeyInput(e.target.value)}
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F4EF] dark:bg-neutral-800/80 border border-[#EADBCC] dark:border-neutral-700 text-xs text-neutral-800 dark:text-neutral-200 outline-none font-mono focus:ring-2 focus:ring-[#F97316]"
                />
              </div>

              <button
                type="submit"
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 shadow-xs"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Save Credentials & Reload</span>
              </button>

              {showConfigSuccess && (
                <p className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  Credentials saved! Reloading connection...
                </p>
              )}
            </form>
          </div>

        </div>

      </div>

    </div>
  );
}
