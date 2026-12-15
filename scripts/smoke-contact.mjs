// End-to-end check of a deployed contact endpoint. Sends ONE real enquiry.
// Usage: node scripts/smoke-contact.mjs https://nextgen-intelligence-site-staging.<you>.workers.dev
const base = (process.argv[2] || "").replace(/\/$/, "");
if (!base) {
  console.error("Usage: node scripts/smoke-contact.mjs <base-url>");
  process.exit(2);
}
const res = await fetch(`${base}/api/contact`, {
  method: "POST",
  headers: { "content-type": "application/json", origin: base },
  body: JSON.stringify({
    name: "Website smoke test",
    email: "info@nextgenintelligence.co.za",
    topic: "other",
    message: `Automated end-to-end test of the website contact form at ${new Date().toISOString()}. Safe to delete.`,
    startedAt: Date.now() - 10_000,
  }),
});
const body = await res.json().catch(() => ({}));
console.log(res.status, JSON.stringify(body));
if (res.status === 200 && body.ok) {
  console.log("API accepted the message. Now confirm it ARRIVED in the inbox (and is not in spam) before calling delivery operational.");
} else {
  console.log("Delivery not working yet. not_configured = secret missing; delivery_failed = check `npx wrangler tail` and Resend domain status.");
  process.exitCode = 1;
}
