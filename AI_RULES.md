# Project development rules

This repository now contains the static, trilingual Dreamania Code website, replacing the previous Next.js application at the owner’s request.

- Keep French, English and Arabic content aligned. Arabic uses RTL.
- Edit French source in dist/index.html and translation catalogs in translations/.
- Regenerate pages with python3 scripts/build-translations.py.
- Preserve keyboard accessibility, reduced-motion support and WhatsApp form preselection.
- Run node --check dist/script.js and python3 scripts/validate-site.py before release.
- Vercel publishes dist/; no server or database is needed.
