import { achievements, education, experiences } from "@/lib/data";
import { brandKeyFor, BrandIcon } from "@/components/brand-icons";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import { Section } from "@/components/section";
import { Eyebrow, SectionHeading } from "@/components/section-heading";
import { Tooltip } from "@/components/tooltip";

function TechRow({ tech }: { tech: string[] }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-3.5 gap-y-2">
      {tech.map((t) => {
        const key = brandKeyFor(t);
        return key ? (
          <Tooltip key={t} content={t}>
            <span aria-label={t} className="block size-[1.15rem]">
              <BrandIcon name={key} title={t} />
            </span>
          </Tooltip>
        ) : null;
      })}
    </div>
  );
}

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading label="Experience" />

      <ol className="relative mt-10">
        {/* connector */}
        <span aria-hidden className="absolute bottom-2 left-[3.5px] top-2 w-px bg-border" />

        {experiences.map((job) => (
          <li key={job.company} className="relative pl-8">
            {/* Marker sits outside <Reveal>: the reveal's translate would
                otherwise make it the marker's containing block and shift it
                onto the title. */}
            <span
              aria-hidden
              className={cn(
                "absolute left-0 top-1.5 size-2 ring-4 ring-background",
                job.current ? "blink bg-positive" : "bg-border-strong",
              )}
            />
            <Reveal>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                <h3 className="font-medium tracking-tight">
                  {job.role}
                  <span className="text-muted-foreground"> · {job.company}</span>
                </h3>
                <span
                  aria-hidden
                  className="hidden h-px flex-1 -translate-y-1 border-b border-dashed border-border-strong sm:block"
                />
                <span className="shrink-0 font-mono text-xs text-muted-foreground">
                  {job.period}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {[job.location, job.type].filter(Boolean).join(", ")}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {job.summary}
              </p>

              <ul className="mt-5 space-y-3">
                {job.highlights.map((item) => (
                  <li key={item.title} className="flex gap-3 text-sm">
                    <span aria-hidden className="mt-[0.45rem] size-1 shrink-0 bg-brand" />
                    <p className="leading-relaxed text-muted-foreground">
                      <span className="text-foreground">{item.title}.</span>{" "}
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>

              <TechRow tech={job.tech} />
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-14 grid gap-10 md:grid-cols-[1fr_2fr]">
        <div>
          <Eyebrow as="h3">Education</Eyebrow>
          <div className="mt-5">
            <p className="text-sm font-medium">{education.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {education.detail}
            </p>
            <Eyebrow className="mt-2.5 inline-block">{education.meta}</Eyebrow>
          </div>
        </div>

        <div>
          <Eyebrow as="h3">Recognition</Eyebrow>
          <ul className="mt-5 grid gap-6 sm:grid-cols-2">
            {achievements.map((item) => (
              <li key={item.title}>
                <p className="text-sm font-medium">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                <Eyebrow className="mt-2.5 inline-block">{item.meta}</Eyebrow>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
