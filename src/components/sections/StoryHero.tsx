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
export function StoryHero({ title, intro, text, slot, menuCta }: StoryHeroContent) {
  const section = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);

  const onFrame = useCallback((_: number, rect: DOMRect) => {
    const out = clamp(-rect.top / rect.height);
    if (media.current) media.current.style.transform = `translate3d(0, ${out * 15}%, 0)`;
  }, []);
  useScrollProgress(section, onFrame);

  return (
    <section ref={section} className="relative flex min-h-[100svh] flex-col justify-end px-4 pt-24 pb-4 md:block md:min-h-0 md:p-0">
      <div className="absolute inset-0 overflow-hidden mask-b-from-60% mask-b-to-78% md:mask-b-from-50% md:mask-b-to-100% md:relative md:h-[68vh]">
        <div ref={media} className="absolute inset-0 will-change-transform">
          <Photo slot={slot} sizes="100vw" className="h-full w-full max-md:-translate-y-[22%]" eager />
        </div>
      </div>

      <div id="story-card" className="relative z-10 overflow-hidden bg-glaze px-4 py-12 text-center text-ink md:mx-auto md:flex md:w-4/5 lg:w-3/5 md:min-h-[68vh] md:flex-col md:items-center md:justify-center md:mt-[-45vh] md:px-12 md:py-14">
        <div className="paper-glaze" />
        <div className="relative mx-auto max-w-2xl">
          <RevealText
            as="h1"
            text={title}
            immediate
            className="font-display text-[28px] leading-[1.1] md:text-6xl md:leading-[1.05]"
          />
          <Reveal variant="blur" delay={250} immediate>
            <p className="mt-4 text-pretty text-[15px] leading-relaxed md:mt-6">{intro}</p>
            <p className="mt-3 text-pretty text-[14px] leading-relaxed text-ink/70 md:text-[15px]">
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
          <Reveal delay={325} immediate>
            <Pill href={menuCta.href} tone="dark" className="mt-8">
              {menuCta.label} →
            </Pill>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
