-- ==============================================================================
-- ZAAYKA - INDIAN RECIPE PLATFORM & PWA
-- PRODUCTION SUPABASE POSTGRESQL SCHEMA WITH ROW LEVEL SECURITY (RLS)
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. USER PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    avatar_url TEXT,
    role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'chef', 'admin')),
    dietary_preferences TEXT[] DEFAULT '{}',
    bio TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. RECIPES TABLE
CREATE TABLE IF NOT EXISTS public.recipes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT NOT NULL,
    cuisine_region TEXT NOT NULL, -- 'North Indian', 'South Indian', 'Mughlai', 'Gujarati', 'Bengali', 'Maharashtrian', etc.
    dietary_type TEXT NOT NULL CHECK (dietary_type IN ('veg', 'non_veg', 'jain', 'vegan')),
    difficulty TEXT NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
    prep_time_mins INTEGER NOT NULL DEFAULT 15,
    cook_time_mins INTEGER NOT NULL DEFAULT 30,
    servings INTEGER NOT NULL DEFAULT 4,
    calories INTEGER,
    protein_g NUMERIC(5, 2),
    carbs_g NUMERIC(5, 2),
    fat_g NUMERIC(5, 2),
    featured_today BOOLEAN DEFAULT FALSE,
    festival_tags TEXT[] DEFAULT '{}',
    views_count INTEGER DEFAULT 0,
    created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. RECIPE INGREDIENTS
CREATE TABLE IF NOT EXISTS public.recipe_ingredients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    recipe_id UUID NOT NULL REFERENCES public.recipes(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    quantity NUMERIC(6, 2) NOT NULL,
    unit TEXT NOT NULL, -- 'g', 'cup', 'tsp', 'tbsp', 'piece', etc.
    is_optional BOOLEAN DEFAULT FALSE,
    order_index INTEGER DEFAULT 0
);

-- 5. RECIPE STEPS (WITH STEP TIMERS FOR COOKING MODE)
CREATE TABLE IF NOT EXISTS public.recipe_steps (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    recipe_id UUID NOT NULL REFERENCES public.recipes(id) ON DELETE CASCADE,
    step_number INTEGER NOT NULL,
    instruction TEXT NOT NULL,
    timer_seconds INTEGER DEFAULT 0,
    chef_tip TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. FESTIVALS (TYOHAR CALENDAR)
CREATE TABLE IF NOT EXISTS public.festivals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    month_name TEXT NOT NULL,
    date_display TEXT NOT NULL,
    description TEXT NOT NULL,
    significance TEXT,
    traditional_dishes TEXT[] DEFAULT '{}',
    banner_url TEXT
);

-- 7. SAVED RECIPES (FAVORITES / BOOKMARKS)
CREATE TABLE IF NOT EXISTS public.saved_recipes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    recipe_id UUID NOT NULL REFERENCES public.recipes(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, recipe_id)
);

-- 8. FAMILY MEAL PLANS (PARIVAR KI PASAND)
CREATE TABLE IF NOT EXISTS public.meal_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    day_of_week TEXT NOT NULL CHECK (day_of_week IN ('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday')),
    meal_type TEXT NOT NULL CHECK (meal_type IN ('breakfast', 'lunch', 'dinner', 'snack')),
    recipe_id UUID REFERENCES public.recipes(id) ON DELETE CASCADE,
    custom_dish_name TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. USER LOGIN HISTORY & SECURITY LOGS
CREATE TABLE IF NOT EXISTS public.login_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    ip_address TEXT,
    user_agent TEXT,
    device_type TEXT, -- 'Mobile', 'Tablet', 'Desktop', 'PWA'
    status TEXT DEFAULT 'success',
    logged_in_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. COOKING HISTORY (TRACKED MEALS & INTERACTIVE CALENDAR)
CREATE TABLE IF NOT EXISTS public.cooking_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    recipe_id UUID REFERENCES public.recipes(id) ON DELETE SET NULL,
    recipe_name TEXT NOT NULL,
    servings INTEGER NOT NULL DEFAULT 4,
    image_url TEXT,
    notes TEXT,
    status TEXT NOT NULL DEFAULT 'Completed',
    cooked_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. ADMIN & MONETIZATION SETTINGS
CREATE TABLE IF NOT EXISTS public.admin_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed default Admin Monetization Settings
INSERT INTO public.admin_settings (key, value)
VALUES 
    ('adsense', '{"enabled": true, "client_id": "ca-pub-9876543210123456", "header_banner": true, "in_feed_ads": true, "recipe_footer": true}'::jsonb),
    ('announcements', '{"active": true, "text": "Shubh Navratri! Explore special Vrat & Satvik recipes on Zaayka.", "link": "#festivals"}'::jsonb)
ON CONFLICT (key) DO NOTHING;

-- 11. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recipe_ingredients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recipe_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.festivals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meal_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.login_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cooking_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_settings ENABLE ROW LEVEL SECURITY;

-- Profiles: Public read, User can update own profile
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Recipes: Public read, Admins/Chefs can insert/update/delete
CREATE POLICY "Recipes viewable by everyone" ON public.recipes FOR SELECT USING (true);
CREATE POLICY "Chefs and Admins can insert recipes" ON public.recipes FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('chef', 'admin'))
);
CREATE POLICY "Chefs and Admins can update recipes" ON public.recipes FOR UPDATE USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('chef', 'admin'))
);

-- Ingredients & Steps: Public read, Chef/Admin write
CREATE POLICY "Ingredients viewable by everyone" ON public.recipe_ingredients FOR SELECT USING (true);
CREATE POLICY "Steps viewable by everyone" ON public.recipe_steps FOR SELECT USING (true);

-- Saved Recipes: User can view and manage their own
CREATE POLICY "Users can view own saved recipes" ON public.saved_recipes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own saved recipes" ON public.saved_recipes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own saved recipes" ON public.saved_recipes FOR DELETE USING (auth.uid() = user_id);

-- Meal Plans: User can manage own meal plans
CREATE POLICY "Users can view own meal plans" ON public.meal_plans FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own meal plans" ON public.meal_plans FOR ALL USING (auth.uid() = user_id);

-- Login History: User can view their own, Admins can view all
CREATE POLICY "Users can view own login history" ON public.login_history FOR SELECT USING (
    auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Cooking History: User can view and manage own cooking history
CREATE POLICY "Users can view own cooking history" ON public.cooking_history FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own cooking history" ON public.cooking_history FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own cooking history" ON public.cooking_history FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own cooking history" ON public.cooking_history FOR DELETE USING (auth.uid() = user_id);

-- Admin Settings: Public read, Only Admins can modify
CREATE POLICY "Admin settings viewable by everyone" ON public.admin_settings FOR SELECT USING (true);
CREATE POLICY "Only admins can modify admin settings" ON public.admin_settings FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
