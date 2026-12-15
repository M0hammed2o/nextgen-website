/**
 * Content model for the NextGen Intelligence website.
 *
 * Every product page, service page and legal document is plain data. Pages render it;
 * the build turns it into per-route HTML, the sitemap, the static legal pages and
 * docs/CAPABILITY_REGISTER.md. Change content here, not in components.
 */

/**
 * Feature / product availability.
 *  - live         Deployed and in use by businesses.
 *  - testing      Built; being tested or piloted before general release.
 *  - development  Actively being built. Not yet available.
 *  - roadmap      Planned. Not yet being built.
 *  - research     Research and development. Not a product or service.
 *
 * Never promote a status without evidence or the owner's written confirmation.
 */
export type Status = "live" | "testing" | "development" | "roadmap" | "research";

/**
 * Where a page's statuses come from.
 *  - source   Checked against the product's source code and test suite.
 *  - reported Deployments reported by the company; source not reviewed for the website.
 *  - partner  Platform of another company (GenBridge). Capabilities come from its own public website.
 *  - concept  Proposal or solution design. Not a deployed product.
 *  - research Research initiative. Not a product or service.
 */
export type Verification = "source" | "reported" | "partner" | "concept" | "research";

export interface Feature {
  name: string;
  /** Omit only for partner platforms whose feature statuses we do not publish */
  status?: Status;
  /** One short sentence explaining what the feature does for the business */
  detail?: string;
}

export interface FeatureGroup {
  id: string;
  title: string;
  /** One or two sentences: how this part of the system improves the operation */
  intro?: string;
  /** Caveats, trademark notices, boundaries ("cannot certify weld quality", etc.) */
  note?: string;
  features: Feature[];
}

export interface Step {
  title: string;
  body: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface ExternalLink {
  label: string;
  href: string;
}

export interface Integration {
  name: string;
  status: Status;
  note?: string;
}

/** Interactive illustration keys. Data lives in src/content/illustrations.ts. All are labelled "Illustrative". */
export type IllustrationId =
  | "whatsapp-order"
  | "tenant-agent"
  | "maintenance-flow"
  | "procurement-flow"
  | "camera-alert"
  | "tank-progress"
  | "water-meter"
  | "fleet-gate"
  | "agent-workflow"
  | "drone-mission";

export type SolutionIconName =
  | "utensils"
  | "message"
  | "dumbbell"
  | "building"
  | "truck"
  | "hardhat"
  | "boxes"
  | "users"
  | "code"
  | "cctv"
  | "radar"
  | "bot"
  | "factory"
  | "droplets"
  | "landmark"
  | "clipboard"
  | "cube"
  | "shield"
  | "network"
  | "compass"
  | "plug"
  | "lightbulb";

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
  icon: SolutionIconName;
  /** One-line explanation for cards (max ~110 characters) */
  tagline: string;
  /** Main business benefit, used in the mega-menu (max ~70 characters) */
  benefit: string;
  heroTitle: string;
  heroLead: string;
  /** Product-level status. Omit for partner platforms; use stageLabel for research or services. */
  productStatus?: Status;
  verification: Verification;
  /** Shown instead of a status badge, e.g. "Research & development" or "Specialist service" */
  stageLabel?: string;
  /** Platforms owned by another company — shown as "GenBridge platform" */
  platformOf?: { name: string; legalName: string; url: string; productUrl?: string };
  /** Short proof points under the hero — verifiable facts only */
  proof?: string[];
  /** What the solution is — 1 to 3 short paragraphs */
  overview: string[];
  audience: string[];
  problems: string[];
  /** How it works in practice — 4 to 10 steps */
  howItWorks?: { title: string; intro?: string; steps: Step[] };
  /** Interactive diagram shown with How it works */
  illustration?: IllustrationId;
  groups: FeatureGroup[];
  /** Intended business benefits — no invented numbers */
  benefits: string[];
  integrations?: Integration[];
  /** Deployment and development status in plain words */
  deployment: string;
  faqs: Faq[];
  /** Extra outbound buttons (e.g. Visit Proplyst). Official URLs come from src/content/site.ts */
  links?: ExternalLink[];
  /** Related solution or service slugs, e.g. "proplyst" or "services/ai-development" */
  related?: string[];
  /** Approved public client names connected to this product (text only, no logos) */
  clients?: string[];
  /** Genuine product output under /public/screens (demo data only) */
  screenshots: Screenshot[];
  seoTitle: string;
  seoDescription: string;
}

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  icon: SolutionIconName;
  tagline: string;
  benefit: string;
  heroTitle: string;
  heroLead: string;
  overview: string[];
  /** What the engagement covers */
  offerings: Step[];
  /** How an engagement runs */
  approach: Step[];
  deliverables: string[];
  /** Boundaries and conditions (e.g. "penetration testing only under a written scope of authorisation") */
  boundaries?: string[];
  faqs: Faq[];
  related?: string[];
  seoTitle: string;
  seoDescription: string;
}

/* ---------------- Legal documents ---------------- */

/**
 * Inline text supports links written as [text](/path) or [text](https://…) or [text](mailto:…).
 * Nothing else is parsed — no HTML.
 */
export type LegalBlock =
  | { p: string }
  | { h3: string }
  | { ul: string[] }
  | { ol: string[] }
  /** Highlighted box, e.g. the opt-out vs deletion distinction */
  | { callout: string; title?: string };

export interface LegalSection {
  id: string;
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalDoc {
  /** Route, e.g. "/privacy". The same document is rendered by React and as static HTML. */
  path: string;
  title: string;
  /** Shown under the title */
  summary: string;
  /** ISO date, e.g. "2026-12-09" */
  effectiveDate: string;
  /** Semantic version of the document, e.g. "2.0-draft" */
  version: string;
  /**
   * "draft" shows a banner and blocks production builds until the owner approves the text
   * (set to "approved" and record the approval in docs/LEGAL_REVIEW.md).
   */
  approval: "draft" | "approved";
  sections: LegalSection[];
}

/* ---------------- Knowledge Centre ---------------- */

export interface ArticleSource {
  title: string;
  publisher: string;
  url: string;
  /** ISO date the source was checked */
  accessed: string;
}

export interface Article {
  slug: string;
  title: string;
  /** Meta description, ≤160 characters */
  description: string;
  /** 2–3 sentence standfirst shown under the title */
  summary: string;
  category: "Hospitality" | "Property" | "Construction" | "Industrial AI" | "Fleet" | "AI and automation" | "Security and privacy" | "Software" | "Research";
  /** ISO dates */
  published: string;
  updated: string;
  readingMinutes: number;
  /** Organisation byline only — never a personal name without the owner's approval */
  author: "NextGen Intelligence";
  schemaType: "Article" | "TechArticle";
  /** Solution slugs or services/<slug> */
  related: string[];
  /** Body uses the same blocks as legal documents (p, h3, ul, ol, callout; inline [text](url) links) */
  sections: LegalSection[];
  sources: ArticleSource[];
}
