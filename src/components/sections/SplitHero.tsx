"use client";

import { useCallback, useRef } from "react";
import type { PageHero as PageHeroContent } from "@/content/types";
import { Eyebrow } from "@/components/ui/Buttons";
import { Photo } from "@/components/ui/Photo";
import { Reveal, RevealText } from "@/components/ui/Reveal";
import { clamp, useScrollProgress } from "@/lib/scroll";

/**
 * Split-screen opener: text on dark green beside an arch motif, full-height photo alongside.
 * Scrolls away normally (not sticky) — it's gone once the next section passes over it.
 * As it goes, the photo drifts down a little slower than the scroll and the
 * text eases up and fades, the same exit feel as the home hero.
 */
export function SplitHero({ eyebrow, title, text, slot }: PageHeroContent) {
  const section = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  const onFrame = useCallback((_: number, rect: DOMRect) => {
    const out = clamp(-rect.top / rect.height);
    if (media.current) media.current.style.transform = `translate3d(0, ${out * 30}%, 0)`;
    if (content.current) {
      content.current.style.transform = `translate3d(0, ${out * -24}%, 0)`;
      content.current.style.opacity = String(1 - out * 1.4);
    }
  }, []);
  useScrollProgress(section, onFrame);

  return (
    <section
      ref={section}
      className="relative flex h-[100svh] flex-col overflow-hidden pt-24 text-cream md:h-screen md:flex-row md:pt-28"
    >
      <div
        ref={content}
        className="relative flex shrink-0 flex-col items-center justify-end overflow-hidden px-6 pb-16 will-change-transform md:flex-1 md:justify-center md:pb-0 md:w-1/2 md:px-16"
      >
        <div className="relative max-w-md text-center md:text-left">
          {eyebrow && (
            <Reveal variant="fade">
              <Eyebrow>{eyebrow}</Eyebrow>
            </Reveal>
          )}
          <RevealText
            as="h1"
            text={title}
            delay={150}
            className="mt-4 font-display text-4xl leading-[1.05] md:text-6xl"
          />
          {text && (
            <Reveal variant="blur" delay={450}>
              <p className="mt-5 text-sm leading-relaxed opacity-80 md:mt-6 md:text-base">{text}</p>
            </Reveal>
          )}
        </div>
      </div>
      <div ref={media} className="min-h-0 flex-1 will-change-transform md:w-1/2">
        <Photo slot={slot} sizes="(min-width: 768px) 50vw, 100vw" className="h-full w-full" eager />
      </div>
    </section>
  );
}
