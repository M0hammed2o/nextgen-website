# Legal review — website policies (approved 2026-12-13)

Status: **APPROVED BY THE OWNER (Mohammed Moosa, director) on 13 December 2026.** Not reviewed by an independent legal professional; no legal certification is claimed. All six documents in `src/content/legal/` have `approval: "approved"`, effective 2026-12-13. The production build still refuses to run if any document is set back to `"draft"`, so a future unapproved revision cannot be published by accident. To revise a policy: set it to `"draft"`, bump the version, get owner approval, and record it in the table below.

Company facts supplied by the owner on 2026-12-13 and inserted (Terms §1 and §30, Privacy §1 and §19, Data Deletion §11): CIPC registration number 2025/617826/07; physical address 34 Peter Mokaba Ridge, Durban, KwaZulu-Natal (no postal code supplied, none invented); Information Officer: Mohammed Moosa. Information Regulator registration of the Information Officer is **not** asserted on the site (unverified). Meta data deletion: the policy gives manual instructions only; no callback endpoint is claimed.

| Doc | Path | Version | Approval |
|---|---|---|---|
| Terms of Service | /terms | 2.0 | Owner, 2026-12-13 |
| Privacy Policy | /privacy | 2.0 | Owner, 2026-12-13 |
| Data Deletion | /data-deletion | 2.0 | Owner, 2026-12-13 |
| Cookie Policy | /cookies | 1.0 | Owner, 2026-12-13 |
| Acceptable Use Policy | /acceptable-use | 1.0 | Owner, 2026-12-13 |
| Responsible AI Policy | /responsible-ai | 1.0 | Owner, 2026-12-13 |

Items below marked O/L remain recommendations for a future legal-professional review; they did not block owner approval.

## 1. Sources (all retrieved 2026-12-09)

Search tooling returned result snippets; full statutory text was **not** read end to end. Section numbers for POPIA (ss 11, 14, 18–22, 23–25, 26–33, 34–35, 57, 69, 71, 72) come from the drafter's knowledge of the Act and the search results. A legal professional should check them against the Act.

| Topic | Source | Notes |
|---|---|---|
| POPIA Act 4 of 2013, Chapter 9 (s 72 transborder flows) | https://popia.co.za/protection-of-personal-information-act-popia/chapter-9/ | Only the heading was seen |
| POPIA s 72 commentary | https://www.michalsons.com/focus-areas/privacy-and-data-protection/transfers-of-personal-information-outside-south-africa ; https://cms.law/en/zaf/legal-updates/Managing-cross-border-data-transfers | Secondary sources |
| Information Regulator contact | https://inforegulator.org.za/contact-us/ | enquiries@inforegulator.org.za, 010 023 5200, toll-free 0800 017 160 (from the search snippet) |
| Information Regulator complaints | https://inforegulator.org.za/complaints/ | The search did not capture the page content. POPIAComplaints@inforegulator.org.za appeared only in a secondary source (westerncape.gov.za), so it was **not** used in the text |
| ECTA Act 25 of 2002, s 43 | https://www.acts.co.za/electronic-communications-and-transactions-act-2002/43__information_to_be_provided | Applies to suppliers selling goods or services by electronic transaction to consumers |
| CPA juristic-person threshold (R2 million, GN 294, Gazette 34181, 1 April 2011) | https://www.gov.za/sites/default/files/gcis_document/201409/34181gon294.pdf ; https://www.gov.za/documents/consumer-protection-act-determination-threshold-applicable-size-juristic-person | Asset value **or** annual turnover at or above R2m: the CPA does not apply to that juristic consumer |
| Meta data deletion (callback or instructions URL) | https://developers.facebook.com/docs/development/create-an-app/app-dashboard/data-deletion-callback ; https://developers.facebook.com/documentation/development/terms-and-policies/privacy-policy | An app may give either a callback or a data deletion instructions URL. The current wording should be confirmed in the App Dashboard |
| Website data flow (repo) | `worker/contact.ts`, `src/lib/contact-schema.ts`, `src/pages/Contact.tsx`, `public/_headers`, `index.html`, `package.json` | Form goes to a Cloudflare Worker, which sends a Resend email to info@. IP-based rate limiting; optional Turnstile; no analytics or cookie code in `src/`; fonts self-hosted through @fontsource |

## 2. Confirmations required

### Owner (O) and legal professional (L)

| # | Doc / section | Item | Who |
|---|---|---|---|
| 1 | ECTA s 43 (all docs) | Company registration number, physical address for service of legal documents, and the names of office bearers / information officer are **omitted** because they are unknown. ECTA s 43(1) expects suppliers who sell electronically to consumers to publish these (along with the legal status, a postal address, any code of conduct, and the costs and terms of transactions). The information officer must also be registered with the Information Regulator | O + L |
| 2 | Terms 8, 9, 10 | Subscription term, renewal, fees, billing, VAT, late-payment rules and third-party charges are all deferred to the "order form or service agreement". Confirm that every customer actually has such a document | O |
| 3 | Terms 20 | No uptime or SLA is promised. Confirm that no customer has been given one | O |
| 4 | Terms 23, 24 | Termination notice and refunds are deferred to the Agreement. The old 30-day notice and 14-day overdue suspension were **removed** | O + L |
| 5 | Terms 26 | Liability cap amount deferred to the Agreement. The old "3 months' fees" cap was **removed** | O + L |
| 6 | Terms 26 | The gross negligence / fraud carve-out, and its enforceability | L |
| 7 | Terms 27 | CPA/ECTA statement: some customers (sole proprietors, small entities) may be CPA consumers. Check whether ECTA s 44 cooling-off applies to online sign-ups | L |
| 8 | Terms 29 | Removed the exclusive jurisdiction of the KZN courts and the 30-day negotiation period. Choose a forum and whether to add arbitration | O + L |
| 9 | Terms 12 | IP ownership in custom work deferred to the statement of work. Confirm the default position | O |
| 10 | Terms 3 / Privacy 1 | GenBridge wording: Proplyst, Fleet Governance and Construction belong to GENBRIDGE (Pty) Ltd and have their own terms. GENBRIDGE should confirm | O |
| 11 | Privacy 5, Terms 15 | NextGen is "generally" the operator for platform data. Confirm this per product, and whether data processing agreements (s 21 written contracts) exist | O + L |
| 12 | Privacy 2 | Names Cloudflare (hosting, Turnstile) and Resend. These are verified from the code; confirm they are the production accounts | O |
| 13 | Privacy 9 | "A current list of the main providers is available on request". The owner must be able to produce it (hosting, database, Meta, AI providers, payment providers) | O |
| 14 | Privacy 10 | Cross-border transfers are stated in general terms. Hosting locations are unknown; confirm s 72 grounds per provider | O + L |
| 15 | Privacy 11 | No retention periods are stated. Decide periods (enquiries, accounts, logs) | O + L |
| 16 | Privacy 12 | Safeguards stated generally: encrypted connections, role-based access, separation between tenants, audit records. Confirm each is true for **every** product. Nothing was verified from product source by the website team | O |
| 17 | Privacy 12, AUP 5 | Links to `/trust`. That page is being built by another workstream; confirm it exists before publishing, or remove the links | O |
| 18 | Privacy 6, Responsible AI 6 | Biometrics: customer responsibility for s 57 prior authorisation. Check s 57 applicability to customers and to NextGen | L |
| 19 | Privacy 8, Responsible AI 2 | Statements about s 71 (automated decisions) and "a person decides" | O + L |
| 20 | Privacy 17 | Information Regulator contact. Recheck the complaints page and email before publishing | O |
| 21 | Data deletion 8 | "Reasonable period, and in any event within the time required by law" replaces the old 5-day acknowledgement and 30-day completion | O + L |
| 22 | Data deletion 9 | States that **no** automated Meta deletion process exists. Confirm that the Meta App Dashboard lists `/data-deletion` as the *instructions URL*, not as a callback URL | O |
| 23 | Cookies 3 | Confirm which Cloudflare cookies are set in production (for example `__cf_bm` from Bot Management), and whether Turnstile is enabled | O |
| 24 | Cookies 4 | Platforms use browser storage for sessions (the old policy said so). Not verified in product code | O |
| 25 | Responsible AI 7 | "We test AI features ..., restrict what automated agents are allowed to do, keep records". These are practices; confirm them | O |
| 26 | AUP 2 | Reference to the Cybercrimes Act 19 of 2020 | L |
| 27 | All | Whether a PAIA manual is required or published (it is referenced only indirectly) | L |

## 3. Claims carried over from the old policies (1 March 2025) that the website team could not verify

| Old claim | Where | Recommendation | New text |
|---|---|---|---|
| Passwords/PINs hashed with bcrypt | Privacy §5 | Keep out of the public policy; it is too specific and goes stale. Verify it in the backend if the owner wants to publish it | Dropped; general "safeguards" only |
| HMAC SHA-256 webhook verification | Privacy §4 | Same: verify in the backend before restating it | Dropped |
| JWT short-lived tokens, RBAC, masking of tokens in logs, tokens only in environment variables | Privacy §4–5 | Restate only the general role-based access control and tenant separation (owner to confirm) | General |
| PostgreSQL with encryption at rest | Privacy §5 | Encryption at rest is an unverified encryption standard; do not restate it | Dropped (only "encrypted connections" kept; owner to confirm) |
| Stripe for subscription billing | Privacy §6 | Unknown whether it is still in use; it may be other providers (Yoco, PayFast, etc.). Confirm, and add to the provider list | Generic "payment providers" |
| Single WABA, NextGen as technology provider | Privacy §4 | Confirm the current WhatsApp architecture before naming it | Generic "WhatsApp Business Platform" |
| 12-month retention after account closure | Privacy §7 | **Carried over — owner to confirm.** Not used in the text | Neutral retention wording |
| Delete within 30 days of a request; 30-day export grace; 5-business-day acknowledgement | Privacy §7, Terms §7, Data deletion | **Carried over — owner to confirm.** Not used in the text | "Reasonable period / time required by law" |
| "We support Meta's data deletion callback protocol and will process these requests automatically" | Data deletion | **False as far as this repo shows** (no endpoint). Removed. Treat it as a correction; if a callback exists in the backend, verify and test it first | §9 says no automated process |
| Monthly billing in advance, 14-day overdue suspension, 30-day cancellation notice, 3-month liability cap, 14-day notice of changes | Terms | Commercial terms with no evidence of current agreement. Moved to the Agreement | Deferred |
| "Only essential cookies" on the marketing site; dashboards use local storage | Privacy §9 | Consistent with the code; kept in the Cookie Policy | Kept |
| Children under 18 not knowingly collected | Privacy §10 | Kept in substance (s 34/35 framing) | Kept |
| Immediate STOP opt-out | Privacy §4 | Not verified in code by the website team; reworded as "stops automated messages" | Kept, owner to confirm |

## 4. Differences, old to new

- Scope widened from restaurant POS and WhatsApp only to: website, SaaS, custom development, consulting, third-party services, separate GenBridge platforms, and product-specific agreements. Signed agreements prevail.
- The Privacy Policy is split into Part A (website, where NextGen is the responsible party) and Part B (platforms, where NextGen is generally the operator). It adds special personal information, biometrics, camera, fleet, utility, AI processing, cross-border transfers, incidents (s 22), direct marketing (s 69), and the Information Regulator.
- The Data Deletion page keeps the step-by-step email request and adds a callout separating opt-out from deletion, a retention list, and the WhatsApp provenance note. The false Meta-callback claim is removed and the fixed timelines are neutralised.
- New pages: Cookies, Acceptable Use, Responsible AI.
- All invented or unverified commercial figures and security specifics were removed (see §3).
- The old static `public/*.html` pages are **not** changed by this work. Until the build generates them from `src/content/legal/`, they still contain the old claims, including the Meta callback. Whoever owns the generation step must make sure Meta reviewers and visitors see the same text.

## Addendum 2026-12-10 — Meta data-deletion callback: integration verification required

The previously published `data-deletion.html` states that a Meta data-deletion callback is supported. **This website repository contains no such endpoint**, but that does not prove the callback is absent from the wider NextGen platform (for example the restaurant backend or another service may implement it). Those repositories were deliberately not inspected.

- **Owner action:** confirm in the Meta App Dashboard which *Data Deletion* option is configured for each app (instructions URL vs callback URL), and, if a callback URL is configured, which service implements it and whether it has been tested.
- **Until confirmed**, the redesigned draft describes email-based deletion requests only and makes no callback claim. If a working callback exists, add a factual sentence (and the status-check URL Meta requires) before approving the policy.
- Current production (Vercel, `main`) serves the old pages at `/privacy.html`, `/terms.html` and `/data-deletion.html` (HTTP 200), while `/privacy`, `/terms` and `/data-deletion` return **404** — check which URLs are registered with Meta. The redesign serves all six policies at the extensionless paths.
