import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaBand } from "@/components/site/CtaBand";
import { formatDate } from "@/components/site/RichBlocks";
import { articles } from "@/content/insights";
import { pageMeta } from "@/content/meta";
import { cn } from "@/lib/utils";

const Insights = () => {
  const categories = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];
  const [cat, setCat] = useState("All");
  const visible = cat === "All" ? articles : articles.filter((a) => a.category === cat);
  return (
    <Layout>
      <Seo {...pageMeta["/insights"]} />
      <PageHeader
        eyebrow="Knowledge Centre"
        title="Practical guides to software, AI and connected operations."
        lead="How the technology we build actually works — what it can do, where its limits are, and what to think about before you adopt it. Written by the NextGen Intelligence team, with sources."
      />
      <section className="section pt-12 md:pt-14">
        <div className="container-site">
          <div role="group" aria-label="Filter articles by topic" className="mb-10 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={cn(
                  "min-h-[44px] rounded-full border px-4 text-sm font-medium transition-colors",
                  cat === c ? "border-charcoal bg-charcoal text-white" : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((a) => (
              <li key={a.slug}>
                <Link to={`/insights/${a.slug}`} className="card-quiet card-hover group flex h-full flex-col p-7">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-emerald-ink">{a.category}</span>
                  <h2 className="mt-4 text-xl leading-snug">{a.title}</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{a.summary}</p>
                  <span className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm text-muted-foreground">
                    <span>
                      {formatDate(a.published)} · {a.readingMinutes} min read
                    </span>
                    <ArrowRight className="h-4 w-4 text-emerald-ink transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </Layout>
  );
};

export default Insights;
