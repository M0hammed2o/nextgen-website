# Performance report

Measured 2026-12-10. **Laboratory data only** (Lighthouse 12.2.1, Chromium 156 headless) against the production-style build served locally by `wrangler dev` on a Windows development machine. Real-user Core Web Vitals require field data (Search Console / Chrome UX Report over 28 days after launch) and were **not** measured. Lighthouse results on this machine varied noticeably between runs, so each page/profile was run **3 times and the median is reported** with the performance range.

Profiles: Lighthouse default mobile (simulated slow 4G, 4× CPU slowdown, Moto G-class viewport) and `--preset=desktop`.

## Results (median of 3)

| Page | Profile | Performance (median, range) | Accessibility | Best practices | SEO | LCP | CLS | TBT | FCP | Speed Index |
|---|---|---|---|---|---|---|---|---|---|---|
| contact | desktop | 100 (100–100) | 100 | 100 | 100 | 0.6 s | 0.000 | 0 ms | 0.5 s | 0.8 s |
| contact | mobile | 77 (69–82) | 100 | 100 | 100 | 2.4 s | 0.000 | 813 ms | 1.8 s | 3.0 s |
| founder | desktop | 100 (100–100) | 100 | 100 | 100 | 0.6 s | 0.000 | 0 ms | 0.5 s | 0.9 s |
| founder | mobile | 97 (95–97) | 100 | 100 | 100 | 2.2 s | 0.000 | 91 ms | 1.8 s | 2.4 s |
| home | desktop | 78 (76–99) | 100 | 100 | 100 | 0.7 s | 0.000 | 478 ms | 0.5 s | 1.3 s |
| home | mobile | 89 (88–89) | 100 | 100 | 100 | 2.7 s | 0.000 | 273 ms | 2.0 s | 2.6 s |
| insights | desktop | 99 (99–99) | 100 | 100 | 100 | 0.6 s | 0.000 | 20 ms | 0.5 s | 1.0 s |
| insights | mobile | 90 (79–98) | 100 | 100 | 100 | 2.5 s | 0.000 | 295 ms | 1.9 s | 2.4 s |
| our-work | desktop | 100 (91–100) | 100 | 100 | 100 | 0.6 s | 0.000 | 16 ms | 0.5 s | 0.9 s |
| our-work | mobile | 95 (93–98) | 100 | 100 | 100 | 2.1 s | 0.000 | 197 ms | 1.7 s | 2.0 s |
| solutions_ai-vision-security | desktop | 99 (97–99) | 100 | 100 | 100 | 0.8 s | 0.008 | 44 ms | 0.6 s | 1.1 s |
| solutions_ai-vision-security | mobile | 91 (89–94) | 100 | 100 | 100 | 2.9 s | 0.000 | 153 ms | 2.1 s | 2.4 s |
| solutions_proplyst | desktop | 86 (81–100) | 100 | 100 | 100 | 0.8 s | 0.000 | 310 ms | 0.6 s | 1.1 s |
| solutions_proplyst | mobile | 79 (66–97) | 100 | 100 | 100 | 3.0 s | 0.000 | 508 ms | 2.2 s | 2.4 s |
| solutions_restaurant-pos | desktop | 99 (94–99) | 100 | 96 | 100 | 0.8 s | 0.000 | 85 ms | 0.6 s | 0.9 s |
| solutions_restaurant-pos | mobile | 77 (69–84) | 100 | 96 | 100 | 3.1 s | 0.000 | 566 ms | 2.1 s | 2.5 s |

The Restaurant POS best-practices score of 96 came from one image displayed at the wrong aspect ratio (the receipt in the product gallery); that was fixed after this matrix (`self-start` on the gallery image) and is not reflected in the table.

## What changed to get here

First full run after prerendering (single runs): mobile performance 58–69 on content pages (Founder 95), with Total Blocking Time of 2–3.8 s. Investigation with Lighthouse's main-thread breakdown showed the time was style/layout and unattributed rendering work, not JavaScript size. Two CSS properties were responsible:

1. `text-wrap: pretty` on every paragraph — removed (headings keep `text-wrap: balance`). Homepage mobile TBT fell from ~3 s to ~0.3 s in the same conditions.
2. `backdrop-filter: blur` on the fixed header — replaced with a solid background.

Also: the primary Geist Latin font is preloaded on every page; the lightweight catalogue index keeps full product content out of the main bundle; the restaurant feature list on the homepage is lazy-loaded.

## Bundle

- Main JavaScript ≈ 94 KB gzipped (was 146 KB before the catalogue index; the previous, much smaller redesign was ≈ 77 KB). Page content is now delivered as prerendered HTML, so text is visible before JavaScript runs.
- Largest route chunks (gzipped): full catalogue ≈ 37 KB (product pages only), Contact ≈ 17 KB (form validation), legal page renderer ≈ 15 KB.

## Remaining gaps against the 95 target

- Mobile performance below 95 on Contact (77), Restaurant POS (77), Proplyst (79), Homepage (89), Knowledge Centre (90), AI Camera Security (91). The remaining cost is hydration of long pages and the contact form's validation library under 4× CPU throttling. Options if needed: lazy-load the form validation until first interaction; split the catalogue chunk per product group; reduce scroll-reveal transitions on long pages.
- Mobile LCP 2.1–3.1 s under simulated slow 4G (the LCP element is hero text; desktop LCP 0.6–0.8 s).
- These are local lab numbers. Measure again on the real host (Vercel or Cloudflare) once staging is reachable, and use field data after launch.

## How to reproduce

```bash
npm run build && npx wrangler dev        # http://127.0.0.1:8787
npx lighthouse http://127.0.0.1:8787/ --only-categories=performance,accessibility,best-practices,seo
npx lighthouse http://127.0.0.1:8787/ --preset=desktop
```

## Round 2 (2026-12-10, commits a59c021 → 8b142e6)

Changes: CSS scroll-driven reveal instead of per-section JavaScript observers (slide only, no fade, so text keeps full contrast); contact-form validation library loaded on first submit (Contact chunk 17 KB → 5 KB gzipped); product pages load only their own catalogue group (e.g. Restaurant POS 6.4 KB instead of the full 37 KB catalogue); homepage restaurant highlights from the generated index (no catalogue download on the homepage).

Medians (performance score; same local lab setup; ranges show this machine's run-to-run variance):

| Page | Mobile before → after | Desktop before → after |
|---|---|---|
| Contact | 77 → **97** | 100 → 100 |
| Proplyst | 79 → **95** | 86 → **100** |
| AI Camera Security | 91 → 93 | 99 → 99 |
| Knowledge Centre | 90 → 94 | 99 → 100 |
| Our Work | 95 → 98 | 100 → 100 |
| Founder | 97 → 97 | 100 → 100 |
| Restaurant POS | 77 → **87** (5 runs, range 74–95) | 99 → 98 (5 runs) |
| Homepage | 89 → **80** (5 runs, range 72–97) | 78 → **97** (5 runs) |

Accessibility, best practices and SEO: 100 on every measured page after the slide-only fix (a fade-in had briefly caused a colour-contrast deduction while text was mid-animation). CLS ≈ 0 everywhere; desktop LCP 0.5–0.7 s; mobile LCP 2.1–2.9 s.

**Remaining gap:** homepage and Restaurant POS on simulated mobile vary widely between runs (72–97 and 74–95). Their median blocking time comes from hydrating long, interactive pages (illustrations, menus) under 4× CPU throttling on a busy development machine. The next step is to measure on the hosted Vercel preview (needs the Protection Bypass secret) before further optimisation; candidate improvements are deferring the homepage illustrations until visible and trimming the homepage to fewer sections above the fold. Field (real-user) Core Web Vitals will only exist after launch.
