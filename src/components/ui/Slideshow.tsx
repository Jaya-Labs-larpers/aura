"use client";

import { useEffect, useState } from "react";
import type { Slot } from "@/content/types";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/scroll";

const AUTOPLAY_MS = 4000;

/** Crossfading photos with dots; fills its positioned parent. No autoplay under reduced motion. */
export function Slideshow({ slots, sizes }: { slots: Slot[]; sizes: string }) {
  const [active, setActive] = useState(0);

  // A timeout per slide, so picking a dot also restarts the wait.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setTimeout(() => setActive((active + 1) % slots.length), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [active, slots.length]);

  return (
    <>
      {slots.map((slot, i) => (
        <div
          key={slot.label}
          aria-hidden={i !== active}
          className={cn("absolute inset-0 transition-opacity duration-[1200ms] ease-in-out", i === active ? "opacity-100" : "opacity-0")}
        >
          <Photo slot={slot} sizes={sizes} className="h-full w-full" />
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-0 flex justify-center bg-linear-to-t from-jungle/60 to-transparent pt-8 pb-2">
        {slots.map((slot, i) => (
          <button
            key={slot.label}
            type="button"
            aria-label={`Show ${slot.label}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
            className="group flex h-6 w-5 items-center justify-center"
          >
            <span
              aria-hidden="true"
              className={cn("h-1.5 w-1.5 rounded-full transition-colors duration-300", i === active ? "bg-cream" : "bg-cream/40 group-hover:bg-cream/70")}
            />
          </button>
        ))}
      </div>
    </>
  );
}
