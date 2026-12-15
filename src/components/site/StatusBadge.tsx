import { cn } from "@/lib/utils";
import { statusMeta, statusOrder, type Status } from "@/content/site";
import { stageMeta } from "@/content/projects";

const styles: Record<Status, string> = {
  live: "bg-[#E7F6EF] text-[#04654A] ring-[#10B981]/30",
  testing: "bg-[#EEF2F7] text-[#2F4A6B] ring-[#2F4A6B]/20",
  development: "bg-[#FBF3E6] text-[#7A4B0B] ring-[#B7791F]/25",
  roadmap: "bg-[#F1F2F1] text-[#4A524F] ring-[#59625F]/20",
  research: "bg-[#F3EFF8] text-[#553C7B] ring-[#6B4FA0]/20",
};

const dots: Record<Status, string> = {
  live: "bg-[#10B981]",
  testing: "bg-[#4A6B93]",
  development: "bg-[#D69E2E]",
  roadmap: "bg-transparent ring-1 ring-inset ring-[#59625F]",
  research: "bg-[#7E63B0]",
};

export const StatusBadge = ({ status, className }: { status?: Status; className?: string }) =>
  !status ? null : (
  <span
    className={cn(
      "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
      styles[status],
      className,
    )}
  >
    <span className={cn("h-1.5 w-1.5 rounded-full", dots[status])} aria-hidden="true" />
    {statusMeta[status].label}
  </span>
  );

/** For platforms owned by a partner company (e.g. GenBridge) — we don't publish their feature statuses. */
export const PartnerBadge = ({ name, className }: { name: string; className?: string }) => (
  <span
    className={cn(
      "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-charcoal px-2.5 py-0.5 text-xs font-medium text-white",
      className,
    )}
  >
    {name} platform
  </span>
);

/** Product-level badge: status for NextGen products, partner label for partner platforms. */
export const SolutionBadge = ({
  solution,
  className,
}: {
  solution: { productStatus?: Status; platformOf?: { name: string }; stageLabel?: string };
  className?: string;
}) =>
  solution.stageLabel ? (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium text-[#4A524F] ring-1 ring-inset ring-[#59625F]/30",
        className,
      )}
    >
      {solution.stageLabel}
    </span>
  ) : solution.platformOf ? (
    <PartnerBadge name={solution.platformOf.name} className={className} />
  ) : (
    <StatusBadge status={solution.productStatus} className={className} />
  );

export const StatusLegend = ({ className }: { className?: string }) => (
  <dl className={cn("grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-5", className)}>
    {statusOrder.map((s) => (
      <div key={s} className="flex flex-col gap-1.5">
        <dt>
          <StatusBadge status={s} />
        </dt>
        <dd className="text-muted-foreground">{statusMeta[s].description}</dd>
      </div>
    ))}
  </dl>
);

/** Project stage (Our Work): deployed vs proposal / demonstration / research. */
export const StageBadge = ({ stage }: { stage: keyof typeof stageMeta }) => {
  const tone =
    stage === "deployed"
      ? "bg-[#E7F6EF] text-[#04654A] ring-[#10B981]/30"
      : stage === "development"
        ? "bg-[#FBF3E6] text-[#7A4B0B] ring-[#B7791F]/25"
        : stage === "research"
          ? "bg-[#F3EFF8] text-[#553C7B] ring-[#6B4FA0]/20"
          : "bg-[#F1F2F1] text-[#4A524F] ring-[#59625F]/20";
  return (
    <span title={stageMeta[stage].description} className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${tone}`}>
      {stageMeta[stage].label}
    </span>
  );
};

