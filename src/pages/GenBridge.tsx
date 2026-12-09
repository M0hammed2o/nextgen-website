import { asset } from "@/lib/asset";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/site/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { StatusBadge } from "@/components/site/StatusBadge";
import { pageMeta } from "@/content/meta";
import { genbridge, genbridgePlatforms } from "@/content/genbridge";
import { platformUrls } from "@/content/site";

const GenBridge = () => (
  <Layout>
    <Seo {...pageMeta["/genbridge"]} />
    <PageHeader
      eyebrow="Related platforms"
      title="GenBridge: property, fleet and construction platforms."
      lead={genbridge.relationship}
    >
      <Button asChild size="lg" variant="dark">
        <a href={genbridge.url} target="_blank" rel="noopener noreferrer">
          Visit genbridge.co.za <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </Button>
      <Button asChild size="lg" variant="outline">
        <a href={platformUrls.proplyst} target="_blank" rel="noopener noreferrer">
          Visit Proplyst <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </Button>
    </PageHeader>

    <section className="section pt-14 md:pt-16">
      <div className="container-site space-y-16">
        {genbridgePlatforms.map((p, i) => (
          <article
            key={p.id}
            id={p.id}
            aria-labelledby={`${p.id}-title`}
            className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-14"
          >
            <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <p className="eyebrow">{p.tagline}</p>
                {p.verifiedStatus && <StatusBadge status={p.verifiedStatus.status} />}
              </div>
              <h2 id={`${p.id}-title`} className="text-3xl md:text-4xl">
                {p.name}
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">{p.description}</p>
              {p.verifiedStatus && <p className="mt-3 text-sm text-muted-foreground">{p.verifiedStatus.label}.</p>}
              <ul className="mt-6 flex flex-wrap gap-2">
                {p.highlights.map((h) => (
                  <li key={h} className="rounded-full border border-border bg-card px-3 py-1.5 text-sm">
                    {h}
                  </li>
                ))}
              </ul>
              <Link to={`/solutions/${p.id}`} className="link-ink mt-6 mr-6 inline-flex items-center gap-1">
                Product overview <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-ink mt-6 inline-flex items-center gap-1"
              >
                Visit {new URL(p.url).hostname.replace(/^www\./, "")} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
            <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_24px_60px_-30px_rgba(32,36,38,0.45)]">
              <img src={asset(p.screenshot.src)} alt={p.screenshot.alt} width={1200} height={750} loading="lazy" decoding="async" className="block h-auto w-full" />
              <figcaption className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
                Screenshot: GenBridge website
              </figcaption>
            </figure>
          </article>
        ))}

        <p className="border-t border-border pt-8 text-sm text-muted-foreground">
          Proplyst, GenBridge Fleet Governance and GenBridge Construction are platforms of {genbridge.legalName}. Enquiries
          about them are best directed to GenBridge.
        </p>
      </div>
    </section>
  </Layout>
);

export default GenBridge;
