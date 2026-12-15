import type { LegalDoc } from "../types";

/** Acceptable Use Policy — approved by the owner 2026-12-13. Forms part of the Terms of Service. */
export const acceptableUse: LegalDoc = {
  path: "/acceptable-use",
  title: "Acceptable Use Policy",
  summary: "What you may not do with the NextGen Intelligence website and services.",
  effectiveDate: "2026-12-13",
  version: "1.0",
  approval: "approved", // owner approval 2026-12-13 (docs/LEGAL_REVIEW.md),
  sections: [
    {
      id: "purpose",
      heading: "1. Purpose",
      blocks: [
        {
          p: "This policy forms part of our [Terms of Service](/terms) and applies to everyone who uses our website and services, including business customers, their staff and anyone they give access to. Customers are responsible for their users following it.",
        },
      ],
    },
    {
      id: "unlawful-and-harmful-use",
      heading: "2. Unlawful or harmful use",
      blocks: [
        { p: "You may not use our services to:" },
        {
          ul: [
            "break any law, including POPIA, the Consumer Protection Act, ECTA or the Cybercrimes Act 19 of 2020;",
            "commit fraud, mislead people or impersonate anyone;",
            "harass, threaten, abuse or discriminate unfairly against anyone;",
            "publish or send content that is unlawful, defamatory, hateful or infringes someone else's rights; or",
            "process personal information without a lawful basis.",
          ],
        },
      ],
    },
    {
      id: "messaging",
      heading: "3. Messaging and WhatsApp",
      blocks: [
        {
          ul: [
            "No spam or unsolicited bulk messages.",
            "No marketing messages without the consent POPIA section 69 and WhatsApp's policies require.",
            "Honour opt-out requests promptly.",
            "Follow Meta's and WhatsApp's business terms and policies.",
          ],
        },
      ],
    },
    {
      id: "surveillance-and-biometrics",
      heading: "4. Cameras, biometrics and location",
      blocks: [
        {
          p: "Where you use camera monitoring, facial or number plate recognition, or location tracking, you must have a lawful basis, give people the notices the law requires, obtain any required authorisation from the Information Regulator, and use the system only for the defined purpose it was deployed for. You may not use these features for covert or unlawful surveillance, to track individuals without a lawful basis, or to make decisions about people based solely on automated results without human review.",
        },
      ],
    },
    {
      id: "security-and-integrity",
      heading: "5. Security and system integrity",
      blocks: [
        { p: "You may not:" },
        {
          ul: [
            "try to access accounts, data or systems you are not authorised to use, including another business's data;",
            "probe, scan or test our systems for vulnerabilities without our written permission (see the responsible disclosure information on our [Trust](/trust) page);",
            "bypass usage limits, authentication or other security controls;",
            "introduce malware or overload our systems; or",
            "scrape, copy, reverse engineer or resell the services except as the law expressly allows or we agree in writing.",
          ],
        },
      ],
    },
    {
      id: "ai-features",
      heading: "6. AI features",
      blocks: [
        {
          p: "You may not use AI features to generate unlawful or deceptive content, to pass off automated replies as legal, medical or financial advice, or to deceive people about whether they are dealing with a person when the law or a platform's policies require you to disclose it. See our [Responsible AI Policy](/responsible-ai).",
        },
      ],
    },
    {
      id: "enforcement",
      heading: "7. Enforcement and reporting",
      blocks: [
        {
          p: "If we reasonably believe this policy has been broken, we may remove content, suspend access or take other steps described in our [Terms of Service](/terms) and your agreement, and we may report unlawful activity to the authorities. To report misuse, email [info@nextgenintelligence.co.za](mailto:info@nextgenintelligence.co.za).",
        },
      ],
    },
  ],
};
