import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Subtle fade-up as content scrolls into view — pure CSS (scroll-driven animation), no JavaScript,
 * no observers and no state, so hydration stays cheap on long pages. Browsers without
 * `animation-timeline` simply show the content; reduced-motion users get no animation.
 */
export const Reveal = ({
  as: Tag = "div",
  delay: _delay,
  className,
  children,
  ...rest
}: {
  as?: ElementType;
  /** Kept for API compatibility; staggering is not used by the CSS implementation. */
  delay?: number;
  className?: string;
  children: ReactNode;
} & HTMLAttributes<HTMLElement>) => (
  <Tag {...rest} className={cn("reveal-on-scroll", className)}>
    {children}
  </Tag>
);
