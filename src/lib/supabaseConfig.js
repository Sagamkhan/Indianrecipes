/**
 * Lightweight Supabase configuration check (no @supabase/supabase-js runtime import).
 * Lets AuthContext check configuration state without pulling 215 KB Supabase SDK on boot.
 */
export function getSupabaseConfig() {
  const customUrl = typeof window !== 'undefined' ? localStorage.getItem('zaayka_supabase_url') : null;
  const customKey = typeof window !== 'undefined' ? localStorage.getItem('zaayka_supabase_anon_key') : null;

  const supabaseUrl = customUrl || import.meta.env.VITE_SUPABASE_URL || 'https://demo-zaayka.supabase.co';
  const supabaseAnonKey = customKey || import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy';

  const isConfigured =
    Boolean(supabaseUrl) &&
    Boolean(supabaseAnonKey) &&
    /^https:\/\//i.test(supabaseUrl) &&
    !supabaseUrl.includes('demo-zaayka') &&
    !supabaseUrl.includes('your-project-id') &&
    !supabaseAnonKey.includes('.dummy');

  return { supabaseUrl, supabaseAnonKey, isConfigured };
}

export const { isConfigured } = getSupabaseConfig();
