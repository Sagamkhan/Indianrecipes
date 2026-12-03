import React, { createContext, useContext, useState, useEffect } from 'react';
import { isConfigured } from '../lib/supabaseConfig';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('zaayka_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return null; }
    }
    // Default logged in as demo guest/admin for smooth testing
    return {
      id: 'demo-user-1',
      email: 'chef.zaayka@india.org',
      full_name: 'Priya Sharma (Head Chef)',
      role: 'admin', // 'user' | 'chef' | 'admin'
      avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      dietary_preferences: ['veg']
    };
  });

  const [loginHistory, setLoginHistory] = useState(() => {
    const saved = localStorage.getItem('zaayka_login_history');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [
      {
        id: 'log-1',
        logged_in_at: new Date(Date.now() - 3600000 * 2).toISOString(),
        ip_address: '192.168.1.42 (Local)',
        device_type: 'Mobile (Android PWA)',
        user_agent: 'Chrome/Android WebKit',
        status: 'success'
      },
      {
        id: 'log-2',
        logged_in_at: new Date(Date.now() - 86400000).toISOString(),
        ip_address: '103.21.124.90 (Mumbai)',
        device_type: 'Desktop (Chrome Browser)',
        user_agent: 'Chrome/124.0 Linux',
        status: 'success'
      }
    ];
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('zaayka_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('zaayka_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('zaayka_login_history', JSON.stringify(loginHistory));
  }, [loginHistory]);

  const recordLogin = (loggedInUser) => {
    const newLog = {
      id: 'log-' + Date.now(),
      logged_in_at: new Date().toISOString(),
      ip_address: '127.0.0.1 (Local Session)',
      device_type: /Mobi|Android/i.test(navigator.userAgent) ? 'Mobile (Android PWA)' : 'Desktop Browser',
      user_agent: navigator.userAgent.slice(0, 40) + '...',
      status: 'success'
    };
    setLoginHistory(prev => [newLog, ...prev.slice(0, 19)]);
  };

  const loginDemo = (role = 'admin') => {
    let demoProfile;
    if (role === 'admin') {
      demoProfile = {
        id: 'admin-1',
        email: 'admin@zaayka.in',
        full_name: 'Vikramaditya Roy (Platform Admin)',
        role: 'admin',
        avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        dietary_preferences: ['veg', 'non_veg']
      };
    } else if (role === 'chef') {
      demoProfile = {
        id: 'chef-1',
        email: 'sanjeev.cooks@zaayka.in',
        full_name: 'Master Chef Sanjeev Rao',
        role: 'chef',
        avatar_url: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=150&auto=format&fit=crop&q=80',
        dietary_preferences: ['veg']
      };
    } else {
      demoProfile = {
        id: 'user-1',
        email: 'ananya.p@gmail.com',
        full_name: 'Ananya Patel',
        role: 'user',
        avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        dietary_preferences: ['jain']
      };
    }
    setUser(demoProfile);
    recordLogin(demoProfile);
  };

  const login = async (email, password) => {
    if (isConfigured) {
      try {
        const { supabase } = await import('../lib/supabase');
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        const profile = {
          id: data.user.id,
          email: data.user.email,
          full_name: data.user.user_metadata?.full_name || email.split('@')[0],
          role: data.user.user_metadata?.role || 'user',
          avatar_url: data.user.user_metadata?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
        };
        setUser(profile);
        recordLogin(profile);
        return { success: true };
      } catch (err) {
        return { success: false, error: err.message };
      }
    } else {
      // Mock login for offline / quick test
      const profile = {
        id: 'user-' + Date.now(),
        email,
        full_name: email.split('@')[0],
        role: email.includes('admin') ? 'admin' : 'user',
        avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        dietary_preferences: ['veg']
      };
      setUser(profile);
      recordLogin(profile);
      return { success: true };
    }
  };

  const sendOtp = async (email) => {
    const { sendEmailOtp } = await import('../lib/supabase');
    return await sendEmailOtp(email);
  };

  const loginWithOtp = async (email, token) => {
    const { verifyEmailOtp } = await import('../lib/supabase');
    const res = await verifyEmailOtp(email, token);
    if (res.success) {
      const profile = res.user ? {
        id: res.user.id || ('usr-' + Date.now()),
        email: res.user.email || email,
        full_name: res.user.user_metadata?.full_name || email.split('@')[0],
        role: res.user.user_metadata?.role || (email.toLowerCase().includes('admin') ? 'admin' : 'user'),
        avatar_url: res.user.user_metadata?.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(email)}`,
        dietary_preferences: ['veg']
      } : {
        id: 'usr-' + Date.now(),
        email,
        full_name: email.split('@')[0],
        role: email.toLowerCase().includes('admin') ? 'admin' : 'user',
        avatar_url: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(email)}`,
        dietary_preferences: ['veg']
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
    setUser(prev => ({ ...prev, ...data }));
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
