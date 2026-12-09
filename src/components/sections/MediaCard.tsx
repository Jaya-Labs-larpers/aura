"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Link as LinkType, MediaCardSlot } from "@/content/types";
import { TextLink } from "@/components/ui/Buttons";
import { Photo, hasPhoto } from "@/components/ui/Photo";
import { CORNER, SlotCaption } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/scroll";

const AUTOPLAY_MS = 15000;

function CtaLabel({ label }: { label: string }) {
  const words = label.split(" ");
  const lead = words.slice(0, -2).join(" ");
  const bold = words.slice(-2).join(" ");
  return (
    <>
      {lead ? `${lead} ` : ""}
      <strong className="font-semibold">{bold}</strong>
    </>
  );
}

interface MediaCardProps {
  id: string;
  title: string;
  body: string[];
  cta: LinkType;
  slots: MediaCardSlot[];
}

/**
 * Full-bleed editorial card: photo edge to edge, one-word title, a two-paragraph
 * body and a plain-text CTA, bottom-anchored — Amazónico's repeating menu-card shape.
 */
export function MediaCard({ id, title, body, cta, slots }: MediaCardProps) {
  const [active, setActive] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const restart = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    if (prefersReducedMotion() || slots.length < 2) return;
    timer.current = setInterval(() => setActive((i) => (i + 1) % slots.length), AUTOPLAY_MS);
  }, [slots.length]);

  useEffect(() => {
    restart();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [restart]);

  const current = slots[active];
  const activeTitle = current?.title ?? title;
  const activeBody = current?.body ?? body;
  const activeCta = current?.cta ?? cta;

  return (
    <section id={id} className="px-3 pt-4 pb-4 md:px-6">
      {/* Full copy for all slots, always in the a11y/DOM tree: the carousel below correctly
          aria-hides inactive slides for screen readers, which would otherwise leave AI
          crawlers that skip the autoplay JS seeing only the first slide's content. */}
      <div className="sr-only">
        {slots.map((slot, i) => (
          <div key={slot.photo ?? i}>
            <h3>{slot.title ?? title}</h3>
            {(slot.body ?? body).map((paragraph, j) => (
              <p key={j}>{paragraph}</p>
            ))}
          </div>
        ))}
      </div>
      {/* No overflow-hidden here: it would trap the sticky copy and stop it following the page scroll. */}
      <article className="relative flex h-[calc(100svh-24px)] items-end justify-center py-16 text-cream md:h-[calc(100svh-48px)] md:py-24">
        <div className="absolute inset-0 overflow-hidden rounded-sm bg-moss">
          {slots.map((slot, i) => (
            <div
              key={slot.photo ?? i}
              aria-hidden={i !== active}
              className={cn(
                "absolute inset-0 transition-opacity duration-[1200ms] ease-in-out",
                i === active ? "opacity-100" : "opacity-0",
              )}
            >
              <Photo slot={slot} sizes="100vw" bare className="h-full w-full" />
              {!hasPhoto(slot) && <SlotCaption slot={slot} className={CORNER} />}
            </div>
          ))}
          <div className="absolute inset-0 bg-linear-to-t from-jungle/90 via-jungle/35 to-transparent" />
        </div>

        {/* Amazónico's move: while the card scrolls in, the copy holds near the bottom of the screen and the photo slides up behind it. */}
        <div key={active} className="sticky bottom-16 px-6 text-center md:bottom-24">
          <div className="max-w-[680px] lg:max-w-[800px]">
            <Reveal variant="soft" delay={0}>
              <h2 className="text-balance font-display text-3xl leading-[1.05] md:text-5xl lg:text-6xl">{activeTitle}</h2>
            </Reveal>
            {activeBody.map((paragraph, i) => (
              <Reveal
                key={i}
                variant="soft"
                delay={60 + i * 60}
                className={cn("text-sm", i === 0 ? "mt-[15px] opacity-85 md:text-base" : "mt-3 opacity-70 md:text-[15px]")}
              >
                <p className="text-pretty">{paragraph}</p>
              </Reveal>
            ))}
            <Reveal variant="soft" delay={180} className="mt-7">
              <TextLink href={activeCta.href}>
                <CtaLabel label={activeCta.label} />
              </TextLink>
            </Reveal>
          </div>
        </div>
      </article>
    </section>
  );
}
