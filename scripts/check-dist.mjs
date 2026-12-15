// Post-build verification of the real output in dist/ (part of `npm run check`).
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const dist = resolve("dist");
const TOKEN = "D_4NvHY_fpAl64b0ySIpGYEWrwICOqHKt0fv4beaLxk";
const TAG = `<meta name="business-profile-verification" content="${TOKEN}">`;
const problems = [];
const read = (f) => readFileSync(resolve(dist, f), "utf8");

const sitemap = read("sitemap.xml");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!sitemap.startsWith("<?xml") || locs.length < 40) problems.push(`sitemap: ${locs.length} URLs`);
if (new Set(locs).size !== locs.length) problems.push("sitemap: duplicate URLs");

const legal = new Set(["/terms", "/privacy", "/data-deletion", "/cookies", "/acceptable-use", "/responsible-ai"]);
let pages = 0;
for (const loc of locs) {
  const path = new URL(loc).pathname;
  const file = path === "/" ? "index.html" : `${path.slice(1)}.html`;
  if (!existsSync(resolve(dist, file))) { problems.push(`missing ${file}`); continue; }
  const html = read(file);
  pages++;
  if (legal.has(path)) {
    if (!/<h1>/.test(html) || /<script[^>]+src=/.test(html)) problems.push(`${path}: static legal page invalid`);
    continue;
  }
  const count = html.split(TAG).length - 1;
  if (count !== 1) problems.push(`${path}: verification tag found ${count} times`);
  if (!html.includes(`data-prerendered="${path}"`)) problems.push(`${path}: not prerendered`);
  const body = html.split('<div id="root"')[1] ?? "";
  if (!/<h1[\s>]/.test(body)) problems.push(`${path}: no <h1> in server HTML`);
  const words = body.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  if (words < 150) problems.push(`${path}: only ${words} words of server-rendered content`);
  if (!html.includes(`<link rel="canonical" href="${loc}"`)) problems.push(`${path}: canonical mismatch`);
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!ld.length) problems.push(`${path}: no JSON-LD`);
  for (const m of ld) {
    try {
      const data = JSON.parse(m[1]);
      const text = JSON.stringify(data);
      if (/"(aggregateRating|review|offers|price|award)"/.test(text)) problems.push(`${path}: forbidden schema property`);
      const graph = data["@graph"] ?? [data];
      const defined = new Set(graph.map((n) => n["@id"]).filter(Boolean));
      for (const ref of text.matchAll(/\{"@id":"([^"]+)"\}/g)) {
        const id = ref[1];
        if (id.startsWith("https://nextgenintelligence.co.za") && !defined.has(id) && !/#(service|article)$/.test(id)) problems.push(`${path}: dangling @id ${id}`);
      }
    } catch (e) {
      problems.push(`${path}: invalid JSON-LD (${e.message})`);
    }
  }
}

const robots = read("robots.txt");
const staging = /Disallow: \/\s*$/m.test(robots.split("User-agent: *")[1] ?? robots) && /Staging/.test(robots);
if (!staging) {
  for (const bot of ["OAI-SearchBot", "Googlebot", "Bingbot"]) if (!robots.includes(`User-agent: ${bot}`)) problems.push(`robots: ${bot} missing`);
  if (!/User-agent: GPTBot[\s\S]*?Disallow: \/\n/.test(robots)) problems.push("robots: GPTBot training opt-out missing");
  if (!robots.includes("Sitemap: https://nextgenintelligence.co.za/sitemap.xml")) problems.push("robots: sitemap line missing");
}
if (!existsSync(resolve(dist, "llms.txt"))) problems.push("llms.txt missing");

// Withheld-legal builds (public staging) must not ship the policy renderer or draft text.
if (read("privacy.html").includes("not published on this preview")) {
  const { readdirSync } = await import("node:fs");
  if (readdirSync(resolve(dist, "assets")).some((f) => /^LegalDocPage/.test(f))) problems.push("withheld build still bundles LegalDocPage (draft policy text)");
  for (const p of ["privacy", "terms", "data-deletion", "cookies", "acceptable-use", "responsible-ai"])
    if (!read(`${p}.html`).includes("not published on this preview")) problems.push(`${p}.html not withheld`);
}

// vercel.json redirects mirror src/content/redirects.ts
const vercel = JSON.parse(readFileSync("vercel.json", "utf8"));
const red = readFileSync("src/content/redirects.ts", "utf8");
const pairs = [...red.matchAll(/"(\/[^"]*)":\s*"(\/[^"]*)"/g)].map((m) => `${m[1]}>${m[2]}`).sort();
const vpairs = vercel.redirects.map((r) => `${r.source}>${r.destination}`).sort();
if (JSON.stringify(pairs) !== JSON.stringify(vpairs)) problems.push("vercel.json redirects out of sync with src/content/redirects.ts");

console.log(`check-dist: ${pages} pages checked, ${problems.length} problems`);
if (problems.length) {
  console.log(problems.join("\n"));
  process.exit(1);
}
