import type { ClientCategory } from "./clients";

/**
 * Anonymised projects, proposals and demonstrations for Our Work. NAMED clients live only in
 * src/content/clients.ts — never add a client name here.
 * `stage` distinguishes deployed work from proposals, demonstrations and research — never upgrade
 * a stage without the owner's confirmation. No invented outcomes, testimonials or figures.
 */
export type ProjectStage = "deployed" | "development" | "proposal" | "demonstration" | "research";

export const stageMeta: Record<ProjectStage, { label: string; description: string }> = {
  deployed: { label: "Deployed", description: "Built and in use by the client." },
  development: { label: "In development", description: "Being built; not yet in use." },
  proposal: { label: "Proposal", description: "A solution design prepared for a prospective client. Not built or deployed." },
  demonstration: { label: "Demonstration", description: "A working demonstration or visualisation, not a production deployment." },
  research: { label: "Research", description: "Research and development." },
};

export interface Project {
  id: string;
  /** Public client name only when approved; otherwise a neutral description */
  name: string;
  nameIsClient: boolean;
  industry: string;
  categories: (ClientCategory | "hospitality")[];
  challenge: string;
  solution: string;
  capabilities: string[];
  /** How the system works day to day */
  workflow: string;
  stage: ProjectStage;
  /** Only verified outcomes. Leave undefined until confirmed. */
  outcome?: string;
  solutionSlug?: string;
}

export const projects: Project[] = [
  {
    id: "restaurant",
    name: "Restaurant WhatsApp ordering and POS",
    nameIsClient: false,
    industry: "Hospitality",
    categories: ["hospitality"],
    challenge: "Orders arriving on WhatsApp were taken by hand, re-typed into the till and hard to track or reconcile.",
    solution: "An AI-assisted WhatsApp ordering assistant connected to point of sale, online payment links, kitchen tickets and a management dashboard.",
    capabilities: ["WhatsApp Business Platform", "AI ordering", "Payment links", "POS", "Kitchen tickets", "Analytics"],
    workflow: "Customer messages the restaurant's number → order built from the menu → payment link → order prints in the kitchen and appears on the dashboard.",
    stage: "deployed",
    solutionSlug: "whatsapp-ordering",
  },
  {
    id: "event-pos",
    name: "Event vendor point of sale",
    nameIsClient: false,
    industry: "Hospitality",
    categories: ["hospitality"],
    challenge: "Temporary food and retail vendors at events need fast, reliable checkout and stock control without permanent infrastructure.",
    solution: "A configuration of the NextGen POS for multi-vendor events, with tablet tills, payment links and per-vendor reporting.",
    capabilities: ["Tablet POS", "Payment links", "Per-vendor reporting"],
    workflow: "Each vendor runs a till on a tablet → sales and payments are recorded per vendor → organisers see consolidated reporting.",
    stage: "development",
    solutionSlug: "restaurant-pos",
  },
  {
    id: "smart-metering",
    name: "Smart water metering for a residential development",
    nameIsClient: false,
    industry: "Property",
    categories: ["property"],
    challenge: "Unit water consumption was read manually, and communal or unaccounted-for usage was invisible.",
    solution: "A proposed design connecting unit and main water meters to a property dashboard for consumption, billing and residual-usage estimates.",
    capabilities: ["Connected meters", "Consumption dashboards", "Residual estimate"],
    workflow: "Meters report readings → dashboard compares main and unit consumption → administrators investigate unusual residual usage.",
    stage: "proposal",
    solutionSlug: "smart-utility-metering",
  },
  {
    id: "cemetery",
    name: "Memorial park administration",
    nameIsClient: false,
    industry: "Property",
    categories: ["property"],
    challenge: "Plot records, reservations and family communication were managed on paper.",
    solution: "A proposed digital cemetery administration system with plot mapping, reservations, burial scheduling and respectful family communication.",
    capabilities: ["Plot mapping", "Reservations", "Burial scheduling", "Family communication"],
    workflow: "Administrator views the plot map → reserves or allocates a plot → documents and receipts are generated → families receive updates.",
    stage: "proposal",
    solutionSlug: "cemetery-management",
  },
];
