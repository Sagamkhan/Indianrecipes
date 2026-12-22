import { createClient } from '@supabase/supabase-js';

// Supabase Configuration
const getSupabaseConfig = () => {
  const customUrl = typeof window !== 'undefined' ? localStorage.getItem('zaayka_supabase_url') : null;
  const customKey = typeof window !== 'undefined' ? localStorage.getItem('zaayka_supabase_anon_key') : null;
  
  const supabaseUrl = customUrl || import.meta.env.VITE_SUPABASE_URL || '';
  const supabaseAnonKey = customKey || import.meta.env.VITE_SUPABASE_ANON_KEY || '';

  const isConfigured =
    Boolean(supabaseUrl) &&
    Boolean(supabaseAnonKey) &&
    /^https:\/\//i.test(supabaseUrl) &&
    !supabaseUrl.includes('demo-zaayka') &&
    !supabaseUrl.includes('your-project-id') &&
    !supabaseAnonKey.includes('.dummy');

  return { 
    supabaseUrl, 
    supabaseAnonKey, 
    isConfigured
  };
};

export const { supabaseUrl, supabaseAnonKey, isConfigured } = getSupabaseConfig();

const createSupabaseStub = () => {
  const ok = async () => ({ data: null, error: null, session: null, user: null });
  const query = () => {
    const q = {
      select: () => q,
      insert: () => q,
      update: () => q,
      upsert: () => q,
      delete: () => q,
      eq: () => q,
      order: () => q,
      limit: () => q,
      maybeSingle: ok,
      single: ok,
      then: (resolve, reject) => Promise.resolve({ data: [], error: null }).then(resolve, reject),
    };
    return q;
  };
  return {
    auth: {
      signInWithOtp: async () => ({ data: null, error: new Error('Login is not available right now. Please try again later.') }),
      verifyOtp: async () => ({ data: { session: null, user: null }, error: new Error('Login is not available right now. Please try again later.') }),
      signInWithPassword: async () => ({ data: { session: null, user: null }, error: new Error('Login is not available right now. Please try again later.') }),
      signOut: async () => ({ error: null }),
      getSession: async () => ({ data: { session: null }, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
    },
    from: () => query(),
    storage: { from: () => ({ upload: async () => ({ data: null, error: null }), getPublicUrl: () => ({ data: { publicUrl: '' } }) }) },
    functions: { invoke: async () => ({ data: null, error: new Error('Not configured') }) },
  };
};

export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : createSupabaseStub();

// Relational Tables Schema Definitions
export const TABLES = {
  USERS: 'users',
  RECIPES: 'recipes',
  INGREDIENTS: 'ingredients',
  COOKING_HISTORY: 'cooking_history',
  FESTIVALS: 'festivals',
  FAMILY_PROFILES: 'family_profiles',
  REVIEWS: 'reviews',
  AD_SETTINGS: 'ad_settings',
};

// Email OTP Authentication Helpers
export async function sendEmailOtp(email) {
  if (isConfigured) {
    try {
      const { data, error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: true,
        }
      });
      if (error) throw error;
      return { success: true, data };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }

  // Local DEV-only simulation (never in production builds)
  if (import.meta.env.DEV) {
    const mockCode = '123456';
    localStorage.setItem('zaayka_mock_otp', JSON.stringify({ email, code: mockCode, timestamp: Date.now() }));
    console.log(`[Zaayka OTP Simulation] Sent 6-digit OTP code ${mockCode} to ${email}`);
    return { success: true, mockCode };
  }

  return { success: false, error: 'Login is not available right now. Please try again later.' };
}

export async function verifyEmailOtp(email, token) {
  if (isConfigured) {
    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token,
        type: 'email'
      });
      if (error) throw error;
      return { success: true, session: data.session, user: data.user };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }

  // Local DEV-only simulation (never in production builds)
  if (import.meta.env.DEV) {
    const stored = localStorage.getItem('zaayka_mock_otp');
    if (stored) {
      const { code } = JSON.parse(stored);
      if (token === code || token === '123456') {
        const mockUser = {
          id: 'usr-' + Date.now(),
          email,
          full_name: email.split('@')[0],
          role: email.includes('admin') ? 'admin' : 'user',
          avatar_initial: email[0].toUpperCase(),
          created_at: new Date().toISOString()
        };
        localStorage.setItem('zaayka_user', JSON.stringify(mockUser));
        return { success: true, user: mockUser };
      }
    }
    return { success: false, error: 'Invalid 6-digit OTP code. Enter 123456 for local dev test.' };
  }

  return { success: false, error: 'Login is not available right now. Please try again later.' };
}

export const updateSupabaseCredentials = (url, anonKey) => {
  if (url && anonKey) {
    localStorage.setItem('zaayka_supabase_url', url.trim());
    localStorage.setItem('zaayka_supabase_anon_key', anonKey.trim());
    window.location.reload();
  }
};

// Cooking History Helpers
export async function fetchUserCookingHistory(userId) {
  if (isConfigured && userId) {
    try {
      const { data, error } = await supabase
        .from(TABLES.COOKING_HISTORY)
        .select('*')
        .order('cooked_at', { ascending: false });
      if (error) throw error;
      return { success: true, data };
    } catch (err) {
      console.warn('Supabase fetch error, fallback to local:', err.message);
    }
  }
  const local = localStorage.getItem('zaayka_cooking_history');
  return { success: true, data: local ? JSON.parse(local) : null };
}

export async function recordCookedMeal(mealData) {
  if (isConfigured && mealData.user_id) {
    try {
      const { data, error } = await supabase
        .from(TABLES.COOKING_HISTORY)
        .insert([mealData]);
      if (error) throw error;
      return { success: true, data };
    } catch (err) {
      console.warn('Supabase insert error, saving locally:', err.message);
    }
  }
  const current = JSON.parse(localStorage.getItem('zaayka_cooking_history') || '[]');
  const updated = [mealData, ...current];
  localStorage.setItem('zaayka_cooking_history', JSON.stringify(updated));
  return { success: true, data: mealData };
}

// Upload Recipe Image to Supabase Storage or fallback to Data URL
export async function uploadRecipeImage(file) {
  if (!file) return { success: false, error: 'No file provided' };
  
  if (isConfigured) {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `recipe-${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
      const filePath = `recipes/${fileName}`;

      const { error } = await supabase.storage
        .from('recipe-images')
        .upload(filePath, file);

      if (error) throw error;

      const { data: { publicUrl } } = supabase.storage
        .from('recipe-images')
        .getPublicUrl(filePath);

      return { success: true, url: publicUrl };
    } catch (err) {
      console.warn('Supabase storage upload error, falling back to data URL:', err.message);
    }
  }

  // Fallback: Read as Data URL
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve({ success: true, url: e.target.result });
    reader.onerror = () => resolve({ success: false, error: 'Failed to read image file' });
    reader.readAsDataURL(file);
  });
}

// Save or Update Recipe in Supabase or Local Storage
export async function saveRecipeToDatabase(recipeData) {
  if (isConfigured) {
    try {
      const { data, error } = await supabase
        .from(TABLES.RECIPES)
        .upsert([recipeData])
        .select();

      if (error) throw error;
      return { success: true, data: data?.[0] || recipeData };
    } catch (err) {
      console.warn('Supabase save recipe error, falling back to local:', err.message);
    }
  }

  // Save to local storage
  const localRecipes = JSON.parse(localStorage.getItem('zaayka_recipes') || '[]');
  const existingIdx = localRecipes.findIndex(r => r.id === recipeData.id);
  let updated;
  if (existingIdx >= 0) {
    updated = [...localRecipes];
    updated[existingIdx] = recipeData;
  } else {
    updated = [recipeData, ...localRecipes];
  }
  localStorage.setItem('zaayka_recipes', JSON.stringify(updated));
  return { success: true, data: recipeData };
}


