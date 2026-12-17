// Local-only data layer (Supabase removed).
// The app works fully without any backend.

export const isConfigured = false;
export const supabaseUrl = '';
export const supabaseAnonKey = '';
export const supabase = null;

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

export async function sendEmailOtp(email) {
  const mockCode = '123456';
  localStorage.setItem('zaayka_mock_otp', JSON.stringify({ email, code: mockCode, timestamp: Date.now() }));
  return { success: true, mockCode };
}

export async function verifyEmailOtp(email, token) {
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
        created_at: new Date().toISOString(),
      };
      localStorage.setItem('zaayka_user', JSON.stringify(mockUser));
      return { success: true, user: mockUser };
    }
  }
  return { success: false, error: 'Invalid 6-digit OTP code. Enter 123456 for demo test.' };
}

export const updateSupabaseCredentials = () => {
  // Supabase removed; no-op.
};

export async function fetchUserCookingHistory() {
  const local = localStorage.getItem('zaayka_cooking_history');
  return { success: true, data: local ? JSON.parse(local) : [] };
}

export async function recordCookedMeal(mealData) {
  const current = JSON.parse(localStorage.getItem('zaayka_cooking_history') || '[]');
  const updated = [mealData, ...current];
  localStorage.setItem('zaayka_cooking_history', JSON.stringify(updated));
  return { success: true, data: mealData };
}

export async function uploadRecipeImage(file) {
  if (!file) return { success: false, error: 'No file provided' };
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve({ success: true, url: e.target.result });
    reader.onerror = () => resolve({ success: false, error: 'Failed to read image file' });
    reader.readAsDataURL(file);
  });
}

export async function saveRecipeToDatabase(recipeData) {
  const localRecipes = JSON.parse(localStorage.getItem('zaayka_recipes') || '[]');
  const existingIdx = localRecipes.findIndex((r) => r.id === recipeData.id);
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
