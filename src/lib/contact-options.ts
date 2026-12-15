/** Contact form options — no validation library, so the form page stays light. Validated by contact-schema.ts. */
/**
 * Shared by the contact form (client) and the /api/contact Worker (server).
 * Every solution slug used in a "Book a demo" link must be a topic value (a test checks this).
 * Old values (demo, partnership, custom-software …) stay valid so existing links keep working.
 */
export const contactTopics = [
  { value: "general-consultation", label: "Free business and technology consultation", group: "General" },
  { value: "demo", label: "General demo request", group: "General" },
  { value: "restaurant-pos", label: "Restaurant POS", group: "Hospitality and retail" },
  { value: "whatsapp-ordering", label: "AI WhatsApp ordering", group: "Hospitality and retail" },
  { value: "inventory-management", label: "Retail and inventory management", group: "Hospitality and retail" },
  { value: "gym-management", label: "Gym management", group: "Hospitality and retail" },
  { value: "proplyst", label: "Proplyst property management", group: "Property and infrastructure" },
  { value: "smart-utility-metering", label: "Smart utility metering", group: "Property and infrastructure" },
  { value: "cemetery-management", label: "Cemetery and memorial park management", group: "Property and infrastructure" },
  { value: "construction", label: "Construction management", group: "Construction and industrial" },
  { value: "ai-procurement", label: "Procurement automation", group: "Construction and industrial" },
  { value: "industrial-ai-monitoring", label: "Industrial AI monitoring", group: "Construction and industrial" },
  { value: "construction-visualisation", label: "3D visualisation and animation", group: "Construction and industrial" },
  { value: "fleet-governance", label: "Fleet governance", group: "Fleet and workforce" },
  { value: "workforce-payroll", label: "Workforce and payroll support", group: "Fleet and workforce" },
  { value: "ai-agents", label: "AI agents and automation", group: "AI and security" },
  { value: "ai-vision-security", label: "AI camera security", group: "AI and security" },
  { value: "custom-software", label: "Custom software development", group: "Services" },
  { value: "systems-integration", label: "Systems integration", group: "Services" },
  { value: "cybersecurity", label: "Cybersecurity consulting", group: "Services" },
  { value: "research-partnership", label: "Research partnership", group: "Other" },
  { value: "partnership", label: "Business partnership", group: "Other" },
  { value: "technical-support", label: "Technical support (existing customers)", group: "Other" },
  { value: "other", label: "Something else", group: "Other" },
] as const;

export const contactIndustries = [
  "Hospitality",
  "Retail or wholesale",
  "Property",
  "Construction",
  "Industrial or manufacturing",
  "Security",
  "Logistics or transport",
  "Professional services",
  "Fitness",
  "Other",
] as const;

export const preferredContactOptions = ["email", "phone"] as const;

export type ContactTopic = (typeof contactTopics)[number]["value"];

export const topicLabel = (v: string) => contactTopics.find((t) => t.value === v)?.label ?? v;
