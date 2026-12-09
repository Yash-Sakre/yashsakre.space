import { notFound } from "next/navigation";

import { projects } from "@/lib/data";
import { OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = "Project";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];

  return renderOgCard({
    eyebrow: `Project ${String(index + 1).padStart(2, "0")} · ${project.year}`,
    title: project.name,
    subtitle: project.tagline,
    footer: `yashsakre.space/work/${project.slug}`,
    meta: project.tech.slice(0, 3).join(" · "),
    seed: index + 11,
  });
}
