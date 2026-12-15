import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/site/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { SolutionIcon } from "@/components/site/SolutionIcon";
import { StepList } from "@/components/site/Blocks";
import { orderedServices } from "@/content/navigation";
import { methodology } from "@/content/company";
import { pageMeta } from "@/content/meta";

const Services = () => (
  <Layout>
    <Seo {...pageMeta["/services"]} />
    <PageHeader
      eyebrow="Services"
      title="Engineering and consulting for how your business actually works."
      lead="Not every problem needs a new system. Sometimes the right answer is to improve, connect or automate what you already have. We help you work out which — then we build it."
    >
      <Button asChild size="lg">
        <Link to="/contact?topic=general-consultation">
          Book a free consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Button>
    </PageHeader>

    <section className="section">
      <div className="container-site">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {orderedServices.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 3) * 50}>
              <Link to={`/services/${s.slug}`} className="card-quiet card-hover group flex h-full flex-col p-7">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-charcoal">
                  <SolutionIcon name={s.icon} className="h-5 w-5" />
                </span>
                <h2 className="mt-6 text-xl">{s.shortName}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{s.tagline}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-emerald-ink">
                  Learn more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>

    <section className="dark-surface section" aria-labelledby="method-title">
      <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow mb-4">Our approach</p>
          <h2 id="method-title" className="text-3xl leading-tight md:text-[2.4rem]">
            We start with the business, not the technology.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-neutral">
            Every engagement follows the same seven steps, whether it ends in a small automation or a full platform.
          </p>
        </Reveal>
        <Reveal delay={60}>
          <StepList steps={methodology} dark />
        </Reveal>
      </div>
    </section>
    <CtaBand />
  </Layout>
);

export default Services;
