/**
 * Company-wide facts. Everything here is published on the site, so only put
 * confirmed information in this file. Empty strings hide the related UI.
 */
import type { Status } from "./types";

export type { Status } from "./types";

export const site = {
  name: "NextGen Intelligence",
  legalName: "NextGen Intelligence (Pty) Ltd", // as stated in the existing Privacy Policy
  url: "https://nextgenintelligence.co.za",
  email: "info@nextgenintelligence.co.za",
  phoneDisplay: "083 786 6021",
  phoneHref: "tel:+27837866021",
  city: "Durban",
  region: "KwaZulu-Natal",
  country: "South Africa",
  /** Owner-confirmed 2026-12-13. Street line only; locality is city/region/country above. No postal code supplied. */
  registrationNumber: "2025/617826/07",
  streetAddress: "34 Peter Mokaba Ridge",
  informationOfficer: "Mohammed Moosa",
  appLoginUrl: "https://app.nextgenintelligence.co.za",
  githubUrl: "https://github.com/M0hammed2o/nextgen-website",

  /** Founder portfolio links */
  founder: {
    name: "Mohammed Moosa",
    githubUrl: "https://github.com/M0hammed2o",
    linkedinUrl: "",
    /** Path under /public, e.g. "/founder/cv.pdf". Blank hides the download button. */
    cvPath: "",
    /** Path under /public, e.g. "/founder/photo.webp". Blank shows a monogram. */
    photoPath: "",
  },
} as const;

/**
 * Official external platform URLs — the ONLY place these are defined.
 * Verified HTTP 200 on 2026-12-09 (see docs/PUBLIC_SOURCES.md). Re-verify before production.
 */
export const platformUrls = {
  proplyst: "https://proplyst.co.za",
  proplystLogin: "https://proplyst.co.za/login",
  genbridge: "https://genbridge.co.za",
  genbridgeFleet: "https://genbridge.co.za/platforms/fleet-governance",
  genbridgeConstruction: "https://genbridge.co.za/platforms/construction",
  genbridgeProplyst: "https://genbridge.co.za/platforms/proplyst",
} as const;

/** Client platform selector (navbar "Client login"). Only verified, authorised URLs. */
export const clientPlatforms: { name: string; description: string; href: string; operator: string }[] = [
  {
    name: "NextGen Restaurant POS",
    description: "Owner, manager and staff dashboard",
    href: site.appLoginUrl,
    operator: "NextGen Intelligence",
  },
  {
    name: "Proplyst",
    description: "Property management sign-in",
    href: platformUrls.proplystLogin,
    operator: "GENBRIDGE (Pty) Ltd",
  },
  {
    name: "GenBridge platforms",
    description: "Fleet Governance and Construction",
    href: platformUrls.genbridge,
    operator: "GENBRIDGE (Pty) Ltd",
  },
];

export const statusMeta: Record<Status, { label: string; description: string }> = {
  live: { label: "Live", description: "Deployed and in use by businesses." },
  testing: { label: "In testing", description: "Built and being tested or piloted before general release." },
  development: { label: "In development", description: "Actively being built. Not yet available." },
  roadmap: { label: "Roadmap", description: "Planned for a future release. Not yet being built." },
  research: { label: "Research", description: "Research and development. Not a product or service." },
};

export const statusOrder: Status[] = ["live", "testing", "development", "roadmap", "research"];
