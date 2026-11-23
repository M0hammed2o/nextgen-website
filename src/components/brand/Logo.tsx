import { cn } from "@/lib/utils";

/**
 * NextGen "Step" mark (Concept A).
 * An N whose second stem — the "next" step — is raised and set in emerald.
 */
export const LogoMark = ({
  className,
  tone = "light",
  title,
}: {
  className?: string;
  tone?: "light" | "dark";
  title?: string;
}) => {
  const ink = tone === "light" ? "#202426" : "#F7F8F6";
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("h-8 w-8", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect x="5" y="9" width="5" height="18" rx="1" fill={ink} />
      <path d="M5 9h5l12 14v4h-5L5 13z" fill={ink} />
      <rect x="22" y="5" width="5" height="18" rx="1" fill="#10B981" />
    </svg>
  );
};

export const Logo = ({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) => (
  <span className={cn("inline-flex items-center gap-2.5", className)}>
    <LogoMark tone={tone} className="h-7 w-7" />
    <span className="flex items-baseline gap-1.5 leading-none">
      <span className={cn("text-[17px] font-semibold tracking-[-0.03em]", tone === "light" ? "text-[#202426]" : "text-white")}>
        NextGen
      </span>{" "}
      <span className={cn("text-[17px] font-normal tracking-[-0.02em]", tone === "light" ? "text-[#59625F]" : "text-[#A7B0AC]")}>
        Intelligence
      </span>
    </span>
  </span>
);
