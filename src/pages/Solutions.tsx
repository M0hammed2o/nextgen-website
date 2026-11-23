import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { SolutionBadge, StatusLegend } from "@/components/site/StatusBadge";
import { SolutionIcon } from "@/components/site/SolutionIcon";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { groupedSolutions } from "@/content/navigation";
import { pageMeta } from "@/content/meta";

const Solutions = () => (
  <Layout>
    <Seo {...pageMeta["/solutions"]} />
    <PageHeader
      eyebrow="Solutions"
      title="Platforms for the industries we know."
      lead="Each platform began as a system built for a real business. Features are labelled with their honest status, so you know exactly what's live today."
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
                const features = s.groups.flatMap((gr) => gr.features);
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
    <CtaBand />
  </Layout>
);

export default Solutions;
