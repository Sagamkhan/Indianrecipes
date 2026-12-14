# Zaayka Web Release Checklist

Use this before every production deploy.

## 1. Config / env
- [ ] `pnpm check:env` passes (or warnings understood)
- [ ] Real `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` set in production
- [ ] `GEMINI_API_KEY` set on server if AI features are used
- [ ] AdSense client/slot IDs set only after approval

## 2. Quality checks
- [ ] `pnpm test` passes (no failures; warnings reviewed)
- [ ] `pnpm build` passes
- [ ] `pnpm smoke:web` passes on key routes (home, recipe, pantry, festivals, categories, Hindi, privacy)
- [ ] No console errors on home / recipe / festival pages

## 3. Content / SEO
- [ ] New recipes have image, alt, timing, ingredients, steps, Hindi fields
- [ ] Recipe JSON-LD valid (`validate-recipe-jsonld` passes)
- [ ] Canonical/hreflang/sitemap updated by build
- [ ] OG image/title/description checked for changed pages

## 4. UX / accessibility
- [ ] Mobile (360px) and desktop smoke test
- [ ] Hindi/English toggle works
- [ ] Skip-to-content, focus, buttons/links labels OK
- [ ] 3D section loads or falls back gracefully on low-end devices

## 5. Legal / trust
- [ ] Privacy/terms/contact match actual data practices
- [ ] Cookie/analytics behavior matches policy
- [ ] No fake ads/placeholders labeled as ads

## 6. Deploy
- [ ] Commit pushed to `main`
- [ ] Production deploy green
- [ ] Smoke test production URL
- [ ] Check Search Console / analytics after deploy
