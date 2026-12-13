import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { AppRoutes } from "@/App";
import { solutions } from "@/content/solutions";
import { services } from "@/content/services";
import { pageMeta } from "@/content/meta";
import { legalDocs } from "@/content/legal";
import { industryPages } from "@/content/industryPages";
import { redirects } from "@/content/redirects";
import { contactTopics } from "@/lib/contact-schema";
import { clients, namedClients, portfolioStats } from "@/content/clients";
import { resolveRelated, solutionGroups, serviceOrder } from "@/content/navigation";
import { buildRegister } from "@/content/register";
import { buildClientRegister, buildKnowledgeDoc, buildLlmsTxt } from "@/content/discoverability";
import { illustrations } from "@/content/illustrations";
import { buildIndexData } from "@/content/index-builder";
import { buildRenderYaml } from "@/content/render-config";
import { buildGraph, buildRoutes, ids } from "@/content/seo-graph";
import { articles } from "@/content/insights";
import { classifyReferrer } from "@/lib/referral";

const staticRoutes = Object.keys(pageMeta).filter((r) => r !== "*");
const productRoutes = solutions.map((s) => `/solutions/${s.slug}`);
const serviceRoutes = services.map((s) => `/services/${s.slug}`);
const industryRoutes = industryPages.map((p) => `/industries/${p.slug}`);
const allRoutes = Array.from(new Set([...staticRoutes, ...productRoutes, "/services", ...serviceRoutes, ...industryRoutes, ...legalDocs.map((d) => d.path), "/insights", ...articles.map((a) => `/insights/${a.slug}`)]));

const knownPath = (href: string) => {
  const path = href.split(/[?#]/)[0].replace(/\/$/, "") || "/";
  return allRoutes.includes(path) || Object.keys(redirects).includes(path) || path === "/.well-known/security.txt";
};

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );

const allFeatures = solutions.flatMap((s) => s.groups.flatMap((g) => g.features));

describe("every route renders", () => {
  it.each(allRoutes)("%s renders exactly one h1 and only links to known routes", async (route) => {
    const { container, unmount } = renderAt(route);
    await waitFor(() => expect(container.querySelectorAll("h1").length).toBe(1), { timeout: 4000 });

    const internal = Array.from(container.querySelectorAll("a[href^='/']")).map((a) => a.getAttribute("href")!);
    const broken = internal.filter((h) => !knownPath(h) && !/\.(pdf|png|svg|html|txt)$/.test(h));
    expect(broken).toEqual([]);

    // External links open safely
    container.querySelectorAll("a[target='_blank']").forEach((a) => expect(a.getAttribute("rel")).toMatch(/noopener/));
    container.querySelectorAll("img").forEach((img) => expect(img.hasAttribute("alt")).toBe(true));
    container.querySelectorAll("button").forEach((b) => expect((b.textContent ?? "").trim() || b.getAttribute("aria-label")).toBeTruthy());
    unmount();
  });

  it("unknown routes show the 404 page", async () => {
    renderAt("/definitely-not-a-page");
    expect(await screen.findByRole("heading", { level: 1, name: /doesn't exist/i })).toBeInTheDocument();
  });

  it("unknown solution, service and industry slugs fall back to their index pages", async () => {
    const { unmount } = renderAt("/solutions/not-real");
    expect(await screen.findByRole("heading", { level: 1, name: /platforms for the industries/i })).toBeInTheDocument();
    unmount();
    renderAt("/services/not-real");
    expect(await screen.findByRole("heading", { level: 1, name: /engineering and consulting/i })).toBeInTheDocument();
  });

  it("payment return routes keep their exact paths and are not indexed", () => {
    expect(pageMeta["/payment/success"].noindex).toBe(true);
    expect(pageMeta["/payment/cancelled"].noindex).toBe(true);
  });
});

describe("content model integrity", () => {
  it("every solution belongs to exactly one navigation group", () => {
    for (const s of solutions) expect(solutionGroups.filter((g) => g.slugs.includes(s.slug)).length).toBe(1);
    for (const g of solutionGroups) for (const slug of g.slugs) expect(solutions.some((s) => s.slug === slug)).toBe(true);
    expect(serviceOrder.every((slug) => services.some((s) => s.slug === slug))).toBe(true);
  });

  it("every related reference resolves", () => {
    const refs = [...solutions.flatMap((s) => s.related ?? []), ...services.flatMap((s) => s.related ?? []), ...industryPages.flatMap((p) => p.solutions)];
    expect(refs.filter((r) => !resolveRelated(r))).toEqual([]);
  });

  it("every solution has the sections the brief requires", () => {
    for (const s of solutions) {
      expect(s.overview.length, s.slug).toBeGreaterThan(0);
      expect(s.howItWorks?.steps.length ?? 0, s.slug).toBeGreaterThanOrEqual(4);
      expect(s.benefits.length, s.slug).toBeGreaterThan(0);
      expect(s.faqs.length, s.slug).toBeGreaterThanOrEqual(3);
      expect(s.deployment.length, s.slug).toBeGreaterThan(20);
      expect(s.seoTitle.length, s.slug).toBeLessThanOrEqual(70);
      expect(s.seoDescription.length, s.slug).toBeLessThanOrEqual(170);
      if (s.illustration) expect(illustrations[s.illustration]).toBeDefined();
    }
  });

  it("every 'Book a demo' topic used by a page is a valid contact topic", () => {
    const valid = new Set<string>(contactTopics.map((t) => t.value));
    for (const s of solutions) expect(valid.has(s.slug) || s.verification === "research", s.slug).toBe(true);
    for (const t of ["general-consultation", "partnership", "research-partnership", "technical-support", "custom-software", "systems-integration", "cybersecurity", "ai-agents"]) expect(valid.has(t), t).toBe(true);
  });

  it("legacy redirects are all routed through the Worker", () => {
    const wrangler = readFileSync(join(process.cwd(), "wrangler.jsonc"), "utf8");
    const list = JSON.parse(wrangler.match(/"run_worker_first":\s*(\[[^\]]*\])/)![1]) as string[];
    for (const from of Object.keys(redirects)) expect(list, from).toContain(from);
    for (const legacy of ["/industries", "/how-it-works", "/innovation", "/solutions/property-management", "/solutions/fleet-management"]) expect(redirects[legacy]).toBeDefined();
  });

  it("official platform URLs are only defined in src/content/site.ts", () => {
    const files = [
      ...["hospitality", "operations", "property", "construction", "fleet", "ai-security"].map((f) => `src/content/catalogue/${f}.ts`),
      "src/content/genbridge.ts",
      "src/components/Navbar.tsx",
      "src/components/Footer.tsx",
    ];
    for (const f of files) {
      const src = readFileSync(join(process.cwd(), f), "utf8");
      expect(src, f).not.toMatch(/["'`]https:\/\/(www\.)?(proplyst|genbridge)\.co\.za/);
    }
  });
});

describe("content honesty guards", () => {
  it("never shows a rand price on any page", async () => {
    for (const r of allRoutes) {
      const { container, unmount } = renderAt(r);
      await waitFor(() => expect(container.querySelector("h1")).not.toBeNull(), { timeout: 4000 });
      expect(container.textContent, r).not.toMatch(/\bR\s?\d{2,}/);
      unmount();
    }
  }, 120_000);

  it("does not label delivery-platform, Xero or voice integrations as live", () => {
    const risky = allFeatures.filter((f) => /uber eats|mr d|xero|\bvoice\b/i.test(f.name));
    expect(risky.length).toBeGreaterThan(0);
    risky.forEach((f) => expect(f.status, f.name).not.toBe("live"));
    const integrations = solutions.flatMap((s) => s.integrations ?? []).filter((i) => /uber eats|mr d|xero/i.test(i.name));
    integrations.forEach((i) => expect(i.status, i.name).not.toBe("live"));
  });

  it("labels Proplyst, Fleet Governance and GenBridge Construction as GenBridge platforms", async () => {
    for (const slug of ["proplyst", "fleet-governance"]) {
      expect(solutions.find((s) => s.slug === slug)?.platformOf?.legalName).toBe("GENBRIDGE (Pty) Ltd");
      const { container, unmount } = renderAt(`/solutions/${slug}`);
      await waitFor(() => expect(container.querySelector("h1")).not.toBeNull());
      expect(container.textContent).toMatch(/platform of GENBRIDGE \(Pty\) Ltd/);
      unmount();
    }
    const { container } = renderAt("/solutions/construction");
    await waitFor(() => expect(container.querySelector("h1")).not.toBeNull());
    expect(container.textContent).toMatch(/GenBridge Construction is a platform of GENBRIDGE/);
  });

  it("keeps advanced camera recognition out of Live, and identification capabilities in Research", () => {
    const cam = solutions.find((s) => s.slug === "ai-vision-security")!;
    const features = cam.groups.flatMap((g) => g.features);
    for (const f of features.filter((x) => /facial|number.plate|anpr|watchlist/i.test(x.name))) expect(f.status, f.name).toBe("research");
    for (const f of features.filter((x) => /person detection|vehicle detection|intrusion|perimeter/i.test(x.name))) expect(f.status, f.name).not.toBe("live");
  });

  it("keeps drone systems as research, not a service", async () => {
    const drone = solutions.find((s) => s.slug === "drone-systems")!;
    expect(drone.stageLabel).toBe("Research & development");
    expect(drone.productStatus).toBeUndefined();
    drone.groups.flatMap((g) => g.features).forEach((f) => expect(f.status).toBe("research"));
    const { container } = renderAt("/solutions/drone-systems");
    await waitFor(() => expect(container.querySelector("h1")).not.toBeNull());
    expect(container.textContent).toMatch(/not a product or service we offer today/i);
  });

  it("never claims Mr D direct integration or Xero is built", () => {
    const mrd = allFeatures.find((f) => /mr d direct/i.test(f.name))!;
    const xero = allFeatures.find((f) => /xero/i.test(f.name))!;
    expect(mrd.status).toBe("roadmap");
    expect(xero.status).toBe("roadmap");
  });

  it("only uses screenshots that exist in /public/screens", () => {
    for (const s of solutions.flatMap((x) => x.screenshots)) expect(existsSync(join(process.cwd(), "public", s.src)), s.src).toBe(true);
  });

  it("claims no security certifications", () => {
    const text = JSON.stringify({ solutions, services, legalDocs });
    expect(text).not.toMatch(/(we are|is|are) (SOC 2|ISO 27001|PCI DSS)[- ]?(certified|compliant)/i);
  });
});

describe("client register", () => {
  it("uses Minerat Construction and never the old Mirai reference", () => {
    const text = JSON.stringify({ solutions, services, clients: namedClients.map((c) => [c.name, c.publicDescription]) });
    expect(text).not.toMatch(/Mirai/);
    expect(namedClients.map((c) => c.name)).toContain("Minerat Construction");
  });

  it("links every implementation to a real page", () => {
    for (const c of clients) for (const i of c.implementations) expect(resolveRelated(i.product), `${c.id}:${i.product}`).not.toBeNull();
  });

  it("matches the owner-confirmed client groupings", () => {
    const names = (slug: string) => clients.filter((c) => c.named && c.implementations.some((i) => i.product === slug)).map((c) => c.name).sort();
    expect(names("construction")).toEqual(["HMH Group", "Kukhanya Kabusha", "Minerat Construction", "Ophezulu", "Premium Structures"]);
    expect(names("ai-vision-security")).toEqual(["Bevline", "Kukhanya Kabusha", "Ophezulu", "Premium Structures"]);
    expect(names("inventory-management")).toEqual(["Marburg Sweets", "Paintech", "South Coast Wire"]);
    expect(names("fleet-governance")).toEqual(["Paintech"]);
    expect(names("drone-systems")).toEqual([]);
  });

  it("counts each business once in portfolio statistics", () => {
    const s = portfolioStats();
    expect(s.uniqueNamedBusinesses).toBe(new Set(namedClients.map((c) => c.name)).size);
    expect(s.construction).toBe(5);
    expect(s.cameraMonitoring).toBe(4);
    expect(s.inventory).toBe(3);
  });

  it("does not publish logos without permission", () => {
    for (const c of clients) if (c.logo) expect(c.permissions.logo, c.id).toBe("approved");
  });

  it("never names the anonymous groups as individual businesses", () => {
    for (const c of clients.filter((x) => !x.named)) expect(c.permissions.name).not.toBe("approved");
  });
});

describe("generated documents are current", () => {
  it.each([
    ["docs/CAPABILITY_REGISTER.md", buildRegister],
    ["docs/CLIENT_REGISTER.md", buildClientRegister],
    ["docs/BUSINESS_AGENT_KNOWLEDGE.md", buildKnowledgeDoc],
    ["src/content/generated/index-data.ts", buildIndexData],
    ["render.yaml", buildRenderYaml],
  ])("%s matches the content (run `npm run register`)", (file, build) => {
    expect(readFileSync(join(process.cwd(), file), "utf8")).toBe(build());
  });

  it("llms.txt states client relationships factually and attributes GenBridge platforms", () => {
    const txt = buildLlmsTxt();
    expect(txt).toMatch(/construction management technology to businesses including .*Minerat Construction/);
    expect(txt).toMatch(/platforms of GENBRIDGE \(Pty\) Ltd/);
    expect(txt).not.toMatch(/\bR\s?\d{2,}/);
  });
});

describe("legal documents", () => {
  it("covers the required policies with unique section ids, dates and versions", () => {
    expect(legalDocs.map((d) => d.path)).toEqual(["/terms", "/privacy", "/data-deletion", "/cookies", "/acceptable-use", "/responsible-ai"]);
    for (const d of legalDocs) {
      expect(d.effectiveDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(d.version).toBeTruthy();
      const ids = d.sections.map((s) => s.id);
      expect(new Set(ids).size, d.path).toBe(ids.length);
    }
  });

  it("data deletion distinguishes opting out from deletion and gives contact instructions", () => {
    const d = JSON.stringify(legalDocs.find((x) => x.path === "/data-deletion"));
    expect(d).toMatch(/STOP/);
    expect(d).toMatch(/info@nextgenintelligence\.co\.za/);
    expect(d).not.toMatch(/callback (is|has been) (implemented|supported)/i);
  });

  it("revised policies stay drafts until the owner approves them", () => {
    for (const d of legalDocs) expect(["draft", "approved"]).toContain(d.approval);
  });
});

describe("discoverability and verification", () => {
  it("keeps the ChatGPT Business Hub verification tag exactly once in the HTML template", () => {
    const html = readFileSync(join(process.cwd(), "index.html"), "utf8");
    const tag = '<meta name="business-profile-verification" content="D_4NvHY_fpAl64b0ySIpGYEWrwICOqHKt0fv4beaLxk">';
    expect(html.split(tag).length - 1).toBe(1);
    expect(html.indexOf(tag)).toBeLessThan(html.indexOf("</head>"));
  });

  it("allows search crawlers and opts out of model training by default", () => {
    const robots = readFileSync(join(process.cwd(), "public/robots.txt"), "utf8");
    const searchBlock = robots.split("User-agent: GPTBot")[0];
    for (const bot of ["OAI-SearchBot", "ChatGPT-User", "Googlebot", "Bingbot"]) expect(searchBlock).toContain(`User-agent: ${bot}`);
    expect(searchBlock).toMatch(/Allow: \/\n/);
    expect(robots).toMatch(/User-agent: GPTBot[\s\S]*?Disallow: \/\n/);
    expect(robots).toContain("Sitemap: https://nextgenintelligence.co.za/sitemap.xml");
  });

  it("builds a valid structured-data graph for every route", () => {
    const routes = buildRoutes();
    expect(routes.length).toBeGreaterThan(50);
    for (const r of routes) {
      const g = buildGraph(r);
      const text = JSON.stringify(g);
      expect(text, r.path).not.toMatch(/"(aggregateRating|review|offers|price|award)"/);
      const types = g["@graph"].map((n) => n["@type"]);
      expect(types, r.path).toContain("Organization");
      expect(types, r.path).toContain("WebSite");
    }
    const proplyst = buildGraph(routes.find((r) => r.path === "/solutions/proplyst")!);
    const app = proplyst["@graph"].find((n) => n["@type"] === "SoftwareApplication") as Record<string, unknown>;
    expect(app.publisher).toEqual({ "@id": ids.genbridge });
    const founderPage = buildGraph(routes.find((r) => r.path === "/founder")!);
    const person = founderPage["@graph"].find((n) => n["@type"] === "Person") as Record<string, unknown>;
    expect(person.sameAs).toEqual(["https://github.com/M0hammed2o"]);
    expect(JSON.stringify(person)).not.toMatch(/alumniOf|hasCredential|award/);
  });

  it("publishes every Knowledge Centre article with sources, an organisation byline and valid links", () => {
    expect(articles.length).toBe(11);
    for (const a of articles) {
      expect(a.author).toBe("NextGen Intelligence");
      expect(a.sources.length, a.slug).toBeGreaterThan(0);
      expect(a.description.length, a.slug).toBeLessThanOrEqual(170);
      expect(a.related.every((r) => resolveRelated(r)), a.slug).toBe(true);
      expect(JSON.stringify(a), a.slug).not.toMatch(/\bR\s?\d{2,}|\d+(\.\d+)?\s?%/);
    }
  });

  it("mirrors redirects in vercel.json (production is hosted on Vercel)", () => {
    const vercel = JSON.parse(readFileSync(join(process.cwd(), "vercel.json"), "utf8")) as { redirects: { source: string; destination: string }[] };
    expect(Object.fromEntries(vercel.redirects.map((r) => [r.source, r.destination]))).toEqual(redirects);
  });

  it("classifies AI and search referrals without cookies", () => {
    expect(classifyReferrer("https://chatgpt.com/")).toBe("ChatGPT");
    expect(classifyReferrer("https://www.google.co.za/")).toBe("Google Search");
    expect(classifyReferrer("https://www.bing.com/search?q=x")).toBe("Bing");
    expect(classifyReferrer("", "?utm_source=chatgpt.com")).toBe("utm:chatgpt.com");
    expect(classifyReferrer("")).toBe("Direct or unknown");
  });
});

describe("Render static hosting", () => {
  const yaml = buildRenderYaml();
  const NL = String.fromCharCode(10);
  it("rewrites every prerendered page to its own HTML file, with no blanket SPA rewrite", () => {
    for (const p of ["/about", "/privacy", "/terms", "/data-deletion", "/payment/success", "/payment/cancelled", "/solutions/proplyst", "/insights/responsible-ai-surveillance-privacy"])
      expect(yaml, p).toContain(`source: ${p}${NL}        destination: ${p}.html`);
    expect(yaml.includes(`source: /*${NL}`)).toBe(false);
  });
  it("keeps legacy redirects, security headers and the production build", () => {
    for (const from of Object.keys(redirects)) expect(yaml).toContain(`type: redirect${NL}        source: ${from}${NL}`);
    expect(yaml).toContain("Content-Security-Policy");
    expect(yaml).toContain(`key: NEXTGEN_SITE_ENV${NL}        value: production`);
    expect(yaml).not.toContain("VITE_WITHHOLD_DRAFT_LEGAL");
    expect(yaml).toContain("staticPublishPath: ./dist");
  });
});

describe("public staging withholds draft legal policies", () => {
  it("all six policies are owner-approved and carry the confirmed company facts", async () => {
    const { legalDocs } = await import("@/content/legal");
    expect(legalDocs).toHaveLength(6);
    for (const d of legalDocs) expect(d.approval, d.path).toBe("approved");
    const text = (p: string) => JSON.stringify(legalDocs.find((d) => d.path === p));
    for (const p of ["/terms", "/privacy", "/data-deletion"]) {
      expect(text(p), p).toContain("2025/617826/07");
      expect(text(p), p).toContain("34 Peter Mokaba Ridge");
    }
    for (const p of ["/privacy", "/data-deletion"]) expect(text(p), p).toContain("Information Officer: Mohammed Moosa");
  });
  it("shows a holding notice instead of the draft text when the flag is set", async () => {
    const { vi } = await import("vitest");
    vi.stubEnv("VITE_WITHHOLD_DRAFT_LEGAL", "1");
    vi.resetModules();
    const { default: LegalPageWithheld } = await import("@/pages/LegalPage");
    const { container } = render(
      <MemoryRouter initialEntries={["/privacy"]}>
        <LegalPageWithheld path="/privacy" />
      </MemoryRouter>,
    );
    expect(container.textContent).toMatch(/not published on this preview/);
    expect(container.querySelector('a[href="https://nextgenintelligence.co.za/privacy.html"]')).not.toBeNull();
    expect(container.textContent).not.toMatch(/special personal information/i);
    vi.unstubAllEnvs();
  });
});
