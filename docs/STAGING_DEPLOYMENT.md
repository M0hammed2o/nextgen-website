# Staging deployment & GitHub connection

Production is untouched: nothing has been pushed or deployed.

## 1. Get the branch into GitHub (pick one)

**A — From your computer (works now)**
```bash
cd path/to/nextgen-website            # your clone of M0hammed2o/nextgen-website
git fetch /path/to/nextgen-website-redesign.bundle redesign/2026-brand:redesign/2026-brand
git checkout redesign/2026-brand
git log --oneline -5                  # should show the redesign commits on top of c9244f0
git push -u origin redesign/2026-brand
```
Do **not** merge into `main` yet. If Cloudflare Workers Builds is connected to the repo, a push to `main` may deploy production automatically.

**B — Let Claude push directly:** start a new Claude session with **M0hammed2o/nextgen-website** selected as a repository source (and reconnect GitHub in Claude's settings if prompted). This session can't push because the repo wasn't attached when it started.

## 2. Deploy staging (separate worker; production unaffected)

```bash
npm ci
npx wrangler login                      # your Cloudflare account
npx wrangler secret put RESEND_API_KEY --env staging   # after CONTACT_FORM_SETUP.md steps 1–3
npm run deploy:staging                  # noindex staging build (robots Disallow, meta noindex, X-Robots-Tag) + deploys worker "nextgen-intelligence-site-staging"
```
Wrangler prints the staging URL (`https://nextgen-intelligence-site-staging.<subdomain>.workers.dev`). It has its own secrets and rate-limit namespace, and no custom domain.

## 3. Verify staging

```bash
npm run check                           # typecheck, lint, unit tests, build
node e2e/site-check.cjs https://nextgen-intelligence-site-staging.<subdomain>.workers.dev
node scripts/smoke-contact.mjs https://nextgen-intelligence-site-staging.<subdomain>.workers.dev
```
Manually check `/payment/success` and `/payment/cancelled` (the backend's `PAYMENT_RETURN_URL` / `PAYMENT_CANCEL_URL` point to these exact paths), plus `/privacy`, `/terms` and `/data-deletion` (static no-JS pages generated from `src/content/legal`).

## 4. Production (only after your explicit approval)

```bash
npx wrangler secret put RESEND_API_KEY
npm run deploy:production
```
`deploy:production` refuses to build while any legal document in `src/content/legal/` is still a draft — approve them first (see `docs/LEGAL_REVIEW.md`). Then repeat step 3 against https://nextgenintelligence.co.za. Rollback: `npx wrangler rollback` (or redeploy `main`).

## Addendum 2026-12-10 — two staging options

1. **Vercel preview (already happening):** every push to a non-`main` branch creates a Vercel preview deployment, protected by Vercel Authentication. With `vercel.json` the redesign builds with `npm run build:vercel`, which treats previews as staging (noindex) and production as production (legal-approval guard). To let automated QA reach a protected preview, create a *Protection Bypass for Automation* secret in Vercel and share it with the QA run via an environment variable (never commit it).
2. **Cloudflare staging worker:** `npx wrangler login` (owner) then `npm run deploy:staging` — a separate `*.workers.dev` worker that never touches production. Note that a `workers.dev` URL is public (noindex only) unless Cloudflare Access is added.

Production deploys happen when `main` changes on GitHub (Vercel). Merging the redesign into `main` requires the owner's approval; a production build refuses to run while legal documents are drafts, so the Vercel production deployment would fail safely and the current site would stay live.
