import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Seo } from "@/components/site/Seo";
import { pageMeta } from "@/content/meta";
import { getLegalDoc, legalDocs } from "@/content/legal";
import type { LegalBlock, LegalDoc } from "@/content/types";
import { parseInline } from "@/lib/legal-inline";

const Inline = ({ s }: { s: string }) => (
  <>
    {parseInline(s).map((p, i) =>
      "href" in p ? (
        p.href.startsWith("/") ? (
          <Link key={i} to={p.href} className="link-ink">
            {p.text}
          </Link>
        ) : (
          <a key={i} href={p.href} className="link-ink" {...(p.href.startsWith("http") ? { rel: "noopener noreferrer" } : {})}>
            {p.text}
          </a>
        )
      ) : (
        <span key={i}>{p.text}</span>
      ),
    )}
  </>
);

const Block = ({ b }: { b: LegalBlock }) => {
  if ("p" in b) return <p><Inline s={b.p} /></p>;
  if ("h3" in b) return <h3 className="pt-2 text-lg font-semibold text-foreground"><Inline s={b.h3} /></h3>;
  if ("ul" in b)
    return (
      <ul className="list-disc space-y-1.5 pl-5">
        {b.ul.map((x) => (
          <li key={x}><Inline s={x} /></li>
        ))}
      </ul>
    );
  if ("ol" in b)
    return (
      <ol className="list-decimal space-y-1.5 pl-5">
        {b.ol.map((x) => (
          <li key={x}><Inline s={x} /></li>
        ))}
      </ol>
    );
  return (
    <div className="rounded-xl border border-[hsl(var(--emerald-ink)/0.3)] bg-accent/60 p-5 text-foreground">
      {b.title && <p className="mb-1 font-semibold">{b.title}</p>}
      <p><Inline s={b.callout} /></p>
    </div>
  );
};

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Renders a legal document from src/content/legal. The build renders the same data to static HTML. */
const LegalPage = ({ path }: { path: string }) => {
  const doc = getLegalDoc(path) as LegalDoc;
  return (
  <Layout>
    <Seo {...(pageMeta[doc.path] ?? { title: doc.title, description: doc.summary })} />
    <section className="section">
      <div className="container-site grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
        <nav aria-label="Contents" className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
          <p className="eyebrow mb-4">Contents</p>
          <ol className="space-y-2 text-sm">
            {doc.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-muted-foreground hover:text-foreground">
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
          <p className="eyebrow mb-3 mt-10">Policies</p>
          <ul className="space-y-2 text-sm">
            {legalDocs.map((d) => (
              <li key={d.path}>
                <Link to={d.path} className={d.path === doc.path ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground"}>
                  {d.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <article className="min-w-0 max-w-3xl">
          {doc.approval === "draft" && (
            <p role="note" className="mb-8 rounded-xl border border-[#B7791F]/40 bg-[#FBF3E6] px-4 py-3 text-sm text-[#5C3A08]">
              <strong>Draft for review.</strong> This version has not yet been approved for publication.
            </p>
          )}
          <h1 className="text-4xl md:text-[2.75rem]">{doc.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{doc.summary}</p>
          <p className="mt-4 font-mono text-xs text-muted-foreground">
            Effective {formatDate(doc.effectiveDate)} · Version {doc.version}
          </p>
          <div className="mt-10 space-y-10 text-[15.5px] leading-relaxed text-muted-foreground">
            {doc.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-24 space-y-4">
                <h2 id={`${s.id}-h`} className="text-xl text-foreground md:text-2xl">
                  {s.heading}
                </h2>
                {s.blocks.map((b, i) => (
                  <Block key={i} b={b} />
                ))}
              </section>
            ))}
          </div>
        </article>
      </div>
    </section>
  </Layout>
);
};

export default LegalPage;
