import type { LegalDoc } from "../types";

/**
 * Privacy Policy 2.1 — DRAFT for owner approval (2.0 approved 2026-12-13). Website data flow verified against the
 * NextGen backend (nextgen-backend: backend/app/marketing/*, backend/app/marketing_site.py): contact form ->
 * NextGen application server -> database; email via the business email provider (Migadu); automated
 * acknowledgement from Mia (AI assistant); no analytics; self-hosted fonts. Locations are deliberately not named
 * here; §10 covers transfers. Review pack: docs/legal/PROPOSED_PRIVACY_2.1_CONTACT_FORM.md.
 * Owner and legal review items: docs/LEGAL_REVIEW.md.
 */
export const privacy: LegalDoc = {
  path: "/privacy",
  title: "Privacy Policy",
  summary:
    "How NextGen Intelligence handles personal information on this website and in the software we provide to businesses, and how to exercise your rights under POPIA.",
  effectiveDate: "2026-12-13", // set to the approval date
  version: "2.1-draft",
  approval: "draft",
  sections: [
    {
      id: "who-we-are",
      heading: "1. Who we are and what this policy covers",
      blocks: [
        {
          p: "NextGen Intelligence (Pty) Ltd (\"NextGen Intelligence\", \"we\", \"us\") is a software company based in Durban, KwaZulu-Natal, South Africa (registration number 2025/617826/07; physical address 34 Peter Mokaba Ridge, Durban, KwaZulu-Natal). We build business software, including restaurant point of sale and AI WhatsApp ordering, and provide custom development and consulting.",
        },
        { p: "This policy has two parts, because we handle personal information in two different ways:" },
        {
          ul: [
            "Part A — the NextGen marketing website (nextgenintelligence.co.za), where we decide why and how information is processed.",
            "Part B — our software platforms, where we usually process information on behalf of the business that uses the software.",
          ],
        },
        {
          callout:
            "Proplyst, GenBridge Fleet Governance and GenBridge Construction are platforms of GENBRIDGE (Pty) Ltd, a separate company with its own privacy notices. Businesses that deploy our software may also have their own privacy notices. Where they do, their notices govern how they use your information.",
          title: "Separately operated platforms",
        },
      ],
    },
    {
      id: "website-information",
      heading: "2. Part A: information collected through this website",
      blocks: [
        { h3: "Contact form and enquiries" },
        {
          p: "When you send an enquiry through our contact form, we collect your name and email address and, if you give them, your phone number, company name, industry, preferred contact method, the service you are interested in, your business requirements and whether you would like a free consultation. We store your enquiry in our own systems (our application server and database, hosted by our cloud providers) and send it to our team by email through our business email provider. You will receive an automated acknowledgement from Mia, NextGen Intelligence's AI assistant; a member of our team then replies to you personally. We use this information to reply to you and, if you become a customer, to set up the relationship. If you email or phone us directly, we receive the details you give us.",
        },
        {
          p: "Agreeing to receive marketing emails is a separate, optional choice on the form. We record whether you agreed, when, and the wording you agreed to. Sending an enquiry is not consent to marketing. You can withdraw consent at any time by replying \"unsubscribe\" or emailing [info@nextgenintelligence.co.za](mailto:info@nextgenintelligence.co.za).",
        },
        { h3: "Spam and abuse protection" },
        {
          p: "To protect the form from abuse, your IP address is used to limit how many submissions can be sent in a short period, and we keep a one-way, keyed fingerprint of it (not the address itself) with your enquiry. The form may also use Cloudflare Turnstile, a check that confirms a person is submitting it. Turnstile is provided by Cloudflare and processes technical information about your browser for that purpose.",
        },
        { h3: "Technical information" },
        {
          p: "Like any website, our hosting provider receives technical information such as your IP address, browser type and the pages requested, in order to deliver the site and protect it from attacks. The marketing website does not use analytics tools, advertising pixels or tracking cookies, and its fonts are served from our own site rather than a third-party font service. See our [Cookie Policy](/cookies).",
        },
        { h3: "Why we process it" },
        {
          p: "We process website information to respond to requests you make, to take steps you ask for before entering into a contract, and for our legitimate interest in running and securing the website (POPIA section 11).",
        },
      ],
    },
    {
      id: "platform-information",
      heading: "3. Part B: information processed through our software",
      blocks: [
        {
          p: "When a business uses our software, the software processes information about that business and the people it deals with. Depending on the product and how it is configured, this may include:",
        },
        {
          ul: [
            "Business customers and their staff — names, contact details, login details, roles and activity in the system.",
            "Business employees — for workforce or payroll features, information the employer enters, such as employment and pay details.",
            "End customers — for example people who order from a restaurant: name, phone number, delivery address, order and transaction details.",
            "WhatsApp users — see section 4.",
            "Documents — files uploaded to the system, such as invoices, tenders or contracts, which may contain personal information.",
            "Transaction information — orders, payments, invoices and refunds. Card details are handled by the payment provider, not stored by our software, where a payment provider is used.",
            "Support communications — messages and call notes when you ask us for help.",
            "Technical logs — records of system activity used for security, troubleshooting and audit.",
          ],
        },
        {
          p: "Some deployments are built to process more sensitive categories of information. We process these only where a deployment is set up to do so, and only under the business customer's lawful basis:",
        },
        {
          ul: [
            "Camera footage — where an AI camera monitoring deployment processes video from the customer's cameras.",
            "Biometric information — for example facial recognition, only where a deployment processes it (see section 6).",
            "Location and fleet data — where a fleet or vehicle deployment processes vehicle or driver location.",
            "Utility consumption data — where a metering deployment processes water or electricity readings linked to a property or person.",
          ],
        },
      ],
    },
    {
      id: "whatsapp-users",
      heading: "4. WhatsApp users",
      blocks: [
        {
          p: "If you message a business that uses our WhatsApp ordering software, the WhatsApp Business Platform (provided by Meta) delivers your messages to our software, which helps the business reply and take your order. We receive your WhatsApp phone number, your WhatsApp profile name, the content of your messages, message timestamps and identifiers, and anything you choose to tell the business, such as your name or delivery address.",
        },
        {
          p: "We do not receive your contact list or other information from your phone beyond what WhatsApp sends in your conversation with the business. Replies may be generated or assisted by AI. Your use of WhatsApp itself is also governed by WhatsApp's own terms and privacy policy.",
        },
        {
          callout:
            "Replying STOP (or a similar opt-out word) stops automated messages to you. It does not delete your information. To ask for deletion, follow the steps on our [Data Deletion](/data-deletion) page.",
          title: "Stopping messages is not the same as deletion",
        },
      ],
    },
    {
      id: "responsible-party-and-operator",
      heading: "5. Who is responsible for your information",
      blocks: [
        {
          p: "For the marketing website (Part A), NextGen Intelligence is the responsible party.",
        },
        {
          p: "For our software (Part B), the business that uses the software is generally the responsible party — it decides why your information is collected — and we generally act as its operator, processing information on its behalf and on its instructions (POPIA sections 20 and 21). The exact roles depend on the arrangement with each business and may be recorded in our agreement with it. For information about our own business customers and their users, such as account and billing details, we are the responsible party.",
        },
        {
          p: "If you are an end customer, the quickest way to exercise your rights is usually to contact the business you dealt with. You can also contact us and we will help, or pass your request to that business.",
        },
      ],
    },
    {
      id: "special-personal-information",
      heading: "6. Special personal information and biometrics",
      blocks: [
        {
          p: "POPIA treats some information as special personal information, including biometric information, health information and information about criminal behaviour (sections 26 to 33). It may only be processed under the specific grounds the Act allows, such as consent or where processing is necessary to establish, exercise or defend a right or obligation in law.",
        },
        {
          ul: [
            "We do not process special personal information on the marketing website.",
            "Where a deployment uses facial recognition or other biometric processing, the business customer is responsible for having a lawful ground under POPIA, giving people appropriate notice and, where required, obtaining prior authorisation from the Information Regulator (section 57).",
            "We expect such deployments to be limited to a defined purpose, with access restricted and human review of results. See our [Responsible AI Policy](/responsible-ai).",
          ],
        },
      ],
    },
    {
      id: "purposes-and-grounds",
      heading: "7. Purposes and lawful grounds",
      blocks: [
        { p: "We process personal information to:" },
        {
          ul: [
            "provide, operate and support the software our customers use;",
            "respond to enquiries and support requests;",
            "manage customer accounts, billing and contracts;",
            "keep our systems secure, prevent fraud and abuse, and keep audit records;",
            "improve the reliability and features of our services; and",
            "comply with legal obligations.",
          ],
        },
        {
          p: "Our grounds under POPIA section 11 include performing a contract or taking steps towards one, complying with the law, our or a third party's legitimate interests, and consent where we rely on it. When we act as an operator, the business customer determines the ground for processing.",
        },
        {
          p: "We aim to collect only what is adequate, relevant and not excessive for the purpose (data minimisation), and we do not sell personal information.",
        },
      ],
    },
    {
      id: "ai-processing",
      heading: "8. AI processing",
      blocks: [
        {
          p: "Some features use AI models to understand messages, draft replies, read documents or analyse images. To do this, the relevant content may be sent to an AI model provider that processes it on our behalf. Which provider is used, and its terms on retention and use of data, depend on the product and deployment. AI output can be wrong, and our software is designed so that people can review and correct it. We do not use AI to make decisions about you that have legal or similarly significant effects based solely on automated processing, except as permitted by POPIA section 71. More detail is in our [Responsible AI Policy](/responsible-ai).",
        },
      ],
    },
    {
      id: "service-providers",
      heading: "9. Service providers and sharing",
      blocks: [
        { p: "We share personal information only as needed, with:" },
        {
          ul: [
            "the business you are dealing with, where you use our software to interact with it;",
            "service providers that host or support our services, such as cloud hosting, email delivery, messaging (including Meta for WhatsApp), payment and AI model providers, who process it on our behalf;",
            "integration partners a business customer chooses to connect, such as delivery marketplaces or accounting software; and",
            "authorities, courts or others where the law requires or permits it.",
          ],
        },
        {
          p: "We require service providers that act on our behalf to keep personal information confidential and secure. A current list of the main providers for a product is available on request.",
        },
      ],
    },
    {
      id: "international-transfers",
      heading: "10. Transfers outside South Africa",
      blocks: [
        {
          p: "Some of our service providers, including cloud, email, messaging and AI providers, may store or process information outside South Africa. When personal information is transferred outside the country, we do so only as POPIA section 72 allows — for example where the recipient is bound by law, binding corporate rules or an agreement that gives an adequate level of protection, or where the transfer is necessary to perform a contract with you or you have consented.",
        },
      ],
    },
    {
      id: "retention",
      heading: "11. How long we keep information",
      blocks: [
        {
          p: "We keep personal information only for as long as we need it for the purpose it was collected, unless a longer period is required or allowed by law, by our agreement with a business customer, or for the establishment or defence of legal claims (POPIA section 14). Website enquiries are kept for as long as needed to deal with them and any resulting relationship. Records of marketing consent and of opt-outs are kept for as long as needed to show that we respected your choice. Information we process for a business customer is kept according to that customer's instructions and our agreement with it. When information is no longer needed, we delete, destroy or de-identify it.",
        },
      ],
    },
    {
      id: "security-safeguards",
      heading: "12. Security safeguards",
      blocks: [
        {
          p: "We take appropriate, reasonable technical and organisational measures to protect personal information against loss, damage and unauthorised access (POPIA section 19). These include encrypted connections to our websites and services, access controls based on user roles, separation of each business customer's data in our multi-customer software, and audit records of important actions. No system is completely secure, and we review our safeguards as risks change. Our [Trust](/trust) information describes our approach in more detail.",
        },
      ],
    },
    {
      id: "security-incidents",
      heading: "13. Security incidents",
      blocks: [
        {
          p: "If we have reasonable grounds to believe that personal information has been accessed or acquired by an unauthorised person, we will notify the Information Regulator and affected people as POPIA section 22 requires, or — where we act as an operator — notify the business customer immediately so that it can meet its obligations.",
        },
      ],
    },
    {
      id: "your-rights",
      heading: "14. Your rights",
      blocks: [
        { p: "Under POPIA you have the right to:" },
        {
          ul: [
            "ask whether we hold personal information about you and request access to it (section 23);",
            "ask us to correct, update or delete information that is inaccurate, irrelevant, excessive, out of date, incomplete, misleading or unlawfully obtained, or that we are no longer authorised to keep (section 24);",
            "object to processing based on legitimate interests, and to processing for direct marketing (section 11(3));",
            "withdraw consent where we rely on it, without affecting processing before withdrawal; and",
            "lodge a complaint with the Information Regulator.",
          ],
        },
        {
          p: "To make a request, email [info@nextgenintelligence.co.za](mailto:info@nextgenintelligence.co.za). We may need to verify your identity first. For deletion requests, see our [Data Deletion](/data-deletion) page. Some access requests may be subject to the Promotion of Access to Information Act 2 of 2000.",
        },
      ],
    },
    {
      id: "direct-marketing",
      heading: "15. Direct marketing",
      blocks: [
        {
          p: "We only send direct marketing by electronic communication (such as email, SMS or WhatsApp) to people who have consented, or to our existing customers about similar products and services, as POPIA section 69 allows. Every marketing message gives you a way to opt out. Business customers that use our software to message their own customers are responsible for meeting the same requirements.",
        },
      ],
    },
    {
      id: "children",
      heading: "16. Children",
      blocks: [
        {
          p: "Our website and services are aimed at businesses and adults. We do not knowingly collect personal information from children through the website. If a business customer's deployment may process children's information, that customer is responsible for meeting POPIA's requirements for children (sections 34 and 35), including consent from a competent person where required. If you believe we hold a child's information without a lawful basis, please contact us.",
        },
      ],
    },
    {
      id: "information-regulator",
      heading: "17. The Information Regulator",
      blocks: [
        {
          p: "If you are not satisfied with how we have handled your personal information, you may complain to the Information Regulator (South Africa):",
        },
        {
          ul: [
            "Website: [inforegulator.org.za](https://inforegulator.org.za/)",
            "How to lodge a complaint: [inforegulator.org.za/complaints](https://inforegulator.org.za/complaints/)",
            "General enquiries: [enquiries@inforegulator.org.za](mailto:enquiries@inforegulator.org.za)",
          ],
        },
        { p: "We would appreciate the chance to resolve your concern first." },
      ],
    },
    {
      id: "changes",
      heading: "18. Changes to this policy",
      blocks: [
        {
          p: "We may update this policy. The version and effective date at the top show the current version. We will tell business customers about material changes that affect them.",
        },
      ],
    },
    {
      id: "privacy-enquiries",
      heading: "19. Privacy enquiries",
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
