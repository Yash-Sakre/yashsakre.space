"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

/** Block sizes (CSS px) stepped through on reveal, coarse → sharp. */
const STEPS = [40, 24, 14, 8, 4, 1];
const STEP_MS = 60;

/**
 * Draws an image into a canvas and "de-pixelates" it: it starts as chunky
 * blocks and sharpens over a few frames. Cropped like `object-cover` and
 * pinned to the top. Remount (e.g. with a `key`) to replay the reveal.
 */
export function PixelImage({
  src,
  alt = "",
  className,
}: {
  src: string;
  alt?: string;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const steps = reduce ? [1] : STEPS;
    const img = new Image();
    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    img.onload = () => {
      if (cancelled) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = Math.max(1, Math.round(rect.width * dpr));
      const H = Math.max(1, Math.round(rect.height * dpr));
      canvas.width = W;
      canvas.height = H;

      // object-cover, top-aligned.
      const scale = Math.max(W / img.naturalWidth, H / img.naturalHeight);
      const sw = W / scale;
      const sh = H / scale;
      const sx = (img.naturalWidth - sw) / 2;

      const small = document.createElement("canvas");
      const sctx = small.getContext("2d");
      let i = 0;

      const step = () => {
        if (cancelled) return;
        const block = steps[i];
        if (block <= 1 || !sctx) {
          ctx.imageSmoothingEnabled = true;
          ctx.drawImage(img, sx, 0, sw, sh, 0, 0, W, H);
          return;
        }
        const b = block * dpr;
        const tw = Math.max(1, Math.ceil(W / b));
        const th = Math.max(1, Math.ceil(H / b));
        small.width = tw;
        small.height = th;
        sctx.imageSmoothingEnabled = true;
        sctx.drawImage(img, sx, 0, sw, sh, 0, 0, tw, th);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(small, 0, 0, tw, th, 0, 0, tw * b, th * b);
        i++;
        timer = setTimeout(step, STEP_MS);
      };
      step();
    };
    img.src = src;

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [src]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={cn("block w-full", className)}
    />
  );
}
