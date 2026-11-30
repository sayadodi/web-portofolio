/**
 * Subtle tactile haptic feedback for supported mobile devices (Android Chrome/Edge).
 * Fails silently on desktop & iOS Safari and respects prefers-reduced-motion.
 */
export type HapticPattern = "tap" | "snap" | "shutter";

const PATTERNS: Record<HapticPattern, number | number[]> = {
  tap: 8,
  snap: [10, 26, 12],
  shutter: [14, 34, 8],
};

export function haptic(kind: HapticPattern = "tap"): void {
  if (typeof window === "undefined" || typeof navigator === "undefined") return;
  if (typeof navigator.vibrate !== "function") return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  try {
    navigator.vibrate(PATTERNS[kind]);
  } catch {
    // Ignore restricted environments
  }
}
