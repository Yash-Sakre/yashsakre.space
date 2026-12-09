"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

type Side = "top" | "bottom" | "left" | "right";

/** Where the bubble sits relative to the anchor + its transform origin. */
const POS_CLASS: Record<Side, string> = {
  top: "bottom-full left-1/2 mb-3 origin-bottom",
  bottom: "top-full left-1/2 mt-3 origin-top",
  left: "right-full top-1/2 mr-3 origin-right",
  right: "left-full top-1/2 ml-3 origin-left",
};

/** Where the pixel caret sits on the bubble edge facing the anchor. */
const CARET_CLASS: Record<Side, string> = {
  top: "top-full left-1/2 -translate-x-1/2 -mt-px",
  bottom: "bottom-full left-1/2 -translate-x-1/2 -mb-px",
  left: "left-full top-1/2 -translate-y-1/2 -ml-px",
  right: "right-full top-1/2 -translate-y-1/2 -mr-px",
};

/**
 * `base` is the constant translate that keeps the bubble centered on its cross
 * axis; `from` is the small offset it steps in from.
 */
const MOTION: Record<Side, { base: { x?: string; y?: string }; from: { x?: number; y?: number } }> = {
  top: { base: { x: "-50%" }, from: { y: 4 } },
  bottom: { base: { x: "-50%" }, from: { y: -4 } },
  left: { base: { y: "-50%" }, from: { x: 4 } },
  right: { base: { y: "-50%" }, from: { x: -4 } },
};

/** Quantised easing — the motion advances in a few hard frames, 8-bit style. */
const stepped = (frames: number) => (t: number) => Math.ceil(t * frames) / frames;

/** Caret geometry, in 2px "pixel" units: 4 rows narrowing from 8 to 2. */
const ROWS = 4;
const BASE = 8;
const UNIT = 2;

/**
 * A stepped staircase arrow: an outline layer in the border color with a
 * one-pixel-inset fill in the card color, so the bubble's hairline appears to
 * run around the caret.
 */
function PixelCaret({ side }: { side: Side }) {
  const vertical = side === "top" || side === "bottom";
  const rect = (row: number, inset: number) => {
    const start = row + inset;
    const len = BASE - 2 * row - 2 * inset;
    if (len <= 0) return null;
    const depth = side === "top" || side === "left" ? row : ROWS - 1 - row;
    return vertical
      ? { x: start, y: depth, width: len, height: 1 }
      : { x: depth, y: start, width: 1, height: len };
  };

  const outline = Array.from({ length: ROWS }, (_, r) => rect(r, 0));
  // The fill skips the last row so the tip stays solid border color.
  const fill = Array.from({ length: ROWS - 1 }, (_, r) => rect(r, 1));

  const w = vertical ? BASE : ROWS;
  const h = vertical ? ROWS : BASE;

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${w} ${h}`}
      width={w * UNIT}
      height={h * UNIT}
      shapeRendering="crispEdges"
      className={cn("absolute", CARET_CLASS[side])}
    >
      {outline.map((r, i) =>
        r ? <rect key={`o${i}`} {...r} className="fill-border-strong" /> : null,
      )}
      {fill.map((r, i) => (r ? <rect key={`f${i}`} {...r} className="fill-card" /> : null))}
    </svg>
  );
}

/**
 * Themed tooltip: a square-cornered card with a mono uppercase label, a brand
 * "pixel" marker and a stepped pixel caret. It appears in a few quantised
 * frames rather than a smooth spring. Hover and keyboard-focus aware; a plain
 * fade under reduced motion.
 */
export function Tooltip({
  content,
  side = "top",
  delay = 120,
  touch = true,
  className,
  children,
}: {
  content: React.ReactNode;
  side?: Side;
  delay?: number;
  /**
   * Open on touch too (a tap is reported as hover + focus). Turn off for
   * buttons, where a tap already does the job and the tooltip would
   * otherwise stay stuck open until the next tap elsewhere.
   */
  touch?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduce = useReducedMotion();

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function show() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), delay);
  }

  function hide() {
    if (timer.current) clearTimeout(timer.current);
    setOpen(false);
  }

  const { base, from } = MOTION[side];
  const bx = base.x ?? 0;
  const by = base.y ?? 0;

  const shown = { opacity: 1, x: bx, y: by };
  const hidden = reduce
    ? { opacity: 0, x: bx, y: by }
    : { opacity: 0, x: base.x ?? from.x ?? 0, y: base.y ?? from.y ?? 0 };

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={touch ? show : undefined}
      onMouseLeave={hide}
      onPointerEnter={touch ? undefined : (e) => e.pointerType === "mouse" && show()}
      onPointerLeave={hide}
      onFocus={(e) => {
        // Without touch, only keyboard focus (not a tap) opens it.
        if (touch || (e.target as Element).matches(":focus-visible")) show();
      }}
      onBlur={hide}
      onPointerDown={hide}
    >
      {children}
      <AnimatePresence>
        {open && (
          <motion.span
            role="tooltip"
            aria-hidden
            initial={hidden}
            animate={shown}
            exit={hidden}
            transition={reduce ? { duration: 0.12 } : { duration: 0.14, ease: stepped(4) }}
            className={cn(
              "pointer-events-none absolute z-50 inline-flex items-center gap-2 whitespace-nowrap rounded-xs border border-border-strong bg-card px-2 py-1.5 font-mono text-[0.6875rem] uppercase leading-none tracking-[0.12em] text-foreground shadow-lg shadow-black/25",
              POS_CLASS[side],
              className,
            )}
          >
            <span aria-hidden className="size-1.5 shrink-0 bg-brand" />
            {content}
            <PixelCaret side={side} />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
