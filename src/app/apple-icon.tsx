import { ImageResponse } from "next/og";

/**
 * Home-screen icon for iOS (180×180): the resting "Y" glyph from the logo
 * with its violet anchor pixel, on the dark tile used by icon.svg. iOS
 * rounds the corners itself, so the tile is square.
 */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Glyph cells [col, row] on a 3×5 grid; keep in sync with icon.svg. */
const CELLS: [number, number][] = [
  [0, 0],
  [2, 0],
  [0, 1],
  [2, 1],
  [1, 2],
  [1, 3],
];
const ANCHOR: [number, number] = [1, 4];

const CELL = 26; // px per grid cell
const GAP = 3; // hairline between squares
const LEFT = (180 - 3 * CELL) / 2;
const TOP = (180 - 5 * CELL) / 2;

function square([c, r]: [number, number], color: string) {
  return (
    <div
      key={`${c}-${r}`}
      style={{
        position: "absolute",
        left: LEFT + c * CELL + GAP / 2,
        top: TOP + r * CELL + GAP / 2,
        width: CELL - GAP,
        height: CELL - GAP,
        background: color,
      }}
    />
  );
}

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", position: "relative", width: "100%", height: "100%", background: "#0b0b0b" }}>
        {CELLS.map((cell) => square(cell, "#f5f5f5"))}
        {square(ANCHOR, "#8b4dff")}
      </div>
    ),
    size,
  );
}
