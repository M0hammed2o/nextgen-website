import { handleContact, type Env } from "./contact";

/** Legacy URLs from the previous site → permanent redirects. */
export const redirects: Record<string, string> = {
  "/industries": "/solutions",
  "/innovation": "/solutions/drone-systems",
  "/how-it-works": "/about#approach",
  "/solutions/property-management": "/solutions/proplyst",
  "/solutions/fleet-management": "/solutions/fleet-governance",
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (path === "/api/contact") return handleContact(request, env);
    if (path.startsWith("/api/")) {
      return new Response(JSON.stringify({ ok: false, error: "not_found" }), {
        status: 404,
        headers: { "content-type": "application/json" },
      });
    }

    const target = redirects[path];
    if (target) return Response.redirect(new URL(target, url.origin).toString(), 301);

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
