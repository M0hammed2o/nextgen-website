import type { Solution } from "@/content/solutions";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";
import { SolutionIcon } from "./SolutionIcon";

/**
 * Product imagery.
 * - Real screenshots come from `screenshots` in src/content/solutions.ts (files in /public/screens).
 * - Without screenshots, an elegant placeholder panel is shown. To replace it, drop an image in
 *   /public/screens and add it to that product's `screenshots` array — no component changes needed.
 */
export const ProductVisual = ({ solution, className, compact = false }: { solution: Solution; className?: string; compact?: boolean }) => {
  const shots = solution.screenshots;
  const phone = shots.find((s) => s.kind === "phone");
  const doc = shots.find((s) => s.kind === "document");
  const desktop = shots.find((s) => s.kind === "desktop");

  if (phone && !compact) {
    return (
      <figure className={cn("relative flex min-h-[440px] items-start justify-center overflow-hidden rounded-2xl bg-[#E6EBE8] px-6 pt-9", className)}>
        <div className="grid-hairline pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative z-10 h-[470px] w-[236px] overflow-hidden rounded-[30px] border-[7px] border-charcoal bg-white shadow-[0_30px_60px_-24px_rgba(32,36,38,0.55)]">
          <img src={asset(phone.src)} alt={phone.alt} width={phone.width} height={phone.height} decoding="async" className="block h-auto w-full" />
        </div>
        {doc && (
          <div className="absolute bottom-6 right-5 z-20 hidden w-[184px] rotate-[3deg] overflow-hidden rounded-lg bg-white shadow-[0_24px_50px_-20px_rgba(32,36,38,0.5)] sm:block">
            <img src={asset(doc.src)} alt={doc.alt} width={doc.width} height={doc.height} loading="lazy" decoding="async" className="block h-auto w-full" />
          </div>
        )}
        <figcaption className="sr-only">{phone.caption}</figcaption>
      </figure>
    );
  }

  const shot = desktop ?? doc ?? phone;
  if (shot) {
    return (
      <figure className={cn("overflow-hidden rounded-2xl border border-border bg-card shadow-[0_24px_60px_-28px_rgba(32,36,38,0.4)]", className)}>
        <BrowserBar />
        <img
          src={asset(shot.src)}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          loading="lazy"
          decoding="async"
          className={cn("block w-full object-cover object-top", compact ? "h-[200px]" : "aspect-[16/10] h-auto")}
        />
      </figure>
    );
  }

  // Placeholder panel (no screenshot supplied yet)
  const features = solution.groups.flatMap((g) => g.features);
  const shipped = features.filter((f) => f.status === "live" || f.status === "testing");
  const highlights = (shipped.length > 0 ? shipped : features).slice(0, compact ? 3 : 4);

  return (
    <div
      className={cn("overflow-hidden rounded-2xl border border-border bg-card shadow-[0_24px_60px_-28px_rgba(32,36,38,0.35)]", className)}
      role="img"
      aria-label={`${solution.shortName} — product preview`}
    >
      <BrowserBar label={solution.shortName} />
      <div className={cn("dark-surface grid-hairline-dark relative flex flex-col justify-between p-6 md:p-8", compact ? "min-h-[200px]" : "aspect-[16/10]")}>
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#10B981]/12 ring-1 ring-[#10B981]/30">
            <SolutionIcon name={solution.icon} className="h-5 w-5 text-[#10B981]" />
          </span>
          <span className="text-lg font-semibold tracking-[-0.02em] text-white">{solution.shortName}</span>
        </div>
        <ul className={cn("grid gap-2.5", compact ? "mt-5" : "mt-8 sm:grid-cols-2")} aria-hidden="true">
          {highlights.map((f) => (
            <li key={f.name} className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-[13px] text-[#E2E6E4]">
              {f.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const BrowserBar = ({ label }: { label?: string }) => (
  <div className="flex h-9 items-center gap-1.5 border-b border-border bg-[#F1F3F1] px-3.5" aria-hidden="true">
    <span className="h-2.5 w-2.5 rounded-full bg-[#D3D8D5]" />
    <span className="h-2.5 w-2.5 rounded-full bg-[#D3D8D5]" />
    <span className="h-2.5 w-2.5 rounded-full bg-[#D3D8D5]" />
    {label && <span className="ml-3 font-mono text-[11px] text-muted-foreground">nextgen · {label.toLowerCase()}</span>}
  </div>
);
