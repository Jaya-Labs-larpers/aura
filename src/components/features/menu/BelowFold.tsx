"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { prefersReducedMotion, subscribeScroll } from "@/lib/scroll";

/**
 * Keeps its content under the fold on arrival when what comes before it is too short to do so.
 * The push is given back as the page scrolls, so the content ends up in its own layout position.
 */
export function BelowFold({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const above = el?.previousElementSibling;
    if (!el || !above || prefersReducedMotion()) return;

    const place = () => {
      const top = above.getBoundingClientRect().bottom + window.scrollY;
      const push = Math.max(0, window.innerHeight - top - window.scrollY);
      el.style.transform = push ? `translateY(${push}px)` : "";
    };

    // The height above changes with the open category.
    const observer = new ResizeObserver(place);
    observer.observe(above);
    const unsubscribe = subscribeScroll(place);
    return () => {
      observer.disconnect();
      unsubscribe();
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
