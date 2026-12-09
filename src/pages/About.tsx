import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { pageMeta } from "@/content/meta";
import { PageHeader, SectionHeading } from "@/components/site/PageHeader";
import { CtaBand } from "@/components/site/CtaBand";
import { site } from "@/content/site";

const steps = [
  {
    title: "Discovery",
    body: "We start by understanding your business, operations and pain points. No sales pitch — a real conversation about what you need and whether we're the right fit.",
  },
  {
    title: "Build",
    body: "We design and develop the system, showing progress throughout so you can give feedback while it takes shape.",
  },
  {
    title: "Deploy",
    body: "We put it into production, handle the setup and make sure it works in your real environment before handing over.",
  },
  {
    title: "Improve",
    body: "After launch we support, maintain and improve the system. As your business grows, your tools grow with it.",
  },
];

const values = [
  { title: "Practical technology", body: "Automation that removes real work — not features for their own sake." },
  { title: "Affordability", body: "Sophisticated software priced so independent businesses can use it." },
  { title: "Honesty", body: "We label what's live, what's in testing and what's still being built." },
  { title: "Long-term thinking", body: "Architecture designed to scale from one site to many." },
];

const About = () => (
  <Layout>
    <Seo {...pageMeta["/about"]} />
    <PageHeader
      eyebrow="About"
      title="A software company built around real businesses."
      lead={`NextGen Intelligence is a ${site.city}-based software engineering company. We build business software, automation and AI-assisted systems for restaurants, gyms, property managers, contractors, retailers and growing businesses across South Africa.`}
    />

    <section className="section">
      <div className="container-site grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Why we started" title="Good software shouldn't be out of reach." />
          <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted-foreground">
            <p>
              Too many businesses still run on paper registers, spreadsheets and orders re-typed from WhatsApp. The
              software that could help is often built for large enterprises — expensive, complex and slow to adapt.
            </p>
            <p>
              NextGen was founded to close that gap: to build practical systems that automate repetitive work, give
              owners a clear view of their operations, and remain affordable as they grow.
            </p>
            <p>
              Most of our products began as custom builds for a single client. When the same problem appeared in other
              businesses, we turned those systems into platforms — which is how our portfolio has grown across
              hospitality, fitness, property, fleet, construction and retail.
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
        <SectionHeading eyebrow="Our approach" title="From first conversation to long-term support." />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-xl bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="bg-charcoal p-7">
              <span className="font-mono text-xs text-primary">Step 0{i + 1}</span>
              <h3 className="mt-4 text-lg">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="section">
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <SectionHeading
            eyebrow="Where we're going"
            title="Growing a portfolio of platforms."
            lead="We're expanding our SaaS products industry by industry, deepening integrations such as delivery platforms and accounting, and investing in longer-term research. Our ambition is to build from South Africa for markets beyond it."
          />
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/solutions" className="link-ink inline-flex items-center gap-1">
              Our solutions <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/solutions/drone-systems" className="link-ink inline-flex items-center gap-1">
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
