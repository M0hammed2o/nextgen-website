import type { Service } from "./types";

const consultationFaq = {
  q: "Is the initial consultation really free?",
  a: "Yes. We meet with you, learn how the business runs and recommend practical improvements. There is no obligation to proceed with us.",
};

export const services: Service[] = [
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    shortName: "Custom Software",
    icon: "code",
    tagline: "Tailored systems for problems off-the-shelf software doesn't solve.",
    benefit: "Software that fits your process, not the other way around.",
    heroTitle: "When generic software doesn't fit, we build what does.",
    heroLead:
      "Many of NextGen's products started as custom builds for a single business. We design, build, deploy and support tailored systems, from internal dashboards to multi-tenant platforms and AI-assisted workflows. We start with a free, no-obligation initial consultation.",
    overview: [
      "Businesses do not always need a completely new system. Sometimes the best answer is to improve, integrate or automate an existing process, and we will say so if that is the case.",
      "Where custom software is the right answer, we build it around how your people actually work, with the reporting, integrations and support the business needs to run it.",
    ],
    offerings: [
      { title: "Web and mobile applications", body: "Database-backed applications for staff, customers or partners." },
      { title: "Enterprise dashboards and reporting", body: "Operational and management reporting from your own data." },
      { title: "Business process automation", body: "Replacing spreadsheets, repeated capture and manual hand-offs with a defined workflow." },
      { title: "Multi-tenant platforms", body: "Software that serves many businesses from one platform, each with separate data." },
      { title: "API and payment integrations", body: "Connecting your software to other systems and payment providers." },
      { title: "Legacy system modernisation", body: "Improving or replacing ageing systems in stages, with minimal disruption." },
      { title: "Ongoing support", body: "Maintenance, fixes and improvements after launch." },
    ],
    approach: [
      { title: "Free initial consultation", body: "We meet you, learn how you operate and identify where technology could help." },
      { title: "Requirements and design", body: "We agree what will be built, how it fits your systems and how success is judged." },
      { title: "Build in stages", body: "You see working software early and give feedback as it develops." },
      { title: "Test and deploy", body: "We test with your real scenarios and release with training and support." },
      { title: "Support and improve", body: "We keep the system running and improve it as the business changes." },
    ],
    deliverables: [
      "A written scope and recommendation",
      "Working software deployed to your environment",
      "Integrations with the systems you already use",
      "Documentation and handover",
      "Support and maintenance arrangements",
    ],
    boundaries: [
      "Not every problem needs new software. We will recommend improving or integrating what you have where that serves you better.",
      "Timelines and costs are agreed per project after consultation. We do not publish prices.",
    ],
    faqs: [
      consultationFaq,
      {
        q: "What if I already have software?",
        a: "We can integrate with it, improve it or automate parts of the process around it. Replacing it is only one of the options.",
      },
      {
        q: "Who owns the software?",
        a: "Ownership and licensing are agreed in writing at the start of each engagement.",
      },
      {
        q: "Do you support the software after launch?",
        a: "Yes. Ongoing support and improvements are available and are agreed per engagement.",
      },
    ],
    related: ["services/technology-consulting", "services/systems-integration", "services/ai-development", "ai-agents"],
    seoTitle: "Custom Software Development in Durban | NextGen Intelligence",
    seoDescription:
      "Custom software development in Durban: business automation, dashboards, integrations and multi-tenant platforms. Free, no-obligation initial consultation.",
  },

  {
    slug: "technology-consulting",
    name: "Business and Technology Consulting",
    shortName: "Technology Consulting",
    icon: "compass",
    tagline: "Practical advice on where technology can reduce admin, cost and complexity.",
    benefit: "A clear view of what to fix first, from a free consultation.",
    heroTitle: "Start with a conversation, not a sales pitch.",
    heroLead:
      "We meet with your business, understand how it currently operates, identify inefficiencies and recommend practical technology improvements. The initial consultation is free and carries no obligation to proceed.",
    overview: [
      "Many businesses carry administrative effort, avoidable expense and complexity that they have stopped noticing. A short, structured look at how work actually flows often shows where software, automation or a simple change of process would help.",
      "The consultation lets you understand where technology could reduce administrative effort, unnecessary expenditure and operational complexity, and what it would take, before you commit to anything.",
    ],
    offerings: [
      { title: "Business process analysis", body: "Mapping how work really flows and where time and money are lost." },
      { title: "Technology review", body: "Assessing the systems you use today and how well they fit." },
      { title: "Requirements engineering", body: "Turning needs into a clear, testable specification." },
      { title: "Software architecture advice", body: "Choosing a sound technical approach before building." },
      { title: "Cloud infrastructure guidance", body: "Hosting, backup and security choices that suit your size." },
      { title: "Automation and AI opportunity assessment", body: "Identifying where automation or AI is worthwhile and where it is not." },
    ],
    approach: [
      { title: "Meet the business", body: "We learn how you operate, who does what and what frustrates your team." },
      { title: "Analyse operations", body: "We look at existing processes, systems and records." },
      { title: "Identify opportunities", body: "We find inefficiencies and where automation could help." },
      { title: "Recommend practical steps", body: "You receive options, including doing nothing new, with the trade-offs." },
      { title: "Decide freely", body: "You choose whether and how to proceed, with us or not." },
    ],
    deliverables: [
      "A summary of how the business operates today",
      "A list of inefficiencies and improvement opportunities",
      "Recommended next steps with trade-offs",
      "A proposed scope if you wish to proceed",
    ],
    boundaries: [
      "The initial consultation is free and without obligation.",
      "Recommendations are advice based on what we learn. We do not promise specific savings.",
    ],
    faqs: [
      consultationFaq,
      {
        q: "What should I prepare?",
        a: "Nothing formal. Tell us how the business runs, what takes the most time and which tools you use. Examples of reports or spreadsheets help.",
      },
      {
        q: "Will you always recommend building something?",
        a: "No. Sometimes the right answer is to improve, integrate or automate an existing process, or to change how the work is done.",
      },
    ],
    related: ["services/custom-software-development", "services/systems-integration", "services/ai-development", "services/cybersecurity-consulting"],
    seoTitle: "Business and Technology Consulting in Durban | NextGen",
    seoDescription:
      "Business and technology consulting for South African businesses. Free, no-obligation initial consultation to find where technology can cut admin and complexity.",
  },

  {
    slug: "systems-integration",
    name: "Systems Integration",
    shortName: "Systems Integration",
    icon: "network",
    tagline: "Connect the systems you already use so information is captured once.",
    benefit: "Less re-typing and fewer disconnected tools.",
    heroTitle: "Systems that talk to each other.",
    heroLead:
      "Disconnected tools force people to capture the same information several times. We connect your existing systems through APIs and safeguarded integrations so data flows where it is needed.",
    overview: [
      "Most businesses run several systems: point of sale, accounting, inventory, communication tools and spreadsheets. When they are not connected, staff become the integration, and errors follow.",
      "We assess what each system can expose, design the connection, and build and test it. Where a system offers no suitable interface, we say so and discuss alternatives.",
    ],
    offerings: [
      { title: "API development and integration", body: "Building and consuming APIs between your systems." },
      { title: "Workflow automation", body: "Triggering the next step automatically when something happens in another system." },
      { title: "Reporting across systems", body: "Combining data from several sources into one view." },
      { title: "Document processing", body: "Capturing information from documents into the systems that need it." },
      { title: "Messaging and payment integration", body: "Connecting customer messaging and payment providers to your operations." },
      { title: "Legacy system connection", body: "Linking older systems to modern tools in stages." },
    ],
    approach: [
      { title: "Map the systems", body: "We list what you use and how data currently moves between them." },
      { title: "Check what is possible", body: "We confirm which systems offer suitable APIs and permissions." },
      { title: "Design the integration", body: "We define what flows, when, in which direction and who can see it." },
      { title: "Build and test", body: "We test with realistic data and failure cases." },
      { title: "Monitor and support", body: "We monitor the connection and support it after launch." },
    ],
    deliverables: [
      "Integration design document",
      "Working, tested integrations",
      "Error handling and monitoring",
      "Documentation for your team",
    ],
    boundaries: [
      "Integration depends on the other system offering suitable APIs and permission to use them.",
      "We do not claim integrations that have not been built and verified.",
    ],
    faqs: [
      consultationFaq,
      {
        q: "What if a system has no API?",
        a: "We discuss alternatives, such as file exchange or replacing that part. We will not promise an integration that is not possible.",
      },
      {
        q: "Is my data safe in an integration?",
        a: "Integrations use limited, defined access and are designed with permissions and logging. We discuss the data involved before building.",
      },
    ],
    related: ["services/custom-software-development", "services/technology-consulting", "services/ai-development", "inventory-management"],
    seoTitle: "Systems Integration and API Development | NextGen Intelligence",
    seoDescription:
      "Connect your existing business systems with APIs and safeguarded integrations. Systems integration by NextGen Intelligence, Durban. Free initial consultation.",
  },

  {
    slug: "ai-development",
    name: "AI Development and Automation",
    shortName: "AI Development",
    icon: "bot",
    tagline: "AI and automation applied to specific business tasks, with people in control.",
    benefit: "Automate the repetitive work and keep human oversight.",
    heroTitle: "AI where it helps, and not where it doesn't.",
    heroLead:
      "We develop AI-assisted software and automation for defined business tasks such as document processing, customer messaging and reporting. Each solution is built around your process, with human approval, permissions and audit trails.",
    overview: [
      "AI is useful for specific, well-defined tasks. It is a poor fit for others. We help you tell the difference, and we build only where it will serve the business.",
      "We do not describe AI systems as autonomous or error-free. We test accuracy on your real examples, design for human review and escalate what the system cannot handle.",
    ],
    offerings: [
      { title: "AI agents", body: "Assistants that work in your approved systems for a defined job. See our AI agents page." },
      { title: "Document processing and extraction", body: "Reading invoices and other documents so staff review rather than type." },
      { title: "AI-assisted workflows", body: "Adding AI steps to existing business processes." },
      { title: "Computer vision", body: "Camera-based detection and monitoring for defined use cases." },
      { title: "Edge computing", body: "Running analysis on site hardware where appropriate." },
      { title: "Accuracy evaluation", body: "Testing AI output against real examples before and after release." },
    ],
    approach: [
      { title: "Assess suitability", body: "We decide with you whether AI is the right tool for the task." },
      { title: "Prepare data and access", body: "We agree what the system may read, and protect personal information." },
      { title: "Build a pilot", body: "We build a narrow version and test it on real examples." },
      { title: "Add controls", body: "We add approvals, role permissions, escalation and audit trails." },
      { title: "Release and monitor", body: "We release in stages and monitor accuracy and use." },
    ],
    deliverables: [
      "Suitability assessment",
      "A working, tested AI-assisted workflow",
      "Accuracy evaluation results on your examples",
      "Documentation of controls and escalation",
      "Monitoring and support",
    ],
    boundaries: [
      "AI output can be wrong. We design for review rather than promise perfect results.",
      "We do not claim AI can replace your staff.",
      "No accuracy figures are promised before testing on your data.",
    ],
    faqs: [
      consultationFaq,
      {
        q: "Which AI systems are already live?",
        a: "The AI WhatsApp ordering assistant for restaurants is live. Other solutions are built per business. See the AI agents page for status.",
      },
      {
        q: "Can you guarantee accuracy?",
        a: "No. We measure accuracy on your own examples and design the workflow so that people review what matters.",
      },
      {
        q: "Is my business data used to train public AI models?",
        a: "We agree how your data is handled in writing before work begins, and limit access to what the task needs.",
      },
    ],
    related: ["ai-agents", "services/systems-integration", "services/custom-software-development", "industrial-ai-monitoring"],
    seoTitle: "AI Development and Business Automation | NextGen Intelligence",
    seoDescription:
      "AI development and automation for defined business tasks, with human approval, permissions and audit trails. NextGen Intelligence, Durban. Free consultation.",
  },

  {
    slug: "cybersecurity-consulting",
    name: "Cybersecurity Consulting",
    shortName: "Cybersecurity",
    icon: "shield",
    tagline: "Authorised security assessments and practical recommendations.",
    benefit: "Find and prioritise weaknesses before someone else does.",
    heroTitle: "Security assessments, done with your written permission.",
    heroLead:
      "We provide authorised security assessments of applications and infrastructure, and report weaknesses with practical recommendations. Penetration testing is carried out only under a written scope of authorisation.",
    overview: [
      "Security reviews help a business understand where it is exposed and what to fix first. We work only on systems you own or are authorised to have tested, and we agree the scope in writing beforehand.",
      "We report findings clearly and recommend improvements. We do not promise that any system will be secure, because no assessment can guarantee that.",
    ],
    offerings: [
      { title: "Security assessments", body: "A structured review of your exposure against an agreed scope." },
      { title: "Application security reviews", body: "Reviewing web and mobile applications for common weaknesses." },
      { title: "Infrastructure security assessments", body: "Reviewing servers, networks and cloud configuration." },
      { title: "Authentication and access control reviews", body: "Checking how users sign in and what they can reach." },
      { title: "Logging and monitoring reviews", body: "Checking whether problems would be noticed and recorded." },
      { title: "Penetration testing", body: "Testing under a written scope of authorisation only." },
      { title: "Vulnerability reporting and recommendations", body: "A prioritised report with practical fixes." },
    ],
    approach: [
      { title: "Agree scope in writing", body: "We define what may be tested, when and by whom, and obtain written authorisation." },
      { title: "Assess", body: "We carry out the agreed review or test within that scope." },
      { title: "Report", body: "We document the vulnerabilities found and their priority." },
      { title: "Recommend", body: "We suggest practical improvements for your team to act on." },
    ],
    deliverables: [
      "Written scope of authorisation",
      "Vulnerability report with priorities",
      "Practical security improvement recommendations",
      "A walkthrough of findings with your team",
    ],
    boundaries: [
      "Assessments are authorised only. Penetration testing happens only under a written scope of authorisation.",
      "We do not claim security certifications.",
      "We do not publish completed engagements.",
      "We do not guarantee that any system will be secure.",
    ],
    faqs: [
      consultationFaq,
      {
        q: "Can you test our systems without telling us?",
        a: "No. We only test systems with the owner's written authorisation and an agreed scope.",
      },
      {
        q: "Do you hold security certifications?",
        a: "We do not claim any. We describe our services and what each engagement covers.",
      },
      {
        q: "Will an assessment make us secure?",
        a: "An assessment identifies weaknesses at a point in time and recommends fixes. It cannot guarantee security.",
      },
    ],
    related: ["services/technology-consulting", "services/systems-integration", "ai-vision-security"],
    seoTitle: "Cybersecurity Consulting and Security Assessments | NextGen",
    seoDescription:
      "Authorised security assessments, application reviews and penetration testing under a written scope. Cybersecurity consulting by NextGen Intelligence, Durban.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
