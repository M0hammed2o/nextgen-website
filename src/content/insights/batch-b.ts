import type { Article, ArticleSource } from "../types";

const ACCESSED = "2026-12-10";

const POPIA_DEFINITIONS: ArticleSource = {
  title: "Protection of Personal Information Act 4 of 2013, section 1: Definitions",
  publisher: "POPIA (popia.co.za)",
  url: "https://popia.co.za/section-1-definitions/",
  accessed: ACCESSED,
};
const POPIA_S19: ArticleSource = {
  title: "Protection of Personal Information Act 4 of 2013, section 19: Security measures on integrity and confidentiality of personal information",
  publisher: "POPIA (popia.co.za)",
  url: "https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/",
  accessed: ACCESSED,
};
const SARS_TAX_INVOICES: ArticleSource = {
  title: "Tax Invoices",
  publisher: "South African Revenue Service (SARS)",
  url: "https://www.sars.gov.za/businesses-and-employers/government/tax-invoices/",
  accessed: ACCESSED,
};
const SARS_RECORD_KEEPING: ArticleSource = {
  title: "Record keeping",
  publisher: "South African Revenue Service (SARS)",
  url: "https://www.sars.gov.za/client-segments/record-keeping/",
  accessed: ACCESSED,
};
const PROPLYST_SITE: ArticleSource = {
  title: "Proplyst: property management for South African landlords, trusts and agencies",
  publisher: "Proplyst (GENBRIDGE (Pty) Ltd)",
  url: "https://proplyst.co.za",
  accessed: ACCESSED,
};
const WHATSAPP_OPT_IN: ArticleSource = {
  title: "Get opt-in for WhatsApp",
  publisher: "Meta for Developers",
  url: "https://developers.facebook.com/docs/whatsapp/overview/getting-opt-in",
  accessed: ACCESSED,
};
const LORAWAN: ArticleSource = {
  title: "What is LoRaWAN?",
  publisher: "LoRa Alliance",
  url: "https://lora-alliance.org/about-lorawan/",
  accessed: ACCESSED,
};

export const propertyArticles: Article[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "ai-property-management",
    title: "How artificial intelligence can improve property management",
    description:
      "Where AI genuinely helps landlords and managing agents — document extraction, maintenance triage, communication and arrears visibility — and where it must not decide.",
    summary:
      "Artificial intelligence is useful in property management when it removes repetitive reading, sorting and chasing. It is not useful when it is allowed to make decisions about people's money, leases or personal information without a person checking the result.",
    category: "Property",
    published: "2026-12-10",
    updated: "2026-12-10",
    readingMinutes: 4,
    author: "NextGen Intelligence",
    schemaType: "Article",
    related: ["proplyst", "smart-utility-metering", "ai-agents"],
    sections: [
      {
        id: "where-time-goes",
        heading: "Where the time actually goes",
        blocks: [
          {
            p: "Most of the work in managing a residential or small commercial portfolio is not difficult, but it is constant. Bills and statements arrive and must be captured. Leases must be read for dates, amounts and escalation terms. Tenants report faults by phone, email and WhatsApp, often without the details a contractor needs. Someone has to notice which accounts are falling behind and follow up before the position becomes hard to recover.",
          },
          {
            p: "These tasks share a pattern: information arrives in an unstructured form and has to be turned into a structured record before anyone can act on it. That conversion step is where artificial intelligence can help, provided its output is treated as a proposal rather than a fact.",
          },
        ],
      },
      {
        id: "document-extraction",
        heading: "Document extraction with human review",
        blocks: [
          {
            p: "Optical character recognition (OCR), combined with a model that understands the layout of a document, can read a municipal bill, a bank statement or a lease and pull out the figures that matter: account numbers, periods, amounts, dates. The value is not that the machine is always right. It is that a person reviews a short list of extracted values instead of retyping a whole document.",
          },
          {
            p: "[Proplyst](https://proplyst.co.za), a property management platform of GENBRIDGE (Pty) Ltd used by private individuals and companies, publishes this approach on its own website: uploaded bills, statements and leases are read by OCR, and the extracted numbers are described as \"reviewed, never blindly trusted\". That is the correct design principle for any extraction tool.",
          },
          {
            ul: [
              "Show the extracted value next to the place in the document it came from, so the reviewer can check it quickly.",
              "Never post an extracted amount to a ledger or invoice until a person has confirmed it.",
              "Flag low-confidence fields, missing pages and totals that do not add up, instead of guessing.",
              "Keep the original document, so any figure can be traced back later.",
            ],
          },
        ],
      },
      {
        id: "maintenance-and-communication",
        heading: "Maintenance triage and communication",
        blocks: [
          {
            p: "A maintenance request written in a tenant's own words can be classified by a language model: a burst geyser, a blocked drain, a broken gate motor, a cosmetic issue. Classification helps an administrator see urgent faults first and route each job to the right contractor. It can also prompt the tenant for what is missing — the unit number, a photograph, whether water is still running — before the request reaches a person.",
          },
          {
            p: "Priority remains a human decision. A model can suggest that a message describes a safety risk; it should never be the only thing standing between a dangerous fault and a response. Emergencies need a clear manual route that does not depend on software interpreting a message correctly.",
          },
          {
            p: "The same approach applies to routine questions. Drafting a reply about a payment date or an inspection appointment saves time, but any message that commits the landlord to something — a deposit refund, a rent concession, a lease change — should be written or approved by a person.",
          },
        ],
      },
      {
        id: "arrears-visibility",
        heading: "Arrears visibility, not automated decisions",
        blocks: [
          {
            p: "Where rent schedules, invoices and bank reconciliation already live in one system, software can show which tenants are behind, by how long, and how the position has changed. Highlighting a pattern — a tenant who has paid late three months running — helps an administrator have an earlier, calmer conversation.",
          },
          {
            p: "What AI should not do is decide consequences. Late-payment letters, payment arrangements and any step towards terminating a lease carry legal weight and depend on the lease and the circumstances. Those remain decisions for the landlord or managing agent, with legal advice where needed.",
          },
        ],
      },
      {
        id: "popia",
        heading: "Tenant data and POPIA",
        blocks: [
          {
            p: "Property files hold a great deal of personal information: names, contact details, bank details, employment information and copies of identity documents. Under the Protection of Personal Information Act 4 of 2013 (POPIA), \"personal information\" expressly includes \"any identifying number\", which covers an identity number ([POPIA section 1](https://popia.co.za/section-1-definitions/)).",
          },
          {
            p: "Section 19 requires a responsible party to \"secure the integrity and confidentiality of personal information in its possession or under its control\" through appropriate technical and organisational measures ([POPIA section 19](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/)). Sending tenant documents to an AI service does not move that responsibility elsewhere. A provider that processes information on your behalf is an \"operator\" under the Act, and the relationship should be governed by a written agreement.",
          },
          {
            ul: [
              "Know where documents are stored and processed, and by whom.",
              "Restrict access to identity documents and bank details to the people who need them.",
              "Do not use tenant documents to train general-purpose models without a lawful basis.",
              "Keep an audit trail of who viewed, extracted or changed a record.",
            ],
          },
        ],
      },
      {
        id: "limits",
        heading: "The limits worth stating plainly",
        blocks: [
          {
            ul: [
              "Extraction can misread poor scans, handwriting and unusual layouts. Review is not optional.",
              "Language models can produce confident, wrong answers. They must answer from the system's records, not from general knowledge.",
              "AI does not replace legal advice on leases, deposits or evictions.",
              "Automation built on inconsistent records produces inconsistent results. Clean data comes first.",
            ],
          },
          {
            callout:
              "Some Proplyst capabilities discussed on this site, including an AI WhatsApp tenant agent, automated meter collection and consumption alerts, are labelled Roadmap. They are planned or designable, not available today. Confirm current features with Proplyst.",
            title: "Status",
          },
        ],
      },
      {
        id: "next-steps",
        heading: "Further reading",
        blocks: [
          {
            p: "See [Proplyst](/solutions/proplyst) for the platform's published capabilities, [smart utility metering](/solutions/smart-utility-metering) for the metering roadmap, and [AI agents](/solutions/ai-agents) for how NextGen Intelligence designs agents that act only within authorised limits.",
          },
        ],
      },
    ],
    sources: [PROPLYST_SITE, POPIA_DEFINITIONS, POPIA_S19],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "whatsapp-ai-agents-tenant-administration",
    title: "AI WhatsApp agents for tenant administration",
    description:
      "How an AI WhatsApp agent for tenants should be designed: verification before balances, authorised records only, human escalation and WhatsApp opt-in rules.",
    summary:
      "Tenants already use WhatsApp to contact landlords and managing agents. An AI agent can turn those messages into structured requests and answer routine questions — but only if it verifies who it is talking to, answers from real records and leaves decisions to people.",
    category: "Property",
    published: "2026-12-10",
    updated: "2026-12-10",
    readingMinutes: 4,
    author: "NextGen Intelligence",
    schemaType: "TechArticle",
    related: ["proplyst", "ai-agents"],
    sections: [
      {
        id: "status",
        heading: "Status first",
        blocks: [
          {
            callout:
              "The AI WhatsApp tenant agent for Proplyst is labelled Roadmap on this site. This article describes how such an agent is designed. It is not a description of a feature available today. Proplyst currently publishes a shared-number WhatsApp channel alongside email notifications.",
            title: "Roadmap",
          },
          {
            p: "[Proplyst](https://proplyst.co.za) is a property management platform of GENBRIDGE (Pty) Ltd. The design below is the standard NextGen Intelligence applies to any agent that handles personal or financial information.",
          },
        ],
      },
      {
        id: "workflow",
        heading: "The workflow, step by step",
        blocks: [
          {
            ol: [
              "The tenant sends a message, for example \"What do I owe this month?\" or \"The kitchen tap is leaking\".",
              "The agent identifies the sender. A known phone number is a starting point, not proof of identity.",
              "The agent classifies the request: a balance or statement query, a maintenance issue, a meter reading, or a general question.",
              "For information requests, the agent retrieves only records the verified tenant is authorised to see. For maintenance, it creates a request and asks for missing details or photographs.",
              "The responsible administrator is notified, with the conversation attached.",
              "The tenant receives updates as the request progresses.",
              "Every exchange and action is recorded against the tenant and the property.",
            ],
          },
        ],
      },
      {
        id: "authentication",
        heading: "Authentication before balances",
        blocks: [
          {
            p: "Phones are shared, lost and handed down. A message from a number on file may not come from the tenant. Before disclosing a balance, a statement or lease details, the agent should complete a verification step proportionate to the information — for example a one-time code, or confirmation of details only the tenant should know, with limits on failed attempts.",
          },
          {
            p: "Under the Protection of Personal Information Act 4 of 2013, a responsible party must secure the integrity and confidentiality of personal information through appropriate technical and organisational measures ([POPIA section 19](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/)). Verifying identity before disclosure is one of those measures.",
          },
        ],
      },
      {
        id: "rules",
        heading: "Rules the agent must never break",
        blocks: [
          {
            ul: [
              "Never disclose another tenant's information, including whether a particular person lives in a unit. Queries are scoped to the verified tenant's own lease.",
              "Never fabricate a balance, a date or a payment. If the record cannot be retrieved, the agent says so and hands over to a person.",
              "Never approve a financial or lease decision: payment arrangements, deposit refunds, rent concessions, lease renewals or terminations belong to the landlord or managing agent.",
              "Never give legal advice. Questions about rights and disputes go to a person.",
              "Answer from the platform's records, not from the model's general knowledge.",
            ],
          },
          {
            p: "These rules are enforced in the system design, not only in instructions to the model. The agent's tools should only be able to fetch the verified tenant's records, so that a cleverly worded message cannot reach anyone else's data.",
          },
        ],
      },
      {
        id: "escalation",
        heading: "Escalation to a person",
        blocks: [
          {
            p: "A good agent knows when to stop. Escalation should happen when the tenant asks for a person, when the matter is disputed or emotional, when a fault may be an emergency, when verification fails, or when the agent is unsure what is being asked. The administrator receives the full conversation so the tenant does not have to repeat themselves, and the tenant is told that a person will respond.",
          },
          {
            p: "Emergencies such as gas leaks, electrical hazards or flooding need a published emergency number that does not depend on the agent.",
          },
          {
            p: "Escalation should also work in reverse. When an administrator takes over, the agent stops replying in that conversation, so the tenant is never answered by two voices at once. When the administrator resolves the matter, the outcome is recorded against the request, and the agent can confirm it to the tenant in the same thread.",
          },
        ],
      },
      {
        id: "records",
        heading: "What gets recorded, and why it matters",
        blocks: [
          {
            p: "WhatsApp conversations are easy to lose: they sit on one person's phone, they are deleted when a staff member leaves, and they are hard to search. An agent connected to the property management platform changes that. Each request becomes a record with a type, a status, the tenant and unit it relates to, the attached photographs and the full message history.",
          },
          {
            ul: [
              "Administrators see open requests in one place rather than across several phones.",
              "Owners and managing agents can see how long requests take to resolve.",
              "Disputes about what was reported, and when, can be answered from the record.",
              "Records are subject to the same access controls and retention rules as the rest of the tenant file.",
            ],
          },
          {
            p: "Recording does not mean keeping everything forever. Messages should be kept for as long as there is a legitimate purpose, and tenants should be told in the privacy notice that their WhatsApp conversations with the managing agent are recorded.",
          },
        ],
      },
      {
        id: "whatsapp-rules",
        heading: "WhatsApp Business Platform opt-in",
        blocks: [
          {
            p: "Meta's guidance for the WhatsApp Business Platform requires a business to have a person's phone number and their opt-in permission before messaging them. The opt-in must clearly state that the person agrees to receive messages, must name the business, and must comply with applicable law; it can be collected through a website, a form, SMS or another channel ([Meta: Get opt-in for WhatsApp](https://developers.facebook.com/docs/whatsapp/overview/getting-opt-in)).",
          },
          {
            ul: [
              "Collect opt-in at lease signing or onboarding and record when and how it was given.",
              "Explain how a tenant can opt out, and honour it.",
              "Keep message categories separate, so maintenance updates are not mixed with marketing.",
            ],
          },
        ],
      },
      {
        id: "next-steps",
        heading: "Further reading",
        blocks: [
          {
            p: "See [Proplyst](/solutions/proplyst) for published capabilities and roadmap items, and [AI agents](/solutions/ai-agents) for how NextGen Intelligence builds agents with verification, scoped tools and human escalation.",
          },
        ],
      },
    ],
    sources: [WHATSAPP_OPT_IN, POPIA_S19, PROPLYST_SITE],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "smart-water-metering-residential-developments",
    title: "Smart water metering for residential developments",
    description:
      "Main and unit meters, LoRaWAN basics, connectivity monitoring, and why the gap between them is estimated communal or unaccounted-for usage — not a confirmed leak.",
    summary:
      "Smart water meters can replace manual readings in sectional title schemes, estates and multi-unit rentals. The value depends on reliable connectivity, honest treatment of the difference between the main meter and the unit meters, and careful billing practice.",
    category: "Property",
    published: "2026-12-10",
    updated: "2026-12-10",
    readingMinutes: 4,
    author: "NextGen Intelligence",
    schemaType: "TechArticle",
    related: ["smart-utility-metering", "proplyst"],
    sections: [
      {
        id: "meters",
        heading: "Main meters and unit meters",
        blocks: [
          {
            p: "In most residential developments the municipality bills the development through one or more bulk (main) meters. Behind them, individual unit meters — sometimes called sub-meters — measure each unit's consumption so the cost can be recovered fairly. Common areas such as gardens, pools and clubhouses may or may not have their own meters.",
          },
          {
            p: "Traditionally someone reads each unit meter by hand once a month. Readings are missed, misread or estimated, and disputes follow. Smart meters send readings automatically, so readings are taken at the same time across the development and the history is kept.",
          },
        ],
      },
      {
        id: "lorawan",
        heading: "LoRaWAN in plain terms",
        blocks: [
          {
            p: "Many smart water meters communicate over LoRaWAN, a low-power, wide-area networking specification published by the LoRa Alliance for battery-powered devices on unlicensed radio bands ([LoRa Alliance](https://lora-alliance.org/about-lorawan/)).",
          },
          {
            ul: [
              "End devices (the meters) send small messages by radio to one or more gateways.",
              "Gateways forward those messages over an ordinary IP connection to a network server, in what the LoRa Alliance describes as a star-of-stars topology.",
              "An application server turns the messages into readings that billing or management software can use.",
              "Communication is bi-directional, which allows configuration changes and firmware updates.",
            ],
          },
          {
            p: "Range and battery life depend heavily on the site. Concrete, basements, meter boxes below ground and how often a meter transmits all affect both. Vendor figures are best-case; a radio survey of the actual development is the honest way to plan gateway positions.",
          },
        ],
      },
      {
        id: "monitoring",
        heading: "Monitoring batteries and connectivity",
        blocks: [
          {
            p: "A smart meter that has silently stopped reporting is worse than a manual reading, because nobody notices. The system should treat the health of the network as part of the data:",
          },
          {
            ul: [
              "Flag meters that have not reported within their expected interval.",
              "Track battery status where the meter reports it, and plan replacements before failure.",
              "Monitor gateway uptime and backhaul (fibre, LTE or Wi-Fi) connections.",
              "Mark readings as actual, estimated or missing so billing never treats a gap as zero consumption.",
            ],
          },
        ],
      },
      {
        id: "residual",
        heading: "The residual is an estimate, not a diagnosis",
        blocks: [
          {
            p: "Subtracting the sum of unit readings from the main meter reading gives a residual. It is tempting to call this the leak figure. It is not. The residual is estimated communal or unaccounted-for usage, and it includes several things at once:",
          },
          {
            ul: [
              "Legitimate communal use: irrigation, pools, cleaning, staff facilities.",
              "Timing differences when the main and unit meters are not read at the same moment.",
              "Meter accuracy tolerances, which add up across many units.",
              "Missing or faulty unit readings.",
              "Leaks on the development's side of the main meter, and unmetered connections.",
            ],
          },
          {
            callout:
              "A rising residual or an unusual night-time flow is a reason to investigate, not a confirmed leak. Only a physical inspection confirms a leak. Alerts should be worded accordingly.",
            title: "Treat alerts as prompts",
          },
        ],
      },
      {
        id: "billing",
        heading: "Billing considerations",
        blocks: [
          {
            ul: [
              "Recover costs according to the scheme's rules, the lease and municipal tariffs. Confirm the basis with the body corporate or owner and, where needed, a legal adviser.",
              "Show tenants or owners their own readings, the period and the tariff applied, so charges can be checked.",
              "Decide in advance how communal usage and the residual are allocated, and apply the rule consistently.",
              "Reconcile the total recovered against the municipal account each period, and investigate differences rather than absorbing them.",
              "Have a dispute process that allows a meter to be inspected and readings to be corrected.",
            ],
          },
          {
            p: "Municipal accounts themselves may be based on estimated readings. Comparing the municipality's billed consumption with the development's own main-meter data can show when an account needs to be queried.",
          },
        ],
      },
      {
        id: "planning",
        heading: "Planning an installation",
        blocks: [
          {
            p: "Retrofitting smart meters into an occupied development is a project, not a purchase. The decisions made at the start determine whether the data can be trusted later.",
          },
          {
            ul: [
              "Survey the existing meters: type, size, condition and location. Some may need replacing rather than fitting with a communication module.",
              "Map which unit meter serves which unit. Crossed connections are common in older schemes and produce bills for the wrong household.",
              "Decide whether a smart meter or logger on the main meter is needed, so the residual can be calculated from simultaneous readings.",
              "Run a radio coverage survey and plan gateway positions with power and a backhaul connection.",
              "Agree who owns the meters, the gateways and the data, and who maintains them.",
              "Run manual and automatic readings side by side for at least one billing cycle before relying on the automatic ones.",
            ],
          },
          {
            p: "Meters used for billing should be of an approved type and installed by a qualified plumber. Check the requirements of the relevant municipality's water by-laws before work starts.",
          },
        ],
      },
      {
        id: "privacy",
        heading: "Consumption data is personal information",
        blocks: [
          {
            p: "Frequent readings linked to a unit can reveal when a home is occupied. Where readings relate to an identifiable occupant, they are personal information under the Protection of Personal Information Act 4 of 2013 ([POPIA section 1](https://popia.co.za/section-1-definitions/)), and must be secured with appropriate technical and organisational measures ([POPIA section 19](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/)). Collect readings at the interval the purpose requires, limit who can see unit-level history, and agree data handling with the metering provider in writing.",
          },
        ],
      },
      {
        id: "next-steps",
        heading: "Further reading",
        blocks: [
          {
            p: "See [smart utility metering](/solutions/smart-utility-metering) for the NextGen Intelligence metering design, which is on the roadmap, and [Proplyst](/solutions/proplyst), where automated meter collection and consumption alerts are planned rather than available today.",
          },
        ],
      },
    ],
    sources: [LORAWAN, POPIA_DEFINITIONS, POPIA_S19],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "automating-construction-procurement",
    title: "Automating construction procurement",
    description:
      "From material request to approval, purchase order, supplier documents and three-way matching — one recorded workflow instead of scattered WhatsApp messages and paper.",
    summary:
      "Construction procurement often runs on phone calls, WhatsApp messages and paper delivery notes. Automating it means putting every step — request, approval, order, delivery, invoice — into one workflow with a record, while people still approve spending and check extracted documents.",
    category: "Construction",
    published: "2026-12-10",
    updated: "2026-12-10",
    readingMinutes: 4,
    author: "NextGen Intelligence",
    schemaType: "TechArticle",
    related: ["ai-procurement", "construction"],
    sections: [
      {
        id: "problem",
        heading: "Why procurement goes wrong on site",
        blocks: [
          {
            p: "A site foreman needs cement. He sends a WhatsApp message to the buyer, who phones a supplier, who delivers against a verbal order. The delivery note is signed on site and ends up in a vehicle. The invoice arrives weeks later at head office, where nobody can easily say who asked for the material, who approved it, what price was agreed, or whether the full quantity arrived.",
          },
          {
            p: "None of the people involved are doing anything wrong. The problem is that the information is scattered across phones, inboxes and paper. Automation is about joining those steps into one recorded workflow.",
          },
        ],
      },
      {
        id: "workflow",
        heading: "The workflow",
        blocks: [
          {
            ol: [
              "Request: site staff raise a material or service request against a project, with quantities and the date needed.",
              "Approval: the request goes to the person authorised for that project and value. Approval limits are configured, not assumed.",
              "Purchase order: an approved request becomes a purchase order to a chosen supplier, with agreed prices and delivery details.",
              "Supplier: the supplier receives the order and confirms, or the buyer records the confirmation.",
              "Delivery: the delivery note is captured on site, including any short or damaged items.",
              "Invoice: the supplier's invoice is captured when it arrives.",
              "Matching: the order, delivery note and invoice are compared before payment.",
              "Accounts: matched invoices pass to accounts for payment, with the full history attached.",
            ],
          },
        ],
      },
      {
        id: "extraction",
        heading: "Document extraction with human review",
        blocks: [
          {
            p: "Delivery notes and invoices arrive as photographs, scans and PDFs in every supplier's own layout. Document extraction can read supplier names, document numbers, line items, quantities and amounts, saving a clerk from retyping them.",
          },
          {
            p: "Extraction makes mistakes, particularly on creased, handwritten or photographed documents. Extracted values should be shown alongside the original for a person to confirm, and nothing should be approved for payment on extracted figures alone.",
          },
        ],
      },
      {
        id: "matching",
        heading: "Three-way matching",
        blocks: [
          {
            p: "Three-way matching compares three documents: what was ordered (the purchase order), what arrived (the delivery note or goods received record), and what is being charged (the invoice). Where quantities and prices agree within an agreed tolerance, the invoice can move forward. Where they do not, the difference is flagged for a person to resolve. Matching is also a sensible point to check the invoice itself: SARS lists the details a valid VAT tax invoice must show, including the supplier's and recipient's names, addresses and VAT numbers, a serial number and date, a description and quantity of the goods or services, and the value, VAT and total ([SARS: Tax Invoices](https://www.sars.gov.za/businesses-and-employers/government/tax-invoices/)).",
          },
          {
            ul: [
              "Invoiced quantity higher than delivered quantity.",
              "Unit price different from the price on the order.",
              "Invoice with no matching order, or an order invoiced twice.",
              "Partial deliveries that need more than one delivery note against one order.",
            ],
          },
        ],
      },
      {
        id: "account-vs-immediate",
        heading: "Purchases on account, immediate purchases and retrospective capture",
        blocks: [
          {
            p: "Not every purchase fits the full sequence. Purchases on account with regular suppliers follow the order-delivery-invoice path above. Immediate purchases — a site manager buying fittings at a hardware store with a card — produce a till slip at the same time as the goods. The workflow should accept these with the slip as evidence, linked to a project and approved after the fact within set limits.",
          },
          {
            p: "Retrospective capture matters too. When an urgent purchase was made outside the system, it should still be recorded with the reason, rather than left to surface later as an unexplained invoice. The record should show that it was captured after the event.",
          },
        ],
      },
      {
        id: "audit",
        heading: "The audit trail",
        blocks: [
          {
            p: "Every step should record who did what and when: who requested, who approved and at what value, who changed an order, who confirmed a delivery, who overrode a matching exception and why. This gives a quantity surveyor, auditor or project manager an answer to most questions without reconstructing events from messages, and makes cost reporting per project possible.",
          },
          {
            p: "An audit trail is only useful if it cannot be quietly rewritten. Corrections should be recorded as new entries that reference the original, not as edits that replace it. Approvals should be tied to named users with their own sign-in, never to a shared account, so that responsibility is clear when a question is asked months later. Keeping order, delivery and invoice records together also helps with tax record-keeping: SARS generally expects records to be kept for five years from the date a return is submitted, longer in some cases, and electronic records only in the manner SARS prescribes ([SARS: Record keeping](https://www.sars.gov.za/client-segments/record-keeping/)).",
          },
          {
            p: "Procurement documents also carry personal information: supplier contact names, drivers' names and vehicle registrations on delivery notes, and staff details on approvals. Under the Protection of Personal Information Act 4 of 2013, a responsible party must secure the integrity and confidentiality of personal information through appropriate technical and organisational measures ([POPIA section 19](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/)). Role-based access and the audit trail support that obligation.",
          },
        ],
      },
      {
        id: "adoption",
        heading: "Making it work on site",
        blocks: [
          {
            p: "Procurement automation fails when it is harder to use than WhatsApp. Site staff work on phones, often with weak signal, gloves on and little time. A request should take a minute to raise, a delivery note should be captured with a photograph, and approvers should be able to approve from a notification rather than logging into a desktop system.",
          },
          {
            ul: [
              "Start with one project or one category of spend, and widen once the process is trusted.",
              "Load suppliers, projects and approval limits before go-live, so the first requests do not stall.",
              "Keep a clear route for urgent purchases, so people are not tempted to work around the system.",
              "Review matching exceptions weekly at first; they show where suppliers, prices or site habits need attention.",
            ],
          },
          {
            p: "The aim is not to remove judgement. Buyers still choose suppliers, managers still approve spending and accounts still decide what to pay. Automation removes the retyping, the chasing and the lost paper, so that those decisions are made with complete information.",
          },
        ],
      },
      {
        id: "in-practice",
        heading: "In practice",
        blocks: [
          {
            p: "HMH Group uses a NextGen procurement and process-automation platform that connects material requests, approvals, supplier administration, purchase orders, invoices and delivery documentation into one structured digital workflow.",
          },
          {
            p: "See [AI procurement](/solutions/ai-procurement) for the procurement workflow and [construction](/solutions/construction) for related construction capabilities.",
          },
        ],
      },
    ],
    sources: [POPIA_S19, SARS_TAX_INVOICES, SARS_RECORD_KEEPING],
  },
];
