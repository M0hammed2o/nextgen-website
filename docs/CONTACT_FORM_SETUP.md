# Contact form — setup checklist

**Status: code complete and tested; email delivery NOT yet operational.** It becomes operational only after the steps below and a real end-to-end test (step 6) delivers a message to the inbox.

## How it works

Browser form → `POST /api/contact` (Cloudflare Worker) → validation (shared Zod schema), same-origin check, JSON-only with a 16 KB cap, per-IP rate limit (5/min, Workers Rate Limiting binding), honeypot + minimum fill time, optional Cloudflare Turnstile → Resend API (10 s timeout) → `info@nextgenintelligence.co.za`, with reply-to set to the visitor. Missing config → 503 `not_configured`; provider error or timeout → 502 `delivery_failed`. The form shows success **only** on a confirmed 200.

## What you need to provide or do

1. **Resend account** — sign up at resend.com (free tier is enough for enquiries).
2. **Verify the sending domain** in Resend → Domains → Add `nextgenintelligence.co.za` (choose a region). Add the records Resend shows, in Cloudflare DNS (the zone serving the site):
   - `MX` **send** → value from Resend, priority 10
   - `TXT` **send** → SPF value from Resend (`v=spf1 include:… ~all`)
   - `TXT` **resend._domainkey** → DKIM value from Resend
   - Set all three to **DNS only** (grey cloud). Copy exact values from Resend — they are region-specific.
   - These live on the `send` subdomain and DKIM selector, so your existing inbox MX/SPF records for `info@` are **not** changed. Do **not** enable Resend "Receiving" on the root domain.
   - Recommended if you have none yet: `TXT` **_dmarc** → `v=DMARC1; p=none; rua=mailto:info@nextgenintelligence.co.za`
3. **API key** — Resend → API Keys → create a key with *Sending access* restricted to that domain.
4. **Store it as a secret** (never in git):
   - Staging: `npx wrangler secret put RESEND_API_KEY --env staging`
   - Production (only when approved): `npx wrangler secret put RESEND_API_KEY`
5. **Optional — Turnstile** (extra spam protection): Cloudflare dashboard → Turnstile → add a widget for your domains (include the staging `*.workers.dev` host). Then `npx wrangler secret put TURNSTILE_SECRET_KEY --env staging` and build with `VITE_TURNSTILE_SITE_KEY=<site key> npm run deploy:staging`. The site's CSP already allows Turnstile.
6. **End-to-end test (required before calling it operational):** `npm run deploy:staging`, then `node scripts/smoke-contact.mjs https://nextgen-intelligence-site-staging.<your-subdomain>.workers.dev`. Then submit the real form in a browser. Confirm both emails **arrive at info@ and are not in spam**, and that "Reply" goes to the visitor's address. Check logs with `npx wrangler tail --env staging`.

## Config reference (`wrangler.jsonc`)

`CONTACT_TO` (comma-separated inboxes), `CONTACT_FROM` (must use the verified domain), `ALLOWED_ORIGINS` (optional extra origins), secret `RESEND_API_KEY`, optional secret `TURNSTILE_SECRET_KEY`. Staging has its own copies under `env.staging`.

## Known limits

The Workers rate limit is per Cloudflare location and approximate (by design). Turnstile adds a stronger bot check if spam appears.

## Addendum 2026-12-10 — hosting and DNS reality

- **Production is on Vercel and DNS is on Vercel DNS** (not Cloudflare). Add the Resend records in **Vercel → Domains → nextgenintelligence.co.za → DNS records**, not in Cloudflare.
- Add only Resend's records on the `send` subdomain and the `resend._domainkey` DKIM record. **Do not change the root MX records** (`aspmx1/aspmx2.migadu.com`) or the root SPF used by Migadu. If you add DMARC and a `_dmarc` record already exists, edit it carefully rather than adding a second one.
- On Vercel the form posts to `api/contact.ts` (an Edge Function using the same handler as the Worker). Set **Vercel → Project → Settings → Environment Variables**: `RESEND_API_KEY` (Preview first, Production only after approval), optionally `CONTACT_FROM`, `CONTACT_TO`, `TURNSTILE_SECRET_KEY`. Never paste the key into chat, code or commits.
- Rate limiting on Vercel uses the in-memory fallback (per instance) rather than the Cloudflare binding; enable Turnstile if spam appears.
- Status 2026-12-10: no Resend key exists in any environment; the endpoint returns 503 `not_configured` and the form shows an honest error (verified in browser QA). No test enquiry has been sent.
