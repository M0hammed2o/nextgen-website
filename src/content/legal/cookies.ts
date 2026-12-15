import type { LegalDoc } from "../types";

/** Cookie Policy — approved by the owner 2026-12-13. Based on the verified site: no analytics, no cookies set by our code, self-hosted fonts. */
export const cookies: LegalDoc = {
  path: "/cookies",
  title: "Cookie Policy",
  summary: "What cookies and similar technologies this website uses — in short, almost none, and no tracking.",
  effectiveDate: "2026-12-13",
  version: "1.0",
  approval: "approved", // owner approval 2026-12-13 (docs/LEGAL_REVIEW.md),
  sections: [
    {
      id: "summary",
      heading: "1. In short",
      blocks: [
        {
          callout:
            "The NextGen marketing website does not use analytics, advertising or tracking cookies, and our own code does not set cookies. That is why there is no cookie banner.",
          title: "No tracking",
        },
      ],
    },
    {
      id: "what-cookies-are",
      heading: "2. What cookies are",
      blocks: [
        {
          p: "Cookies are small text files a website stores in your browser. Similar technologies include local storage. They can be essential (needed for a site to work or stay secure) or optional (for example analytics or advertising).",
        },
      ],
    },
    {
      id: "what-we-use",
      heading: "3. What this website uses",
      blocks: [
        {
          ul: [
            "Hosting and security: our hosting and security provider, Cloudflare, may set strictly necessary cookies to protect the site against attacks and abuse.",
            "Spam protection: if the contact form uses Cloudflare Turnstile, Cloudflare may use strictly necessary technologies to check that a person, not a bot, is submitting the form.",
            "Fonts: our fonts are served from our own site, so no font provider receives information about your visit.",
          ],
        },
        {
          p: "We do not use Google Analytics or similar tools, social media pixels or advertising cookies on the marketing website.",
        },
      ],
    },
    {
      id: "software-platforms",
      heading: "4. Our software platforms",
      blocks: [
        {
          p: "The business software we provide (for example dashboards and staff apps) uses browser storage to keep you signed in and remember settings. These are necessary for the software to work. Separately operated platforms, including GenBridge platforms, have their own policies.",
        },
      ],
    },
    {
      id: "managing-cookies",
      heading: "5. Managing cookies",
      blocks: [
        {
          p: "You can block or delete cookies in your browser settings. Blocking strictly necessary cookies may stop parts of a site, such as the contact form, from working.",
        },
      ],
    },
    {
      id: "changes",
      heading: "6. Changes",
      blocks: [
        {
          p: "If we ever add optional cookies such as analytics, we will update this policy first and ask for your consent where the law requires it. Questions: [info@nextgenintelligence.co.za](mailto:info@nextgenintelligence.co.za). See also our [Privacy Policy](/privacy).",
        },
      ],
    },
  ],
};
