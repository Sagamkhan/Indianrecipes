/**
 * Single source of truth for Supabase env/config.
 *
 * No fake demo defaults: when env vars are missing, config is treated as
 * unconfigured and the app runs in local/mock mode.
 */
export function getSupabaseConfig() {
  const customUrl =
    typeof window !== 'undefined' ? localStorage.getItem('zaayka_supabase_url') : null;
  const customKey =
    typeof window !== 'undefined' ? localStorage.getItem('zaayka_supabase_anon_key') : null;

  const supabaseUrl = (customUrl || import.meta.env.VITE_SUPABASE_URL || '').trim();
  const supabaseAnonKey = (customKey || import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

  const isConfigured =
    /^https:\/\//i.test(supabaseUrl) &&
    !supabaseUrl.includes('demo-zaayka') &&
    !supabaseUrl.includes('your-project-id') &&
    supabaseAnonKey.length > 20 &&
    !supabaseAnonKey.includes('.dummy') &&
    !supabaseAnonKey.includes('your_supabase');

  return {
    supabaseUrl,
    supabaseAnonKey,
    isConfigured,
  };
}

export const { supabaseUrl, supabaseAnonKey, isConfigured } = getSupabaseConfig();
