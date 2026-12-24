import React, { createContext, useContext, useState, useEffect } from 'react';
import { isConfigured } from '../lib/supabaseConfig';

const AuthContext = createContext();

const DEMO_USER_IDS = new Set(['demo-user-1', 'admin-1', 'chef-1', 'user-1']);

function isSafeHttpsUrl(url) {
  return typeof url === 'string' && /^https:\/\//i.test(url.trim());
}

function buildUserProfile(supaUser) {
  if (!supaUser || !supaUser.id) return null;
  const email = typeof supaUser.email === 'string' ? supaUser.email : '';
  const meta = supaUser.user_metadata || {};
  const appMeta = supaUser.app_metadata || {};
  return {
    id: supaUser.id,
    email,
    full_name: meta.full_name || (email ? email.split('@')[0] : 'Zaayka Member'),
    // Never trust user_metadata or email substrings for privilege elevation
    role: appMeta.role === 'admin' ? 'admin' : 'user',
    avatar_url: isSafeHttpsUrl(meta.avatar_url) ? meta.avatar_url.trim() : null,
    dietary_preferences: Array.isArray(meta.dietary_preferences) ? meta.dietary_preferences : ['veg'],
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('zaayka_user');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Never auto-restore fake demo/admin profiles; require real login.
        if (!parsed || DEMO_USER_IDS.has(parsed.id)) return null;
        // Never trust client-stored admin role in production without Supabase app_metadata verification
        if (isConfigured) return null;
        return {
          ...parsed,
          role: 'user',
          avatar_url: isSafeHttpsUrl(parsed.avatar_url) ? parsed.avatar_url : null,
        };
      } catch (e) {
        return null;
      }
    }
    // No saved real session: treat visitor as logged-out guest.
    return null;
  });

  const [loginHistory, setLoginHistory] = useState(() => {
    const saved = localStorage.getItem('zaayka_login_history');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed.slice(0, 20) : [];
      } catch (e) { return []; }
    }
    return [];
  });

  // Sync with real Supabase Auth session when configured
  useEffect(() => {
    if (!isConfigured) return;
    let mounted = true;
    let subscription = null;

    import('../lib/supabase').then(({ supabase }) => {
      if (!mounted) return;
      supabase.auth.getSession().then(({ data }) => {
        if (!mounted) return;
        const sessionUser = data?.session?.user || null;
        setUser(sessionUser ? buildUserProfile(sessionUser) : null);
      }).catch(() => {});

      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        if (!mounted) return;
        setUser(session?.user ? buildUserProfile(session.user) : null);
      });
      subscription = data?.subscription || null;
    }).catch(() => {});

    return () => {
      mounted = false;
      subscription?.unsubscribe?.();
    };
  }, []);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('zaayka_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('zaayka_user');
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('zaayka_login_history', JSON.stringify(loginHistory));
    } catch {
      // Ignore storage quota errors
    }
  }, [loginHistory]);

  const recordLogin = () => {
    const newLog = {
      id: 'log-' + Date.now(),
      logged_in_at: new Date().toISOString(),
      device_type: /Mobi|Android/i.test(navigator.userAgent) ? 'Mobile (Android PWA)' : 'Desktop Browser',
      user_agent: navigator.userAgent.slice(0, 40) + '...',
      status: 'success'
    };
    setLoginHistory(prev => [newLog, ...prev.slice(0, 19)]);
  };

  const loginDemo = (role = 'admin') => {
    // DEV-only helper: never available in production builds.
    if (!import.meta.env.DEV) {
      return { success: false, error: 'Demo login is not available.' };
    }
    let demoProfile;
    if (role === 'admin') {
      demoProfile = {
        id: 'admin-1',
        email: 'admin@zaayka.in',
        full_name: 'Vikramaditya Roy (Platform Admin)',
        role: 'admin',
        avatar_url: null,
        dietary_preferences: ['veg', 'non_veg']
      };
    } else if (role === 'chef') {
      demoProfile = {
        id: 'chef-1',
        email: 'sanjeev.cooks@zaayka.in',
        full_name: 'Master Chef Sanjeev Rao',
        role: 'chef',
        avatar_url: null,
        dietary_preferences: ['veg']
      };
    } else {
      demoProfile = {
        id: 'user-1',
        email: 'ananya.p@gmail.com',
        full_name: 'Ananya Patel',
        role: 'user',
        avatar_url: null,
        dietary_preferences: ['jain']
      };
    }
    setUser(demoProfile);
    recordLogin(demoProfile);
    return { success: true };
  };

  const login = async (email, password) => {
    if (isConfigured) {
      try {
        const { supabase } = await import('../lib/supabase');
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        const profile = buildUserProfile(data.user);
        setUser(profile);
        recordLogin(profile);
        return { success: true };
      } catch (err) {
        return { success: false, error: err.message };
      }
    }
    if (import.meta.env.DEV) {
      const profile = {
        id: 'user-' + Date.now(),
        email,
        full_name: email.split('@')[0],
        role: 'user',
        avatar_url: null,
        dietary_preferences: ['veg']
      };
      setUser(profile);
      recordLogin(profile);
      return { success: true };
    }
    return { success: false, error: 'Login is not available right now. Please try again later.' };
  };

  const sendOtp = async (email) => {
    const { sendEmailOtp } = await import('../lib/supabase');
    return await sendEmailOtp(email);
  };

  const loginWithOtp = async (email, token) => {
    const { verifyEmailOtp } = await import('../lib/supabase');
    const res = await verifyEmailOtp(email, token);
    if (res.success) {
      const profile = res.user && res.user.id
        ? (isConfigured
            ? buildUserProfile(res.user)
            : {
                id: res.user.id,
                email: res.user.email || email,
                full_name: res.user.full_name || email.split('@')[0],
                role: 'user',
                avatar_url: null,
                dietary_preferences: ['veg'],
              })
        : {
            id: 'usr-' + Date.now(),
            email,
            full_name: email.split('@')[0],
            role: 'user',
            avatar_url: null,
            dietary_preferences: ['veg'],
          };
      setUser(profile);
      recordLogin(profile);
      return { success: true, user: profile };
    }
    return { success: false, error: res.error || 'Failed to verify OTP' };
  };

  const logout = () => {
    if (isConfigured) {
      import('../lib/supabase').then(({ supabase }) => supabase.auth.signOut()).catch(() => {});
    }
    setUser(null);
  };

  const updateProfile = (data) => {
    if (!data || typeof data !== 'object') return;
    // Prevent client-side privilege escalation via updateProfile({ role: 'admin' })
    const { role: _ignoredRole, id: _ignoredId, ...safeData } = data;
    setUser(prev => (prev ? { ...prev, ...safeData } : prev));
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      loginDemo, 
      sendOtp, 
      loginWithOtp, 
      logout, 
      updateProfile, 
      loginHistory, 
      isAdmin: user?.role === 'admin' 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
