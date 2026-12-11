# Owner actions — everything that needs you

Last updated 2026-12-10. Everything else in the redesign is implemented and tested locally. Nothing below has been done on your behalf, and no credentials were created.

## A. Legal documents — what is genuinely still needed

Already in place and reused (owner confirmed 2026-12-11 that company information is unchanged): company name **NextGen Intelligence (Pty) Ltd**, info@nextgenintelligence.co.za, 083 786 6021, Durban, KwaZulu-Natal, founder Mohammed Moosa. Searching the current site, the old published policies and all repository documents found **no** registration number, street address or Information Officer — these are the only mandatory facts missing:

1. **CIPC registration number** (ECTA s 43).
2. **Physical address for legal notices** (ECTA s 43; it will be published).
3. **Information Officer** name and contact (POPIA; registered with the Information Regulator).
4. **Meta data-deletion setting** — confirm in the Meta App Dashboard whether an instructions URL or a callback URL is configured (the old page claimed a callback; none exists in this repository).

Then review the six drafts (`/terms`, `/privacy`, `/data-deletion`, `/cookies`, `/acceptable-use`, `/responsible-ai` — viewable now on the local preview) and the material changes listed in `docs/LEGAL_REVIEW.md` (incl. items for a legal professional). Your approval of each policy removes the production safeguard; confirming company details does not.

## B. Client publication approval checklist

**Names: approved by the owner on 2026-12-11 for every business below.** Logos, screenshots and detailed case studies remain unapproved and unpublished.

| Business | Name on website | Logo | Screenshots | Detailed case study |
|---|---|---|---|---|
| Minerat Construction | ✅ | ☐ | ☐ | ☐ |
| Kukhanya Kabusha | ✅ | ☐ | ☐ | ☐ |
| Premium Structures | ✅ | ☐ | ☐ | ☐ |
| Ophezulu | ✅ | ☐ | ☐ | ☐ |
| HMH Group | ✅ | ☐ | ☐ | ☐ |
| Bevline | ✅ | ☐ | ☐ | ☐ (and any animation stills) |
| Muscle Factory | ✅ | ☐ | ☐ | ☐ |
| Marburg Sweets | ✅ | ☐ | ☐ | ☐ |
| South Coast Wire | ✅ | ☐ | ☐ | ☐ |
| Paintech | ✅ | ☐ | ☐ | ☐ |
| Midlands Builders Supply | ✅ | ☐ | ☐ | ☐ |
| MNJ Systems | ✅ | ☐ | ☐ | ☐ |

Privately operated gyms, Proplyst users and the anonymised restaurant, event-vendor, smart-metering and memorial-park clients stay unnamed. If a business declines, set its `permissions.name` to "pending" in `src/content/clients.ts` and it is removed from every page automatically.

## C. Contact form email — deferred by the owner (2026-12-11)

Until configured, the contact page shows "Our online form is temporarily unavailable" with email and phone buttons — it can never report a false success. The form, validation and endpoint are preserved; enable by setting `VITE_CONTACT_ENABLED=1` at build time once delivery works. A WhatsApp link was not added because it is not confirmed that 083 786 6021 is a WhatsApp number — confirm if you want one.

Recommendation when you configure it: Resend (free tier)

| | Resend (current design) | Migadu SMTP (existing mailbox) |
|---|---|---|
| Cost | Free tier: 3,000 emails/month, 100/day | Included in your Migadu plan |
| Sending limits | Separate from your mailboxes | Shared with human mail: Micro 20/day, Mini 100/day, Standard 500/day (account-wide; rejected beyond ~25% tolerance) |
| Works on Vercel Edge | Yes (HTTPS API, already implemented and tested) | No — needs a Node.js function, an SMTP library and a mailbox password stored in Vercel |
| Security | API key scoped to sending only; DKIM on a `send.` subdomain | A full mailbox password in the hosting environment (higher impact if leaked) |
| Deliverability | Dedicated DKIM/SPF on `send.nextgenintelligence.co.za` | Your normal domain reputation |
| Changes to Migadu | None (root MX/SPF untouched) | None |

Migadu's guides don't explicitly address application sending, and the SMTP route adds a dependency and a more sensitive secret, so **Resend remains the better fit at no cost**. Steps:

1. Create a Resend account (free plan).
2. Resend → Domains → add `nextgenintelligence.co.za`; copy the records it shows.
3. **Vercel → Domains → nextgenintelligence.co.za → DNS Records**: add Resend's `MX send`, `TXT send` (SPF) and `TXT resend._domainkey` (DKIM). **Do not change the root MX (Migadu) or root SPF.** Optional `_dmarc` only if none exists.
4. Wait for Resend to show the domain as Verified.
5. Resend → API Keys → create a key with *Sending access* for this domain only.
6. **Vercel → Project → Settings → Environment Variables**: add `RESEND_API_KEY` for **Preview** first. (Optional: `CONTACT_TO`, `CONTACT_FROM`, `TURNSTILE_SECRET_KEY`.) Never paste the key into chat or commit it.
7. Tell us; we send one controlled test enquiry to the preview and you confirm it arrived (and not in spam). Then add the key for **Production** when the redesign is approved.

## D. Hosting — Render (owner decision 2026-12-11)

No paid Vercel plan. The marketing site moves to a **free Render Static Site** — configuration, costs, staging caveat, DNS steps and rollback: `docs/RENDER_DEPLOYMENT.md`. Note that `app.nextgenintelligence.co.za` is also hosted on Vercel; Vercel's Hobby terms (personal/non-commercial) apply to it too — outside this website project, but worth reviewing.

## E. Access to the protected Vercel preview (for hosted QA)

Previews require Vercel login (good — keep it). To let automated tests reach them without disabling protection:

1. Vercel → Project → Settings → **Deployment Protection** → **Protection Bypass for Automation** → create a secret.
2. Put it in a local file we don't commit, e.g. set an environment variable for one session: `$env:VERCEL_BYPASS = "<secret>"` (PowerShell). Don't paste it in chat.
3. We run `node e2e/site-check.cjs <preview-url>` sending the `x-vercel-protection-bypass` header. (The QA script reads `VERCEL_BYPASS` if set.)

You can view any preview yourself by opening its URL while logged in to Vercel.

## F. Search engines and Business Hub

1. Business Hub: select **Verify website** (tag is live). Tell us the result.
2. Decide whether to keep the default AI-training opt-outs in `robots.txt` (search visibility unaffected).
3. Google Search Console: add a Domain property → DNS TXT record in Vercel DNS → verify → submit `https://nextgenintelligence.co.za/sitemap.xml` after the redesign is live.
4. Bing Webmaster Tools: import from Google Search Console (or DNS verification in Vercel DNS) → submit the sitemap.
5. Optional analytics: Vercel Web Analytics or Cloudflare Web Analytics (cookieless) — needs a privacy-policy line.

## G. Production deployment (only after A–E)

1. Approve the legal documents (A12) and client permissions (B).
2. Confirm the Vercel plan (D) and add production environment variables (C7).
3. Review the latest `redesign/2026-enterprise` preview while logged in to Vercel.
4. Give explicit approval; we then merge `redesign/2026-enterprise` into `main`. Vercel builds with `npm run build:vercel`; the production build re-checks the legal approvals and the Business Hub tag.
5. We verify production: every route HTTP 200, `/privacy`, `/terms`, `/data-deletion`, `/payment/success`, `/payment/cancelled` with query strings, the Business Hub tag present once, contact form delivery, sitemap and robots.

## H. Rollback

- Fastest: **Vercel → Deployments → previous Production deployment → Instant Rollback** (seconds; no rebuild).
- Or revert the merge on `main` (`git revert -m 1 <merge-commit>`), which redeploys the previous site.
- Current production for reference: `main` = `2ff7241` (old site + Business Hub tag + routing fix).
