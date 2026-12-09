import { asset } from "@/lib/asset";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/site/Seo";
import { SolutionBadge, StatusBadge, StatusLegend } from "@/components/site/StatusBadge";
import { Reveal } from "@/components/site/Reveal";
import { ProductVisual } from "@/components/site/ProductVisual";
import { CtaBand } from "@/components/site/CtaBand";
import { getSolution } from "@/content/solutions";
import { orderedSolutions } from "@/content/navigation";

const SolutionDetail = () => {
  const { slug = "" } = useParams();
  const solution = getSolution(slug);
  if (!solution) return <Navigate to="/solutions" replace />;

  const idx = orderedSolutions.findIndex((s) => s.slug === solution.slug);
  const others = [1, 2, 3].map((n) => orderedSolutions[(idx + n) % orderedSolutions.length]);
  const hasStatuses = solution.groups.some((g) => g.features.some((f) => f.status));
  const partner = solution.platformOf;
  // Research initiatives and products still in development get "register interest" CTAs and no pricing.
  const preRelease = Boolean(solution.stageLabel) || solution.productStatus === "development";
  const primaryCta = solution.stageLabel ? "Talk to us about partnering" : preRelease ? "Register interest" : "Book a demo";
  const ctaTopic = solution.stageLabel ? "partnership" : solution.slug;
  const showToc = solution.groups.length > 3;

  return (
    <Layout>
      <Seo title={solution.seoTitle} description={solution.seoDescription} />

      <header className="border-b border-border">
        <div className="container-site grid items-center gap-12 pb-14 pt-12 md:pb-20 md:pt-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="reveal">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
              <ol className="flex items-center gap-2">
                <li>
                  <Link to="/solutions" className="hover:text-foreground">
                    Solutions
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-foreground">
                  {solution.shortName}
                </li>
              </ol>
            </nav>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <p className="eyebrow">{solution.name}</p>
              <SolutionBadge solution={solution} />
            </div>
            <h1 className="text-4xl leading-[1.08] md:text-[3.25rem]">{solution.heroTitle}</h1>
            <p className="lead mt-6 max-w-xl">{solution.heroLead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to={`/contact?topic=${ctaTopic}`}>
                  {primaryCta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              {partner?.productUrl ? (
                <Button asChild size="lg" variant="outline">
                  <a href={partner.productUrl} target="_blank" rel="noopener noreferrer">
                    Visit {new URL(partner.productUrl).hostname.replace(/^www\./, "")}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              ) : preRelease ? null : (
                <Button asChild size="lg" variant="outline">
                  <Link to={`/contact?topic=${solution.slug}&type=pricing`}>Request pricing</Link>
                </Button>
              )}
            </div>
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
          <ProductVisual solution={solution} className="reveal [animation-delay:80ms]" />
        </div>
      </header>

      {/* Problem / audience */}
      <section className="border-b border-border bg-card">
        <div className="container-site grid gap-10 py-14 md:grid-cols-[1.4fr_1fr] md:py-16">
          <div>
            <h2 className="text-xl">What it solves</h2>
            <ul className="mt-5 space-y-3">
              {solution.problems.map((p) => (
                <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-ink" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl">Built for</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {solution.audience.map((a) => (
                <li key={a} className="rounded-full border border-border bg-background px-3 py-1.5 text-sm">
                  {a}
                </li>
              ))}
            </ul>
            {solution.clients && solution.clients.length > 0 && (
              <p className="mt-6 text-sm text-muted-foreground">
                Deployed for: <span className="font-medium text-foreground">{solution.clients.join(", ")}</span>
              </p>
            )}
          </div>
        </div>
      </section>

      {solution.screenshots.length > 1 && (
        <section aria-labelledby="gallery-title" className="border-b border-border">
          <div className="container-site py-14 md:py-16">
            <h2 id="gallery-title" className="text-xl">
              Real product output
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              Generated by the platform itself using demo data — no customer information.
            </p>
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
                      className="h-auto w-full max-w-[300px] rounded-md bg-white shadow-[0_12px_30px_-16px_rgba(32,36,38,0.4)]"
                    />
                  </div>
                  <figcaption className="border-t border-border bg-card px-5 py-4 text-sm text-muted-foreground">{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            {showToc ? (
              <nav aria-label="On this page">
                <p className="eyebrow mb-4">On this page</p>
                <ul className="space-y-2 text-sm">
                  {solution.groups.map((g) => (
                    <li key={g.id}>
                      <a href={`#${g.id}`} className="text-muted-foreground hover:text-foreground">
                        {g.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : (
              <p className="eyebrow">Capabilities</p>
            )}
          </aside>

          <div className="space-y-14">
            {solution.groups.map((g) => (
              <Reveal as="section" key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-24">
                <h2 id={`${g.id}-title`} className="text-2xl md:text-[1.75rem]">
                  {g.title}
                </h2>
                {g.intro && <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{g.intro}</p>}
                <ul className="mt-6 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
                  {g.features.map((f) => (
                    <li key={f.name} className="flex items-center justify-between gap-4 px-5 py-4">
                      <span className="flex items-center gap-3 text-[15px]">
                        {!f.status && <Check className="h-4 w-4 shrink-0 text-emerald-ink" aria-hidden="true" />}
                        {f.name}
                      </span>
                      <StatusBadge status={f.status} />
                    </li>
                  ))}
                </ul>
                {g.note && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{g.note}</p>}
              </Reveal>
            ))}

            {hasStatuses && (
            <div className="rounded-xl border border-border bg-secondary/60 p-6">
              <h2 className="mb-4 text-sm font-semibold">Status labels</h2>
              <StatusLegend />
              <p className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
                {solution.verification === "research"
                  ? "This is a research initiative, not a commercial product."
                  : solution.verification === "source"
                  ? "Feature statuses on this page were checked against the product's source code and automated test suite."
                  : "Feature statuses on this page reflect systems deployed for our clients."}
              </p>
            </div>
            )}

            {!preRelease && (
            <div className="rounded-xl border border-border p-6 md:p-8">
              <h2 className="text-xl">Pricing</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
                We're committed to making this kind of software affordable for independent businesses. Pricing depends
                on your setup, so we'll quote after a short conversation.
              </p>
              <Link to={`/contact?topic=${solution.slug}&type=pricing`} className="link-ink mt-4 inline-flex items-center gap-1">
                Request pricing <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            )}
          </div>
        </div>
      </section>

      {/* Other solutions */}
      <section className="border-t border-border bg-card py-16">
        <div className="container-site">
          <h2 className="text-xl">More from NextGen</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link to={`/solutions/${s.slug}`} className="card-quiet card-hover flex h-full flex-col bg-background p-5">
                  <span className="font-medium">{s.shortName}</span>
                  <span className="mt-1 text-sm text-muted-foreground">{s.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {solution.stageLabel ? (
        <CtaBand
          title="Interested in partnering on research?"
          lead="We welcome conversations with aviation, logistics, security and academic partners."
          topic="partnership"
        />
      ) : (
        <CtaBand topic={solution.slug} />
      )}
    </Layout>
  );
};

export default SolutionDetail;
