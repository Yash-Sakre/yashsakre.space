import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { formatNoteDate, readingTime, type Note } from "@/lib/notes";

/** Rows of notes: date and reading time, title, summary. */
export function NoteList({ notes }: { notes: Note[] }) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {notes.map((note) => (
        <li key={note.slug}>
          <Link
            href={`/notes/${note.slug}`}
            className="group grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:gap-8"
          >
            <p className="font-mono text-xs text-muted-foreground sm:pt-1">
              <time dateTime={note.date}>{formatNoteDate(note.date)}</time>
              <span className="block sm:mt-1.5">{readingTime(note)} min read</span>
            </p>
            <div>
              <h3 className="flex items-center gap-2 font-medium transition-colors group-hover:text-brand">
                {note.title}
                <ArrowRight className="size-3.5 -translate-x-1 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                {note.draft ? (
                  <span className="eyebrow rounded-xs border border-dashed border-border-strong px-1.5 py-0.5 text-[0.625rem]">
                    Draft
                  </span>
                ) : null}
              </h3>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                {note.summary}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
