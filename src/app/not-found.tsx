import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { projects } from "@/lib/data";
import { notes } from "@/lib/notes";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { Eyebrow } from "@/components/section-heading";
import { CtaLink } from "@/components/cta-link";

export const metadata: Metadata = {
  title: "Page not found",
};

/** 404 for unknown URLs and for `notFound()` anywhere in the app. */
export default function NotFound() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 pb-14 pt-12 sm:px-10 sm:pt-16 md:px-16">
        <Reveal when="load">
          <Eyebrow className="inline-flex items-center gap-2.5">
            <span aria-hidden className="blink size-1.5 shrink-0 bg-brand" />
            Error 404
          </Eyebrow>
          <h1 className="mt-6 font-pixel text-6xl leading-none tracking-[-0.02em] sm:text-8xl">
            Lost pixel
          </h1>
          <p className="mt-5 max-w-md text-pretty text-lg text-muted-foreground">
            This page doesn&apos;t exist, or it moved. The rest of the site is still here.
          </p>
          <CtaLink href="/" icon={<ArrowLeft />} className="mt-8">
            Back home
          </CtaLink>
        </Reveal>
      </section>

      <Section>
        <Eyebrow as="h2">Maybe you were after</Eyebrow>
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {[
            ...projects.map((p) => ({ href: `/work/${p.slug}`, title: p.name, sub: p.tagline })),
            ...notes.map((n) => ({ href: `/notes/${n.slug}`, title: n.title, sub: "Note" })),
          ].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="font-medium transition-colors group-hover:text-brand">
                  {item.title}
                </span>
                <span className="text-sm text-muted-foreground">{item.sub}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
