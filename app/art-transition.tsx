"use client";
import { useRef } from "react";
import { flushSync } from "react-dom";

// Filter updates use same-document snapshots. Cross-page transitions are CSS-only.
export function useArtworkChange() {
  const latest = useRef(0);
  return (update: () => void) => {
    const revision = ++latest.current;
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      update();
      return;
    }
    const transition = document.startViewTransition(() => {
      if (revision === latest.current) flushSync(update);
    });
    // A new filter can legitimately cancel the previous snapshot before it
    // appears. Its callback still runs, so only the latest choice may commit.
    transition.ready.catch((error) => {
      if (error.name !== "AbortError") throw error;
    });
  };
}
