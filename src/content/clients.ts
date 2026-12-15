/**
 * Central client and implementation register — the ONLY place client names live.
 * Homepage showcase, Our Work, product pages, industry pages, statistics, llms.txt and the
 * Business Agent knowledge document all read from here, so client information cannot drift.
 *
 * Source: owner-provided update (founder, 2026-12-09); the owner confirmed on 2026-12-11 that every named
 * business has given permission for its name to appear. Names are published as text only.
 * `permissions` records what has been approved for PUBLIC use; anything not "approved" is
 * flagged in docs/CLIENT_REGISTER.md and must be confirmed before production.
 */

export type PermissionState = "approved" | "pending" | "not-requested";

export type ClientCategory =
  | "construction"
  | "industrial-ai"
  | "property"
  | "inventory"
  | "fleet"
  | "gym"
  | "custom-software"
  | "workforce"
  | "visualisation";

export const categoryLabels: Record<ClientCategory, string> = {
  construction: "Construction",
  "industrial-ai": "Industrial AI",
  property: "Property technology",
  inventory: "Inventory management",
  fleet: "Fleet governance",
  gym: "Gym management",
  "custom-software": "Custom software",
  workforce: "Workforce management",
  visualisation: "Engineering visualisation",
};

export interface ClientImplementation {
  /** Solution slug, or services/<slug> */
  product: string;
  /** What the client uses — only what the owner has confirmed */
  description: string;
  status: "implemented" | "in-progress";
}

export interface Client {
  id: string;
  name: string;
  /** false = an anonymised group (e.g. privately operated gyms) — never shown as a single named business */
  named: boolean;
  industry: string;
  categories: ClientCategory[];
  relationship: "client" | "users";
  implementations: ClientImplementation[];
  /** Approved public one-paragraph description */
  publicDescription: string;
  websiteUrl?: string;
  /** Path under /public/clients — only with written logo permission */
  logo?: string;
  caseStudy: boolean;
  permissions: { name: PermissionState; logo: PermissionState; screenshots: PermissionState; caseStudy: PermissionState };
  /** Notes for the owner (not published) */
  notes?: string;
}

const ownerNamed = { name: "approved", logo: "not-requested", screenshots: "not-requested", caseStudy: "not-requested" } as const;

export const clients: Client[] = [
  {
    id: "minerat",
    name: "Minerat Construction",
    named: true,
    industry: "Construction",
    categories: ["construction"],
    relationship: "client",
    implementations: [{ product: "construction", description: "Construction management technology", status: "implemented" }],
    publicDescription: "Minerat Construction works with NextGen Intelligence's construction management technology.",
    caseStudy: false,
    permissions: { ...ownerNamed },
    notes: "Replaces the earlier uncertain reference \"Mirai Construction\". Spelling as supplied and confirmed by the owner.",
  },
  {
    id: "kukhanya-kabusha",
    name: "Kukhanya Kabusha",
    named: true,
    industry: "Construction",
    categories: ["construction", "industrial-ai"],
    relationship: "client",
    implementations: [
      { product: "construction", description: "Construction management technology", status: "implemented" },
      { product: "ai-vision-security", description: "AI camera monitoring", status: "implemented" },
    ],
    publicDescription: "Kukhanya Kabusha works with NextGen Intelligence's construction management technology and AI camera monitoring.",
    caseStudy: false,
    permissions: { ...ownerNamed },
  },
  {
    id: "premium-structures",
    name: "Premium Structures",
    named: true,
    industry: "Construction",
    categories: ["construction", "industrial-ai"],
    relationship: "client",
    implementations: [
      { product: "construction", description: "Construction management technology", status: "implemented" },
      { product: "ai-vision-security", description: "AI camera monitoring", status: "implemented" },
    ],
    publicDescription: "Premium Structures works with NextGen Intelligence's construction management technology and AI camera monitoring.",
    caseStudy: false,
    permissions: { ...ownerNamed },
  },
  {
    id: "ophezulu",
    name: "Ophezulu",
    named: true,
    industry: "Construction",
    categories: ["construction", "industrial-ai"],
    relationship: "client",
    implementations: [
      { product: "construction", description: "Construction management technology", status: "implemented" },
      { product: "ai-vision-security", description: "AI camera monitoring", status: "implemented" },
    ],
    publicDescription: "Ophezulu works with NextGen Intelligence's construction management technology and AI camera monitoring.",
    caseStudy: false,
    permissions: { ...ownerNamed },
  },
  {
    id: "hmh",
    name: "HMH Group",
    named: true,
    industry: "Construction",
    categories: ["construction", "custom-software"],
    relationship: "client",
    implementations: [
      { product: "construction", description: "Construction management and business process automation", status: "implemented" },
      { product: "ai-procurement", description: "Procurement workflow: material requests, approvals, purchase orders and AI-assisted document extraction", status: "implemented" },
    ],
    publicDescription:
      "HMH Group uses a NextGen construction and business process automation platform that connects previously disconnected procurement and administrative processes — material requests, approvals, supplier administration, purchase orders, invoices and delivery documentation — into one structured digital workflow.",
    caseStudy: true,
    permissions: { name: "approved", logo: "not-requested", screenshots: "not-requested", caseStudy: "pending" },
    notes: "Case-study profile uses capability descriptions only — no financial, transaction or internal document detail.",
  },
  {
    id: "bevline",
    name: "Bevline",
    named: true,
    industry: "Industrial engineering",
    categories: ["industrial-ai", "visualisation"],
    relationship: "client",
    implementations: [
      { product: "ai-vision-security", description: "Industrial AI camera monitoring", status: "implemented" },
      { product: "industrial-ai-monitoring", description: "AI-assisted industrial progress monitoring technology", status: "in-progress" },
      { product: "construction-visualisation", description: "3D engineering animations and industrial tank construction sequence videos", status: "implemented" },
    ],
    publicDescription:
      "For Bevline, NextGen Intelligence combines industrial AI camera monitoring with 3D engineering visualisation — technical construction-sequence animations of industrial tank construction — and is developing AI-assisted progress monitoring.",
    caseStudy: true,
    permissions: { name: "approved", logo: "not-requested", screenshots: "not-requested", caseStudy: "pending" },
    notes: "No animations, renders or project material published until Bevline (and its customer, where applicable) approves.",
  },
  {
    id: "muscle-factory",
    name: "Muscle Factory",
    named: true,
    industry: "Fitness",
    categories: ["gym"],
    relationship: "client",
    implementations: [{ product: "gym-management", description: "Gym management with fingerprint check-in, membership tracking and automated email", status: "implemented" }],
    publicDescription: "Muscle Factory uses NextGen's gym management system for member registration, fingerprint check-in, membership tracking and automated email communication.",
    caseStudy: false,
    permissions: { ...ownerNamed },
  },
  {
    id: "private-gyms",
    name: "Privately operated gyms",
    named: false,
    industry: "Fitness",
    categories: ["gym"],
    relationship: "users",
    implementations: [{ product: "gym-management", description: "Gym management", status: "implemented" }],
    publicDescription: "Privately operated fitness facilities also use NextGen's gym management technology.",
    caseStudy: false,
    permissions: { name: "not-requested", logo: "not-requested", screenshots: "not-requested", caseStudy: "not-requested" },
    notes: "Names and number not published.",
  },
  {
    id: "marburg-sweets",
    name: "Marburg Sweets",
    named: true,
    industry: "Manufacturing and distribution",
    categories: ["inventory"],
    relationship: "client",
    implementations: [{ product: "inventory-management", description: "Inventory management", status: "implemented" }],
    publicDescription: "Marburg Sweets uses NextGen's inventory management technology.",
    caseStudy: false,
    permissions: { ...ownerNamed },
  },
  {
    id: "south-coast-wire",
    name: "South Coast Wire",
    named: true,
    industry: "Industrial supplies",
    categories: ["inventory"],
    relationship: "client",
    implementations: [{ product: "inventory-management", description: "Inventory management", status: "implemented" }],
    publicDescription: "South Coast Wire uses NextGen's inventory management technology.",
    caseStudy: false,
    permissions: { ...ownerNamed },
  },
  {
    id: "paintech",
    name: "Paintech",
    named: true,
    industry: "Manufacturing and distribution",
    categories: ["inventory", "fleet"],
    relationship: "client",
    implementations: [
      { product: "inventory-management", description: "Inventory management", status: "implemented" },
      { product: "fleet-governance", description: "Fleet governance (GenBridge Fleet Governance)", status: "implemented" },
    ],
    publicDescription:
      "Paintech uses both inventory management and fleet governance technology — an example of one business using several systems in the wider ecosystem. The two are separate systems; no shared database or automatic synchronisation is implied.",
    caseStudy: false,
    permissions: { ...ownerNamed },
    notes: "GenBridge Fleet Governance is a platform of GENBRIDGE (Pty) Ltd — keep the attribution.",
  },
  {
    id: "midlands",
    name: "Midlands Builders Supply",
    named: true,
    industry: "Retail (building supply)",
    categories: ["custom-software"],
    relationship: "client",
    implementations: [
      { product: "services/custom-software-development", description: "Custom retail software: product information, barcode scanning, product lookup and price checking", status: "implemented" },
    ],
    publicDescription:
      "Midlands Builders Supply uses custom software built around its existing operations — product information, barcode scanning, product lookup and instant price checking — reducing manual product enquiries at the counter.",
    caseStudy: false,
    permissions: { ...ownerNamed },
  },
  {
    id: "mnj",
    name: "MNJ Systems",
    named: true,
    industry: "Workforce",
    categories: ["workforce"],
    relationship: "client",
    implementations: [{ product: "workforce-payroll", description: "Digital attendance, shift records and payroll-ready exports", status: "implemented" }],
    publicDescription: "MNJ Systems uses NextGen's digital attendance and payroll-support technology.",
    caseStudy: false,
    permissions: { ...ownerNamed },
  },
  {
    id: "proplyst-users",
    name: "Proplyst users",
    named: false,
    industry: "Property",
    categories: ["property"],
    relationship: "users",
    implementations: [{ product: "proplyst", description: "Property management (Proplyst, a GenBridge platform)", status: "implemented" }],
    publicDescription:
      "Proplyst supports private property owners, landlords and businesses seeking to centralise property administration, tenant communication and operational management.",
    caseStudy: false,
    permissions: { name: "not-requested", logo: "not-requested", screenshots: "not-requested", caseStudy: "not-requested" },
    notes: "No landlord names, tenants, addresses, amounts or portfolio sizes are published.",
  },
];

export const namedClients = clients.filter((c) => c.named && c.permissions.name === "approved");

/** Clients connected to a solution or service, e.g. "construction" or "services/custom-software-development". */
export const clientsFor = (product: string) => clients.filter((c) => c.implementations.some((i) => i.product === product));

export const namedClientsFor = (product: string) => clientsFor(product).filter((c) => c.named && c.permissions.name === "approved");

/** Portfolio statistics — computed, never typed by hand. Unique businesses are counted once. */
export const portfolioStats = () => ({
  uniqueNamedBusinesses: namedClients.length,
  construction: namedClientsFor("construction").length,
  cameraMonitoring: namedClientsFor("ai-vision-security").length,
  inventory: namedClientsFor("inventory-management").length,
  industries: new Set(namedClients.map((c) => c.industry)).size,
});
