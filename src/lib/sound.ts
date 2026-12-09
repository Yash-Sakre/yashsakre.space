/**
 * Optional 8-bit UI sounds: short square-wave blips made with Web Audio.
 * Nothing loads and nothing plays until the visitor turns sound on, and the
 * choice is remembered in localStorage.
 */

const STORAGE_KEY = "sound";

export type SoundName = "click" | "on" | "off" | "sweepUp" | "sweepDown";

/** Each note: [frequency Hz, start ms, length ms]. */
const SOUNDS: Record<SoundName, [number, number, number][]> = {
  click: [[1320, 0, 28]],
  on: [
    [660, 0, 45],
    [990, 50, 70],
  ],
  off: [
    [990, 0, 45],
    [495, 50, 70],
  ],
  sweepUp: [
    [523, 0, 40],
    [659, 45, 40],
    [784, 90, 40],
    [1047, 135, 80],
  ],
  sweepDown: [
    [1047, 0, 40],
    [784, 45, 40],
    [659, 90, 40],
    [523, 135, 80],
  ],
};

const VOLUME = 0.035;

let enabled: boolean | null = null;
const listeners = new Set<() => void>();
let audio: AudioContext | null = null;

export function isSoundOn(): boolean {
  if (enabled === null) {
    try {
      enabled = localStorage.getItem(STORAGE_KEY) === "on";
    } catch {
      enabled = false;
    }
  }
  return enabled;
}

export function setSoundOn(on: boolean) {
  enabled = on;
  try {
    localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
  } catch {
    // Private mode etc. — the choice just won't persist.
  }
  listeners.forEach((l) => l());
}

export function subscribeSound(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Plays a sound if sound is on. `force` plays it regardless (for the "off" blip). */
export function playSound(name: SoundName, { force = false } = {}) {
  if (!force && !isSoundOn()) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") void audio.resume();
    const now = audio.currentTime;
    for (const [freq, startMs, lenMs] of SOUNDS[name]) {
      const t0 = now + startMs / 1000;
      const t1 = t0 + lenMs / 1000;
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(freq, t0);
      // Quick attack, short decay: a chip-tune "blip" without clicks.
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(VOLUME, t0 + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t1);
      osc.connect(gain).connect(audio.destination);
      osc.start(t0);
      osc.stop(t1 + 0.01);
    }
  } catch {
    // Web Audio unavailable — stay silent.
  }
}
