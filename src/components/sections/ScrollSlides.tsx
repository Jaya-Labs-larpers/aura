"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import type { ScrollSlide } from "@/content/types";
import { Eyebrow, Pill } from "@/components/ui/Buttons";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/cn";
import { clamp, prefersReducedMotion, smoothstep, subscribeScroll } from "@/lib/scroll";

/** Height of the fixed header, matching `top-16` on the pinned card. */
const HEADER = 64;

/**
 * Two slides in one pinned card: scrolling moves the second in from the left,
 * then the card releases. No timer, no loop. Reduced motion stacks the slides.
 */
export function ScrollSlides({ id, slides }: { id?: string; slides: [ScrollSlide, ScrollSlide] }) {
  const section = useRef<HTMLElement>(null);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const dots = useRef<(HTMLButtonElement | null)[]>([]);
  const lenis = useLenis();

  useEffect(() => {
    const el = section.current;
    if (!el || prefersReducedMotion()) return;
    return subscribeScroll(() => {
      const rect = el.getBoundingClientRect();
      const range = rect.height - (window.innerHeight - HEADER);
      // Each slide holds for a quarter of the travel before and after the move.
      const q = smoothstep(0.25, 0.75, clamp((HEADER - rect.top) / range));
      panels.current.forEach((panel, i) => {
        if (panel) panel.style.transform = `translate3d(${(q - i) * 100}%, 0, 0)`;
      });
      dots.current.forEach((dot, i) => dot?.setAttribute("aria-current", String(i === Math.round(q))));
    });
  }, []);

  const goTo = (i: number) => {
    const el = section.current;
    if (!el || prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    const y = window.scrollY + rect.top - HEADER + i * (rect.height - (window.innerHeight - HEADER));
    if (lenis) lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section ref={section} id={id} className="relative z-10 h-[260svh] text-cream motion-reduce:h-auto">
      <div className="sticky top-16 h-[calc(100svh-4rem)] overflow-clip motion-reduce:static motion-reduce:h-auto">
        {slides.map((slide, i) => {
          // Several photos: the 4 × 4 dish grid. One photo: it fills its side of the card.
          const grid = slide.photos.length > 1;
          const text = (
            <div className={cn("w-full", grid ? "mx-auto max-w-[555px] lg:mx-0 lg:max-w-[460px]" : "max-w-[460px]")}>
              <Eyebrow>{slide.eyebrow}</Eyebrow>
              <h2 className="mt-3 font-display text-[28px] leading-[1.2] font-normal text-balance lg:mt-8 lg:text-[clamp(36px,3.2vw,60px)]">
                {slide.title}
              </h2>
              <p className="mt-3 text-[14px] leading-[1.6] text-pretty opacity-85 lg:mt-8 lg:text-[clamp(15px,1.15vw,22px)] lg:leading-[1.85]">
                {slide.body}
              </p>
              <Pill href={slide.cta.href} tone="outline" className="mt-5 lg:mt-12">
                {slide.cta.label}
              </Pill>
            </div>
          );
          return (
            <div
              key={slide.title}
              ref={(node) => {
                panels.current[i] = node;
              }}
              onFocus={(event) => {
                if (event.target.matches(":focus-visible")) goTo(i);
              }}
              className={cn(
                "absolute inset-0 flex flex-col will-change-transform motion-reduce:static motion-reduce:!transform-none motion-reduce:lg:min-h-[calc(100svh-4rem)]",
                grid
                  ? "justify-center pt-4 pb-8 motion-reduce:py-12 lg:px-6 lg:py-0"
                  : "lg:grid lg:grid-cols-[39.8%_60.2%]",
              )}
              style={i === 0 ? undefined : { transform: "translate3d(-100%, 0, 0)" }}
            >
              {grid ? (
                <div className="w-full lg:mx-auto lg:grid lg:max-w-[1140px] lg:grid-cols-2 lg:items-center lg:gap-[30px]">
                  <div className="px-[clamp(24px,8vw,64px)] lg:px-0">{text}</div>
                  <div className="mx-auto mt-4 grid w-full max-w-[555px] grid-cols-4 gap-2 lg:mt-0 lg:gap-[11px]">
                    {slide.photos.map((photo) => (
                      <div key={photo.label} className="relative aspect-[3/2] overflow-hidden">
                        <Photo slot={photo} sizes="(min-width: 1024px) 130px, 25vw" className="absolute inset-0 h-full w-full" />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  <div className="relative min-h-0 flex-1 overflow-hidden motion-reduce:aspect-[3/2] motion-reduce:flex-none lg:order-2 lg:motion-reduce:aspect-auto">
                    <Photo
                      slot={slide.photos[0]}
                      sizes="(min-width: 1024px) 61vw, 100vw"
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>
                  <div className="flex flex-col justify-center px-[clamp(24px,8vw,64px)] pt-6 pb-14 lg:py-20 lg:pr-[4vw] lg:pl-[8vw]">
                    {text}
                  </div>
                </>
              )}
            </div>
          );
        })}

        <div className="absolute inset-x-0 bottom-2 z-10 flex justify-center motion-reduce:hidden">
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              ref={(node) => {
                dots.current[i] = node;
              }}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show slide: ${slide.eyebrow}`}
              aria-current={i === 0}
              className="group p-2"
            >
              <span className="block h-2 w-2 rounded-full border border-cream transition-colors duration-300 group-aria-[current=true]:border-bloom group-aria-[current=true]:bg-bloom" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
