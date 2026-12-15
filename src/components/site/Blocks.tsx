import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import type { Faq, Step } from "@/content/types";
import { cn } from "@/lib/utils";

/** Breadcrumb trail. The build step emits matching BreadcrumbList structured data. */
export const Breadcrumbs = ({ items, className }: { items: { label: string; to?: string }[]; className?: string }) => (
  <nav aria-label="Breadcrumb" className={cn("mb-6 text-sm text-muted-foreground", className)}>
    <ol className="flex flex-wrap items-center gap-2">
      <li>
        <Link to="/" className="hover:text-foreground">
          Home
        </Link>
      </li>
      {items.map((it, i) => (
        <li key={it.label} className="flex items-center gap-2">
          <span aria-hidden="true">/</span>
          {it.to && i < items.length - 1 ? (
            <Link to={it.to} className="hover:text-foreground">
              {it.label}
            </Link>
          ) : (
            <span aria-current="page" className="text-foreground">
              {it.label}
            </span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

/** Native <details> accordion: works without JavaScript and with keyboards and screen readers. */
export const FaqList = ({ faqs, className }: { faqs: Faq[]; className?: string }) => (
  <div className={cn("divide-y divide-border overflow-hidden rounded-xl border border-border bg-card", className)}>
    {faqs.map((f) => (
      <details key={f.q} className="group">
        <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15px] font-medium [&::-webkit-details-marker]:hidden">
          {f.q}
          <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <p className="px-5 pb-5 text-[15px] leading-relaxed text-muted-foreground">{f.a}</p>
      </details>
    ))}
  </div>
);

/** Numbered process steps. */
export const StepList = ({ steps, dark = false, className }: { steps: Step[]; dark?: boolean; className?: string }) => (
  <ol className={cn("space-y-0", className)}>
    {steps.map((s, i) => (
      <li key={s.title} className={cn("relative grid grid-cols-[2.25rem_1fr] gap-4 pb-7 last:pb-0")}>
        {i < steps.length - 1 && (
          <span className={cn("absolute left-[1.1rem] top-9 h-[calc(100%-2.25rem)] w-px", dark ? "bg-white/10" : "bg-border")} aria-hidden="true" />
        )}
        <span
          className={cn(
            "relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs",
            dark ? "border-white/15 bg-charcoal text-primary" : "border-border bg-card text-emerald-ink",
          )}
        >
          {String(i + 1).padStart(2, "0")}
        </span>
        <div className="pt-1.5">
          <h3 className="text-base font-semibold">{s.title}</h3>
          <p className={cn("mt-1 text-[15px] leading-relaxed", dark ? "text-neutral" : "text-muted-foreground")}>{s.body}</p>
        </div>
      </li>
    ))}
  </ol>
);

/** Link that is clearly external: icon, new tab, no referrer leakage of window.opener. */
export const ExternalA = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={cn("inline-flex items-center gap-1", className)}>
    {children}
    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    <span className="sr-only">(opens in a new tab)</span>
  </a>
);

export const ArrowLink = ({ to, children, className }: { to: string; children: React.ReactNode; className?: string }) => (
  <Link to={to} className={cn("link-ink inline-flex items-center gap-1 text-[15px]", className)}>
    {children} <ArrowRight className="h-4 w-4" aria-hidden="true" />
  </Link>
);

export const BulletList = ({ items, className }: { items: string[]; className?: string }) => (
  <ul className={cn("space-y-3", className)}>
    {items.map((b) => (
      <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
        {b}
      </li>
    ))}
  </ul>
);
