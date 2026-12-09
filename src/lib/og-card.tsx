import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { seeded } from "@/components/pixel/random";
import { GLYPH_W, toGlyphs } from "@/lib/pixel-font";

/** Standard Open Graph size. */
export const OG_SIZE = { width: 1200, height: 630 };

const BG = "#0b0b0b";
const FG = "#f5f5f5";
const MUTED = "#8f8f8f";
const LINE = "rgba(255,255,255,0.10)";
const BRAND = "#8b4dff";
const PAD_X = 96;

const FONT_DIR = join(process.cwd(), "node_modules/geist/dist/fonts");

/** Pixel-art text from the 5×7 bitmap alphabet; `px` is one pixel's size. */
function PixelText({ text, px, color }: { text: string; px: number; color: string }) {
  const inset = Math.max(1, Math.round(px * 0.08));
  return (
    <div style={{ display: "flex", gap: px }}>
      {toGlyphs(text).map((glyph, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column" }}>
          {glyph.map((row, y) => (
            <div key={y} style={{ display: "flex" }}>
              {[...row].map((c, x) => (
                <div
                  key={x}
                  style={{
                    width: px - inset * 2,
                    height: px - inset * 2,
                    margin: inset,
                    background: c === "#" ? color : "transparent",
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** The site's "Y" mark: a 3×5 glyph with a violet anchor pixel. */
function LogoMark({ px }: { px: number }) {
  const lit = ["#.#", "#.#", ".#.", ".#.", ".@."];
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      {lit.map((row, y) => (
        <div key={y} style={{ display: "flex" }}>
          {[...row].map((c, x) => (
            <div
              key={x}
              style={{
                width: px - 2,
                height: px - 2,
                margin: 1,
                background: c === "#" ? FG : c === "@" ? BRAND : "transparent",
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

/** A dithered spray of violet squares in the top-right corner. */
function PixelSpray({ seed }: { seed: number }) {
  const rand = seeded(seed);
  const cell = 22;
  const cols = 14;
  const rows = 9;
  const squares: { x: number; y: number; o: number }[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const d = Math.hypot((cols - 1 - x) / cols, (y / rows) * 1.2);
      const density = Math.max(0, 1 - d * 1.1) ** 1.8;
      if (rand() < density * 0.7) squares.push({ x, y, o: 0.25 + density * 0.75 });
    }
  }
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        width: cols * cell,
        height: rows * cell,
        display: "flex",
      }}
    >
      {squares.map((s) => (
        <div
          key={`${s.x}-${s.y}`}
          style={{
            position: "absolute",
            left: s.x * cell + 3,
            top: s.y * cell + 3,
            width: cell - 6,
            height: cell - 6,
            background: BRAND,
            opacity: s.o,
          }}
        />
      ))}
    </div>
  );
}

type CardOptions = {
  /** Small mono label at the top, e.g. "Portfolio" or "Project 01 · 2026". */
  eyebrow: string;
  /** Drawn as pixel art; keep it short (≈ 12 characters max). */
  title: string;
  subtitle: string;
  /** Bottom-left, e.g. the URL. */
  footer: string;
  /** Bottom-right, e.g. a short tech list. */
  meta?: string;
  seed?: number;
};

/** Render the shared dark, pixel-styled social card. */
export async function renderOgCard({ eyebrow, title, subtitle, footer, meta, seed = 3 }: CardOptions) {
  const [sans, mono] = await Promise.all([
    readFile(join(FONT_DIR, "geist-sans/Geist-Medium.ttf")),
    readFile(join(FONT_DIR, "geist-mono/GeistMono-Regular.ttf")),
  ]);

  // Size pixels so the title fits the content width (glyph 5 px + 1 px gap).
  const units = title.length * (GLYPH_W + 1) - 1;
  const px = Math.max(8, Math.min(20, Math.floor((OG_SIZE.width - PAD_X * 2) / units)));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: BG,
          color: FG,
          padding: `72px ${PAD_X}px 64px`,
          position: "relative",
          fontFamily: "Geist",
        }}
      >
        {/* Page-frame hairlines, as on the site. */}
        <div style={{ position: "absolute", left: 48, top: 0, bottom: 0, width: 1, background: LINE }} />
        <div style={{ position: "absolute", right: 48, top: 0, bottom: 0, width: 1, background: LINE }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 132, height: 1, background: LINE }} />
        <PixelSpray seed={seed} />

        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <LogoMark px={9} />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontFamily: "Geist Mono",
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: MUTED,
            }}
          >
            <div style={{ width: 10, height: 10, background: BRAND }} />
            {eyebrow}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          <PixelText text={title} px={px} color={FG} />
          <div style={{ display: "flex", fontSize: 38, color: MUTED, maxWidth: 940, lineHeight: 1.3 }}>
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "Geist Mono",
            fontSize: 22,
            color: MUTED,
          }}
        >
          <div style={{ display: "flex" }}>{footer}</div>
          {meta ? <div style={{ display: "flex" }}>{meta}</div> : null}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Geist", data: sans, style: "normal", weight: 500 },
        { name: "Geist Mono", data: mono, style: "normal", weight: 400 },
      ],
    },
  );
}
