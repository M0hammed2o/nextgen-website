/**
 * Page titles and descriptions for non-product pages — used by <Seo> at runtime and by
 * scripts/seo at build time. Product and service pages take theirs from solutions/services.
 * Legal pages fall back to their LegalDoc title/summary.
 */
export interface PageMeta {
  title: string;
  description: string;
  noindex?: boolean;
}

export const pageMeta: Record<string, PageMeta> = {
  "/": {
    title: "NextGen Intelligence — AI, Software & Automation, Durban",
    description:
      "NextGen Intelligence develops intelligent software, AI and automation for South African businesses: restaurant POS, WhatsApp AI ordering, property, construction, fleet, industrial AI and custom systems.",
  },
  "/solutions": {
    title: "Solutions — Industry Software Platforms",
    description:
      "Software platforms for hospitality, retail, property, construction, industrial operations, fleet, workforce and security — each with honest availability labels.",
  },
  "/services": {
    title: "Services — Custom Software, AI & Consulting",
    description:
      "Custom software development, business and technology consulting, systems integration, AI development and cybersecurity consulting from Durban, South Africa.",
  },
  "/our-work": {
    title: "Our Work — Projects and Case Studies",
    description:
      "Client implementations across construction, industrial AI, manufacturing, retail, property, fleet and fitness — including HMH Group, Bevline, Paintech and Muscle Factory — with honest status labels.",
  },
  "/about": {
    title: "About NextGen Intelligence",
    description:
      "NextGen Intelligence is a Durban technology company combining software engineering, artificial intelligence and business transformation for South African organisations.",
  },
  "/research": {
    title: "Research and Innovation — Computer Vision, Edge AI & Drones",
    description:
      "NextGen Intelligence research in computer vision, industrial AI monitoring, edge AI, connected infrastructure and autonomous drone systems — clearly labelled as research.",
  },
  "/partnerships": {
    title: "Strategic Partnerships and Autonomous Systems",
    description:
      "Collaborate with NextGen Intelligence on drone systems, computer vision and AI for security, industrial, logistics, medical and infrastructure applications. Research stage.",
  },
  "/insights": {
    title: "Knowledge Centre — Software, AI and Operations Guides",
    description:
      "Practical, sourced guides from NextGen Intelligence on WhatsApp AI ordering, property technology, smart metering, construction procurement, AI cameras, fleet governance and AI agents.",
  },
  "/trust": {
    title: "Trust and Security",
    description:
      "How NextGen Intelligence approaches data privacy, secure development, access control, responsible AI, biometrics and vulnerability reporting — controls separated from objectives.",
  },
  "/faq": {
    title: "Frequently Asked Questions",
    description: "Answers about working with NextGen Intelligence: free consultations, pricing, product status labels, GenBridge and Proplyst, data and security.",
  },
  "/support": {
    title: "Customer Support",
    description: "Support contacts and platform sign-in links for NextGen Intelligence customers.",
  },
  "/pricing": {
    title: "Pricing Approach",
    description:
      "NextGen Intelligence pricing: a free, no-obligation consultation and quotes tailored to your setup. Third-party messaging and payment fees explained upfront.",
  },
  "/contact": {
    title: "Contact — Book a Free Consultation",
    description:
      "Contact NextGen Intelligence in Durban to book a free technology consultation or a demonstration of our restaurant, property, construction, fleet and AI solutions.",
  },
  "/privacy": {
    title: "Privacy Policy",
    description: "How NextGen Intelligence collects, uses and protects personal information on its website and software platforms, in line with POPIA.",
  },
  "/terms": {
    title: "Terms and Conditions",
    description: "Terms for using the NextGen Intelligence website, software services, custom development and consulting engagements.",
  },
  "/data-deletion": {
    title: "Data Deletion Instructions",
    description: "How to ask NextGen Intelligence to delete your personal information, including WhatsApp ordering data, and how this differs from opting out of messages.",
  },
  "/cookies": {
    title: "Cookie Policy",
    description: "The cookies and similar technologies used on the NextGen Intelligence website.",
  },
  "/acceptable-use": {
    title: "Acceptable Use Policy",
    description: "Rules for acceptable use of NextGen Intelligence software, messaging and AI services.",
  },
  "/responsible-ai": {
    title: "Responsible AI Policy",
    description: "How NextGen Intelligence designs, tests and oversees artificial intelligence in its products and client work.",
  },
  "/payment/success": { title: "Returned from payment", description: "You have returned from the payment page. Your order is confirmed once the payment provider confirms payment.", noindex: true },
  "/payment/cancelled": { title: "Payment cancelled", description: "Your payment was cancelled.", noindex: true },
  "*": { title: "Page not found", description: "The page you were looking for could not be found.", noindex: true },
  "/founder": {
    title: "Mohammed Moosa — Software Engineering Portfolio",
    description:
      "Mohammed Moosa, founder of NextGen Intelligence in Durban: enterprise software, AI agents, computer vision and industrial monitoring. Studying BCIS Application Development.",
  },
  "/genbridge": {
    title: "GenBridge — Proplyst, Fleet Governance & Construction",
    description:
      "Proplyst property management, GenBridge Fleet Governance and GenBridge Construction are platforms of GENBRIDGE (Pty) Ltd, a South African technology company.",
  },
};
