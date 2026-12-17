-- =============================================================================
-- Zaayka — least-privilege RLS hardening (apply in Supabase SQL editor)
-- Complements supabase/schema.sql. Safe to re-run.
-- =============================================================================

-- Helper: current user's app role, evaluated with definer rights so policies
-- cannot be tricked by a user editing their own `role` column.
CREATE OR REPLACE FUNCTION public.current_app_role()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$;
REVOKE ALL ON FUNCTION public.current_app_role() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.current_app_role() TO authenticated;

-- -----------------------------------------------------------------------------
-- 1. Profiles: stop public exposure of email/full_name/dietary data
-- -----------------------------------------------------------------------------
REVOKE SELECT ON public.profiles FROM anon;
REVOKE SELECT ON public.profiles FROM authenticated;
GRANT SELECT ON public.profiles TO authenticated; -- RLS still limits to own row

DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;

CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT TO authenticated USING (auth.uid() = id);

CREATE POLICY "Users can update own non-privileged fields" ON public.profiles
  FOR UPDATE TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id AND role = public.current_app_role());

-- Public, limited author card (no email, no PII)
DROP VIEW IF EXISTS public.public_author_profiles;
CREATE VIEW public.public_author_profiles AS
  SELECT id, full_name, avatar_url, bio
  FROM public.profiles
  WHERE role IN ('chef', 'admin');
GRANT SELECT ON public.public_author_profiles TO anon, authenticated;

-- -----------------------------------------------------------------------------
-- 2. Admin settings: no public/an authenticated read; limited public announcement
-- -----------------------------------------------------------------------------
REVOKE SELECT ON public.admin_settings FROM anon;
REVOKE SELECT ON public.admin_settings FROM authenticated;
GRANT SELECT ON public.admin_settings TO authenticated;

DROP POLICY IF EXISTS "Admin settings viewable by everyone" ON public.admin_settings;
CREATE POLICY "Only admins can view admin settings" ON public.admin_settings
  FOR SELECT TO authenticated USING (public.current_app_role() = 'admin');

DROP VIEW IF EXISTS public.public_site_announcement;
CREATE VIEW public.public_site_announcement AS
  SELECT
    value ->> 'text' AS text,
    COALESCE((value ->> 'active')::boolean, false) AS active
  FROM public.admin_settings
  WHERE key = 'announcements';
GRANT SELECT ON public.public_site_announcement TO anon, authenticated;

-- -----------------------------------------------------------------------------
-- 3. Login history: read-only for owner/admin; never client-writable
-- -----------------------------------------------------------------------------
REVOKE INSERT, UPDATE, DELETE ON public.login_history FROM anon, authenticated;
GRANT SELECT ON public.login_history TO authenticated;

-- -----------------------------------------------------------------------------
-- 4. Reviews: moderated, authenticated, validated
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4()
);
ALTER TABLE public.reviews
  ADD COLUMN IF NOT EXISTS "recipeSlug" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS locale TEXT NOT NULL DEFAULT 'en',
  ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'pending',
  ADD COLUMN IF NOT EXISTS rating INTEGER NOT NULL DEFAULT 5,
  ADD COLUMN IF NOT EXISTS "userName" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS comment TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "photoUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "helpfulCount" INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS "authorId" UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW();

ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews DROP CONSTRAINT IF EXISTS reviews_status_check;
ALTER TABLE public.reviews ADD CONSTRAINT reviews_status_check
  CHECK (status IN ('pending', 'approved', 'rejected'));
ALTER TABLE public.reviews DROP CONSTRAINT IF EXISTS reviews_rating_check;
ALTER TABLE public.reviews ADD CONSTRAINT reviews_rating_check
  CHECK (rating BETWEEN 1 AND 5);
ALTER TABLE public.reviews DROP CONSTRAINT IF EXISTS reviews_comment_len_check;
ALTER TABLE public.reviews ADD CONSTRAINT reviews_comment_len_check
  CHECK (char_length(comment) BETWEEN 1 AND 2000);
ALTER TABLE public.reviews DROP CONSTRAINT IF EXISTS reviews_name_len_check;
ALTER TABLE public.reviews ADD CONSTRAINT reviews_name_len_check
  CHECK (char_length("userName") BETWEEN 1 AND 80);

REVOKE ALL ON public.reviews FROM anon;
REVOKE ALL ON public.reviews FROM authenticated;
GRANT SELECT ON public.reviews TO anon;
GRANT SELECT, INSERT ON public.reviews TO authenticated;
GRANT UPDATE, DELETE ON public.reviews TO authenticated;

DROP POLICY IF EXISTS "reviews_anon_read_approved" ON public.reviews;
DROP POLICY IF EXISTS "reviews_auth_read" ON public.reviews;
DROP POLICY IF EXISTS "reviews_auth_insert" ON public.reviews;
DROP POLICY IF EXISTS "reviews_admin_update" ON public.reviews;
DROP POLICY IF EXISTS "reviews_admin_delete" ON public.reviews;

CREATE POLICY "reviews_anon_read_approved" ON public.reviews
  FOR SELECT TO anon USING (status = 'approved');

CREATE POLICY "reviews_auth_read" ON public.reviews
  FOR SELECT TO authenticated
  USING (status = 'approved'
         OR "authorId" = auth.uid()
         OR public.current_app_role() = 'admin');

CREATE POLICY "reviews_auth_insert" ON public.reviews
  FOR INSERT TO authenticated
  WITH CHECK (
    "authorId" = auth.uid()
    AND status = 'pending'
    AND char_length(comment) BETWEEN 1 AND 2000
    AND char_length("userName") BETWEEN 1 AND 80
    AND rating BETWEEN 1 AND 5
  );

CREATE POLICY "reviews_admin_update" ON public.reviews
  FOR UPDATE TO authenticated
  USING (public.current_app_role() = 'admin')
  WITH CHECK (public.current_app_role() = 'admin');

CREATE POLICY "reviews_admin_delete" ON public.reviews
  FOR DELETE TO authenticated
  USING (public.current_app_role() = 'admin');

-- -----------------------------------------------------------------------------
-- 5. Recipes/ingredients/steps: public read only, privileged writes already exist
-- -----------------------------------------------------------------------------
REVOKE INSERT, UPDATE, DELETE ON public.recipes FROM anon;
REVOKE INSERT, UPDATE, DELETE ON public.recipe_ingredients FROM anon;
REVOKE INSERT, UPDATE, DELETE ON public.recipe_steps FROM anon;
REVOKE INSERT, UPDATE, DELETE ON public.festivals FROM anon;
GRANT SELECT ON public.recipes, public.recipe_ingredients,
  public.recipe_steps, public.festivals TO anon;

-- Verify after applying:
-- SELECT tablename, policyname, permissive, roles, cmd FROM pg_policies WHERE schemaname='public';
