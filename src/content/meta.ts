/** Page titles and descriptions — used by <Seo> at runtime and by scripts/seo at build time. */
export interface PageMeta {
  title: string;
  description: string;
  noindex?: boolean;
}

export const pageMeta: Record<string, PageMeta> = {
  "/": {
    "title": "NextGen Intelligence — Business Software & Automation, Durban",
    "description": "NextGen Intelligence builds practical business software in Durban, South Africa: restaurant POS and AI WhatsApp ordering, gym, inventory, payroll, property, fleet, construction and custom systems."
  },
  "/solutions": {
    "title": "Software Solutions",
    "description": "Restaurant POS, AI WhatsApp ordering, gym management, inventory, payroll, Proplyst property management, fleet governance, construction and custom software."
  },
  "/our-work": {
    "title": "Our Work — Client Projects",
    "description": "Systems NextGen Intelligence has built for Muscle Factory, Midlands Builders Supply, MNJ Systems, Mirai Construction, HMH Group and others — with honest deployment status."
  },
  "/about": {
    "title": "About NextGen Intelligence",
    "description": "NextGen Intelligence is a Durban-based software engineering company building practical, affordable business software and automation for South African businesses."
  },
  "/innovation": {
    "title": "Research & Innovation — Autonomous Drone Systems",
    "description": "NextGen Intelligence's long-term research into autonomous drone systems: simulation, AI mission planning and fleet coordination. Research only — not a commercial service."
  },
  "/pricing": {
    "title": "Pricing Approach",
    "description": "NextGen Intelligence pricing: free consultation and quotes tailored to your setup, with a mission to make sophisticated business software affordable."
  },
  "/contact": {
    "title": "Contact — Book a Demo",
    "description": "Contact NextGen Intelligence in Durban to book a demo or discuss restaurant POS, property, fleet, gym, construction, inventory or custom software."
  },
  "/privacy": {
    "title": "Privacy Policy",
    "description": "How NextGen Intelligence collects, uses and protects personal information, in line with POPIA and WhatsApp Business requirements."
  },
  "/terms": {
    "title": "Terms & Conditions",
    "description": "Terms and conditions for using NextGen Intelligence websites, dashboards and WhatsApp-integrated services."
  },
  "/data-deletion": {
    "title": "Data Deletion",
    "description": "How to request deletion of your personal data from the NextGen AI Platform and WhatsApp-integrated services."
  },
  "/payment/success": {
    "title": "Payment received",
    "description": "Your payment was received.",
    "noindex": true
  },
  "/payment/cancelled": {
    "title": "Payment cancelled",
    "description": "Your payment was cancelled.",
    "noindex": true
  },
  "*": {
    "title": "Page not found",
    "description": "The page you were looking for could not be found.",
    "noindex": true
  },
  "/founder": {
    "title": "Mohammed Moosa — Software Engineering Portfolio",
    "description": "Mohammed Moosa: software developer, BCIS Application Development student and founder of NextGen Intelligence. Case studies in multi-tenant SaaS, AI ordering and payment integrations."
  },
  "/genbridge": {
    "title": "GenBridge — Proplyst, Fleet Governance & Construction",
    "description": "Proplyst property management, GenBridge Fleet Governance and GenBridge Construction are platforms of GENBRIDGE (Pty) Ltd, a South African technology company."
  }
};
