"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const DIGITS = "0123456789";

function pick(set: string) {
  return set[(Math.random() * set.length) | 0];
}

/** Swap a character for a random one of the same class, so width stays put. */
function scramble(ch: string) {
  if (ch >= "0" && ch <= "9") return pick(DIGITS);
  if (ch >= "A" && ch <= "Z") return pick(UPPER);
  if (ch >= "a" && ch <= "z") return pick(LOWER);
  return ch;
}

type ScrambleTextProps = {
  text: string;
  className?: string;
  /**
   * `view` — decode once when scrolled into view.
   * `hover` — decode whenever the closest link/button (or the text) is hovered.
   */
  trigger?: "view" | "hover";
  duration?: number;
};

/**
 * Text that "decodes" left-to-right through random characters, in chunky
 * ~20fps steps. Screen readers get the real text; the animated copy is
 * aria-hidden. Skipped entirely under `prefers-reduced-motion`.
 */
export function ScrambleText({
  text,
  className,
  trigger = "view",
  duration = 650,
}: ScrambleTextProps) {
  const [out, setOut] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const raf = useRef(0);

  const run = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const n = text.length;
    let lastSwap = 0;

    const tick = (now: number) => {
      const p = (now - start) / duration;
      if (p >= 1) {
        setOut(text);
        return;
      }
      if (now - lastSwap > 48) {
        lastSwap = now;
        let s = "";
        for (let i = 0; i < n; i++) {
          s += p > 0.25 + (i / n) * 0.7 ? text[i] : scramble(text[i]);
        }
        setOut(s);
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [text, duration]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (trigger === "hover") {
      const target = el.closest("a, button") ?? el;
      target.addEventListener("mouseenter", run);
      target.addEventListener("focus", run);
      return () => {
        target.removeEventListener("mouseenter", run);
        target.removeEventListener("focus", run);
      };
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [trigger, run]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{out}</span>
    </span>
  );
}
