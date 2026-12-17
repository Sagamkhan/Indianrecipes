-- =============================================================================
-- Zaayka — Supabase Storage least-privilege policies (apply in Supabase SQL editor)
-- Buckets used by the app: review-photos, recipe-images (create in Storage first).
-- =============================================================================

INSERT INTO storage.buckets (id, name, public)
VALUES ('review-photos', 'review-photos', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
VALUES ('recipe-images', 'recipe-images', true)
ON CONFLICT (id) DO NOTHING;

-- Public read for approved review photos and recipe imagery.
DROP POLICY IF EXISTS "review_photos_public_read" ON storage.objects;
CREATE POLICY "review_photos_public_read" ON storage.objects
  FOR SELECT USING (bucket_id = 'review-photos');

DROP POLICY IF EXISTS "recipe_images_public_read" ON storage.objects;
CREATE POLICY "recipe_images_public_read" ON storage.objects
  FOR SELECT USING (bucket_id = 'recipe-images');

-- Only the signed-in user may upload a photo into their own folder.
-- Path convention: review-photos/<auth.uid()>/<random-name>.<ext>
DROP POLICY IF EXISTS "review_photos_owner_upload" ON storage.objects;
CREATE POLICY "review_photos_owner_upload" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'review-photos'
    AND (storage.foldername(name))[1] = auth.uid()::text
    AND (metadata ->> 'mimetype') IN ('image/jpeg', 'image/png', 'image/webp')
    AND COALESCE((metadata ->> 'size')::bigint, 0) BETWEEN 1 AND 5242880
  );

-- Users may remove only their own photos; admins may remove any.
DROP POLICY IF EXISTS "review_photos_owner_delete" ON storage.objects;
CREATE POLICY "review_photos_owner_delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'review-photos'
    AND ((storage.foldername(name))[1] = auth.uid()::text
         OR (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin')
  );

-- No public uploads, no anon writes anywhere.
REVOKE ALL ON storage.objects FROM anon;
GRANT SELECT ON storage.objects TO anon;
GRANT SELECT, INSERT, DELETE ON storage.objects TO authenticated;

-- Admins/managers may curate recipe images via dashboard/service role only.
-- Never expose service_role key to client code.
