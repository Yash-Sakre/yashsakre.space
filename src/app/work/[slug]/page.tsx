import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Globe } from "lucide-react";

import { profile, projects } from "@/lib/data";
import { CtaLink } from "@/components/cta-link";
import { GithubIcon } from "@/components/icons";
import { PixelImage } from "@/components/pixel/pixel-image";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { Eyebrow, SectionHeading } from "@/components/section-heading";

/** Only the projects in `data.ts` exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.tagline,
    openGraph: {
      title: `${project.name} · ${profile.name}`,
      description: project.tagline,
    },
  };
}

function hostOf(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const number = String(index + 1).padStart(2, "0");

  // The write-up is one paragraph in data.ts; split it into readable chunks
  // of two sentences each.
  // Split only where punctuation is followed by a space and a capital, so
  // "Node.js" and "0.3s" stay intact.
  const sentences = project.description.split(/(?<=[.!?])\s+(?=[A-Z])/);
  const paragraphs: string[] = [];
  for (let i = 0; i < sentences.length; i += 2) {
    paragraphs.push(sentences.slice(i, i + 2).join(" "));
  }

  return (
    <>
      {/* Header */}
      <section className="mx-auto max-w-4xl px-6 pb-14 pt-12 sm:px-10 sm:pt-16 md:px-16">
        <Reveal when="load">
          <Link
            href="/#work"
            className="eyebrow inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3" />
            All work
          </Link>

          <p className="mt-10 flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="font-pixel text-sm text-brand">{number}</span>
            <span>{project.year}</span>
          </p>
          <h1 className="mt-4 font-pixel text-5xl leading-none tracking-[-0.02em] sm:text-7xl">
            {project.name}
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground">
            {project.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.live ? (
              <CtaLink href={project.live} external icon={<Globe />}>
                Visit site
              </CtaLink>
            ) : null}
            {project.github ? (
              <CtaLink href={project.github} external variant="secondary" icon={<GithubIcon />}>
                Source
              </CtaLink>
            ) : null}
          </div>
        </Reveal>

        {project.image ? (
          <Reveal when="load" delay={0.1} className="mt-12">
            <div className="overflow-hidden rounded-xs border border-border bg-muted">
              <PixelImage
                src={project.image}
                alt={`${project.name} screenshot`}
                className="aspect-16/10"
              />
            </div>
          </Reveal>
        ) : null}
      </section>

      {/* Write-up + details */}
      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_14rem]">
          <div>
            <SectionHeading label="Overview" />
            <div className="mt-6 space-y-5">
              {paragraphs.map((p, i) => (
                <p key={i} className="text-pretty leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <dl className="grid content-start gap-6 border-t border-border pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <div>
              <dt>
                <Eyebrow>Year</Eyebrow>
              </dt>
              <dd className="mt-2 font-mono text-sm">{project.year}</dd>
            </div>
            <div>
              <dt>
                <Eyebrow>Stack</Eyebrow>
              </dt>
              <dd className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-xs border border-border px-1.5 py-0.5 font-mono text-[0.6875rem] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </dd>
            </div>
            {project.live || project.github ? (
              <div>
                <dt>
                  <Eyebrow>Links</Eyebrow>
                </dt>
                <dd className="mt-2 flex flex-col gap-1.5 font-mono text-sm">
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="truncate underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-brand"
                    >
                      {hostOf(project.live)}
                    </a>
                  ) : null}
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="truncate underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-brand"
                    >
                      GitHub
                    </a>
                  ) : null}
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
      </Section>

      {/* Prev / next */}
      {projects.length > 1 ? (
        <Section>
          <nav aria-label="More projects" className="grid gap-px overflow-hidden rounded-xs border border-border bg-border sm:grid-cols-2">
            {[
              { p: prev, label: "Previous", icon: <ArrowLeft className="size-3" />, align: "" },
              { p: next, label: "Next", icon: <ArrowRight className="size-3" />, align: "sm:text-right sm:items-end" },
            ].map(({ p, label, icon, align }) => (
              <Link
                key={label}
                href={`/work/${p.slug}`}
                className={`group flex flex-col gap-3 bg-background p-6 transition-colors hover:bg-muted/60 ${align}`}
              >
                <span className="eyebrow inline-flex items-center gap-2">
                  {label === "Previous" ? icon : null}
                  {label}
                  {label === "Next" ? icon : null}
                </span>
                <span className="font-pixel text-2xl transition-colors group-hover:text-brand">
                  {p.name}
                </span>
                <span className="text-sm text-muted-foreground">{p.tagline}</span>
              </Link>
            ))}
          </nav>
        </Section>
      ) : null}
    </>
  );
}
