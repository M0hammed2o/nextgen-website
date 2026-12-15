import { lazy } from "react";
import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { legalIndex } from "@/content/generated/index-data";
import { site } from "@/content/site";

/**
 * Public staging builds set VITE_WITHHOLD_DRAFT_LEGAL=1 so unapproved policy text is not published on
 * an unprotected URL. The value is replaced at build time, so in that mode the policy renderer and all
 * draft text are left out of the JavaScript bundle entirely (the dynamic import below is never built).
 */
const WITHHOLD = import.meta.env.VITE_WITHHOLD_DRAFT_LEGAL === "1";
const LegalDocPage = WITHHOLD ? null : lazy(() => import("./LegalDocPage"));

/** Current policies already published on the production website (old site). */
const currentPolicy: Record<string, string> = {
  "/privacy": `${site.url}/privacy.html`,
  "/terms": `${site.url}/terms.html`,
  "/data-deletion": `${site.url}/data-deletion.html`,
};

const LegalWithheld = ({ path }: { path: string }) => {
  const title = legalIndex.find((d) => d.path === path)?.title ?? "Policy";
  const current = currentPolicy[path];
  return (
    <Layout>
      <Seo title={title} description={`${title} — under review.`} noindex />
      <section className="section">
        <div className="container-site max-w-2xl">
          <h1 className="text-4xl">{title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            This updated policy is under review and is not published on this preview.
          </p>
          {current ? (
            <p className="mt-4 text-[15px] text-muted-foreground">
              The current version is available at{" "}
              <a className="link-ink" href={current}>
                {current}
              </a>
              .
            </p>
          ) : (
            <p className="mt-4 text-[15px] text-muted-foreground">It will be published when the website launches.</p>
          )}
          <p className="mt-4 text-[15px] text-muted-foreground">
            Questions: <a className="link-ink" href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </section>
    </Layout>
  );
};

const LegalPage = ({ path }: { path: string }) => (LegalDocPage ? <LegalDocPage path={path} /> : <LegalWithheld path={path} />);

export default LegalPage;
