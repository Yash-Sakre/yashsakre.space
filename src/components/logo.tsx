import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

/**
 * A 3×5 pixel glyph that reads as "Y" at rest and slides into an "S" on hover
 * (see `.logo` in globals.css). The violet anchor pixel at the bottom centre
 * belongs to both letters, so it never moves.
 *
 * Each entry maps a square's "Y" position to its "S" position. "S" needs more
 * squares than "Y", so a few start stacked under a "Y" square and fan out.
 * Keep the resting shape in sync with `src/app/icon.svg`.
 */
const MOVES: { from: [number, number]; to: [number, number] }[] = [
  { from: [0, 0], to: [0, 0] },
  { from: [2, 0], to: [2, 0] },
  { from: [0, 1], to: [0, 1] },
  { from: [2, 1], to: [2, 2] },
  { from: [1, 2], to: [1, 2] },
  { from: [1, 3], to: [2, 3] },
  // Stacked under a "Y" square at rest.
  { from: [0, 0], to: [1, 0] },
  { from: [0, 1], to: [0, 2] },
  { from: [1, 3], to: [0, 4] },
  { from: [1, 3], to: [2, 4] },
];

const ANCHOR: [number, number] = [1, 4];

/** Square size within its 1-unit cell; the rest is a hairline gap. */
const PX = 0.8;
const INSET = (1 - PX) / 2;

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 3 5"
      shapeRendering="crispEdges"
      aria-hidden
      className={cn("h-[25px] w-auto overflow-visible", className)}
    >
      {MOVES.map(({ from: [x, y], to: [tx, ty] }, i) => (
        <rect
          key={i}
          className="logo-px"
          x={x + INSET}
          y={y + INSET}
          width={PX}
          height={PX}
          fill="currentColor"
          style={
            {
              "--dx": tx - x,
              "--dy": ty - y,
              // Squares that travel further leave a touch later.
              "--d": `${(Math.abs(tx - x) + Math.abs(ty - y)) * 30}ms`,
            } as CSSProperties
          }
        />
      ))}
      <rect
        className="fill-brand"
        x={ANCHOR[0] + INSET}
        y={ANCHOR[1] + INSET}
        width={PX}
        height={PX}
      />
    </svg>
  );
}
