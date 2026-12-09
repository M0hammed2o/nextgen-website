import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AppRoutes } from "@/App";
import { solutions } from "@/content/solutions";
import { pageMeta } from "@/content/meta";

const staticRoutes = Object.keys(pageMeta).filter((r) => r !== "*");
const productRoutes = solutions.map((s) => `/solutions/${s.slug}`);
const allRoutes = [...staticRoutes, ...productRoutes];

const knownPath = (href: string) => {
  const path = href.split(/[?#]/)[0].replace(/\/$/, "") || "/";
  return (
    allRoutes.includes(path) ||
    ["/industries", "/how-it-works", "/innovation", "/solutions/property-management", "/solutions/fleet-management"].includes(path)
  );
};

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );

describe("every route renders", () => {
  it.each(allRoutes)("%s renders exactly one h1 and only links to known routes", async (route) => {
    const { container, unmount } = renderAt(route);
    await waitFor(() => expect(container.querySelectorAll("h1").length).toBe(1), { timeout: 3000 });

    const internal = Array.from(container.querySelectorAll("a[href^='/']")).map((a) => a.getAttribute("href")!);
    const broken = internal.filter((h) => !knownPath(h) && !/\.(pdf|png|svg|html)$/.test(h));
    expect(broken).toEqual([]);

    // Every image has alt text; every button has an accessible name.
    container.querySelectorAll("img").forEach((img) => expect(img.hasAttribute("alt")).toBe(true));
    container.querySelectorAll("button").forEach((b) => expect((b.textContent ?? "").trim() || b.getAttribute("aria-label")).toBeTruthy());
    unmount();
  });

  it("unknown routes show the 404 page", async () => {
    renderAt("/definitely-not-a-page");
    expect(await screen.findByRole("heading", { level: 1, name: /doesn't exist/i })).toBeInTheDocument();
  });

  it("unknown solution slugs fall back to the solutions index", async () => {
    renderAt("/solutions/not-real");
    expect(await screen.findByRole("heading", { level: 1, name: /platforms for the industries/i })).toBeInTheDocument();
  });
});

describe("content honesty guards", () => {
  it("never shows a rand price", async () => {
    for (const r of ["/", "/pricing", "/solutions/restaurant-pos"]) {
      const { container, unmount } = renderAt(r);
      await waitFor(() => expect(container.querySelector("h1")).not.toBeNull());
      expect(container.textContent).not.toMatch(/R\s?\d{2,}/);
      unmount();
    }
  });

  it("does not label delivery-platform or Xero integrations as live", () => {
    const restaurant = solutions.find((s) => s.slug === "restaurant-pos")!;
    const integrations = restaurant.groups
      .flatMap((g) => g.features)
      .filter((f) => /uber eats|mr d|xero/i.test(f.name));
    expect(integrations.length).toBeGreaterThan(0);
    integrations.forEach((f) => expect(f.status).not.toBe("live"));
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

  it("never marks the AI camera system or drone research as live", () => {
    const cam = solutions.find((s) => s.slug === "ai-vision-security")!;
    const drone = solutions.find((s) => s.slug === "drone-systems")!;
    expect(cam.productStatus).toBe("development");
    cam.groups.flatMap((g) => g.features).forEach((f) => expect(["development", "roadmap"]).toContain(f.status));
    expect(drone.stageLabel).toBe("Research & development");
    expect(drone.productStatus).toBeUndefined();
  });

  it("never claims Mr D direct integration or Xero is built", () => {
    const features = solutions.flatMap((s) => s.groups.flatMap((g) => g.features));
    const mrd = features.find((f) => /mr d direct/i.test(f.name))!;
    const xero = features.find((f) => /xero/i.test(f.name))!;
    expect(mrd.status).toBe("roadmap");
    expect(xero.status).toBe("roadmap");
  });

  it("only uses screenshots that exist in /public/screens", async () => {
    const fs = await import("node:fs");
    const path = await import("node:path");
    for (const s of solutions.flatMap((x) => x.screenshots)) {
      expect(fs.existsSync(path.join(process.cwd(), "public", s.src))).toBe(true);
    }
  });

  it("describes drone work as research, not a service", async () => {
    const { container } = renderAt("/solutions/drone-systems");
    await waitFor(() => expect(container.querySelector("h1")).not.toBeNull());
    expect(container.textContent).toMatch(/not a product or service we offer today/i);
  });
});
