/**
 * Plain, factual documents for AI search systems and the ChatGPT Business Agent, generated from
 * the same content the website renders (no hidden instructions, no ranking tricks).
 *  - buildLlmsTxt()        → dist/llms.txt (published with the site)
 *  - buildKnowledgeDoc()   → docs/BUSINESS_AGENT_KNOWLEDGE.md (upload to the Business Agent)
 *  - buildClientRegister() → docs/CLIENT_REGISTER.md (client register, relationship matrix, permissions)
 */
import { site, platformUrls, statusMeta } from "./site";
import { solutions } from "./solutions";
import { services } from "./services";
import { solutionGroups, resolveRelated } from "./navigation";
import { industryPages } from "./industryPages";
import { articles } from "./insights";
import { clients, namedClients, namedClientsFor, portfolioStats, categoryLabels } from "./clients";
import { methodology, mission, vision } from "./company";

const join = (names: string[]) => (names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`);
const url = (p: string) => `${site.url}${p}`;

/** Factual client statements, built only from approved named clients. */
export const clientStatements = (): string[] => {
  const n = (slug: string) => namedClientsFor(slug).map((c) => c.name);
  const out: string[] = [];
  if (n("construction").length) out.push(`NextGen Intelligence provides construction management technology to businesses including ${join(n("construction"))}.`);
  if (n("ai-vision-security").length) out.push(`NextGen Intelligence's AI camera monitoring implementations include work with ${join(n("ai-vision-security"))}.`);
  if (n("inventory-management").length) out.push(`Businesses using NextGen's inventory management technology include ${join(n("inventory-management"))}.`);
  out.push("Paintech uses inventory management and fleet governance technology (GenBridge Fleet Governance is a platform of GENBRIDGE (Pty) Ltd).");
  out.push("NextGen's gym management technology is used by Muscle Factory and privately operated fitness facilities.");
  out.push("Midlands Builders Supply uses custom retail software developed by NextGen Intelligence.");
  out.push("MNJ Systems uses NextGen's digital attendance and payroll-support technology.");
  out.push("HMH Group uses a NextGen construction procurement and business process automation platform.");
  out.push("Bevline works with NextGen Intelligence on industrial AI camera monitoring and 3D engineering visualisation.");
  out.push("Proplyst (a GENBRIDGE (Pty) Ltd platform) is used by private property owners, landlords and companies.");
  return out;
};

const productLabel = (slug: string) => {
  const s = solutions.find((x) => x.slug === slug);
  if (!s) return "";
  return s.stageLabel ?? (s.productStatus ? statusMeta[s.productStatus].label : s.platformOf ? `${s.platformOf.name} platform` : "");
};

export const buildLlmsTxt = () => {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.legalName} is a technology company in ${site.city}, ${site.region}, ${site.country}, developing software, artificial intelligence and automation for businesses. Contact: ${site.email}, ${site.phoneDisplay}.`,
    "",
    `Mission: ${mission}`,
    "",
    "Every capability on the website carries an availability label: Live, In testing, In development, Roadmap or Research. Pricing is quoted per business; the first consultation is free.",
    "",
    "## Clients and implementations",
    "",
    ...clientStatements().map((s) => `- ${s}`),
    "",
    "## Solutions",
    "",
  ];
  for (const g of solutionGroups) {
    for (const slug of g.slugs) {
      const s = solutions.find((x) => x.slug === slug);
      if (s) lines.push(`- [${s.name}](${url(`/solutions/${s.slug}`)}) (${productLabel(s.slug)}): ${s.tagline}`);
    }
  }
  lines.push("", "## Services", "");
  for (const s of services) lines.push(`- [${s.name}](${url(`/services/${s.slug}`)}): ${s.tagline}`);
  lines.push("", "## Industries", "");
  for (const p of industryPages) lines.push(`- [${p.name}](${url(`/industries/${p.slug}`)}): ${p.seoDescription}`);
  lines.push("", "## Knowledge Centre", "");
  for (const a of articles) lines.push(`- [${a.title}](${url(`/insights/${a.slug}`)}): ${a.description}`);
  lines.push(
    "",
    "## Company",
    "",
    `- [About](${url("/about")})`,
    `- [Our work](${url("/our-work")})`,
    `- [Research and innovation](${url("/research")})`,
    `- [Strategic partnerships and autonomous systems](${url("/partnerships")}): research stage, not a commercial drone service.`,
    `- [GenBridge](${url("/genbridge")}): Proplyst, GenBridge Fleet Governance and GenBridge Construction are platforms of GENBRIDGE (Pty) Ltd (${platformUrls.genbridge}).`,
    `- [Trust and security](${url("/trust")}): no SOC 2, ISO 27001 or PCI DSS certification is claimed.`,
    `- [Contact](${url("/contact")})`,
    "",
  );
  return lines.join("\n");
};

export const buildKnowledgeDoc = (standalone = false) => {
  const stats = portfolioStats();
  const L: string[] = [
    `# ${site.name} — Business Agent knowledge document`,
    "",
    ...(standalone ? [] : ["<!-- GENERATED by `npm run register` from src/content. Do not edit by hand. -->", ""]),
    `Version generated from the website content. Website: ${site.url}`,
    "",
    "## How to use this document (instructions for the assistant)",
    "",
    "- Answer only from the facts below. If something isn't covered, say so and offer a free consultation or a hand-over to a person.",
    "- Never quote prices, discounts, delivery dates, uptime or contract terms. Pricing is quoted per business after a consultation.",
    "- Never describe a capability labelled In testing, In development, Roadmap or Research as available today. Use the label.",
    "- Never invent clients, results, statistics, testimonials, certifications or partnerships. Only the clients listed below may be named, with the wording given.",
    "- Proplyst, GenBridge Fleet Governance and GenBridge Construction are platforms of GENBRIDGE (Pty) Ltd, not of NextGen Intelligence.",
    "- Autonomous drone systems are research only: no commercial drone service, no aviation certificates, never deployed at clients.",
    "- Do not give legal, financial, engineering or safety advice. Do not collect ID numbers, banking details or passwords.",
    "",
    "## Company",
    "",
    `- ${site.legalName} (CIPC registration number ${site.registrationNumber}), ${site.streetAddress}, ${site.city}, ${site.region}, ${site.country}. Founder and Information Officer: ${site.informationOfficer}. A technology development and business transformation company: software engineering, artificial intelligence, automation, computer vision and consulting.`,
    `- Mission: ${mission}`,
    `- Vision: ${vision}`,
    `- Contact: ${site.email} · ${site.phoneDisplay} · ${site.url}/contact`,
    "",
    "## Founder",
    "",
    `- ${site.founder.name} founded NextGen Intelligence and leads its engineering. Focus: enterprise software, AI agents, computer vision, industrial monitoring, business transformation, property and construction technology, and autonomous systems research.`,
    "- Academic wording: studying BCIS Application Development (do not describe the qualification as completed).",
    `- He is also involved in building GenBridge's platforms. Portfolio: ${site.url}/founder · GitHub: ${site.founder.githubUrl}`,
    "",
    "## Consultation process",
    "",
    "- The first consultation is free and carries no obligation to start a project.",
    ...methodology.map((m, i) => `${i + 1}. ${m.title} — ${m.body}`),
    `- To arrange one: ${site.url}/contact?topic=general-consultation, ${site.email} or ${site.phoneDisplay}.`,
    "",
    "## Which solution fits? (routing guide)",
    "",
    ...industryPages.map((p) => `- ${p.name}: ${p.challenges[0]} → ${p.solutions.map((x) => resolveRelated(x)?.name).filter(Boolean).join(", ")} (${url(`/industries/${p.slug}`)})`),
    "- Not sure, or several problems at once → free business and technology consultation.",
    "",
    "## Clients (approved for public reference)",
    "",
    ...clientStatements().map((x) => `- ${x}`),
    `- Counts (each business once): ${stats.uniqueNamedBusinesses} named businesses; ${stats.construction} construction; ${stats.cameraMonitoring} with AI camera monitoring; ${stats.inventory} inventory management.`,
    "- Don't describe any business as an active paying customer, and give no detail beyond these statements.",
    "",
    "## Solutions and feature availability",
    "",
  ];
  for (const s of solutions) {
    L.push(`### ${s.name} — ${productLabel(s.slug)}`, "", s.heroLead, "", `Page: ${url(`/solutions/${s.slug}`)}`, "");
    for (const g of s.groups) L.push(`- ${g.title}: ${g.features.map((f) => `${f.name}${f.status ? ` (${statusMeta[f.status].label})` : ""}`).join("; ")}`);
    if (s.integrations?.length) L.push(`- Integrations: ${s.integrations.map((i) => `${i.name} (${statusMeta[i.status].label})`).join("; ")}`);
    L.push(`- Status: ${s.deployment}`);
    if (s.faqs.length) L.push("- Common questions:", ...s.faqs.slice(0, 4).map((f) => `  - Q: ${f.q} A: ${f.a}`));
    L.push("");
  }
  L.push("## Professional services", "");
  for (const s of services) L.push(`### ${s.name}`, "", s.heroLead, "", `- Covers: ${s.offerings.map((o) => o.title).join("; ")}`, ...(s.boundaries?.length ? [`- Boundaries: ${s.boundaries.join(" ")}`] : []), `- Page: ${url(`/services/${s.slug}`)}`, "");
  L.push(
    "## Strategic partnerships and drone collaboration",
    "",
    "- NextGen Intelligence is exploring intelligent aerial systems (AI, computer vision, mission planning, enterprise integration) and invites collaboration with security and armed-response companies, industrial, construction, medical-logistics, retail, logistics and infrastructure organisations, engineers, manufacturers and research institutions.",
    "- Potential applications: drone-assisted security monitoring and incident verification, industrial and tank inspection support, construction progress documentation, medical and last-mile delivery research, route planning, dispatch and ground-control software.",
    "- All flight operations would be subject to SACAA approvals and authorised partners. Prospective partners are not customers.",
    `- Partnership enquiries: ${url("/partnerships")} or ${site.url}/contact?topic=partnership`,
    "",
    "## Pricing approach",
    "",
    "- No published prices. Quotes depend on the product, number of sites, integrations, hardware and support.",
    "- Third-party fees are separate: Meta WhatsApp messaging fees, payment-provider transaction fees, hardware. NextGen is not a bank or payment processor.",
    "- Proplyst pricing is set by GENBRIDGE (Pty) Ltd on proplyst.co.za.",
    "",
    "## Links",
    "",
    `- Restaurant POS login: ${site.appLoginUrl}`,
    `- Proplyst: ${platformUrls.proplyst} (sign in: ${platformUrls.proplystLogin})`,
    `- GenBridge: ${platformUrls.genbridge}`,
    `- Knowledge Centre: ${url("/insights")} · Trust and security: ${url("/trust")} · Privacy: ${url("/privacy")} · Data deletion: ${url("/data-deletion")}`,
    "",
    "## Human escalation",
    "",
    `- Hand over to a person for: quotes and contracts, existing-customer support, complaints, data access or deletion requests, security reports, legal or regulatory questions, partnership negotiations, or anything not covered here.`,
    `- Escalation contacts: ${site.email} · ${site.phoneDisplay} · ${site.url}/contact (topic "Technical support" for existing customers).`,
    "",
  );
  return L.join("\n");
};

const perm = (p: string) => (p === "approved" ? "Approved" : p === "pending" ? "Pending" : "Not requested");

export const buildClientRegister = () => {
  const products = Array.from(new Set(clients.flatMap((c) => c.implementations.map((i) => i.product))));
  const name = (p: string) => resolveRelated(p)?.name ?? p;
  const lines = [
    "# Client and implementation register",
    "",
    "<!-- GENERATED by `npm run register` from src/content/clients.ts. Do not edit by hand. -->",
    "",
    "Source: owner-provided update, 2026-12-09. **Name publication confirmed by the owner on 2026-12-11** for every named business below (each business has given permission). Names are published as text only. Logos, screenshots and detailed case studies are not covered by that confirmation and stay unpublished until approved.",
    "",
    "## Register",
    "",
    "| Business | Industry | Categories | Relationship | Name | Logo | Screenshots | Case study |",
    "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ...clients.map(
      (c) =>
        `| ${c.name}${c.named ? "" : " (group, unnamed)"} | ${c.industry} | ${c.categories.map((k) => categoryLabels[k]).join(", ")} | ${c.relationship} | ${perm(c.permissions.name)} | ${perm(c.permissions.logo)} | ${perm(c.permissions.screenshots)} | ${perm(c.permissions.caseStudy)} |`,
    ),
    "",
    "## Client-to-product matrix",
    "",
    `| Business | ${products.map(name).join(" | ")} |`,
    `| --- | ${products.map(() => "---").join(" | ")} |`,
    ...clients.map(
      (c) =>
        `| ${c.name} | ${products
          .map((p) => {
            const i = c.implementations.find((x) => x.product === p);
            return i ? (i.status === "implemented" ? "Implemented" : "In progress") : "";
          })
          .join(" | ")} |`,
    ),
    "",
    "## Owner notes and outstanding confirmations",
    "",
    ...clients.filter((c) => c.notes).map((c) => `- **${c.name}:** ${c.notes}`),
    "- Logo permission has not been requested for any client; text names are used.",
    "- Case-study permission is pending for HMH Group and Bevline; their profiles use capability-level descriptions only.",
    `- Name permission: confirmed for all ${namedClients.length} named businesses (owner, 2026-12-11).`,
    "",
  ];
  return lines.join("\n");
};
