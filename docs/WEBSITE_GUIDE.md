# NextGen Intelligence website — architecture and operating guide

Branch `redesign/2026-enterprise` (child of `redesign/2026-brand`). This guide is the starting point for anyone maintaining the site.

> **Hosting note (verified 2026-12-10):** production `nextgenintelligence.co.za` is served by **Vercel** from GitHub `main`, with DNS on Vercel DNS — not Cloudflare. The redesign deploys on either: `vercel.json` + `api/contact.ts` (Vercel) or `wrangler.jsonc` + `worker/` (Cloudflare staging worker). The only production change made so far is the Business Hub verification tag (`main` = `2c023a6`). See `docs/AI_DISCOVERABILITY.md` and `docs/PRODUCTION_READINESS.md`.

## 1. Architecture

- **Stack (unchanged):** Vite + React 18 + TypeScript, Tailwind CSS, React Router, Cloudflare Worker with static assets, Resend for contact email, Vitest, Playwright + axe.
- **Content-driven:** every page renders plain data from `src/content/`. Components never hold product facts, client names or URLs.
- **Build:** `vite build` + `vite build --ssr src/entry-server.tsx` (full-content prerendering) → `scripts/seo/generate.ts` (run through `scripts/run-ts.mjs`, which bundles it with esbuild) writes:
  - `dist/<route>.html` for every route, with its own title, description, canonical, Open Graph and JSON-LD (Organization, BreadcrumbList, Service, FAQPage);
  - static, no-JavaScript HTML for the six legal documents;
  - `sitemap.xml` and `llms.txt`;
  - for `--env=staging`: `robots.txt` set to `Disallow: /`, `noindex` meta on every page and an `X-Robots-Tag` header;
  - for `--env=production`: the build **refuses** to run while any legal document is still `draft`.
- **Worker:** runs only for `/api/*` and the legacy redirects listed in `src/content/redirects.ts`. Everything else is served as static files, so there are no extra running costs.

## 2. Pages

| Area | Routes |
|---|---|
| Home | `/` |
| Solutions (19) | `/solutions`, `/solutions/:slug` — grouped as Hospitality and retail, Property and infrastructure, Construction and industrial, Fleet and workforce, AI and security |
| Services (5) | `/services`, `/services/:slug` — custom software, technology consulting, systems integration, AI development, cybersecurity consulting |
| Industries (7) | `/industries/:slug` — construction, industrial, inventory-manufacturing, fleet, fitness, property, custom-software |
| Company | `/about`, `/our-work`, `/research`, `/partnerships`, `/genbridge`, `/trust`, `/faq`, `/support`, `/pricing`, `/contact`, `/founder` (linked only from About) |
| Legal (static + React) | `/terms`, `/privacy`, `/data-deletion`, `/cookies`, `/acceptable-use`, `/responsible-ai` |
| Payment returns (noindex) | `/payment/success`, `/payment/cancelled` |

**Redirects (301, Worker plus SPA fallback):**

| From | To |
|---|---|
| `/industries` | `/solutions` |
| `/innovation` | `/research` (changed: it previously went to `/solutions/drone-systems`) |
| `/how-it-works` | `/about#approach` |
| `/solutions/property-management` | `/solutions/proplyst` |
| `/solutions/fleet-management` | `/solutions/fleet-governance` |
| `/solutions/custom-software` | `/services/custom-software-development` (new: custom software moved to Services) |

**Canonical-route decision:** industry pages live under `/industries/:slug`. The exact path `/industries` keeps its legacy redirect, so there is no conflict.

## 3. Content sources

| File | Holds |
|---|---|
| `src/content/types.ts` | The content contract |
| `src/content/catalogue/*.ts` | Product pages |
| `src/content/services.ts` | Services |
| `src/content/clients.ts` | **Client register.** The only place client names live. Holds publication permissions (name, logo, screenshots, case study). Owner-provided on 2026-12-09. |
| `src/content/projects.ts` | Anonymised projects and proposals |
| `src/content/industryPages.ts` | Industry pages |
| `src/content/legal/*.ts` | Legal documents |
| `src/content/company.ts` | Mission, vision, methodology, capabilities, industries, research areas |
| `src/content/site.ts` | Company facts, **platform URLs** (the only place they are defined), client-login list |
| `docs/PUBLIC_SOURCES.md` | What Proplyst and GenBridge publicly claim, used as evidence for partner pages |

## 4. Feature availability

Five labels: **Live**, **In testing**, **In development**, **Roadmap**, **Research**. Partner platforms (GenBridge) show capabilities without a label when the operator publishes them on its own website.

`docs/CAPABILITY_REGISTER.md` is generated (`npm run register`) and lists every capability, its label and its evidence source, plus the owner-confirmation checklist. A test fails if the register is out of date.

## 5. External platform links

All are defined in `platformUrls` / `clientPlatforms` in `src/content/site.ts`. All returned HTTP 200 on 2026-12-09:

- app.nextgenintelligence.co.za
- proplyst.co.za
- proplyst.co.za/login
- genbridge.co.za and its platform pages

A test fails if `proplyst.co.za` or `genbridge.co.za` is hard-coded anywhere else. External links open in a new tab with `rel="noopener noreferrer"` and a screen-reader note. There is no cross-domain authentication, shared cookie or API integration with Proplyst or GenBridge.

## 6. Design system

- **Colours and type:** charcoal `#202426`, emerald `#10B981`, emerald-ink `#047857` for text on light backgrounds, warm off-white `#F7F8F6`; Geist and Geist Mono, self-hosted.
- **Components** (`src/components/site/`):
  - `FlowIllustration` — data-driven interactive demonstrations, always labelled "Illustrative · sample data"; they pause and replay and show everything at once with reduced motion;
  - `EcosystemDiagram` — the homepage architecture view;
  - `Blocks` — breadcrumbs, the native `<details>` FAQ, step lists, external links;
  - `StatusBadge` / `StageBadge` and `ClientList`.
- **Rules:** no gradients or glows, subtle reveal animations only, AA contrast, 44 px touch targets.

## 7. Legal policies

- The six documents are drafted in `src/content/legal/`, each `approval: "draft"`, effective 2026-12-09.
- `docs/LEGAL_REVIEW.md` holds the sources, owner and legal-professional confirmations, unverifiable claims carried over from the old policies, and the old-to-new changes.
- **Important fix:** the previously published data-deletion page claimed a Meta data-deletion callback that does not exist in this repository. The new text removes that claim.
- React and static HTML render the same data, so Meta reviewers and visitors see identical text.
- A draft banner shows until approval. To publish: get approval, set `approval: "approved"`, record the approval in `LEGAL_REVIEW.md`, then run a production build.

## 8. SEO

- Unique titles and descriptions, canonicals, Open Graph, JSON-LD per route type, breadcrumbs, sitemap (every indexable route including industries and legal), `robots.txt`, semantic headings (one `h1` per page, tested), alt text (tested).
- `llms.txt` and `docs/BUSINESS_AGENT_KNOWLEDGE.md` give factual, generated summaries for AI search and the ChatGPT Business Agent. No hidden instructions.
- Staging is never indexed (see section 1).

## 9. Contact form

Shared schema: `src/lib/contact-schema.ts`, with 24 topics in groups, including partnership, research partnership and technical support. Optional fields: industry and preferred contact method.

The Worker validates on the server, accepts JSON only, caps the body at 16 KB, checks the origin, rate-limits each IP, and uses a honeypot plus a minimum fill time, with optional Turnstile. It reports success only after Resend accepts the message. Without `RESEND_API_KEY` it returns 503 and the form shows an honest error. Setup steps are in `docs/CONTACT_FORM_SETUP.md`. MX, SPF, DKIM and DMARC records for the inbox are not touched.

## 10. Security controls

`public/_headers` sets:

- HSTS, nosniff, frame denial and referrer policy;
- a strict CSP (scripts from self only, plus Turnstile);
- immutable caching for hashed assets.

The CSP exceptions the old legal pages needed have been removed, because the generated legal pages contain no scripts. There is a `/.well-known/security.txt` file and a vulnerability disclosure section on `/trust`. No secrets are in the repository.

## 11. Testing

```bash
npm ci
npm run check                         # typecheck + lint + unit tests + build
npm run worker:dev                    # http://127.0.0.1:8787
node e2e/site-check.cjs http://127.0.0.1:8787
```

**Unit tests** (`src/test`, `worker/`) check:

- every route renders exactly one `h1`, with no broken internal links, safe external links, alt text and named buttons;
- no rand prices on any route;
- status honesty guards (Uber Eats, Mr D, Xero, voice, camera recognition, drones);
- GenBridge attribution;
- the client register (owner groupings, unique counts, no logos without permission, no "Mirai");
- generated documents are current, and the legal document structure;
- the contact form and Worker behaviour, including redirects.

**Browser QA** (`e2e/site-check.cjs`) checks:

- every sitemap route at 320, 390, 768, 1024, 1440 and 1920 px for HTTP status, console errors (with the CSP enforced), broken images, horizontal overflow, and axe WCAG 2.2 AA at 390 and 1440;
- server-side SEO metadata;
- redirects;
- legal pages with JavaScript disabled, compared with their React versions;
- the mega-menu keyboard flow, the client-login menu, the mobile menu and external link attributes;
- contact categories, validation and honest API states;
- the illustration labelling.

Screenshots and `results.json` are written to `e2e/screenshots/`.

## 12. Staging deployment

```bash
npx wrangler login            # owner authorises
npm run deploy:staging        # builds with --env=staging (noindex) and deploys worker "nextgen-intelligence-site-staging"
node e2e/site-check.cjs https://nextgen-intelligence-site-staging.<subdomain>.workers.dev
node scripts/smoke-contact.mjs https://nextgen-intelligence-site-staging.<subdomain>.workers.dev   # only once RESEND_API_KEY is set for staging
```

## 13. Production (only with explicit owner approval)

1. Approve the legal documents (see section 7). Otherwise `npm run deploy:production` refuses to build.
2. Confirm client publication permissions in `docs/CLIENT_REGISTER.md`.
3. `npx wrangler secret put RESEND_API_KEY` (production), then `npm run deploy:production`.
4. Re-run the browser QA against https://nextgenintelligence.co.za.
5. Rollback: `npx wrangler rollback`.

Do not merge to `main` without approval, because Cloudflare may auto-deploy it.

## 14. Remaining owner confirmations

See the checklists in `docs/CAPABILITY_REGISTER.md` (feature statuses), `docs/CLIENT_REGISTER.md` (client permissions) and `docs/LEGAL_REVIEW.md` (legal and commercial terms).
