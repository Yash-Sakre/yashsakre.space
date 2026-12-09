"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

import { cn } from "@/lib/utils";
import { playSound } from "@/lib/sound";
import { Tooltip } from "@/components/tooltip";
import { pixelWipe } from "@/components/pixel/pixel-wipe";

/** Background of each theme — matches `--background` in globals.css. */
const BACKGROUND = { light: "#fafafa", dark: "#0b0b0b" } as const;

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    // Mount gate so the icon matches the resolved theme without a hydration
    // mismatch — the one intended post-mount render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";

  const toggle = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (busy.current) return;
    busy.current = true;
    const next = isDark ? "light" : "dark";
    const rect = e.currentTarget.getBoundingClientRect();
    const brand =
      getComputedStyle(document.documentElement).getPropertyValue("--brand").trim() || "#8b4dff";

    playSound(next === "light" ? "sweepUp" : "sweepDown");
    try {
      await pixelWipe({
        origin: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
        cover: BACKGROUND[next],
        brand,
        onCovered: () => setTheme(next),
      });
    } finally {
      busy.current = false;
    }
  };

  return (
    <Tooltip
      side="bottom"
      touch={false}
      content={mounted ? (isDark ? "Light mode" : "Dark mode") : "Toggle theme"}
    >
      <button
        type="button"
        aria-label="Toggle color theme"
        data-sound="none"
        onClick={toggle}
        className={cn(
          "-m-1.5 grid place-items-center rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className,
        )}
      >
        {/* Render a neutral placeholder until mounted to avoid hydration mismatch. */}
        {mounted ? (
          isDark ? (
            <Sun className="size-[1.05rem]" />
          ) : (
            <Moon className="size-[1.05rem]" />
          )
        ) : (
          <span className="size-[1.05rem]" />
        )}
      </button>
    </Tooltip>
  );
}
