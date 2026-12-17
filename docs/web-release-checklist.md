# Zaayka Web Release Checklist

Use this before every production deploy. **Never deploy to production without owner approval.**

## Release order (must follow)
1. `pnpm check:env` — env/config sanity (no placeholders; production uses real env values)
2. `pnpm test` — all repo checks pass
3. `pnpm build` — production build + prerender pass
4. `pnpm smoke:web` — key routes load with no console/error-boundary/404
5. **Staging check** — deploy preview/staging and manually verify key flows
6. **Owner approval** — only after approval
7. **Production deploy** — deploy approved commit only
8. **Live check** — smoke test production URL + critical pages

## 1. Config / env
- [ ] `pnpm check:env` passes (or warnings understood)
- [ ] Real production env values set: `GEMINI_API_KEY` (if AI used), `VITE_ADSENSE_CLIENT_ID` + slots (only after approval), `VITE_ERROR_REPORT_URL` (optional)
- [ ] No secrets in repo / no `VITE_` secret leakage
- [ ] Supabase is removed; do not add fake backend config

## 2. Automated checks
- [ ] `pnpm test` passes (no failures)
- [ ] `pnpm build` passes
- [ ] `pnpm smoke:web` passes (home, recipe, pantry, festivals, categories, Hindi, privacy, about, contact, terms, festival detail)
- [ ] No console errors on home / recipe / festival pages

## 3. Content / SEO
- [ ] New recipes have image, alt, timing, ingredients, steps, Hindi fields
- [ ] `pnpm check:hindi` passes
- [ ] Recipe JSON-LD valid (`validate-recipe-jsonld` passes)
- [ ] Canonical/hreflang/sitemap updated by build
- [ ] OG image/title/description checked for changed pages
- [ ] `pnpm check:seo` passes

## 4. UX / accessibility
- [ ] Mobile (360px) and desktop smoke test
- [ ] Hindi/English toggle works
- [ ] Skip-to-content, focus, buttons/links labels OK
- [ ] 3D section loads or falls back gracefully on low-end devices
- [ ] Offline fallback works (`/offline.html` when added) and no private data cached

## 5. Legal / trust / analytics
- [ ] Privacy/terms/contact match actual data practices
- [ ] Cookie/analytics behavior matches policy (tracking only after consent)
- [ ] No fake ads/placeholders labeled as ads
- [ ] No PII in analytics events

## 6. Staging / deploy / live
- [ ] Commit pushed to `main`
- [ ] Staging/preview deploy checked
- [ ] **Owner approval received**
- [ ] Production deploy green
- [ ] Live smoke test: `/`, `/recipe/hyderabadi-dum-biryani`, `/hi`, `/festivals`, `/privacy-policy`
- [ ] Check Search Console / analytics after deploy

## Rollback (simple)
1. **Stop:** do not push more fixes to production blindly.
2. **Identify bad commit:** note the deployed commit SHA and last known good SHA (`git log --oneline -5`).
3. **Revert on Git:** `git revert <bad-commit-sha>` (preferred) or redeploy previous good commit from hosting dashboard.
4. **Rebuild/check:** run `pnpm check:env && pnpm test && pnpm build && pnpm smoke:web`.
5. **Deploy previous good version** (with owner approval).
6. **Live verify:** open home, one recipe page, Hindi page, festivals, privacy policy.
7. **Post-mortem:** capture root cause, add/strengthen a check so it cannot happen again.
