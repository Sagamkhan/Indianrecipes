/**
 * Lightweight Supabase configuration check (no @supabase/supabase-js runtime import).
 * Lets AuthContext check configuration state without pulling 215 KB Supabase SDK on boot.
 */
export function getSupabaseConfig() {
  const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
  const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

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
