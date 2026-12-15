import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/site/Seo";
import { Reveal } from "@/components/site/Reveal";
import { StatusBadge } from "@/components/site/StatusBadge";
import { FlowIllustration } from "@/components/site/FlowIllustration";
import { BulletList } from "@/components/site/Blocks";
import { pageMeta } from "@/content/meta";
import { namedClientsFor } from "@/content/clients";

const partnerTypes = [
  "Security companies",
  "Armed response companies",
  "Industrial organisations",
  "Construction companies",
  "Medical logistics companies",
  "Retailers",
  "Logistics and distribution businesses",
  "Infrastructure operators",
  "Engineering companies",
  "Technology manufacturers",
  "Research institutions",
];

const tracks = [
  {
    id: "security",
    title: "Security industry collaboration",
    intro:
      "We want to work with security companies to understand their operational requirements and develop technology that complements their existing systems. Where suitable integrations aren't available, we can explore purpose-built applications.",
    items: [
      "Drone-assisted security monitoring",
      "Perimeter assessment and incident verification",
      "Situational awareness for responders",
      "Security control room integration",
      "Coordinated camera and aerial monitoring",
      "AI-assisted event analysis and operator dashboards",
      "Integration with existing security applications",
    ],
  },
  {
    id: "industrial",
    title: "Industrial and construction collaboration",
    intro:
      "Our implemented camera monitoring work gives us practical experience of site conditions, connectivity and visual records — a foundation for exploring aerial monitoring. Drones have not been deployed at these businesses.",
    items: [
      "Industrial site inspections and large-site visual assessments",
      "Construction progress monitoring and aerial documentation",
      "Tank inspection support and infrastructure monitoring",
      "Integration with fixed-camera monitoring",
      "Digital twin visualisation and remote project visibility",
    ],
  },
  {
    id: "logistics",
    title: "Logistics and medical collaboration",
    intro: "Research opportunities in time-critical and last-mile delivery, built on mission planning and fleet-coordination software.",
    items: [
      "Medical sample transport and urgent medical deliveries",
      "Last-mile, retail and distribution deliveries",
      "Intelligent route planning and automated dispatch",
      "Fleet coordination and ground-control software",
    ],
  },
];

const Partnerships = () => {
  const cameraClients = namedClientsFor("ai-vision-security").map((c) => c.name);
  return (
    <Layout>
      <Seo {...pageMeta["/partnerships"]} />
      <header className="dark-surface grid-hairline-dark border-b border-white/5">
        <div className="container-site grid items-center gap-12 pb-16 pt-14 md:pb-24 md:pt-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="reveal">
            <p className="eyebrow mb-5">Strategic partnerships and autonomous systems</p>
            <h1 className="text-4xl leading-[1.08] md:text-[3.25rem]">Strategic Partnerships and Autonomous Systems</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral md:text-xl">
              NextGen Intelligence is exploring the next generation of intelligent aerial systems, combining artificial intelligence, computer
              vision, autonomous mission planning and enterprise software integration. We are interested in collaborating with organisations
              seeking to develop practical applications for drone technology across security, industrial operations, logistics and
              infrastructure.
            </p>
            <div className="mt-6">
              <StatusBadge status="research" />
              <span className="ml-3 text-sm text-neutral">Autonomous drone systems are a research and development initiative, not a commercial service.</span>
            </div>
          </div>
          <div className="reveal [animation-delay:80ms]">
            <FlowIllustration id="drone-mission" />
          </div>
        </div>
      </header>

      <section className="section border-b border-border">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <h2 className="text-3xl leading-tight md:text-[2.25rem]">Who we want to work with</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Organisations with real operational problems that aerial and AI systems could help solve.
            </p>
          </Reveal>
          <Reveal delay={60}>
            <ul className="flex flex-wrap gap-2">
              {partnerTypes.map((p) => (
                <li key={p} className="rounded-full border border-border bg-card px-3.5 py-2 text-sm">
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-site space-y-14">
          {tracks.map((t, i) => (
            <Reveal as="section" key={t.id} id={t.id} aria-labelledby={`${t.id}-h`} className="grid scroll-mt-24 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div>
                <span className="font-mono text-xs text-emerald-ink">0{i + 1}</span>
                <h2 id={`${t.id}-h`} className="mt-3 text-2xl md:text-3xl">
                  {t.title}
                </h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{t.intro}</p>
                {t.id === "industrial" && cameraClients.length > 0 && (
                  <p className="mt-4 text-sm text-muted-foreground">
                    AI camera monitoring implementations include work with {cameraClients.join(", ").replace(/, ([^,]*)$/, " and $1")}.
                  </p>
                )}
              </div>
              <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <h3 className="text-sm font-semibold">Potential applications</h3>
                <BulletList items={t.items} className="mt-4" />
              </div>
            </Reveal>
          ))}
          <p className="max-w-3xl border-t border-border pt-8 text-sm leading-relaxed text-muted-foreground">
            All commercial drone flight operations remain subject to South African civil aviation approvals, operating requirements and
            appropriately authorised partners. We do not currently hold aviation operating certificates or commercial authorisations, and
            prospective partners are not presented as customers.
          </p>
        </div>
      </section>

      <section className="dark-surface grid-hairline-dark" aria-labelledby="partner-cta">
        <div className="container-site py-16 md:py-20">
          <h2 id="partner-cta" className="max-w-2xl text-3xl leading-tight md:text-4xl">
            Build the next generation of intelligent systems with us.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-neutral">
            We welcome collaboration with security providers, industrial organisations, logistics companies, research institutions and
            technology partners interested in developing practical applications for artificial intelligence, computer vision and autonomous
            systems.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 [&_a]:h-auto [&_a]:min-h-11 [&_a]:max-w-full [&_a]:whitespace-normal [&_a]:py-2.5 [&_a]:text-left">
            <Button asChild size="lg">
              <Link to="/contact?topic=partnership">
                Explore partnership opportunities <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outlineDark">
              <Link to="/contact?topic=research-partnership">Discuss a research collaboration</Link>
            </Button>
            <Button asChild size="lg" variant="outlineDark">
              <Link to="/contact">Contact NextGen Intelligence</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Partnerships;
