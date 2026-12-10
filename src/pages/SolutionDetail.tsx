import { asset } from "@/lib/asset";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/site/Seo";
import { SolutionBadge, StatusBadge, StatusLegend } from "@/components/site/StatusBadge";
import { Reveal } from "@/components/site/Reveal";
import { ProductVisual } from "@/components/site/ProductVisual";
import { FlowIllustration } from "@/components/site/FlowIllustration";
import { CtaBand } from "@/components/site/CtaBand";
import { BulletList, Breadcrumbs, ExternalA, FaqList, StepList } from "@/components/site/Blocks";
import { resolveRelated, solutionGroups } from "@/content/navigation";
import type { Solution } from "@/content/types";
import { ClientList } from "@/components/site/ClientList";

const verificationNote: Record<Solution["verification"], string> = {
  source: "Feature statuses on this page were checked against the product's source code and automated test suite.",
  reported: "Feature statuses on this page reflect systems deployed for our clients, as reported by NextGen Intelligence.",
  partner:
    "Capabilities without a status label are published by the platform operator on its own website. Items with a status label are not yet confirmed as available.",
  concept: "This is a solution design. Capabilities are labelled honestly: nothing on this page is presented as a deployed system unless marked Live.",
  research: "This is a research initiative, not a commercial product or service.",
};

/** Renders one product page. Receives only its catalogue group (see SolutionRoute) to keep pages light. */
const SolutionDetail = ({ solutions }: { solutions: Solution[] }) => {
  const { slug = "" } = useParams();
  const solution = solutions.find((s) => s.slug === slug);
  if (!solution) return <Navigate to="/solutions" replace />;

  const group = solutionGroups.find((g) => g.slugs.includes(solution.slug));
  const hasStatuses = solution.groups.some((g) => g.features.some((f) => f.status));
  const partner = solution.platformOf;
  const research = solution.verification === "research";
  const preRelease = research || ["development", "roadmap", "research"].includes(solution.productStatus ?? "");
  const primaryCta = research ? "Talk to us about partnering" : preRelease ? "Register interest" : "Book a demo";
  const ctaTopic = research ? "research-partnership" : solution.slug;
  const showToc = solution.groups.length > 3;
  const related = (solution.related ?? []).map(resolveRelated).filter(Boolean).slice(0, 3) as NonNullable<ReturnType<typeof resolveRelated>>[];
  const heroHasShot = solution.screenshots.length > 0;

  return (
    <Layout>
      <Seo title={solution.seoTitle} description={solution.seoDescription} />

      <header className="border-b border-border">
        <div className="container-site grid items-center gap-12 pb-14 pt-12 md:pb-20 md:pt-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="reveal min-w-0">
            <Breadcrumbs items={[{ label: "Solutions", to: "/solutions" }, { label: solution.shortName }]} />
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <p className="eyebrow">{group?.title ?? "Solution"}</p>
              <SolutionBadge solution={solution} />
            </div>
            <h1 className="text-4xl leading-[1.08] md:text-[3.25rem]">{solution.heroTitle}</h1>
            <p className="lead mt-6 max-w-xl">{solution.heroLead}</p>
            <div className="mt-8 flex flex-wrap gap-3 [&_a]:h-auto [&_a]:min-h-11 [&_a]:max-w-full [&_a]:whitespace-normal [&_a]:py-2.5 [&_a]:text-left">
              <Button asChild size="lg">
                <Link to={`/contact?topic=${ctaTopic}`}>
                  {primaryCta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              {solution.links?.[0] ? (
                <Button asChild size="lg" variant="outline">
                  <ExternalA href={solution.links[0].href}>{solution.links[0].label}</ExternalA>
                </Button>
              ) : partner?.productUrl ? (
                <Button asChild size="lg" variant="outline">
                  <ExternalA href={partner.productUrl}>Visit {new URL(partner.productUrl).hostname.replace(/^www\./, "")}</ExternalA>
                </Button>
              ) : preRelease ? null : (
                <Button asChild size="lg" variant="outline">
                  <Link to={`/contact?topic=${solution.slug}&type=pricing`}>Request pricing</Link>
                </Button>
              )}
            </div>
            {solution.links && solution.links.length > 1 && (
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
                {solution.links.slice(1).map((l) => (
                  <li key={l.href}>
                    <ExternalA href={l.href} className="link-ink">
                      {l.label}
                    </ExternalA>
                  </li>
                ))}
              </ul>
            )}
            {partner && (
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {solution.shortName} is a platform of {partner.legalName}.{" "}
                <Link to="/genbridge" className="link-ink">
                  About GenBridge
                </Link>
              </p>
            )}
            {solution.proof && (
              <ul className="mt-8 grid gap-2 border-t border-border pt-6 text-sm text-muted-foreground">
                {solution.proof.map((p) => (
                  <li key={p} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="reveal min-w-0 [animation-delay:80ms]">
            {heroHasShot || !solution.illustration ? <ProductVisual solution={solution} /> : <FlowIllustration id={solution.illustration} />}
          </div>
        </div>
      </header>

      {/* What it is · who it is for · problems */}
      <section className="border-b border-border bg-card">
        <div className="container-site grid gap-12 py-16 md:py-20 lg:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <h2 className="text-2xl md:text-3xl">What it is</h2>
            <div className="mt-5 space-y-4 text-[16px] leading-relaxed text-muted-foreground">
              {solution.overview.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            <h3 className="mt-10 text-lg">Designed for</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {solution.audience.map((a) => (
                <li key={a} className="rounded-full border border-border bg-background px-3 py-1.5 text-sm">
                  {a}
                </li>
              ))}
            </ul>
            <ClientList product={solution.slug} className="mt-8" />
          </Reveal>
          <Reveal delay={60} className="rounded-2xl border border-border bg-background p-6 md:p-8">
            <h2 className="text-xl">The problems it addresses</h2>
            <ul className="mt-5 space-y-3.5">
              {solution.problems.map((p) => (
                <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-ink" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      {solution.howItWorks && (
        <section aria-labelledby="how-title" className="section border-b border-border">
          <div className={`container-site grid gap-12 ${solution.illustration && heroHasShot ? "lg:grid-cols-[1fr_1fr]" : "lg:grid-cols-[0.9fr_1.1fr]"} lg:gap-16`}>
            <Reveal>
              <p className="eyebrow mb-4">In practice</p>
              <h2 id="how-title" className="text-3xl leading-tight md:text-[2.25rem]">
                {solution.howItWorks.title}
              </h2>
              {solution.howItWorks.intro && <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{solution.howItWorks.intro}</p>}
              {!(solution.illustration && heroHasShot) && <StepList steps={solution.howItWorks.steps} className="mt-10" />}
            </Reveal>
            <Reveal delay={80}>
              {solution.illustration && heroHasShot ? (
                <FlowIllustration id={solution.illustration} />
              ) : (
                <div className="lg:sticky lg:top-24">
                  <BenefitsCard benefits={solution.benefits} />
                </div>
              )}
            </Reveal>
            {solution.illustration && heroHasShot && (
              <Reveal className="lg:col-span-2">
                <StepList steps={solution.howItWorks.steps} className="grid gap-x-12 md:grid-cols-2 [&>li]:pb-7" />
              </Reveal>
            )}
          </div>
        </section>
      )}

      {solution.screenshots.length > 1 && (
        <section aria-labelledby="gallery-title" className="border-b border-border">
          <div className="container-site py-14 md:py-16">
            <h2 id="gallery-title" className="text-xl">
              Real product output
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Generated by the platform itself using demo data — no customer information.</p>
            <div className="mt-8 grid items-start gap-6 md:grid-cols-3">
              {solution.screenshots.map((shot) => (
                <figure key={shot.src} className="overflow-hidden rounded-xl border border-border bg-[#E8ECE9]">
                  <div className="flex max-h-[520px] justify-center overflow-hidden p-5">
                    <img
                      src={asset(shot.src)}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full max-w-[300px] self-start rounded-md bg-white shadow-[0_12px_30px_-16px_rgba(32,36,38,0.4)]"
                    />
                  </div>
                  <figcaption className="border-t border-border bg-card px-5 py-4 text-sm text-muted-foreground">{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Capabilities */}
      <section className="section" aria-label="Capabilities">
        <div className="container-site grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            {showToc ? (
              <nav aria-label="On this page">
                <p className="eyebrow mb-4">Capabilities</p>
                <ul className="space-y-2 text-sm">
                  {solution.groups.map((g) => (
                    <li key={g.id}>
                      <a href={`#${g.id}`} className="text-muted-foreground hover:text-foreground">
                        {g.title}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href="#status" className="text-muted-foreground hover:text-foreground">
                      Deployment and status
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="text-muted-foreground hover:text-foreground">
                      Questions
                    </a>
                  </li>
                </ul>
              </nav>
            ) : (
              <p className="eyebrow">Capabilities</p>
            )}
          </aside>

          <div className="min-w-0 space-y-14">
            {solution.groups.map((g) => (
              <Reveal as="section" key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-24">
                <h2 id={`${g.id}-title`} className="text-2xl md:text-[1.75rem]">
                  {g.title}
                </h2>
                {g.intro && <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{g.intro}</p>}
                <ul className="mt-6 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
                  {g.features.map((f) => (
                    <li key={f.name} className="flex items-start justify-between gap-4 px-5 py-4">
                      <span className="flex min-w-0 gap-3">
                        {!f.status && <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-ink" aria-hidden="true" />}
                        <span className="min-w-0">
                          <span className="block text-[15px]">{f.name}</span>
                          {f.detail && <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">{f.detail}</span>}
                        </span>
                      </span>
                      <StatusBadge status={f.status} className="mt-0.5" />
                    </li>
                  ))}
                </ul>
                {g.note && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{g.note}</p>}
              </Reveal>
            ))}

            {/* Benefits + integrations */}
            {(solution.howItWorks === undefined || (solution.illustration && heroHasShot)) && solution.benefits.length > 0 && (
              <BenefitsCard benefits={solution.benefits} />
            )}
            {solution.integrations && solution.integrations.length > 0 && (
              <Reveal as="section" aria-labelledby="integrations-title">
                <h2 id="integrations-title" className="text-2xl md:text-[1.75rem]">
                  Integrations
                </h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {solution.integrations.map((i) => (
                    <li key={i.name} className="card-quiet flex flex-col gap-2 p-4">
                      <span className="flex items-start justify-between gap-3">
                        <span className="text-[15px] font-medium">{i.name}</span>
                        <StatusBadge status={i.status} />
                      </span>
                      {i.note && <span className="text-sm leading-relaxed text-muted-foreground">{i.note}</span>}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {/* Deployment & status */}
            <section id="status" aria-labelledby="status-title" className="scroll-mt-24 rounded-xl border border-border bg-secondary/60 p-6 md:p-8">
              <h2 id="status-title" className="text-xl">
                Deployment and status
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{solution.deployment}</p>
              {hasStatuses && <StatusLegend className="mt-6 border-t border-border pt-6" />}
              <p className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">{verificationNote[solution.verification]}</p>
            </section>

            {/* FAQ */}
            {solution.faqs.length > 0 && (
              <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24">
                <h2 id="faq-title" className="text-2xl md:text-[1.75rem]">
                  Frequently asked questions
                </h2>
                <FaqList faqs={solution.faqs} className="mt-6" />
              </section>
            )}

            {!preRelease && (
              <div className="rounded-xl border border-border p-6 md:p-8">
                <h2 className="text-xl">Pricing</h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
                  {partner
                    ? `${solution.shortName} is operated by ${partner.legalName}, which sets its own pricing. We're happy to arrange a demonstration and introduction.`
                    : "Pricing depends on your setup, the number of sites and the integrations you need, so we quote after a short conversation. The first consultation is free."}
                </p>
                <Link to={`/contact?topic=${solution.slug}&type=pricing`} className="link-ink mt-4 inline-flex items-center gap-1">
                  {partner ? "Request a demonstration" : "Request pricing"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border bg-card py-16">
          <div className="container-site">
            <h2 className="text-xl">Related solutions and services</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {related.map((s) => (
                <li key={s.to}>
                  <Link to={s.to} className="card-quiet card-hover flex h-full flex-col bg-background p-5">
                    <span className="font-medium">{s.name}</span>
                    <span className="mt-1 text-sm text-muted-foreground">{s.tagline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {research ? (
        <CtaBand
          title="Interested in partnering on research?"
          lead="We welcome conversations with aviation, logistics, security, healthcare and academic partners."
          topic="research-partnership"
          primaryLabel="Talk to us"
        />
      ) : (
        <CtaBand topic={solution.slug} primaryLabel={preRelease ? "Register interest" : undefined} />
      )}
    </Layout>
  );
};

const BenefitsCard = ({ benefits }: { benefits: string[] }) => (
  <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
    <h2 className="text-xl">Potential business benefits</h2>
    <BulletList items={benefits} className="mt-5" />
    <p className="mt-6 border-t border-border pt-4 text-xs text-muted-foreground">
      Benefits depend on how each business operates. We don't publish savings figures we can't verify.
    </p>
  </div>
);

export default SolutionDetail;
