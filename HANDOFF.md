# Handoff brief for Claude Code — NextGen Intelligence website

Paste this into Claude Code (VS Code) with this repository open. Read `CLAUDE.md` first; it has the rules.

---

You're picking up the redesigned NextGen Intelligence website on branch `redesign/2026-brand`. The redesign is complete and all checks pass. Your job is to get it onto GitHub, deployed to **staging**, and verified — then stop and wait for my approval before production.

**Scope: this website only.** Don't touch any other NextGen project. Don't deploy to production or merge to `main` without my explicit approval. Explain your plan before you start.

## What's already done

- New brand (charcoal / emerald / warm off-white, Geist), three logo concepts with Concept A applied, favicons and OG image.
- Homepage, grouped mega-menu, 11 product pages: Restaurant POS, AI WhatsApp Ordering, Gym Management, Inventory, Workforce & Payroll, Custom Software, Proplyst, Fleet Governance, Construction, **AI Camera Security** (in development), **Drone Systems** (research & development).
- Our Work, About (with discreet founder link), `/founder` portfolio, GenBridge page, pricing approach, contact.
- Contact form → Cloudflare Worker `/api/contact` → Resend (needs credentials).
- SEO (per-route meta, sitemap, JSON-LD), security headers, accessibility, responsive layouts.
- 58 unit/component tests; Playwright + axe browser QA passes on all pages at 390/768/1440 px.

## Tasks

1. **Git**
   - Confirm we're on `redesign/2026-brand` and the tree is clean: `git status`, `git log --oneline -3`.
   - Make sure `origin` is `https://github.com/M0hammed2o/nextgen-website` (or `git@github.com:M0hammed2o/nextgen-website.git`).
   - Push the branch: `git push -u origin redesign/2026-brand`. Don't merge to `main`.
2. **Install and verify locally**
   - `npm ci`, then `npm run check` — all must pass.
   - `npm run worker:dev`, then `node e2e/site-check.cjs http://127.0.0.1:8787`. If Playwright isn't installed: `npm i -D playwright && npx playwright install chromium`. Fix any website-specific failures.
3. **Contact email (guide me through it)** — follow `docs/CONTACT_FORM_SETUP.md`:
   - I'll create the Resend account and add the DNS records in Cloudflare (`send` MX + SPF TXT, `resend._domainkey` DKIM TXT, all DNS-only; optional `_dmarc`).
   - Once the domain shows *Verified* in Resend, help me run `npx wrangler secret put RESEND_API_KEY --env staging`. Never print or commit the key.
4. **Staging**
   - `npx wrangler login` (I'll authorise), then `npm run deploy:staging`.
   - Run the browser QA against the staging URL.
   - Run `node scripts/smoke-contact.mjs <staging-url>` and ask me to confirm the email **arrived** at info@nextgenintelligence.co.za, not in spam.
   - Check `/payment/success?test=1`, `/payment/cancelled`, `/privacy`, `/terms`, `/data-deletion` and the Login link on staging.
   - Give me the staging URL and a short report.
5. **Stop.** Ask me for explicit approval before:
   - `npx wrangler secret put RESEND_API_KEY` (production) and `npm run deploy:production`;
   - merging `redesign/2026-brand` into `main`.

## Open items to confirm with me (don't guess)

- Founder wording: "BCIS Application Development" — student or completed?
- Construction client name: "Mirai Construction" (current) vs "Minerat Construction & Civils".
- GenBridge relationship line in `src/content/genbridge.ts`.
- Founder photo, CV PDF and LinkedIn URL → `site.founder` in `src/content/site.ts` (files go in `public/founder/`).
- Real screenshots for Gym, Inventory, Workforce & Payroll, Custom Software and AI Camera Security (demo data only) → `public/screens/` + `screenshots` in `src/content/solutions.ts`. Until then, the elegant placeholders stay.
