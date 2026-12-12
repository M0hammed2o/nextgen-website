// Fast HTTP-level verification of a hosted deployment (Render staging, then production).
// Usage: node scripts/check-hosted.mjs <base-url> [--production]
// Checks every sitemap page (200 + its own prerendered HTML), legal and payment routes (query strings),
// legacy 301s, a real 404, security headers, the Business Hub tag, robots/sitemap/llms.txt and that
// external platform links are present. Exit code 1 on any problem.
const base = (process.argv[2] || "").replace(/\/$/, "");
const production = process.argv.includes("--production");
if (!base) {
  console.error("Usage: node scripts/check-hosted.mjs <base-url> [--production]");
  process.exit(2);
}
const TOKEN = "D_4NvHY_fpAl64b0ySIpGYEWrwICOqHKt0fv4beaLxk";
const problems = [];
const get = (path, opts = {}) => fetch(base + path, { redirect: "manual", ...opts });

const sitemap = await (await get("/sitemap.xml")).text();
const pages = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
if (pages.length < 40) problems.push(`sitemap lists only ${pages.length} pages`);

const legal = new Set(["/privacy", "/terms", "/data-deletion", "/cookies", "/acceptable-use", "/responsible-ai"]);
await Promise.all(
  pages.map(async (p) => {
    const r = await get(p);
    const html = await r.text();
    if (r.status !== 200) return problems.push(`${p}: HTTP ${r.status}`);
    if (legal.has(p)) {
      if (!/<h1>/.test(html)) problems.push(`${p}: legal page has no h1`);
      return;
    }
    if (!html.includes(`data-prerendered="${p}"`)) problems.push(`${p}: not its own prerendered HTML (wrong file served?)`);
    if (html.split(TOKEN).length - 1 !== 1) problems.push(`${p}: Business Hub tag count != 1`);
  }),
);

for (const p of ["/payment/success?m_payment_id=test&status=x", "/payment/cancelled?ref=test"]) {
  const r = await get(p);
  const html = await r.text();
  if (r.status !== 200 || !html.includes(`data-prerendered="${p.split("?")[0]}"`)) problems.push(`${p}: HTTP ${r.status} or wrong page`);
}
for (const p of ["/privacy.html", "/terms.html", "/data-deletion.html"]) {
  const r = await get(p);
  if (r.status !== 200 && r.status !== 301 && r.status !== 308) problems.push(`${p}: HTTP ${r.status}`);
}

const redirects = {
  "/industries": "/solutions",
  "/innovation": "/research",
  "/how-it-works": "/about#approach",
  "/solutions/property-management": "/solutions/proplyst",
  "/solutions/fleet-management": "/solutions/fleet-governance",
  "/solutions/custom-software": "/services/custom-software-development",
};
for (const [from, to] of Object.entries(redirects)) {
  const r = await get(from);
  const loc = r.headers.get("location") || "";
  if (r.status !== 301 || !loc.endsWith(to)) problems.push(`${from}: expected 301 → ${to}, got ${r.status} ${loc}`);
}

const nf = await get("/definitely-not-a-page");
if (nf.status !== 404) problems.push(`unknown URL returned ${nf.status}, expected 404`);

const home = await get("/");
for (const h of ["content-security-policy", "strict-transport-security", "x-frame-options", "x-content-type-options", "referrer-policy"])
  if (!home.headers.get(h)) problems.push(`missing header ${h}`);
const homeHtml = await home.text();
for (const link of ["https://app.nextgenintelligence.co.za", "https://proplyst.co.za", "https://genbridge.co.za"])
  if (!homeHtml.includes(link)) problems.push(`homepage missing link ${link}`);

const robots = await (await get("/robots.txt")).text();
const indexable = !/Disallow: \/\s*$/m.test(robots.split("User-agent: *")[1] ?? "");
if (production && !indexable) problems.push("production robots.txt blocks crawlers");
if (!production && indexable) problems.push("staging robots.txt allows crawlers");
if (production && /noindex/.test(homeHtml)) problems.push("production homepage is noindex");
if ((await get("/llms.txt")).status !== 200) problems.push("llms.txt missing");

console.log(`check-hosted ${base}: ${pages.length} pages, ${problems.length} problems (${production ? "production" : "staging"} mode)`);
if (problems.length) {
  console.log(problems.join("\n"));
  process.exit(1);
}
