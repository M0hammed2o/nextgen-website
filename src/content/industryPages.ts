import type { ClientCategory } from "./clients";

/** Dedicated industry pages at /industries/:slug. Client evidence comes from clients.ts by category. */
export interface IndustryPage {
  slug: string;
  name: string;
  heroTitle: string;
  heroLead: string;
  challenges: string[];
  /** How our technology addresses them */
  approach: string[];
  /** Solution slugs or services/<slug> */
  solutions: string[];
  clientCategories: ClientCategory[];
  /** Shown when the evidence is a group rather than named businesses */
  evidenceNote?: string;
  seoTitle: string;
  seoDescription: string;
}

export const industryPages: IndustryPage[] = [
  {
    slug: "construction",
    name: "Construction",
    heroTitle: "Construction technology built around how sites actually run.",
    heroLead:
      "Construction businesses lose time and money when material requests, approvals, deliveries, invoices and progress live in paper files and WhatsApp groups. We build systems that connect them into one structured workflow.",
    challenges: [
      "Material requests and approvals happen by phone and chat, with no reliable record.",
      "Invoices, delivery notes and payment proof are matched by hand — often weeks later.",
      "Project expenditure is reconstructed after the fact rather than visible as it happens.",
      "Site progress and activity are reported manually and inconsistently.",
    ],
    approach: [
      "Digital material requests with management approval and purchase orders.",
      "AI-assisted extraction of invoice and delivery-note information, reviewed by people.",
      "Centralised documents and project-level expenditure visibility.",
      "Camera monitoring of sites for activity records and progress documentation.",
    ],
    solutions: ["construction", "ai-procurement", "ai-vision-security", "construction-visualisation"],
    clientCategories: ["construction"],
    seoTitle: "Construction Management Software — South Africa",
    seoDescription:
      "Construction management, procurement automation and site camera monitoring for South African contractors, used by Minerat Construction, HMH Group and others.",
  },
  {
    slug: "industrial",
    name: "Industrial engineering and monitoring",
    heroTitle: "Seeing and communicating complex industrial work.",
    heroLead:
      "Industrial projects are large, technical and hard to follow from an office. We combine camera monitoring, computer vision and 3D engineering visualisation so teams and clients can see what is happening — and what will happen next.",
    challenges: [
      "Progress on large builds is hard to compare with the planned construction sequence.",
      "Visual records of who did what, and when, are scattered or missing.",
      "Complex methods such as tank construction are difficult to explain to clients and evaluators.",
    ],
    approach: [
      "Industrial AI camera monitoring with historical visual records.",
      "AI-assisted progress monitoring (in development) comparing observed and planned work.",
      "3D construction-sequence animations for methodology, tenders and stakeholder presentations.",
    ],
    solutions: ["industrial-ai-monitoring", "ai-vision-security", "construction-visualisation"],
    clientCategories: ["industrial-ai", "visualisation"],
    evidenceNote:
      "Computer vision supports documentation; it does not certify weld quality, inspection results, compliance or engineering safety — those remain with qualified personnel.",
    seoTitle: "Industrial AI Monitoring and Engineering Visualisation",
    seoDescription:
      "Industrial camera monitoring, AI-assisted progress tracking and 3D engineering animation for industrial and construction projects in South Africa.",
  },
  {
    slug: "inventory-manufacturing",
    name: "Inventory, manufacturing and distribution",
    heroTitle: "Stock control for businesses where inventory is the business.",
    heroLead:
      "Manufacturers, wholesalers, distributors and industrial suppliers need to know what they have, where it went and what to reorder. Our inventory systems adapt to each operating environment instead of forcing a generic process.",
    challenges: [
      "Stock counts that never match the system.",
      "Product data duplicated across spreadsheets and people's memory.",
      "No clear record of stock movements, adjustments or goods received.",
    ],
    approach: [
      "Product and SKU databases with barcode support.",
      "Recorded stock movements, adjustments and stocktakes.",
      "Business-specific workflows and reporting for stock-intensive operations.",
    ],
    solutions: ["inventory-management", "fleet-governance", "services/custom-software-development"],
    clientCategories: ["inventory"],
    seoTitle: "Inventory Management for Manufacturers and Wholesalers",
    seoDescription:
      "Inventory management for manufacturing, wholesale, distribution and industrial supplies, used by Marburg Sweets, South Coast Wire and Paintech.",
  },
  {
    slug: "fleet",
    name: "Fleet operations",
    heroTitle: "Governance for everything that happens around the vehicle.",
    heroLead:
      "Trackers show where a vehicle is. Fleet governance records who was authorised to drive it, what condition it was in, what was loaded and who approved the fuel — with evidence attached.",
    challenges: [
      "Vehicle condition disputes with no photographic evidence.",
      "Fuel and movement records that don't reconcile.",
      "Licence and permit expiries tracked from memory.",
    ],
    approach: [
      "Gate-in and gate-out with driver verification.",
      "Digital inspections with photo and video evidence.",
      "Fuel approvals, reconciliation and exportable audit packs.",
    ],
    solutions: ["fleet-governance", "inventory-management"],
    clientCategories: ["fleet"],
    evidenceNote: "GenBridge Fleet Governance is a platform of GENBRIDGE (Pty) Ltd.",
    seoTitle: "Fleet Governance — Inspections, Fuel and Audit Trails",
    seoDescription:
      "Fleet governance for South African operators: driver verification, inspections with evidence, fuel approvals and audit trails. A GenBridge platform.",
  },
  {
    slug: "fitness",
    name: "Fitness",
    heroTitle: "Gym software that takes the admin off the front desk.",
    heroLead:
      "Gyms spend too much staff time on registers, membership spreadsheets and reminders. Our gym management technology handles registration, check-in and communication so staff can focus on members.",
    challenges: ["Paper registers and spreadsheets for check-ins and memberships.", "No easy view of active, lapsed or expiring members.", "Reminders and follow-ups that never get sent."],
    approach: ["Member registration and records.", "Fingerprint check-in where supported and lawfully configured.", "Membership expiry tracking and automated email reminders."],
    solutions: ["gym-management"],
    clientCategories: ["gym"],
    evidenceNote: "Biometric information is personal information; it is handled with consent and appropriate safeguards.",
    seoTitle: "Gym Management Software — South Africa",
    seoDescription:
      "Gym management with member registration, fingerprint check-in and automated reminders. Used by Muscle Factory and privately operated fitness facilities.",
  },
  {
    slug: "property",
    name: "Property",
    heroTitle: "Property administration in one governed system.",
    heroLead:
      "Landlords and property businesses juggle leases, invoices, maintenance requests, documents and meter readings across spreadsheets, email and chats. Proplyst brings them into one place.",
    challenges: [
      "Leases, invoices and payments spread across spreadsheets and email.",
      "Maintenance requests lost between tenant, administrator and contractor.",
      "Meter readings captured by hand; communal usage invisible.",
    ],
    approach: [
      "Portfolio, tenant, lease and accounting records in Proplyst.",
      "Maintenance and inspection workflows with evidence.",
      "Connected metering and AI-assisted tenant communication (planned).",
    ],
    solutions: ["proplyst", "smart-utility-metering", "cemetery-management"],
    clientCategories: ["property"],
    evidenceNote: "Proplyst is a platform of GENBRIDGE (Pty) Ltd. We never publish landlord, tenant or property details.",
    seoTitle: "Property Management Software — Proplyst",
    seoDescription:
      "Proplyst property management for private owners, landlords and companies: portfolios, tenants, leases, accounting, maintenance and inspections.",
  },
  {
    slug: "custom-software",
    name: "Custom software",
    heroTitle: "Software built around the way your organisation already works.",
    heroLead:
      "When off-the-shelf software forces you to change how you work, we build — or integrate — what fits. Several of our products began as custom systems for a single business.",
    challenges: ["Critical processes running on spreadsheets and WhatsApp groups.", "Disconnected tools that don't share information.", "Generic software that doesn't match the operation."],
    approach: ["Process analysis before any code is written.", "Purpose-built applications, dashboards and integrations.", "Support and improvement after go-live."],
    solutions: ["services/custom-software-development", "services/systems-integration", "services/ai-development", "workforce-payroll"],
    clientCategories: ["custom-software", "workforce"],
    seoTitle: "Custom Software Development — Durban, South Africa",
    seoDescription:
      "Custom software and business process automation from Durban, used by Midlands Builders Supply, HMH Group and MNJ Systems.",
  },
];

export const getIndustryPage = (slug: string) => industryPages.find((p) => p.slug === slug);
