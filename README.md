# NextGen Intelligence — Website

Marketing site for NextGen Intelligence (nextgenintelligence.co.za).

- **Stack:** Vite + React 18 + TypeScript, Tailwind CSS, shadcn/ui (Button), Cloudflare Workers (static assets + `/api/contact`).
- **Content:** `src/content/` — `site.ts` (company facts, URLs), `solutions.ts` (products + feature statuses), `projects.ts`, `founder.ts`, `meta.ts` (SEO).
- **Brand:** `public/brand/` (SVG + PNG logos, concepts in `concepts/`). Regenerate with `npm run brand:build`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server (contact API not available) |
| `npm run worker:dev` | Build + run the full site with the Worker locally (`wrangler dev`) |
| `npm run check` | Typecheck, lint, unit tests, build |
| `node e2e/site-check.cjs http://127.0.0.1:8787` | Browser QA (responsive, axe, keyboard, form) — needs Playwright |
| `npm run deploy:staging` | Deploy the separate staging worker on workers.dev (production unaffected) |
| `npm run deploy:production` | Deploy to production — **only after approval** |

## Contact form configuration

Secrets: `npx wrangler secret put RESEND_API_KEY` (required), `TURNSTILE_SECRET_KEY` (optional).
Vars in `wrangler.jsonc`: `CONTACT_TO`, `CONTACT_FROM` (must be a Resend-verified domain), optional `ALLOWED_ORIGINS`.
Build env (optional): `VITE_TURNSTILE_SITE_KEY`.

Without `RESEND_API_KEY` the endpoint returns 503 and the form shows an error with direct contact details — it never fakes success.

Docs: `docs/REDESIGN_REPORT.md`, `docs/FEATURE_STATUS_REPORT.md`, `docs/CONTACT_FORM_SETUP.md`, `docs/STAGING_DEPLOYMENT.md`, `docs/SECURITY_REVIEW.md`.
