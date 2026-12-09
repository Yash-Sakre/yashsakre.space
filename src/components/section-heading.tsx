import { cn } from "@/lib/utils";
import { ScrambleText } from "@/components/pixel/scramble-text";

/** Tiny uppercase mono label. */
export function Eyebrow({
  children,
  className,
  as: Tag = "span",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "span" | "h2" | "h3" | "p";
}) {
  return <Tag className={cn("eyebrow", className)}>{children}</Tag>;
}

/** Section header: a square brand "pixel" + an eyebrow that decodes on scroll. */
export function SectionHeading({
  label,
  count,
  description,
  className,
}: {
  label: string;
  /** Optional item count, shown after the label as e.g. "03". */
  count?: number;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <h2 className="eyebrow inline-flex items-center gap-2.5">
        <span aria-hidden className="size-1.5 shrink-0 bg-brand" />
        <ScrambleText text={label} />
        {count !== undefined ? (
          <span className="font-pixel text-[0.7rem] tracking-normal text-brand">
            {String(count).padStart(2, "0")}
          </span>
        ) : null}
      </h2>
      {description ? (
        <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
