/**
 * GenBridge — a separate company (GENBRIDGE (Pty) Ltd).
 * Source: GenBridge's own website copy states that Proplyst, Fleet Governance and
 * GenBridge Construction "are built, owned and developed by GENBRIDGE".
 * Do not describe these platforms as NextGen Intelligence products.
 */
import type { Status } from "./site";

export const genbridge = {
  name: "GenBridge",
  legalName: "GENBRIDGE (Pty) Ltd",
  url: "https://genbridge.co.za",
  /** Relationship statement — keep factual. Update only once the legal relationship is confirmed in writing. */
  relationship:
    "GenBridge is a separate South African technology company. Our founder, Mohammed Moosa, is also involved in building GenBridge's platforms.",
};

export interface GenbridgePlatform {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  url: string;
  /** Only where verified from source code; otherwise omitted */
  verifiedStatus?: { status: Status; label: string };
  screenshot: { src: string; alt: string };
}

export const genbridgePlatforms: GenbridgePlatform[] = [
  {
    id: "proplyst",
    name: "Proplyst",
    tagline: "Property intelligence simplified.",
    description:
      "A property-management platform for landlords, portfolios and property-management teams — properties, units, tenants, leases, payments and maintenance in one governed system.",
    highlights: ["Properties and units", "Tenants and leases", "Payments", "Maintenance", "Web, Android and iOS"],
    url: "https://proplyst.co.za",
    screenshot: { src: "/screens/genbridge-proplyst.webp", alt: "Proplyst page on the GenBridge website" },
  },
  {
    id: "fleet-governance",
    name: "GenBridge Fleet Governance",
    tagline: "Govern what happens around the vehicle.",
    description:
      "An operational governance layer around a company's fleet: gate movements, driver verification, inspections, cargo, fuel and approvals become recorded events with evidence attached and a sealed audit trail.",
    highlights: ["Gate-out and gate-in", "Driver verification", "Inspections with evidence", "Fuel approvals", "Audit trail"],
    url: "https://genbridge.co.za/platforms/fleet-governance",
    screenshot: { src: "/screens/genbridge-fleet.webp", alt: "GenBridge Fleet Governance page on the GenBridge website" },
  },
  {
    id: "construction",
    name: "GenBridge Construction",
    tagline: "Operational intelligence for civil and mechanical construction.",
    description:
      "A construction operating platform for civil and mechanical environments. Its first module — traceable estimating and BOQ costing — is being tested by estimators against their existing spreadsheet process.",
    highlights: ["Estimating and BOQ costing", "Tender revisions", "“How calculated?” trace", "Excel export"],
    url: "https://genbridge.co.za/platforms/construction",
    verifiedStatus: { status: "testing", label: "Estimating module in testing" },
    screenshot: { src: "/screens/genbridge-construction.webp", alt: "GenBridge Construction page on the GenBridge website" },
  },
];
