# CLAUDE.md — NextGen Intelligence website

Marketing website for **NextGen Intelligence (Pty) Ltd**, Durban, South Africa — https://nextgenintelligence.co.za

## Scope (read first)

- This repo is **only the company website**. Do not modify, audit or investigate other NextGen products (restaurant POS backend/frontends, Proplyst, GenBridge, fleet, gym, construction apps).
- **Never deploy to production** (`npm run deploy:production`, `wrangler deploy` without `--env staging`) unless the owner explicitly approves in the current conversation.
- **Never merge to `main`** without approval — Cloudflare may auto-deploy `main`.
- Explain your plan before large changes.

## Stack

Vite + React 18 + TypeScript, Tailwind CSS, shadcn/ui (Button only), react-router (BrowserRouter; HashRouter for static previews via `VITE_HASH_ROUTER=1`). Hosted as a **Cloudflare Worker with static assets** (`wrangler.jsonc`): the Worker only runs for `/api/*` and legacy redirects; everything else is static.

## Where things live

| Path | What |
|---|---|
| `src/content/site.ts` | Company facts (email, phone, login URL, founder links, legal name), status labels |
| `src/content/solutions.ts` | **All product pages** — copy, feature lists, per-feature status, screenshots, SEO |
| `src/content/navigation.ts` | Solution groups used by menu, footer, homepage, solutions index |
| `src/content/projects.ts` | Our Work projects |
| `src/content/founder.ts` | Founder portfolio (skills, case studies) |
| `src/content/genbridge.ts` | GenBridge relationship copy and platform summaries |
| `src/content/meta.ts` | Page titles/descriptions (used at runtime and by the build's SEO step) |
| `src/pages/*` | Pages; `SolutionDetail.tsx` renders every product from `solutions.ts` |
| `src/components/site/*` | Shared UI (ProductVisual, StatusBadge, Reveal, CtaBand, Seo…) |
| `worker/` | `/api/contact` (Resend email) + 301 redirects; tests in `worker/contact.test.ts` |
| `src/lib/contact-schema.ts` | Zod schema shared by the form and the Worker |
| `scripts/seo/generate-route-html.mjs` | Post-build: per-route HTML meta + `sitemap.xml` |
| `scripts/brand/*` | Regenerates logo SVG/PNG assets (`npm run brand:build`) |
| `public/brand/` | Logos (Concept A in use; `concepts/a|b|c` are the three options) |
| `public/screens/` | Real product screenshots (demo data only) |
| `public/privacy.html`, `terms.html`, `data-deletion.html` | **Static Meta-review pages served at `/privacy`, `/terms`, `/data-deletion` — do not remove or shadow** |
| `docs/` | `REDESIGN_REPORT.md`, `CONTACT_FORM_SETUP.md`, `STAGING_DEPLOYMENT.md` |

## Must keep working

`/privacy`, `/terms`, `/data-deletion`, `/payment/success`, `/payment/cancelled` (payment-provider return URLs — exact paths), Login link → `https://app.nextgenintelligence.co.za`, and the 301s in `worker/index.ts` (`/industries`, `/how-it-works`, `/innovation`, `/solutions/property-management`, `/solutions/fleet-management`).

## Content rules

- Feature statuses: `live` | `testing` | `development` | `roadmap`. Don't promote a status without the owner's confirmation.
- **No prices** on the site (a test enforces it). Use "Request pricing" / "Book a demo".
- **Proplyst, GenBridge Fleet Governance and GenBridge Construction belong to GENBRIDGE (Pty) Ltd** — keep them labelled "GenBridge platform" (`platformOf`). Don't claim NextGen owns them.
- Uber Eats / Mr D / Xero must never be shown as Live. AI camera security is `development`; drone systems are research (`stageLabel`) — never commercial, no prices or launch dates.
- Client names allowed (text only, no logos): Muscle Factory, Midlands Builders Supply, MNJ Systems, Mirai Construction, HMH Group. Don't add others or logos without approval.
- Screenshots must be genuine and use demo data only. To add one: put a `.webp` in `public/screens/` and add it to that product's `screenshots` array (`kind: "phone" | "document" | "desktop"`, with width/height). No component changes needed.
- Founder portfolio stays at `/founder`, linked only from the About page.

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
npm run deploy:staging   # separate worker "nextgen-intelligence-site-staging" on workers.dev
npm run deploy:production      # ONLY with explicit owner approval
```

Contact form secrets: `RESEND_API_KEY` (required), `TURNSTILE_SECRET_KEY` (optional) via `npx wrangler secret put … [--env staging]`. Never commit secrets. Without the key the API returns 503 and the form shows an honest error — don't change that behaviour.
