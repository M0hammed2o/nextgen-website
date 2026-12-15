import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/site/Seo";
import { SectionHeading } from "@/components/site/PageHeader";
import { SolutionBadge, StageBadge, StatusBadge } from "@/components/site/StatusBadge";
import { SolutionIcon } from "@/components/site/SolutionIcon";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { EcosystemDiagram } from "@/components/site/EcosystemDiagram";
import { FlowIllustration } from "@/components/site/FlowIllustration";
import { StepList } from "@/components/site/Blocks";
import { posHighlights, solutionIndex } from "@/content/generated/index-data";
const getSolution = (slug: string) => solutionIndex.find((s) => s.slug === slug);
import { projects } from "@/content/projects";
import { categoryLabels, clients, namedClients } from "@/content/clients";
import { capabilities, industries, methodology, researchAreas } from "@/content/company";
import { pageMeta } from "@/content/meta";
import { platformUrls } from "@/content/site";
import { asset } from "@/lib/asset";

const featuredSlugs = ["whatsapp-ordering", "proplyst", "fleet-governance", "construction", "industrial-ai-monitoring", "ai-vision-security"];

const Index = () => {
  const pos = getSolution("restaurant-pos");
  const featured = featuredSlugs.map((s) => getSolution(s)).filter(Boolean) as NonNullable<ReturnType<typeof getSolution>>[];
  const work = projects.slice(0, 3);
  const spotlight = ["hmh", "bevline", "paintech"].map((id) => clients.find((c) => c.id === id)!).filter(Boolean);

  return (
    <Layout>
      <Seo {...pageMeta["/"]} />

      {/* A. Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="grid-hairline pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
        <div className="container-site relative grid items-center gap-12 pb-20 pt-12 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-24">
          <div className="reveal">
            <p className="eyebrow mb-6">Software engineering · AI · Automation — Durban, South Africa</p>
            <h1 className="text-[2.7rem] leading-[1.02] sm:text-6xl lg:text-[3.9rem] xl:text-[4.25rem]">
              Intelligent technology. <span className="text-emerald-ink">Better business.</span>
            </h1>
            <p className="lead mt-6 max-w-xl">
              NextGen Intelligence develops software, artificial intelligence and automation that help organisations simplify complex
              operations, remove unnecessary administration and make better decisions — from a single restaurant to an industrial site.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/solutions">
                  Explore our solutions <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/contact?topic=general-consultation">Book a free consultation</Link>
              </Button>
            </div>
            <dl className="mt-10 grid max-w-xl grid-cols-1 gap-5 border-t border-border pt-6 text-sm sm:grid-cols-3">
              {[
                ["What we build", "Platforms, AI agents and integrations"],
                ["Who it's for", "Small businesses to enterprises"],
                ["How we start", "A free look at your operations"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">{k}</dt>
                  <dd className="mt-1 font-medium text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="reveal [animation-delay:90ms]">
            <EcosystemDiagram />
          </div>
        </div>
      </section>

      {/* Client showcase */}
      <section aria-labelledby="clients-heading" className="border-b border-border bg-card">
        <div className="container-site py-14 md:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <h2 id="clients-heading" className="text-2xl md:text-3xl">
                Technology supporting real businesses.
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-muted-foreground">
                From construction and industrial engineering to property management, manufacturing, retail and fitness, NextGen Intelligence
                develops and implements software designed around real operational requirements.
              </p>
              <Link to="/our-work" className="link-ink mt-5 inline-flex items-center gap-1 text-[15px]">
                See client implementations <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div>
              <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
                {namedClients.map((c) => (
                  <li key={c.id} className="flex min-h-[76px] flex-col justify-center bg-background px-4 py-3">
                    <span className="text-[15px] font-semibold leading-tight tracking-[-0.01em] text-charcoal">{c.name}</span>
                    <span className="mt-1 text-[11.5px] leading-tight text-muted-foreground">{c.categories.map((k) => categoryLabels[k]).join(" · ")}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted-foreground">
                Also used by privately operated fitness facilities, and by property owners, landlords and companies on Proplyst (a GenBridge platform).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* B. Capabilities */}
      <section className="section" aria-labelledby="cap-title">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="Core capabilities"
              title={<span id="cap-title">One engineering partner, six disciplines.</span>}
              lead="We combine product engineering with an understanding of how businesses actually run — so the technology fits the operation, not the other way round."
            />
          </Reveal>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c, i) => (
              <Reveal as="li" key={c.id} delay={(i % 3) * 50} className="flex flex-col bg-card p-7">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-charcoal">
                  <SolutionIcon name={c.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-lg leading-snug">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{c.body}</p>
                <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-5 text-sm">
                  {c.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="link-ink inline-flex items-center gap-1">
                        {l.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* C. Featured platforms */}
      <section className="section border-y border-border bg-card" aria-labelledby="platforms-title">
        <div className="container-site">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Featured platforms"
              title={<span id="platforms-title">Platforms shaped by real operations.</span>}
              lead="Each platform shows exactly what is live, in testing, in development or on the roadmap."
            />
            <Link to="/solutions" className="link-ink inline-flex shrink-0 items-center gap-1 text-[15px]">
              All solutions <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          {pos && (
            <Reveal className="mt-12 grid overflow-hidden rounded-2xl border border-border bg-background lg:grid-cols-[1fr_1fr]">
              <div className="flex flex-col p-7 md:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-charcoal">
                    <SolutionIcon name={pos.icon} className="h-5 w-5" />
                  </span>
                  <SolutionBadge solution={pos} />
                </div>
                <h3 className="mt-6 text-2xl md:text-3xl">NextGen Restaurant POS</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">{pos.tagline}</p>
                <ul className="mt-6 divide-y divide-border border-y border-border text-[15px]">
                  {posHighlights.map((f) => (
                    <li key={f.name} className="flex items-center justify-between gap-4 py-3">
                      {f.name}
                      <StatusBadge status={f.status} />
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  <Link to="/solutions/restaurant-pos" className="link-ink inline-flex items-center gap-1 text-[15px]">
                    Restaurant POS <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link to="/solutions/whatsapp-ordering" className="link-ink inline-flex items-center gap-1 text-[15px]">
                    AI WhatsApp Ordering <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <figure className="flex items-start justify-center gap-4 bg-[#E6EBE8] p-6 sm:p-8">
                <img
                  src={asset("/screens/restaurant-whatsapp-ordering.webp")}
                  alt="WhatsApp ordering conversation with the AI assistant building an order from a demo menu."
                  width={780}
                  height={2090}
                  loading="lazy"
                  decoding="async"
                  className="h-[380px] w-auto rounded-[22px] border-[6px] border-charcoal bg-white object-cover object-top shadow-[0_24px_50px_-22px_rgba(32,36,38,0.5)]"
                />
                <img
                  src={asset("/screens/restaurant-kitchen-ticket.webp")}
                  alt="Kitchen ticket for the same demo order with options and a customer note."
                  width={1040}
                  height={1600}
                  loading="lazy"
                  decoding="async"
                  className="mt-12 hidden w-[180px] rounded-lg bg-white shadow-[0_18px_40px_-20px_rgba(32,36,38,0.45)] sm:block"
                />
                <figcaption className="sr-only">Real output from the ordering platform using a demo menu.</figcaption>
              </figure>
            </Reveal>
          )}

          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 3) * 50}>
                <Link to={`/solutions/${s.slug}`} className="card-quiet card-hover group flex h-full flex-col bg-background p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-charcoal">
                      <SolutionIcon name={s.icon} className="h-5 w-5" />
                    </span>
                    <SolutionBadge solution={s} />
                  </div>
                  <h3 className="mt-6 text-lg">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.tagline}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-emerald-ink">
                    Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            Proplyst and GenBridge Fleet Governance are platforms of GENBRIDGE (Pty) Ltd.{" "}
            <a href={platformUrls.proplyst} target="_blank" rel="noopener noreferrer" className="link-ink inline-flex items-center gap-1">
              Visit Proplyst <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </p>
        </div>
      </section>

      {/* D. Industries */}
      <section className="section" aria-labelledby="ind-title">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="Industries we serve"
              title={<span id="ind-title">The problems we solve, industry by industry.</span>}
            />
          </Reveal>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind, i) => (
              <Reveal as="li" key={ind.id} delay={(i % 4) * 40} className="card-quiet flex flex-col p-6">
                <h3 className="text-lg">{ind.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground">The problem: </span>
                  {ind.problem}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground">What we build: </span>
                  {ind.approach}
                </p>
                <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-5 text-sm">
                  {ind.page && (
                    <li>
                      <Link to={ind.page} className="link-ink font-semibold">
                        Industry overview
                      </Link>
                    </li>
                  )}
                  {ind.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="link-ink">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* E. Approach */}
      <section className="dark-surface section" aria-labelledby="approach-title">
        <div className="container-site grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Business transformation"
              title={<span id="approach-title">We start with your operation, not with software.</span>}
              lead="Our job is to find where time and money are being lost and fix it with the simplest technology that works — sometimes a new platform, often an integration or a well-placed automation."
            />
            <div className="mt-10">
              <FlowIllustration id="procurement-flow" />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <StepList steps={methodology} dark />
          </Reveal>
        </div>
      </section>

      {/* F. Our work */}
      <section className="section" aria-labelledby="work-title">
        <div className="container-site">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our work"
              title={<span id="work-title">Systems running in real businesses.</span>}
            />
            <Link to="/our-work" className="link-ink inline-flex shrink-0 items-center gap-1 text-[15px]">
              All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {spotlight.map((c, i) => (
              <Reveal as="li" key={c.id} delay={i * 50} className="card-quiet flex flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{c.industry}</span>
                  <StageBadge stage="deployed" />
                </div>
                <h3 className="mt-4 text-lg">{c.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.publicDescription}</p>
              </Reveal>
            ))}
          </ul>
          <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {work.map((p, i) => (
              <Reveal as="li" key={p.id} delay={(i % 3) * 50} className="card-quiet flex flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{p.industry}</span>
                  <StageBadge stage={p.stage} />
                </div>
                <h3 className="mt-4 text-lg">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.solution}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* G. Research */}
      <section className="section border-t border-border bg-card" aria-labelledby="research-title">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Research and innovation"
              title={<span id="research-title">Computer vision, edge AI and autonomous systems.</span>}
              lead="Long-term work that extends what our platforms can see and do. Clearly separated from what we sell today."
            />
            <Link to="/research" className="link-ink mt-8 inline-flex items-center gap-1 text-[15px]">
              Research and innovation <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <ul className="grid gap-3 sm:grid-cols-2">
            {researchAreas.map((a, i) => (
              <Reveal as="li" key={a.title} delay={(i % 2) * 50} className="rounded-xl border border-border bg-background p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base">{a.title}</h3>
                  <StatusBadge status={a.status} />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* H. Consultation */}
      <CtaBand />
    </Layout>
  );
};

export default Index;
