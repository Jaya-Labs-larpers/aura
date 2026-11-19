"use client";

import { useCallback, useRef } from "react";
import type { Link } from "@/content/types";
import { Eyebrow, Pill } from "@/components/ui/Buttons";
import { Reveal, RevealText } from "@/components/ui/Reveal";
import { useScrollProgress } from "@/lib/scroll";

interface IntroBlockProps {
  eyebrow?: string;
  title: string;
  text?: string;
  ctas?: Link[];
}

/**
 * Centred statement, no background of its own: the sticky hero stays pinned
 * underneath (z-0) while this (z-10) scrolls up over it like a moving overlay.
 * The title also drifts a few pixels against the scroll as it passes through
 * view, a quiet settle on top of its own word-by-word entrance.
 */
export function IntroBlock({ eyebrow, title, text, ctas }: IntroBlockProps) {
  const heading = useRef<HTMLDivElement>(null);
  const onFrame = useCallback((progress: number) => {
    if (heading.current) heading.current.style.transform = `translate3d(0, ${(0.5 - progress) * 90}px, 0)`;
  }, []);
  useScrollProgress(heading, onFrame);

  return (
    <section className="relative z-10 px-5 py-16 text-center text-cream md:py-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        {eyebrow && (
          <Reveal variant="fade">
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
        )}
        <div ref={heading} className="will-change-transform">
          <RevealText text={title} className="mt-6 font-display text-4xl leading-[1.1] md:text-6xl" />
        </div>
        {text && (
          <Reveal delay={250}>
            <p className="mt-8 max-w-2xl text-[15px] leading-relaxed opacity-80 md:text-base">{text}</p>
          </Reveal>
        )}
        {ctas && ctas.length > 0 && (
          <Reveal delay={400} className="mt-10 flex flex-wrap justify-center gap-3">
            {ctas.map((cta, i) => (
              <Pill key={cta.href} href={cta.href} tone={i === 0 ? "outline" : "solid"}>
                {cta.label}
              </Pill>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}
