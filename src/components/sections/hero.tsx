import { existsSync } from "node:fs";
import { join } from "node:path";
import { BriefcaseBusiness, Clock, Link2, Mail, MapPin } from "lucide-react";

import { experiences, profile, techStack } from "@/lib/data";
import { BRAND_ICONS, BrandIcon, type BrandKey } from "@/components/brand-icons";
import { Reveal } from "@/components/reveal";
import { PixelField } from "@/components/pixel/pixel-field";
import { PixelPortrait } from "@/components/pixel/pixel-portrait";
import { LocalTime } from "@/components/local-time";
import { Logo } from "@/components/logo";
import { SocialLinks } from "@/components/social-links";
import { Tooltip } from "@/components/tooltip";

/** One overview row: a small bordered icon tile, then the detail. */
function OverviewItem({
  icon,
  children,
  clip = true,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  /** Truncate long text. Off for rows with tooltips, which overflow. */
  clip?: boolean;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 font-mono text-xs text-muted-foreground">
      <span className="grid size-7 shrink-0 place-items-center rounded-xs border border-border bg-muted/40 [&_svg]:size-3.5">
        {icon}
      </span>
      <div className={clip ? "min-w-0 truncate" : "min-w-0"}>{children}</div>
    </div>
  );
}

/** Portrait tile: the photo if it's in `public/`, otherwise the pixel logo. */
function Portrait() {
  const box = "size-20 shrink-0 sm:size-24";
  if (existsSync(join(process.cwd(), "public", profile.photo))) {
    return <PixelPortrait src={profile.photo} alt={`Portrait of ${profile.name}`} className={box} />;
  }
  return (
    <div
      aria-hidden
      className={`logo bg-stripes relative grid place-items-center rounded-xs border border-border ${box}`}
    >
      <Logo className="h-10 sm:h-12" />
    </div>
  );
}

export function Hero() {
  const current = experiences.find((e) => e.current);

  return (
    <section id="home" className="relative isolate -mt-14 overflow-clip pt-14">
      {/* Quiet dot-matrix that wakes up around the cursor. */}
      <PixelField className="-z-10 [mask-image:linear-gradient(black_30%,transparent_85%)]" />

      <div className="mx-auto max-w-4xl px-6 pb-16 pt-14 sm:px-10 sm:pb-20 sm:pt-20 md:px-16">
        <Reveal when="load" className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-7">
          <Portrait />
          <div>
            <h1 className="font-pixel text-[2.75rem] leading-none tracking-[-0.02em] sm:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-4 text-muted-foreground">{profile.role}</p>
          </div>
        </Reveal>

        <Reveal when="load" delay={0.08}>
          <p className="mt-8 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            {profile.bio.map((seg, i) =>
              seg.strong ? (
                <strong key={i} className="font-medium text-foreground">
                  {seg.text}
                </strong>
              ) : (
                <span key={i}>{seg.text}</span>
              ),
            )}
          </p>
        </Reveal>

        <Reveal when="load" delay={0.14} className="mt-9 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {current ? (
            <OverviewItem icon={<BriefcaseBusiness />}>
              {current.role.replace(/\s*\(.*\)/, "")} @{" "}
              <span className="text-foreground">{current.company}</span>
            </OverviewItem>
          ) : null}
          <OverviewItem icon={<MapPin />}>{profile.location}</OverviewItem>
          <OverviewItem icon={<Clock />}>
            <LocalTime />
          </OverviewItem>
          <OverviewItem icon={<Mail />}>
            <a
              href={`mailto:${profile.email}`}
              className="underline decoration-border-strong underline-offset-4 transition-colors hover:text-foreground hover:decoration-brand"
            >
              {profile.email}
            </a>
          </OverviewItem>
          <OverviewItem icon={<span aria-hidden className="blink size-2 bg-positive" />}>
            {profile.availableLabel}
          </OverviewItem>
          <OverviewItem icon={<Link2 />} clip={false}>
            <SocialLinks />
          </OverviewItem>
        </Reveal>

        <Reveal when="load" delay={0.2} className="mt-10 flex flex-wrap gap-x-4 gap-y-3.5">
          {techStack.map((key) => {
            const label = BRAND_ICONS[key as BrandKey].label;
            return (
              <Tooltip key={key} content={label}>
                <span
                  aria-label={label}
                  className="block size-[1.35rem] opacity-80 transition duration-200 hover:-translate-y-0.5 hover:opacity-100"
                >
                  <BrandIcon name={key as BrandKey} title={label} />
                </span>
              </Tooltip>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
