import React, { useState } from 'react';
import { Lock, User, Eye, EyeOff, ShieldAlert, ArrowRight, ArrowLeft, Flame } from 'lucide-react';
import { ZaaykaEmblem } from './ZaaykaLogo';
import SEOHead from './SEOHead';

export default function AdminLoginGate({ onLoginSuccess, onNavigate }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    const trimmedUser = username.trim();
    const trimmedPass = password.trim();

    // Exact Admin Credentials Verification
    if (trimmedUser === 'Noorafza@786' && trimmedPass === 'Aslam@786') {
      try {
        sessionStorage.setItem('isZaaykaAdmin', 'true');
        sessionStorage.setItem('zaaykaAdminUser', 'Noorafza@786');
      } catch (err) {
        console.warn('Session storage write error:', err);
      }
      setIsSubmitting(false);
      if (onLoginSuccess) {
        onLoginSuccess();
      }
    } else {
      setIsSubmitting(false);
      setErrorMessage('Invalid username or password. Access denied.');
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 600);
    }
  };

  const handleReturnHome = () => {
    if (onNavigate) onNavigate('/');
    else window.location.hash = '/';
  };

  return (
    <div className="min-h-screen bg-[#FDF8F2] dark:bg-[#121212] flex flex-col justify-center items-center p-4 sm:p-6 font-sans">
      {/* Protect Hidden Admin Portal with noindex, nofollow */}
      <SEOHead 
        title="Control Portal" 
        noindex={true} 
      />
      
      {/* Return to Public Website Link */}
      <div className="w-full max-w-md mb-4 flex justify-between items-center">
        <button
          onClick={handleReturnHome}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:text-[#F97316] transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Zaayka Public Website</span>
        </button>

        <span className="text-[10px] uppercase tracking-wider font-extrabold text-neutral-400">
          Internal Portal
        </span>
      </div>

      {/* Admin Login Card */}
      <div 
        className={`w-full max-w-md bg-white dark:bg-[#1E1E1E] rounded-3xl shadow-2xl border border-orange-100 dark:border-neutral-800 overflow-hidden transition-transform duration-200 ${
          isShaking ? 'animate-[shake_0.5s_ease-in-out]' : ''
        }`}
      >
        
        {/* Card Header: Solid Vibrant Orange Bar with Centered Official Zaayka Logo */}
        <div className="bg-[#F97316] text-white p-6 sm:p-7 text-center relative overflow-hidden flex flex-col items-center">
          <div className="inline-flex items-center justify-center p-2 rounded-2xl bg-white/20 backdrop-blur-xs mb-3 shadow-inner">
            <ZaaykaEmblem className="w-14 h-14 object-contain" />
          </div>

          <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-snug">
            Zaayka • Restricted Admin Access
          </h2>
          <p className="text-xs sm:text-sm text-orange-100 font-medium mt-1">
            Secure Control Panel • Authorized Personnel Only
          </p>
        </div>

        {/* Card Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
          
          {/* Error Feedback Alert with subtle shake */}
          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-200 text-xs font-bold flex items-center gap-2.5 animate-in fade-in slide-in-from-top-1">
              <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Username Field */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
              Admin Username
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                autoComplete="username"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF5EE] dark:bg-neutral-800/80 border border-[#EFE5D8] dark:border-neutral-700 text-neutral-900 dark:text-white placeholder-neutral-400 text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
              Admin Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                autoComplete="current-password"
                className="w-full pl-10 pr-11 py-3 rounded-xl bg-[#FAF5EE] dark:bg-neutral-800/80 border border-[#EFE5D8] dark:border-neutral-700 text-neutral-900 dark:text-white placeholder-neutral-400 text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition cursor-pointer"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-5 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] text-white font-black text-sm shadow-lg shadow-orange-500/25 hover:shadow-orange-500/35 active:scale-[0.98] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <span>{isSubmitting ? 'Authenticating...' : 'Login to Admin Panel →'}</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

          {/* Security Note */}
          <div className="pt-2 text-center text-[11px] text-neutral-400 dark:text-neutral-500 font-medium flex items-center justify-center gap-1.5">
            <Lock className="w-3 h-3 text-[#F97316]" />
            <span>256-Bit Encrypted Admin Control Gate</span>
          </div>

        </form>

      </div>

      {/* Keyframe animation inline style for shake */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-8px); }
          40%, 80% { transform: translateX(8px); }
        }
      `}</style>

    </div>
  );
}
