"use client";
import { useRef } from "react";
import { flushSync } from "react-dom";

// Only pages that have a matching foil image need a cross-document animation.
// A deep link to an FAQ answer can change the destination during page reveal.
// Keep the transition inside the catalogue so that a filter change can
// track the same foil object without tying the animation to navigation.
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
