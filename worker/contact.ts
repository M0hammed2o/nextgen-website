import { contactSchema, topicLabel, type ContactData } from "../src/lib/contact-schema";

export interface Env {
  ASSETS: Fetcher;
  /** Resend API key (secret). Without it the endpoint reports 503 rather than pretending to send. */
  RESEND_API_KEY?: string;
  /** Verified sender, e.g. "NextGen Website <website@nextgenintelligence.co.za>" */
  CONTACT_FROM?: string;
  /** Inbox(es) that receive enquiries, comma-separated */
  CONTACT_TO?: string;
  /** Optional Cloudflare Turnstile secret. When set, a valid token is required. */
  TURNSTILE_SECRET_KEY?: string;
  /** Comma-separated list of extra allowed origins (e.g. a staging URL) */
  ALLOWED_ORIGINS?: string;
  /** Workers Rate Limiting binding */
  CONTACT_RATE_LIMITER?: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

const MAX_BODY_BYTES = 16 * 1024;
const MIN_FILL_MS = 2500;

const json = (status: number, body: Record<string, unknown>, extra: HeadersInit = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      ...extra,
    },
  });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/* Per-isolate fallback limiter, used only when the Rate Limiting binding isn't configured. */
const memoryHits = new Map<string, number[]>();
const memoryLimit = (key: string, limit = 5, windowMs = 60_000) => {
  const now = Date.now();
  const hits = (memoryHits.get(key) ?? []).filter((t) => now - t < windowMs);
  hits.push(now);
  memoryHits.set(key, hits);
  if (memoryHits.size > 5000) memoryHits.clear();
  return hits.length <= limit;
};
export const _resetMemoryLimiter = () => memoryHits.clear();

const isAllowedOrigin = (request: Request, env: Env) => {
  const origin = request.headers.get("origin");
  // A few privacy tools strip Origin; fall back to the browser-set Fetch Metadata header.
  if (!origin) return request.headers.get("sec-fetch-site") === "same-origin";
  const self = new URL(request.url).origin;
  const extra = (env.ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return origin === self || extra.includes(origin);
};

const verifyTurnstile = async (secret: string, token: string | undefined, ip: string) => {
  if (!token) return false;
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  if (ip) form.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: form,
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
};

export const buildEmail = (d: ContactData) => {
  const topic = topicLabel(d.topic);
  const rows: [string, string][] = [
    ["Name", d.name],
    ["Email", d.email],
    ["Phone", d.phone || "—"],
    ["Company", d.company || "—"],
    ["Topic", topic],
    ["Industry", d.industry || "—"],
    ["Preferred contact", d.preferredContact || "—"],
    ["Arrived via", d.source || "—"],
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${d.message}\n`;
  const html = `<table cellpadding="6" style="font-family:system-ui,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#59625F">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`)
    .join("")}</table><p style="font-family:system-ui,sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(d.message)}</p>`;
  return { subject: `Website enquiry: ${topic} — ${d.name}`.slice(0, 180), text, html };
};

export async function handleContact(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return json(405, { ok: false, error: "method_not_allowed" }, { allow: "POST" });
  if (!isAllowedOrigin(request, env)) return json(403, { ok: false, error: "forbidden_origin" });
  if (!(request.headers.get("content-type") ?? "").includes("application/json"))
    return json(415, { ok: false, error: "unsupported_media_type" });

  const declared = Number(request.headers.get("content-length") ?? "0");
  if (declared > MAX_BODY_BYTES) return json(413, { ok: false, error: "payload_too_large" });

  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  const allowed = env.CONTACT_RATE_LIMITER
    ? (await env.CONTACT_RATE_LIMITER.limit({ key: `contact:${ip}` })).success
    : memoryLimit(`contact:${ip}`);
  if (!allowed) return json(429, { ok: false, error: "rate_limited" }, { "retry-after": "60" });

  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) return json(413, { ok: false, error: "payload_too_large" });
    raw = JSON.parse(text);
  } catch {
    return json(400, { ok: false, error: "invalid_json" });
  }

  // Bot traps: filled honeypot or impossibly fast submission. Respond as success so bots learn nothing.
  const r = raw as Record<string, unknown>;
  if (typeof r?.website === "string" && r.website.length > 0) return json(200, { ok: true });
  if (typeof r?.startedAt === "number" && Date.now() - r.startedAt < MIN_FILL_MS) return json(200, { ok: true });

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fields[key] ??= issue.message;
    }
    return json(422, { ok: false, error: "validation_failed", fields });
  }
  const data = parsed.data;

  if (env.TURNSTILE_SECRET_KEY) {
    const human = await verifyTurnstile(env.TURNSTILE_SECRET_KEY, data.turnstileToken, ip);
    if (!human) return json(400, { ok: false, error: "verification_failed" });
  }

  if (!env.RESEND_API_KEY || !env.CONTACT_FROM) {
    console.error("contact: email delivery is not configured (RESEND_API_KEY / CONTACT_FROM missing)");
    return json(503, { ok: false, error: "not_configured" });
  }

  const to = (env.CONTACT_TO || "info@nextgenintelligence.co.za")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const { subject, text, html } = buildEmail(data);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ from: env.CONTACT_FROM, to, reply_to: data.email, subject, text, html }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      // 403 usually means the sending domain isn't verified in Resend yet; 422 an invalid from/to address.
      console.error("contact: Resend rejected the message", res.status, (await res.text()).slice(0, 300));
      return json(502, { ok: false, error: "delivery_failed" });
    }
  } catch (err) {
    console.error("contact: Resend request failed or timed out", err);
    return json(502, { ok: false, error: "delivery_failed" });
  }

  return json(200, { ok: true });
}
