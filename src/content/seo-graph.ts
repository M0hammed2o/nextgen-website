/**
 * Route list and Schema.org JSON-LD for every prerendered page (used by scripts/seo/generate.ts
 * and validated by unit tests). One linked @graph per page with stable @ids:
 *   {site}/#organization   NextGen Intelligence (Pty) Ltd
 *   {site}/#website        the website
 *   {site}/founder#person  Mohammed Moosa
 *   https://genbridge.co.za/#organization  GENBRIDGE (Pty) Ltd (operator of Proplyst, Fleet Governance, Construction)
 *   {page}#webpage, {page}#service | #software, {page}#article
 * Only facts visible on the site are used: no ratings, reviews, prices, awards or qualifications.
 */
import { pageMeta } from "./meta";
import { solutions } from "./solutions";
import { services } from "./services";
import { industryPages } from "./industryPages";
import { articles } from "./insights";
import { solutionGroups } from "./navigation";
import { generalFaqs } from "./faqs";
import { legalDocs } from "./legal";
import { site, platformUrls } from "./site";
import type { Faq, Solution } from "./types";

export interface SeoRoute {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  crumbs?: { name: string; path: string }[];
  kind: "page" | "solution" | "service" | "industry" | "article" | "founder" | "about" | "genbridge" | "services-index" | "faq" | "insights-index";
  slug?: string;
}

const SITE = site.url;
export const ids = {
  org: `${SITE}/#organization`,
  website: `${SITE}/#website`,
  founder: `${SITE}/founder#person`,
  genbridge: `${platformUrls.genbridge}/#organization`,
};
export const urlOf = (path: string) => `${SITE}${path === "/" ? "/" : path}`;

const kindFor: Record<string, SeoRoute["kind"]> = {
  "/founder": "founder",
  "/about": "about",
  "/genbridge": "genbridge",
  "/services": "services-index",
  "/faq": "faq",
  "/insights": "insights-index",
};

/** Every prerendered route (legal pages are rendered separately as static HTML). */
export const buildRoutes = (): SeoRoute[] => {
  const legal = new Set(legalDocs.map((d) => d.path));
  const routes: SeoRoute[] = Object.entries(pageMeta)
    .filter(([p]) => p !== "*" && !legal.has(p))
    .map(([path, m]) => ({ path, ...m, kind: kindFor[path] ?? "page", crumbs: path === "/" ? undefined : [{ name: m.title.split(" — ")[0], path }] }));
  for (const s of solutions)
    routes.push({ path: `/solutions/${s.slug}`, title: s.seoTitle, description: s.seoDescription, kind: "solution", slug: s.slug, crumbs: [{ name: "Solutions", path: "/solutions" }, { name: s.shortName, path: `/solutions/${s.slug}` }] });
  for (const s of services)
    routes.push({ path: `/services/${s.slug}`, title: s.seoTitle, description: s.seoDescription, kind: "service", slug: s.slug, crumbs: [{ name: "Services", path: "/services" }, { name: s.shortName, path: `/services/${s.slug}` }] });
  for (const p of industryPages)
    routes.push({ path: `/industries/${p.slug}`, title: p.seoTitle, description: p.seoDescription, kind: "industry", slug: p.slug, crumbs: [{ name: "Industries", path: "/solutions" }, { name: p.name, path: `/industries/${p.slug}` }] });
  for (const a of articles)
    routes.push({ path: `/insights/${a.slug}`, title: a.title, description: a.description, kind: "article", slug: a.slug, crumbs: [{ name: "Knowledge Centre", path: "/insights" }, { name: a.title, path: `/insights/${a.slug}` }] });
  return routes;
};

const organization = {
  "@type": "Organization",
  "@id": ids.org,
  name: site.name,
  legalName: site.legalName,
  url: SITE,
  logo: { "@type": "ImageObject", url: `${SITE}/brand/nextgen-icon.png` },
  email: site.email,
  telephone: "+27-83-786-6021",
  identifier: { "@type": "PropertyValue", propertyID: "CIPC registration number", value: site.registrationNumber },
  address: { "@type": "PostalAddress", streetAddress: site.streetAddress, addressLocality: site.city, addressRegion: site.region, addressCountry: "ZA" },
  areaServed: { "@type": "Country", name: "South Africa" },
  founder: { "@type": "Person", "@id": ids.founder, name: site.founder.name, url: urlOf("/founder") },
  knowsAbout: [
    "Artificial intelligence",
    "Custom software development",
    "Business process automation",
    "Computer vision",
    "AI agents",
    "Restaurant point of sale",
    "WhatsApp ordering",
    "Construction management software",
    "Industrial monitoring",
    "Fleet governance",
    "Property technology",
  ],
};

const website = { "@type": "WebSite", "@id": ids.website, url: `${SITE}/`, name: site.name, inLanguage: "en-ZA", publisher: { "@id": ids.org } };

const founder = {
  "@type": "Person",
  "@id": ids.founder,
  name: site.founder.name,
  url: urlOf("/founder"),
  jobTitle: "Founder",
  worksFor: { "@id": ids.org },
  sameAs: [site.founder.githubUrl],
  knowsAbout: [
    "Software engineering",
    "Enterprise software development",
    "Artificial intelligence",
    "Computer vision",
    "AI agents",
    "Business transformation",
    "Property technology",
    "Construction technology",
    "Industrial monitoring",
    "Autonomous systems research",
  ],
};

const genbridgeOrg = { "@type": "Organization", "@id": ids.genbridge, name: "GENBRIDGE (Pty) Ltd", alternateName: "GenBridge", url: platformUrls.genbridge, areaServed: "ZA" };

const faqEntity = (url: string, faqs: Faq[]) => ({
  "@type": "FAQPage",
  "@id": `${url}#faq`,
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

const isSoftware = (s: Solution) => s.verification !== "research" && !s.stageLabel;

const solutionEntity = (s: Solution, url: string) => {
  const category = solutionGroups.find((g) => g.slugs.includes(s.slug))?.title;
  if (!isSoftware(s)) {
    return {
      "@type": "Service",
      "@id": `${url}#service`,
      name: s.name,
      description: s.seoDescription,
      ...(category ? { category } : {}),
      provider: { "@id": ids.org },
      areaServed: "ZA",
      url,
    };
  }
  const partner = Boolean(s.platformOf);
  return {
    "@type": "SoftwareApplication",
    "@id": `${url}#software`,
    name: s.name,
    description: s.seoDescription,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    ...(category ? { applicationSubCategory: category } : {}),
    // Partner platforms are attributed to their operator, not to NextGen.
    publisher: { "@id": partner ? ids.genbridge : ids.org },
    ...(partner && s.platformOf?.productUrl ? { sameAs: [s.platformOf.productUrl] } : {}),
    url,
  };
};

/** The JSON-LD @graph for one route. */
export const buildGraph = (r: SeoRoute) => {
  const url = urlOf(r.path);
  const graph: Record<string, unknown>[] = [organization, website];
  const webpage: Record<string, unknown> = {
    "@type": r.kind === "faq" ? "FAQPage" : r.kind === "about" ? "AboutPage" : r.kind === "founder" ? "ProfilePage" : r.kind === "insights-index" ? "CollectionPage" : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: r.title,
    description: r.description,
    inLanguage: "en-ZA",
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.org },
  };
  if (r.crumbs) {
    webpage.breadcrumb = {
      "@type": "BreadcrumbList",
      itemListElement: [{ name: "Home", path: "/" }, ...r.crumbs].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: urlOf(c.path) })),
    };
  }

  if (r.kind === "founder" || r.kind === "about") {
    graph.push(founder);
    if (r.kind === "founder") webpage.mainEntity = { "@id": ids.founder };
  }
  if (r.kind === "genbridge") {
    graph.push(genbridgeOrg);
    webpage.about = { "@id": ids.genbridge };
  }
  if (r.kind === "faq") {
    webpage.mainEntity = generalFaqs.flatMap((g) => g.faqs).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }));
  }
  if (r.kind === "solution") {
    const s = solutions.find((x) => x.slug === r.slug)!;
    const entity = solutionEntity(s, url);
    graph.push(entity);
    if (s.platformOf) graph.push(genbridgeOrg);
    webpage.mainEntity = { "@id": entity["@id"] };
    if (s.faqs.length) graph.push(faqEntity(url, s.faqs));
  }
  if (r.kind === "service") {
    const s = services.find((x) => x.slug === r.slug)!;
    graph.push({ "@type": "Service", "@id": `${url}#service`, name: s.name, description: s.seoDescription, serviceType: s.shortName, provider: { "@id": ids.org }, areaServed: "ZA", url });
    webpage.mainEntity = { "@id": `${url}#service` };
    if (s.faqs.length) graph.push(faqEntity(url, s.faqs));
  }
  if (r.kind === "services-index") {
    graph.push({
      "@type": "OfferCatalog",
      "@id": `${url}#catalog`,
      name: "NextGen Intelligence professional services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", "@id": `${urlOf(`/services/${s.slug}`)}#service`, name: s.name, provider: { "@id": ids.org } },
      })),
    });
    webpage.mainEntity = { "@id": `${url}#catalog` };
  }
  if (r.kind === "article") {
    const a = articles.find((x) => x.slug === r.slug)!;
    graph.push({
      "@type": a.schemaType,
      "@id": `${url}#article`,
      headline: a.title,
      description: a.description,
      articleSection: a.category,
      datePublished: a.published,
      dateModified: a.updated,
      inLanguage: "en-ZA",
      author: { "@id": ids.org },
      publisher: { "@id": ids.org },
      mainEntityOfPage: { "@id": `${url}#webpage` },
      ...(a.sources.length ? { citation: a.sources.map((s) => s.url) } : {}),
    });
  }
  if (r.kind === "insights-index") {
    webpage.hasPart = articles.map((a) => ({ "@id": `${urlOf(`/insights/${a.slug}`)}#article` }));
  }
  graph.push(webpage);
  return { "@context": "https://schema.org", "@graph": graph };
};
