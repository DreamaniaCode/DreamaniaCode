# Dreamania Code

Run npm run build with Node 22+ to generate and check the static pages. Edit scripts/build.mjs, translations/*.json, dist/style.css and dist/script.js. The Python commands remain compatibility wrappers.
Serve dist at the root of an HTTP server for a static preview. For the /api/quote function use Vercel development or a preview deployment.

## Configuration

- SITE_URL defaults to https://dreamania-code.vercel.app. Rebuild after changing the production origin.
- BOOKING_URL must be the public Google Calendar appointment link. Without it the site offers an email request. Set up 30-minute Google Meet sessions on mr.khalid.wahbi@gmail.com, daily 10:00–20:00 Africa/Casablanca with busy-time checks. Verify visibility, then rebuild.
- Set RESEND_API_KEY and QUOTE_FROM (verified sender) privately in Vercel. Without these the quote endpoint returns 503. The destination is catalog item 169. Keep it identical in each language. No database is used.
- The in-memory abuse limit applies per running instance. Configure a shared rate limit at the edge for production traffic.

## Release checks

Run node scripts/test-quote.cjs (mock email). Verify delivery, failure recovery, WhatsApp, booking, links, translated pages and keyboard controls on preview. Check mobile performance before promoting. Retain the previous deployment for rollback.
OpenWAv2 is an external fork. Its repository link is provided as a reference only.
