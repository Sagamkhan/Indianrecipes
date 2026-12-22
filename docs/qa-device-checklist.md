# Real Device / Browser QA Checklist (Kami #5)

## Automated smoke (done in this environment)
- [x] `pnpm verify:web` (build + smoke) pass
- [x] Routes checked: `/`, `/all-recipes`, `/recipe/hyderabadi-dum-biryani`, `/pantry`, `/festivals`, `/categories`, `/hi`, `/privacy-policy`, `/about`, `/contact`, `/terms-and-conditions`, `/festival/diwali-special-recipes`
- [x] No console errors / no error boundary / no 404 on those routes

## Manual real-device test (owner should do)
- [ ] Android Chrome (low-end + mid-range)
- [ ] iPhone Safari
- [ ] Desktop Chrome/Edge/Firefox
- [ ] Slow 4G / offline behavior
- [ ] Dark mode + light mode
- [ ] Hindi/English toggle
- [ ] 3D section load/fallback/toggle
- [ ] Search, recipe open, cooking mode, share, save/favorite
- [ ] Login/profile/contact/newsletter flows
- [ ] Scroll, sticky header, footer, forms, keyboard overlap
