import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const PageHeader = ({
  eyebrow,
  title,
  lead,
  children,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  className?: string;
}) => (
  <header className={cn("border-b border-border bg-background", className)}>
    <div className="container-site pb-14 pt-16 md:pb-20 md:pt-24">
      <div className="reveal max-w-3xl">
        {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
        <h1 className="text-4xl leading-[1.08] md:text-[3.5rem]">{title}</h1>
        {lead && <p className="lead mt-6 max-w-2xl">{lead}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </div>
  </header>
);

export const SectionHeading = ({
  eyebrow,
  title,
  lead,
  className,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
  align?: "left" | "center";
}) => (
  <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
    {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
    <h2 className="text-3xl leading-tight md:text-[2.5rem]">{title}</h2>
    {lead && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{lead}</p>}
  </div>
);
