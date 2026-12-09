import type { Status } from "./site";

export interface Project {
  id: string;
  /** Public client or project name. Use a neutral description when a name is not approved. */
  name: string;
  nameIsClient: boolean;
  industry: "Hospitality" | "Fitness" | "Construction" | "Retail & inventory" | "Workforce" | "Security";
  challenge: string;
  solution: string;
  capabilities: string[];
  status: Status;
  /** Only verified outcomes. Leave undefined until confirmed. */
  outcome?: string;
  solutionSlug?: string;
  /** Logo under /public/clients — only with written approval */
  logo?: string;
}

export const projects: Project[] = [
  {
    id: "restaurant",
    name: "Restaurant & café deployment",
    nameIsClient: false,
    industry: "Hospitality",
    challenge: "Orders arriving on WhatsApp were taken by hand, re-typed and hard to track.",
    solution:
      "An AI-assisted WhatsApp ordering assistant connected to a point-of-sale system, online payment links and an analytics dashboard.",
    capabilities: ["WhatsApp Business API", "AI ordering", "Payment links", "POS", "Receipts", "Analytics"],
    status: "live",
    solutionSlug: "restaurant-pos",
  },
  {
    id: "muscle-factory",
    name: "Muscle Factory",
    nameIsClient: true,
    industry: "Fitness",
    challenge: "Member check-ins and follow-ups were manual and time-consuming for front-desk staff.",
    solution:
      "A gym management system with member registration, fingerprint check-in, membership tracking and automated email communication.",
    capabilities: ["Fingerprint check-in", "Membership tracking", "Automated email", "Reporting"],
    status: "live",
    solutionSlug: "gym-management",
  },
  {
    id: "midlands",
    name: "Midlands Builders Supply",
    nameIsClient: true,
    industry: "Retail & inventory",
    challenge: "Price checks, product lookups and stock processes were slow and manual.",
    solution:
      "A barcode-based stock management and retail support system with instant price checking, product lookup and workflow automation.",
    capabilities: ["Barcode scanning", "Product database", "Price lookup", "Workflow automation"],
    status: "live",
    solutionSlug: "inventory-management",
  },
  {
    id: "mnj",
    name: "MNJ Systems",
    nameIsClient: true,
    industry: "Workforce",
    challenge: "Paper-based attendance made payroll slow and error-prone.",
    solution: "Digital attendance tracking with shift records and payroll-ready data exports.",
    capabilities: ["Digital attendance", "Shift tracking", "Payroll export", "Admin dashboard"],
    status: "live",
    solutionSlug: "workforce-payroll",
  },
  {
    id: "hmh",
    name: "Mirai Construction & HMH Group",
    nameIsClient: true,
    industry: "Construction",
    challenge: "Procurement, labour, milestones and site losses were managed across disconnected processes.",
    solution:
      "A construction management platform with AI-assisted procurement, milestone tracking, face-recognition attendance for payroll and theft detection.",
    capabilities: ["AI procurement", "Milestone tracking", "Face recognition", "Loss detection"],
    status: "live",
    solutionSlug: "construction",
  },
  {
    id: "vision",
    name: "AI camera & vision monitoring",
    nameIsClient: false,
    industry: "Security",
    challenge: "Security teams need faster, more reliable alerts across many camera feeds.",
    solution: "Multi-camera computer-vision monitoring that detects activity and raises alerts.",
    capabilities: ["Computer vision", "Object detection", "Alerting"],
    status: "development",
    solutionSlug: "ai-vision-security",
  },
];
