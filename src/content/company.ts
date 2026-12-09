import type { SolutionIconName, Step } from "./types";

/** Company-level copy shared by the homepage, About, Services and Research pages. */

export const mission =
  "To help businesses operate more intelligently through practical software engineering, artificial intelligence and connected technology.";

export const vision =
  "To build a technology company that develops intelligent systems capable of transforming how businesses operate across industries in South Africa and beyond.";

export const methodology: Step[] = [
  { title: "Understand the business", body: "We start with how your organisation makes money, serves customers and makes decisions — before we talk about technology." },
  { title: "Analyse existing operations", body: "We map the real workflow: who does what, which systems and spreadsheets are involved, and where information is re-typed or lost." },
  { title: "Identify inefficiencies and opportunities", body: "We look for avoidable administration, duplicated effort, blind spots and costs that software, AI or automation can genuinely reduce." },
  { title: "Design a suitable solution", body: "Sometimes that's a new platform; often it's an integration, an automation or a better use of a system you already own. We recommend what fits." },
  { title: "Develop and integrate", body: "We build in short, visible increments and connect the solution to the systems and people that need it." },
  { title: "Test and deploy", body: "Automated tests, realistic trials and a controlled rollout, so the system is trusted on day one." },
  { title: "Support and improve", body: "We stay involved after go-live — fixing, refining and extending the system as the business changes." },
];

export const capabilities: { id: string; title: string; body: string; icon: SolutionIconName; links: { label: string; to: string }[] }[] = [
  {
    id: "ai",
    title: "Artificial intelligence and intelligent automation",
    body: "Business-specific AI agents, document extraction and conversational ordering — connected to real systems, with human approval where it matters.",
    icon: "bot",
    links: [
      { label: "AI agents", to: "/solutions/ai-agents" },
      { label: "AI development", to: "/services/ai-development" },
    ],
  },
  {
    id: "software",
    title: "Enterprise software development",
    body: "Multi-tenant platforms, operational dashboards and integrations engineered for reliability, security and growth.",
    icon: "code",
    links: [
      { label: "Custom software", to: "/services/custom-software-development" },
      { label: "Systems integration", to: "/services/systems-integration" },
    ],
  },
  {
    id: "consulting",
    title: "Business and technology consulting",
    body: "Independent analysis of how your organisation runs and a practical plan for where technology will — and won't — make a difference.",
    icon: "lightbulb",
    links: [{ label: "Technology consulting", to: "/services/technology-consulting" }],
  },
  {
    id: "vision",
    title: "Computer vision and connected infrastructure",
    body: "Camera intelligence, edge computing and connected meters that turn physical activity into structured operational information.",
    icon: "cctv",
    links: [
      { label: "AI camera security", to: "/solutions/ai-vision-security" },
      { label: "Smart metering", to: "/solutions/smart-utility-metering" },
    ],
  },
  {
    id: "platforms",
    title: "Industry-specific software platforms",
    body: "Hospitality, property, construction, fleet and workforce platforms shaped by the real businesses that use them.",
    icon: "network",
    links: [
      { label: "Restaurant POS", to: "/solutions/restaurant-pos" },
      { label: "Proplyst", to: "/solutions/proplyst" },
    ],
  },
  {
    id: "research",
    title: "Research and innovation",
    body: "Long-term work in industrial AI monitoring, autonomous drone systems and edge AI — clearly labelled as research.",
    icon: "radar",
    links: [{ label: "Research and innovation", to: "/research" }],
  },
];

export const industries: { id: string; title: string; problem: string; approach: string; page?: string; links: { label: string; to: string }[] }[] = [
  {
    id: "hospitality",
    title: "Hospitality",
    problem: "Orders arrive by counter, WhatsApp and delivery tablets, and are re-typed while stock and sales live in different places.",
    approach: "One system for point of sale, AI WhatsApp ordering, kitchen tickets, payments and stock.",
    links: [
      { label: "Restaurant POS", to: "/solutions/restaurant-pos" },
      { label: "WhatsApp ordering", to: "/solutions/whatsapp-ordering" },
    ],
  },
  {
    id: "property",
    page: "/industries/property",
    title: "Property",
    problem: "Leases, invoices, maintenance requests and meter readings are spread across spreadsheets, email and WhatsApp chats.",
    approach: "A governed property system with tenant communication, maintenance tracking and utility data in one place.",
    links: [
      { label: "Proplyst", to: "/solutions/proplyst" },
      { label: "Smart metering", to: "/solutions/smart-utility-metering" },
    ],
  },
  {
    id: "construction",
    page: "/industries/construction",
    title: "Construction",
    problem: "Material requests, approvals, deliveries and invoices are tracked on paper and in group chats, so project cost is reconstructed after the fact.",
    approach: "Procurement, milestones and site records connected from request to reconciled invoice.",
    links: [
      { label: "Construction management", to: "/solutions/construction" },
      { label: "AI procurement", to: "/solutions/ai-procurement" },
    ],
  },
  {
    id: "industrial",
    page: "/industries/industrial",
    title: "Industrial operations",
    problem: "Progress on large industrial builds and maintenance is reported manually and is hard to compare with the plan.",
    approach: "Camera feeds, computer vision and project data combined into visual, evidence-based progress records.",
    links: [
      { label: "Industrial AI monitoring", to: "/solutions/industrial-ai-monitoring" },
      { label: "3D visualisation", to: "/solutions/construction-visualisation" },
    ],
  },
  {
    id: "security",
    title: "Security",
    problem: "Control rooms cannot watch every camera, and motion alarms trigger so often that real events get missed.",
    approach: "AI-assisted detection that raises reviewable events with snapshots for operators to act on.",
    links: [{ label: "AI camera security", to: "/solutions/ai-vision-security" }],
  },
  {
    id: "logistics",
    page: "/industries/fleet",
    title: "Logistics and fleet",
    problem: "Trackers show where a vehicle is, but not who authorised the trip, what was loaded or what condition it returned in.",
    approach: "Governance around every vehicle movement: driver verification, inspections, fuel and approvals with evidence.",
    links: [{ label: "Fleet governance", to: "/solutions/fleet-governance" }],
  },
  {
    id: "retail",
    page: "/industries/inventory-manufacturing",
    title: "Retail, wholesale and manufacturing",
    problem: "Price checks and stock counts are slow, and product data is duplicated across spreadsheets.",
    approach: "Barcode-driven stock control, instant product lookup and clean inventory records.",
    links: [{ label: "Retail and inventory", to: "/solutions/inventory-management" }],
  },
  {
    id: "other",
    page: "/industries/custom-software",
    title: "Professional services and enterprises",
    problem: "Teams run critical processes on email, spreadsheets and systems that don't talk to each other.",
    approach: "Process analysis, integration and targeted automation — built around how the organisation already works.",
    links: [
      { label: "Consulting", to: "/services/technology-consulting" },
      { label: "Workforce", to: "/solutions/workforce-payroll" },
    ],
  },
];

export const researchAreas: { title: string; body: string; status: "development" | "research"; link?: { label: string; to: string } }[] = [
  {
    title: "Computer vision",
    body: "Detecting people, vehicles and activity in camera feeds to create reviewable events and progress records.",
    status: "development",
    link: { label: "AI camera security", to: "/solutions/ai-vision-security" },
  },
  {
    title: "Industrial progress monitoring",
    body: "Comparing observed construction activity with planned sequences on large industrial projects.",
    status: "development",
    link: { label: "Industrial AI monitoring", to: "/solutions/industrial-ai-monitoring" },
  },
  {
    title: "Autonomous drone systems",
    body: "Mission planning, multi-drone coordination and simulation-first testing for delivery, inspection and security use cases.",
    status: "research",
    link: { label: "Drone systems research", to: "/solutions/drone-systems" },
  },
  {
    title: "Edge AI",
    body: "Running models on local devices at the site, so video is analysed where it is captured and only events travel to the cloud.",
    status: "research",
  },
  {
    title: "Connected infrastructure",
    body: "Smart meters and IoT sensors reporting into operational dashboards over low-power networks such as LoRaWAN.",
    status: "research",
    link: { label: "Smart utility metering", to: "/solutions/smart-utility-metering" },
  },
  {
    title: "Advanced automation",
    body: "AI agents that work inside defined business rules, with human approval and audit trails built in.",
    status: "development",
    link: { label: "AI agents", to: "/solutions/ai-agents" },
  },
];
