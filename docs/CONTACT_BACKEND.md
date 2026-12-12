# Activating the contact form on a static host (Render)

Status 2026-12-12: **deferred by the owner.** The live build shows direct email and telephone buttons and never offers the form, so it cannot report a false success. Nothing below has been configured or purchased.

## Why a separate endpoint is needed

Render Static Sites serve files only; they cannot run `/api/contact`. The form must post to a small server-side endpoint that holds the email-provider key. **The key never goes into frontend code**: anything in the browser bundle (including any `VITE_*` variable) is public.

## What already exists

- `worker/contact.ts` — the complete handler: shared Zod validation, JSON-only, 16 KB limit, origin check, per-IP rate limiting, honeypot and minimum fill time, optional Cloudflare Turnstile, Resend delivery with reply-to set to the visitor, honest `503 not_configured` / `502 delivery_failed`, enquiry email including the referral category ("Arrived via").
- Two ready wrappers around that handler: `worker/index.ts` (Cloudflare Worker) and `api/contact.ts` (Vercel Edge Function).
- The form (`src/pages/Contact.tsx`) posts to `VITE_CONTACT_ENDPOINT` if set, otherwise same-origin `/api/contact`, and only shows success on a confirmed HTTP 200.

## Recommended option (no cost): reuse the Cloudflare Worker handler as a standalone endpoint

1. Create a free Cloudflare account if needed; `npx wrangler login`.
2. Deploy only the contact endpoint as its own worker (e.g. `contact.nextgenintelligence.co.za` via a CNAME added in Vercel DNS, or its `*.workers.dev` URL). Free Workers plan: 100,000 requests/day.
3. Store secrets with `npx wrangler secret put RESEND_API_KEY` (and optionally `TURNSTILE_SECRET_KEY`). Never commit them.
4. Set `ALLOWED_ORIGINS=https://nextgenintelligence.co.za,https://www.nextgenintelligence.co.za` (plus the Render staging URL while testing).
5. **Add CORS to the handler before activation** (a small change, to be made and tested at activation time): answer `OPTIONS` preflight requests from allowed origins with `Access-Control-Allow-Origin: <origin>`, `Access-Control-Allow-Methods: POST`, `Access-Control-Allow-Headers: content-type`, `Vary: Origin`, and add `Access-Control-Allow-Origin` to every response for allowed origins. Requests from other origins stay rejected (the existing origin check).
6. Website build: set `VITE_CONTACT_ENDPOINT=https://contact.nextgenintelligence.co.za/api/contact` and `VITE_CONTACT_ENABLED=1` in Render's environment variables.
7. Update the Content-Security-Policy `connect-src` in `src/content/render-config.ts` to include the endpoint origin, run `npm run register`, rebuild.
8. Test: one invalid submission (field errors), one valid submission (HTTP 200 and the email arrives at info@nextgenintelligence.co.za, not in spam, reply-to correct), one from a disallowed origin (403), and rapid repeats (429).

Alternatives:
- **Vercel Edge Function** (`api/contact.ts` already exists): technically ready, but Vercel's Hobby plan is limited to personal/non-commercial use, which the owner does not want to pay to change.
- **An endpoint on the existing Render backend** (`api.nextgenintelligence.co.za`): possible, but it modifies the restaurant platform's backend, which is out of scope for this website project and needs its own approval and testing.
- **Migadu SMTP** instead of Resend: possible from a Node endpoint, but it shares the mailbox's daily sending limit and requires storing a mailbox password server-side (see `docs/OWNER_ACTIONS.md` §C).

## Email provider (when you are ready)

Resend free tier (3,000/month, 100/day) remains the recommendation. Add its `send` subdomain and DKIM records in **Vercel DNS** without changing the root Migadu MX, SPF or DMARC records (`docs/CONTACT_FORM_SETUP.md`).
