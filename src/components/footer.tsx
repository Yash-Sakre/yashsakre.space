import Link from "next/link";

import { profile } from "@/lib/data";
import { notes } from "@/lib/notes";
import { CtaLink } from "@/components/cta-link";
import { ScrambleText } from "@/components/pixel/scramble-text";
import { StripeDivider } from "@/components/section";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative">
      <StripeDivider />

      <div className="mx-auto max-w-4xl px-6 py-14 sm:px-10 sm:py-16 md:px-16">
        <h2 className="eyebrow inline-flex items-center gap-2.5">
          <span aria-hidden className="size-1.5 shrink-0 bg-brand" />
          <ScrambleText text="Say hello" />
        </h2>
        <p className="mt-5 max-w-xl text-pretty leading-relaxed text-muted-foreground">
          Open to frontend roles and freelance projects. Email is the fastest way to reach me —
          I reply within a day.
        </p>
        <CtaLink href={`mailto:${profile.email}`} className="mt-7">
          {profile.email}
        </CtaLink>
      </div>

      {/* Bottom bar: its top hairline runs the full screen width. */}
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-5 sm:px-10 md:px-16">
          <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            © {year} {profile.name}
            <span aria-hidden className="blink inline-block h-3 w-1.5 bg-brand" />
          </p>
          <nav aria-label="Footer" className="flex items-center gap-5">
            <Link href="/#work" className="eyebrow transition-colors hover:text-foreground">
              Work
            </Link>
            {notes.length > 0 ? (
              <Link href="/notes" className="eyebrow transition-colors hover:text-foreground">
                Notes
              </Link>
            ) : null}
          </nav>
        </div>
      </div>
    </footer>
  );
}
