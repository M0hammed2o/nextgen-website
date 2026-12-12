# Launch checklist — owner actions only

Everything else is done. Details: `docs/RENDER_DEPLOYMENT.md`, `docs/legal/LEGAL_POLICIES_FOR_APPROVAL.md`.

**Done — no action needed:** client name publication (12 businesses, approved 2026-12-11) · company name/email/phone/location reused · contact form deferred with email and phone buttons · Business Hub tag preserved in every page.

1. ☐ **Read the six policies** in `docs/legal/LEGAL_POLICIES_FOR_APPROVAL.md` (also viewable on the local previews at `/privacy`, `/terms`, …). Reply "approved" per policy, or with changes.
2. ☐ **Provide the three missing facts** (insertion points marked ⟦INSERT⟧ in that document): CIPC registration number · physical address for legal notices · Information Officer name and contact.
3. ☐ **Meta App Dashboard:** tell us whether a data-deletion *instructions URL* or *callback URL* is configured.
4. ☐ **Business Hub:** tell us whether "Verify website" succeeded before the token expired; if not, send the new token.
5. ☐ **Render dashboard:** check plan, bandwidth, build minutes and custom domains already used; then create the free static site from `render.yaml` and send us the `onrender.com` URL (`docs/RENDER_DEPLOYMENT.md` §5). Stop if Render asks for payment.
6. ☐ We test the real Render site (`scripts/check-hosted.mjs` + full browser suite) and report.
7. ☐ **Approve the launch** (merge + Render production settings + the two DNS changes). We do the cutover with you and verify; rollback is restoring two DNS records.

Later, when you choose: contact form email (`docs/CONTACT_BACKEND.md`) · Google Search Console and Bing Webmaster Tools · logos/screenshots/case studies (separate permissions).
