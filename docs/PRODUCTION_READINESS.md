# Production readiness

Status 2026-12-10: **NOT production-ready.** The redesign is implemented and tested locally, but owner approvals, credentials and a staging run on the real hosting remain. Only the Business Hub verification tag has been deployed to production (isolated, approved).

## What has been verified (and where)

| Check | Result | Environment |
|---|---|---|
| Typecheck (app, worker, scripts), ESLint | Pass (1 pre-existing warning in `button.tsx`) | Local |
| Unit and component tests | 125 / 125 pass | Local (Vitest/jsdom) |
| Build + `check-dist` (prerendered content, verification tag once per page, JSON-LD validity, sitemap, robots, vercel.json redirect sync) | 60 pages, 0 problems | Local build |
| Production-intended build | Refuses to run while legal docs are drafts (safeguard working) | Local |
| Browser QA (routes × 6 widths, axe WCAG 2.2 AA, console, overflow, images, SEO, redirects, no-JS legal pages, menus, contact states) | See `docs/PERFORMANCE_REPORT.md` / final report | Local Worker (`wrangler dev`) |
| Lighthouse (8 pages, mobile + desktop, median of 3) | See `docs/PERFORMANCE_REPORT.md` | Local Worker, lab data only |
| Business Hub verification tag | Live on production homepage, HTTP 200, once in raw HTML | **Production** (Vercel) |
| Staging deployment | **Not done** | — |
| Contact email delivery | **Not configured** (503 `not_configured`, honest error) | Local |

## Blocking items before production

1. **Legal approval** — Terms, Privacy, Data Deletion, Cookies, Acceptable Use, Responsible AI are drafts. Owner (and legal professional where flagged) approval required; see `docs/LEGAL_REVIEW.md`, including ECTA s 43 company details (registration number, physical address, information officer) and the Meta callback verification.
2. **Client publication permissions** — confirm each named business may appear (`docs/CLIENT_REGISTER.md`); logos not requested; HMH Group and Bevline case-study permission pending; confirm the registered spelling of "Minerat Construction".
3. **Feature-status confirmations** — `docs/CAPABILITY_REGISTER.md` checklist (Proplyst roadmap items, smart-metering ownership, AI procurement extensions, AI-agent controls, Uber Eats approval, anonymised project stages).
4. **Hosting decision** — production is on Vercel. Either deploy the redesign on Vercel (supported now via `vercel.json` + `api/contact.ts`; confirm the Vercel plan permits commercial use and Edge Functions without extra cost) or move to Cloudflare (requires DNS changes and explicit approval). Do not change DNS without approval.
5. **Staging run on the real host** — Vercel preview with a *Protection Bypass for Automation* secret, or `npx wrangler login` + `npm run deploy:staging`; then re-run `node e2e/site-check.cjs <staging-url>` and Lighthouse there.
6. **Contact email** — Resend account, `send`-subdomain DNS records in Vercel DNS (root MX untouched), `RESEND_API_KEY` in the chosen host's environment, one controlled test enquiry and confirmed receipt at info@nextgenintelligence.co.za.
7. **Meta URLs** — production currently returns 404 for `/privacy`, `/terms`, `/data-deletion`, `/payment/success`, `/payment/cancelled` (only `.html` legal files work). The redesign fixes these paths; confirm which URLs Meta and the payment providers have registered.

## After production deploy

- Re-run browser QA and Lighthouse against https://nextgenintelligence.co.za; confirm the Business Hub tag is still present (`check-dist` guarantees it in the build).
- Submit the sitemap in Google Search Console and Bing Webmaster Tools (`docs/AI_DISCOVERABILITY.md` §7).
- Real-user Core Web Vitals require field data (Search Console / CrUX) gathered over 28 days; lab scores are not field data.
- Rollback: Vercel *Instant Rollback* to the previous production deployment.
