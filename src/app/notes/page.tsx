import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { notes } from "@/lib/notes";
import { NoteList } from "@/components/note-list";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short write-ups on frontend performance, media, and tooling.",
};

export default function NotesPage() {
  // Until a note is published, production has no /notes page.
  if (notes.length === 0) notFound();

  return (
    <>
      <section className="mx-auto max-w-4xl px-6 pb-14 pt-12 sm:px-10 sm:pt-16 md:px-16">
        <Reveal when="load">
          <Link
            href="/"
            className="eyebrow inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3" />
            Home
          </Link>
          <h1 className="mt-10 font-pixel text-5xl leading-none tracking-[-0.02em] sm:text-7xl">
            Notes
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground">
            Short write-ups on frontend performance, media, and tooling — what worked, with
            numbers.
          </p>
        </Reveal>
      </section>

      <Section>
        <NoteList notes={notes} />
      </Section>
    </>
  );
}
