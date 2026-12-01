"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { Link, Slot } from "@/content/types";
import { CONTACT, HOURS, SITE } from "@/content/site";
import { Eyebrow, Pill } from "@/components/ui/Buttons";
import { CORNER, Placeholder, SlotCaption } from "@/components/ui/Placeholder";
import { Photo, hasPhoto } from "@/components/ui/Photo";
import { clamp, prefersReducedMotion, subscribeScroll, useScrollProgress } from "@/lib/scroll";

interface LocationProps {
  eyebrow: string;
  title: string;
  slot: Slot;
  cta: Omit<Link, "href">;
  gettingUp: string;
}

/**
 * Full-bleed aerial photo that zooms in on scroll. A glaze panel sits
 * bottom left: the Tripadvisor award badge and Google rating, then
 * address/hours/getting-up/directions. As the reserve card and footer
 * (#reserve-close) slide up over the pinned photo, the panel rises with them,
 * keeping its bottom padding as a gap, and leaves the top as they settle.
 */
export function Location({ eyebrow, title, slot, cta, gettingUp }: LocationProps) {
  const section = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const onFrame = useCallback((progress: number) => {
    const scale = 1 + progress * 0.22;
    if (media.current) media.current.style.transform = `scale(${scale})`;
  }, []);
  useScrollProgress(section, onFrame);

  useEffect(() => {
    const close = document.getElementById("reserve-close");
    if (!close || prefersReducedMotion()) return;
    return subscribeScroll(() => {
      const vh = window.innerHeight;
      const push = clamp(vh - close.getBoundingClientRect().top, 0, vh);
      if (panel.current) panel.current.style.transform = `translateY(${-push}px)`;
    });
  }, []);

  const ta = SITE.tripadvisor;
  const google = SITE.rating;

  return (
    // Sticky at every breakpoint, like Our Story's Story section: the reserve
    // card and footer (z-10) scroll up over it on phone too, not just desktop.
    <section ref={section} className="relative z-0 sticky top-0 mt-14 h-dvh overflow-hidden bg-jungle text-cream md:mt-18">
      <div ref={media} className="absolute inset-0 scale-[1.1] will-change-transform">
        {hasPhoto(slot) ? (
          <Photo slot={slot} sizes="100vw" bare className="h-full w-full" />
        ) : (
          <Placeholder slot={slot} bare className="h-full w-full" />
        )}
      </div>
      {!hasPhoto(slot) && <SlotCaption slot={slot} className={CORNER} />}
      <div className="absolute inset-0 bg-radial from-jungle/15 via-jungle/55 to-jungle/90" />

      <div className="relative flex h-full flex-col justify-end px-6 pb-6 md:px-12 md:pb-10">
        <Eyebrow className="text-cream/70">{eyebrow}</Eyebrow>
        <h2 className="mt-3 mb-6 max-w-xl font-display text-4xl leading-[1.1] md:mb-8 md:max-w-[min(36rem,calc(100vw/3-3rem))] md:text-5xl">
          {title}
        </h2>

        <div ref={panel} className="will-change-transform">
          <div className="grid gap-6 bg-glaze px-6 py-6 text-ink shadow-[0_4px_24px_rgba(4,32,26,0.35)] md:grid-cols-[auto_1fr] md:items-center md:gap-10 md:px-10 md:py-8">
            <div className="flex items-center gap-6 border-b border-ink/15 pb-5 md:border-b-0 md:border-r md:pb-0 md:pr-10">
              <a href={ta.href} target="_blank" rel="noreferrer" className="shrink-0 transition-opacity duration-500 ease-out-expo hover:opacity-80">
                <Image
                  src="/images/badges/tripadvisor-travelers-choice-2026.svg"
                  alt={ta.award}
                  width={395}
                  height={446}
                  className="h-20 w-auto md:h-24"
                />
              </a>
              <a
                href={ta.href}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col gap-1.5 text-sm font-medium transition-opacity duration-500 ease-out-expo hover:opacity-80"
              >
                <span className="text-[11px] font-medium tracking-[0.2em] text-ink/50 uppercase">Tripadvisor</span>
                <span>★ {ta.score}</span>
                <span className="text-[11px] font-normal text-ink/60">{ta.reviews} reviews</span>
              </a>
              <a
                href={google.href}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col gap-1.5 text-sm font-medium transition-opacity duration-500 ease-out-expo hover:opacity-80"
              >
                <span className="text-[11px] font-medium tracking-[0.2em] text-ink/50 uppercase">Google</span>
                <span>★ {google.score}</span>
                <span className="text-[11px] font-normal text-ink/60">{google.reviews} reviews</span>
              </a>
            </div>

            <div>
              <dl className="grid gap-3.5 text-sm md:grid-cols-3 md:gap-6">
                <div className="border-t border-ink/15 pt-2.5">
                  <dt className="text-[11px] font-medium tracking-[0.2em] text-ink/50 uppercase">Address</dt>
                  <dd className="text-ink/80">
                    {CONTACT.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="border-t border-ink/15 pt-2.5">
                  <dt className="text-[11px] font-medium tracking-[0.2em] text-ink/50 uppercase">Hours</dt>
                  <dd className="text-ink/80">
                    <span className="block">{HOURS[0].label}</span>
                    <span className="block">{HOURS[0].value}</span>
                  </dd>
                </div>
                <div className="border-t border-ink/15 pt-2.5">
                  <dt className="text-[11px] font-medium tracking-[0.2em] text-ink/50 uppercase">Getting up</dt>
                  <dd className="text-ink/80">{gettingUp}</dd>
                </div>
              </dl>
              <Pill tone="dark" href={CONTACT.googleMaps} className="mt-6">
                {cta.label}
              </Pill>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
