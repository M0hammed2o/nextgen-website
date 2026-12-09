import type { Status } from "./site";

/**
 * NextGen Intelligence product content. Every feature carries a status — change a
 * status here and it updates everywhere on the site.
 *
 * `verification` records where the statuses come from:
 *  - "source"   — checked against the product's source code and test suite
 *  - "reported" — based on deployments reported by the company; source not yet reviewed
 * See docs/FEATURE_STATUS_REPORT.md for the evidence behind each status.
 */

export interface Feature {
  name: string;
  /** Omitted for platforms whose feature status we don't publish (e.g. GenBridge platforms) */
  status?: Status;
  detail?: string;
}

export interface FeatureGroup {
  id: string;
  title: string;
  intro?: string;
  note?: string;
  features: Feature[];
}

export type SolutionIcon = "utensils" | "message" | "dumbbell" | "building" | "truck" | "hardhat" | "boxes" | "users" | "code" | "cctv" | "radar";

export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
  /** phone = tall mobile capture, document = receipt/ticket, desktop = wide capture */
  kind: "phone" | "document" | "desktop";
  width: number;
  height: number;
}

export interface Solution {
  slug: string;
  name: string;
  shortName: string;
  icon: SolutionIcon;
  /** One-line explanation for cards */
  tagline: string;
  /** Main business benefit for cards */
  benefit: string;
  heroTitle: string;
  heroLead: string;
  productStatus?: Status;
  verification: "source" | "reported" | "partner" | "research";
  /** For research initiatives that are not products — shown instead of a status (e.g. "Research & development") */
  stageLabel?: string;
  /** Set for platforms owned by another company — shown as "A GenBridge platform" */
  platformOf?: { name: string; legalName: string; url: string; productUrl?: string };
  /** Short proof points shown under the hero (only verifiable facts) */
  proof?: string[];
  audience: string[];
  problems: string[];
  groups: FeatureGroup[];
  /** Approved public client names connected to this product */
  clients?: string[];
  /** Genuine product output under /public/screens (demo data only) */
  screenshots: Screenshot[];
  seoTitle: string;
  seoDescription: string;
}

export const solutions: Solution[] = [
  {
    slug: "restaurant-pos",
    name: "Restaurant POS & Hospitality",
    shortName: "Restaurant POS",
    icon: "utensils",
    tagline: "Point of sale, payments, receipts, stock and loyalty in one connected system.",
    benefit: "Less manual order-taking and one clear view of the whole operation.",
    heroTitle: "A connected operating system for restaurants and cafés.",
    heroLead:
      "NextGen's hospitality platform brings point of sale, AI-assisted WhatsApp ordering, online payments, receipts, loyalty and stock control together — built to be affordable for independent restaurants, cafés and takeaways.",
    productStatus: "live",
    verification: "source",
    proof: [
      "3,800+ automated tests in the platform's test suite",
      "Five South African payment options supported",
      "Works hand-in-hand with AI WhatsApp ordering",
    ],
    audience: ["Restaurants", "Cafés", "Takeaways", "Franchise outlets"],
    problems: [
      "Orders arrive on WhatsApp, the phone and delivery tablets — and are re-typed by hand.",
      "Owners can't see sales, stock and staff activity in one place.",
      "Enterprise POS systems are priced for chains, not independent operators.",
    ],
    groups: [
      {
        id: "pos",
        title: "Point of sale",
        intro: "The counter-side system your staff use every day.",
        features: [
          { name: "Sales and checkout", status: "live" },
          { name: "Owner, manager and staff roles", status: "live" },
          { name: "Transaction history, refunds and voids", status: "live" },
          { name: "Menu administration with images and bulk import", status: "live" },
          { name: "Product options, add-ons and special instructions", status: "live" },
          { name: "Sales reporting and analytics", status: "live" },
          { name: "Till sessions and cash management", status: "testing" },
          { name: "Split payments across methods", status: "testing" },
          { name: "Pay-by-link from the POS, sent via WhatsApp", status: "testing" },
          { name: "Digital receipts by WhatsApp and web link", status: "testing" },
          { name: "Thermal receipt and kitchen ticket printing", status: "testing" },
        ],
      },
      {
        id: "operations",
        title: "Operations, stock and loyalty",
        intro: "Tools for managers and kitchen teams behind the counter.",
        features: [
          { name: "Real-time order board with push notifications", status: "live" },
          { name: "Manager dashboard", status: "live" },
          { name: "Staff management", status: "live" },
          { name: "Customer records", status: "live" },
          { name: "Recipes and ingredient stock ledger", status: "testing" },
          { name: "Automatic stock deduction from sales", status: "testing" },
          { name: "Stocktakes, wastage and goods received", status: "testing" },
          { name: "Customer loyalty programme", status: "testing" },
          { name: "Kitchen display screen", status: "roadmap" },
          { name: "Multi-location management", status: "roadmap" },
          { name: "Equipment maintenance tracking", status: "roadmap" },
        ],
      },
      {
        id: "delivery",
        title: "Uber Eats and Mr D",
        intro:
          "The goal: delivery-platform orders flow into the same system as counter and WhatsApp orders — no second tablet, no re-typing, one set of stock and sales figures.",
        note: "Uber Eats requires its own written approval before an integration may take live orders; that approval is not yet confirmed. Mr D does not publish a partner API, so a direct Mr D integration is not built. Uber Eats and Mr D are trademarks of their respective owners; no endorsement is implied.",
        features: [
          { name: "Uber Eats & Mr D daily report import for stock and reconciliation", status: "testing" },
          { name: "Uber Eats direct order integration (orders into POS and kitchen)", status: "testing" },
          { name: "Mr D direct order integration", status: "roadmap" },
        ],
      },
      {
        id: "accounting",
        title: "Accounting",
        features: [
          { name: "Order and sales CSV export", status: "live" },
          { name: "Xero accounting integration", status: "roadmap" },
        ],
        note: "Xero is a trademark of Xero Limited; no endorsement is implied.",
      },
      {
        id: "bakery-butchery",
        title: "Bakeries and butcheries",
        intro:
          "We're extending the platform to production-led and weight-based food businesses. The shared recipe and stock engine already measures ingredients by weight; the industry-specific tools below are planned.",
        features: [
          { name: "Recipes and ingredient tracking (shared stock engine)", status: "testing" },
          { name: "Bakery production planning and quantities", status: "roadmap" },
          { name: "Weight-based pricing at checkout for butcheries", status: "roadmap" },
          { name: "Scale integration", status: "roadmap" },
        ],
      },
      {
        id: "roadmap",
        title: "Also on the roadmap",
        features: [
          { name: "Self-service ordering kiosks", status: "roadmap" },
          { name: "AI manager assistant", status: "roadmap" },
          { name: "Advanced loyalty automation", status: "roadmap" },
        ],
      },
    ],
    screenshots: [
      {
        src: "/screens/restaurant-digital-receipt.webp",
        alt: "Digital tax-invoice receipt for a demo delivery order showing items, modifiers, delivery fee, VAT and total.",
        caption: "Digital receipt rendered by the platform's receipt engine (demo restaurant).",
        kind: "document",
        width: 840,
        height: 1380,
      },
      {
        src: "/screens/restaurant-kitchen-ticket.webp",
        alt: "Kitchen ticket for a demo order listing items, options, removed ingredients and a customer note.",
        caption: "Kitchen ticket from the same order, as sent to the thermal printer.",
        kind: "document",
        width: 1040,
        height: 1600,
      },
    ],
    seoTitle: "Restaurant POS & WhatsApp Ordering Software — South Africa",
    seoDescription:
      "Restaurant POS with AI-assisted WhatsApp ordering, Yoco/PayFast/iKhokha/Stitch payment links, receipts, loyalty and stock control. Built and tested in Durban.",
  },
  {
    slug: "whatsapp-ordering",
    name: "AI WhatsApp Ordering",
    shortName: "WhatsApp Ordering",
    icon: "message",
    tagline: "Customers order on WhatsApp in their own words; orders arrive structured and paid.",
    benefit: "No more re-typing orders from chats.",
    heroTitle: "Let customers order the way they already message.",
    heroLead:
      "An AI ordering assistant on the restaurant's own WhatsApp number. It understands everyday South African phrasing, builds the order from the real menu, sends a secure payment link and passes a clean order to the kitchen.",
    productStatus: "live",
    verification: "source",
    proof: [
      "1,284 scripted conversations replayed on every change",
      "Prices and options always come from the menu, never the AI",
      "Yoco, PayFast, iKhokha, Stitch and EFT payment options",
    ],
    audience: ["Restaurants", "Takeaways", "Cafés", "Pizzerias and grills"],
    problems: [
      "Staff stop serving to read and re-type WhatsApp orders.",
      "Orders get lost in chats, and payments are chased by hand.",
      "Customers wait for a reply during the dinner rush.",
    ],
    groups: [
      {
        id: "whatsapp",
        title: "AI WhatsApp ordering",
        intro:
          "Customers order the way they already message — on WhatsApp. An AI assistant understands natural, South African phrasing, builds the order against the restaurant's real menu and hands a structured order to the kitchen.",
        note: "Prices, options and availability always come from the restaurant's menu data — the AI interprets the customer, it never invents items or prices.",
        features: [
          { name: "AI-assisted ordering conversations", status: "live" },
          { name: "Menu browsing, including image menus", status: "live" },
          { name: "Options, add-ons, removed ingredients and quantity edits", status: "live" },
          { name: "Pickup and delivery, with delivery fees", status: "live" },
          { name: "Secure online payment links", status: "live" },
          { name: "Order confirmations and status updates", status: "live" },
          { name: "Specials and promotions", status: "live" },
          { name: "Self-service WhatsApp Business connection", status: "testing" },
        ],
      },
      {
        id: "payments",
        title: "Payments",
        intro: "Customers pay with the providers South African restaurants already use.",
        features: [
          { name: "Yoco", status: "live" },
          { name: "PayFast", status: "live" },
          { name: "iKhokha", status: "live" },
          { name: "Stitch", status: "live" },
          { name: "Direct EFT", status: "live" },
        ],
        note: "Availability depends on the restaurant's own merchant account with each provider. Payment-provider names are trademarks of their owners.",
      },
    ],
    screenshots: [
      {
        src: "/screens/restaurant-whatsapp-ordering.webp",
        alt: "WhatsApp ordering conversation: the customer orders a Classic Smash Burger, removes tomato and adds extra cheese, and the assistant updates the cart and total each time.",
        caption: "Real output of the ordering assistant, replayed from the platform's test suite against a demo menu.",
        kind: "phone",
        width: 780,
        height: 2090,
      },
      {
        src: "/screens/restaurant-digital-receipt.webp",
        alt: "Digital tax-invoice receipt for a demo delivery order showing items, modifiers, delivery fee, VAT and total.",
        caption: "The receipt the customer receives after paying (demo restaurant).",
        kind: "document",
        width: 840,
        height: 1380,
      },
    ],
    seoTitle: "AI WhatsApp Ordering for Restaurants — South Africa",
    seoDescription:
      "AI-assisted WhatsApp ordering for South African restaurants: natural-language orders from your real menu, payment links via Yoco, PayFast, iKhokha or Stitch, and clean orders to the kitchen.",
  },
  {
    slug: "gym-management",
    name: "Gym Management",
    shortName: "Gym Management",
    icon: "dumbbell",
    tagline: "Members, check-ins and communication — without the paperwork.",
    benefit: "Front-desk admin drops so staff can focus on members.",
    heroTitle: "Gym software that runs the front desk for you.",
    heroLead:
      "Built with and deployed at Muscle Factory, NextGen's gym platform handles member registration, biometric check-in and automated communication for independent and private gyms.",
    productStatus: "live",
    verification: "reported",
    audience: ["Independent gyms", "Private training studios", "Fitness centres"],
    problems: [
      "Paper registers and spreadsheets for check-ins and memberships.",
      "No easy way to see who is active, lapsed or due.",
      "Manual reminders and follow-ups that never get sent.",
    ],
    groups: [
      {
        id: "members",
        title: "Membership",
        features: [
          { name: "Member registration", status: "live" },
          { name: "Membership tracking", status: "live" },
          { name: "Membership plans", status: "testing" },
          { name: "Recurring billing", status: "development" },
        ],
      },
      {
        id: "access",
        title: "Check-in and attendance",
        features: [
          { name: "Fingerprint check-in", status: "live" },
          { name: "Member attendance history", status: "live" },
          { name: "Access control integration", status: "development" },
        ],
      },
      {
        id: "admin",
        title: "Administration",
        features: [
          { name: "Automated email communication", status: "live" },
          { name: "Business reporting", status: "live" },
          { name: "Staff administration", status: "development" },
        ],
      },
    ],
    clients: ["Muscle Factory"],
    screenshots: [],
    seoTitle: "Gym Management Software with Fingerprint Check-in — South Africa",
    seoDescription:
      "Gym management software with member registration, fingerprint check-in, attendance and automated emails. Deployed at Muscle Factory. Built by NextGen Intelligence, Durban.",
  },
  {
    slug: "inventory-management",
    name: "Inventory Management",
    shortName: "Inventory",
    icon: "boxes",
    tagline: "Barcode-driven stock control, price checks and product lookup.",
    benefit: "Accurate stock and fast answers at the counter.",
    heroTitle: "Know what you have, what it costs and where it went.",
    heroLead:
      "NextGen's inventory systems — deployed at Midlands Builders Supply — replace slow manual stock processes with barcode scanning, instant price checks and clean product data. We also tailor them for specialised industries.",
    productStatus: "live",
    verification: "reported",
    audience: ["Hardware and building supply", "Retail stores", "Wholesalers", "Workshops"],
    problems: [
      "Staff walking to the back to check a price or stock level.",
      "Stock counts that never match the system.",
      "Product data duplicated across spreadsheets.",
    ],
    groups: [
      {
        id: "stock",
        title: "Stock control",
        features: [
          { name: "Product and SKU database", status: "live" },
          { name: "Barcode scanning", status: "live" },
          { name: "Price checking and product lookup", status: "live" },
          { name: "Stock movements and adjustments", status: "live" },
          { name: "Low-stock alerts", status: "development" },
        ],
      },
      {
        id: "purchasing",
        title: "Purchasing and reporting",
        features: [
          { name: "Supplier management", status: "development" },
          { name: "Purchase records", status: "development" },
          { name: "Inventory valuation", status: "development" },
          { name: "Inventory reporting", status: "development" },
          { name: "Sales and POS integration", status: "development" },
        ],
      },
    ],
    clients: ["Midlands Builders Supply"],
    screenshots: [],
    seoTitle: "Inventory & Barcode Stock Management Software — South Africa",
    seoDescription:
      "Barcode stock management, price checking and product lookup for retailers and building suppliers. Deployed at Midlands Builders Supply. Built by NextGen Intelligence.",
  },
  {
    slug: "workforce-payroll",
    name: "Workforce & Payroll Support",
    shortName: "Workforce & Payroll",
    icon: "users",
    tagline: "Digital and biometric attendance that feeds payroll accurately.",
    benefit: "No more paper timesheets or payroll disputes.",
    heroTitle: "Attendance and payroll support without the paper trail.",
    heroLead:
      "NextGen builds attendance and payroll-support systems that replace paper registers — with digital and biometric clock-ins, shift tracking and clean exports for payroll.",
    productStatus: "live",
    verification: "reported",
    audience: ["Construction contractors", "Factories", "Retail and hospitality teams", "Shift-based operations"],
    problems: [
      "Paper registers and buddy clock-ins.",
      "Hours re-captured by hand at month-end.",
      "Disputes because there's no reliable attendance record.",
    ],
    groups: [
      {
        id: "attendance",
        title: "Attendance",
        features: [
          { name: "Digital clock-in and clock-out", status: "live" },
          { name: "Biometric attendance (fingerprint or face recognition)", status: "live" },
          { name: "Shift tracking", status: "live" },
          { name: "Admin dashboard", status: "live" },
        ],
      },
      {
        id: "payroll",
        title: "Payroll support",
        features: [
          { name: "Payroll data export", status: "live" },
          { name: "Overtime and leave rules", status: "development" },
        ],
      },
    ],
    clients: ["MNJ Systems"],
    screenshots: [],
    seoTitle: "Attendance & Payroll Support Software — Biometric Clock-in",
    seoDescription:
      "Digital and biometric attendance, shift tracking and payroll export that replace paper registers. Deployed for MNJ Systems. Built by NextGen Intelligence.",
  },
  {
    slug: "proplyst",
    name: "Proplyst — Property Management",
    shortName: "Proplyst",
    icon: "building",
    tagline: "Properties, tenants, leases, payments and maintenance in one governed system.",
    benefit: "Portfolio admin without spreadsheets.",
    heroTitle: "Property intelligence, simplified.",
    heroLead:
      "Proplyst is a property-management platform for landlords, portfolios and property-management teams — every property, unit, tenant, lease, payment and maintenance record in one place, with clear financial visibility.",
    verification: "partner",
    platformOf: { name: "GenBridge", legalName: "GENBRIDGE (Pty) Ltd", url: "https://genbridge.co.za", productUrl: "https://proplyst.co.za" },
    audience: ["Landlords", "Property portfolios", "Managing agents", "Body corporates"],
    problems: [
      "Leases, invoices and payments spread across spreadsheets and email.",
      "Meter readings and recoveries captured by hand.",
      "Maintenance requests lost between tenant, agent and contractor.",
    ],
    groups: [
      {
        id: "capabilities",
        title: "What Proplyst covers",
        features: [
          { name: "Properties and units" },
          { name: "Tenants and leases" },
          { name: "Payments" },
          { name: "Invoices" },
          { name: "Maintenance" },
          { name: "Inspections" },
          { name: "Documents" },
          { name: "Meter readings" },
          { name: "Notices" },
          { name: "Financial visibility" },
          { name: "Reporting" },
          { name: "Web, Android and iOS access" }
        ],
      },
    ],
    screenshots: [
      {
        src: "/screens/genbridge-proplyst.webp",
        alt: "Proplyst page on the GenBridge website",
        caption: "Proplyst on the GenBridge website.",
        kind: "desktop",
        width: 1200,
        height: 750,
      },
    ],
    seoTitle: "Proplyst — Property Management Software (a GenBridge platform)",
    seoDescription:
      "Proplyst property management for landlords and managing agents: properties, units, tenants, leases, payments, maintenance and reporting. A platform of GENBRIDGE (Pty) Ltd.",
  },
  {
    slug: "fleet-governance",
    name: "GenBridge Fleet Governance",
    shortName: "Fleet Governance",
    icon: "truck",
    tagline: "Gate movements, inspections, fuel and approvals — governed and evidenced.",
    benefit: "An audit trail for everything that happens around the vehicle.",
    heroTitle: "Govern what happens around the vehicle.",
    heroLead:
      "An operational governance layer around a company's fleet. Gate movements, driver verification, inspections, cargo, fuel and approvals become recorded events with evidence attached — sitting on top of the tracker you already use.",
    verification: "partner",
    platformOf: { name: "GenBridge", legalName: "GENBRIDGE (Pty) Ltd", url: "https://genbridge.co.za", productUrl: "https://genbridge.co.za/platforms/fleet-governance" },
    audience: ["Logistics operators", "Construction fleets", "Security companies", "Corporate vehicle pools"],
    problems: [
      "Vehicle condition disputes with no photo evidence.",
      "Fuel and movement records that don't reconcile.",
      "Licence and permit renewals tracked from memory.",
    ],
    groups: [
      {
        id: "capabilities",
        title: "What Fleet Governance covers",
        features: [
          { name: "Gate-in and gate-out" },
          { name: "Driver verification" },
          { name: "Inspections" },
          { name: "Evidence capture" },
          { name: "Approvals" },
          { name: "Cargo and load governance" },
          { name: "Fuel governance" },
          { name: "Reconciliation" },
          { name: "Audit trails" },
          { name: "Compliance" },
          { name: "Tracker integrations" },
          { name: "Geofencing" },
          { name: "Management visibility" },
          { name: "External audit packs" }
        ],
      },
    ],
    screenshots: [
      {
        src: "/screens/genbridge-fleet.webp",
        alt: "GenBridge Fleet Governance page on the GenBridge website",
        caption: "Fleet Governance on the GenBridge website.",
        kind: "desktop",
        width: 1200,
        height: 750,
      },
    ],
    seoTitle: "Fleet Governance Software — Inspections, Fuel & Audit (GenBridge)",
    seoDescription:
      "GenBridge Fleet Governance: gate movements, driver verification, inspections with evidence, fuel approvals and audit trails on top of your existing tracker. A platform of GENBRIDGE (Pty) Ltd.",
  },
  {
    slug: "construction",
    name: "Construction Software",
    shortName: "Construction",
    icon: "hardhat",
    tagline: "Custom contractor platforms and the GenBridge Construction operating platform.",
    benefit: "Tighter control over projects, procurement and labour.",
    heroTitle: "Software built for how construction actually runs.",
    heroLead:
      "Custom platforms built for individual contractors — milestones, procurement, workforce attendance and site security — alongside GenBridge Construction, an operating platform for civil and mechanical construction.",
    productStatus: "live",
    verification: "reported",
    audience: ["Main contractors", "Civil contractors", "Project managers", "Site administrators"],
    problems: [
      "Procurement, labour and milestones tracked in separate spreadsheets.",
      "Attendance disputes at month-end payroll.",
      "Site losses discovered too late to act on.",
    ],
    groups: [
      {
        id: "custom",
        title: "Custom contractor platform",
        intro: "A platform delivered for Mirai Construction and HMH Group.",
        features: [
          { name: "Project milestone tracking", status: "live" },
          { name: "AI-assisted procurement", status: "live" },
          { name: "Face-recognition attendance for payroll", status: "live" },
          { name: "Site theft and loss detection", status: "live" },
        ],
      },
      {
        id: "genbridge-construction",
        title: "GenBridge Construction",
        intro:
          "A construction operating platform for civil and mechanical environments, from GENBRIDGE (Pty) Ltd. Projects, sites, BOQs and WBS connect to procurement, stock, deliveries, fuel and workforce records. Its estimating and BOQ-costing module is currently being tested by estimators.",
        features: [
          { name: "Estimating and BOQ costing with a \u201cHow calculated?\u201d trace", status: "testing" },
          { name: "Projects, sites and WBS milestones" },
          { name: "Weekly and monthly planning" },
          { name: "Procurement, suppliers and material requests" },
          { name: "Warehouses, stock and deliveries" },
          { name: "Fuel and workforce records" },
          { name: "Documents and evidence" },
          { name: "Cost visibility and progress reporting" },
          { name: "Management dashboards" },
        ],
        note: "GenBridge Construction is a platform of GENBRIDGE (Pty) Ltd.",
      },
    ],
    clients: ["Mirai Construction", "HMH Group"],
    screenshots: [
      {
        src: "/screens/genbridge-construction.webp",
        alt: "GenBridge Construction page on the GenBridge website",
        caption: "GenBridge Construction on the GenBridge website.",
        kind: "desktop",
        width: 1200,
        height: 750,
      },
    ],
    seoTitle: "Construction Management Software — Custom & GenBridge Construction",
    seoDescription:
      "Custom construction platforms with milestone tracking, AI-assisted procurement, face-recognition attendance and loss detection. Built by NextGen Intelligence, Durban.",
  },
  {
    slug: "custom-software",
    name: "Custom Software Development",
    shortName: "Custom Software",
    icon: "code",
    tagline: "Tailored systems for problems off-the-shelf software doesn't solve.",
    benefit: "Software that fits your process — not the other way around.",
    heroTitle: "When generic software doesn't fit, we build what does.",
    heroLead:
      "Many of NextGen's products started as custom builds for a single business. We design, build, deploy and support tailored systems — from internal dashboards to multi-tenant platforms and AI-assisted workflows.",
    productStatus: "live",
    verification: "reported",
    audience: ["SMEs with unique workflows", "Operations-heavy businesses", "Teams outgrowing spreadsheets"],
    problems: [
      "Critical processes running on spreadsheets and WhatsApp groups.",
      "Several disconnected tools that don't talk to each other.",
      "Off-the-shelf software that forces you to change how you work.",
    ],
    groups: [
      {
        id: "capabilities",
        title: "What we build",
        features: [
          { name: "Business process automation", status: "live" },
          { name: "Custom dashboards and reporting", status: "live" },
          { name: "Database-backed web applications", status: "live" },
          { name: "API and payment integrations", status: "live" },
          { name: "Multi-tenant SaaS platforms", status: "live" },
          { name: "AI-assisted workflows", status: "live" },
          { name: "Financial and operational systems", status: "live" },
          { name: "AI camera and computer-vision monitoring", status: "development" },
        ],
      },
    ],
    screenshots: [],
    seoTitle: "Custom Software Development in Durban — NextGen Intelligence",
    seoDescription:
      "Custom software development in Durban: business automation, dashboards, integrations, multi-tenant SaaS and AI-assisted workflows for South African businesses.",
  },
  {
    slug: "ai-vision-security",
    name: "AI Vision Security Monitoring",
    shortName: "AI Camera Security",
    icon: "cctv",
    tagline: "Many camera feeds, one platform, and AI that alerts when someone enters a property.",
    benefit: "Faster, more reliable intrusion alerts for security teams.",
    heroTitle: "AI that watches every camera, so your team doesn't have to.",
    heroLead:
      "We're building an AI camera monitoring platform with South African security companies. Multiple camera feeds come into one system, computer vision detects people entering protected areas, and alerts reach the people who respond — designed to be leased by security providers to their clients.",
    productStatus: "development",
    verification: "reported",
    audience: ["Security companies", "Armed response providers", "Business premises", "Estates and sites"],
    problems: [
      "Control rooms can't watch dozens of camera feeds at once.",
      "Motion alarms trigger on wind, animals and headlights — so real alerts get ignored.",
      "Footage is only reviewed after an incident, when it's too late.",
    ],
    groups: [
      {
        id: "monitoring",
        title: "Monitoring and detection",
        intro: "The core of the platform, currently in development with security-company partners.",
        features: [
          { name: "Multiple camera feeds in one platform", status: "development" },
          { name: "AI person and intruder detection", status: "development" },
          { name: "Real-time intrusion alerts", status: "development" },
          { name: "Protected zones per site", status: "development" },
        ],
      },
      {
        id: "operations",
        title: "For security operations",
        features: [
          { name: "Alert snapshots and event history", status: "roadmap" },
          { name: "Control-room dashboard across client sites", status: "roadmap" },
          { name: "Leasing model for security providers", status: "roadmap" },
        ],
      },
    ],
    screenshots: [],
    seoTitle: "AI Camera Security Monitoring for Security Companies — South Africa",
    seoDescription:
      "AI camera monitoring in development with South African security companies: multiple feeds in one platform, AI intruder detection and real-time alerts. Built by NextGen Intelligence.",
  },
  {
    slug: "drone-systems",
    name: "Autonomous Drone Systems",
    shortName: "Drone Systems",
    icon: "radar",
    tagline: "Research into AI-assisted drone delivery, aerial monitoring and fleet coordination.",
    benefit: "Long-term research — not a commercial service today.",
    heroTitle: "Beyond software. Building what's next.",
    heroLead:
      "Alongside our business software, NextGen is researching autonomous drone systems for delivery and aerial security monitoring. This is a long-term research and development initiative — not a product or service we offer today.",
    stageLabel: "Research & development",
    verification: "research",
    audience: ["Logistics and delivery", "Security providers", "Aviation partners", "Research partners"],
    problems: [
      "Last-mile delivery is slow and expensive for small, urgent orders.",
      "Large properties are hard to patrol on foot or by vehicle.",
      "Autonomous aircraft need planning and coordination software before they can scale safely.",
    ],
    groups: [
      {
        id: "research",
        title: "Areas of research",
        intro:
          "We're starting where a software company should: with simulation, technical development and controlled demonstrations of the planning, coordination and integration software autonomous systems need.",
        features: [
          { name: "Autonomous drone delivery" },
          { name: "AI-assisted mission and route planning" },
          { name: "Multi-drone fleet coordination" },
          { name: "Logistics optimisation and business-system integration" },
          { name: "Aerial security monitoring, extending our computer-vision work" },
          { name: "Simulation-first testing" },
        ],
        note: "Real-world flight operations require the appropriate aviation approvals and qualified operating partners, and we will only operate within those requirements. We do not currently offer commercial drone delivery or monitoring, and we have not announced pricing or launch dates.",
      },
    ],
    screenshots: [],
    seoTitle: "Autonomous Drone Systems Research — NextGen Intelligence",
    seoDescription:
      "NextGen Intelligence's long-term research into autonomous drone systems: AI mission planning, fleet coordination, delivery and aerial monitoring. Research only — not a commercial service.",
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
