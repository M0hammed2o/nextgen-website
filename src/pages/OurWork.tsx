import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { pageMeta } from "@/content/meta";
import { PageHeader } from "@/components/site/PageHeader";
import { StatusBadge } from "@/components/site/StatusBadge";
import { CtaBand } from "@/components/site/CtaBand";
import { projects } from "@/content/projects";
import { cn } from "@/lib/utils";

const OurWork = () => {
  const industries = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.industry)))], []);
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.industry === filter);

  return (
    <Layout>
      <Seo {...pageMeta["/our-work"]} />
      <PageHeader
        eyebrow="Our work"
        title="Systems we've designed, built and support."
        lead="Every project here is real. Deployed systems, pilots and work in progress are labelled clearly. Where a client hasn't approved being named, we describe the project instead."
      />

      <section className="section pt-12 md:pt-14">
        <div className="container-site">
          <div role="group" aria-label="Filter projects by industry" className="mb-10 flex flex-wrap gap-2">
            {industries.map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => setFilter(i)}
                aria-pressed={filter === i}
                className={cn(
                  "min-h-[40px] rounded-full border px-4 text-sm font-medium transition-colors",
                  filter === i
                    ? "border-charcoal bg-charcoal text-white"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                )}
              >
                {i}
              </button>
            ))}
          </div>

          <ul className="grid gap-5 md:grid-cols-2">
            {visible.map((p) => (
              <li key={p.id} className="card-quiet flex flex-col p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{p.industry}</span>
                  <StatusBadge status={p.status} />
                </div>
                <h2 className="mt-5 text-2xl">{p.name}</h2>
                {!p.nameIsClient && <p className="mt-1 text-xs text-muted-foreground">Client name withheld</p>}
                <dl className="mt-5 space-y-4 text-[15px] leading-relaxed">
                  <div>
                    <dt className="text-sm font-semibold">Challenge</dt>
                    <dd className="mt-1 text-muted-foreground">{p.challenge}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold">What we built</dt>
                    <dd className="mt-1 text-muted-foreground">{p.solution}</dd>
                  </div>
                  {p.outcome && (
                    <div>
                      <dt className="text-sm font-semibold">Outcome</dt>
                      <dd className="mt-1 text-muted-foreground">{p.outcome}</dd>
                    </div>
                  )}
                </dl>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Capabilities">
                  {p.capabilities.map((c) => (
                    <li key={c} className="rounded-md bg-secondary px-2.5 py-1 font-mono text-[11px] text-charcoal/80">
                      {c}
                    </li>
                  ))}
                </ul>
                {p.solutionSlug && (
                  <Link to={`/solutions/${p.solutionSlug}`} className="link-ink mt-auto inline-flex items-center gap-1 pt-6 text-sm">
                    Related solution <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Have a process that should be software?" />
    </Layout>
  );
};

export default OurWork;
