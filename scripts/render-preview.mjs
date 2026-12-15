// Local emulation of a Render Static Site, driven by render.yaml (`npm run preview:render`).
// Mirrors Render's documented behaviour: serve a file if one exists at the path; otherwise apply the
// first matching rule (redirect = 301, rewrite = serve destination, URL unchanged); otherwise 404
// (404.html if present). Applies render.yaml headers. For QA only — not a production server.
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { resolve, extname, join } from "node:path";

const PORT = Number(process.env.PORT || 4173);
const dist = resolve("dist");
const yaml = readFileSync("render.yaml", "utf8");

// Minimal parser for the generated render.yaml (headers and routes blocks only).
const headers = [...yaml.matchAll(/- path: (\S+)\n\s+name: (\S+)\n\s+value: "((?:[^"\\]|\\.)*)"/g)].map((m) => ({ path: m[1], name: m[2], value: m[3].replace(/\\"/g, '"') }));
const routes = [...yaml.matchAll(/- type: (redirect|rewrite)\n\s+source: (\S+)\n\s+destination: "?([^"\n]+)"?/g)].map((m) => ({ type: m[1], source: m[2], destination: m[3] }));

const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".ico": "image/x-icon", ".woff2": "font/woff2", ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".webmanifest": "application/manifest+json", ".jpeg": "image/jpeg" };
const matches = (pattern, path) => (pattern.endsWith("/*") ? path.startsWith(pattern.slice(0, -1)) : pattern === path);
const fileAt = (p) => {
  const f = join(dist, decodeURIComponent(p));
  return f.startsWith(dist) && existsSync(f) && statSync(f).isFile() ? f : null;
};

createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  const path = url.pathname;
  const send = (status, file) => {
    for (const h of headers) if (matches(h.path, path)) res.setHeader(h.name, h.value);
    res.writeHead(status, { "content-type": types[extname(file)] || "application/octet-stream" });
    res.end(readFileSync(file));
  };
  const direct = path === "/" ? join(dist, "index.html") : fileAt(path);
  if (direct) return send(200, direct);
  const rule = routes.find((r) => matches(r.source, path));
  if (rule?.type === "redirect") {
    res.writeHead(301, { location: rule.destination });
    return res.end();
  }
  if (rule?.type === "rewrite") {
    const f = fileAt(rule.destination);
    if (f) return send(200, f);
  }
  const nf = join(dist, "404.html");
  if (existsSync(nf)) return send(404, nf);
  res.writeHead(404).end("Not found");
}).listen(PORT, "127.0.0.1", () => console.log(`Render emulation on http://127.0.0.1:${PORT} (${routes.length} rules, ${headers.length} headers)`));
