import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { StatusBadge } from "@/components/site/StatusBadge";
import { FlowIllustration } from "@/components/site/FlowIllustration";
import { CtaBand } from "@/components/site/CtaBand";
import { researchAreas } from "@/content/company";
import { pageMeta } from "@/content/meta";

const Research = () => (
  <Layout>
    <Seo {...pageMeta["/research"]} />
    <PageHeader
      eyebrow="Research and innovation"
      title="The technology we're building next — labelled honestly."
      lead="Alongside our commercial software, we invest in computer vision, edge AI, connected infrastructure and autonomous systems. Some of this work is in active development; some is early research. None of it is presented as a product until it is one."
    />

    <section className="section">
      <div className="container-site">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {researchAreas.map((a, i) => (
            <Reveal as="li" key={a.title} delay={(i % 3) * 50} className="card-quiet flex flex-col p-7">
              <StatusBadge status={a.status} className="self-start" />
              <h2 className="mt-5 text-xl">{a.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{a.body}</p>
              {a.link && (
                <Link to={a.link.to} className="link-ink mt-auto inline-flex items-center gap-1 pt-6 text-sm">
                  {a.link.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>

    <section className="border-y border-border bg-card section" aria-labelledby="demo-title">
      <div className="container-site grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="eyebrow mb-4">Concept demonstrations</p>
          <h2 id="demo-title" className="text-3xl leading-tight md:text-[2.25rem]">
            From camera feed to reviewable event.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Our computer-vision work is designed around people, not around replacing them: the system raises an event with evidence, and a
            trained operator or qualified inspector decides what happens next.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            Real-world drone flight is subject to South African aviation approvals and qualified operating partners. We do not hold aviation
            operating certificates and do not offer commercial drone services.
          </p>
        </Reveal>
        <Reveal delay={60} className="grid gap-6">
          <FlowIllustration id="camera-alert" />
          <FlowIllustration id="drone-mission" dark={false} />
        </Reveal>
      </div>
    </section>

    <CtaBand
      title="Interested in a research partnership?"
      lead="We welcome conversations with industrial, logistics, security, healthcare, aviation and academic partners."
      topic="research-partnership"
      primaryLabel="Talk to us"
    />
  </Layout>
);

export default Research;
