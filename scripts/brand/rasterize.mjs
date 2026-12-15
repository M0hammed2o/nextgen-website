// Renders PNG brand assets from the SVG sources. Run: node scripts/brand/rasterize.mjs (needs Playwright + Chromium)
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "../..");
const pub = (p) => resolve(root, "public", p);
const svg = (p) => readFileSync(pub(p), "utf8");

const jobs = [
  { out: "apple-touch-icon.png", w: 180, h: 180, html: svg("brand/nextgen-app-icon.svg") },
  { out: "icon-192.png", w: 192, h: 192, html: svg("brand/nextgen-app-icon.svg") },
  { out: "icon-512.png", w: 512, h: 512, html: svg("brand/nextgen-app-icon.svg") },
  { out: "brand/nextgen-icon.png", w: 512, h: 512, html: svg("brand/nextgen-app-icon.svg") },
  { out: "favicon-32.png", w: 32, h: 32, html: svg("favicon.svg") },
  { out: "favicon-16.png", w: 16, h: 16, html: svg("favicon.svg") },
  {
    out: "brand/nextgen-social-avatar.png",
    w: 800,
    h: 800,
    html: `<div style="width:800px;height:800px;background:#202426;display:flex;align-items:center;justify-content:center">${svg("brand/nextgen-icon-dark.svg").replace("<svg ", '<svg style="width:420px;height:420px" ')}</div>`,
  },
  {
    out: "brand/nextgen-horizontal-light.png",
    w: 1200,
    h: 240,
    html: `<div style="width:1200px;height:240px;display:flex;align-items:center;justify-content:center">${svg("brand/nextgen-horizontal-light.svg").replace("<svg ", '<svg style="height:120px;width:auto" ')}</div>`,
    transparent: true,
  },
  {
    out: "brand/nextgen-horizontal-dark.png",
    w: 1200,
    h: 240,
    html: `<div style="width:1200px;height:240px;display:flex;align-items:center;justify-content:center">${svg("brand/nextgen-horizontal-dark.svg").replace("<svg ", '<svg style="height:120px;width:auto" ')}</div>`,
    transparent: true,
  },
  {
    out: "og-image.png",
    w: 1200,
    h: 630,
    html: `<div style="width:1200px;height:630px;box-sizing:border-box;padding:80px;background:#F7F8F6;display:flex;flex-direction:column;justify-content:space-between;font-family:'Geist',system-ui,sans-serif;background-image:linear-gradient(to right,#E2E6E2 1px,transparent 1px),linear-gradient(to bottom,#E2E6E2 1px,transparent 1px);background-size:56px 56px">
      ${svg("brand/nextgen-horizontal-light.svg").replace("<svg ", '<svg style="height:56px;width:auto;align-self:flex-start" ')}
      <div><div style="font-size:76px;line-height:1.04;letter-spacing:-0.035em;font-weight:600;color:#202426;max-width:900px">Technology that moves businesses forward.</div>
      <div style="margin-top:28px;font-size:28px;color:#59625F">Business software &amp; automation · Durban, South Africa</div></div></div>`,
    font: true,
  },
];

const geist = readFileSync(resolve(root, "node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2")).toString("base64");
const browser = await chromium.launch();
for (const j of jobs) {
  const page = await browser.newPage({ viewport: { width: j.w, height: j.h } });
  const fontCss = j.font ? `@font-face{font-family:Geist;src:url(data:font/woff2;base64,${geist}) format('woff2');font-weight:100 900}` : "";
  const html = j.html.startsWith("<svg") ? j.html.replace("<svg ", `<svg style="width:${j.w}px;height:${j.h}px;display:block" `) : j.html;
  await page.setContent(`<style>${fontCss}html,body{margin:0;background:transparent}</style>${html}`);
  await page.evaluate(() => document.fonts.ready);
  writeFileSync(pub(j.out), await page.screenshot({ omitBackground: true, type: "png" }));
  await page.close();
}
await browser.close();
console.log("rendered", jobs.length, "assets");
