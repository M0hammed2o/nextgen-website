# Owner actions — everything that needs you

Last updated 2026-12-10. Everything else in the redesign is implemented and tested locally. Nothing below has been done on your behalf, and no credentials were created.

## A. Information needed for the legal documents

Please provide (or confirm) — none of this will be invented:

1. **Registered company name** — currently "NextGen Intelligence (Pty) Ltd" (from the old Privacy Policy). Confirm exact CIPC name.
2. **Company registration number** (CIPC) — required by ECTA s 43.
3. **Physical address** for legal notices (ECTA s 43) — a business or registered address; it will be published.
4. **Information Officer** — name and contact (POPIA). If not yet registered with the Information Regulator, we recommend registering.
5. **Privacy contact** — confirm info@nextgenintelligence.co.za, or provide a dedicated address.
6. **Directors / office bearers** to list (ECTA s 43 asks for "office bearers").
7. **Commercial terms you actually use** — or confirm that all paying customers sign an order form/service agreement (the Terms defer to it for fees, SLAs, notice periods, refunds and liability caps).
8. **Data retention** — how long account data, order records and enquiry emails are kept after a customer leaves (the old policy said 12 months; carried over only if you confirm).
9. **Meta data-deletion callback** — in the Meta App Dashboard, which Data Deletion option is set for each app (instructions URL or callback URL); if a callback, which service implements it and whether it was tested.
10. **Service providers and hosting locations** — e.g. Vercel, Supabase/Render (or others), Meta, OpenAI, payment providers, Resend — for the cross-border transfer section.
11. **Legal professional review** of the items flagged in `docs/LEGAL_REVIEW.md` (CPA/ECTA rights, liability carve-outs, dispute forum, operator vs responsible party per product, s 57 prior authorisation for biometrics, PAIA manual).
12. Then: approve each policy (set `approval: "approved"` and record the approval in `docs/LEGAL_REVIEW.md`). Production builds refuse to run until this is done.

Signed client agreements are unaffected: the Terms state that a signed agreement prevails.

## B. Client publication approval checklist

Names are published as text only. For each business, confirm the items you have permission for (default: name only).

| Business | Name on website | Logo | Screenshots | Detailed case study |
|---|---|---|---|---|
| Minerat Construction (confirm registered spelling) | ☐ | ☐ | ☐ | ☐ |
| Kukhanya Kabusha | ☐ | ☐ | ☐ | ☐ |
| Premium Structures | ☐ | ☐ | ☐ | ☐ |
| Ophezulu | ☐ | ☐ | ☐ | ☐ |
| HMH Group | ☐ | ☐ | ☐ | ☐ (pending) |
| Bevline | ☐ | ☐ | ☐ | ☐ (pending; also any animation stills) |
| Muscle Factory | ☐ | ☐ | ☐ | ☐ |
| Marburg Sweets | ☐ | ☐ | ☐ | ☐ |
| South Coast Wire | ☐ | ☐ | ☐ | ☐ |
| Paintech | ☐ | ☐ | ☐ | ☐ |
| Midlands Builders Supply | ☐ | ☐ | ☐ | ☐ |
| MNJ Systems | ☐ | ☐ | ☐ | ☐ |

Privately operated gyms, Proplyst users and the anonymised restaurant, event-vendor, smart-metering and memorial-park clients stay unnamed. If a business declines, set its `permissions.name` to "pending" in `src/content/clients.ts` and it is removed from every page automatically.

## C. Contact form email — recommendation: Resend (free tier)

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

## D. Vercel plan and hosting costs

- Vercel's Terms: "You shall only use the Services under a **Hobby** plan for your personal or non-commercial use." A company website needs **Pro: US$20 per developer seat per month** (viewer seats free). Please check your plan in Vercel → Settings → Billing. If it is Hobby, upgrading is the only required hosting cost; we have not purchased anything.
- Everything else is free: static hosting, the Edge Function for the contact form (well within included limits), Resend free tier, Google Search Console, Bing Webmaster Tools.
- Cloudflare is not needed. `wrangler.jsonc` remains for optional Cloudflare staging only.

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
