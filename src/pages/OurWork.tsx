import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { pageMeta } from "@/content/meta";
import { PageHeader } from "@/components/site/PageHeader";
import { StageBadge } from "@/components/site/StatusBadge";
import { CtaBand } from "@/components/site/CtaBand";
import { projects, stageMeta, type ProjectStage } from "@/content/projects";
import { categoryLabels, clients, portfolioStats, type ClientCategory } from "@/content/clients";
import { resolveRelated } from "@/content/navigation";
import { cn } from "@/lib/utils";

type Filter = "all" | ClientCategory | "hospitality";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "construction", label: "Construction" },
  { id: "industrial-ai", label: "Industrial AI" },
  { id: "property", label: "Property technology" },
  { id: "inventory", label: "Inventory management" },
  { id: "fleet", label: "Fleet governance" },
  { id: "gym", label: "Gym management" },
  { id: "custom-software", label: "Custom software" },
  { id: "workforce", label: "Workforce management" },
  { id: "visualisation", label: "Engineering visualisation" },
  { id: "hospitality", label: "Hospitality" },
];

const OurWork = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const visibleClients = clients.filter((c) => filter === "all" || c.categories.includes(filter as ClientCategory));
  const visibleProjects = projects.filter((p) => filter === "all" || p.categories.includes(filter));
  const stats = portfolioStats();

  return (
    <Layout>
      <Seo {...pageMeta["/our-work"]} />
      <PageHeader
        eyebrow="Our work"
        title="Technology implemented in real businesses."
        lead="Client implementations across construction, industrial engineering, manufacturing, retail, property, fleet, fitness and workforce management — plus work in development and proposals, each clearly labelled. We don't publish results we can't verify."
      />

      <section className="border-b border-border bg-card">
        <dl className="container-site grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
          {[
            [stats.uniqueNamedBusinesses, "named businesses using our technology"],
            [stats.construction, "construction businesses using our construction technology"],
            [stats.cameraMonitoring, "businesses with AI camera monitoring implementations"],
            [stats.inventory, "businesses using our inventory management"],
          ].map(([n, label]) => (
            <div key={label as string}>
              <dt className="sr-only">{label}</dt>
              <dd>
                <span className="block font-mono text-3xl font-medium text-foreground">{n}</span>
                <span className="mt-1 block text-sm leading-snug text-muted-foreground">{label}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="container-site pb-8 text-xs text-muted-foreground">
          Counted from our client register; each business is counted once. Privately operated gyms and Proplyst users are not included in these numbers.
        </p>
      </section>

      <section className="section pt-12 md:pt-14">
        <div className="container-site">
          <div role="group" aria-label="Filter by technology" className="mb-10 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
                className={cn(
                  "min-h-[44px] rounded-full border px-4 text-sm font-medium transition-colors",
                  filter === f.id ? "border-charcoal bg-charcoal text-white" : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          {visibleClients.length > 0 && (
            <>
              <h2 className="mb-5 text-xl">Client implementations</h2>
              <ul className="grid gap-5 md:grid-cols-2">
                {visibleClients.map((c) => (
                  <li key={c.id} id={c.id} className="card-quiet flex scroll-mt-24 flex-col p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{c.industry}</span>
                      <StageBadge stage={c.implementations.some((i) => i.status === "implemented") ? "deployed" : "development"} />
                    </div>
                    <h3 className="mt-5 text-2xl">{c.name}</h3>
                    {!c.named && <p className="mt-1 text-xs text-muted-foreground">Names not published</p>}
                    <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{c.publicDescription}</p>
                    <ul className="mt-5 space-y-2" aria-label="Technology implemented">
                      {c.implementations.map((i) => {
                        const link = resolveRelated(i.product);
                        return (
                          <li key={i.product} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-border pt-2 text-sm">
                            {link ? (
                              <Link to={link.to} className="link-ink">
                                {i.description}
                              </Link>
                            ) : (
                              <span>{i.description}</span>
                            )}
                            <span className="text-xs text-muted-foreground">{i.status === "implemented" ? "Implemented" : "In progress"}</span>
                          </li>
                        );
                      })}
                    </ul>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Categories">
                      {c.categories.map((cat) => (
                        <li key={cat} className="rounded-md bg-secondary px-2.5 py-1 font-mono text-[11px] text-charcoal/80">
                          {categoryLabels[cat]}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </>
          )}

          {visibleProjects.length > 0 && (
            <>
              <h2 className="mb-5 mt-14 text-xl">Anonymised projects, work in development and proposals</h2>
              <ul className="grid gap-5 md:grid-cols-2">
                {visibleProjects.map((p) => (
                  <li key={p.id} className="card-quiet flex flex-col p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{p.industry}</span>
                      <StageBadge stage={p.stage} />
                    </div>
                    <h3 className="mt-5 text-xl">{p.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">Client name withheld</p>
                    <dl className="mt-5 space-y-4 text-[15px] leading-relaxed">
                      <div>
                        <dt className="text-sm font-semibold">Challenge</dt>
                        <dd className="mt-1 text-muted-foreground">{p.challenge}</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-semibold">{p.stage === "proposal" ? "Proposed solution" : "What we built"}</dt>
                        <dd className="mt-1 text-muted-foreground">{p.solution}</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-semibold">How it works</dt>
                        <dd className="mt-1 text-muted-foreground">{p.workflow}</dd>
                      </div>
                    </dl>
                    {p.solutionSlug && (
                      <Link to={`/solutions/${p.solutionSlug}`} className="link-ink mt-auto inline-flex items-center gap-1 pt-6 text-sm">
                        Related solution <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}

          <dl className="mt-14 grid gap-4 rounded-xl border border-border bg-secondary/60 p-5 text-sm sm:grid-cols-2 lg:grid-cols-5">
            {(Object.keys(stageMeta) as ProjectStage[]).map((s) => (
              <div key={s} className="flex flex-col gap-1.5">
                <dt>
                  <StageBadge stage={s} />
                </dt>
                <dd className="text-muted-foreground">{stageMeta[s].description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CtaBand title="Have a process that should be software?" />
    </Layout>
  );
};

export default OurWork;
