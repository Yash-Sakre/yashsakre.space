import { notes } from "@/lib/notes";
import { NoteList } from "@/components/note-list";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";

/** Homepage list of write-ups. Renders nothing until a note is published. */
export function Notes() {
  if (notes.length === 0) return null;

  return (
    <Section id="notes">
      <SectionHeading label="Notes" count={notes.length} />
      <div className="mt-8">
        <NoteList notes={notes} />
      </div>
    </Section>
  );
}
