/**
 * Product catalogue — aggregated from src/content/catalogue/*.ts.
 * Statuses come with a `verification` source; docs/CAPABILITY_REGISTER.md is generated from this data.
 */
import type { Solution } from "./types";
import { hospitalitySolutions } from "./catalogue/hospitality";
import { operationsSolutions } from "./catalogue/operations";
import { propertySolutions } from "./catalogue/property";
import { constructionSolutions } from "./catalogue/construction";
import { fleetSolutions } from "./catalogue/fleet";
import { aiSecuritySolutions } from "./catalogue/ai-security";

export type { Feature, FeatureGroup, Screenshot, Solution, SolutionIconName as SolutionIcon } from "./types";

export const solutions: Solution[] = [
  ...hospitalitySolutions,
  ...operationsSolutions,
  ...propertySolutions,
  ...constructionSolutions,
  ...fleetSolutions,
  ...aiSecuritySolutions,
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
