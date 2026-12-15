import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { pageMeta } from "@/content/meta";
import { PageHeader, SectionHeading } from "@/components/site/PageHeader";
import { CtaBand } from "@/components/site/CtaBand";
import { site } from "@/content/site";
import { methodology, mission, vision } from "@/content/company";
import { StepList } from "@/components/site/Blocks";

const values = [
  { title: "Engineering philosophy", body: "Simple, well-tested systems with clear data ownership and tenant isolation — built to be maintained for years, not demos." },
  { title: "Practical outcomes", body: "We measure success by less administration, clearer information and better decisions — not by the number of features." },
  { title: "Responsible AI", body: "AI works within defined permissions, with human review for financial, engineering, security and operational decisions." },
  { title: "Honest status", body: "Every capability is labelled Live, In testing, In development, Roadmap or Research. We'd rather under-promise." },
  { title: "Client relationships", body: "We stay involved after go-live and grow systems with the business, rather than handing over and disappearing." },
  { title: "Long-term innovation", body: "We invest in computer vision, edge AI and autonomous systems — and keep that research clearly separate from what we sell." },
];

const About = () => (
  <Layout>
    <Seo {...pageMeta["/about"]} />
    <PageHeader
      eyebrow="About"
      title="A South African technology company built around real operations."
      lead={`NextGen Intelligence is a ${site.city}-based technology company combining software engineering, artificial intelligence and practical business transformation. We work with organisations to understand how they operate, remove unnecessary administration and cost, and build technology that improves visibility, accountability and decision-making.`}
    />

    <section className="border-b border-border bg-card">
      <div className="container-site grid gap-6 py-14 md:grid-cols-2 md:py-16">
        <div className="rounded-2xl border border-border bg-background p-7 md:p-9">
          <p className="eyebrow mb-3">Mission</p>
          <p className="text-xl leading-snug text-foreground md:text-2xl">{mission}</p>
        </div>
        <div className="rounded-2xl border border-border bg-background p-7 md:p-9">
          <p className="eyebrow mb-3">Vision</p>
          <p className="text-xl leading-snug text-foreground md:text-2xl">{vision}</p>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container-site grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Why we started" title="Good software shouldn't be out of reach." />
          <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted-foreground">
            <p>
              Too many organisations still run critical processes on paper, spreadsheets and messages re-typed from WhatsApp. The
              software that could help is often generic, expensive or slow to adapt to how the business actually works.
            </p>
            <p>
              NextGen was founded to close that gap: to build practical systems that automate repetitive work, give
              owners a clear view of their operations, and remain affordable as they grow.
            </p>
            <p>
              Most of our products began as custom builds for a single client. When the same problem appeared in other
              businesses, we turned those systems into platforms — which is how our portfolio has grown across
              hospitality, fitness, retail, workforce and construction — with industrial AI, security and property technology following.
            </p>
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="What we value" title="How we work." />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {values.map((v) => (
              <li key={v.title} className="card-quiet p-6">
                <h3 className="text-base">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section id="approach" className="dark-surface section scroll-mt-16">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Our approach"
            title="From first conversation to long-term support."
            lead="The same seven steps apply whether the answer is a small automation or a full platform. The first consultation is free."
          />
          <StepList steps={methodology} dark />
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <SectionHeading
            eyebrow="Where we're going"
            title="Building for the long term."
            lead="We're expanding our platforms industry by industry, deepening integrations, and investing in industrial AI, computer vision and autonomous systems. Our ambition is to build from South Africa for markets beyond it."
          />
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/solutions" className="link-ink inline-flex items-center gap-1">
              Our solutions <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/research" className="link-ink inline-flex items-center gap-1">
              Research &amp; innovation <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <aside aria-labelledby="founder-heading" className="card-quiet flex flex-col gap-6 p-8 sm:flex-row">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-charcoal text-lg font-semibold text-white"
            aria-hidden={!site.founder.photoPath}
          >
            {site.founder.photoPath ? (
              <img src={site.founder.photoPath} alt={site.founder.name} className="h-full w-full object-cover" />
            ) : (
              "MM"
            )}
          </div>
          <div>
            <p className="eyebrow mb-2">Founder</p>
            <h2 id="founder-heading" className="text-xl">
              {site.founder.name}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              Mohammed founded NextGen Intelligence and leads its engineering. His studies are in BCIS Application
              Development, and his focus is software engineering, AI and automation — building technology that solves
              practical problems for real businesses.
            </p>
            <Link to="/founder" className="link-ink mt-4 inline-flex items-center gap-1 text-sm">
              View founder's engineering portfolio <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </section>

    <CtaBand />
  </Layout>
);

export default About;
