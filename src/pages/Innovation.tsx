import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { pageMeta } from "@/content/meta";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaBand } from "@/components/site/CtaBand";

const interests = [
  { title: "Autonomous drone delivery", body: "Software for planning and executing short-range deliveries." },
  { title: "AI-assisted mission planning", body: "Route, payload and safety planning supported by AI." },
  { title: "Multi-drone coordination", body: "Coordinating several aircraft as one managed fleet." },
  { title: "Logistics optimisation", body: "Connecting aerial delivery to existing business systems." },
  { title: "Aerial security monitoring", body: "Extending our computer-vision work to the air." },
  { title: "Autonomous operations", body: "Systems that run reliably with minimal manual control." },
];

const Innovation = () => (
  <Layout>
    <Seo {...pageMeta["/innovation"]} />
    <PageHeader
      eyebrow="Research & innovation"
      title="Beyond software. Building what's next."
      lead="Alongside our business software, NextGen is researching autonomous drone technology. This is a long-term research and development initiative — not a product or service we offer today."
    />

    <section className="section">
      <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-5 text-[17px] leading-relaxed text-muted-foreground">
          <h2 className="text-2xl text-foreground">Our approach</h2>
          <p>
            We're starting where a software company should: with simulation, technical development and controlled
            demonstrations. The aim is to build the planning, coordination and integration software that autonomous
            systems need.
          </p>
          <p>
            Real-world flight operations require the appropriate aviation approvals and qualified operating partners.
            We will only operate within those requirements.
          </p>
          <div className="rounded-xl border border-border bg-card p-5 text-[15px]">
            <p className="font-semibold text-foreground">Please note</p>
            <p className="mt-1">
              We do not currently offer commercial drone delivery or monitoring, and we have not announced pricing or
              launch dates.
            </p>
          </div>
        </div>
        <div>
          <h2 className="text-2xl">Areas of research</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {interests.map((i) => (
              <li key={i.title} className="card-quiet p-6">
                <h3 className="text-base">{i.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{i.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
    <CtaBand
      title="Interested in partnering on research?"
      lead="We welcome conversations with aviation, logistics and academic partners."
      topic="partnership"
    />
  </Layout>
);

export default Innovation;
