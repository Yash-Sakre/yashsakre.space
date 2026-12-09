import type { CSSProperties } from "react";

import { socials } from "@/lib/data";
import { getContributions, githubUsername, type ContributionDay } from "@/lib/github";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";

const LEVEL_CLASS: Record<ContributionDay["level"], string> = {
  0: "bg-foreground/[0.07]",
  1: "bg-brand/30",
  2: "bg-brand/55",
  3: "bg-brand/80",
  4: "bg-brand",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const dateLabel = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** Group days into Sunday-first week columns, padding the first week. */
function toWeeks(days: ContributionDay[]) {
  const weeks: (ContributionDay | null)[][] = [];
  const firstWeekday = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  let week: (ContributionDay | null)[] = Array(firstWeekday).fill(null);
  for (const day of days) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push([...week, ...Array(7 - week.length).fill(null)]);
  return weeks;
}

/** A month label sits above the first week that starts in that month. */
function monthLabels(weeks: (ContributionDay | null)[][]) {
  return weeks.map((week, i) => {
    const first = week.find(Boolean);
    if (!first) return null;
    const d = new Date(`${first.date}T00:00:00Z`);
    // Skip a label crammed into the first partial column, or one starting so
    // close to the right edge that it would be cut off.
    if (i === 0 && d.getUTCDate() > 7) return null;
    if (i > weeks.length - 3) return null;
    return d.getUTCDate() <= 7 ? MONTHS[d.getUTCMonth()] : null;
  });
}

export async function Contributions() {
  const username = githubUsername(socials.github);
  const data = await getContributions(username);
  if (!data) return null;

  const weeks = toWeeks(data.days);
  const labels = monthLabels(weeks);
  const cols = { "--cols": weeks.length } as CSSProperties;

  return (
    <Section id="github">
      <SectionHeading label="GitHub Contributions" />

      <Reveal className="mt-8">
        <div className="overflow-x-auto pb-1">
          <div className="min-w-xl">
            {/* Month labels */}
            <div
              aria-hidden
              className="mb-2 grid h-3 grid-cols-[repeat(var(--cols),minmax(0,1fr))] gap-0.75"
              style={cols}
            >
              {labels.map((label, i) => (
                <span key={i} className="eyebrow overflow-visible whitespace-nowrap text-[0.6rem]">
                  {label}
                </span>
              ))}
            </div>

            {/* Calendar: one column per week, Sunday at the top. */}
            <div
              role="img"
              aria-label={`${data.total} contributions in the last year`}
              className="grid grid-flow-col grid-cols-[repeat(var(--cols),minmax(0,1fr))] grid-rows-7 gap-0.75"
              style={cols}
            >
              {weeks.flatMap((week, w) =>
                week.map((day, d) =>
                  day ? (
                    <span
                      key={day.date}
                      title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${dateLabel.format(new Date(`${day.date}T00:00:00Z`))}`}
                      className={cn(
                        "aspect-square rounded-[1px] transition-transform duration-150 hover:scale-125",
                        LEVEL_CLASS[day.level],
                      )}
                    />
                  ) : (
                    <span key={`pad-${w}-${d}`} className="aspect-square" />
                  ),
                ),
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted-foreground">
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer noopener"
            className="transition-colors hover:text-foreground"
          >
            <span className="font-pixel text-sm text-foreground">{data.total}</span> contributions
            in the last year
          </a>
          <span aria-hidden className="inline-flex items-center gap-1.5">
            Less
            {([0, 1, 2, 3, 4] as const).map((l) => (
              <span key={l} className={cn("size-2.5 rounded-[1px]", LEVEL_CLASS[l])} />
            ))}
            More
          </span>
        </div>
      </Reveal>
    </Section>
  );
}
