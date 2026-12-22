# Production Env Setup (Kami #1)

Ye website bina real env ke local/mock mode me chal sakti hai, lekin production ke liye ye values set karna zaroori hai.

## Kahan set karein
- Vercel: Project → Settings → Environment Variables
- Local: `.env.local` (gitignored)

## Required / important variables

| Variable | Kahan use hota hai | Notes |
|---|---|---|
| `VITE_SUPABASE_URL` | Frontend Supabase client | Real `https://<project>.supabase.co` URL |
| `VITE_SUPABASE_ANON_KEY` | Frontend Supabase client | Real anon/public key |
| `GEMINI_API_KEY` | `/api/gemini` server route | Secret; `VITE_` prefix mat lagana |
| `ADMIN_USER_HASH` | `/api/admin-verify` | SHA-256 hex (server-side) |
| `ADMIN_PASS_HASH` | `/api/admin-verify` | SHA-256 hex (server-side) |
| `ADMIN_PIN_HASH` | `/api/admin-verify` | SHA-256 hex (server-side) |
| `VITE_ADSENSE_CLIENT_ID` | AdSense (optional) | Sirf approval ke baad |
| `VITE_ADSENSE_SLOT_*` | AdSense slots (optional) | Sirf approval ke baad |

## Hash kaise banaye (admin)
```bash
node -e "import('crypto').then(c=>console.log(c.createHash('sha256').update(process.argv[1]).digest('hex')))" "YOUR_VALUE"
```

## Verify
```bash
pnpm check:env
STRICT_ENV=1 pnpm check:env   # production strict check
```

## Expected behavior
- Env missing: optional vars ke liye warning aa sakti hai; site local mode me chalegi.
- Placeholder/galat env: `check:env` FAIL.
- Real env: `check:env` OK.
