/**
 * Writes docs/legal/LEGAL_POLICIES_FOR_APPROVAL.md — all six draft policies in one document, generated
 * from src/content/legal (exactly what the website would publish), with the old live policies compared
 * and the insertion points for the three missing company facts marked. Run: npm run legal:review
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { legalDocs } from "../../src/content/legal";
import type { LegalBlock } from "../../src/content/types";

const insertions: Record<string, { section: string; text: string }[]> = {
  "/terms": [
    { section: "company-information-and-definitions", text: "Insert after the first sentence: \"Registration number: [CIPC NUMBER]. Registered/physical address: [ADDRESS].\"" },
    { section: "contact-information", text: "Add to the contact list: \"Registration number: [CIPC NUMBER]\" and \"Physical address: [ADDRESS]\" (replacing or following \"Durban, KwaZulu-Natal, South Africa\")." },
  ],
  "/privacy": [
    { section: "who-we-are", text: "Insert after the first sentence: \"Registration number: [CIPC NUMBER]. Physical address: [ADDRESS].\"" },
    { section: "privacy-enquiries", text: "Add: \"Information Officer: [NAME], [EMAIL / PHONE]\" (and the Deputy Information Officer if one is appointed)." },
  ],
  "/data-deletion": [{ section: "contact", text: "Add: \"Information Officer: [NAME], [EMAIL]\" as the person deletion requests are escalated to." }],
};

const previous: Record<string, { old: string; changes: string[] }> = {
  "/terms": {
    old: "Old /terms.html (1 March 2025): 1 Agreement to Terms · 2 Description of Service · 3 Account Registration and Security · 4 Acceptable Use · 5 WhatsApp Messaging Compliance · 6 Subscription and Billing · 7 Data Ownership and Responsibility · 8 Intellectual Property · 9 Service Availability and Support · 10 Limitation of Liability · 11 Suspension and Termination · 12 Indemnification · 13 Governing Law and Dispute Resolution · 14 Changes to These Terms · 15 Contact",
    changes: [
      "Scope widened from restaurant POS and WhatsApp only to website use, SaaS, custom development, consulting, third-party services and product-specific agreements; a signed agreement prevails over these general terms.",
      "Proplyst, GenBridge Fleet Governance and GenBridge Construction are stated to be GENBRIDGE (Pty) Ltd platforms with their own terms.",
      "Specific commercial figures from the old terms (liability cap of 3 months' fees, 30-day notice, 14-day suspension, 5-day acknowledgement) are no longer stated; the terms defer to the customer's order form or service agreement.",
      "The old exclusive KwaZulu-Natal court clause was removed; governing law is South African law, forum to be confirmed by a legal professional.",
      "New sections on AI-generated outputs, third-party integrations, WhatsApp Business Platform use, payment processing (NextGen is not a payment processor), data export and statutory consumer rights (CPA/ECTA).",
    ],
  },
  "/privacy": {
    old: "Old /privacy.html (1 March 2025): 1 Introduction · 2 Information We Collect · 3 How We Use Your Information · 4 WhatsApp Data and Meta Compliance · 5 Data Storage and Security · 6 Data Sharing · 7 Data Retention · 8 Your Rights · 9 Cookies · 10 Children's Privacy · 11 Changes to This Policy · 12 Contact Us",
    changes: [
      "Split into Part A (this website — NextGen is the responsible party) and Part B (software platforms — NextGen generally processes information on behalf of the business customer).",
      "Adds special personal information and biometrics, camera footage, fleet location and utility data (only where a deployment processes it), AI processing, cross-border transfers, security incidents, direct marketing and the Information Regulator's details.",
      "Unverified specifics from the old policy are no longer stated: bcrypt hashing, HMAC webhook verification, Stripe billing, a single WhatsApp Business Account, encryption at rest, 12-month retention after closure and a 30-day deletion deadline (owner to confirm any that should return).",
      "Website section reflects the actual site: no analytics or advertising cookies, self-hosted fonts, contact enquiries by email.",
    ],
  },
  "/data-deletion": {
    old: "Old /data-deletion.html: Your Right to Data Deletion · For WhatsApp End Customers · For Business Operators and Staff · Processing Timeline · Meta / Facebook Data Deletion Callback · Contact",
    changes: [
      "The statement that a Meta data-deletion callback is supported is removed (no callback exists in this website repository; whether one exists elsewhere must be confirmed in the Meta App Dashboard).",
      "Keeps step-by-step email requests; adds a clear distinction between opting out of messages (reply STOP) and deleting personal information, and what may be retained for legal reasons.",
      "Fixed processing timelines replaced by \"within a reasonable period and in any event within the time required by law\" (owner may restore specific timelines).",
    ],
  },
  "/cookies": { old: "No previous Cookie Policy (the old Privacy Policy had a short Cookies section).", changes: ["New policy describing the cookies and storage the website actually uses."] },
  "/acceptable-use": { old: "No previous Acceptable Use Policy (the old Terms had a short Acceptable Use section).", changes: ["New standalone policy covering software, messaging and AI services."] },
  "/responsible-ai": { old: "No previous Responsible AI Policy.", changes: ["New policy: human oversight, accuracy, data use, prohibited uses and escalation. No certification or training-data guarantees."] },
};

const md = (s: string) => s; // inline [text](url) links are already Markdown
const blockMd = (b: LegalBlock) => {
  if ("p" in b) return md(b.p);
  if ("h3" in b) return `#### ${md(b.h3)}`;
  if ("ul" in b) return b.ul.map((x) => `- ${md(x)}`).join("\n");
  if ("ol" in b) return b.ol.map((x, i) => `${i + 1}. ${md(x)}`).join("\n");
  return `> ${b.title ? `**${b.title}** ` : ""}${md(b.callout)}`;
};

const L: string[] = [
  "# NextGen Intelligence — website policies for owner approval",
  "",
  "<!-- GENERATED by `npm run legal:review` from src/content/legal. This is exactly the text the website will publish. -->",
  "",
  `Prepared ${new Date().toISOString().slice(0, 10)}. All six policies are **drafts** (\`approval: "draft"\`). Production builds refuse to run until each is approved. Company information already on file and reused: NextGen Intelligence (Pty) Ltd · Durban, KwaZulu-Natal, South Africa · info@nextgenintelligence.co.za · +27 83 786 6021.`,
  "",
  "## What is needed before approval",
  "",
  "Three facts do not exist anywhere in the current site, the old policies or the project documents, so they have **not** been filled in:",
  "",
  "1. **CIPC registration number** — Electronic Communications and Transactions Act s 43.",
  "2. **Physical address for legal notices** — ECTA s 43 (will be published).",
  "3. **Information Officer** name and contact — POPIA (registered with the Information Regulator).",
  "",
  "Also: confirm in the Meta App Dashboard whether a data-deletion *instructions URL* or a *callback URL* is configured. Items recommended for a legal professional are listed in `docs/LEGAL_REVIEW.md` §2.",
  "",
  "Insertion points are marked below as ⟦INSERT …⟧ (markers appear only in this review document, never on the website).",
  "",
  "**To approve:** reply with approval per policy (or with changes). We then insert the three facts, set `approval: \"approved\"`, record the approval in `docs/LEGAL_REVIEW.md`, and the production safeguard lifts for approved documents only.",
  "",
  "## Contents",
  "",
  ...legalDocs.map((d, i) => `${i + 1}. [${d.title}](#${d.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}) — \`${d.path}\`, version ${d.version}`),
  "",
];

for (const d of legalDocs) {
  const prev = previous[d.path];
  L.push("---", "", `## ${d.title}`, "", `\`${d.path}\` · version ${d.version} · effective ${d.effectiveDate} · status: **${d.approval}**`, "", `_${d.summary}_`, "");
  if (prev) {
    L.push("### Compared with the previous policy", "", prev.old, "", "Material changes:", "", ...prev.changes.map((c) => `- ${c}`), "");
  }
  L.push("### Full text", "");
  for (const s of d.sections) {
    L.push(`#### ${s.heading}`, "");
    for (const b of s.blocks) L.push(blockMd(b), "");
    for (const ins of insertions[d.path] ?? []) if (ins.section === s.id) L.push(`> ⟦INSERT — missing company fact⟧ ${ins.text}`, "");
  }
}

mkdirSync("docs/legal", { recursive: true });
writeFileSync("docs/legal/LEGAL_POLICIES_FOR_APPROVAL.md", L.join("\n"));
const missing = Object.entries(insertions).flatMap(([p, list]) => list.filter((i) => !legalDocs.find((d) => d.path === p)?.sections.some((s) => s.id === i.section)));
console.log(`legal review: wrote docs/legal/LEGAL_POLICIES_FOR_APPROVAL.md (${legalDocs.length} policies)${missing.length ? `; WARNING unmatched insertion sections: ${missing.length}` : ""}`);
