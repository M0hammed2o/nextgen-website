/**
 * Vercel Edge Function adapter for the contact endpoint. Production is hosted on Vercel; this reuses
 * the exact same handler as the Cloudflare Worker (worker/contact.ts) so validation, spam traps,
 * origin checks and honest error states are identical. Secrets come from Vercel environment variables
 * (RESEND_API_KEY, CONTACT_FROM, CONTACT_TO, optional TURNSTILE_SECRET_KEY, ALLOWED_ORIGINS).
 * Note: without the Workers rate-limit binding, rate limiting falls back to per-instance memory.
 */
import { handleContact, type Env } from "../worker/contact";

declare const process: { env: Record<string, string | undefined> };

export const config = { runtime: "edge" };

export default function handler(request: Request): Promise<Response> {
  const env = {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_FROM: process.env.CONTACT_FROM || "NextGen Website <website@nextgenintelligence.co.za>",
    CONTACT_TO: process.env.CONTACT_TO || "info@nextgenintelligence.co.za",
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
    ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS,
  } as unknown as Env;
  return handleContact(request, env);
}
