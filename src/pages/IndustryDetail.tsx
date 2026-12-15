import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/site/Seo";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { Breadcrumbs } from "@/components/site/Blocks";
import { getIndustryPage } from "@/content/industryPages";
import { clients } from "@/content/clients";
import { resolveRelated } from "@/content/navigation";

const IndustryDetail = () => {
  const { slug = "" } = useParams();
  const page = getIndustryPage(slug);
  if (!page) return <Navigate to="/solutions" replace />;
  const evidence = clients.filter((c) => c.categories.some((k) => page.clientCategories.includes(k)));
  const solutions = page.solutions.map(resolveRelated).filter(Boolean) as NonNullable<ReturnType<typeof resolveRelated>>[];

  return (
    <Layout>
      <Seo title={page.seoTitle} description={page.seoDescription} />
      <header className="border-b border-border">
        <div className="container-site pb-14 pt-12 md:pb-20 md:pt-16">
          <div className="reveal max-w-3xl">
            <Breadcrumbs items={[{ label: "Industries", to: "/solutions#industries" }, { label: page.name }]} />
            <p className="eyebrow mb-5">Industry · {page.name}</p>
            <h1 className="text-4xl leading-[1.08] md:text-[3.25rem]">{page.heroTitle}</h1>
            <p className="lead mt-6 max-w-2xl">{page.heroLead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/contact?topic=general-consultation">
                  Book a free consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <section className="border-b border-border bg-card">
        <div className="container-site grid gap-6 py-16 md:grid-cols-2 md:py-20">
          <Reveal className="rounded-2xl border border-border bg-background p-7">
            <h2 className="text-xl">Industry challenges</h2>
            <ul className="mt-5 space-y-3">
              {page.challenges.map((c) => (
                <li key={c} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D69E2E]" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={60} className="rounded-2xl border border-border bg-background p-7">
            <h2 className="text-xl">How our technology helps</h2>
            <ul className="mt-5 space-y-3">
              {page.approach.map((c) => (
                <li key={c} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-ink" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="sol-h">
        <div className="container-site">
          <h2 id="sol-h" className="text-3xl md:text-[2.25rem]">
            Relevant solutions
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {solutions.map((s) => (
              <li key={s.to}>
                <Link to={s.to} className="card-quiet card-hover flex h-full flex-col p-6">
                  <span className="text-lg font-semibold">{s.name}</span>
                  <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>

          {evidence.length > 0 && (
            <>
              <h2 className="mt-20 text-3xl md:text-[2.25rem]">Relevant experience</h2>
              <ul className="mt-8 grid gap-4 md:grid-cols-2">
                {evidence.map((c) => (
                  <li key={c.id} className="rounded-xl border border-border bg-card p-6">
                    <h3 className="text-lg">{c.name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{c.publicDescription}</p>
                    {c.named && (
                      <Link to={`/our-work#${c.id}`} className="link-ink mt-3 inline-block text-sm">
                        Implementation profile
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}
          {page.evidenceNote && <p className="mt-6 max-w-3xl text-sm text-muted-foreground">{page.evidenceNote}</p>}
        </div>
      </section>
      <CtaBand />
    </Layout>
  );
};

export default IndustryDetail;
