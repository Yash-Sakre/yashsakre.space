"use client";

import { useEffect, useRef } from "react";

/** Grid the trail snaps to, and the square drawn in each cell (CSS px). */
const CELL = 12;
const SQUARE = 8;
/** How long a square lives, in ms. */
const LIFE = 420;
/** Opacity steps while fading — hard steps read as "pixel", not "glow". */
const STEPS = 4;
const MAX_PIXELS = 80;

/**
 * A short trail of brand-colored squares that follows the cursor, snapped to a
 * grid and fading out in hard steps. Fine pointers only; disabled under
 * `prefers-reduced-motion`. Draws only while squares are alive.
 */
export function PixelTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let color = "#8b5cf6";
    let last: { cx: number; cy: number } | null = null;
    // Live squares keyed by cell, so re-entering a cell refreshes it.
    const pixels = new Map<string, { x: number; y: number; born: number }>();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const readColor = () => {
      color = getComputedStyle(canvas).getPropertyValue("--brand").trim() || color;
    };

    const add = (cx: number, cy: number, now: number) => {
      const key = `${cx},${cy}`;
      pixels.delete(key);
      pixels.set(key, { x: cx * CELL, y: cy * CELL, born: now });
      // Map keeps insertion order, so the first key is the oldest.
      while (pixels.size > MAX_PIXELS) pixels.delete(pixels.keys().next().value!);
    };

    const tick = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      const off = (CELL - SQUARE) / 2;
      for (const [key, p] of pixels) {
        const age = (now - p.born) / LIFE;
        if (age >= 1) {
          pixels.delete(key);
          continue;
        }
        ctx.globalAlpha = 0.7 * (1 - Math.floor(age * STEPS) / STEPS);
        ctx.fillRect(p.x + off, p.y + off, SQUARE, SQUARE);
      }
      ctx.globalAlpha = 1;
      raf = pixels.size ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const now = performance.now();
      const cx = Math.floor(e.clientX / CELL);
      const cy = Math.floor(e.clientY / CELL);
      if (last && (last.cx !== cx || last.cy !== cy)) {
        // Fill skipped cells on fast moves so the trail stays continuous.
        const steps = Math.max(Math.abs(cx - last.cx), Math.abs(cy - last.cy));
        for (let i = 1; i < steps; i++) {
          add(
            Math.round(last.cx + ((cx - last.cx) * i) / steps),
            Math.round(last.cy + ((cy - last.cy) * i) / steps),
            now - (LIFE * (steps - i)) / (steps * 3),
          );
        }
      }
      if (!last || last.cx !== cx || last.cy !== cy) add(cx, cy, now);
      last = { cx, cy };
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      last = null;
    };

    resize();
    readColor();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    const mo = new MutationObserver(readColor);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      mo.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40 size-full"
    />
  );
}
