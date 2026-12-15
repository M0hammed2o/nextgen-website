/* eslint-disable react-refresh/only-export-components */
import { Link } from "react-router-dom";
import type { LegalBlock } from "@/content/types";
import { parseInline } from "@/lib/legal-inline";

/** Shared renderer for legal documents and Knowledge Centre articles (same block format). */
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

export const Block = ({ b }: { b: LegalBlock }) => {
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

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

