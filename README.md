# Dreamania Code

Professional multilingual showcase website for Dreamania Code, by Khalid Wahbi.

## Languages
- French: `/`
- English: `/en/`
- Arabic (RTL): `/ar/`

The language selector preserves the current section. Form fields, accessibility labels, service choices and WhatsApp messages are localized. French option values remain stable across languages to support application-specific form preselection.

## Features
- Responsive navigation and a skippable brand entrance
- Animated application previews, with reduced-motion support
- SyndiKi and SyndiKi Pro product presentations
- Filterable portfolio and 19 service choices
- WhatsApp contact handoff (the visitor reviews and sends the message)

## Local preview
Run `python3 -m http.server 8000 --directory dist`, then open http://localhost:8000.

## Translation source
The French source is `dist/index.html`. Translation catalogs are in `translations/`.
To regenerate all pages, install Python's `lxml` package and run:

```sh
python3 scripts/build-translations.py
```

Shared behavior lives in `dist/script.js`; shared styles are in `dist/style.css`.
The generator also builds the runtime translation dictionary in `dist/i18n.js`.

## Hosting
Deploy the contents of `dist/` with a static host. Vercel configuration is included; no Node build step is required.
This GitHub repository targets https://dreamaniacode.vercel.app. Vercel is explicitly configured for a static site, overriding the previous Next.js setup. Existing Git history is preserved.

## Checks
```sh
node --check dist/script.js
node --check dist/i18n.js
python3 scripts/validate-site.py
```
