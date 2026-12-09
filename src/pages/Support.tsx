import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { ExternalA } from "@/components/site/Blocks";
import { pageMeta } from "@/content/meta";
import { clientPlatforms, site } from "@/content/site";

const Support = () => (
  <Layout>
    <Seo {...pageMeta["/support"]} />
    <PageHeader
      eyebrow="Support"
      title="Help for customers using our platforms."
      lead="Existing customers can reach us by email or phone. Support hours, response times and service levels are set out in your service agreement."
    />
    <section className="section">
      <div className="container-site grid gap-6 lg:grid-cols-3">
        <div className="card-quiet p-7">
          <h2 className="text-lg">Technical support</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
            Tell us your business name, the platform, what happened and when. Screenshots help — but never send passwords.
          </p>
          <ul className="mt-5 space-y-2 text-[15px]">
            <li>
              <a href={`mailto:${site.email}?subject=Support%20request`} className="link-ink">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="link-ink">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <Link to="/contact?topic=technical-support" className="link-ink">
                Support request form
              </Link>
            </li>
          </ul>
        </div>
        <div className="card-quiet p-7 lg:col-span-2">
          <h2 className="text-lg">Sign in to your platform</h2>
          <ul className="mt-4 divide-y divide-border">
            {clientPlatforms.map((p) => (
              <li key={p.href} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <span>
                  <span className="block font-medium">{p.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {p.description} · operated by {p.operator}
                  </span>
                </span>
                <ExternalA href={p.href} className="link-ink text-[15px]">
                  {new URL(p.href).host}
                </ExternalA>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            GenBridge platforms are supported by GENBRIDGE (Pty) Ltd. Requests to delete personal data: see{" "}
            <Link to="/data-deletion" className="link-ink">
              Data Deletion
            </Link>
            . Security issues:{" "}
            <Link to="/trust#vulnerability-disclosure" className="link-ink">
              report a vulnerability
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  </Layout>
);

export default Support;
