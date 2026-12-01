"use client";

import { ReactLenis } from "lenis/react";
import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

// `data-lenis-prevent-md`: data-lenis-prevent from md up only, for panes that are their own
// scroll container on desktop but part of the page's normal flow below md (the menu paper).
// A plain data-lenis-prevent there hands the wheel to native scroll mid-gesture once the pane
// slides under the cursor, fighting Lenis's in-flight lerp: input stalls, then jumps.
const desktop = "(min-width: 768px)";
const prevent = (node: HTMLElement) => node.hasAttribute("data-lenis-prevent-md") && window.matchMedia(desktop).matches;
const options = { lerp: 0.09, wheelMultiplier: 0.9, prevent };

/** Inertia scrolling for the whole page; native scrolling when reduced motion is on. */
export function SmoothScroll() {
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true);
  if (reduced) return null;
  return <ReactLenis root options={options} />;
}
