import type { LegalDoc } from "../types";

/** Responsible AI Policy — approved by the owner 2026-12-13. Principles and practices; no certification or training-data guarantees. */
export const responsibleAi: LegalDoc = {
  path: "/responsible-ai",
  title: "Responsible AI Policy",
  summary: "How NextGen Intelligence designs and deploys AI features, and what we expect of the businesses that use them.",
  effectiveDate: "2026-12-13",
  version: "1.0",
  approval: "approved", // owner approval 2026-12-13 (docs/LEGAL_REVIEW.md),
  sections: [
    {
      id: "our-approach",
      heading: "1. Our approach",
      blocks: [
        {
          p: "We use AI to take repetitive work off people — answering routine questions, taking orders, reading documents, spotting events on cameras — not to replace human judgement on decisions that matter. This policy sets out the principles we build to. It describes our approach; it is not a certification.",
        },
      ],
    },
    {
      id: "human-oversight",
      heading: "2. People stay in charge",
      blocks: [
        {
          ul: [
            "AI suggests; a person decides on anything consequential, such as approving money, accepting a tender, disciplining an employee or acting on a security alert.",
            "Our systems are designed to let people review, correct and override AI output.",
            "We do not build features that make decisions about people with legal or similarly significant effects based solely on automated processing, except as POPIA section 71 permits.",
          ],
        },
      ],
    },
    {
      id: "accuracy-and-limits",
      heading: "3. Accuracy and limits",
      blocks: [
        {
          callout:
            "AI output can be wrong, incomplete or out of date. Check it before relying on it, especially for financial, legal, engineering, safety, security and operational decisions.",
          title: "Always review AI output",
        },
        {
          p: "Where practical, we show the source an answer came from, and we prefer fixed rules over AI for calculations such as prices, totals and payments.",
        },
      ],
    },
    {
      id: "transparency",
      heading: "4. Transparency",
      blocks: [
        {
          p: "We label AI features in our software and describe on our website which capabilities are live, in testing, in development or research. Businesses that use AI to talk to their customers, for example through WhatsApp, should make clear that replies may be automated where the law or platform policies require it.",
        },
      ],
    },
    {
      id: "privacy-and-data",
      heading: "5. Privacy and data",
      blocks: [
        {
          p: "We send AI model providers only the information a feature needs, and we process personal information as described in our [Privacy Policy](/privacy). Which AI provider a product uses, and that provider's terms on retaining and using data, depend on the product and deployment; business customers can ask us for these details.",
        },
      ],
    },
    {
      id: "biometrics-and-surveillance",
      heading: "6. Biometrics and camera AI",
      blocks: [
        {
          ul: [
            "Facial recognition and similar biometric features are only deployed for a defined, lawful purpose agreed with the customer.",
            "The customer is responsible for its lawful basis, notices to people and any authorisation required from the Information Regulator.",
            "Alerts are reviewed by a person before action is taken against anyone.",
            "We do not support covert or unlawful surveillance. See our [Acceptable Use Policy](/acceptable-use).",
          ],
        },
      ],
    },
    {
      id: "fairness-and-safety",
      heading: "7. Fairness, security and testing",
      blocks: [
        {
          p: "We test AI features before release, watch for errors and unfair outcomes, restrict what automated agents are allowed to do, and keep records of significant AI actions where the system supports it. We treat attempts to manipulate AI features, such as instructions hidden in documents or messages, as a security risk.",
        },
      ],
    },
    {
      id: "concerns",
      heading: "8. Raising a concern",
      blocks: [
        {
          p: "If you think an AI feature has produced a harmful or unfair result, email [info@nextgenintelligence.co.za](mailto:info@nextgenintelligence.co.za). We will look into it and, where needed, change how the feature works.",
        },
      ],
    },
  ],
};
