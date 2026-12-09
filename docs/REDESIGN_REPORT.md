# NextGen Intelligence — Website Redesign

Branch `redesign/2026-brand` · production untouched · not deployed.

## What changed

- **Brand:** charcoal `#202426`, emerald `#10B981`, warm off-white `#F7F8F6`, muted `#A7B0AC` (+ AA-safe text variants). Geist / Geist Mono, self-hosted. Three logo concepts in `public/brand/concepts/`; Concept A ("Step") is used across the site, favicons, app icons and OG image.
- **Homepage:** plain-language hero saying what we build, quick links to every product, real product imagery, grouped solutions, featured restaurant platform, systems ledger, client names, principles, vision and CTA.
- **Navigation:** grouped mega-menu (Hospitality · Business operations · Property, fleet & construction · Security & autonomous systems), accessible on keyboard and mobile.
- **Product pages (11):** Restaurant POS, AI WhatsApp Ordering, Gym Management, Inventory, Workforce & Payroll, Custom Software, Proplyst, Fleet Governance, Construction (custom + GenBridge Construction), AI Camera Security (in development) and Drone Systems (research & development; replaces the old /innovation page, which now redirects). Proplyst, Fleet Governance and GenBridge Construction are labelled as platforms of GENBRIDGE (Pty) Ltd.
- **Imagery:** real product output where available (WhatsApp ordering, digital receipt, kitchen ticket; GenBridge platform pages). Other products use an elegant placeholder panel — replace by adding an image to `public/screens/` and listing it in that product's `screenshots` in `src/content/solutions.ts`.
- **Founder portfolio:** `/founder`, linked only from the About page.
- **Contact form:** working Cloudflare Worker endpoint (`/api/contact`) with validation, rate limiting, spam traps and honest errors. Needs Resend credentials — see `CONTACT_FORM_SETUP.md`.
- **UX/SEO:** subtle scroll reveals (off with reduced motion), refined spacing and type scale, per-page titles/descriptions/canonicals, sitemap, robots, structured data, OG image, security headers, code-splitting (≈77 KB gzip main JS).
- **Preserved:** `/privacy`, `/terms`, `/data-deletion` (static Meta-review pages), `/payment/success`, `/payment/cancelled`, Login → `app.nextgenintelligence.co.za`, `/pricing`, `/our-work`, `/contact`. Old URLs redirect: `/industries`, `/how-it-works`, `/innovation`, `/solutions/property-management`, `/solutions/fleet-management`.

## Tests

`npm run check` (typecheck, lint, unit/component tests, build) and `node e2e/site-check.cjs <url>` (every page at 390/768/1440 px: overflow, console errors, broken images, axe WCAG 2.1 AA, keyboard menu, mobile menu, contact form error state).

## Before production

1. Contact email: `CONTACT_FORM_SETUP.md`.
2. Staging + GitHub: `STAGING_DEPLOYMENT.md`.
3. Your approval, then `npm run deploy:production`.
