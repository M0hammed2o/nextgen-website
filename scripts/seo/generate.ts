/**
 * Post-build step (run via scripts/run-ts.mjs after `vite build`):
 *  1. dist/<route>.html for every SPA route, with route-specific title, description, canonical,
 *     Open Graph tags and JSON-LD (Organization, BreadcrumbList, Service, FAQPage).
 *  2. dist/<legal>.html — the legal documents rendered from src/content/legal as STATIC HTML that
 *     works without JavaScript (Meta review). Same data as the React pages, so they cannot drift.
 *  3. sitemap.xml and robots.txt.
 *  4. --env=staging: noindex everywhere (meta, robots.txt, X-Robots-Tag header).
 *     --env=production: refuses to build while any legal document is still a draft.
 */
import { readFileSync, writeFileSync, mkdirSync, appendFileSync, existsSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve, dirname } from "node:path";
import { pageMeta } from "../../src/content/meta";
import { legalDocs } from "../../src/content/legal";
import { buildLlmsTxt } from "../../src/content/discoverability";
import { buildGraph, buildRoutes, type SeoRoute } from "../../src/content/seo-graph";
import { site } from "../../src/content/site";
import { securityHeaders } from "../../src/content/render-config";
import { redirects } from "../../src/content/redirects";
import type { LegalBlock, LegalDoc } from "../../src/content/types";
import { inlineToHtml } from "../../src/lib/legal-inline";

const envArg = process.argv.find((a) => a.startsWith("--env="))?.split("=")[1] ?? "local";
// --env=vercel maps Vercel's environment: production deployments get the legal-approval guard,
// preview deployments are treated as staging (noindex everywhere).
// --env=render reads NEXTGEN_SITE_ENV (set in render.yaml); anything other than "production" builds as staging.
const env = (envArg === "render" ? (process.env.NEXTGEN_SITE_ENV === "production" ? "production" : "staging") : envArg === "vercel" ? (process.env.VERCEL_ENV === "production" ? "production" : process.env.VERCEL_ENV === "preview" ? "staging" : "local") : envArg) as
  | "local"
  | "staging"
  | "production";
const SITE = site.url;
const BRAND = site.name;
const root = resolve(process.cwd());
const dist = resolve(root, "dist");
import { readdirSync } from "node:fs";
// Preload the primary Latin text font so prerendered text paints with Geist sooner (improves LCP).
const fontFile = readdirSync(resolve(dist, "assets")).find((f) => /^geist-latin-wght-normal-.*\.woff2$/.test(f));
const template = readFileSync(resolve(dist, "index.html"), "utf8").replace(
  "</head>",
  () => (fontFile ? `  <link rel="preload" href="/assets/${fontFile}" as="font" type="font/woff2" crossorigin>
  </head>` : "</head>"),
);
const noindexAll = env === "staging";

if (env === "production") {
  const drafts = legalDocs.filter((d) => d.approval !== "approved");
  if (drafts.length) {
    console.error(
      `seo: REFUSING production build — legal documents still in draft: ${drafts.map((d) => d.path).join(", ")}.\n` +
        "Get owner (and, where needed, legal) approval, set approval: \"approved\" and record it in docs/LEGAL_REVIEW.md.",
    );
    process.exit(1);
  }
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const fullTitle = (t: string) => (t.includes(BRAND) ? t : `${t} | ${BRAND}`);
const urlOf = (path: string) => `${SITE}${path === "/" ? "/" : path}`;
const jsonLd = (data: unknown) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

type Route = SeoRoute;
const routes: Route[] = buildRoutes();
const structured = (r: Route) => jsonLd(buildGraph(r));

const robotsValue = (noindex?: boolean) => (noindexAll || noindex ? "noindex, nofollow" : "index, follow");

// Full-content prerendering (vite build --ssr src/entry-server.tsx --outDir dist-server)
const ssrEntry = resolve(root, "dist-server/entry-server.js");
if (!existsSync(ssrEntry)) {
  console.error("seo: dist-server/entry-server.js missing — run the SSR build first (npm run build).");
  process.exit(1);
}
const { render: renderApp } = (await import(pathToFileURL(ssrEntry).href)) as { render: (url: string) => Promise<string> };

const render = (r: Route, body: string) => {
  const url = urlOf(r.path);
  const t = esc(fullTitle(r.title));
  const d = esc(r.description);
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<meta name="robots" content=")[^"]*(")/, `$1${robotsValue(r.noindex)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${t}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    // Function replacers: page text may contain "$" sequences that string replacements would interpret.
    .replace("</head>", () => `  ${structured(r)}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-prerendered="${r.path}">${body}</div>`);
};

const fileFor = (path: string) => (path === "/" ? resolve(dist, "index.html") : resolve(dist, `.${path}.html`));

let count = 0;
for (const r of routes) {
  const file = fileFor(r.path);
  mkdirSync(dirname(file), { recursive: true });
  const body = await renderApp(r.path);
  if (!body.includes("<h1")) {
    console.error(`seo: prerender of ${r.path} produced no <h1> — refusing to write an empty page.`);
    process.exit(1);
  }
  writeFileSync(file, render(r, body));
  count++;
}

/* ---------- Static legal pages (no JavaScript) ---------- */

const blockHtml = (b: LegalBlock) => {
  if ("p" in b) return `<p>${inlineToHtml(b.p)}</p>`;
  if ("h3" in b) return `<h3>${inlineToHtml(b.h3)}</h3>`;
  if ("ul" in b) return `<ul>${b.ul.map((x) => `<li>${inlineToHtml(x)}</li>`).join("")}</ul>`;
  if ("ol" in b) return `<ol>${b.ol.map((x) => `<li>${inlineToHtml(x)}</li>`).join("")}</ol>`;
  return `<div class="callout">${b.title ? `<p><strong>${esc(b.title)}</strong></p>` : ""}<p>${inlineToHtml(b.callout)}</p></div>`;
};

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const legalCss = `
*,*::before,*::after{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:#F7F8F6;color:#202426;font:16px/1.7 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
a{color:#047857}a:hover{text-decoration:none}
header,footer{background:#fff;border-bottom:1px solid #DFE3E0}footer{border-top:1px solid #DFE3E0;border-bottom:0;margin-top:4rem}
.bar{max-width:56rem;margin:0 auto;padding:1rem 1.25rem;display:flex;flex-wrap:wrap;gap:.75rem 1.5rem;align-items:center;justify-content:space-between}
.brand{font-weight:700;color:#202426;text-decoration:none;letter-spacing:-.01em}
nav a{display:inline-block;padding:.55rem .1rem;min-height:24px;font-size:.875rem;color:#59625F;margin-right:1rem}nav a[aria-current]{color:#202426;font-weight:600}
main{max-width:56rem;margin:0 auto;padding:3rem 1.25rem}
h1{font-size:clamp(1.9rem,4vw,2.6rem);line-height:1.15;letter-spacing:-.025em;margin:0 0 .75rem}
h2{font-size:1.3rem;letter-spacing:-.015em;margin:2.5rem 0 .75rem;padding-top:.5rem;border-top:1px solid #DFE3E0}
h3{font-size:1.05rem;margin:1.5rem 0 .5rem}p,li{color:#3F4644}ul,ol{padding-left:1.4rem}li{margin:.3rem 0}
.meta{font:12px/1.5 ui-monospace,SFMono-Regular,monospace;color:#59625F}.summary{font-size:1.1rem;color:#59625F}
.draft{background:#FBF3E6;border:1px solid #E5C38D;color:#5C3A08;border-radius:.75rem;padding:.75rem 1rem;font-size:.9rem;margin-bottom:2rem}
.callout{background:#E8F7F0;border:1px solid #9FD9C0;border-radius:.75rem;padding:.25rem 1.1rem;margin:1rem 0}
.toc{background:#fff;border:1px solid #DFE3E0;border-radius:.75rem;padding:1rem 1.25rem;margin:2rem 0}.toc ol{margin:.25rem 0}
small{color:#59625F}`;

const renderLegal = (doc: LegalDoc) => {
  const url = urlOf(doc.path);
  const title = esc(fullTitle(pageMeta[doc.path]?.title ?? doc.title));
  const desc = esc(pageMeta[doc.path]?.description ?? doc.summary);
  const nav = legalDocs
    .map((d) => `<a href="${d.path}"${d.path === doc.path ? ' aria-current="page"' : ""}>${esc(d.title)}</a>`)
    .join("");
  return `<!doctype html>
<html lang="en-ZA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="robots" content="${robotsValue(false)}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:type" content="article">
<!-- Generated from src/content/legal at build time. Do not edit by hand. Version ${esc(doc.version)}. -->
<style>${legalCss}</style>
</head>
<body>
<header><div class="bar"><a class="brand" href="/">${esc(BRAND)}</a><nav aria-label="Policies">${nav}</nav></div></header>
<main>
${doc.approval === "draft" ? '<p class="draft" role="note"><strong>Draft for review.</strong> This version has not yet been approved for publication.</p>' : ""}
<h1>${esc(doc.title)}</h1>
<p class="summary">${esc(doc.summary)}</p>
<p class="meta">Effective ${formatDate(doc.effectiveDate)} · Version ${esc(doc.version)}</p>
<nav class="toc" aria-label="Contents"><strong>Contents</strong><ol>${doc.sections.map((s) => `<li><a href="#${s.id}">${esc(s.heading)}</a></li>`).join("")}</ol></nav>
${doc.sections.map((s) => `<section id="${s.id}"><h2>${esc(s.heading)}</h2>${s.blocks.map(blockHtml).join("\n")}</section>`).join("\n")}
</main>
<footer><div class="bar"><small>© ${new Date().getFullYear()} ${esc(site.legalName)} · ${esc(site.city)}, ${esc(site.country)} · <a href="mailto:${site.email}">${site.email}</a> · ${esc(site.phoneDisplay)}</small><a href="/">Back to the website</a></div></footer>
</body>
</html>
`;
};

// Public staging builds (VITE_WITHHOLD_DRAFT_LEGAL=1) never publish unapproved policy text.
const withholdDrafts = process.env.VITE_WITHHOLD_DRAFT_LEGAL === "1";
const currentPolicyUrl: Record<string, string> = {
  "/privacy": `${SITE}/privacy.html`,
  "/terms": `${SITE}/terms.html`,
  "/data-deletion": `${SITE}/data-deletion.html`,
};
const renderWithheld = (doc: LegalDoc) => {
  const current = currentPolicyUrl[doc.path];
  return `<!doctype html>
<html lang="en-ZA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle(doc.title))}</title>
<meta name="robots" content="noindex, nofollow">
<style>${legalCss}</style>
</head>
<body>
<header><div class="bar"><a class="brand" href="/">${esc(BRAND)}</a></div></header>
<main>
<h1>${esc(doc.title)}</h1>
<p class="summary">This updated policy is under review and is not published on this preview.</p>
<p>${current ? `The current version is available at <a href="${current}">${current}</a>.` : "It will be published when the website launches."}</p>
<p>Questions: <a href="mailto:${site.email}">${site.email}</a></p>
</main>
</body>
</html>
`;
};

for (const doc of legalDocs) {
  const withhold = withholdDrafts && doc.approval !== "approved";
  writeFileSync(fileFor(doc.path), withhold ? renderWithheld(doc) : renderLegal(doc));
  count++;
}
if (withholdDrafts) console.log("seo: draft legal policies withheld (VITE_WITHHOLD_DRAFT_LEGAL=1)");

/* ---------- sitemap, robots, staging headers ---------- */

// Hosting manifest for servers that are not Cloudflare/Vercel/Render (the NextGen backend can serve dist/
// for the marketing hostnames). Same sources as render.yaml and _headers, so the rules cannot drift.
writeFileSync(
  resolve(dist, "hosting.json"),
  JSON.stringify({ securityHeaders, redirects, immutablePrefixes: ["/assets/"], generatedAt: new Date().toISOString() }, null, 2) + "\n",
);

const today = new Date().toISOString().slice(0, 10);
const indexable = [...routes.filter((r) => !r.noindex).map((r) => r.path), ...legalDocs.map((d) => d.path)];
const priority = (p: string) => (p === "/" ? "1.0" : p.startsWith("/solutions") || p.startsWith("/services") ? "0.8" : "0.6");
writeFileSync(
  resolve(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${urlOf(p)}</loc><lastmod>${today}</lastmod><priority>${priority(p)}</priority></url>`).join("\n")}
</urlset>
`,
);

writeFileSync(resolve(dist, "llms.txt"), buildLlmsTxt());

// Static 404 page (hosts such as Render serve it for unknown URLs with a real 404 status).
{
  const body = await renderApp("/__not-found__");
  const nf = { path: "/404", title: "Page not found", description: "The page you were looking for could not be found.", noindex: true, kind: "page" as const };
  writeFileSync(resolve(dist, "404.html"), render(nf, body).replace(`data-prerendered="/404"`, `data-prerendered="/__not-found__"`));
}

if (noindexAll) {
  writeFileSync(resolve(dist, "robots.txt"), "# Staging — do not index\nUser-agent: *\nDisallow: /\n");
  appendFileSync(resolve(dist, "_headers"), "\n# Staging build — never index\n/*\n  X-Robots-Tag: noindex, nofollow\n");
}

console.log(`seo[${env}]: wrote ${count} pages (${legalDocs.length} static legal), sitemap.xml with ${indexable.length} URLs${noindexAll ? ", noindex everywhere" : ""}`);
