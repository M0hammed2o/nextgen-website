import { solutions, type Solution } from "./solutions";

/** How solutions are grouped in the menu, footer, homepage and solutions index. */
export const solutionGroups: { id: string; title: string; slugs: string[] }[] = [
  { id: "hospitality", title: "Hospitality", slugs: ["restaurant-pos", "whatsapp-ordering"] },
  { id: "operations", title: "Business operations", slugs: ["gym-management", "inventory-management", "workforce-payroll", "custom-software"] },
  { id: "assets", title: "Property, fleet & construction", slugs: ["proplyst", "fleet-governance", "construction"] },
  { id: "security", title: "Security & autonomous systems", slugs: ["ai-vision-security", "drone-systems"] },
];

export const groupedSolutions = solutionGroups.map((g) => ({
  ...g,
  items: g.slugs.map((slug) => solutions.find((s) => s.slug === slug)).filter(Boolean) as Solution[],
}));

export const orderedSolutions: Solution[] = groupedSolutions.flatMap((g) => g.items);
