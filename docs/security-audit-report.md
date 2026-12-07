# Zaayka security audit report

Reviewed: 7 December 2026. Scope: repository, git history, build output, Vercel headers, Vite client bundle, Supabase usage, React components, API functions.

No system is mathematically "unhackable". This report lists practical defense-in-depth controls and the account-level steps the owner must still perform.

## 1. Secrets, env and repo hygiene
- `git ls-files` and full git history scanned: **no `.env`, `.pem`, `.key`, service-account JSON, or credential file committed**. Only `.env.example` is tracked and it contains placeholders only.
- `.gitignore` covers `.env`, `.env.local`, `.env.*.local`, `*.env`, `node_modules`, `dist`, plus `*.pem`, `*.key`, `*.p12`, `*service-account*.json`, `*-credentials*.json`.
- `VITE_*` usage audited. `VITE_GEMINI_API_KEY` was removed from all browser code; translation/article generation now calls `/api/gemini`, which reads server-only `GEMINI_API_KEY`.
- Remaining `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` are intentionally public client configuration. An anon key is safe only with RLS enabled (see section 2). Service-role keys must never enter `VITE_*`.
- Admin credentials are verified server-side by `/api/admin-verify` using `ADMIN_*_HASH` Vercel env vars; no hashes or plaintext hints remain in client code.

## 2. Firebase / Supabase data access
- No Firebase SDK, `firebase.json`, `firestore.rules`, `storage.rules`, or Realtime Database config exists in this repository. The application uses **Supabase**. Firebase Console rules must be checked manually if a separate Firebase project is used.
- `supabase/schema.sql` enables RLS on all tables but exposed public `profiles` (emails, names) and all `admin_settings`. Hardening added in `supabase/rls-hardening.sql`:
  - public profile data limited to a `public_author_profiles` view (id, name, avatar, bio for chef/admin only);
  - users can read/update only their own profile and cannot escalate the `role` column (`current_app_role()` SECURITY DEFINER helper);
  - admin settings readable only by admins; limited public announcement view;
  - `login_history` is read-only to client roles;
  - `reviews` table with validated rating/comment/name length, `status` check, anon read limited to `status='approved'`, authenticated insert forced to `status='pending'`, admin-only update/delete.
- `supabase/storage-policies.sql` limits uploads to `review-photos/<auth.uid()>/...`, validates mimetype and size, and allows public read only for review/recipe imagery. Apply both SQL files in Supabase SQL editor.

## 3. XSS, injection and information disclosure
- `dangerouslySetInnerHTML`, `eval`, `new Function`, `document.write` — none found.
- The only dynamic `innerHTML` was GA4 inline script injection in `analyticsTracker.js`; it now validates `G-XXXXXXXX` with `/^G-[A-Z0-9]+$/` and writes via `textContent`.
- User-submitted review content is rendered by React as text (`{review.comment}`), never as HTML.
- JSON-LD is emitted with `JSON.stringify`; no user-controlled raw markup is interpolated into structured data.
- Server endpoints return generic errors (`Method not allowed`, `Too many requests`, `Upstream service unavailable`) and never return stack traces, env values, or database structure.
- Production build has no sourcemaps enabled and no debug statements exposing secrets.

## 4. Headers and hosting
- Vercel (`vercel.json`) and Netlify-style `public/_headers` both set: `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`, `X-XSS-Protection: 1; mode=block`, `Cross-Origin-Resource-Policy: same-site`, `Upgrade-Insecure-Requests: 1`.
- CSP: `default-src 'self'`; scripts self + inline (needed for existing JSON-LD/GA4) + ads/GTM/Webot; styles self + inline + Google Fonts; images self/data/blob/https; `connect-src 'self' https: wss:` kept broad to avoid breaking translation fallbacks, custom Supabase URLs and analytics; `frame-ancestors 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`.
- **CSP caveat to test on staging/live:** if you tighten `connect-src` or remove `'unsafe-inline'`, verify recipe timers, GA4, AdSense, Google Fonts, Supabase, and the free-translation fallback endpoints still work.

## 5. Owner account actions (must be done outside this repo)
1. Rotate the previously exposed GitHub PAT, remove it from `git remote` URL, and re-auth with `gh auth login` or a scoped credential helper. Enable 2FA on GitHub.
2. Set Vercel env vars: `GEMINI_API_KEY`, `ADMIN_USER_HASH`, `ADMIN_PASS_HASH`, `ADMIN_PIN_HASH` (no `VITE_` prefix). Enable Vercel 2FA.
3. Apply `supabase/rls-hardening.sql` and `supabase/storage-policies.sql` in the Supabase dashboard, then verify with `SELECT * FROM pg_policies WHERE schemaname='public'` and test as anon/authenticated/admin.
4. Confirm Supabase RLS is enabled on every table; never place `service_role` keys in client code or Vite env.
5. Enable 2FA on Cloudflare (if used), Firebase (if a separate project exists), and the domain registrar; review DNS and CDN settings.
6. Rotate the Gemini key if it was ever committed or placed in a `VITE_*` variable.
7. Never share passwords/tokens in chat, tickets, or screenshots.
