import type { LegalDoc } from "../types";

/**
 * Data Deletion — approved by the owner 2026-12-13. Used as the data deletion instructions URL for Meta app review.
 * No Meta data-deletion callback endpoint exists; do not claim one.
 */
export const dataDeletion: LegalDoc = {
  path: "/data-deletion",
  title: "Data Deletion",
  summary:
    "How to ask NextGen Intelligence to delete your personal information, including if you have messaged a business through WhatsApp.",
  effectiveDate: "2026-12-13",
  version: "2.0",
  approval: "approved", // owner approval 2026-12-13 (docs/LEGAL_REVIEW.md),
  sections: [
    {
      id: "your-right",
      heading: "1. Your right to ask for deletion",
      blocks: [
        {
          p: "Under the Protection of Personal Information Act (POPIA) you can ask for personal information about you to be deleted where it is inaccurate, irrelevant, excessive, out of date, incomplete, misleading, unlawfully obtained, or no longer needed. This page explains how to make that request to NextGen Intelligence (Pty) Ltd and what to expect.",
        },
      ],
    },
    {
      id: "opt-out-vs-deletion",
      heading: "2. Stopping messages is different from deleting information",
      blocks: [
        {
          callout:
            "To stop automated WhatsApp messages from a business that uses our software, reply STOP to that business's WhatsApp number. This records that you have opted out so no further automated messages are sent, but your information is not deleted — we need to keep a record of the opt-out to respect it. To have your information deleted, follow the steps in section 3.",
          title: "Opting out vs deleting",
        },
      ],
    },
    {
      id: "how-to-request",
      heading: "3. How to request deletion",
      blocks: [
        {
          ol: [
            "Email [info@nextgenintelligence.co.za](mailto:info@nextgenintelligence.co.za) with the subject line \"Data Deletion Request\".",
            "Include your full name.",
            "If you used WhatsApp, include the phone number you messaged from, with the country code (for example +27…).",
            "Include the name of the business you dealt with, if you know it.",
            "Say briefly what information you would like deleted (for example \"all my order and message history\").",
            "Tell us how we may contact you to confirm the request.",
          ],
        },
        {
          p: "We will acknowledge your request and may ask you to confirm that the WhatsApp number or email address belongs to you before we act, so that nobody else can delete — or see — your information. You can also phone us on +27 83 786 6021 for help with a request.",
        },
      ],
    },
    {
      id: "whatsapp-end-customers",
      heading: "4. If you messaged a business on WhatsApp",
      blocks: [
        {
          p: "If you ordered from, or chatted with, a business that uses our WhatsApp ordering software, that business is generally responsible for your information and we process it on its behalf. You can send your request either to the business or to us. If you send it to us, we will act on it ourselves where we can and, where needed, pass it to the business so that it can make the decision it is responsible for.",
        },
        { p: "Once a valid request is confirmed, deletion typically covers:" },
        {
          ul: [
            "your customer record (name, phone number and WhatsApp identifier);",
            "your conversation history and message content; and",
            "personal details you gave while ordering, such as a delivery address.",
          ],
        },
        {
          p: "Messages you sent remain in your own WhatsApp app, and WhatsApp (Meta) handles its own copies under its privacy policy. We cannot delete those for you.",
        },
      ],
    },
    {
      id: "business-customers",
      heading: "5. If you are a business customer or a staff member",
      blocks: [
        {
          ul: [
            "Staff members: ask your manager or the business owner to remove or deactivate your account in the system. If that is not possible, contact us.",
            "Business owners: email [info@nextgenintelligence.co.za](mailto:info@nextgenintelligence.co.za) to close your account and ask for your data to be deleted. We can provide an export of your data first if you ask for one. Anything your service agreement says about data on termination also applies.",
          ],
        },
      ],
    },
    {
      id: "website-enquiries",
      heading: "6. If you contacted us through the website",
      blocks: [
        {
          p: "Email us as described in section 3 and we will delete your enquiry and contact details, unless we need to keep them for one of the reasons in section 7.",
        },
      ],
    },
    {
      id: "what-may-be-retained",
      heading: "7. What we may keep",
      blocks: [
        { p: "We may keep limited information where we must or are allowed to by law, for example:" },
        {
          ul: [
            "records a business must keep for tax and accounting purposes, such as completed orders and invoices — where possible with your identifying details removed;",
            "a record that you opted out of messages, so that we can continue to respect it;",
            "a record of your deletion request and how we handled it;",
            "information needed to establish, exercise or defend a legal claim; and",
            "aggregated statistics that no longer identify you.",
          ],
        },
        {
          p: "Information in backups is removed as those backups are replaced in the normal course. If we cannot delete something, we will tell you why.",
        },
      ],
    },
    {
      id: "timing",
      heading: "8. How long it takes",
      blocks: [
        {
          p: "We will acknowledge your request promptly and complete it within a reasonable period, and in any event within the time required by law. If we need more information to find your data or confirm your identity, we will ask you. We will confirm by email or message when the request has been completed.",
        },
      ],
    },
    {
      id: "meta-requests",
      heading: "9. Requests made through Meta",
      blocks: [
        {
          p: "Our software connects to WhatsApp through the WhatsApp Business Platform. We do not currently provide an automated deletion process that is triggered from your Facebook, Instagram or WhatsApp settings. Please use the email process in section 3, which applies to all information we hold.",
        },
      ],
    },
    {
      id: "complaints",
      heading: "10. If you are not satisfied",
      blocks: [
        {
          p: "Please contact us first so that we can try to resolve your concern. You may also lodge a complaint with the Information Regulator at [inforegulator.org.za/complaints](https://inforegulator.org.za/complaints/). More about your rights is in our [Privacy Policy](/privacy).",
        },
      ],
    },
    {
      id: "contact",
      heading: "11. Contact",
      blocks: [
        {
          ul: [
            "NextGen Intelligence (Pty) Ltd",
            "Registration number: 2025/617826/07",
            "Physical address: 34 Peter Mokaba Ridge, Durban, KwaZulu-Natal, South Africa",
            "Email: [info@nextgenintelligence.co.za](mailto:info@nextgenintelligence.co.za)",
            "Phone: +27 83 786 6021",
            "Information Officer: Mohammed Moosa — [info@nextgenintelligence.co.za](mailto:info@nextgenintelligence.co.za), +27 83 786 6021",
          ],
        },
      ],
    },
  ],
};
