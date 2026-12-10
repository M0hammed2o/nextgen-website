import { Link, Navigate, useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { CtaBand } from "@/components/site/CtaBand";
import { Breadcrumbs } from "@/components/site/Blocks";
import { Block, formatDate } from "@/components/site/RichBlocks";
import { getArticle } from "@/content/insights";
import { resolveRelated } from "@/content/navigation";

const InsightDetail = () => {
  const { slug = "" } = useParams();
  const a = getArticle(slug);
  if (!a) return <Navigate to="/insights" replace />;
  const related = a.related.map(resolveRelated).filter(Boolean) as NonNullable<ReturnType<typeof resolveRelated>>[];
  return (
    <Layout>
      <Seo title={a.title} description={a.description} />
      <section className="section pt-12 md:pt-16">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_260px] lg:gap-16">
          <article className="min-w-0 max-w-3xl">
            <Breadcrumbs items={[{ label: "Knowledge Centre", to: "/insights" }, { label: a.title }]} />
            <p className="eyebrow mb-4">{a.category}</p>
            <h1 className="text-4xl leading-[1.1] md:text-[2.9rem]">{a.title}</h1>
            <p className="lead mt-6">{a.summary}</p>
            <p className="mt-5 font-mono text-xs text-muted-foreground">
              By {a.author} · Published {formatDate(a.published)}
              {a.updated !== a.published && ` · Updated ${formatDate(a.updated)}`} · {a.readingMinutes} min read
            </p>
            <div className="mt-10 space-y-10 text-[16px] leading-relaxed text-muted-foreground">
              {a.sections.map((s) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-24 space-y-4">
                  <h2 id={`${s.id}-h`} className="text-2xl text-foreground">
                    {s.heading}
                  </h2>
                  {s.blocks.map((b, i) => (
                    <Block key={i} b={b} />
                  ))}
                </section>
              ))}
            </div>
            {a.sources.length > 0 && (
              <section aria-labelledby="sources-h" className="mt-14 border-t border-border pt-8">
                <h2 id="sources-h" className="text-lg">
                  Sources
                </h2>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
                  {a.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} className="link-ink" rel="noopener noreferrer">
                        {s.title}
                      </a>{" "}
                      — {s.publisher} (accessed {formatDate(s.accessed)})
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </article>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="eyebrow mb-4">In this article</p>
            <ul className="space-y-2 text-sm">
              {a.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-muted-foreground hover:text-foreground">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ul>
            {related.length > 0 && (
              <>
                <p className="eyebrow mb-4 mt-10">Related</p>
                <ul className="space-y-3">
                  {related.map((r) => (
                    <li key={r.to}>
                      <Link to={r.to} className="card-quiet card-hover block p-4">
                        <span className="block text-sm font-medium">{r.name}</span>
                        <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{r.tagline}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </aside>
        </div>
      </section>
      <CtaBand />
    </Layout>
  );
};

export default InsightDetail;
