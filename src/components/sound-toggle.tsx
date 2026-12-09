"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";

import { cn } from "@/lib/utils";
import { isSoundOn, playSound, setSoundOn, subscribeSound } from "@/lib/sound";
import { Tooltip } from "@/components/tooltip";

/**
 * Speaker toggle for the optional 8-bit sounds (off by default). While it's
 * mounted, clicks on links and buttons play a short blip when sound is on.
 * An element can opt out with `data-sound="none"`.
 */
export function SoundToggle({ className }: { className?: string }) {
  const on = useSyncExternalStore(subscribeSound, isSoundOn, () => false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("a, button, [role='button']");
      if (!el || el.closest("[data-sound='none']")) return;
      playSound("click");
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  const toggle = () => {
    const next = !on;
    setSoundOn(next);
    playSound(next ? "on" : "off", { force: true });
  };

  return (
    <Tooltip side="bottom" touch={false} content={on ? "Sound off" : "Sound on"}>
      <button
        type="button"
        aria-label="8-bit sounds"
        aria-pressed={on}
        data-sound="none"
        onClick={toggle}
        className={cn(
          "-m-1.5 grid place-items-center rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          on && "text-foreground",
          className,
        )}
      >
        {on ? <Volume2 className="size-[1.05rem]" /> : <VolumeX className="size-[1.05rem]" />}
      </button>
    </Tooltip>
  );
}
