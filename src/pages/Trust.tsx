import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { pageMeta } from "@/content/meta";
import { site } from "@/content/site";

/**
 * Trust centre. Each topic separates CONTROLS IN PLACE (verifiable on this website or published
 * product evidence) from ENGINEERING OBJECTIVES. No certifications are claimed.
 */
const topics: { id: string; title: string; inPlace: string[]; objectives: string[] }[] = [
  {
    id: "website",
    title: "This website",
    inPlace: [
      "Served over HTTPS with HSTS, a strict Content Security Policy and other security headers.",
      "No analytics, advertising pixels or third-party tracking scripts; fonts are self-hosted.",
      "The contact form is validated on the server, rate-limited and protected against spam; it only reports success when the email provider confirms delivery.",
      "No secrets or API keys are included in the code sent to your browser.",
    ],
    objectives: ["Independent review of the site's security configuration before major releases."],
  },
  {
    id: "development",
    title: "Secure software development",
    inPlace: [
      "Code is version-controlled and reviewed; automated test suites run before changes are released.",
      "Secrets are kept in managed environment configuration, not in source code.",
    ],
    objectives: [
      "Security review of authentication, authorisation and data access for every significant change.",
      "Dependency monitoring and timely patching.",
    ],
  },
  {
    id: "access",
    title: "Authentication, access control and tenant isolation",
    inPlace: [
      "Our multi-tenant platforms scope business data to the signed-in organisation, with role-based permissions for owners, managers and staff.",
    ],
    objectives: [
      "Least-privilege access for every role and integration.",
      "Audit trails for sensitive actions across all platforms.",
    ],
  },
  {
    id: "ai",
    title: "Responsible AI and human oversight",
    inPlace: [
      "In our live WhatsApp ordering system, prices, options and availability come from the business's menu data, never from the AI model.",
    ],
    objectives: [
      "AI-generated information that affects money, engineering, security or operations is reviewed by a person before it is relied on.",
      "Agents act only within defined permissions and escalate to people when unsure.",
      "Ongoing evaluation of accuracy, with records of what an AI system did and why.",
    ],
  },
  {
    id: "biometrics",
    title: "Biometric data, cameras and location",
    inPlace: [
      "Biometric, camera and location features are only configured where the customer has a lawful basis and has informed the people concerned.",
    ],
    objectives: [
      "Clear retention limits, restricted access and human review for any identification capability.",
      "Facial recognition and number-plate recognition remain research capabilities until lawful processing, safeguards and accuracy are established.",
    ],
  },
  {
    id: "third-parties",
    title: "Third-party integrations",
    inPlace: [
      "Payment links are processed by the merchant's own payment provider; NextGen is not a bank or payment processor.",
      "WhatsApp messaging runs on Meta's WhatsApp Business Platform, subject to Meta's terms.",
    ],
    objectives: ["Documented data flows for every integration, shared with customers on request."],
  },
];

const Trust = () => (
  <Layout>
    <Seo {...pageMeta["/trust"]} />
    <PageHeader
      eyebrow="Trust and security"
      title="How we protect data, and where we're still improving."
      lead="We separate the controls we have in place from the engineering objectives we're working towards. We do not currently hold SOC 2, ISO 27001 or PCI DSS certification, and we won't imply that we do."
    />

    <section className="section">
      <div className="container-site grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <p className="eyebrow mb-4">On this page</p>
          <ul className="space-y-2 text-sm">
            {topics.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="text-muted-foreground hover:text-foreground">
                  {t.title}
                </a>
              </li>
            ))}
            <li>
              <a href="#vulnerability-disclosure" className="text-muted-foreground hover:text-foreground">
                Reporting a vulnerability
              </a>
            </li>
          </ul>
        </nav>
        <div className="min-w-0 space-y-12">
          {topics.map((t) => (
            <Reveal as="section" key={t.id} id={t.id} aria-labelledby={`${t.id}-h`} className="scroll-mt-24">
              <h2 id={`${t.id}-h`} className="text-2xl">
                {t.title}
              </h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold text-emerald-ink">Controls in place</h3>
                  <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-muted-foreground">
                    {t.inPlace.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-dashed border-border p-5">
                  <h3 className="text-sm font-semibold">Engineering objectives</h3>
                  <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-muted-foreground">
                    {t.objectives.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}

          <section id="vulnerability-disclosure" aria-labelledby="vd-h" className="scroll-mt-24 rounded-2xl border border-border bg-secondary/60 p-6 md:p-8">
            <h2 id="vd-h" className="text-2xl">
              Reporting a security vulnerability
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              If you believe you've found a security issue in this website or one of our platforms, please email{" "}
              <a href={`mailto:${site.email}?subject=Security%20report`} className="link-ink">
                {site.email}
              </a>{" "}
              with "Security report" in the subject. Include what you found, how to reproduce it and any affected URLs.
            </p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[15px] text-muted-foreground">
              <li>Please don't access, change or delete data that isn't yours, and stop as soon as you've confirmed the issue.</li>
              <li>Don't run denial-of-service, spam or social-engineering tests, and don't test GenBridge platforms through us.</li>
              <li>Give us reasonable time to investigate and fix the issue before sharing it publicly.</li>
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              We don't currently run a paid bug bounty. Machine-readable contact details are published at{" "}
              <a href="/.well-known/security.txt" className="link-ink">
                /.well-known/security.txt
              </a>
              .
            </p>
          </section>

          <p className="text-[15px] text-muted-foreground">
            Related:{" "}
            <Link to="/privacy" className="link-ink">
              Privacy Policy
            </Link>{" "}
            ·{" "}
            <Link to="/responsible-ai" className="link-ink">
              Responsible AI Policy
            </Link>{" "}
            ·{" "}
            <Link to="/acceptable-use" className="link-ink">
              Acceptable Use Policy
            </Link>
          </p>
        </div>
      </div>
    </section>
  </Layout>
);

export default Trust;
