import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/site/Seo";
import { pageMeta } from "@/content/meta";
import { PageHeader } from "@/components/site/PageHeader";
import { site } from "@/content/site";

const points = [
  { title: "Free consultation", body: "We start with a no-obligation conversation about your business and what would help." },
  { title: "Quoted for your setup", body: "Pricing depends on the product, the number of locations and any integrations you need." },
  { title: "Built to be affordable", body: "Our mission is to put sophisticated software within reach of independent businesses." },
];

const Pricing = () => (
  <Layout>
    <Seo {...pageMeta["/pricing"]} />
    <PageHeader
      eyebrow="Pricing"
      title="Sophisticated software, priced for real businesses."
      lead="We don't publish one-size-fits-all prices. We'd rather understand your business and quote honestly for what you need."
    >
      <Button asChild size="lg">
        <Link to="/contact?type=pricing">
          Request pricing <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link to="/contact?topic=demo">Book a free consultation</Link>
      </Button>
    </PageHeader>
    <section className="section">
      <div className="container-site">
        <ul className="grid gap-4 md:grid-cols-3">
          {points.map((p) => (
            <li key={p.title} className="card-quiet p-7">
              <h2 className="text-lg">{p.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-muted-foreground">
          Prefer to talk now? Call{" "}
          <a href={site.phoneHref} className="link-ink">
            {site.phoneDisplay}
          </a>{" "}
          or email{" "}
          <a href={`mailto:${site.email}`} className="link-ink">
            {site.email}
          </a>
          .
        </p>
      </div>
    </section>
  </Layout>
);

export default Pricing;
