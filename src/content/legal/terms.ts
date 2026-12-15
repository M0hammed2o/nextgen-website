import type { LegalDoc } from "../types";

/**
 * Terms of Service — approved by the owner 2026-12-13. Every commercial term defers to the customer's signed agreement.
 * Owner and legal review items: docs/LEGAL_REVIEW.md.
 */
export const terms: LegalDoc = {
  path: "/terms",
  title: "Terms of Service",
  summary:
    "The general terms for using the NextGen Intelligence website and, where no signed agreement says otherwise, our software, development and consulting services.",
  effectiveDate: "2026-12-13",
  version: "2.0",
  approval: "approved", // owner approval 2026-12-13 (docs/LEGAL_REVIEW.md),
  sections: [
    {
      id: "company-information-and-definitions",
      heading: "1. Company information and definitions",
      blocks: [
        {
          p: "These terms are issued by NextGen Intelligence (Pty) Ltd, a private company based in Durban, KwaZulu-Natal, South Africa, registration number 2025/617826/07, with its physical address at 34 Peter Mokaba Ridge, Durban, KwaZulu-Natal (\"NextGen Intelligence\", \"we\", \"us\" or \"our\"). You can reach us at [info@nextgenintelligence.co.za](mailto:info@nextgenintelligence.co.za) or on +27 83 786 6021.",
        },
        { p: "In these terms:" },
        {
          ul: [
            "\"Website\" means nextgenintelligence.co.za and its pages.",
            "\"Services\" means any NextGen software, software-as-a-service (SaaS) platform, custom development, consulting, support or related service we provide.",
            "\"Customer\" means a business or organisation that has agreed to receive Services from us, and \"you\" means the Customer or a person using the Website or Services, as the context requires.",
            "\"Agreement\" means any signed service agreement, order form, quotation, statement of work or product-specific terms between you and us.",
            "\"Customer Data\" means information, including personal information, that a Customer or its users put into, or collect through, the Services.",
            "\"End Customer\" means a member of the public who interacts with a Customer through the Services, for example by ordering through WhatsApp.",
          ],
        },
      ],
    },
    {
      id: "acceptance-of-terms",
      heading: "2. Acceptance of these terms",
      blocks: [
        {
          p: "By using the Website you agree to the website-use parts of these terms. By signing an Agreement or using the Services, a Customer agrees to these terms as they apply to the Services. If you act for a business, you confirm that you have authority to bind it.",
        },
        {
          callout:
            "If you have a signed Agreement with us, that Agreement prevails over these general terms wherever they differ. These terms fill gaps; they do not replace or override what we agreed with you in writing.",
          title: "Signed agreements come first",
        },
        {
          p: "We may update these terms. The version and effective date at the top of this page show which version applies. Changes do not alter a signed Agreement unless that Agreement allows it or we both agree in writing.",
        },
      ],
    },
    {
      id: "scope-of-services",
      heading: "3. Scope of services and which terms apply",
      blocks: [
        { p: "We offer different kinds of work, and different terms govern each:" },
        {
          ul: [
            "Website use — governed by these terms, our [Privacy Policy](/privacy), [Cookie Policy](/cookies) and [Acceptable Use Policy](/acceptable-use).",
            "NextGen software and SaaS platforms (for example restaurant point of sale and AI WhatsApp ordering) — governed by your Agreement, these terms and any product-specific terms.",
            "Custom software development — governed by the quotation or statement of work for that engagement (see section 11).",
            "Consulting and advisory work — governed by the engagement letter or quotation for that work.",
            "Third-party services — governed by the third party's own terms (see sections 10 and 17).",
          ],
        },
        {
          callout:
            "Proplyst, GenBridge Fleet Governance and GenBridge Construction are platforms of GENBRIDGE (Pty) Ltd, a separate company. They are operated under GENBRIDGE's own terms and privacy notices, not these terms. Where our website describes them, it does so for information only.",
          title: "GenBridge platforms are operated separately",
        },
        {
          p: "Descriptions of products and features on the Website are general information, and some are marked as in testing, in development, on the roadmap or research. Only what is set out in your Agreement forms part of what we have agreed to deliver.",
        },
      ],
    },
    {
      id: "account-registration-and-security",
      heading: "4. Account registration and security",
      blocks: [
        {
          p: "Where a Service uses accounts, accounts may be created by us during onboarding or by the Customer. The Customer is responsible for:",
        },
        {
          ul: [
            "keeping passwords, PINs and other credentials confidential;",
            "giving access only to people who need it and removing access when it is no longer needed;",
            "activity under its accounts; and",
            "telling us promptly at [info@nextgenintelligence.co.za](mailto:info@nextgenintelligence.co.za) if it suspects unauthorised access.",
          ],
        },
      ],
    },
    {
      id: "user-responsibilities",
      heading: "5. Your responsibilities",
      blocks: [
        { p: "When you use the Services you must:" },
        {
          ul: [
            "give us accurate information and keep it up to date;",
            "comply with the law, including the Protection of Personal Information Act 4 of 2013 (POPIA), the Consumer Protection Act 68 of 2008 (CPA) and the Electronic Communications and Transactions Act 25 of 2002 (ECTA), where they apply to you;",
            "have a lawful basis for the personal information you collect or process through the Services, and give your own staff and customers any notices that the law requires;",
            "check information the Services produce before relying on it for important decisions (see section 16); and",
            "keep your own devices, networks and connected systems reasonably secure.",
          ],
        },
      ],
    },
    {
      id: "acceptable-use",
      heading: "6. Acceptable use",
      blocks: [
        {
          p: "You may not misuse the Website or Services. Our [Acceptable Use Policy](/acceptable-use) forms part of these terms and sets out what is not allowed, including spam, unlawful surveillance, attempts to access other customers' data and interfering with security controls.",
        },
      ],
    },
    {
      id: "software-licensing",
      heading: "7. Software licensing",
      blocks: [
        {
          p: "Unless your Agreement says otherwise, we grant the Customer a non-exclusive, non-transferable right to use the Services we make available to it, for its own business, for the period of its subscription or engagement. You may not resell, sublicense, copy, modify, reverse engineer or decompile the Services except where the law expressly allows it or we agree in writing.",
        },
      ],
    },
    {
      id: "subscription-arrangements",
      heading: "8. Subscription arrangements",
      blocks: [
        {
          p: "Subscription plans, what each plan includes, usage allowances, the subscription term and renewal arrangements are as set out in your order form or service agreement. The Website follows a consultation-based approach to pricing and does not itself form a subscription offer.",
        },
      ],
    },
    {
      id: "billing-and-payment",
      heading: "9. Billing and payment",
      blocks: [
        {
          p: "Fees, billing frequency, payment method, due dates and the consequences of late payment are as set out in your order form or service agreement. Unless stated otherwise, amounts are quoted in South African rand (ZAR). Whether amounts include VAT will be stated on your quotation or invoice.",
        },
      ],
    },
    {
      id: "third-party-charges",
      heading: "10. Third-party charges",
      blocks: [
        {
          p: "Some Services depend on services from other companies, such as messaging (for example the WhatsApp Business Platform), payment providers, delivery marketplaces, hosting or AI model providers. Those providers may charge fees, which may change. Your Agreement sets out whether such charges are included in our fees, passed through to you or paid by you directly to the provider.",
        },
      ],
    },
    {
      id: "custom-development-agreements",
      heading: "11. Custom development engagements",
      blocks: [
        {
          p: "Custom software, AI and integration projects are scoped individually. The quotation or statement of work for each project sets out the deliverables, milestones, acceptance process, fees, ownership of what is built and any warranty or support period. Estimates of time or effort are estimates, not guarantees, unless the statement of work says they are fixed. Changes in scope are handled as agreed in that document.",
        },
      ],
    },
    {
      id: "intellectual-property",
      heading: "12. Intellectual property",
      blocks: [
        {
          p: "We, or our licensors, own the Website, the Services and their underlying software, designs, documentation and branding, and any general tools, components or know-how we use across projects. Ownership of work created specifically for a Customer in a custom engagement is as set out in that engagement's statement of work or Agreement. Nothing on the Website transfers ownership of our intellectual property to you.",
        },
        {
          p: "Product names of other companies (including WhatsApp, Meta, Uber Eats and GenBridge platform names) belong to their owners and are used only to describe compatibility or relationships.",
        },
      ],
    },
    {
      id: "customer-data-ownership",
      heading: "13. Customer data",
      blocks: [
        {
          p: "As between you and us, the Customer owns its Customer Data. We use Customer Data to provide, secure, support and improve the Services for that Customer, as permitted by the Agreement and the law, and not for any other purpose. The Customer is responsible for the accuracy and lawfulness of the Customer Data it provides.",
        },
      ],
    },
    {
      id: "confidentiality",
      heading: "14. Confidentiality",
      blocks: [
        {
          p: "Each party will keep confidential the other's non-public business, technical and commercial information it receives, use it only for the purpose of the relationship, and disclose it only to people who need it for that purpose and are bound to keep it confidential, or where the law requires. This does not apply to information that is public through no fault of the receiving party or that it already lawfully had. A separate confidentiality or non-disclosure agreement, if signed, prevails.",
        },
      ],
    },
    {
      id: "data-protection",
      heading: "15. Data protection",
      blocks: [
        {
          p: "We process personal information in line with POPIA and our [Privacy Policy](/privacy). Where we process personal information on a Customer's behalf through the Services, the Customer is generally the responsible party and we act as its operator, processing that information only on its instructions and with appropriate security safeguards. The exact roles depend on the arrangement and may be recorded in the Agreement or a data processing agreement.",
        },
      ],
    },
    {
      id: "ai-generated-outputs",
      heading: "16. AI-generated outputs",
      blocks: [
        {
          p: "Some Services use artificial intelligence to draft replies, take orders, summarise documents, flag events or suggest actions. AI output can be incomplete, out of date or wrong. You are responsible for reviewing it before relying on it, especially for financial, legal, engineering, safety, security, employment or operational decisions. Our [Responsible AI Policy](/responsible-ai) explains how we approach this.",
        },
      ],
    },
    {
      id: "third-party-integrations",
      heading: "17. Third-party integrations",
      blocks: [
        {
          p: "The Services may connect to third-party products, such as messaging platforms, payment providers, delivery marketplaces, accounting software, cameras or meters. Your use of those products is governed by their providers' terms. We do not control them and are not responsible for their availability, changes to their features or pricing, or their handling of data, except to the extent the law or your Agreement provides otherwise. An integration's availability depends on the provider continuing to allow it.",
        },
      ],
    },
    {
      id: "whatsapp-business-platform",
      heading: "18. WhatsApp Business Platform",
      blocks: [
        {
          p: "Services that use WhatsApp rely on the WhatsApp Business Platform provided by Meta and are subject to Meta's and WhatsApp's business terms and policies in addition to these terms. A Customer using WhatsApp features must:",
        },
        {
          ul: [
            "only message people who have contacted the business or given the opt-in that WhatsApp's policies and the law require;",
            "honour opt-out requests promptly;",
            "not send marketing messages without the consent required by POPIA section 69 and WhatsApp's policies; and",
            "take responsibility for the content of messages sent from its business number, including automated and AI-generated replies.",
          ],
        },
        {
          p: "Meta may restrict or suspend a WhatsApp number or account for policy breaches, and we may suspend WhatsApp features where needed to protect the service or comply with Meta's requirements.",
        },
      ],
    },
    {
      id: "payment-processing",
      heading: "19. Payment processing",
      blocks: [
        {
          p: "Where the Services let a Customer accept payments from its own customers (for example through payment links), those payments are processed by third-party payment providers under their terms. Unless your Agreement says otherwise, we are not a party to the sale between the Customer and its End Customer, we do not hold those funds, and refunds and chargebacks are handled between the Customer, its End Customer and the payment provider.",
        },
      ],
    },
    {
      id: "software-availability",
      heading: "20. Software availability",
      blocks: [
        {
          p: "We work to keep the Services available and reliable, but we do not promise uninterrupted or error-free operation. Any availability commitment or service level applies only if it is set out in your Agreement. The Services depend on the internet, hosting providers and third-party platforms that are outside our control.",
        },
      ],
    },
    {
      id: "maintenance-and-updates",
      heading: "21. Maintenance and updates",
      blocks: [
        {
          p: "We may maintain, update or change the Services, including to fix defects, improve security, comply with law or respond to changes by third-party providers. Where maintenance is planned and likely to affect you materially, we will try to give reasonable notice. Notice periods, if any, are as set out in your Agreement.",
        },
      ],
    },
    {
      id: "technical-support",
      heading: "22. Technical support",
      blocks: [
        {
          p: "Support channels, hours and response times are as set out in your order form or service agreement. If nothing is set out, you can contact us at [info@nextgenintelligence.co.za](mailto:info@nextgenintelligence.co.za) or +27 83 786 6021 and we will respond as soon as we reasonably can.",
        },
      ],
    },
    {
      id: "suspension-and-termination",
      heading: "23. Suspension and termination",
      blocks: [
        {
          p: "We may suspend access to the Services, in whole or in part, where reasonably necessary to address a security threat, a serious breach of these terms or the [Acceptable Use Policy](/acceptable-use), unlawful use, a requirement of a third-party platform (such as Meta), or non-payment as provided in your Agreement. Where practical we will tell you first and restore access once the issue is resolved.",
        },
        {
          p: "Termination rights, notice periods and what happens on termination are as set out in your Agreement. Nothing in these terms limits a right to terminate that the law gives you.",
        },
      ],
    },
    {
      id: "cancellation-and-refunds",
      heading: "24. Cancellation and refunds",
      blocks: [
        {
          p: "How a subscription or engagement may be cancelled, and whether any amount is refundable, are as set out in your order form or service agreement. This does not limit any cancellation or refund right that the CPA or ECTA gives you where those Acts apply (see section 27).",
        },
      ],
    },
    {
      id: "data-export-and-retention",
      heading: "25. Data export and retention",
      blocks: [
        {
          p: "Customers may ask for a copy of their Customer Data during the relationship and on termination, in the formats the Service supports or as agreed. After termination we delete or anonymise Customer Data within a reasonable period, except where the law requires us to keep it or the Agreement sets a specific period. Our [Privacy Policy](/privacy) and [Data Deletion](/data-deletion) page explain how requests are handled.",
        },
      ],
    },
    {
      id: "limitation-of-liability",
      heading: "26. Limitation of liability",
      blocks: [
        {
          p: "To the extent the law allows, and subject to your Agreement:",
        },
        {
          ul: [
            "we are not liable for indirect or consequential loss, including loss of profit, revenue, goodwill or business opportunity;",
            "we are not liable for loss caused by third-party services, your own systems or instructions, or decisions made in reliance on AI output without appropriate review; and",
            "any limit on the total amount of our liability is as set out in your Agreement.",
          ],
        },
        {
          p: "Nothing in these terms excludes or limits liability that cannot lawfully be excluded or limited, including liability for gross negligence or fraud, or rights you have under the CPA where it applies.",
        },
      ],
    },
    {
      id: "statutory-consumer-rights",
      heading: "27. Your statutory rights",
      blocks: [
        {
          p: "Most of our Services are supplied to businesses. The CPA generally does not protect a juristic person (such as a company) whose asset value or annual turnover is at or above the threshold set by the Minister, currently R2 million. If you are a natural person, or a smaller juristic person, the CPA may apply to you, and ECTA's consumer protection provisions may apply to electronic transactions with natural persons. Nothing in these terms is intended to take away rights those Acts give you, and any provision is limited to the extent necessary to comply with them.",
        },
      ],
    },
    {
      id: "governing-law",
      heading: "28. Governing law",
      blocks: [
        {
          p: "These terms are governed by the law of the Republic of South Africa.",
        },
      ],
    },
    {
      id: "dispute-resolution",
      heading: "29. Dispute resolution",
      blocks: [
        {
          p: "If a dispute arises, please contact us first so that we can try to resolve it in good faith. If it cannot be resolved that way, either party may refer it to a South African court with jurisdiction, or to any other dispute-resolution process set out in your Agreement. Nothing here prevents you from approaching a regulator or ombud that has jurisdiction, such as the National Consumer Commission or the Information Regulator.",
        },
      ],
    },
    {
      id: "contact-information",
      heading: "30. Contact",
      blocks: [
        {
          ul: [
            "NextGen Intelligence (Pty) Ltd",
            "Registration number: 2025/617826/07",
            "Physical address: 34 Peter Mokaba Ridge, Durban, KwaZulu-Natal, South Africa",
            "Email: [info@nextgenintelligence.co.za](mailto:info@nextgenintelligence.co.za)",
            "Phone: +27 83 786 6021",
          ],
        },
      ],
    },
  ],
};
