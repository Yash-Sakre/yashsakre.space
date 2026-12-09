import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

type RevealProps = React.ComponentProps<"div"> & {
  /** Stagger helper: delays the fade-up by `delay` seconds (load reveals only). */
  delay?: number;
  /**
   * `load`: fade up when the page loads, for content at the top of a page.
   * `scroll` (default): fade up as it scrolls into view, where the browser
   * supports scroll-driven animations; otherwise the same as `load`.
   */
  when?: "load" | "scroll";
};

/**
 * Fade-up entrance, in CSS only (see `.reveal` in globals.css). The content
 * is visible by default and the animation only ever ends visible, so the
 * page reads fine even if JavaScript is slow, blocked, or fails. Skipped
 * entirely under `prefers-reduced-motion`.
 */
export function Reveal({ delay = 0, when = "scroll", className, style, ...props }: RevealProps) {
  return (
    <div
      className={cn("reveal", when === "scroll" && "reveal-scroll", className)}
      style={{ "--reveal-delay": `${delay}s`, ...style } as CSSProperties}
      {...props}
    />
  );
}
