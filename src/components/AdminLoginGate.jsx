import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock, User, Eye, EyeOff, ShieldAlert, ArrowRight, ArrowLeft, KeyRound, ShieldCheck, Clock } from 'lucide-react';
import { ZaaykaEmblem } from './ZaaykaLogo';
import SEOHead from './SEOHead';
import { 
  verifyStep1Credentials, 
  verifyStep2Pin, 
  createAdminSession, 
  getLockoutStatus, 
  recordFailedAttempt, 
  clearLockout 
} from '../utils/adminAuth';

export default function AdminLoginGate({ onLoginSuccess, onNavigate }) {
  // 2-Step Flow State: 1 = Username & Password, 2 = 6-Digit Secret Security PIN
  const [currentStep, setCurrentStep] = useState(1);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [securityPin, setSecurityPin] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showPin, setShowPin] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Layer 3: Brute-Force Lockout State & Countdown Timer
  const [lockout, setLockout] = useState(() => getLockoutStatus());

  useEffect(() => {
    if (!lockout.isLocked) return;

    const timer = setInterval(() => {
      const status = getLockoutStatus();
      setLockout(status);
      if (!status.isLocked) {
        clearInterval(timer);
        setErrorMessage('');
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [lockout.isLocked]);

  // Format seconds into MM:SS
  const formatCountdown = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Trigger shake animation
  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 600);
  };

  // Step 1: Submit Username & Password
  const handleStep1Submit = async (e) => {
    e.preventDefault();
    if (lockout.isLocked) return;

    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const isValid = await verifyStep1Credentials(username, password);

      if (isValid) {
        setIsSubmitting(false);
        setErrorMessage('');
        setCurrentStep(2); // Proceed to 2-Step Security PIN
      } else {
        const attemptResult = recordFailedAttempt();
        setIsSubmitting(false);
        triggerShake();

        if (attemptResult.isLocked) {
          setLockout(getLockoutStatus());
          setErrorMessage('Too many failed attempts. Login locked for 15 minutes.');
        } else {
          setErrorMessage(`Invalid credentials. ${attemptResult.remainingAttempts} attempt(s) remaining before 15-min lockout.`);
        }
      }
    } catch (err) {
      setIsSubmitting(false);
      setErrorMessage('Verification failed. Please try again.');
    }
  };

  // Step 2: Submit 6-Digit Secret Security PIN
  const handleStep2Submit = async (e) => {
    e.preventDefault();
    if (lockout.isLocked) return;

    if (!securityPin || securityPin.length < 6) {
      setErrorMessage('Please enter your complete 6-digit Security PIN.');
      triggerShake();
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const isPinValid = await verifyStep2Pin(securityPin);

      if (isPinValid) {
        // Create strict 2-hour signed session
        createAdminSession(username);
        clearLockout();
        setIsSubmitting(false);

        if (onLoginSuccess) {
          onLoginSuccess();
        } else if (onNavigate) {
          onNavigate('/zaayka-control-786/dashboard');
        } else {
          window.location.hash = '/zaayka-control-786/dashboard';
        }
      } else {
        const attemptResult = recordFailedAttempt();
        setIsSubmitting(false);
        triggerShake();

        if (attemptResult.isLocked) {
          setLockout(getLockoutStatus());
          setErrorMessage('Too many failed PIN attempts. Login locked for 15 minutes.');
        } else {
          setErrorMessage(`Invalid Security PIN. ${attemptResult.remainingAttempts} attempt(s) remaining.`);
        }
      }
    } catch (err) {
      setIsSubmitting(false);
      setErrorMessage('Security verification error. Please retry.');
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
          type="button"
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

      {/* Admin Login Fortress Card */}
      <div 
        className={`w-full max-w-md bg-white dark:bg-[#1E1E1E] rounded-3xl shadow-2xl border border-orange-100 dark:border-neutral-800 overflow-hidden transition-transform duration-200 ${
          isShaking ? 'animate-[shake_0.5s_ease-in-out]' : ''
        }`}
      >
        
        {/* Card Header: Solid Vibrant Orange Bar with Official Zaayka Logo & 2-Step indicator */}
        <div className="bg-[#F97316] text-white p-6 sm:p-7 text-center relative overflow-hidden flex flex-col items-center">
          <div className="inline-flex items-center justify-center p-2 rounded-2xl bg-white/20 backdrop-blur-xs mb-3 shadow-inner">
            <ZaaykaEmblem className="w-14 h-14 object-contain" />
          </div>

          <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-snug">
            Zaayka • Restricted Admin Access
          </h2>
          <p className="text-xs sm:text-sm text-orange-100 font-medium mt-1">
            6-Layer Fortress Security • Authorized Personnel Only
          </p>

          {/* Step Progress Pill */}
          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/20 text-[11px] font-bold text-white backdrop-blur-xs">
            <span>{currentStep === 1 ? 'Step 1 of 2: Password Authentication' : 'Step 2 of 2: 6-Digit Security PIN'}</span>
          </div>
        </div>

        {/* Lockout Countdown Banner if brute-force locked */}
        {lockout.isLocked && (
          <div className="p-4 bg-rose-500 text-white text-xs font-bold flex items-center justify-center gap-2 text-center animate-fade-in">
            <Clock className="w-4 h-4 animate-spin" />
            <span>Too many failed attempts. Locked for {formatCountdown(lockout.remainingSeconds)}</span>
          </div>
        )}

        {/* =====================================================================
            STEP 1: USERNAME & PASSWORD
        ===================================================================== */}
        {currentStep === 1 && (
          <form onSubmit={handleStep1Submit} className="p-6 sm:p-8 space-y-5">
            
            {/* Error Feedback Alert with subtle shake */}
            {errorMessage && !lockout.isLocked && (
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
                  disabled={lockout.isLocked || isSubmitting}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  autoComplete="username"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white placeholder-neutral-400 text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition disabled:opacity-50"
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
                  disabled={lockout.isLocked || isSubmitting}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  className="w-full pl-10 pr-11 py-3 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white placeholder-neutral-400 text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition disabled:opacity-50"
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

            {/* Next: Proceed to Step 2 Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting || lockout.isLocked}
                className="w-full py-3.5 px-5 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] text-white font-black text-sm shadow-lg shadow-orange-500/25 hover:shadow-orange-500/35 active:scale-[0.98] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>{isSubmitting ? 'Verifying...' : 'Next: Verify Security PIN →'}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Security Note */}
            <div className="pt-2 text-center text-[11px] text-neutral-400 dark:text-neutral-500 font-medium flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>SHA-256 Hashed • Zero Plaintext Storage</span>
            </div>

          </form>
        )}

        {/* =====================================================================
            STEP 2: 6-DIGIT SECRET SECURITY PIN
        ===================================================================== */}
        {currentStep === 2 && (
          <form onSubmit={handleStep2Submit} className="p-6 sm:p-8 space-y-5 animate-fade-in">
            
            {/* Error Feedback Alert with subtle shake */}
            {errorMessage && !lockout.isLocked && (
              <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-200 text-xs font-bold flex items-center gap-2.5 animate-in fade-in slide-in-from-top-1">
                <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                  Enter 6-Digit Secret PIN
                </label>
                <span className="text-[11px] font-bold text-emerald-600">2-Factor Auth</span>
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  type={showPin ? 'text' : 'password'}
                  maxLength={6}
                  autoFocus
                  required
                  disabled={lockout.isLocked || isSubmitting}
                  value={securityPin}
                  onChange={(e) => setSecurityPin(e.target.value.replace(/\D/g, ''))}
                  placeholder="••••••"
                  className="w-full pl-10 pr-11 py-3.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white placeholder-neutral-400 text-center tracking-[0.4em] font-mono text-xl font-black focus:outline-hidden focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition cursor-pointer"
                  title={showPin ? 'Hide PIN' : 'Show PIN'}
                >
                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 text-center">
                Enter your secret security PIN configured in .env (default: 786420)
              </p>
            </div>

            {/* Unlock Button */}
            <div className="pt-2 space-y-2">
              <button
                type="submit"
                disabled={isSubmitting || lockout.isLocked || securityPin.length < 6}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white font-black text-sm shadow-lg shadow-orange-500/25 active:scale-[0.98] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>{isSubmitting ? 'Unlocking...' : 'Unlock VIP Admin Panel 🔓'}</span>
              </button>

              <motion.button
                type="button"
                onClick={() => {
                  setCurrentStep(1);
                  setSecurityPin('');
                  setErrorMessage('');
                }}
                whileHover={{ x: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="w-full py-2 text-xs font-bold text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 transition text-center cursor-pointer"
              >
                ← Back to Password Step
              </motion.button>
            </div>

            {/* Security Note */}
            <div className="pt-1 text-center text-[11px] text-neutral-400 dark:text-neutral-500 font-medium flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Layer 2 Active • 15-Min Inactivity Auto-Logout</span>
            </div>

          </form>
        )}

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
