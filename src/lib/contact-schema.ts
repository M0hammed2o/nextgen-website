import { z } from "zod";

import { contactIndustries, contactTopics, preferredContactOptions, topicLabel, type ContactTopic } from "./contact-options";

export { contactIndustries, contactTopics, preferredContactOptions, topicLabel, type ContactTopic };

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
  consultation: z.boolean().optional().default(false),
  /** Optional, separate from the enquiry (POPIA s69): never pre-ticked */
  marketingConsent: z.boolean().optional().default(false),
  idempotencyKey: z.string().max(64).optional().default(""),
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

