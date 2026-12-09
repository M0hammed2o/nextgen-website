// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { handleContact, _resetMemoryLimiter, buildEmail, type Env } from "./contact";
import worker from "./index";

const ORIGIN = "https://nextgenintelligence.co.za";
const valid = {
  name: "Thandi Mokoena",
  email: "thandi@example.co.za",
  phone: "+27 82 000 0000",
  company: "Thandi's Café",
  topic: "restaurant-pos",
  message: "We'd like a demo of the POS and WhatsApp ordering.",
  website: "",
  startedAt: Date.now() - 10_000,
};

const req = (body: unknown, init: { origin?: string | null; method?: string; type?: string; ip?: string } = {}) => {
  const headers = new Headers({ "content-type": init.type ?? "application/json", "cf-connecting-ip": init.ip ?? "1.1.1.1" });
  if (init.origin !== null) headers.set("origin", init.origin ?? ORIGIN);
  return new Request(`${ORIGIN}/api/contact`, {
    method: init.method ?? "POST",
    headers,
    body: init.method === "GET" ? undefined : typeof body === "string" ? body : JSON.stringify(body),
  });
};

const baseEnv = (over: Partial<Env> = {}): Env => ({
  ASSETS: { fetch: vi.fn(async () => new Response("asset")) } as unknown as Fetcher,
  RESEND_API_KEY: "re_test",
  CONTACT_FROM: "NextGen Website <website@nextgenintelligence.co.za>",
  CONTACT_TO: "info@nextgenintelligence.co.za",
  ...over,
});

let fetchMock: ReturnType<typeof vi.fn>;
beforeEach(() => {
  _resetMemoryLimiter();
  fetchMock = vi.fn(async () => new Response(JSON.stringify({ id: "email_1" }), { status: 200 }));
  vi.stubGlobal("fetch", fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

describe("POST /api/contact", () => {
  it("delivers a valid enquiry through Resend with reply-to set", async () => {
    const res = await handleContact(req(valid), baseEnv());
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    const sent = JSON.parse(init.body);
    expect(sent.to).toEqual(["info@nextgenintelligence.co.za"]);
    expect(sent.reply_to).toBe(valid.email);
    expect(sent.subject).toContain("Restaurant POS");
    expect(init.headers.authorization).toBe("Bearer re_test");
  });

  it("never reports success when email delivery is not configured", async () => {
    const res = await handleContact(req(valid), baseEnv({ RESEND_API_KEY: undefined }));
    expect(res.status).toBe(503);
    expect(await res.json()).toMatchObject({ ok: false, error: "not_configured" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports delivery failures from the email provider", async () => {
    fetchMock.mockResolvedValueOnce(new Response("bad", { status: 500 }));
    const res = await handleContact(req(valid), baseEnv());
    expect(res.status).toBe(502);
    expect(await res.json()).toMatchObject({ ok: false, error: "delivery_failed" });
  });

  it("returns field errors for invalid input", async () => {
    const res = await handleContact(req({ ...valid, email: "nope", message: "short" }), baseEnv());
    expect(res.status).toBe(422);
    const body = (await res.json()) as { fields: Record<string, string> };
    expect(body.fields.email).toBeTruthy();
    expect(body.fields.message).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects cross-origin, missing-origin, non-JSON and non-POST requests", async () => {
    expect((await handleContact(req(valid, { origin: "https://evil.example" }), baseEnv())).status).toBe(403);
    expect((await handleContact(req(valid, { origin: null }), baseEnv())).status).toBe(403);
    expect((await handleContact(req("name=x", { type: "application/x-www-form-urlencoded" }), baseEnv())).status).toBe(415);
    expect((await handleContact(req(null, { method: "GET" }), baseEnv())).status).toBe(405);
    expect((await handleContact(req("{not json"), baseEnv())).status).toBe(400);
  });

  it("accepts same-origin requests that arrive without an Origin header", async () => {
    const r = req(valid, { origin: null });
    r.headers.set("sec-fetch-site", "same-origin");
    expect((await handleContact(r, baseEnv())).status).toBe(200);
  });

  it("reports a timeout from the email provider as a delivery failure", async () => {
    fetchMock.mockRejectedValueOnce(new DOMException("The operation timed out.", "TimeoutError"));
    const res = await handleContact(req(valid), baseEnv());
    expect(res.status).toBe(502);
  });

  it("allows configured extra origins (e.g. staging)", async () => {
    const env = baseEnv({ ALLOWED_ORIGINS: "https://staging.example.workers.dev" });
    const res = await handleContact(req(valid, { origin: "https://staging.example.workers.dev" }), env);
    expect(res.status).toBe(200);
  });

  it("silently drops honeypot and too-fast submissions without sending", async () => {
    const a = await handleContact(req({ ...valid, website: "http://spam" }), baseEnv());
    const b = await handleContact(req({ ...valid, startedAt: Date.now() }), baseEnv());
    expect(a.status).toBe(200);
    expect(b.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rate-limits repeated submissions from one IP", async () => {
    const env = baseEnv();
    const statuses: number[] = [];
    for (let i = 0; i < 7; i++) statuses.push((await handleContact(req(valid, { ip: "9.9.9.9" }), env)).status);
    expect(statuses.slice(0, 5).every((s) => s === 200)).toBe(true);
    expect(statuses[5]).toBe(429);
  });

  it("uses the Workers rate-limit binding when configured", async () => {
    const limit = vi.fn(async () => ({ success: false }));
    const res = await handleContact(req(valid), baseEnv({ CONTACT_RATE_LIMITER: { limit } }));
    expect(res.status).toBe(429);
    expect(limit).toHaveBeenCalledWith({ key: "contact:1.1.1.1" });
  });

  it("requires a valid Turnstile token when a secret is configured", async () => {
    fetchMock.mockImplementation(async (url: string) =>
      url.includes("turnstile")
        ? new Response(JSON.stringify({ success: false }))
        : new Response("{}", { status: 200 }),
    );
    const res = await handleContact(req({ ...valid, turnstileToken: "bad" }), baseEnv({ TURNSTILE_SECRET_KEY: "secret" }));
    expect(res.status).toBe(400);
    expect(fetchMock.mock.calls.some(([u]) => String(u).includes("api.resend.com"))).toBe(false);
  });

  it("rejects oversized payloads", async () => {
    const res = await handleContact(req({ ...valid, message: "x".repeat(20_000) }), baseEnv());
    expect(res.status).toBe(413);
  });
});

describe("email rendering", () => {
  it("escapes HTML and strips newlines from header fields", () => {
    const email = buildEmail({
      ...valid,
      name: "Eve",
      company: "",
      message: "<script>alert(1)</script>",
      topic: "other",
    } as never);
    expect(email.html).not.toContain("<script>");
    expect(email.html).toContain("&lt;script&gt;");
    expect(email.subject).not.toMatch(/[\r\n]/);
  });
});

describe("worker routing", () => {
  it("redirects old product URLs to the new product pages", async () => {
    const res = await worker.fetch(new Request(`${ORIGIN}/solutions/property-management`), baseEnv());
    expect(res.status).toBe(301);
    expect(res.headers.get("location")).toBe(`${ORIGIN}/solutions/proplyst`);
  });

  it("redirects /innovation to the research and innovation page", async () => {
    const res = await worker.fetch(new Request(`${ORIGIN}/innovation`), baseEnv());
    expect(res.headers.get("location")).toBe(`${ORIGIN}/research`);
  });

  it("redirects the old custom software product URL to the services page", async () => {
    const res = await worker.fetch(new Request(`${ORIGIN}/solutions/custom-software`), baseEnv());
    expect(res.status).toBe(301);
    expect(res.headers.get("location")).toBe(`${ORIGIN}/services/custom-software-development`);
  });

  it("301-redirects legacy URLs", async () => {
    const res = await worker.fetch(new Request(`${ORIGIN}/industries`), baseEnv());
    expect(res.status).toBe(301);
    expect(res.headers.get("location")).toBe(`${ORIGIN}/solutions`);
    const res2 = await worker.fetch(new Request(`${ORIGIN}/how-it-works/`), baseEnv());
    expect(res2.headers.get("location")).toBe(`${ORIGIN}/about#approach`);
  });

  it("serves everything else from static assets", async () => {
    const env = baseEnv();
    const res = await worker.fetch(new Request(`${ORIGIN}/privacy`), env);
    expect(await res.text()).toBe("asset");
  });

  it("returns JSON 404 for unknown API routes", async () => {
    const res = await worker.fetch(new Request(`${ORIGIN}/api/unknown`), baseEnv());
    expect(res.status).toBe(404);
  });
});
