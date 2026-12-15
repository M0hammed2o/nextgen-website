# AI search and search-engine discoverability

Last updated 2026-12-10. This describes what the website does to be understood by ChatGPT search, Google, Bing and other search systems — using accurate public content, not hidden instructions or ranking tricks. **Nothing here guarantees that ChatGPT or any search engine will show or recommend NextGen Intelligence.**

## 1. Hosting reality (important)

Verified 2026-12-09/10 with HTTP and DNS lookups:

- **Production `nextgenintelligence.co.za` is served by Vercel** (`Server: Vercel`), deployed automatically from GitHub `main` by the Vercel GitHub integration.
- **DNS is on Vercel DNS** (`ns1/ns2.vercel-dns.com`). Email MX points to Migadu (`aspmx1/aspmx2.migadu.com`).
- **Cloudflare is not in front of production.** There are therefore no Cloudflare bot-protection, WAF, managed robots.txt or AI-crawler-blocking settings affecting the live site today. The redesign still supports a Cloudflare Worker deployment (`wrangler.jsonc`) for the separate staging worker, and now also ships `vercel.json` + `api/contact.ts` so it can deploy on Vercel unchanged.
- Vercel preview deployments for branches are protected by Vercel Authentication (they returned 302 to Vercel SSO in testing), so redesign previews are not publicly readable.

## 2. ChatGPT Business Hub domain verification

- Method chosen by the owner: **HTML meta tag**. Token supplied by the owner: `D_4NvHY_fpAl64b0ySIpGYEWrwICOqHKt0fv4beaLxk` (deadline 10 Dec 2026, 20:47 SAST).
- **Live on production since 2026-12-10** via isolated commit `2c023a6` on `main` (branch `hotfix/business-hub-verification`, one-line change to `index.html`, approved by the owner). Verified: homepage HTTP 200, token present once in raw HTML, also served to OAI-SearchBot/ChatGPT-User user agents. **Business Hub must still be asked to "Verify website"; success is only confirmed when Business Hub accepts it.**
- **Preserved in the redesign:** the same tag is in `index.html` on `redesign/2026-enterprise`. The prerender keeps it in every page's `<head>` exactly once; `scripts/check-dist.mjs` (part of `npm run check`) and a unit test fail the build if it is missing, duplicated or altered.
- DNS and Cloudflare verification were not used; no DNS records were changed.

## 3. Crawler permissions (`public/robots.txt`)

Based on OpenAI's crawler documentation (developers.openai.com/api/docs/bots, read 2026-12-10) and Google's crawler documentation:

| Crawler | Purpose | Setting |
|---|---|---|
| OAI-SearchBot | Surfaces sites in ChatGPT search. Sites that block it "will not be shown in ChatGPT search answers". | **Allowed** |
| ChatGPT-User | Fetches pages when a ChatGPT user asks; not automatic crawling, "robots.txt rules may not apply". | Allowed |
| Googlebot, Bingbot, DuckDuckBot, Applebot | Search indexing | Allowed |
| GPTBot | Collects content that may be used to train OpenAI models | **Disallowed (training opt-out)** |
| Google-Extended | Control token for Gemini training/non-Search grounding; "doesn't impact a site's inclusion in Google Search" | Disallowed |
| Applebot-Extended, CCBot | Model training | Disallowed |

`/payment/` and `/api/` are excluded for all crawlers. Training opt-outs are a **default chosen to avoid granting training permissions automatically** — the owner can change them; search visibility is unaffected either way. OpenAI notes robots.txt changes can take about 24 hours to apply.

**Verifying crawlers (don't trust user-agent strings alone):** OpenAI publishes IP ranges at `https://openai.com/searchbot.json`, `https://openai.com/chatgpt-user.json` and `https://openai.com/gptbot.json`; Google and Bing support reverse-DNS verification. If a firewall or bot-protection product is ever placed in front of the site, allow-list verified OAI-SearchBot and search-engine traffic by these methods rather than weakening protection globally.

**Staging is never indexed:** staging/preview builds write `robots.txt` with `Disallow: /`, add `noindex, nofollow` to every page, and (Cloudflare) an `X-Robots-Tag` header; Vercel previews additionally require Vercel login.

## 4. Static prerendering (full HTML, not an empty shell)

Previously the build wrote only per-route metadata into an empty React shell. Now:

- `src/entry-server.tsx` renders every public route with React's server renderer at build time (`renderToPipeableStream`, waiting for lazy pages), and `scripts/seo/generate.ts` injects the HTML into `dist/<route>.html`.
- The browser hydrates the same markup (`src/main.tsx`); it only hydrates when the markup belongs to the current URL, so SPA fallbacks never mismatch. No hydration errors were reported in browser testing.
- Covered: homepage, all 19 solution pages, 5 service pages, 7 industry pages, Our Work, About, Founder, GenBridge, Research, Strategic Partnerships, Trust, FAQ, Support, Pricing, Contact, Knowledge Centre and all 11 articles (60 sitemap URLs including the six legal pages, which are separate static no-JavaScript documents).
- `scripts/check-dist.mjs` fails the build if any page lacks a server-rendered `<h1>` or has fewer than 150 words of server HTML. Measured examples: homepage ~2,100 words, Proplyst ~3,000, Our Work ~1,400 in raw HTML.
- No server, edge rendering or paid infrastructure is involved — output is static files.

## 5. Structured data (`src/content/seo-graph.ts`)

One linked JSON-LD `@graph` per page with stable identifiers:

- `https://nextgenintelligence.co.za/#organization` — NextGen Intelligence (Pty) Ltd (Organization: legal name, contact, Durban address, founder, knowsAbout)
- `…/#website` — WebSite
- `…/founder#person` — Mohammed Moosa (Person: Founder, worksFor the organisation, `sameAs` his verified GitHub profile only)
- `https://genbridge.co.za/#organization` — GENBRIDGE (Pty) Ltd, the **publisher** of Proplyst, GenBridge Fleet Governance and GenBridge Construction
- Per page: WebPage/AboutPage/ProfilePage/CollectionPage/FAQPage with BreadcrumbList; SoftwareApplication for software platforms (partner platforms attributed to GenBridge); Service for services, research and specialist services; OfferCatalog for the services index; Article/TechArticle for Knowledge Centre articles (author and publisher: the organisation); FAQPage for visible FAQs.
- No ratings, reviews, prices, offers, awards or qualifications. Validated by unit tests and `check-dist` (parsable JSON, no forbidden properties, no dangling identifiers). Manual check with Google's Rich Results Test / validator.schema.org is recommended once staging is reachable.

## 6. Content for AI search

- **Knowledge Centre** (`/insights`): 11 sourced articles with an organisation byline (no personal byline without approval).
- **`/llms.txt`**: factual summary of the company, approved client statements, solutions with availability labels, services, industries and articles (generated from content).
- **Business Agent document**: `docs/business-hub/NEXTGEN_BUSINESS_AGENT.md` (standalone, for Business Hub) and `docs/BUSINESS_AGENT_KNOWLEDGE.md` (same content with a generation marker). Regenerate with `npm run register`; a test fails if they drift from the site.
- Founder page: indexable, linked from About and the footer, "Areas of focus" section mirrored in the Person markup; academic wording "Studying BCIS Application Development".

## 7. Search engine verification (owner steps — no credentials were created)

- **Google Search Console:** add a *Domain* property for `nextgenintelligence.co.za`, choose DNS TXT verification, add the TXT record Google shows in **Vercel → Domains → nextgenintelligence.co.za → DNS records** (add only; don't edit MX/SPF/DKIM). Submit `https://nextgenintelligence.co.za/sitemap.xml` after the redesign is in production.
- **Bing Webmaster Tools:** easiest is "Import from Google Search Console"; otherwise use its DNS CNAME/TXT method in Vercel DNS. Submit the sitemap.
- Do not add verification files or meta tags unless the owner supplies the exact token (as was done for Business Hub).

## 8. Measuring AI and search referrals (privacy-conscious)

Implemented, with no cookies and no third-party scripts:

- `src/lib/referral.ts` records the **first-touch source category for the current tab** (ChatGPT, Perplexity, Gemini, Copilot, Claude, Google Search, Bing, DuckDuckGo, UTM source, direct) and landing page in `sessionStorage`, and the contact form sends it; enquiry emails show "Arrived via: ChatGPT · landing /solutions/proplyst". This directly measures consultation enquiries by channel.

Not implemented (owner decision; would need a privacy-policy update):

- Page-view and outbound-click analytics. Free options without cookies: **Vercel Web Analytics** (production host; plan limits apply) or **Cloudflare Web Analytics** (needs a beacon script and CSP change). Either can count ChatGPT referrals (`chatgpt.com` referrer and `utm_source=chatgpt.com`, which ChatGPT search adds to links) and Proplyst outbound clicks.
- **Limitations:** many AI tools strip referrers, so some AI-driven visits appear as "Direct"; sessionStorage is per-tab; contact-form attribution covers only visitors who enquire.

## 9. Owner actions

1. Select **Verify website** in Business Hub now that the tag is live; tell us whether it succeeds.
2. Decide whether to keep the default training opt-outs (GPTBot, Google-Extended, Applebot-Extended, CCBot).
3. Set up Google Search Console and Bing Webmaster Tools (section 7).
4. Choose whether to enable Vercel or Cloudflare Web Analytics.
