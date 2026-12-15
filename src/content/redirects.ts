/**
 * Legacy URL → canonical URL. Single source for the Worker's 301s (worker/index.ts),
 * the SPA fallbacks (App.tsx) and wrangler's run_worker_first list (checked by a test).
 */
export const redirects: Record<string, string> = {
  "/industries": "/solutions",
  "/innovation": "/research",
  "/how-it-works": "/about#approach",
  "/solutions/property-management": "/solutions/proplyst",
  "/solutions/fleet-management": "/solutions/fleet-governance",
  // 2026-12 enterprise redesign: custom software moved under Services
  "/solutions/custom-software": "/services/custom-software-development",
};

/** React Router <Navigate> does not support hash fragments in the same way; keep them, they work with Layout's hash scroll. */
export const spaRedirects = redirects;
