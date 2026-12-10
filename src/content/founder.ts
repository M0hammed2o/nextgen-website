/**
 * Founder portfolio content. Only include claims that can be backed by
 * repositories, deployments or documents. Items listed in REVIEW.md still
 * need the founder's confirmation before production.
 */

/** Professional focus areas (shown on /founder and mirrored in the Person structured data). */
export const founderFocus: { title: string; body: string }[] = [
  { title: "Enterprise software engineering", body: "Multi-tenant platforms, operational dashboards and integrations built and run through NextGen Intelligence." },
  { title: "Artificial intelligence and AI agents", body: "Menu-grounded WhatsApp ordering and business-specific agents with human approval and audit trails." },
  { title: "Computer vision and industrial monitoring", body: "AI camera monitoring implementations in construction and industrial settings, and progress-monitoring research." },
  { title: "Business transformation", body: "Analysing how organisations operate and replacing manual processes with reliable systems." },
  { title: "Property and construction technology", body: "Construction procurement automation, and involvement in building GenBridge's Proplyst and construction platforms." },
  { title: "Autonomous systems research", body: "Early research into drone mission planning and coordination, explored with prospective partners." },
];

export const founderIntro = {
  role: "Founder of NextGen Intelligence · Software, AI and computer-vision engineer · Technology consultant",
  location: "Durban, South Africa",
  /** Owner to confirm whether completed; wording deliberately describes current studies. */
  study: "Studying BCIS Application Development",
  summary: [
    "I build business software that runs in production — a multi-tenant restaurant platform with AI WhatsApp ordering, POS and payments, plus gym, inventory and construction systems — through NextGen Intelligence, the company I founded. I also work on GenBridge's property, fleet and construction platforms.",
    "My focus is enterprise software engineering, applied AI, computer vision and business automation: turning manual business processes into reliable systems with clear data models, tests and honest operational limits — and exploring autonomous systems through research with prospective partners. GenBridge's platforms (Proplyst, Fleet Governance, Construction) belong to GENBRIDGE (Pty) Ltd.",
  ],
  /** How he works with organisations (replaces the earlier job-seeking line, removed at the owner's request). */
  engagement: "Leads NextGen Intelligence's engineering and consulting: enterprise software, business automation, AI agents and computer vision for organisations across South Africa, alongside research into autonomous systems.",
};

/** Technologies evidenced in repositories or deployed systems. Add others once evidence is linked. */
export const skillGroups: { title: string; items: string[] }[] = [
  { title: "Languages", items: ["Python", "TypeScript", "SQL"] },
  { title: "Backend", items: ["FastAPI", "SQLAlchemy (async)", "REST API design", "Background job queues (ARQ/Redis)", "Server-sent events"] },
  { title: "Data", items: ["PostgreSQL", "Alembic migrations", "Redis", "Multi-tenant data modelling", "Decimal-exact calculation"] },
  { title: "Frontend", items: ["React", "Next.js", "Vite", "Tailwind CSS", "Accessible UI"] },
  { title: "AI & integrations", items: ["LLM-assisted workflows (OpenAI API)", "WhatsApp Business Cloud API", "Payment-provider webhooks", "Uber Eats API", "Stripe & PayFast billing"] },
  { title: "Engineering practice", items: ["Pytest", "Vitest", "Playwright", "Docker Compose", "GitHub Actions CI", "Cloudflare Workers"] },
];

export interface CaseStudy {
  id: string;
  title: string;
  summary: string;
  problem: string;
  architecture: string[];
  technologies: string[];
  contribution: string;
  collaboration: string;
  testing: string[];
  outcome: string;
  lessons: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "ai-ordering",
    title: "AI-powered WhatsApp ordering for restaurants",
    summary:
      "A multi-tenant platform that lets restaurant customers order in natural language on WhatsApp — with the AI kept strictly away from prices and menu truth.",
    problem:
      "Independent restaurants take many orders on WhatsApp by hand: staff read messages, re-type orders and chase payments. Customers write informally (\u201ctwo of your burgers, no tomato\u201d), so a rigid menu bot fails — but an unconstrained language model can invent items or prices.",
    architecture: [
      "FastAPI backend with async SQLAlchemy on PostgreSQL; Redis-backed ARQ workers process inbound webhooks and an outbox delivers WhatsApp messages reliably.",
      "A conversation state machine (greeting → browsing → cart → confirmation → details) owns the order; the language model only proposes structured actions such as add, replace or remove.",
      "Every proposed action is validated against the tenant's real menu, options and add-ons before the cart changes, so prices and availability always come from the database.",
      "Multi-tenant by design: each restaurant's WhatsApp number, menu, payment provider credentials (encrypted at rest) and settings are isolated.",
      "Checkout produces payment links with the restaurant's own provider and confirms orders only from verified provider webhooks.",
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL", "Redis / ARQ", "OpenAI API", "WhatsApp Cloud API", "Pytest", "GitHub Actions"],
    contribution:
      "Primary author of the repository (about 300 commits). I designed the architecture and state model, implemented the platform, and run its testing and releases.",
    collaboration:
      "Developed with AI coding assistants under my direction. I own requirements, architecture decisions, review of generated code, test design and production releases.",
    testing: [
      "A conversation-replay framework drives the real message pipeline with a scripted language model; 1,284 scripted conversations (modifiers, cart edits, South African slang, recovery paths) run on every change to main in CI.",
      "The full suite has more than 3,800 automated tests, including tests that check secrets and access tokens are never logged.",
      "Known bugs are tracked with IDs and fixed with regression tests (for example, multi-unit cart edits and option allocation).",
    ],
    outcome:
      "In production for restaurant clients, with POS, payments, receipts, loyalty and stock modules built around the ordering core.",
    lessons: [
      "Let the model interpret, never decide: deterministic code must own anything that costs money.",
      "Replay tests turn conversational bugs into permanent regression checks.",
    ],
  },
  {
    id: "integrations",
    title: "Payment and delivery-platform integrations",
    summary:
      "Integrating five South African payment options and the Uber Eats API without ever marking an unpaid or unapproved order as real.",
    problem:
      "Restaurants use different payment providers, and delivery platforms each have their own APIs, approval processes and failure modes. A wrong \u201cpaid\u201d status or an accepted order nobody cooks costs a restaurant real money.",
    architecture: [
      "Provider adapters behind a registry (Yoco, PayFast, iKhokha, Stitch, direct EFT); every webhook is signature-verified and the paid amount and currency are checked before an order is marked paid.",
      "Split payments and POS pay-by-link only enable providers whose webhooks carry a verifiable amount — the others are disabled with a clear reason instead of being trusted.",
      "A delivery-platform layer maps external orders to one canonical order model that feeds the same kitchen, stock and reporting engine.",
      "Uber Eats adapter with capability flags, webhook idempotency and an accept-deadline watchdog; sandbox and awaiting-approval connections are never treated as live.",
      "Mr D publishes no partner API, so its adapter is an explicit stub that refuses every call; Mr D data enters only through a daily report import.",
    ],
    technologies: ["Python", "FastAPI", "httpx", "Webhooks", "Idempotency keys", "PostgreSQL", "Pytest"],
    contribution:
      "Designed and implemented the payment and delivery layers, including the provider support matrix and its safety rules.",
    collaboration:
      "Developed with AI coding assistants under my direction, following written design contracts that every change must respect.",
    testing: [
      "More than 100 unit tests for the delivery module alone, plus release-gate tests for checkout idempotency, refunds and loyalty atomicity.",
      "Production configuration is validated at start-up so placeholder secrets cannot reach production.",
    ],
    outcome:
      "Payment links are live with five options. The Uber Eats integration is built and tested but awaits Uber's production approval; delivery-report import for stock reconciliation is in testing.",
    lessons: [
      "Treat \u201cwe can't verify this\u201d as a hard stop, not an edge case.",
      "An honest stub is safer than an integration that pretends to work.",
    ],
  },
  {
    id: "estimating-engine",
    title: "A traceable, multi-tenant estimating engine",
    summary:
      "For GenBridge Construction: replacing a legacy tender-pricing spreadsheet with a system that reproduces the workbook exactly — and explains every number.",
    problem:
      "An industrial contractor priced tenders in a large Excel workbook. The logic was correct but fragile, hard to audit and understood by very few people. Any replacement had to produce the same answers before it could be trusted.",
    architecture: [
      "Modular monolith: React + TypeScript frontend, FastAPI backend, PostgreSQL persistence.",
      "Tenant-scoped domain model (organisation → clients → tenders → revisions → BOQs) with organisation_id on every tenant table; Row Level Security designed as defence in depth.",
      "Versioned formula families: the first deliberately reproduces the accepted workbook behaviour — including a documented reconciliation variance — rather than silently \u2018fixing\u2019 it.",
      "Rate and norm books follow a master → snapshot → override pattern so historical tenders never change when master data does.",
      "Every calculation run stores results and a trace, powering a \u201cHow calculated?\u201d inspector for each BOQ item.",
    ],
    technologies: ["React", "TypeScript", "FastAPI", "Python Decimal", "PostgreSQL", "Alembic", "Docker Compose", "Pytest"],
    contribution:
      "Sole committer on the repository. I scoped the prototype, analysed the source workbook, designed the domain model and calculation engine, and implemented and tested the system.",
    collaboration:
      "Built with AI coding assistants under my direction. I own the requirements, architecture decisions, review of generated code, test design and verification against the workbook.",
    testing: [
      "Golden-reference tests compare engine output with values extracted from the source workbook, to the cent where Excel's precision allows.",
      "Binary floating point is banned from the engine; a documented tolerance is used only where Excel's own float export limits precision.",
      "A CI-runnable end-to-end suite is a known gap.",
    ],
    outcome:
      "A working prototype being tested by the client's estimators against their existing process. Excel import and full workbook parity are not yet complete — and are documented as such.",
    lessons: [
      "Replicate before you improve: matching the legacy output exactly is what earns the right to change it.",
      "Write down what isn't built. A clear limitations document builds more trust than an over-claimed demo.",
    ],
  },
];
