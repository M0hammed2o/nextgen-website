/**
 * Company-wide facts. Everything here is published on the site, so only put
 * confirmed information in this file. Empty strings hide the related UI.
 */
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
  appLoginUrl: "https://app.nextgenintelligence.co.za",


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

export type Status = "live" | "testing" | "development" | "roadmap";

export const statusMeta: Record<Status, { label: string; description: string }> = {
  live: { label: "Live", description: "Deployed and in use by businesses." },
  testing: { label: "In testing", description: "Built and being tested or piloted before general release." },
  development: { label: "In development", description: "Actively being built. Not yet available." },
  roadmap: { label: "Roadmap", description: "Planned for a future release." },
};
