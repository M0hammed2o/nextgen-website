# Privacy Policy 2.0 → 2.1: contact form handled by the NextGen backend

**Status:** DRAFT for owner approval.

- The text is on website branch `legal/privacy-2.1` (`src/content/legal/privacy.ts`, `version: "2.1-draft"`, `approval: "draft"`).
- The published policy stays 2.0 until you approve.
- The form stays off (`MARKETING_CONTACT_ENABLED=false`) until 2.1 is published.
- The draft branch cannot be released by accident:
  - the production build refuses to run with a draft policy;
  - the unit test "all six policies are owner-approved" fails on that branch.

## Correction to the earlier version of this note

The earlier note said the backend runs in the US. **That was wrong.** It came from a Render edge alias in DNS, not from the service's region. The owner has verified that the NextGen Render backend runs in **Frankfurt, Germany**.

The policy text names **no** provider locations. §10, "Transfers outside South Africa", already covers processing outside South Africa in general terms. So the policy makes no geographical claim that could go stale.

## Provider facts behind the wording

| Provider | Role in the contact form | Location | Basis |
|---|---|---|---|
| Render | Application server (website and API) | Frankfurt, Germany | Owner verification, 2026-12-14 |
| Supabase | Database | **Unknown.** Check Supabase Dashboard → Project Settings → General → Region | Not verified |
| Migadu | Business email (`mia@`, `info@`) | **Unknown for this account.** Migadu is a Swiss company; check where the account's data is hosted before naming it | Not verified |
| Cloudflare | Render's edge network (`Server: cloudflare` header on the live site); Turnstile only if it is enabled (it is not today) | Global network | Observed response headers |

## What changes in the text (Privacy Policy only)

1. **§2, "Contact form and enquiries"**
   - Removes "server function hosted on Cloudflare" and "Resend".
   - Now lists every field the form collects, says enquiries are stored in NextGen's own systems and emailed through the business email provider, and says the visitor gets an **automated acknowledgement from Mia, NextGen Intelligence's AI assistant**, followed by a personal reply.
2. **§2, new paragraph:** marketing consent is a separate, optional choice. NextGen records whether the visitor agreed, when, and the exact wording. An enquiry is not consent. It explains how to withdraw.
3. **§2, "Spam and abuse protection":** adds that a one-way, keyed fingerprint of the IP address is stored with the enquiry (HMAC-SHA256; the IP itself is not stored). The Turnstile sentence is unchanged ("may").
4. **§11, Retention:** adds that consent and opt-out records are kept as long as needed to show the choice was respected. **No fixed retention period is stated.** None has been decided, and inventing one would be wrong. If you want one (for example, deleting non-customer enquiries after 24 months), say so and it will be implemented as an automatic purge too.

## Other policies checked for outdated provider references

- **Terms, Data Deletion, Acceptable Use, Responsible AI:** no references to Cloudflare Workers or Resend.
- **Cookie Policy:** mentions Cloudflare as the "hosting and security provider" that may set strictly necessary cookies. It stays accurate, because Render serves the site through Cloudflare's network. No change is proposed; you can ask for one.

## To approve

Reply with approval of Privacy Policy 2.1 as worded on branch `legal/privacy-2.1`. Then:

1. Set `version: "2.1"`, `approval: "approved"` and `effectiveDate` to your approval date, and record the approval in `docs/LEGAL_REVIEW.md`.
2. Merge into `redesign/2026-enterprise`.
3. Run `npm run build:backend` (form on).
4. Sync into the backend with `tools/sync_marketing_site.py` and deploy. Only then set `MARKETING_CONTACT_ENABLED=true`.
