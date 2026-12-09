import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { profile } from "@/lib/data";
import { formatNoteDate, notes, readingTime, type NoteBlock } from "@/lib/notes";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";

/** Only the notes in `notes.ts` exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const note = notes.find((n) => n.slug === slug);
  if (!note) return {};
  return {
    title: note.title,
    description: note.summary,
    openGraph: {
      type: "article",
      title: `${note.title} · ${profile.name}`,
      description: note.summary,
      publishedTime: note.date,
    },
  };
}

/** Renders `code` and **bold** marks inside a line of note text. */
function Inline({ text }: { text: string }) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 1) {
      return (
        <code
          key={i}
          className="rounded-xs border border-border bg-muted/60 px-1 py-px font-mono text-[0.85em] text-foreground"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-medium text-foreground">
          <Inline text={part.slice(2, -2)} />
        </strong>
      );
    }
    return part;
  });
}

function Block({ block }: { block: NoteBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="flex items-center gap-2.5 pt-6 text-lg font-medium text-foreground">
          <span aria-hidden className="size-1.5 shrink-0 bg-brand" />
          {block.text}
        </h2>
      );
    case "list":
      return (
        <ul className="space-y-2.5">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span aria-hidden className="mt-[0.6em] size-1 shrink-0 bg-muted-foreground" />
              <span>
                <Inline text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "code":
      return (
        // Phones wrap long lines instead of scrolling sideways; wider
        // screens keep code on one line (it fits: lines are ≤ ~80 chars).
        <pre className="overflow-x-auto whitespace-pre-wrap wrap-anywhere rounded-xs border border-border bg-muted/50 p-3.5 font-mono text-xs leading-relaxed text-foreground sm:whitespace-pre sm:wrap-normal sm:p-4 sm:text-[0.8125rem]">
          <code>{block.code}</code>
        </pre>
      );
    default:
      return (
        <p>
          <Inline text={block.text} />
        </p>
      );
  }
}

export default async function NotePage({ params }: PageProps<"/notes/[slug]">) {
  const { slug } = await params;
  const note = notes.find((n) => n.slug === slug);
  if (!note) notFound();

  return (
    <>
      <section className="mx-auto max-w-4xl px-6 pb-14 pt-12 sm:px-10 sm:pt-16 md:px-16">
        <Reveal when="load">
          <Link
            href="/notes"
            className="eyebrow inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3" />
            All notes
          </Link>

          <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
            <time dateTime={note.date}>{formatNoteDate(note.date)}</time>
            <span aria-hidden className="size-1 bg-brand" />
            <span>{readingTime(note)} min read</span>
            {note.draft ? (
              <span className="eyebrow rounded-xs border border-dashed border-border-strong px-1.5 py-0.5 text-[0.625rem]">
                Draft · dev only
              </span>
            ) : null}
          </p>
          <h1 className="mt-4 max-w-2xl text-balance text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
            {note.title}
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground">{note.summary}</p>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {note.tags.map((t) => (
              <span
                key={t}
                className="rounded-xs border border-border px-1.5 py-0.5 font-mono text-[0.6875rem] text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      <Section>
        <article className="max-w-2xl space-y-5 text-pretty leading-relaxed text-muted-foreground">
          {note.body.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </article>
      </Section>
    </>
  );
}
