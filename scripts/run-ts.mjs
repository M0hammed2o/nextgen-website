// Runs a TypeScript build script that imports src/content/* (bundled with esbuild, which Vite already uses).
// Usage: node scripts/run-ts.mjs scripts/seo/generate.ts [args…]
import { build } from "esbuild";
import { mkdirSync } from "node:fs";
import { resolve, basename } from "node:path";
import { pathToFileURL } from "node:url";

const [entry, ...args] = process.argv.slice(2);
if (!entry) {
  console.error("Usage: node scripts/run-ts.mjs <script.ts> [args]");
  process.exit(2);
}
const outdir = resolve("node_modules/.cache/run-ts");
mkdirSync(outdir, { recursive: true });
const outfile = resolve(outdir, `${basename(entry, ".ts")}-${Date.now()}.mjs`);
await build({
  entryPoints: [entry],
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node22",
  outfile,
  packages: "external",
  alias: { "@": resolve("src") },
  logLevel: "warning",
});
process.argv = [process.argv[0], entry, ...args];
await import(pathToFileURL(outfile).href);
