import { solutionIndex as solutions, serviceIndex as services, type SolutionSummary, type ServiceSummary } from "./generated/index-data";

export type { SolutionSummary, ServiceSummary };

/** Solution groups used by the mega-menu, footer, homepage and solutions index (owner-specified structure). */
export const solutionGroups: { id: string; title: string; slugs: string[] }[] = [
  { id: "hospitality", title: "Hospitality and retail", slugs: ["restaurant-pos", "whatsapp-ordering", "inventory-management", "gym-management"] },
  { id: "property", title: "Property and infrastructure", slugs: ["proplyst", "smart-utility-metering", "cemetery-management"] },
  { id: "construction", title: "Construction and industrial", slugs: ["construction", "ai-procurement", "industrial-ai-monitoring", "construction-visualisation"] },
  { id: "fleet", title: "Fleet and workforce", slugs: ["fleet-governance", "workforce-payroll"] },
  { id: "ai", title: "Artificial intelligence and security", slugs: ["ai-agents", "ai-vision-security", "drone-systems"] },
];

export const groupedSolutions = solutionGroups.map((g) => ({
  ...g,
  items: g.slugs.map((slug) => solutions.find((s) => s.slug === slug)).filter(Boolean) as SolutionSummary[],
}));

export const orderedSolutions: SolutionSummary[] = groupedSolutions.flatMap((g) => g.items);

export { industryPages } from "./industryPages";

export const serviceOrder = [
  "custom-software-development",
  "technology-consulting",
  "systems-integration",
  "ai-development",
  "cybersecurity-consulting",
];

export const orderedServices: ServiceSummary[] = serviceOrder
  .map((slug) => services.find((s) => s.slug === slug))
  .filter(Boolean) as ServiceSummary[];

export const companyLinks = [
  { label: "About us", to: "/about" },
  { label: "Our work", to: "/our-work" },
  { label: "Research and innovation", to: "/research" },
  { label: "Strategic partnerships", to: "/partnerships" },
  { label: "Knowledge Centre", to: "/insights" },
  { label: "GenBridge", to: "/genbridge" },
  { label: "Trust and security", to: "/trust" },
  { label: "Contact us", to: "/contact" },
];

/** Resolve a `related` entry ("proplyst" or "services/ai-development") to a link. */
export const resolveRelated = (ref: string): { to: string; name: string; tagline: string } | null => {
  if (ref.startsWith("services/")) {
    const s = services.find((x) => x.slug === ref.slice(9));
    return s ? { to: `/services/${s.slug}`, name: s.shortName, tagline: s.tagline } : null;
  }
  const s = solutions.find((x) => x.slug === ref);
  return s ? { to: `/solutions/${s.slug}`, name: s.shortName, tagline: s.tagline } : null;
};
