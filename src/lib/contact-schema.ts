import { z } from "zod";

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
const topicValues = contactTopics.map((t) => t.value) as [ContactTopic, ...ContactTopic[]];

const singleLine = (s: string) => s.replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim();

export const contactSchema = z.object({
  name: z
    .string()
    .transform(singleLine)
    .pipe(z.string().min(2, "Please enter your name.").max(100, "Name is too long.")),
  email: z
    .string()
    .trim()
    .max(254, "Email is too long.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long.")
    .regex(/^[+()\d\s-]*$/, "Use digits, spaces and + only.")
    .optional()
    .default(""),
  company: z.string().transform(singleLine).pipe(z.string().max(120, "Company name is too long.")).optional().default(""),
  topic: z.enum(topicValues, { errorMap: () => ({ message: "Please choose a topic." }) }),
  industry: z.union([z.enum(contactIndustries), z.literal("")]).optional().default(""),
  preferredContact: z.union([z.enum(preferredContactOptions), z.literal("")]).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(3000, "Message is too long (3000 characters max)."),
  /** First-touch referral category (src/lib/referral.ts) — analytics only */
  source: z.string().max(200).optional().default(""),
  /** Honeypot — must stay empty */
  website: z.string().max(0).optional().default(""),
  /** ms timestamp when the form was rendered */
  startedAt: z.number().int().nonnegative().optional(),
  turnstileToken: z.string().max(2048).optional(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

export const topicLabel = (v: string) => contactTopics.find((t) => t.value === v)?.label ?? v;
