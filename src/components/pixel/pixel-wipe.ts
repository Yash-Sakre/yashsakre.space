/**
 * Full-screen pixel wipe used for theme switches.
 *
 * Square cells cover the screen in a wave that spreads out from `origin`
 * (some cells flash the brand colour on the way, then settle on `cover`). Once the
 * screen is covered, `onCovered` runs (that is where the theme flips), and
 * the cells clear in the same order to reveal the new theme.
 *
 * Resolves when the overlay is gone. Honours reduced motion by calling
 * `onCovered` straight away.
 */

import { seeded } from "@/components/pixel/random";

const CELL = 28; // CSS px
const SPREAD_MS = 300; // time for the wave to cross the screen
const FLASH_MS = 70; // how long a flashing cell shows the brand colour
const FLASH_SHARE = 0.3; // share of cells that flash at all

type Cell = { x: number; y: number; t: number; flash: boolean };

export function pixelWipe({
  origin,
  cover,
  brand,
  onCovered,
}: {
  origin: { x: number; y: number };
  /** Colour the screen is covered with: the new theme's background. */
  cover: string;
  brand: string;
  onCovered: () => void;
}): Promise<void> {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    onCovered();
    return Promise.resolve();
  }

  const w = window.innerWidth;
  const h = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(w * dpr);
  canvas.height = Math.ceil(h * dpr);
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: `${w}px`,
    height: `${h}px`,
    zIndex: "2147483647",
    pointerEvents: "none",
  });
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    onCovered();
    return Promise.resolve();
  }
  ctx.scale(dpr, dpr);

  // Each cell's start time (0–1): distance from the origin plus a little
  // jitter, so the wavefront reads as pixels rather than a smooth circle.
  const rand = seeded(Math.floor(origin.x * 31 + origin.y));
  const cols = Math.ceil(w / CELL);
  const rows = Math.ceil(h / CELL);
  const maxDist = Math.hypot(Math.max(origin.x, w - origin.x), Math.max(origin.y, h - origin.y));
  const cells: Cell[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = c * CELL + CELL / 2;
      const cy = r * CELL + CELL / 2;
      const d = Math.hypot(cx - origin.x, cy - origin.y) / maxDist;
      cells.push({
        x: c * CELL,
        y: r * CELL,
        t: Math.min(1, d * 0.8 + rand() * 0.2),
        flash: rand() < FLASH_SHARE,
      });
    }
  }
  cells.sort((a, b) => a.t - b.t);

  const total = SPREAD_MS + FLASH_MS;

  /** Plays one pass. `paint` runs when a cell's wave arrives, `settle` once its flash ends. */
  const pass = (paint: (c: Cell) => void, settle: (c: Cell) => void) =>
    new Promise<void>((resolve) => {
      let painted = 0;
      let settled = 0;
      const start = performance.now();
      const frame = (now: number) => {
        const e = now - start;
        while (painted < cells.length && cells[painted].t * SPREAD_MS <= e) paint(cells[painted++]);
        while (settled < painted && cells[settled].t * SPREAD_MS + FLASH_MS <= e) settle(cells[settled++]);
        if (e < total || settled < cells.length) requestAnimationFrame(frame);
        else resolve();
      };
      requestAnimationFrame(frame);
    });

  const fill = (color: string) => (c: Cell) => {
    ctx.fillStyle = color;
    ctx.fillRect(c.x, c.y, CELL, CELL);
  };
  const clear = (c: Cell) => ctx.clearRect(c.x, c.y, CELL, CELL);
  /** On arrival a cell flashes brand, or goes straight to its final state. */
  const arrive = (final: (c: Cell) => void) => (c: Cell) => (c.flash ? fill(brand)(c) : final(c));

  return (async () => {
    try {
      await pass(arrive(fill(cover)), fill(cover));
      onCovered();
      // Let the new theme paint underneath before revealing it.
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      await pass(arrive(clear), clear);
    } finally {
      canvas.remove();
    }
  })();
}
