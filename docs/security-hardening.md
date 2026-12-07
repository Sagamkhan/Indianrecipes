# Zaayka security hardening notes

Last reviewed: 7 December 2026

## What was changed

1. **Admin credentials are no longer shipped to the browser.** The old code
   contained SHA-256 hashes plus plaintext hints for the default admin username,
   password and PIN. Those values were readable in the public JavaScript bundle
   and in `.env.example`. They were removed. Verification now happens on the
   server at `POST /api/admin-verify`.
2. `/api/admin-verify` reads `ADMIN_USER_HASH`, `ADMIN_PASS_HASH` and
   `ADMIN_PIN_HASH` from **Vercel server environment variables** (no `VITE_`
   prefix), uses constant-time comparison, and has a basic in-memory throttle.
3. The admin UI hint "default PIN 786420" was removed.
4. The Gemini API key is no longer read from `VITE_GEMINI_API_KEY` in browser code.
   All translation/article generation goes through `/api/gemini`, which reads
   `GEMINI_API_KEY` from Vercel server environment variables.
4. The local git remote had a GitHub personal access token embedded in its URL.
   Restore a token-free remote and authenticate with a properly scoped token:

   ```bash
   git remote set-url origin https://github.com/Sagamkhan/Indianrecipes.git
   gh auth login            # or configure a credential helper with repo:write scope
   git push --dry-run origin HEAD
   ```

   **Rotate the old token in GitHub settings** — it has been exposed in local
   git configuration and must be considered compromised.

5. Security headers were hardened: `unsafe-eval` removed from CSP, microphone
   access disabled, `X-XSS-Protection`, `Cross-Origin-Resource-Policy` and
   `Upgrade-Insecure-Requests` added (Vercel `vercel.json` and `public/_headers`).

## Required setup before admin login works on Vercel

Generate three SHA-256 hex digests locally (replace the sample values):

```bash
node -e "const c=require('crypto');console.log(c.createHash('sha256').update(process.argv[1]).digest('hex'))" 'your-admin-username'
node -e "const c=require('crypto');console.log(c.createHash('sha256').update(process.argv[1]).digest('hex'))" 'a-long-random-password'
node -e "const c=require('crypto');console.log(c.createHash('sha256').update(process.argv[1]).digest('hex'))" 'a-6-digit-pin'
```

In **Vercel → Project → Settings → Environment Variables**, add for Production
(and Preview if needed):

- `ADMIN_USER_HASH`
- `ADMIN_PASS_HASH`
- `ADMIN_PIN_HASH`

Redeploy. The admin gate will then verify against these server-side values.
Local `vite dev` does not run Vercel functions; use `vercel dev` to test admin
login locally, or point `ADMIN_VERIFY_URL` at a deployed endpoint.

## Honest limitations

- **Nothing on the web is absolutely unhackable.** Browser-side lockout timers and
  session tokens in `adminAuth.js` are UX features only; a determined attacker can
  bypass client-side checks. The server endpoint now enforces the real credential
  check and a basic rate limit, but serverless instances are ephemeral, so the
  in-memory throttle is per-instance, not global.
- For stronger protection, replace the custom gate with **Supabase Auth / Firebase
  Auth** and enforce admin rights with database RLS or server middleware.
- Any `VITE_*` variable is public in the browser bundle. Keep Gemini, database
  service-role keys, and admin secrets out of `VITE_*`.
- The Google Gemini key is used by `/api/gemini` only. Set `GEMINI_API_KEY` in
  Vercel (no `VITE_` prefix). If a Gemini key was ever placed in `VITE_*` or
  committed, rotate it in Google AI Studio.
- Supabase RLS hardening SQL lives in `supabase/rls-hardening.sql` and storage
  rules in `supabase/storage.rules`; apply them in the Supabase dashboard.
- Analytics/GA4 id injection is validated against `^G-[A-Z0-9]+$` and written with
  `textContent`, not `innerHTML`.
- Supabase anon keys are designed to be public, but tables must have RLS enabled;
  never expose a `service_role` key in client code.
- Keep `dist/`, `.env` and credential files gitignored (already configured).
