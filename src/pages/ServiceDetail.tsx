import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/site/Seo";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { SolutionIcon } from "@/components/site/SolutionIcon";
import { Breadcrumbs, FaqList, StepList } from "@/components/site/Blocks";
import { getService } from "@/content/services";
import { resolveRelated } from "@/content/navigation";
import { ClientList } from "@/components/site/ClientList";

const topicFor: Record<string, string> = {
  "custom-software-development": "custom-software",
  "technology-consulting": "general-consultation",
  "systems-integration": "systems-integration",
  "ai-development": "ai-agents",
  "cybersecurity-consulting": "cybersecurity",
};

const ServiceDetail = () => {
  const { slug = "" } = useParams();
  const service = getService(slug);
  if (!service) return <Navigate to="/services" replace />;
  const topic = topicFor[service.slug] ?? "general-consultation";
  const related = (service.related ?? []).map(resolveRelated).filter(Boolean).slice(0, 3) as NonNullable<ReturnType<typeof resolveRelated>>[];

  return (
    <Layout>
      <Seo title={service.seoTitle} description={service.seoDescription} />
      <header className="border-b border-border">
        <div className="container-site pb-14 pt-12 md:pb-20 md:pt-16">
          <div className="reveal max-w-3xl">
            <Breadcrumbs items={[{ label: "Services", to: "/services" }, { label: service.shortName }]} />
            <div className="mb-5 flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-charcoal">
                <SolutionIcon name={service.icon} className="h-4.5 w-4.5" />
              </span>
              <p className="eyebrow">{service.name}</p>
            </div>
            <h1 className="text-4xl leading-[1.08] md:text-[3.25rem]">{service.heroTitle}</h1>
            <p className="lead mt-6 max-w-2xl">{service.heroLead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to={`/contact?topic=${topic}`}>
                  Book a free consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/our-work">See our work</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <section className="border-b border-border bg-card">
        <div className="container-site grid gap-12 py-16 md:py-20 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="space-y-4 text-[16px] leading-relaxed text-muted-foreground">
            <h2 className="text-2xl text-foreground md:text-3xl">Overview</h2>
            {service.overview.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            <ClientList product={`services/${service.slug}`} className="pt-4" />
          </Reveal>
          <Reveal delay={60} className="rounded-2xl border border-border bg-background p-6 md:p-8">
            <h2 className="text-xl">What you receive</h2>
            <ul className="mt-5 space-y-3">
              {service.deliverables.map((d) => (
                <li key={d} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-ink" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section border-b border-border" aria-labelledby="offer-title">
        <div className="container-site">
          <Reveal>
            <p className="eyebrow mb-4">What the engagement covers</p>
            <h2 id="offer-title" className="max-w-2xl text-3xl leading-tight md:text-[2.25rem]">
              {service.tagline}
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.offerings.map((o, i) => (
              <Reveal as="li" key={o.title} delay={(i % 3) * 50} className="card-quiet p-6">
                <h3 className="text-lg">{o.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{o.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="dark-surface section" aria-labelledby="approach-title">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow mb-4">How we work</p>
            <h2 id="approach-title" className="text-3xl leading-tight md:text-[2.25rem]">
              A clear process, from first conversation to ongoing support.
            </h2>
            {service.boundaries && service.boundaries.length > 0 && (
              <div className="mt-8 rounded-xl border border-white/10 p-5">
                <h3 className="text-base">Boundaries</h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-neutral">
                  {service.boundaries.map((b) => (
                    <li key={b}>— {b}</li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
          <Reveal delay={60}>
            <StepList steps={service.approach} dark />
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 id="faq-title" className="text-3xl leading-tight md:text-[2.25rem]">
            Frequently asked questions
          </h2>
          <FaqList faqs={service.faqs} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border bg-card py-16">
          <div className="container-site">
            <h2 className="text-xl">Related</h2>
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
      <CtaBand topic={topic} />
    </Layout>
  );
};

export default ServiceDetail;
