import type { Faq } from "./types";

export const generalFaqs: { id: string; title: string; faqs: Faq[] }[] = [
  {
    id: "working-with-us",
    title: "Working with us",
    faqs: [
      {
        q: "Is the first consultation really free?",
        a: "Yes. The initial consultation is free and carries no obligation to start a project. We use it to understand how your business runs and to tell you honestly where technology would — and wouldn't — help.",
      },
      {
        q: "Do you only work with large companies?",
        a: "No. We work with independent businesses as well as larger organisations. Many of our products started as systems built for a single small business.",
      },
      {
        q: "Do I need a completely new system?",
        a: "Often not. Sometimes the best result comes from integrating systems you already use, automating one painful process or improving how information flows between teams.",
      },
      {
        q: "Where are you based, and do you work outside Durban?",
        a: "We're based in Durban, KwaZulu-Natal. Most of our work can be done remotely, and we travel for on-site analysis and deployments where needed.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing",
    faqs: [
      {
        q: "Why don't you publish prices?",
        a: "Our products are configured for each business — number of sites, integrations, hardware and support all change the cost. We'd rather quote accurately after a short conversation than publish a number that doesn't fit.",
      },
      {
        q: "Are third-party fees included?",
        a: "Usually not. Messaging fees charged by Meta for WhatsApp, payment-provider transaction fees and hardware are charged by those providers or quoted separately. We explain them upfront.",
      },
    ],
  },
  {
    id: "status",
    title: "Product status labels",
    faqs: [
      {
        q: "What do Live, In testing, In development, Roadmap and Research mean?",
        a: "Live means deployed and in use by businesses. In testing means built and being piloted. In development means actively being built. Roadmap means planned but not yet being built. Research means research and development, not a product or service.",
      },
      {
        q: "Why label features so carefully?",
        a: "Because you should know exactly what you're buying. We would rather show a feature as Roadmap than disappoint you after you sign.",
      },
    ],
  },
  {
    id: "genbridge",
    title: "GenBridge and Proplyst",
    faqs: [
      {
        q: "Who owns Proplyst?",
        a: "Proplyst, GenBridge Fleet Governance and GenBridge Construction are platforms of GENBRIDGE (Pty) Ltd, a separate South African technology company. Our founder is also involved in building GenBridge's platforms.",
      },
      {
        q: "Can I sign in to Proplyst from this website?",
        a: "Proplyst has its own website and sign-in at proplyst.co.za. We link to it, but this website does not share accounts or data with it.",
      },
    ],
  },
  {
    id: "data",
    title: "Data and security",
    faqs: [
      {
        q: "Who owns the data in systems you build?",
        a: "Your business data remains yours. Ownership, access and what happens to data at the end of an agreement are set out in writing in your service agreement.",
      },
      {
        q: "Do you hold security certifications?",
        a: "We do not currently hold SOC 2, ISO 27001 or PCI DSS certification. Our Trust and Security page sets out the controls we have in place and the objectives we're working towards.",
      },
    ],
  },
];
