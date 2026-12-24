import React, { useState, useEffect, useRef } from 'react';
import { 
  Lock, Mail, ArrowRight, ShieldCheck, Info, CheckCircle2, 
  AlertCircle, RefreshCw, Sparkles, Check, ChevronLeft, Send
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function EmailOtpLoginCard({ onLoginSuccess, className = '' }) {
  const { sendOtp, loginWithOtp, user, logout } = useAuth();

  // Step state: 1 = Send OTP, 2 = Enter OTP
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  
  // 6-digit OTP state
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);

  // Countdown timers
  const RESEND_INTERVAL = 32; // Exactly 32 seconds as requested in prompt: "Resend: (32s)"
  const [resendTimer, setResendTimer] = useState(RESEND_INTERVAL);
  const [isResendActive, setIsResendActive] = useState(false);

  // Status & loading states
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [demoCodeHint, setDemoCodeHint] = useState('');

  // Email format validation
  const isValidEmail = (val) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  };
  const isEmailValid = isValidEmail(email);

  // Resend Countdown interval
  useEffect(() => {
    let interval = null;
    if (isResendActive && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else if (resendTimer === 0) {
      setIsResendActive(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isResendActive, resendTimer]);

  // Handle Send OTP
  const handleSendOtp = async (e) => {
    if (e) e.preventDefault();
    if (!isEmailValid || loading) return;

    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    setDemoCodeHint('');

    try {
      const res = await sendOtp(email.trim());
      if (res.success) {
        setStep(2);
        setSuccessMsg(`OTP sent successfully to ${email.trim()}`);
        if (res.mockCode) {
          setDemoCodeHint(res.mockCode);
        }
        // Start 32s resend timer
        setResendTimer(RESEND_INTERVAL);
        setIsResendActive(true);
        // Focus first OTP box on step change
        setTimeout(() => {
          if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
          }
        }, 150);
      } else {
        setErrorMsg(res.error || 'Failed to send OTP. Please try again.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Error sending OTP');
    } finally {
      setLoading(false);
    }
  };

  // Handle Resend OTP
  const handleResendOtp = async () => {
    if (resendTimer > 0 || loading) return;
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const res = await sendOtp(email.trim());
      if (res.success) {
        setSuccessMsg(`New OTP sent to ${email.trim()}`);
        if (res.mockCode) {
          setDemoCodeHint(res.mockCode);
        }
        setOtp(['', '', '', '', '', '']);
        setResendTimer(RESEND_INTERVAL);
        setIsResendActive(true);
        if (inputRefs.current[0]) {
          inputRefs.current[0].focus();
        }
      } else {
        setErrorMsg(res.error || 'Could not resend OTP.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Error resending OTP');
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP digit typing with auto-focus
  const handleOtpChange = (index, value) => {
    // Only accept numeric digit
    const digit = value.replace(/[^0-9]/g, '').slice(-1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);
    setErrorMsg('');

    if (digit && index < 5) {
      // Auto-focus next input box
      inputRefs.current[index + 1]?.focus();
    }

    // If all 6 digits filled, trigger verification automatically
    const fullCode = newOtp.join('');
    if (fullCode.length === 6) {
      verifyCode(fullCode);
    }
  };

  // Handle Backspace navigation
  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        // Current box empty, focus previous box and delete its value
        const newOtp = [...otp];
        newOtp[index - 1] = '';
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
      } else if (otp[index]) {
        // Clear current box
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      }
    }
  };

  // Handle Pasting full 6-digit code
  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').trim().replace(/[^0-9]/g, '');
    if (!pasteData) return;

    const digits = pasteData.slice(0, 6).split('');
    const newOtp = [...otp];
    digits.forEach((d, i) => {
      newOtp[i] = d;
    });
    setOtp(newOtp);

    // Focus last filled box
    const focusIndex = Math.min(digits.length, 5);
    inputRefs.current[focusIndex]?.focus();

    // If full 6 digits pasted, trigger verify
    if (digits.length === 6) {
      verifyCode(pasteData.slice(0, 6));
    }
  };

  // Verify OTP
  const verifyCode = async (codeToVerify) => {
    const code = codeToVerify || otp.join('');
    if (code.length !== 6 || loading) return;

    setLoading(true);
    setErrorMsg('');

    try {
      const res = await loginWithOtp(email.trim(), code);
      if (res.success) {
        setSuccessMsg('Login successful! Welcome to Zaayka.');
        if (onLoginSuccess) {
          onLoginSuccess(res.user);
        }
      } else {
        setErrorMsg(res.error || 'Invalid OTP code. Please check and re-enter.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Verification error');
    } finally {
      setLoading(false);
    }
  };

  // Quick Demo Email selector
  const fillDemoEmail = (demoEmail) => {
    setEmail(demoEmail);
    setEmailTouched(true);
  };

  return (
    <div className={`bg-white dark:bg-[#1E1E1E] rounded-[16px] border border-[#F2E8DC] dark:border-neutral-800 shadow-md shadow-orange-950/5 overflow-hidden transition-all duration-200 ${className}`}>
      
      {/* 1. Top Header Bar: Solid vibrant orange (#F97316) */}
      <div className="w-full bg-[#F97316] text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-xs">
            <Lock className="w-4 h-4 text-white stroke-[2.5]" />
          </div>
          <div>
            <h2 className="text-base font-extrabold tracking-tight text-white leading-tight">
              Login • OTP
            </h2>
            <p className="text-[11px] text-orange-100 font-medium">
              Login via Email OTP
            </p>
          </div>
        </div>

        {step === 2 && (
          <button
            onClick={() => {
              setStep(1);
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className="text-[11px] text-white/90 hover:text-white flex items-center gap-1 font-semibold px-2 py-1 rounded-md bg-white/10 hover:bg-white/20 transition"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Change</span>
          </button>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 space-y-5">
        
        {/* Error / Alert feedback */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/40 text-rose-700 dark:text-rose-300 text-xs flex items-start gap-2 animate-in fade-in">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
            <span className="flex-1 font-medium">{errorMsg}</span>
          </div>
        )}

        {/* Success feedback */}
        {successMsg && !errorMsg && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs flex items-start gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
            <span className="flex-1 font-medium">{successMsg}</span>
          </div>
        )}

        {/* DEV-only OTP helper (never shown in production builds) */}
        {import.meta.env.DEV && demoCodeHint && step === 2 && (
          <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-amber-800 dark:text-amber-200 text-[11px] flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Local dev OTP:
            </span>
            <button
              onClick={() => {
                const digits = demoCodeHint.split('');
                setOtp(digits);
                verifyCode(demoCodeHint);
              }}
              className="font-mono font-bold bg-amber-200/80 dark:bg-amber-800/80 text-amber-900 dark:text-white px-2.5 py-0.5 rounded-md hover:bg-amber-300 transition text-xs"
            >
              {demoCodeHint} (Auto-Fill)
            </button>
          </div>
        )}

        {/* STEP 1: Send OTP Section */}
        {step === 1 && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            
            {/* Sub-heading with mail icon */}
            <div className="flex items-center gap-2 text-neutral-800 dark:text-neutral-100 font-bold text-sm">
              <div className="w-6 h-6 rounded-md bg-[#FCEEE3] dark:bg-neutral-800 flex items-center justify-center text-[#F97316]">
                <Mail className="w-3.5 h-3.5" />
              </div>
              <h3>Send OTP via Email</h3>
            </div>

            {/* Email Input Field with #F9F4EF subtle tint */}
            <div className="space-y-1.5">
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-neutral-400 dark:text-neutral-500">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (!emailTouched) setEmailTouched(true);
                  }}
                  onBlur={() => setEmailTouched(true)}
                  placeholder="Enter your email"
                  autoComplete="email"
                  className="w-full bg-[#F9F4EF] dark:bg-neutral-800/90 text-[#1E1E1E] dark:text-neutral-100 placeholder-neutral-400 dark:placeholder-neutral-500 text-sm font-medium rounded-xl pl-10 pr-10 py-3.5 border border-[#EADBCC] dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition"
                />
                {emailTouched && email && (
                  <span className="absolute right-3.5">
                    {isEmailValid ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-amber-500" />
                    )}
                  </span>
                )}
              </div>

              {/* Real-time email validation hint */}
              {emailTouched && email && !isEmailValid && (
                <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium pl-1">
                  Please enter a valid email address (e.g., name@example.com)
                </p>
              )}
            </div>

            {/* Primary CTA Button: Full-width solid orange button (#F97316) */}
            <button
              type="submit"
              disabled={!isEmailValid || loading}
              className="w-full bg-[#F97316] hover:bg-[#ea580c] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#F97316] text-white font-bold py-3.5 px-4 rounded-xl shadow-sm shadow-orange-600/20 transition flex items-center justify-center gap-2 text-sm"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Sending OTP...</span>
                </>
              ) : (
                <>
                  <span>Send OTP via Email</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </>
              )}
            </button>

            {/* Quick Demo Fill Pills for local DEV testing only */}
            {import.meta.env.DEV && (
              <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block mb-2">
                  Quick Test Email (Dev):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: 'Chef Priya', email: 'priya@zaayka.in' },
                    { label: 'Admin Vikram', email: 'admin@zaayka.in' },
                    { label: 'Foodie User', email: 'ananya@gmail.com' }
                  ].map((demo) => (
                    <button
                      key={demo.email}
                      type="button"
                      onClick={() => fillDemoEmail(demo.email)}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-[#FCEEE3] hover:text-[#F97316] text-neutral-600 dark:text-neutral-300 transition font-medium"
                    >
                      {demo.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

          </form>
        )}

        {/* STEP 2: Enter OTP Section */}
        {step === 2 && (
          <div className="space-y-4">
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-[#1E1E1E] dark:text-white">
                  Enter OTP
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                  Code sent to <span className="font-semibold text-neutral-800 dark:text-neutral-200">{email}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs text-[#F97316] hover:underline font-semibold"
              >
                Change
              </button>
            </div>

            {/* 6-Digit OTP Input Boxes */}
            <div 
              className="flex items-center justify-center gap-2 sm:gap-2.5 py-2"
              onPaste={handlePaste}
            >
              {otp.map((digit, idx) => {
                const isFilled = Boolean(digit);
                return (
                  <input
                    key={idx}
                    ref={(el) => (inputRefs.current[idx] = el)}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    className={`w-11 h-12 sm:w-13 sm:h-14 rounded-xl text-center text-xl sm:text-2xl font-black transition-all outline-none select-none ${
                      isFilled
                        ? 'border border-[#D1D5DB] dark:border-neutral-600 bg-white dark:bg-neutral-900 text-[#1E1E1E] dark:text-white shadow-xs focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20'
                        : 'border-2 border-dashed border-[#CBD5E1] dark:border-neutral-700 bg-white/60 dark:bg-neutral-900/50 text-[#1E1E1E] dark:text-white focus:border-solid focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20'
                    }`}
                  />
                );
              })}
            </div>

            {/* Expiry & Resend Countdown */}
            <div className="text-center space-y-1">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                <span>OTP will expire in 5 minutes • </span>
                {resendTimer > 0 ? (
                  <span className="text-neutral-400 dark:text-neutral-500 font-medium">
                    Resend: ({resendTimer}s)
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={loading}
                    className="text-[#F97316] hover:underline font-bold cursor-pointer transition inline-flex items-center gap-1"
                  >
                    <span>Resend OTP</span>
                  </button>
                )}
              </p>
            </div>

            {/* Manual Verify CTA (in case auto-verify wasn't triggered) */}
            <button
              type="button"
              onClick={() => verifyCode()}
              disabled={otp.join('').length !== 6 || loading}
              className="w-full bg-[#F97316] hover:bg-[#ea580c] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-xl shadow-sm transition flex items-center justify-center gap-2 text-sm"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Verifying Code...</span>
                </>
              ) : (
                <>
                  <span>Verify & Log In</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </>
              )}
            </button>

          </div>
        )}

        {/* 4. Information Callout Box: Soft peach/beige (#FCEEE3) */}
        <div className="rounded-xl p-3.5 bg-[#FCEEE3] dark:bg-amber-950/30 border border-[#F5DDD0] dark:border-amber-900/30 flex items-start gap-2.5">
          <div className="w-5 h-5 rounded-full bg-[#F97316]/10 dark:bg-amber-900/50 flex items-center justify-center shrink-0 mt-0.5 text-[#EA580C] dark:text-orange-300">
            <Info className="w-3.5 h-3.5 stroke-[2.5]" />
          </div>
          <p className="text-xs text-[#7C2D12] dark:text-amber-200/90 leading-relaxed font-medium">
            <strong className="font-bold">Note:</strong> Login required for Rating, Reviews and Family Favorites • <span className="underline decoration-orange-400">No Ads</span>
          </p>
        </div>

        {/* 5. Supabase Security Badge: Centered footer row */}
        <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 stroke-[2.2]" />
          <span className="font-medium text-[11px] sm:text-xs">
            Secured by Supabase • Your data is safe and private
          </span>
        </div>

      </div>

    </div>
  );
}
