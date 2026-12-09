"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

/** Grid pitch and square size, in CSS px. The gap gives an LED-matrix look. */
const PITCH = 16;
const SQUARE = 12;
/** Cursor "brush" radius, in CSS px. */
const RADIUS = 100;

/**
 * Hero background: a sparse dot-matrix of squares. A dim base layer sits in the
 * top-right corner; brand-colored pixels twinkle at random and light up in a
 * trail around the pointer. Pauses off-screen and in background tabs, and
 * renders a single static frame under `prefers-reduced-motion`.
 *
 * Mount inside a positioned element: pointer movement is read from the
 * canvas's parent, so the canvas itself can stay `pointer-events: none`.
 */
export function PixelField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let mask = new Float32Array(0);
    let base = new Float32Array(0);
    let heat = new Float32Array(0);
    let brand = "#8b5cf6";
    let ink = "#ffffff";
    let raf = 0;
    let last = 0;
    let visible = true;
    const pointer = { x: 0, y: 0, active: false };

    const readColors = () => {
      const cs = getComputedStyle(canvas);
      brand = cs.getPropertyValue("--brand").trim() || brand;
      ink = cs.getPropertyValue("--foreground").trim() || ink;
    };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(w / PITCH);
      rows = Math.ceil(h / PITCH);
      const n = cols * rows;
      mask = new Float32Array(n);
      base = new Float32Array(n);
      heat = new Float32Array(n);

      // Keep the field quieter on narrow screens, where copy spans the width.
      const strength = w < 640 ? 0.4 : 0.85;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const d = Math.hypot((1 - x / cols) * 1.05, (y / rows) * 1.25);
          const m = Math.max(0, 1 - d / 0.85) ** 1.6 * strength;
          mask[i] = m;
          if (Math.random() < m * 0.4) base[i] = 0.03 + Math.random() * 0.1 * m;
          // Seed some lit pixels so the first frame is never empty.
          if (Math.random() < m * 0.04) heat[i] = 0.3 + Math.random() * 0.5;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const n = cols * rows;

      ctx.fillStyle = ink;
      for (let i = 0; i < n; i++) {
        if (base[i] > 0 && heat[i] < 0.15) {
          ctx.globalAlpha = base[i];
          ctx.fillRect((i % cols) * PITCH, Math.floor(i / cols) * PITCH, SQUARE, SQUARE);
        }
      }

      ctx.fillStyle = brand;
      for (let i = 0; i < n; i++) {
        if (heat[i] > 0.02) {
          ctx.globalAlpha = Math.min(heat[i], 1);
          ctx.fillRect((i % cols) * PITCH, Math.floor(i / cols) * PITCH, SQUARE, SQUARE);
        }
      }
      ctx.globalAlpha = 1;
    };

    const stampPointer = () => {
      const cx = Math.floor(pointer.x / PITCH);
      const cy = Math.floor(pointer.y / PITCH);
      const r = Math.ceil(RADIUS / PITCH);
      for (let y = Math.max(0, cy - r); y <= Math.min(rows - 1, cy + r); y++) {
        for (let x = Math.max(0, cx - r); x <= Math.min(cols - 1, cx + r); x++) {
          const dist = Math.hypot(x * PITCH + SQUARE / 2 - pointer.x, y * PITCH + SQUARE / 2 - pointer.y);
          const f = 1 - dist / RADIUS;
          // Probabilistic lighting → a dithered falloff instead of a soft blob.
          if (f > 0 && Math.random() < f * 0.3) {
            const i = y * cols + x;
            heat[i] = Math.max(heat[i], f * (0.55 + Math.random() * 0.45));
          }
        }
      }
    };

    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      const dt = last ? Math.min((t - last) / 16.67, 3) : 1;
      last = t;

      const n = cols * rows;
      const spawns = Math.max(1, Math.round(n * 0.001 * dt));
      for (let s = 0; s < spawns; s++) {
        const i = (Math.random() * n) | 0;
        if (Math.random() < mask[i]) heat[i] = Math.max(heat[i], 0.35 + Math.random() * 0.65);
      }
      if (pointer.active) stampPointer();

      const decay = 0.945 ** dt;
      for (let i = 0; i < n; i++) heat[i] *= decay;

      draw();
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    readColors();
    build();
    draw();

    const ro = new ResizeObserver(() => {
      build();
      draw();
    });
    ro.observe(canvas);

    // Theme switches flip the CSS variables; re-read them.
    const mo = new MutationObserver(() => {
      readColors();
      draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    let io: IntersectionObserver | undefined;
    if (!reduce) {
      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        last = 0;
      });
      io.observe(canvas);
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      io?.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    />
  );
}
