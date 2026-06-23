"use client";

import { useEffect } from "react";

/**
 * Global pointer listener that powers `.spotlight` cards: updates the
 * --mx/--my CSS variables on whichever spotlight element is under the cursor.
 * This keeps the effect zero-cost on cards that aren't hovered.
 */
export function SpotlightProvider() {
  useEffect(() => {
    function onMove(e: PointerEvent) {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(".spotlight");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      target.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
