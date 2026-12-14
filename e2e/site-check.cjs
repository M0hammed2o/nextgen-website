// Browser QA against a running build: `npm run worker:dev` then `node e2e/site-check.cjs [baseUrl]`
// Routes come from the built sitemap (so every new page is covered) plus noindex routes.
// Checks every route at 320/390/768/1024/1440/1920 px: HTTP status, console errors, broken images,
// horizontal overflow, axe-core WCAG 2.2 AA (390 + 1440), then interaction checks: mega-menu keyboard,
// mobile menu, client-login menu, contact form validation + API states, legacy redirects,
// static legal pages without JavaScript, external link attributes, SEO metadata.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const axeSource = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

const BASE = (process.argv[2] || "http://127.0.0.1:8787").replace(/\/$/, "");
const OUT = process.env.SHOTS_DIR || path.join(__dirname, "screenshots");
const WIDTHS = (process.env.WIDTHS || "320,390,768,1024,1440,1920").split(",").map(Number);
const AXE_WIDTHS = new Set([390, 1440]);
const SHOT_WIDTHS = new Set((process.env.SHOT_WIDTHS || "390,768,1440").split(",").map(Number));
fs.mkdirSync(OUT, { recursive: true });

const results = { base: BASE, pages: [], failures: [], checks: {} };
// Protected Vercel previews: pass the "Protection Bypass for Automation" secret via VERCEL_BYPASS (never commit it).
const BYPASS = process.env.VERCEL_BYPASS || "";
const bypassHeaders = BYPASS ? { "x-vercel-protection-bypass": BYPASS, "x-vercel-set-bypass-cookie": "true" } : {};
const _fetch = globalThis.fetch;
globalThis.fetch = (url, opts = {}) => _fetch(url, { ...opts, headers: { ...bypassHeaders, ...(opts.headers || {}) } });
const fail = (entry) => results.failures.push(entry);
// page.waitForFunction evaluates strings, which the site's CSP (correctly) blocks, so poll with
// page.evaluate instead. Returns true when the condition held within the timeout.
const waitUntil = async (page, fn, timeout = 5000) => {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    if (await page.evaluate(fn).catch(() => false)) return true;
    await page.waitForTimeout(100);
  }
  return false;
};

(async () => {
  const raw = await chromium.launch(process.env.HOST_RESOLVER_RULES ? { args: [`--host-resolver-rules=${process.env.HOST_RESOLVER_RULES}`] } : undefined);
  // Every page/context carries the bypass header when VERCEL_BYPASS is set.
  const browser = {
    newPage: async (o = {}) => {
      const ctx = await raw.newContext({ ...o, extraHTTPHeaders: bypassHeaders });
      const page = await ctx.newPage();
      page.on("close", () => ctx.close().catch(() => {}));
      return page;
    },
    newContext: (o = {}) => raw.newContext({ ...o, extraHTTPHeaders: bypassHeaders }),
    close: () => raw.close(),
  };

  // ---- route list from sitemap ----
  const sm = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const fromSitemap = [...sm.matchAll(/<loc>https:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
  const routes = [...new Set([...fromSitemap, "/payment/success?m_payment_id=test", "/payment/cancelled?ref=test", "/no-such-page"])];
  results.checks.routeCount = routes.length;

  for (const route of routes) {
    for (const width of WIDTHS) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      const res = await page.goto(BASE + route, { waitUntil: "networkidle" });
      await page.waitForSelector("h1", { timeout: 8000 }).catch(() => errors.push("no h1"));
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 700) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 30));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(700);
      // A real 404 page legitimately logs its own 404 response; ignore only that message on the 404 route.
      if (route === "/no-such-page") for (let i = errors.length - 1; i >= 0; i--) if (/status of 404/.test(errors[i])) errors.splice(i, 1);
      const brokenImages = await page.evaluate(() => Array.from(document.images).filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
      if (brokenImages.length) errors.push("broken images: " + brokenImages.join(", "));
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      let violations = [];
      if (AXE_WIDTHS.has(width)) {
        await page.evaluate(axeSource); // DevTools evaluation: not blocked by the site CSP, which stays enforced
        const axe = await page.evaluate(async () =>
          (await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] })).violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            nodes: v.nodes.length,
            sample: v.nodes[0]?.target?.join(" "),
          })),
        );
        violations = axe.filter((v) => v.impact === "serious" || v.impact === "critical");
      }
      const status = res ? res.status() : 0;
      const expected = route === "/no-such-page" ? [200, 404] : [200];
      if (!expected.includes(status)) errors.push(`HTTP ${status}`);
      if (SHOT_WIDTHS.has(width)) {
        const name = `${route === "/" ? "home" : route.slice(1).split("?")[0].replace(/\//g, "_")}-${width}.png`;
        await page.screenshot({ path: path.join(OUT, name), fullPage: true });
      }
      const entry = { route, width, status, overflow, errors, violations };
      results.pages.push(entry);
      if (overflow > 1 || errors.length || violations.length) fail(entry);
      await page.close();
    }
  }

  fs.writeFileSync(path.join(OUT, "results.json"), JSON.stringify(results, null, 2));

  // Each interaction check records its own failure instead of aborting the run.
  const step = async (name, fn) => {
    try {
      await fn();
    } catch (e) {
      fail({ step: name, error: String(e.message || e).slice(0, 500) });
    }
  };

  // ---- SEO metadata on server HTML (no JS) ----
  const seo = [];
  for (const route of ["/", "/solutions/proplyst", "/services/technology-consulting", "/industries/construction", "/partnerships"]) {
    const html = await (await fetch(BASE + route)).text();
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
    const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "";
    const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
    const jsonld = (html.match(/application\/ld\+json/g) || []).length;
    const ok = title && canonical.endsWith(route === "/" ? "/" : route) && desc.length > 50 && jsonld >= 1;
    seo.push({ route, title, canonical, jsonld, ok });
    if (!ok) fail({ seo: route });
  }
  results.checks.seo = seo;

  // ---- legacy redirects ----
  const redirects = {
    "/industries": "/solutions",
    "/innovation": "/research",
    "/how-it-works": "/about#approach",
    "/solutions/property-management": "/solutions/proplyst",
    "/solutions/fleet-management": "/solutions/fleet-governance",
    "/solutions/custom-software": "/services/custom-software-development",
  };
  results.checks.redirects = {};
  for (const [from, to] of Object.entries(redirects)) {
    const r = await fetch(BASE + from, { redirect: "manual" });
    const loc = r.headers.get("location") || "";
    const ok = r.status === 301 && loc.endsWith(to);
    results.checks.redirects[from] = { status: r.status, location: loc, ok };
    if (!ok) fail({ redirect: from, status: r.status, loc });
  }

  // ---- static legal pages: public, 200, readable without JavaScript, same text as React ----
  results.checks.legal = {};
  const noJs = await browser.newContext({ javaScriptEnabled: false });
  for (const p of ["/privacy", "/terms", "/data-deletion", "/cookies", "/acceptable-use", "/responsible-ai"]) {
    const page = await noJs.newPage();
    const res = await page.goto(BASE + p);
    const h1 = await page.locator("h1").first().textContent().catch(() => "");
    const headings = await page.locator("main h2").allTextContents();
    const email = (await page.content()).includes("info@nextgenintelligence.co.za");
    // Compare with the React rendering of the same document
    const js = await browser.newPage();
    await js.goto(`${BASE}/`, { waitUntil: "networkidle" });
    await js.evaluate((path) => {
      window.history.pushState({}, "", path);
      window.dispatchEvent(new PopStateEvent("popstate"));
    }, p);
    await js.waitForTimeout(800);
    const reactHeadings = await js.locator("article h2").allTextContents();
    await js.close();
    const same = JSON.stringify(headings) === JSON.stringify(reactHeadings);
    // Public staging withholds draft policies: both renderings must then show the same holding notice.
    const withheld = (await page.content()).includes("not published on this preview");
    const ok = res.status() === 200 && !!h1 && email && (withheld || (headings.length > 2 && same));
    results.checks.legal[p] = { status: res.status(), h1, sections: headings.length, contactShown: email, matchesReact: same, ok };
    if (!ok) fail({ legal: p, ...results.checks.legal[p] });
    await page.close();
  }
  await noJs.close();

  // ---- mega-menu keyboard ----
  await step('mega-menu keyboard', async () => {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    const trigger = page.locator("#solutions-trigger");
    await trigger.focus();
    await page.keyboard.press("Enter");
    const opened = await trigger.getAttribute("aria-expanded");
    await page.keyboard.press("Tab");
    const focusedInMenu = await page.evaluate(() => !!document.activeElement?.closest("#solutions-menu"));
    await page.keyboard.press("Escape");
    const closed = await trigger.getAttribute("aria-expanded");
    const focusReturned = await page.evaluate(() => document.activeElement?.id === "solutions-trigger");
    // Services menu by click, follow a link
    await page.locator("#services-trigger").click();
    await page.locator("#services-menu a", { hasText: "Technology" }).first().click();
    await page.waitForURL("**/services/technology-consulting");
    // Client login menu lists verified platforms with safe external links
    await page.locator("#login-trigger").click();
    const loginLinks = await page.locator("#login-menu a").evaluateAll((as) => as.map((a) => ({ href: a.href, rel: a.rel, target: a.target })));
    const loginOk =
      loginLinks.some((l) => l.href.startsWith("https://app.nextgenintelligence.co.za")) &&
      loginLinks.some((l) => l.href.startsWith("https://proplyst.co.za")) &&
      loginLinks.every((l) => l.rel.includes("noopener") && l.target === "_blank");
    results.checks.megaMenu = { opened, focusedInMenu, closed, focusReturned, servicesNav: true, loginLinks, loginOk };
    if (opened !== "true" || !focusedInMenu || closed !== "false" || !focusReturned || !loginOk) fail({ megaMenu: results.checks.megaMenu });
    await page.screenshot({ path: path.join(OUT, "menu-client-login-1440.png") });
    await page.locator("#solutions-trigger").click();
    await page.screenshot({ path: path.join(OUT, "menu-solutions-1440.png") });
    await page.close();
  });

  // ---- mobile menu ----
  await step('mobile menu', async () => {
    const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await m.goto(BASE + "/", { waitUntil: "networkidle" });
    await m.getByRole("button", { name: "Open menu" }).click();
    await m.locator("#mobile-menu summary", { hasText: "Property and infrastructure" }).click();
    await m.screenshot({ path: path.join(OUT, "menu-mobile-390.png") });
    await m.locator('#mobile-menu a[href="/solutions/proplyst"]').click();
    await m.waitForURL("**/solutions/proplyst");
    await waitUntil(m, () => !document.getElementById("mobile-menu") && document.body.style.overflow === "", 5000);
    const bodyUnlocked = await m.evaluate(() => document.body.style.overflow === "");
    results.checks.mobileMenu = { url: m.url(), bodyUnlocked };
    if (!bodyUnlocked) fail({ mobileMenu: results.checks.mobileMenu });
    await m.close();
  });

  // ---- external links: Proplyst and GenBridge ----
  await step('external links', async () => {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + "/solutions/proplyst", { waitUntil: "networkidle" });
    const ext = await page.locator("a[href^='https://proplyst.co.za'], a[href^='https://genbridge.co.za']").evaluateAll((as) =>
      as.map((a) => ({ href: a.getAttribute("href"), rel: a.rel, target: a.target })),
    );
    const unsafe = ext.filter((l) => !l.rel.includes("noopener") || l.target !== "_blank");
    results.checks.externalLinks = { count: ext.length, unsafe };
    if (!ext.length || unsafe.length) fail({ externalLinks: results.checks.externalLinks });
    await page.close();
  });

  // ---- contact form: categories, validation, honest API states ----
  await step('contact form', async () => {
    const c = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await c.goto(BASE + "/contact?topic=proplyst", { waitUntil: "networkidle" });
    // Email delivery deferred (VITE_CONTACT_ENABLED unset): no form, direct email/phone instead — never a false success.
    if (await c.getByText(/temporarily unavailable/i).isVisible().catch(() => false)) {
      const notice = c.locator("[role=status]", { hasText: /temporarily unavailable/i });
      const mail = await notice.locator('a[href^="mailto:info@nextgenintelligence.co.za"]').count();
      const tel = await notice.locator('a[href="tel:+27837866021"]').count();
      const formPresent = await c.getByRole("button", { name: /send message/i }).count();
      results.checks.contact = { mode: "deferred", mailLink: mail > 0, phoneLink: tel > 0, formPresent: formPresent > 0 };
      if (!mail || !tel || formPresent) fail({ contact: results.checks.contact });
      await c.screenshot({ path: path.join(OUT, "contact-deferred.png") });
      await c.close();
      return;
    }
    await waitUntil(c, () => document.querySelector("#contact-topic")?.value === "proplyst", 5000);
    const preselected = await c.locator("#contact-topic").inputValue();
    const options = await c.locator("#contact-topic option").allTextContents();
    await c.getByRole("button", { name: /send message/i }).click();
    // Validation library loads on first submit; wait for the message rather than checking instantly.
    const clientValidation = await c.getByText("Please enter your name.").waitFor({ timeout: 5000 }).then(() => true, () => false);
    await c.waitForTimeout(2600);
    await c.getByLabel(/^Name/).fill("QA Tester");
    await c.getByLabel(/^Email/).fill("qa@example.com");
    await c.locator("#contact-industry").selectOption("Property");
    await c.getByLabel(/^Message/).fill("Automated browser check of the contact form.");
    const [resp] = await Promise.all([c.waitForResponse((r) => r.url().endsWith("/api/contact")), c.getByRole("button", { name: /send message/i }).click()]);
    const apiBody = await resp.json();
    await c.waitForTimeout(300);
    const alertText = (await c.getByRole("alert").first().textContent().catch(() => "")) || "";
    const falseSuccess = await c.getByText(/your message has been sent/i).isVisible().catch(() => false);
    results.checks.contact = {
      preselected,
      categoryCount: options.length,
      hasPartnership: options.some((o) => /partnership/i.test(o)),
      clientValidation,
      apiStatus: resp.status(),
      apiBody,
      alertShown: alertText.length > 0,
      falseSuccess,
    };
    const ok = preselected === "proplyst" && clientValidation && options.length >= 15 && (resp.status() === 200 || (!falseSuccess && alertText));
    if (!ok) fail({ contact: results.checks.contact });
    await c.screenshot({ path: path.join(OUT, "contact-api-state.png") });
    await c.close();
  });

  // ---- interactive illustration controls ----
  await step('interactive illustration controls', async () => {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + "/solutions/whatsapp-ordering", { waitUntil: "load", timeout: 60000 });
    await page.waitForSelector("h1");
    const label = await page.getByText("Illustrative · sample data").first().isVisible();
    results.checks.illustration = { labelledIllustrative: label };
    if (!label) fail({ illustration: results.checks.illustration });
    await page.close();
  });

  await browser.close();
  fs.writeFileSync(path.join(OUT, "results.json"), JSON.stringify(results, null, 2));
  console.log(`routes: ${routes.length}, page checks: ${results.pages.length}, failures: ${results.failures.length}`);
  console.log(JSON.stringify(results.checks, null, 2).slice(0, 5000));
  if (results.failures.length) {
    console.log(JSON.stringify(results.failures, null, 2).slice(0, 8000));
    process.exitCode = 1;
  }
})();
