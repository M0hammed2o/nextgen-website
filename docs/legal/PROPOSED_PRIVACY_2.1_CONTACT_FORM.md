# Proposed Privacy Policy change 2.0 → 2.1 (contact form via the NextGen backend)

Status: **PROPOSED, needs owner approval.** The published policy (2.0, approved 2026-12-13) is unchanged. The production contact form stays off (`MARKETING_CONTACT_ENABLED=false`) until this text is approved and published.

**Why it is needed:** Privacy §2, "Contact form and enquiries", says the form runs on Cloudflare and is delivered by Resend. Once the form is switched on, that is no longer true:

- The enquiry is stored by NextGen's own backend, on Render, with the database on Supabase.
- It is emailed through Migadu.
- The visitor gets an automated acknowledgement from an AI assistant.
- The form collects more fields, including a separate marketing-consent box.

The rest of the policy already covers this processing:

- §10 covers transfers outside South Africa. Render runs in the US (gcp-us-west1).
- §15 covers direct marketing and POPIA s69.
- §8 covers the use of AI.

## Replace the paragraph under "Contact form and enquiries" with

> When you send an enquiry through our contact form, we collect your name and email address and, if you give them, your phone number, company name, industry, preferred contact method, the service you are interested in, your business requirements and whether you would like a free consultation. We store your enquiry in our own systems (our application server and database, hosted by our cloud providers) and send it to our team by email through our business email provider. You will receive an automated acknowledgement from Mia, NextGen Intelligence's AI assistant; a member of our team then replies to you personally. We use this information to reply to you and, if you become a customer, to set up the relationship. If you email or phone us directly, we receive the details you give us.
>
> Agreeing to receive marketing emails is a separate, optional choice on the form. We record whether you agreed, when, and the wording you agreed to. Sending an enquiry is not consent to marketing. You can withdraw consent at any time by replying "unsubscribe" or emailing info@nextgenintelligence.co.za.

## Version

Privacy Policy `version: "2.1"`, `effectiveDate`: the date you approve it. Nothing else changes.
