import { z } from "zod";

/** Shared by the contact form (client) and the /api/contact Worker (server). */
export const contactTopics = [
  { value: "restaurant-pos", label: "Restaurant POS" },
  { value: "whatsapp-ordering", label: "AI WhatsApp ordering" },
  { value: "gym-management", label: "Gym management" },
  { value: "proplyst", label: "Proplyst property management" },
  { value: "fleet-governance", label: "Fleet governance" },
  { value: "construction", label: "Construction software" },
  { value: "inventory-management", label: "Inventory management" },
  { value: "workforce-payroll", label: "Workforce & payroll" },
  { value: "custom-software", label: "Custom software development" },
  { value: "ai-vision-security", label: "AI camera security monitoring" },
  { value: "partnership", label: "Business partnership" },
  { value: "demo", label: "General demo request" },
  { value: "other", label: "Something else" },
] as const;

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
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(3000, "Message is too long (3000 characters max)."),
  /** Honeypot — must stay empty */
  website: z.string().max(0).optional().default(""),
  /** ms timestamp when the form was rendered */
  startedAt: z.number().int().nonnegative().optional(),
  turnstileToken: z.string().max(2048).optional(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

export const topicLabel = (v: string) => contactTopics.find((t) => t.value === v)?.label ?? v;
