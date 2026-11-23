// Post-build: writes dist/<route>/index.html with route-specific <title>, description,
// canonical and Open Graph tags (so crawlers and link previews see the right metadata),
// plus sitemap.xml. Uses Node's built-in TypeScript type stripping (Node >= 22.18).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { pageMeta } from "../../src/content/meta.ts";
import { solutions } from "../../src/content/solutions.ts";

const SITE = "https://nextgenintelligence.co.za";
const BRAND = "NextGen Intelligence";
const root = resolve(import.meta.dirname, "../..");
const dist = resolve(root, "dist");
const template = readFileSync(resolve(dist, "index.html"), "utf8");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const fullTitle = (t) => (t.includes(BRAND) ? t : `${t} | ${BRAND}`);

const routes = Object.entries(pageMeta)
  .filter(([path]) => path !== "*")
  .map(([path, m]) => ({ path, ...m }));
for (const s of solutions) {
  routes.push({ path: `/solutions/${s.slug}`, title: s.seoTitle, description: s.seoDescription });
}

const render = ({ path, title, description, noindex }) => {
  const url = `${SITE}${path === "/" ? "/" : path}`;
  const t = esc(fullTitle(title));
  const d = esc(description);
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<meta name="robots" content=")[^"]*(")/, `$1${noindex ? "noindex, nofollow" : "index, follow"}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${t}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  return html;
};

// These URLs are served by the original static legal pages in /public (used for Meta app review).
// Don't shadow them with SPA shells.
const STATIC_PAGES = new Set(["/privacy", "/terms", "/data-deletion"]);

let count = 0;
for (const r of routes) {
  if (STATIC_PAGES.has(r.path)) continue;
  // "/about" -> dist/about.html so Cloudflare serves it at /about without a trailing-slash redirect.
  const file = r.path === "/" ? resolve(dist, "index.html") : resolve(dist, `.${r.path}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, render(r));
  count++;
}

const today = new Date().toISOString().slice(0, 10);
const indexable = routes.filter((r) => !r.noindex);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable
  .map(
    (r) =>
      `  <url><loc>${SITE}${r.path === "/" ? "/" : r.path}</loc><lastmod>${today}</lastmod><priority>${
        r.path === "/" ? "1.0" : r.path.startsWith("/solutions") ? "0.8" : "0.6"
      }</priority></url>`,
  )
  .join("\n")}
</urlset>
`;
writeFileSync(resolve(dist, "sitemap.xml"), sitemap);
console.log(`seo: wrote ${count} route pages and sitemap.xml (${indexable.length} URLs)`);
