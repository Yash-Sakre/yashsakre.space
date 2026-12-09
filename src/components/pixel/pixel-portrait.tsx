"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/** Block sizes (CSS px), coarse at rest → sharp on hover. */
const LEVELS = [6, 4, 3, 2, 1];
const STEP_MS = 45;

/**
 * A photo drawn as chunky, desaturated pixels that sharpens one step at a
 * time while hovered (or tapped, on touch) and pixelates again on leave.
 */
export function PixelPortrait({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const draw = useRef<((block: number) => void) | null>(null);
  const level = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const pointer = useRef("mouse");
  const [sharp, setSharp] = useState(false);
  /** True once the canvas has drawn; until then the plain <img> shows. */
  const [ready, setReady] = useState(false);

  // Load the image once and keep a draw-at-block-size function around.
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = Math.max(1, Math.round(rect.width * dpr));
      const H = Math.max(1, Math.round(rect.height * dpr));
      canvas.width = W;
      canvas.height = H;

      // object-cover, centred.
      const scale = Math.max(W / img.naturalWidth, H / img.naturalHeight);
      const sw = W / scale;
      const sh = H / scale;
      const sx = (img.naturalWidth - sw) / 2;
      const sy = (img.naturalHeight - sh) / 2;
      const small = document.createElement("canvas");
      const sctx = small.getContext("2d");

      draw.current = (block) => {
        if (block <= 1 || !sctx) {
          ctx.imageSmoothingEnabled = true;
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H);
          return;
        }
        const b = block * dpr;
        const tw = Math.max(1, Math.ceil(W / b));
        const th = Math.max(1, Math.ceil(H / b));
        small.width = tw;
        small.height = th;
        sctx.imageSmoothingEnabled = true;
        sctx.drawImage(img, sx, sy, sw, sh, 0, 0, tw, th);
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, W, H);
        ctx.drawImage(small, 0, 0, tw, th, 0, 0, tw * b, th * b);
      };
      draw.current(LEVELS[level.current]);
      setReady(true);
    };
    img.src = src;

    return () => {
      cancelled = true;
      clearTimeout(timer.current);
    };
  }, [src]);

  // Step towards the target level, one block size per tick.
  useEffect(() => {
    const target = sharp ? LEVELS.length - 1 : 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    clearTimeout(timer.current);

    const tick = () => {
      if (level.current === target) return;
      level.current = reduce ? target : level.current + (target > level.current ? 1 : -1);
      draw.current?.(LEVELS[level.current]);
      timer.current = setTimeout(tick, STEP_MS);
    };
    tick();
  }, [sharp]);

  return (
    <div
      className={cn("relative overflow-hidden rounded-xs border border-border bg-muted", className)}
      onPointerEnter={(e) => {
        pointer.current = e.pointerType;
        if (e.pointerType === "mouse") setSharp(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setSharp(false);
      }}
      onPointerDown={(e) => {
        pointer.current = e.pointerType;
      }}
      onClick={() => {
        if (pointer.current !== "mouse") setSharp((s) => !s);
      }}
    >
      {/* Fallback for before the canvas draws, or if JavaScript never
          runs: the plain photo, in the same resting grey. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        aria-hidden
        decoding="async"
        className={cn("absolute inset-0 size-full object-cover grayscale", ready && "invisible")}
      />
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        className={cn(
          "relative block size-full transition-[filter] duration-300 [transition-timing-function:steps(3,end)]",
          !sharp && "grayscale",
        )}
      />
      {/* Brand "anchor" pixel, like the logo's. */}
      <span aria-hidden className="absolute bottom-1 right-1 size-1.5 bg-brand" />
    </div>
  );
}
