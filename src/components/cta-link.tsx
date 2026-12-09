import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

const VARIANTS = {
  /** Inverted fill that turns brand violet on hover. */
  primary:
    "border-foreground bg-foreground text-background hover:border-brand hover:bg-brand hover:text-brand-foreground",
  /** Hairline outline. */
  secondary: "border-border-strong text-foreground hover:bg-foreground/5",
} as const;

const ICON_BG = {
  primary: "bg-background/15",
  secondary: "bg-foreground/[0.06]",
} as const;

type CtaLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof VARIANTS;
  size?: "sm" | "md";
  icon?: React.ReactNode;
  external?: boolean;
  className?: string;
};

/**
 * Square-cornered call-to-action link with a boxed icon on the right. On
 * hover the icon slides out and back in (see `.cta` in globals.css).
 */
export function CtaLink({
  href,
  children,
  variant = "primary",
  size = "md",
  icon = <ArrowUpRight />,
  external = false,
  className,
}: CtaLinkProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      className={cn(
        "cta inline-flex items-center gap-3 rounded-xs border font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        size === "md" ? "h-11 pl-4 pr-1.5 text-sm" : "h-9 pl-3 pr-1 text-[0.8rem]",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
      <span
        aria-hidden
        className={cn(
          "cta-icon grid shrink-0 place-items-center overflow-hidden rounded-xs [&_svg]:size-4",
          size === "md" ? "size-8" : "size-7",
          ICON_BG[variant],
        )}
      >
        {icon}
      </span>
    </a>
  );
}
