import type { Article, ArticleSource } from "../types";

const ACCESSED = "2026-12-10";

const popiaAct: ArticleSource = {
  title: "Protection of Personal Information Act 4 of 2013",
  publisher: "South African Government (gov.za)",
  url: "https://www.gov.za/documents/protection-personal-information-act",
  accessed: ACCESSED,
};
const popiaS26: ArticleSource = {
  title: "POPIA section 26: Prohibition on processing of special personal information",
  publisher: "popia.co.za (Act text)",
  url: "https://popia.co.za/section-26-prohibition-on-processing-of-special-personal-information/",
  accessed: ACCESSED,
};
const popiaS57: ArticleSource = {
  title: "POPIA section 57: Processing subject to prior authorisation",
  publisher: "popia.co.za (Act text)",
  url: "https://popia.co.za/section-57-processing-subject-to-prior-authorisation/",
  accessed: ACCESSED,
};
const infoRegulator: ArticleSource = {
  title: "Information Regulator (South Africa)",
  publisher: "Information Regulator",
  url: "https://inforegulator.org.za/",
  accessed: ACCESSED,
};
const sacaaUas: ArticleSource = {
  title: "Unmanned Aircraft Systems",
  publisher: "South African Civil Aviation Authority",
  url: "https://www.caa.co.za/industry-information/uas/",
  accessed: ACCESSED,
};
const jetson: ArticleSource = {
  title: "Jetson Modules, Support, Ecosystem, and Lineup",
  publisher: "NVIDIA Developer",
  url: "https://developer.nvidia.com/embedded/jetson-modules",
  accessed: ACCESSED,
};

export const technologyArticles: Article[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "ai-cameras-industrial-construction-monitoring",
    title: "AI cameras and industrial construction monitoring",
    description:
      "How IP cameras, edge processing and cloud events give construction teams a visual record of progress, and where computer vision stops and qualified people take over.",
    summary:
      "Cameras on an industrial site can do more than record footage. Combined with edge processing and a central dashboard, they give project teams a dated visual record and a way to compare planned and observed progress. They do not replace inspectors, engineers or safety officers.",
    category: "Industrial AI",
    published: "2026-12-10",
    updated: "2026-12-10",
    readingMinutes: 5,
    author: "NextGen Intelligence",
    schemaType: "TechArticle",
    related: ["ai-vision-security", "industrial-ai-monitoring", "construction-visualisation"],
    sections: [
      {
        id: "why-cameras",
        heading: "Why cameras on a construction site",
        blocks: [
          {
            p: "Industrial construction projects, such as storage tanks, structural steel and plant installations, run across long programmes with many contractors on site. Project managers are rarely able to be on site every day, and written daily reports vary in detail and quality. A camera does not get tired, does not forget what it saw and keeps a dated image of the work as it stood.",
          },
          {
            p: "The value is not the footage itself. Hours of recorded video are of little use if nobody watches them. The value comes from turning what the camera sees into short, searchable events and a reliable timeline that a project team can review in minutes.",
          },
        ],
      },
      {
        id: "hardware",
        heading: "The hardware: IP, PoE and PTZ cameras",
        blocks: [
          {
            p: "Most site monitoring today uses IP cameras, which send video over a standard network instead of analogue cable. Three terms come up often:",
          },
          {
            ul: [
              "IP camera: a networked camera that streams video, usually over RTSP or a similar protocol, to a recorder or processing unit.",
              "PoE (Power over Ethernet): one network cable carries both data and power, which reduces cabling and the number of power points needed on a mast or structure.",
              "PTZ (pan, tilt, zoom): a motorised camera that can be pointed and zoomed remotely or follow preset positions, useful for covering a large laydown area or a tall structure from one mounting point.",
            ],
          },
          {
            p: "Fixed cameras suit a defined view, such as a gate, a tank foundation or a fabrication bay. PTZ cameras suit wide areas where the point of interest changes as the work moves. Camera choice should follow the questions the project needs answered, not the other way round.",
          },
        ],
      },
      {
        id: "edge-and-cloud",
        heading: "Edge processing and cloud events",
        blocks: [
          {
            p: "Sending continuous high-resolution video from a remote site to the cloud is expensive and often impossible on the available connection. Edge processing addresses this. A small computer on site, for example a module from NVIDIA's [Jetson range](https://developer.nvidia.com/embedded/jetson-modules), which NVIDIA describes as bringing accelerated AI performance to the edge, runs the analysis locally next to the cameras.",
          },
          {
            p: "The edge unit only sends what matters: an event with a timestamp, the camera it came from and a still image or short clip. The full recording can stay on a local recorder for the agreed retention period. The central dashboard then holds a compact, searchable history of events across one or many sites.",
          },
          {
            callout:
              "Our AI camera monitoring platform is live and has been implemented with Bevline, Kukhanya Kabusha, Premium Structures and Ophezulu. Person, vehicle and intrusion detection are in development. Industrial AI progress monitoring, including edge processing and centralised dashboards, is in development.",
            title: "Where NextGen stands",
          },
        ],
      },
      {
        id: "progress",
        heading: "Historical records and planned versus observed progress",
        blocks: [
          {
            p: "A dated image archive answers practical questions: when was the ring beam poured, when did the first shell course go up, when did the scaffolding come down. Those answers matter in progress meetings, in claims and when a dispute arises about what happened on a given day.",
          },
          {
            p: "The next step is comparing what the programme says should have happened with what the cameras observed. On a welded steel tank, for example, the visible stages are broadly predictable:",
          },
          {
            ol: [
              "Foundation and ring beam.",
              "Floor plates laid and welded.",
              "Shell courses erected, course by course.",
              "Roof structure and roof plates.",
              "Nozzles, stairways, platforms and fittings.",
              "Testing, coating and handover preparation.",
            ],
          },
          {
            p: "A monitoring system can record which stage appears to be under way and flag when observed progress falls behind the planned date. That flag is a prompt for a conversation with the contractor, not a measurement that replaces the quantity surveyor or the project manager.",
          },
        ],
      },
      {
        id: "limits",
        heading: "What computer vision cannot do",
        blocks: [
          {
            p: "It is important to be clear about the limits. A camera sees the surface of the work from a fixed angle. It cannot certify weld quality, carry out or replace non-destructive testing (NDT) such as radiography or ultrasonic testing, confirm dimensional tolerances, or decide whether work complies with a design code or a safety standard.",
          },
          {
            callout:
              "Quality, compliance and safety decisions remain with qualified personnel: inspectors, engineers, NDT technicians and safety officers. Camera analytics can support their work by showing when and where something happened. They cannot sign it off.",
            title: "Qualified people decide",
          },
          {
            p: "Detection models also make mistakes. Dust, glare, rain, night conditions and unusual equipment can cause missed events and false alerts. Any alert that leads to action should be reviewed by a person first.",
          },
        ],
      },
      {
        id: "site-realities",
        heading: "Connectivity, power and privacy on site",
        blocks: [
          {
            p: "Two practical constraints decide whether a site system works: connectivity and power. Many industrial sites have weak mobile signal, and load-shedding or generator changeovers interrupt supply. A sound design plans for both: local recording that continues when the link drops, events that queue and upload when it returns, and backup power such as a UPS or solar with batteries for the cameras and edge unit.",
          },
          {
            p: "Workers will appear on camera, and images of identifiable people are personal information under the [Protection of Personal Information Act 4 of 2013](https://www.gov.za/documents/protection-personal-information-act) (POPIA). The site owner, as responsible party, needs a defined purpose for the monitoring, clear notice to workers and visitors, controlled access to recordings and a retention period that is no longer than necessary. Progress monitoring should be designed to look at the work, not to track individuals.",
          },
        ],
      },
      {
        id: "next",
        heading: "Further reading",
        blocks: [
          {
            ul: [
              "[AI vision and security](/solutions/ai-vision-security): our live camera monitoring platform and the features in development.",
              "[Industrial AI monitoring](/solutions/industrial-ai-monitoring): progress monitoring for industrial and construction sites, in development.",
              "[Construction visualisation](/solutions/construction-visualisation): visual models that help teams plan and explain the work.",
              "[Responsible AI surveillance and privacy](/insights/responsible-ai-surveillance-privacy): how POPIA applies to camera systems.",
              "[Contact us](/contact) to discuss a site.",
            ],
          },
        ],
      },
    ],
    sources: [popiaAct, jetson],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "responsible-ai-surveillance-privacy",
    title: "Responsible AI surveillance and privacy",
    description:
      "How POPIA applies to AI camera systems in South Africa: lawful processing, biometrics as special personal information, prior authorisation, retention and human review.",
    summary:
      "AI makes camera systems more useful and more intrusive at the same time. In South Africa, the Protection of Personal Information Act sets the rules for both. This article sets out the main obligations and the design choices that keep a monitoring system lawful and proportionate.",
    category: "Security and privacy",
    published: "2026-12-10",
    updated: "2026-12-10",
    readingMinutes: 6,
    author: "NextGen Intelligence",
    schemaType: "Article",
    related: ["ai-vision-security", "services/cybersecurity-consulting"],
    sections: [
      {
        id: "why-it-matters",
        heading: "Why AI changes the privacy question",
        blocks: [
          {
            p: "A conventional camera records. Someone has to watch the footage for it to reveal anything. An AI-enabled camera interprets: it can detect a person, follow movement, read a number plate or, in some systems, compare a face against a database. Each step adds usefulness and adds risk to the people being recorded.",
          },
          {
            p: "In South Africa, images of identifiable people are personal information, and the [Protection of Personal Information Act 4 of 2013](https://www.gov.za/documents/protection-personal-information-act) (POPIA) governs how it may be collected, used, stored and destroyed. The [Information Regulator](https://inforegulator.org.za/) is the independent body that monitors and enforces compliance with POPIA.",
          },
          {
            callout:
              "This article is general information, not legal advice. Each deployment should be assessed on its own facts, ideally with your Information Officer and legal adviser.",
            title: "Not legal advice",
          },
        ],
      },
      {
        id: "conditions",
        heading: "The conditions for lawful processing",
        blocks: [
          {
            p: "POPIA sets out eight conditions for the lawful processing of personal information. Applied to a camera system, they translate into practical questions:",
          },
          {
            ul: [
              "Accountability: who is the responsible party, and who answers for the system?",
              "Processing limitation: is the monitoring justified on a lawful ground, and is it no more than necessary for the purpose?",
              "Purpose specification: is the purpose defined and documented, and is footage kept no longer than that purpose requires?",
              "Further processing limitation: will footage be used only for purposes compatible with the original one?",
              "Information quality: are alerts and records accurate enough to act on?",
              "Openness: are people told that monitoring takes place, by whom and why?",
              "Security safeguards: is footage protected against loss, unauthorised access and tampering?",
              "Data subject participation: can a person request access to footage of themselves, and correction where appropriate?",
            ],
          },
        ],
      },
      {
        id: "biometrics",
        heading: "Biometrics and special personal information",
        blocks: [
          {
            p: "POPIA treats some information as special personal information. [Section 26](https://popia.co.za/section-26-prohibition-on-processing-of-special-personal-information/) prohibits processing personal information concerning, among other things, the race or ethnic origin, health or biometric information of a data subject, and information about criminal behaviour, subject to section 27. Sections 27 to 33 set out the general and specific authorisations under which such information may nonetheless be processed.",
          },
          {
            p: "Facial recognition works by creating a biometric template of a face, which places it squarely in this category. A system that classifies people by apparent race, or that infers health conditions, would also touch special personal information. These are not features to switch on casually.",
          },
          {
            callout:
              "Facial recognition, number plate recognition (ANPR) and watchlists are research topics at NextGen. They are not products we offer, and identification of individuals is not part of our live camera monitoring capabilities.",
            title: "Our position",
          },
        ],
      },
      {
        id: "prior-authorisation",
        heading: "When prior authorisation may be required",
        blocks: [
          {
            p: "[Section 57](https://popia.co.za/section-57-processing-subject-to-prior-authorisation/) requires a responsible party to obtain prior authorisation from the Regulator, in terms of section 58, before certain processing. The categories include processing unique identifiers for a purpose other than the one for which they were collected with the aim of linking them with information processed by other responsible parties, processing information on criminal behaviour or on unlawful or objectionable conduct on behalf of third parties, processing for credit reporting, and transferring special personal information or children's information to a third party in a foreign country without an adequate level of protection.",
          },
          {
            p: "Some surveillance designs can fall into these categories. A shared watchlist of alleged offenders operated for several clients, or a cloud service that sends biometric data to a country without adequate protection, are examples worth assessing carefully before any build begins.",
          },
        ],
      },
      {
        id: "design",
        heading: "Design choices that keep a system proportionate",
        blocks: [
          {
            h3: "Purpose limitation and retention",
          },
          {
            p: "Write down why the system exists, for example perimeter security after hours or construction progress records, and configure it for that purpose only. Set a retention period, delete footage automatically when it expires, and keep only the clips linked to a real incident for longer.",
          },
          {
            h3: "Signage and notice",
          },
          {
            p: "People should know they are being recorded before they enter the area. Signage should name the responsible party, state the purpose and say how to make an enquiry. Employees should also be told through workplace policy.",
          },
          {
            h3: "Human review of alerts",
          },
          {
            p: "An AI alert is a prompt, not a finding. A trained person should review every alert before anyone is confronted, disciplined or reported. Decisions that affect a person should never rest on an automated detection alone.",
          },
          {
            h3: "Accuracy and bias",
          },
          {
            p: "Detection models perform differently in different lighting, weather and camera angles, and face-related models have been widely criticised for uneven accuracy across groups of people. Test a system in the conditions where it will be used, keep records of false alerts and adjust or switch off features that do not perform.",
          },
          {
            h3: "Access control",
          },
          {
            p: "Limit who can view live and recorded footage, use individual accounts rather than shared logins, log who viewed or exported what, and protect exports. Footage of a security incident is itself sensitive information.",
          },
        ],
      },
      {
        id: "public-spaces",
        heading: "No indiscriminate public surveillance",
        blocks: [
          {
            p: "A camera aimed at your own gate, yard or construction site serves a defined purpose. A system that sweeps a public street, records everyone who passes and attempts to identify them is a different matter. It is hard to show that such processing is necessary and proportionate, and it can erode trust in a community. We do not design systems for indiscriminate public surveillance, and we recommend that clients point cameras at the area they are responsible for and mask views of neighbouring property and public space where possible.",
          },
        ],
      },
      {
        id: "next",
        heading: "Further reading",
        blocks: [
          {
            ul: [
              "[AI vision and security](/solutions/ai-vision-security): what our camera monitoring platform does today, and what is in development or research.",
              "[Cybersecurity consulting](/services/cybersecurity-consulting): help with securing camera networks, access control and data handling.",
              "[AI cameras and industrial construction monitoring](/insights/ai-cameras-industrial-construction-monitoring).",
              "The [Information Regulator](https://inforegulator.org.za/) publishes guidance and registration requirements for Information Officers.",
            ],
          },
        ],
      },
    ],
    sources: [popiaAct, popiaS26, popiaS57, infoRegulator],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "autonomous-drones-industry-collaboration",
    title: "Autonomous drone technology and industry collaboration",
    description:
      "Drone use cases, South African civil aviation rules under Part 101, why BVLOS remains constrained, and why NextGen's drone work is research done in partnership.",
    summary:
      "Drones promise faster inspections, better security patrols and new ways to move urgent goods. In South Africa they are regulated aircraft, and commercial operation requires certificates that take time and capability to obtain. NextGen's drone work is research only, and we are looking for partners.",
    category: "Research",
    published: "2026-12-10",
    updated: "2026-12-10",
    readingMinutes: 5,
    author: "NextGen Intelligence",
    schemaType: "Article",
    related: ["drone-systems", "ai-vision-security", "industrial-ai-monitoring"],
    sections: [
      {
        id: "position",
        heading: "Our position first",
        blocks: [
          {
            callout:
              "NextGen's drone systems work is research and development. We do not offer a commercial drone service, we have not deployed drones at any client, and we do not hold aviation certificates. Anything we fly in future would be with, or through, appropriately certified operators.",
            title: "Research only",
          },
          {
            p: "We state this up front because the drone industry attracts bold claims. Our interest is in the software side: mission planning, computer vision on aerial imagery and how drone data could feed the monitoring and reporting systems we already build.",
          },
        ],
      },
      {
        id: "use-cases",
        heading: "Where drones could add value",
        blocks: [
          {
            ul: [
              "Security: scheduled or alarm-triggered patrols of large perimeters, such as farms, mines, solar plants and industrial yards, where fixed cameras leave gaps.",
              "Inspection: roofs, tanks, towers, pipelines and structures that are slow, costly or dangerous to inspect with rope access or scaffolding.",
              "Construction progress: regular aerial images and survey data that show the whole site, complementing fixed cameras on the ground.",
              "Medical logistics: moving samples, blood products or medicines between facilities where roads are slow or unreliable.",
              "Last-mile delivery: small parcels over short distances, which remains the most heavily constrained by regulation, safety and public acceptance.",
            ],
          },
          {
            p: "Several of these, particularly patrols, logistics and delivery, only become practical at scale if aircraft can fly beyond the pilot's line of sight. That is exactly where regulation is strictest.",
          },
        ],
      },
      {
        id: "regulation",
        heading: "How South Africa regulates drones",
        blocks: [
          {
            p: "The South African Civil Aviation Authority (SACAA) regulates unmanned aircraft under Part 101 of the Civil Aviation Regulations. According to [SACAA's unmanned aircraft systems page](https://www.caa.co.za/industry-information/uas/), Part 101 covers commercial, corporate, non-profit and private operations, while excluding categories such as autonomous aircraft, model aircraft and toy aircraft.",
          },
          {
            p: "For commercial operation, the SACAA page lists the following approvals:",
          },
          {
            ul: [
              "An Air Service Licence.",
              "An operating certificate for the unmanned aircraft systems operator (SACAA's page refers to it as the UASOC; it has commonly been called the ROC, or RPAS Operator Certificate).",
              "A Letter of Approval for the aircraft, which must be approved for use by SACAA.",
              "A Remote Pilot Licence for each pilot, which SACAA says requires, among other things, training at an approved training organisation, a medical assessment, a practical assessment and a radiotelephony examination.",
              "A Certificate of Registration for the aircraft.",
            ],
          },
          {
            p: "Corporate and non-profit operations need the same approvals except the Air Service Licence. Private, non-commercial flying has fewer formal approvals but tight operating limits. All operators must keep away from aerodromes and controlled, restricted or prohibited airspace unless SACAA approves, and must not fly above 150 ft without approval.",
          },
          {
            callout:
              "Regulations and terminology change. Always confirm current requirements directly with SACAA before planning any operation.",
            title: "Check the current rules",
          },
        ],
      },
      {
        id: "bvlos",
        heading: "Why beyond visual line of sight is hard",
        blocks: [
          {
            p: "Most of the ambitious use cases need beyond visual line of sight (BVLOS) flight. SACAA's page states that the aircraft should be kept within visual line of sight, and that UAS operations are currently limited to radio line-of-sight operations, with beyond radio line-of-sight reserved for future use. In practice, any operation further than that should be treated as exceptional and discussed with SACAA early.",
          },
          {
            p: "The reasons are sound. Without a pilot watching, the aircraft must detect and avoid other aircraft, handle lost communication links safely, and fly over people and property only with a demonstrated level of reliability. Building that safety case takes engineering evidence, operating procedures and a track record. It is not something software alone can provide.",
          },
        ],
      },
      {
        id: "simulation",
        heading: "Simulation first",
        blocks: [
          {
            p: "Our research runs in simulation before anything flies. Simulated missions let us test route planning, geofencing, return-to-home behaviour and image analysis repeatedly, including failure cases such as lost links, low batteries and strong wind, without putting anyone at risk or breaking any rule.",
          },
          {
            p: "Simulation has limits. Real sensors, weather and radio conditions differ from any model. That is why the next step after simulation is controlled testing with a certified partner, under their certificates and procedures, not ours.",
          },
        ],
      },
      {
        id: "partnerships",
        heading: "Why partnerships matter",
        blocks: [
          {
            p: "No single company is likely to hold every capability a useful drone service needs: certified operations, airworthy aircraft, trained pilots, insurance, domain knowledge of the asset being inspected or protected, and the software that turns aerial data into decisions. Partnerships let each party contribute what it does well without pretending to be something it is not.",
          },
          {
            p: "We are interested in hearing from certified drone operators, training organisations, hardware suppliers, universities and asset owners who have a real problem that aerial data could help solve.",
          },
        ],
      },
      {
        id: "next",
        heading: "Work with us",
        blocks: [
          {
            ul: [
              "[Strategic partnerships](/partnerships): propose a research collaboration or pilot with a certified operator.",
              "[Drone systems research](/solutions/drone-systems): what we are exploring and what we are not offering.",
              "[AI vision and security](/solutions/ai-vision-security) and [Industrial AI monitoring](/solutions/industrial-ai-monitoring): the ground-based systems drone data could complement.",
              "[SACAA unmanned aircraft systems](https://www.caa.co.za/industry-information/uas/): the regulator's current requirements.",
            ],
          },
        ],
      },
    ],
    sources: [sacaaUas],
  },
];
