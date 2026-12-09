"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";

import type { Project } from "@/lib/data";
import { GithubIcon } from "@/components/icons";
import { PixelImage } from "@/components/pixel/pixel-image";
import { Tooltip } from "@/components/tooltip";

const PREVIEW_W = 320;
/** Tech tags shown per row; the rest collapse into "+N". */
const MAX_TAGS = 4;

const tag =
  "rounded-xs border border-border px-1.5 py-0.5 font-mono text-[0.6875rem] text-muted-foreground transition-colors group-hover:border-border-strong";

function hostOf(url?: string) {
  if (!url) return null;
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return null;
  }
}

function clamp(v: number, min: number, max: number) {
  return Math.min(Math.max(v, min), max);
}

const iconLink =
  "-m-1 rounded-xs p-1 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function ProjectList({ projects }: { projects: Project[] }) {
  const [hovered, setHovered] = useState<number | null>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 350, damping: 32, mass: 0.6 };
  const sx = useSpring(mx, spring);
  const sy = useSpring(my, spring);

  function place(e: React.MouseEvent, instant = false) {
    const x = clamp(e.clientX, 8, window.innerWidth - PREVIEW_W - 40);
    const y = e.clientY;
    mx.set(x);
    my.set(y);
    if (instant) {
      sx.jump(x);
      sy.jump(y);
    }
  }

  const active = hovered === null ? null : projects[hovered];

  return (
    <div onMouseLeave={() => setHovered(null)}>
      <ol className="border-t border-border">
        {projects.map((project, i) => {
          return (
            <li
              key={project.name}
              onMouseEnter={(e) => {
                setHovered(i);
                place(e, true);
              }}
              onMouseMove={(e) => place(e)}
              className="group relative flex items-start gap-4 border-b border-border py-6 sm:gap-5"
            >
              <span className="w-6 shrink-0 pt-0.5 font-pixel text-sm text-muted-foreground/60 transition-colors duration-200 group-hover:text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2.5">
                  {/* The link stretches over the whole row (::after), so the
                      row is one big tap target; the icon links sit above it. */}
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1 font-medium tracking-tight underline-offset-4 after:absolute after:inset-0 hover:underline focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring"
                  >
                    {project.name}
                    <ArrowRight className="size-3.5 text-brand transition duration-200 md:-translate-x-1 md:opacity-0 md:group-hover:translate-x-0 md:group-hover:opacity-100" />
                  </Link>
                  <span className="font-mono text-xs text-muted-foreground">{project.year}</span>
                </div>
                <p className="mt-1.5 text-sm text-foreground/85">{project.tagline}</p>
                {/* A taste of the write-up; the full story is on /work/<slug>. */}
                <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <ul className="mt-3.5 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, MAX_TAGS).map((t) => (
                    <li key={t} className={tag}>
                      {t}
                    </li>
                  ))}
                  {project.tech.length > MAX_TAGS ? (
                    <li className={tag}>+{project.tech.length - MAX_TAGS}</li>
                  ) : null}
                </ul>
              </div>

              <div className="relative z-10 flex shrink-0 items-center gap-3 pt-0.5 text-muted-foreground">
                {project.github ? (
                  <Tooltip content="Source">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${project.name} source code`}
                      className={iconLink}
                    >
                      <GithubIcon className="size-[1.05rem]" />
                    </a>
                  </Tooltip>
                ) : null}
                {project.live ? (
                  <Tooltip content="Live site">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${project.name} live site`}
                      className={iconLink}
                    >
                      <Globe className="size-[1.05rem]" />
                    </a>
                  </Tooltip>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>

      {/* Cursor-following preview (desktop / fine pointers only) */}
      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
      >
        <AnimatePresence>
          {active ? (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              style={{ width: PREVIEW_W }}
              className="absolute left-8 -mt-28 origin-top-left overflow-hidden rounded-xs border border-border-strong bg-card shadow-2xl shadow-black/30"
            >
              <div className="flex items-center gap-1.5 border-b border-border bg-muted px-3 py-2">
                <span className="size-1.5 bg-brand" />
                <span className="size-1.5 bg-border-strong" />
                <span className="size-1.5 bg-border-strong" />
                {hostOf(active.live) ? (
                  <span className="ml-1.5 truncate font-mono text-[0.6rem] text-muted-foreground">
                    {hostOf(active.live)}
                  </span>
                ) : null}
              </div>
              {active.image ? (
                <PixelImage
                  key={active.name}
                  src={active.image}
                  className="aspect-16/10 bg-muted"
                />
              ) : (
                <div className="flex aspect-16/10 items-center justify-center bg-muted">
                  <span className="font-pixel text-2xl">{active.name}</span>
                </div>
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
