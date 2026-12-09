import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { SolutionBadge, StatusLegend } from "@/components/site/StatusBadge";
import { SolutionIcon } from "@/components/site/SolutionIcon";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { groupedSolutions, orderedServices } from "@/content/navigation";
import { getSolution } from "@/content/solutions";
import { industries } from "@/content/company";
import { pageMeta } from "@/content/meta";

const Solutions = () => (
  <Layout>
    <Seo {...pageMeta["/solutions"]} />
    <PageHeader
      eyebrow="Solutions"
      title="Platforms for the industries we know."
      lead="Software for hospitality, retail, property, construction, industrial operations, fleet, workforce and security. Every capability is labelled Live, In testing, In development, Roadmap or Research, so you know exactly what is available today."
    />

    <section className="section pt-14 md:pt-16">
      <div className="container-site space-y-16">
        {groupedSolutions.map((g) => (
          <Reveal key={g.id} as="section" aria-labelledby={`${g.id}-title`}>
            <h2 id={`${g.id}-title`} className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              {g.title}
            </h2>
            <ul className="divide-y divide-border border-y border-border">
              {g.items.map((s) => {
                const features = (getSolution(s.slug)?.groups ?? []).flatMap((gr) => gr.features);
                const live = features.filter((f) => f.status === "live").length;
                const testing = features.filter((f) => f.status === "testing").length;
                return (
                  <li key={s.slug}>
                    <Link
                      to={`/solutions/${s.slug}`}
                      className="group grid gap-5 py-7 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-8"
                    >
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-card text-charcoal ring-1 ring-border transition-colors group-hover:ring-emerald-ink/40">
                        <SolutionIcon name={s.icon} className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-xl md:text-2xl">{s.name}</h3>
                          <SolutionBadge solution={s} />
                        </div>
                        <p className="mt-2 max-w-2xl text-muted-foreground">{s.tagline}</p>
                        {(live > 0 || testing > 0) && (
                          <p className="mt-2.5 font-mono text-xs text-muted-foreground">
                            {[live && `${live} live`, testing && `${testing} in testing`].filter(Boolean).join(" · ")}
                          </p>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-ink">
                        View
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}

        <div className="card-quiet p-6">
          <h2 className="mb-4 text-sm font-semibold">How we label features</h2>
          <StatusLegend />
          <p className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
            Proplyst, Fleet Governance and GenBridge Construction are platforms of GENBRIDGE (Pty) Ltd.{" "}
            <Link to="/genbridge" className="link-ink">
              About GenBridge
            </Link>
          </p>
        </div>
      </div>
    </section>
    <section id="industries" aria-labelledby="industries-title" className="section scroll-mt-20 border-t border-border bg-card">
      <div className="container-site">
        <h2 id="industries-title" className="text-3xl md:text-[2.25rem]">Industries we serve</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind) => (
            <li key={ind.id} className="rounded-xl border border-border bg-background p-6">
              <h3 className="text-lg">{ind.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ind.problem}</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">{ind.approach}</p>
            </li>
          ))}
        </ul>
        <h2 className="mt-20 text-2xl">Need something tailored?</h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {orderedServices.map((s) => (
            <li key={s.slug}>
              <Link to={`/services/${s.slug}`} className="inline-flex min-h-[40px] items-center rounded-full border border-border bg-background px-4 text-sm font-medium hover:border-foreground/30">
                {s.shortName}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <CtaBand />
  </Layout>
);

export default Solutions;
