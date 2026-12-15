import type { Article, ArticleSource } from "../types";

const ACCESSED = "2026-12-10";

const META_PRICING: ArticleSource = {
  title: "Pricing on the WhatsApp Business Platform",
  publisher: "Meta for Developers",
  url: "https://developers.facebook.com/docs/whatsapp/pricing",
  accessed: ACCESSED,
};
const META_CLOUD_API: ArticleSource = {
  title: "WhatsApp Cloud API overview",
  publisher: "Meta for Developers",
  url: "https://developers.facebook.com/docs/whatsapp/cloud-api/overview",
  accessed: ACCESSED,
};
const POPIA_ACT: ArticleSource = {
  title: "Protection of Personal Information Act 4 of 2013",
  publisher: "Department of Justice and Constitutional Development",
  url: "https://www.justice.gov.za/legislation/acts/2013-004.pdf",
  accessed: ACCESSED,
};
const POPIA_S11: ArticleSource = {
  title: "POPIA section 11: Consent, justification and objection",
  publisher: "popia.co.za (text of the Act)",
  url: "https://popia.co.za/section-11-consent-justification-and-objection/",
  accessed: ACCESSED,
};
const POPIA_S19: ArticleSource = {
  title: "POPIA section 19: Security measures on integrity and confidentiality of personal information",
  publisher: "popia.co.za (text of the Act)",
  url: "https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/",
  accessed: ACCESSED,
};
const POPIA_S71: ArticleSource = {
  title: "POPIA section 71: Automated decision making",
  publisher: "popia.co.za (text of the Act)",
  url: "https://popia.co.za/section-71-automated-decision-making/",
  accessed: ACCESSED,
};
const INFO_REGULATOR: ArticleSource = {
  title: "Information Regulator (South Africa)",
  publisher: "Information Regulator",
  url: "https://inforegulator.org.za/",
  accessed: ACCESSED,
};
const OWASP_LLM: ArticleSource = {
  title: "OWASP Top 10 for LLM Applications 2025",
  publisher: "OWASP Gen AI Security Project",
  url: "https://genai.owasp.org/llm-top-10/",
  accessed: ACCESSED,
};

export const hospitalityArticles: Article[] = [
  {
    slug: "whatsapp-ai-ordering-south-african-restaurants",
    title: "How WhatsApp AI ordering works for South African restaurants",
    description:
      "A practical guide to WhatsApp AI ordering for South African restaurants: Meta onboarding, message fees, menu-grounded AI, payment links, kitchen flow and POPIA.",
    summary:
      "Many South African customers already message restaurants on WhatsApp. This guide explains what sits behind an AI ordering assistant, from Meta's onboarding and message fees to how prices, payments, the kitchen and personal information are handled.",
    category: "Hospitality",
    published: "2026-12-10",
    updated: "2026-12-10",
    readingMinutes: 5,
    author: "NextGen Intelligence",
    schemaType: "TechArticle",
    related: ["whatsapp-ordering", "restaurant-pos", "ai-agents"],
    sections: [
      {
        id: "why-whatsapp",
        heading: "Why restaurants take orders on WhatsApp",
        blocks: [
          {
            p: "Customers in South Africa already use WhatsApp to ask whether a restaurant is open, what the special is and whether it delivers to their area. Many restaurants answer those chats by hand: someone reads the message, checks the menu, types the order into the till and replies with a total. It works when the restaurant is quiet. On a Friday evening it pulls staff away from the floor and orders get missed or captured wrongly.",
          },
          {
            p: "An AI ordering assistant takes over the repetitive part of that conversation. The customer still writes in everyday language. The system works out what they want, builds the order against the restaurant's real menu, requests payment and passes a structured order to the kitchen. Staff deal with food and service rather than retyping chats.",
          },
        ],
      },
      {
        id: "onboarding",
        heading: "Getting onto the WhatsApp Business Platform",
        blocks: [
          {
            p: "Automated ordering does not run on the ordinary WhatsApp Business app on a phone. It uses Meta's WhatsApp Business Platform, through the [Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api/overview), which lets software send and receive messages over HTTP and receive incoming messages through webhooks.",
          },
          {
            p: "According to Meta's documentation, a business needs the following before it can message through the API:",
          },
          {
            ul: [
              "A Meta business portfolio, which holds the business's WhatsApp and messaging accounts. Meta notes that verifying the portfolio can unlock higher throughput.",
              "A WhatsApp account and a business phone number, which carries the display name customers see.",
              "A messaging account, which holds message templates, billing and the payment method.",
              "An app linked to the portfolio, with access tokens and permissions for the software provider.",
            ],
          },
          {
            p: "Meta also sets messaging limits on how many different customers a business can contact outside an open conversation in a rolling 24-hour period. For an ordering service this matters less than for marketing, because most orders start with the customer messaging first.",
          },
          {
            callout:
              "On our platform, self-service connection of a restaurant's own WhatsApp Business number is in testing, so onboarding is currently assisted by our team. A business uses its own number subject to Meta's requirements and approval. NextGen is not endorsed by Meta.",
            title: "Current position",
          },
        ],
      },
      {
        id: "fees",
        heading: "What Meta charges, and why it changes",
        blocks: [
          {
            p: "WhatsApp message fees are charged by Meta, not by the ordering software. Meta's [pricing documentation](https://developers.facebook.com/docs/whatsapp/pricing) states that conversation-based pricing was replaced by per-message pricing on 1 July 2025. Rates depend on the message category and the country code of the person receiving the message. Messages from customers to the business are not charged.",
          },
          {
            p: "The categories that matter for a restaurant are:",
          },
          {
            ul: [
              "Service messages: free-form replies sent while the customer service window is open. The window lasts 24 hours from the customer's last message and resets each time they write again.",
              "Utility messages: approved templates for transactional updates, such as an order confirmation sent outside the window.",
              "Marketing messages: approved templates for promotions, which need the customer's opt-in.",
            ],
          },
          {
            p: "Meta's documentation also records that, from 1 October 2026, service messages are charged once a phone number has used its monthly allowance of free service messages, and utility messages sent inside an open window are charged too. Meta says rate changes can take effect only at the start of a quarter. Because these rules have changed several times, check Meta's current pricing page rather than relying on any figure quoted in an article, including this one.",
          },
        ],
      },
      {
        id: "menu-grounded",
        heading: "Menu-grounded AI: why prices must come from data",
        blocks: [
          {
            p: "The biggest risk with a language model taking orders is that it invents something: an item the restaurant does not sell, an add-on at the wrong price or a total that does not add up. OWASP lists this kind of [misinformation](https://genai.owasp.org/llm-top-10/) among the main risks of applications built on large language models.",
          },
          {
            p: "The safer design separates interpretation from calculation. The AI interprets what the customer said, for example \"two burgers, one without onions, and a large chips\". The system then looks up each item, option and availability in the restaurant's configured menu. Prices, delivery fees and totals are calculated in ordinary code from that menu data, not by the model. If an item cannot be matched, the assistant asks the customer rather than guessing.",
          },
          {
            p: "This is how our [AI WhatsApp Ordering](/solutions/whatsapp-ordering) works: items, options and prices come from the menu, and the AI never sets a price itself.",
          },
        ],
      },
      {
        id: "payment-kitchen",
        heading: "Payment links and the kitchen",
        blocks: [
          {
            p: "Once the customer confirms the cart, the system sends a payment link generated through the restaurant's own merchant account with its payment provider, or gives EFT details. The money goes to the restaurant through that provider. The ordering software is not a bank and does not hold the funds. Which providers are available depends on the merchant accounts the restaurant already has.",
          },
          {
            p: "When the payment workflow completes, the order is confirmed to the customer and appears on the order board as a structured ticket with every option and removal captured. It can be printed as a kitchen ticket. Status updates go back to the customer on WhatsApp, so they are not phoning to ask where the food is.",
          },
        ],
      },
      {
        id: "handover",
        heading: "When a person needs to take over",
        blocks: [
          {
            p: "Some conversations should not be handled by software: a complaint, an allergy question the menu data cannot answer with certainty, a large catering order or a customer who is simply frustrated. A good design recognises these moments and hands the conversation to a staff member with the history intact.",
          },
          {
            p: "On our platform, human hand-over to staff from a conversation is on our roadmap and not available today. Until it is, restaurants should make sure customers can reach a person by phone, and should not rely on the assistant to give allergy advice beyond what the menu data states.",
          },
        ],
      },
      {
        id: "popia",
        heading: "POPIA considerations",
        blocks: [
          {
            p: "An ordering conversation contains personal information: a phone number, a name, often a delivery address and an order history. The restaurant is the responsible party under the [Protection of Personal Information Act](https://www.justice.gov.za/legislation/acts/2013-004.pdf), and its software provider processes the information on its behalf. Practical points include:",
          },
          {
            ul: [
              "Have a lawful ground for each use. Processing needed to fulfil the customer's order falls under the contract ground in [section 11](https://popia.co.za/section-11-consent-justification-and-objection/). Using the same number for promotions is direct marketing, and the customer may object to it.",
              "Protect the data. [Section 19](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) requires appropriate technical and organisational measures, regular checks that they work and updates as risks change.",
              "Plan for incidents. If personal information is accessed by an unauthorised person, [section 22](https://popia.co.za/section-22-notification-of-security-compromises/) requires notifying the Information Regulator and the affected customers as soon as reasonably possible.",
              "Make sure the business's Information Officer is registered with the [Information Regulator](https://inforegulator.org.za/).",
            ],
          },
          {
            p: "Meta also requires customer opt-in before a business sends template messages, and that opt-in must name the business.",
          },
        ],
      },
      {
        id: "next",
        heading: "Next steps",
        blocks: [
          {
            p: "Read how [AI WhatsApp Ordering](/solutions/whatsapp-ordering) works in practice, how orders flow into the [Restaurant POS](/solutions/restaurant-pos), or how we approach [AI agents](/solutions/ai-agents) more broadly. Each page shows the current status of every feature.",
          },
        ],
      },
    ],
    sources: [META_CLOUD_API, META_PRICING, OWASP_LLM, POPIA_ACT, POPIA_S11, POPIA_S19],
  },
  {
    slug: "custom-enterprise-software-business-efficiency",
    title: "Custom enterprise software and business efficiency",
    description:
      "When custom software improves efficiency: build, buy or integrate, process analysis, total cost of ownership, data ownership and maintainability.",
    summary:
      "Custom software can remove real friction from an operation, but only when it follows a clear understanding of the process. This article sets out how to decide between building, buying and integrating, and what to weigh beyond the initial development cost.",
    category: "Software",
    published: "2026-12-10",
    updated: "2026-12-10",
    readingMinutes: 4,
    author: "NextGen Intelligence",
    schemaType: "Article",
    related: ["services/custom-software-development", "services/technology-consulting", "services/systems-integration"],
    sections: [
      {
        id: "efficiency",
        heading: "What efficiency actually means",
        blocks: [
          {
            p: "Businesses rarely lose time in one obvious place. They lose it in re-keying the same information into three systems, chasing approvals by email, reconciling spreadsheets at month end and asking colleagues where something is. Software helps when it removes these steps or makes them reliable. It does not help when it automates a process nobody understands, or adds another screen staff must update alongside the old ones.",
          },
          {
            p: "So the useful question is not \"should we get custom software?\" but \"which specific steps cost us time, money or errors, and what is the simplest way to remove them?\". Sometimes the answer is a custom system. Often it is a well-chosen product, or a connection between systems the business already has.",
          },
        ],
      },
      {
        id: "process-first",
        heading: "Start with the process, not the technology",
        blocks: [
          {
            p: "Before anyone writes code, map how the work is done today. Follow a real transaction from start to finish: a purchase request, a customer order, a maintenance job. Note who touches it, which systems and documents are involved, where it waits and where mistakes happen. Talk to the people who do the work, not only the managers who describe it.",
          },
          {
            p: "This analysis usually shows several things:",
          },
          {
            ul: [
              "Steps that exist only because two systems do not talk to each other.",
              "Approvals that could follow simple rules, and approvals that genuinely need a person's judgement.",
              "Information captured more than once, or captured and never used.",
              "Workarounds, such as private spreadsheets, that reveal what the official system is missing.",
            ],
          },
          {
            p: "Some problems disappear with a policy change and need no software at all. The ones that remain become clear, testable requirements.",
          },
          {
            p: "Write each requirement in terms the business can check: \"a purchase request above the site manager's limit is routed to the commercial manager and cannot be issued without that approval\" is testable; \"improve the approval process\" is not. Agree how success will be measured before the work starts, using the business's own baseline, such as the time a month-end reconciliation takes today. Without that baseline, nobody can later say whether the system made a difference.",
          },
        ],
      },
      {
        id: "build-buy-integrate",
        heading: "Build, buy or integrate",
        blocks: [
          { h3: "Buy" },
          {
            p: "If the process is common across many businesses, such as accounting, payroll or email, a mature product is usually the right choice. Someone else carries the cost of compliance updates, security fixes and new features. The trade-off is that the business adapts to the product's way of working.",
          },
          { h3: "Integrate" },
          {
            p: "If good systems are already in place but information moves between them by hand, integration is often the best value. Connecting systems through their published interfaces removes re-keying and keeps each system doing what it does well. The risk lies in depending on each vendor's interface remaining available and stable.",
          },
          { h3: "Build" },
          {
            p: "Custom software makes sense when the process is specific to the business, is part of how it competes, or has no product that fits without heavy workarounds. A contractor's tender and procurement workflow, or a manufacturer's particular production controls, are typical examples. Building gives full control over behaviour and data, but the business takes on responsibility for the system for its whole life.",
          },
          {
            callout:
              "Most real solutions combine all three: bought products for common functions, integrations between them, and a focused custom system only where the business is genuinely different.",
          },
        ],
      },
      {
        id: "tco",
        heading: "Total cost of ownership",
        blocks: [
          {
            p: "The first development invoice is only part of the cost. When comparing options, include:",
          },
          {
            ul: [
              "Hosting, infrastructure and third-party services, which recur monthly.",
              "Licences or subscriptions, which often scale with users or transactions.",
              "Maintenance: security updates, dependency upgrades and fixes as operating systems and browsers change.",
              "Changes to the software as the business and regulations change.",
              "Training, support and the time staff spend moving to the new way of working.",
              "Data migration from the old system, and the cost of leaving the new one later.",
            ],
          },
          {
            p: "We do not quote generic return-on-investment figures, because they depend entirely on the process involved. A sound business case is built from the business's own numbers: hours spent on the steps being removed, errors and their cost, and the recurring costs above.",
          },
        ],
      },
      {
        id: "data",
        heading: "Data ownership and protection",
        blocks: [
          {
            p: "Whatever the approach, be clear about who owns the data, where it is stored, and how it can be exported in a usable format. A system that holds operational records the business cannot extract is a long-term risk.",
          },
          {
            p: "Where the system processes personal information about staff, customers or suppliers, the business remains responsible for it under POPIA. [Section 19](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) requires appropriate technical and organisational safeguards that are checked regularly and updated as risks change. Access control, audit logs, backups and encryption should be requirements from the start, not additions at the end.",
          },
        ],
      },
      {
        id: "maintainability",
        heading: "Building something that can be maintained",
        blocks: [
          {
            p: "A custom system should outlive the people who first built it. In practice that means:",
          },
          {
            ul: [
              "Widely used languages and frameworks, so other developers can work on it.",
              "Source code the business owns or has secured access to, held in version control.",
              "Automated tests for the important workflows, so changes do not quietly break them.",
              "Documentation of how the system is deployed, configured and recovered.",
              "Small, frequent releases rather than one large launch.",
            ],
          },
          {
            p: "Plan the first release around one complete workflow rather than every feature at once. A narrow system that staff use every day teaches more about the real requirements than a broad specification written in advance. Each later release can then be judged against the baseline agreed at the start, and features that nobody uses can be dropped before they add to maintenance costs.",
          },
        ],
      },
      {
        id: "next",
        heading: "Next steps",
        blocks: [
          {
            p: "If you are weighing these choices, our [technology consulting](/services/technology-consulting) starts with the process analysis described above. Where building is the right answer, see [custom software development](/services/custom-software-development); where systems need to work together, see [systems integration](/services/systems-integration).",
          },
        ],
      },
    ],
    sources: [POPIA_ACT, POPIA_S19, INFO_REGULATOR],
  },
  {
    slug: "ai-agents-business-process-automation",
    title: "AI agents for business process automation",
    description:
      "What an AI agent is, how it differs from a chatbot, and how tools, permissions, human approval, audit trails, evaluation and POPIA section 71 shape safe design.",
    summary:
      "AI agents can carry out multi-step work, not only answer questions. That makes them useful and also raises the stakes. This article explains how to give an agent the right tools and limits, keep people in control of decisions and meet South African data protection law.",
    category: "AI and automation",
    published: "2026-12-10",
    updated: "2026-12-10",
    readingMinutes: 4,
    author: "NextGen Intelligence",
    schemaType: "TechArticle",
    related: ["ai-agents", "services/ai-development", "ai-procurement"],
    sections: [
      {
        id: "agent-vs-chatbot",
        heading: "An agent is not just a chatbot",
        blocks: [
          {
            p: "A chatbot answers. It takes a question and produces text. An AI agent acts. It uses a language model to decide which steps to take towards a goal, and it carries out those steps by calling tools: looking up a record, reading a document, creating a draft order or updating a status.",
          },
          {
            p: "Take a supplier invoice. A chatbot can explain what an invoice is. An agent can read the invoice, extract the supplier, line items and totals, find the matching purchase order, flag a price difference and prepare the record for a person to approve. The value comes from doing the work inside the business's real systems, and so do the risks.",
          },
        ],
      },
      {
        id: "tools-permissions",
        heading: "Tools and permissions",
        blocks: [
          {
            p: "An agent can only do what its tools allow, so tool design is the main safety control. OWASP's [Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) names \"excessive agency\", giving a model-based system more functionality, permissions or autonomy than it needs, as one of the principal risks. Practical rules follow from that:",
          },
          {
            ul: [
              "Give each agent a small, explicit list of tools for its task, not general access to a database or mailbox.",
              "Run tools with the permissions of the user or process the agent works for, never with administrator rights.",
              "Keep the business rules, such as prices, limits and who may approve what, in ordinary code the tool enforces, not in the model's instructions.",
              "Separate reading from writing. Looking something up is low risk; changing a record, sending a message or committing money is not.",
              "Treat text from documents, emails and web pages as data, because instructions hidden in it can attempt prompt injection.",
            ],
          },
        ],
      },
      {
        id: "human-in-loop",
        heading: "Keeping a person in the loop",
        blocks: [
          {
            p: "For actions with real consequences, the agent should propose and a person should decide. The agent prepares the purchase order, the reply or the reconciliation, shows its working and the evidence it used, and waits for approval. The person can accept, correct or reject it.",
          },
          {
            p: "Where to place approval points depends on the cost of a mistake. Classifying an incoming document may run unattended with spot checks. Paying a supplier, changing a customer's account or sending a message on the business's behalf should require explicit approval. The approval itself, who gave it and when, belongs in the record.",
          },
        ],
      },
      {
        id: "audit",
        heading: "Audit trails",
        blocks: [
          {
            p: "If an agent's work cannot be reconstructed, it cannot be trusted or corrected. Each run should record the input it received, the tools it called with their parameters and results, the output it produced, the model and configuration used, and any human decision. Extracted values should point back to their source, for example the page of the document they came from.",
          },
          {
            p: "These records answer the questions an auditor, a manager or a customer will ask: why did the system do this, on what information, and who approved it?",
          },
          {
            p: "Logs also contain the same personal and commercial information the agent handled, so they need the same protection: restricted access, a defined retention period and secure deletion once that period ends.",
          },
        ],
      },
      {
        id: "evaluation",
        heading: "Evaluation and failure modes",
        blocks: [
          {
            p: "Language models are probabilistic. The same input can produce different output, and a model can state something false with confidence. Before an agent goes into use, test it against a set of real, representative cases with known correct answers, including awkward ones: poor scans, missing fields, contradictory documents and deliberately misleading inputs. Re-run the same set whenever the model, prompts or tools change.",
          },
          {
            p: "Common failure modes to design for include:",
          },
          {
            ul: [
              "Hallucination: invented facts, items or figures. Calculations and lookups should be done by tools, not by the model.",
              "Silent partial success: the agent completes most of a task and reports it as done. Make it report what it could not do.",
              "Loops and runaway cost: set limits on steps, time and spending per run.",
              "Prompt injection through documents or messages it processes.",
              "Drift: performance changes when the model provider updates a model.",
            ],
          },
          {
            p: "Start with a narrow task that has a clear right answer and a person checking every result. Measure how often that person has to correct the agent, and widen its scope or reduce checking only when the evidence supports it. Keep a simple way to switch the agent off and fall back to the manual process if results deteriorate.",
          },
        ],
      },
      {
        id: "popia",
        heading: "Data protection and automated decisions under POPIA",
        blocks: [
          {
            p: "Agents often process personal information, so the general conditions of the [Protection of Personal Information Act](https://www.justice.gov.za/legislation/acts/2013-004.pdf) apply, including the security safeguards in [section 19](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/). One provision deserves particular attention.",
          },
          {
            p: "[Section 71](https://popia.co.za/section-71-automated-decision-making/) provides that a person may not be subject to a decision that has legal consequences for them, or affects them to a substantial degree, if it is based solely on automated processing intended to profile them, for example their work performance, creditworthiness, reliability, location, health, preferences or conduct. There are exceptions, such as decisions connected with a contract where appropriate measures protect the person's legitimate interests. Those measures must let the person make representations about the decision and require the business to give enough information about the underlying logic for them to do so.",
          },
          {
            callout:
              "In practice: do not let an agent alone decide whether to reject a job applicant, decline credit, discipline an employee or refuse a customer. Let it prepare the information, keep a person responsible for the decision, and be able to explain how the recommendation was reached.",
            title: "A practical reading",
          },
        ],
      },
      {
        id: "next",
        heading: "Next steps",
        blocks: [
          {
            p: "Our [AI agents](/solutions/ai-agents) page shows which agents are live and which are on our roadmap, each with its own status. [AI procurement](/solutions/ai-procurement) shows document extraction with human review in a construction setting, and [AI development](/services/ai-development) covers agents designed for an individual business.",
          },
        ],
      },
    ],
    sources: [OWASP_LLM, POPIA_ACT, POPIA_S19, POPIA_S71, INFO_REGULATOR],
  },
  {
    slug: "fleet-governance-vs-gps-tracking",
    title: "Fleet governance versus GPS tracking",
    description:
      "GPS tracking shows where a vehicle is. Fleet governance records who drove it, what it carried, who authorised it and its condition. How the two fit together.",
    summary:
      "Most South African fleets already have trackers, yet still struggle to answer who authorised a trip, what was loaded or why fuel does not reconcile. This article explains the difference between tracking and governance, and how they work together.",
    category: "Fleet",
    published: "2026-12-10",
    updated: "2026-12-10",
    readingMinutes: 4,
    author: "NextGen Intelligence",
    schemaType: "Article",
    related: ["fleet-governance", "inventory-management"],
    sections: [
      {
        id: "where-vs-who",
        heading: "Tracking answers where; governance answers who, what and why",
        blocks: [
          {
            p: "A GPS tracker reports a vehicle's position, speed and route. That is valuable for theft recovery, route planning and showing a customer when a delivery will arrive. But a dot on a map does not say who was driving, whether the trip was authorised, what was on the vehicle or what condition it was in when it left and when it came back.",
          },
          {
            p: "Fleet governance fills those gaps. It turns the activities around a vehicle into recorded events with evidence attached:",
          },
          {
            ul: [
              "Who: which driver took the vehicle, confirmed before it moved.",
              "What: what was loaded, and whether it matched the delivery or job.",
              "Authorised: who approved the trip, the load or the fuel, and when.",
              "Condition: the state of the vehicle at departure and return, with photos.",
            ],
          },
        ],
      },
      {
        id: "gaps",
        heading: "Where tracking alone falls short",
        blocks: [
          {
            p: "The disputes fleet managers deal with are usually about responsibility rather than location. A vehicle returns with damage and nobody recorded its condition at departure. Fuel purchases do not match the distance travelled. Stock goes missing between the warehouse and the customer. A trip took place over a weekend and nobody can say who approved it.",
          },
          {
            p: "A tracker can confirm that the vehicle went somewhere. Without records of the driver, the load, the inspection and the approval, the business still cannot establish what happened or hold anyone accountable fairly.",
          },
          {
            p: "Paper systems try to close this gap with logbooks, gate registers and signed delivery notes. They help, but they are easy to fill in after the fact, hard to search and rarely compared with each other. A register that says a vehicle left at 07:00 and a fuel slip from a town it never visited may both exist, in different files, and nobody notices until an audit. Recording these events digitally, at the moment they happen and with evidence attached, is what makes comparison practical.",
          },
        ],
      },
      {
        id: "practices",
        heading: "Inspections, fuel reconciliation and gate control",
        blocks: [
          { h3: "Gate movements and driver verification" },
          {
            p: "Recording each vehicle leaving and returning, with the driver confirmed at the gate, creates the basic chain of custody that every other record depends on.",
          },
          { h3: "Pre-trip and post-trip inspections" },
          {
            p: "A short digital checklist with photos at departure and return establishes the vehicle's condition at each handover. When damage appears, the records show when it happened and who had the vehicle.",
          },
          { h3: "Fuel reconciliation" },
          {
            p: "Matching each fuel purchase to the vehicle, the driver and the distance travelled, which is where tracking data becomes useful, makes discrepancies visible. Reconciliation shows that something does not add up; a person still investigates why.",
          },
          { h3: "Approvals and audit packs" },
          {
            p: "Management sign-off recorded against trips, loads and fuel creates a history of who did what and when. That history can be assembled into documentation for internal or external audits instead of being reconstructed from paper and messages.",
          },
        ],
      },
      {
        id: "integration",
        heading: "Working with the tracker you already have",
        blocks: [
          {
            p: "Governance does not need to replace telematics. The sensible design keeps the existing tracking provider for location and adds a governance layer for people, approvals and evidence, drawing location and distance data from the tracker where an integration is available. That avoids paying twice for hardware and keeps the history the fleet already has.",
          },
          {
            p: "Before choosing an approach, confirm what data the current provider can export or share through an interface, how often it updates, and who owns it under the contract.",
          },
          {
            p: "It also helps to decide which system is the record of truth for each kind of information. The tracker is normally authoritative for position and distance; the governance system for drivers, inspections, loads and approvals; and the business's finance or inventory system for fuel invoices and stock. Clear ownership avoids two systems disagreeing about the same fact with no rule for which one wins.",
          },
        ],
      },
      {
        id: "popia",
        heading: "POPIA and driver location data",
        blocks: [
          {
            p: "Vehicle location linked to a named driver is personal information about that driver, so the [Protection of Personal Information Act](https://www.justice.gov.za/legislation/acts/2013-004.pdf) applies. Points to address include:",
          },
          {
            ul: [
              "A lawful ground for processing under [section 11](https://popia.co.za/section-11-consent-justification-and-objection/), for example the employment contract or the business's legitimate interests. Where legitimate interests is the ground, drivers may object on reasonable grounds.",
              "Telling drivers what is recorded, why and for how long, and limiting collection to work purposes. Tracking outside working hours, or of vehicles drivers are allowed to use privately, deserves particular care.",
              "Retention limits: keep location histories and inspection photos only as long as the purpose requires, then delete them securely.",
              "Security safeguards under [section 19](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/), including restricting who can see location histories.",
              "Care with automated decisions. Under [section 71](https://popia.co.za/section-71-automated-decision-making/), decisions with substantial effects on a person, such as disciplinary action, should not rest solely on automated profiling of their location or conduct. A person should review the evidence, and the driver should be able to respond.",
            ],
          },
        ],
      },
      {
        id: "genbridge",
        heading: "GenBridge Fleet Governance",
        blocks: [
          {
            p: "GenBridge Fleet Governance is a platform of GENBRIDGE (Pty) Ltd, not a NextGen product. As described by GenBridge, it covers gate movements, driver verification, inspections, evidence capture, cargo and fuel governance, approvals, reconciliation, audit trails and external audit packs, and is designed to integrate with existing telematics rather than replace them. Confirm current availability with GenBridge.",
          },
          {
            p: "Paintech uses fleet governance technology alongside inventory management, an example of one business using more than one system in the wider ecosystem. The two are separate systems; no shared database or automatic synchronisation is implied.",
          },
        ],
      },
      {
        id: "next",
        heading: "Next steps",
        blocks: [
          {
            p: "See the [Fleet Governance](/solutions/fleet-governance) page for the capabilities GenBridge publishes and the integration opportunities we have identified, or [Inventory Management](/solutions/inventory-management) for controlling stock before it is loaded.",
          },
        ],
      },
    ],
    sources: [POPIA_ACT, POPIA_S11, POPIA_S19, POPIA_S71, INFO_REGULATOR],
  },
];
