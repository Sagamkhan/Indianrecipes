# AdSense Setup (Kami #2)

AdSense code side ready hai. Live tab hoga jab Google approval + real IDs milenge.

## Abhi code me kya ready hai
- `AdSlot` sirf tabhi ad dikhata hai jab real `ca-pub-...` + slot ID configured ho.
- Real config na ho to koi fake "Advertisement" placeholder nahi dikhta.
- Native Android app me AdSense intentionally off hai.

## Live karne ke steps
1. Google AdSense account approve karao.
2. `public/ads.txt` me real publisher ID daalo:
   `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`
3. Production env me set karo:
   - `VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX`
   - `VITE_ADSENSE_SLOT_HEADER=...`
   - `VITE_ADSENSE_SLOT_BELOW_CONTENT=...`
   - `VITE_ADSENSE_SLOT_FOOTER=...`
   - `VITE_ADSENSE_SLOT_SIDEBAR=...`
4. `pnpm check:env` aur `pnpm build` chalao.
5. Deploy ke baad AdSense site review/verification complete karo.

## Important
- Bina approval/real IDs ke ads load nahi honge — ye intentional hai.
- Policy pages (privacy/terms) ko AdSense enable hone par update/review karna.
