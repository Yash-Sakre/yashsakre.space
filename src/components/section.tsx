import { cn } from "@/lib/utils";

const tick = "absolute hidden size-[5px] bg-border-strong md:block";

/**
 * A full-width hatched band between sections. Its hairlines run edge to edge;
 * square "pixel" ticks mark where they cross the page frame.
 */
export function StripeDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("bg-stripes h-8 border-y border-border", className)}>
      <div className="relative mx-auto h-full max-w-4xl">
        <span className={cn(tick, "-left-[3px] -top-[3px]")} />
        <span className={cn(tick, "-right-[3px] -top-[3px]")} />
        <span className={cn(tick, "-bottom-[3px] -left-[3px]")} />
        <span className={cn(tick, "-bottom-[3px] -right-[3px]")} />
      </div>
    </div>
  );
}

type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

/** A content band aligned to the page frame, opened by a stripe divider. */
export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("relative scroll-mt-16", className)}>
      <StripeDivider />
      <div className="mx-auto max-w-4xl px-6 py-14 sm:px-10 sm:py-16 md:px-16">{children}</div>
    </section>
  );
}
