import { notFound } from "next/navigation";

import { formatNoteDate, notes } from "@/lib/notes";
import { OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = "Note";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = notes.findIndex((n) => n.slug === slug);
  if (index === -1) notFound();
  const note = notes[index];

  return renderOgCard({
    eyebrow: `Note · ${formatNoteDate(note.date)}`,
    title: "Notes",
    subtitle: note.title,
    footer: `yashsakre.space/notes/${note.slug}`,
    meta: note.tags.slice(0, 3).join(" · "),
    seed: index + 23,
  });
}
