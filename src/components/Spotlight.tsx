"use client";

import { useEffect } from "react";

/**
 * Cursor light for glass cards: tells the `.glow` card under the pointer where the cursor is
 * (CSS vars --mx / --my), and globals.css paints a soft light and a brighter border there.
 * One listener for the whole page, throttled to one update per frame; off on touch screens.
 */
export function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    let card: HTMLElement | null = null;
    let x = 0;
    let y = 0;
    let frame = 0;

    const paint = () => {
      frame = 0;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${x - r.left}px`);
      card.style.setProperty("--my", `${y - r.top}px`);
    };
    const onMove = (e: PointerEvent) => {
      card = (e.target as Element | null)?.closest?.(".glow") ?? null;
      if (!card) return;
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
