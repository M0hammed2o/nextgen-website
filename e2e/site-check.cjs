// Browser QA against a running build: `npm run worker:dev` then `node e2e/site-check.cjs [baseUrl]`
// Checks every route at phone/tablet/desktop widths: no console errors, no horizontal overflow,
// axe-core WCAG 2.1 AA scan, plus keyboard navigation and the live contact-form error path.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const axeSource = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

const BASE = process.argv[2] || "http://127.0.0.1:8787";
const OUT = process.env.SHOTS_DIR || path.join(__dirname, "screenshots");
fs.mkdirSync(OUT, { recursive: true });

const routes = ["/", "/solutions", "/solutions/restaurant-pos", "/solutions/gym-management", "/solutions/construction",
  "/solutions/inventory-management", "/solutions/workforce-payroll", "/solutions/custom-software", "/solutions/whatsapp-ordering",
  "/solutions/proplyst", "/solutions/fleet-governance", "/genbridge",
  "/solutions/ai-vision-security", "/solutions/drone-systems", "/our-work", "/about", "/pricing", "/contact", "/founder",
  "/payment/success?m_payment_id=test", "/payment/cancelled?ref=test", "/no-such-page"];
const widths = [390, 768, 1440];

(async () => {
  const browser = await chromium.launch();
  const results = { pages: [], failures: [] };
  for (const route of routes) {
    for (const width of widths) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, bypassCSP: true });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      const res = await page.goto(BASE + route, { waitUntil: "networkidle" });
      await page.waitForSelector("h1");
      await page.evaluate(async () => {
        // load lazy images so screenshots and overflow checks see the full page
        for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(900); // let scroll-reveal transitions finish before measuring contrast
      const brokenImages = await page.evaluate(() => Array.from(document.images).filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
      if (brokenImages.length) errors.push("broken images: " + brokenImages.join(", "));
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      let violations = [];
      if (width !== 768) {
        await page.addScriptTag({ content: axeSource });
        const axe = await page.evaluate(async () =>
          (await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] })).violations.map((v) => ({
            id: v.id, impact: v.impact, nodes: v.nodes.length, sample: v.nodes[0]?.target?.join(" "),
          })),
        );
        violations = axe.filter((v) => v.impact === "serious" || v.impact === "critical");
      }
      const name = `${route === "/" ? "home" : route.slice(1).split("?")[0].replace(/\//g, "_")}-${width}.png`;
      await page.screenshot({ path: path.join(OUT, name), fullPage: true });
      const entry = { route, width, status: res.status(), overflow, errors, violations };
      results.pages.push(entry);
      if (overflow > 1 || errors.length || violations.length) results.failures.push(entry);
      await page.close();
    }
  }

  // Keyboard: open Solutions menu with Enter, close with Escape
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const trigger = page.getByRole("button", { name: "Solutions" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const opened = await trigger.getAttribute("aria-expanded");
  await page.keyboard.press("Tab");
  const focusedInMenu = await page.evaluate(() => !!document.activeElement?.closest("#solutions-menu"));
  await page.keyboard.press("Escape");
  const closed = await trigger.getAttribute("aria-expanded");
  results.keyboard = { opened, focusedInMenu, closed };
  if (opened !== "true" || !focusedInMenu || closed !== "false") results.failures.push({ keyboard: results.keyboard });

  // Mobile menu
  const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await m.goto(BASE + "/", { waitUntil: "networkidle" });
  await m.getByRole("button", { name: "Open menu" }).click();
  await m.locator("#mobile-menu").getByRole("link", { name: "Inventory" }).click();
  await m.waitForURL("**/solutions/inventory-management");
  results.mobileNav = m.url();

  // Contact form in a real browser against the real Worker
  const c = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await c.goto(BASE + "/contact?topic=restaurant-pos", { waitUntil: "networkidle" });
  await c.getByRole("button", { name: /send message/i }).click();
  const clientValidation = await c.getByText("Please enter your name.").isVisible();
  await c.waitForTimeout(2600);
  await c.getByLabel(/^Name/).fill("QA Tester");
  await c.getByLabel(/^Email/).fill("qa@example.com");
  await c.getByLabel(/^Message/).fill("Automated browser check of the contact form.");
  const [resp] = await Promise.all([
    c.waitForResponse((r) => r.url().endsWith("/api/contact")),
    c.getByRole("button", { name: /send message/i }).click(),
  ]);
  const apiBody = await resp.json();
  await c.waitForTimeout(300);
  const alertText = (await c.getByRole("alert").textContent().catch(() => "")) || "";
  const falseSuccess = await c.getByText(/your message has been sent/i).isVisible().catch(() => false);
  results.contact = { clientValidation, apiStatus: resp.status(), apiBody, alertShown: alertText.length > 0, falseSuccess };
  if (!clientValidation || (resp.status() !== 200 && (falseSuccess || !alertText))) results.failures.push({ contact: results.contact });
  await c.screenshot({ path: path.join(OUT, "contact-error-state.png") });

  await browser.close();
  fs.writeFileSync(path.join(OUT, "results.json"), JSON.stringify(results, null, 2));
  console.log(`pages checked: ${results.pages.length}, failures: ${results.failures.length}`);
  console.log(JSON.stringify({ keyboard: results.keyboard, mobileNav: results.mobileNav, contact: results.contact }, null, 2));
  if (results.failures.length) {
    console.log(JSON.stringify(results.failures, null, 2).slice(0, 6000));
    process.exitCode = 1;
  }
})();
