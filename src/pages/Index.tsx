import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/site/Seo";
import { SectionHeading } from "@/components/site/PageHeader";
import { SolutionBadge, StatusBadge } from "@/components/site/StatusBadge";
import { SolutionIcon } from "@/components/site/SolutionIcon";
import { ProductVisual } from "@/components/site/ProductVisual";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { getSolution } from "@/content/solutions";
import { groupedSolutions, orderedSolutions } from "@/content/navigation";
import { projects } from "@/content/projects";
import { pageMeta } from "@/content/meta";
import { site, type Status } from "@/content/site";

const ledger: { sector: string; system: string; status: Status }[] = [
  { sector: "Hospitality", system: "WhatsApp ordering + POS", status: "live" },
  { sector: "Fitness", system: "Muscle Factory", status: "live" },
  { sector: "Retail", system: "Midlands Builders Supply", status: "live" },
  { sector: "Construction", system: "Mirai Construction · HMH Group", status: "live" },
  { sector: "Workforce", system: "MNJ Systems", status: "live" },
  { sector: "Delivery", system: "Uber Eats order integration", status: "testing" },
];

const clientNames = ["Muscle Factory", "Midlands Builders Supply", "MNJ Systems", "Mirai Construction", "HMH Group"];

const principles = [
  { title: "Practical first", body: "We start from how your business actually runs and automate the repetitive work around it." },
  { title: "Affordable by design", body: "Sophisticated software shouldn't be priced only for large enterprises." },
  { title: "Built and supported by us", body: "We write the code, deploy it and support it in production — no hand-offs." },
  { title: "Honest about status", body: "Every feature is labelled live, in testing or on the roadmap. No surprises after you sign." },
];

const Index = () => {
  const whatsapp = getSolution("whatsapp-ordering")!;
  const featured = projects.filter((p) => p.status === "live").slice(0, 3);

  return (
    <Layout>
      <Seo {...pageMeta["/"]} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="grid-hairline pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden="true" />
        <div className="container-site relative grid items-center gap-12 pb-20 pt-12 md:pt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:pb-24">
          <div className="reveal">
            <p className="eyebrow mb-6">Business software · {site.city}, South Africa</p>
            <h1 className="text-[2.6rem] leading-[1.03] sm:text-6xl lg:text-[3.7rem] xl:text-[4rem]">
              Technology that moves businesses forward.
            </h1>
            <p className="lead mt-6 max-w-xl">
              We build the software that runs restaurants, gyms, retailers, contractors and growing businesses — point of
              sale, AI WhatsApp ordering, stock, payroll and custom systems that cut out manual admin.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/solutions">
                  Explore our solutions <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/contact?topic=demo">Book a demo</Link>
              </Button>
            </div>
            <nav aria-label="Solutions" className="mt-10 hidden sm:block">
              <ul className="flex flex-wrap gap-2">
                {orderedSolutions.filter((s) => !s.stageLabel).map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/solutions/${s.slug}`}
                      className="inline-flex min-h-[34px] items-center gap-2 rounded-full border border-border bg-card px-3 text-[12.5px] font-medium text-foreground transition-colors hover:border-foreground/30"
                    >
                      <SolutionIcon name={s.icon} className="h-3.5 w-3.5 text-emerald-ink" />
                      {s.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="reveal [animation-delay:90ms]">
            <ProductVisual solution={whatsapp} />
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Real output from our ordering platform, using a demo menu.
            </p>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section aria-labelledby="clients-heading" className="border-b border-border bg-card">
        <div className="container-site flex flex-col gap-5 py-8 md:flex-row md:items-center md:gap-10">
          <h2 id="clients-heading" className="shrink-0 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Systems built for
          </h2>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {clientNames.map((c) => (
              <li key={c} className="text-[15px] font-semibold tracking-[-0.01em] text-charcoal/80">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Solutions, grouped */}
      <section className="section">
        <div className="container-site">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="What we do"
              title="One partner for the software your business runs on."
              lead="Platforms that began as real builds for real clients — now available to businesses in the same industries."
            />
            <Link to="/solutions" className="link-ink inline-flex shrink-0 items-center gap-1 text-[15px]">
              All solutions <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-14 space-y-12">
            {groupedSolutions.map((g) => (
              <Reveal key={g.id}>
                <h3 className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">{g.title}</h3>
                <ul className={`grid gap-4 sm:grid-cols-2 ${g.items.length === 4 ? "lg:grid-cols-4" : g.items.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"}`}>
                  {g.items.map((s) => (
                    <li key={s.slug}>
                      <Link to={`/solutions/${s.slug}`} className="card-quiet card-hover group flex h-full flex-col p-6">
                        <div className="flex items-start justify-between gap-3">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-charcoal">
                            <SolutionIcon name={s.icon} className="h-5 w-5" />
                          </span>
                          <SolutionBadge solution={s} />
                        </div>
                        <h4 className="mt-6 text-lg font-semibold tracking-[-0.02em]">{s.shortName}</h4>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.tagline}</p>
                        <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-emerald-ink">
                          Explore
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Restaurant spotlight */}
      <section className="section border-y border-border bg-card">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Featured platform"
              title="Every order channel, one restaurant system."
              lead="Counter sales, AI-assisted WhatsApp orders and online payments already run through one platform — backed by more than 3,800 automated tests."
            />
            <ul className="mt-8 divide-y divide-border border-y border-border">
              {[
                { name: "Point of sale", status: "live" as Status },
                { name: "AI WhatsApp ordering", status: "live" as Status },
                { name: "Online payment links", status: "live" as Status },
                { name: "Stock, recipes and loyalty", status: "testing" as Status },
                { name: "Uber Eats order integration", status: "testing" as Status },
                { name: "Xero accounting sync", status: "roadmap" as Status },
              ].map((c) => (
                <li key={c.name} className="flex items-center justify-between gap-4 py-3.5 text-[15px]">
                  {c.name}
                  <StatusBadge status={c.status} />
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
              <Link to="/solutions/restaurant-pos" className="link-ink inline-flex items-center gap-1 text-[15px]">
                Restaurant POS <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/solutions/whatsapp-ordering" className="link-ink inline-flex items-center gap-1 text-[15px]">
                WhatsApp ordering <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <figure className="overflow-hidden rounded-2xl border border-border bg-[#E6EBE8] p-6 sm:p-8">
              <div className="grid grid-cols-2 items-start gap-4 sm:gap-6">
                <img
                  src={`${import.meta.env.BASE_URL}screens/restaurant-digital-receipt.webp`}
                  alt="Digital receipt for a demo delivery order with items, modifiers, delivery fee, VAT and total."
                  width={840}
                  height={1380}
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-lg bg-white shadow-[0_18px_40px_-20px_rgba(32,36,38,0.45)]"
                />
                <img
                  src={`${import.meta.env.BASE_URL}screens/restaurant-kitchen-ticket.webp`}
                  alt="Kitchen ticket for the same demo order with options, removed ingredients and a customer note."
                  width={1040}
                  height={1600}
                  loading="lazy"
                  decoding="async"
                  className="mt-10 w-full rounded-lg bg-white shadow-[0_18px_40px_-20px_rgba(32,36,38,0.45)]"
                />
              </div>
              <figcaption className="mt-5 text-center text-xs text-muted-foreground">
                Receipt and kitchen ticket generated by the platform for a demo order.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Systems ledger + our work */}
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <SectionHeading eyebrow="Our work" title="Real systems, running in real businesses." />
            <div className="dark-surface mt-8 overflow-hidden rounded-2xl">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Systems NextGen Intelligence has built and their current status</caption>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Sector</th>
                    <th scope="col">System</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ledger.map((row) => (
                    <tr key={row.system} className="border-b border-white/[0.06] last:border-0">
                      <td className="hidden w-[32%] py-4 pl-6 pr-2 font-mono text-[12px] text-neutral sm:table-cell">{row.sector}</td>
                      <td className="py-4 pl-6 pr-2 text-[#F1F3F2] sm:pl-0">
                        <span className="block font-mono text-[11px] text-neutral sm:hidden">{row.sector}</span>
                        {row.system}
                      </td>
                      <td className="py-4 pr-6 text-right">
                        <span className="inline-flex items-center gap-2 whitespace-nowrap text-[12px] text-[#D7DCD9]">
                          <span className={row.status === "live" ? "h-1.5 w-1.5 rounded-full bg-[#10B981]" : "h-1.5 w-1.5 rounded-full bg-[#7C93B3]"} aria-hidden="true" />
                          {row.status === "live" ? "Live" : "In testing"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <div className="grid content-start gap-4 lg:pt-[92px]">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 60} className="card-quiet p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{p.industry}</span>
                  <StatusBadge status={p.status} />
                </div>
                <h3 className="mt-4 text-lg">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.solution}</p>
              </Reveal>
            ))}
            <Link to="/our-work" className="link-ink inline-flex items-center gap-1 text-[15px]">
              All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why NextGen */}
      <section className="dark-surface section">
        <div className="container-site grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Why NextGen"
              title="Advanced software shouldn't be complicated or unaffordable."
              lead="Our job is to build practical systems that automate repetitive tasks, give owners a clear view of their operations, and scale as the business grows."
            />
          </Reveal>
          <Reveal delay={80}>
            <ul className="grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2">
              {principles.map((p, i) => (
                <li key={p.title} className="bg-charcoal p-7">
                  <span className="font-mono text-xs text-primary">0{i + 1}</span>
                  <h3 className="mt-4 text-lg">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral">{p.body}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Vision + innovation */}
      <section className="section">
        <div className="container-site grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Reveal className="card-quiet p-8 md:p-10">
            <p className="eyebrow mb-4">Our vision</p>
            <h2 className="text-2xl leading-snug md:text-3xl">
              A South African technology company building software for many industries — and, in time, for markets
              beyond our borders.
            </h2>
            <Link to="/about" className="link-ink mt-6 inline-flex items-center gap-1 text-[15px]">
              About NextGen <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <Link to="/solutions/drone-systems" className="card-quiet card-hover group flex h-full flex-col justify-between p-8 md:p-10">
              <div>
                <p className="eyebrow mb-4">Research &amp; innovation</p>
                <h2 className="text-2xl leading-snug">Beyond software. Building what's next.</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Early-stage research into autonomous drone systems, starting with simulation and controlled demonstrations.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-emerald-ink">
                Read about our research <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
};

export default Index;
