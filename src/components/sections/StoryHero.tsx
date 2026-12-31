"use client";

import { Fragment, useCallback, useRef } from "react";
import Link from "next/link";
import type { StoryHeroContent } from "@/content/types";
import { Pill } from "@/components/ui/Buttons";
import { Photo } from "@/components/ui/Photo";
import { Reveal, RevealText } from "@/components/ui/Reveal";
import { clamp, useScrollProgress } from "@/lib/scroll";
import { withBreaks } from "@/lib/text";

/**
 * Our Story's opener, built on the client's reference (a Topaz page): a
 * full-bleed photo with an ivory card riding up over its bottom edge,
 * holding the short intro and the Check Menus CTA in one card.
 */
export function StoryHero({ title, text, slot, menuCta }: StoryHeroContent) {
  const section = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);

  const onFrame = useCallback((_: number, rect: DOMRect) => {
    const out = clamp(-rect.top / rect.height);
    if (media.current) media.current.style.transform = `translate3d(0, ${out * 15}%, 0)`;
  }, []);
  useScrollProgress(section, onFrame);

  return (
    <section ref={section} className="relative h-[100svh] md:h-auto">
      <div className="relative h-full overflow-hidden mask-b-from-50% mask-b-to-100% md:h-[68vh]">
        <div ref={media} className="absolute inset-0 will-change-transform">
          <Photo slot={slot} sizes="100vw" className="h-full w-full" eager />
        </div>
      </div>

      <div className="absolute inset-x-4 bottom-4 z-10 overflow-hidden bg-glaze px-4 pt-[calc(1.5rem+12vh)] pb-10 text-center text-ink md:relative md:inset-x-auto md:bottom-auto md:mx-auto md:flex md:w-4/5 lg:w-3/5 md:min-h-[68vh] md:flex-col md:items-center md:justify-center md:mt-[-45vh] md:px-12 md:py-14">
        <div className="paper-glaze" />
        <div className="relative mx-auto max-w-2xl">
          <RevealText
            as="h1"
            text={title}
            immediate
            className="font-display text-[28px] leading-[1.1] md:text-6xl md:leading-[1.05]"
          />
          <Reveal variant="blur" delay={250} immediate>
            <p className="mt-3 text-pretty text-[15px] leading-relaxed text-ink/70 md:mt-6">
              {text.map((part) =>
                typeof part === "string" ? (
                  <Fragment key={part}>{withBreaks(part)}</Fragment>
                ) : (
                  <Link key={part.href} href={part.href} className="underline decoration-dotted underline-offset-4 hover:text-ink">
                    {withBreaks(part.text)}
                  </Link>
                ),
              )}
            </p>
          </Reveal>
          <Reveal delay={400} immediate>
            <Pill href={menuCta.href} tone="dark" className="mt-6 md:mt-8">
              {menuCta.label} →
            </Pill>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
