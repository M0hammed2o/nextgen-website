# CLAUDE.md — NextGen Intelligence website

Marketing website for **NextGen Intelligence (Pty) Ltd**, Durban, South Africa — https://nextgenintelligence.co.za

## Scope (read first)

- This repo is **only the company website**. Do not modify, audit or investigate other NextGen products (restaurant POS backend/frontends, Proplyst, GenBridge, fleet, gym, construction apps).
- **Never deploy to production** (`npm run deploy:production`, `wrangler deploy` without `--env staging`) unless the owner explicitly approves in the current conversation.
- **Never merge to `main`** without approval — Vercel auto-deploys `main` to the current production site.
- **Hosting (owner decision 2026-12-11):** production today is Vercel (`main`); the redesign will move to a **free Render Static Site** (`render.yaml`, `docs/RENDER_DEPLOYMENT.md`). No paid plans. DNS stays on Vercel DNS; only the apex/`www` records change, and only with approval. Never touch `app.` (Vercel app) or `api.` (Render backend) records.
- Explain your plan before large changes.

## Stack

Vite + React 18 + TypeScript, Tailwind CSS, shadcn/ui (Button only), react-router (BrowserRouter; HashRouter for static previews via `VITE_HASH_ROUTER=1`). Hosted as a **Cloudflare Worker with static assets** (`wrangler.jsonc`): the Worker only runs for `/api/*` and legacy redirects; everything else is static.

## Where things live

| Path | What |
|---|---|
| `src/content/types.ts` | The content model (Solution, Service, LegalDoc, Status…) — read first |
| `src/content/site.ts` | Company facts, **official platform URLs** (`platformUrls`, the only place they are defined), client-login platforms, status labels |
| `src/content/catalogue/*.ts` | **All product pages** (aggregated by `solutions.ts`) — copy, per-feature status, FAQs, screenshots, SEO |
| `src/content/services.ts` | Service pages (`/services/:slug`) |
| `src/content/clients.ts` | **Central client and implementation register** — the only place client names live, with publication permissions |
| `src/content/projects.ts` | Anonymised projects, proposals and demonstrations (never client names) |
| `src/content/industryPages.ts` | `/industries/:slug` pages |
| `src/content/legal/*.ts` | Legal documents — rendered by React **and** as static no-JS HTML at build time (single source of truth) |
| `src/content/navigation.ts` | Mega-menu groups, services order, company links |
| `src/content/company.ts`, `faqs.ts`, `illustrations.ts` | Methodology, capabilities, industries, research areas, general FAQs, illustration data |
| `src/content/redirects.ts` | Legacy 301s — shared by the Worker, the SPA and a test that checks `wrangler.jsonc` |
| `src/content/register.ts`, `discoverability.ts` | Generate `docs/CAPABILITY_REGISTER.md`, `docs/CLIENT_REGISTER.md`, `docs/BUSINESS_AGENT_KNOWLEDGE.md` (`npm run register`) and `dist/llms.txt` |
| `scripts/seo/generate.ts` | Post-build (via `scripts/run-ts.mjs`): per-route HTML + JSON-LD, static legal pages, sitemap, `llms.txt`; `--env=staging` = noindex everywhere; `--env=production` refuses draft legal docs |
| `worker/` | `/api/contact` (Resend) + 301 redirects |
| `src/lib/contact-schema.ts` | Zod schema shared by the form and the Worker (topics, industries) |
| `e2e/site-check.cjs` | Browser QA (routes from the built sitemap) |
| `docs/` | `WEBSITE_GUIDE.md` (start here), registers, `LEGAL_REVIEW.md`, `PUBLIC_SOURCES.md`, contact and staging guides |

## Must keep working

`/privacy`, `/terms`, `/data-deletion` (static no-JS HTML generated from `src/content/legal`), `/payment/success`, `/payment/cancelled` (payment-provider return URLs — exact paths), Login → `https://app.nextgenintelligence.co.za`, and the 301s in `src/content/redirects.ts`.

## Content rules

- Statuses: `live` | `testing` | `development` | `roadmap` | `research`. Never promote without evidence or the owner's written confirmation. `docs/CAPABILITY_REGISTER.md` must stay current (a test checks it).
- **No prices** on the site (a test checks every route).
- **Proplyst, GenBridge Fleet Governance and GenBridge Construction belong to GENBRIDGE (Pty) Ltd** — keep `platformOf`. Don't claim NextGen owns them.
- Uber Eats / Mr D / Xero / voice ordering never Live. Facial recognition, ANPR and watchlists stay `research`. Drone systems are research — never commercial, no prices or launch dates, never "deployed" at clients.
- **Client names come only from `src/content/clients.ts`** (owner-provided 2026-12-09). Text names only; logos, screenshots and case studies need the matching permission set to `approved`. Never name privately operated gyms or Proplyst users.
- Screenshots must be genuine and use demo data only.
- Revised legal documents are drafts (`approval: "draft"`); production builds refuse to run until the owner approves them.
- Founder portfolio at `/founder` (linked from About and the footer). Academic wording: "Studying BCIS Application Development" until the owner confirms completion.

## Design system

Charcoal `#202426`, emerald `#10B981` (buttons/accents; text on light uses emerald-ink `#047857`), warm off-white `#F7F8F6`, muted `#A7B0AC` (dark backgrounds only; on light use `#59625F`). Geist + Geist Mono (self-hosted via @fontsource). Tokens in `src/index.css` + `tailwind.config.ts`. Keep it restrained: no gradients/glows, subtle `Reveal` animations only, respect reduced motion, AA contrast, 44px touch targets.

## Commands

```bash
npm ci
npm run dev              # Vite dev server (no /api)
npm run worker:dev       # build + full site with the Worker on http://127.0.0.1:8787
npm run check            # typecheck + lint + unit tests + build  — must pass before any commit
node e2e/site-check.cjs http://127.0.0.1:8787   # browser QA (Playwright + axe); needs Playwright installed
npm run build:preview-static   # hash-routed static build in dist-static/
npm run preview:render   # local emulation of the Render static site (after npm run build:render)
npm run deploy:staging   # noindex build + separate worker "nextgen-intelligence-site-staging" on workers.dev
npm run register         # regenerate the capability/client registers and Business Agent knowledge doc
npm run deploy:production      # ONLY with explicit owner approval
```

Contact form: **deferred** — the page shows direct email/phone until the build sets `VITE_CONTACT_ENABLED=1` (static hosting has no `/api/contact`). Contact form secrets: `RESEND_API_KEY` (required), `TURNSTILE_SECRET_KEY` (optional) via `npx wrangler secret put … [--env staging]`. Never commit secrets. Without the key the API returns 503 and the form shows an honest error — don't change that behaviour.
