"use client";

import { useCallback, useRef } from "react";
import { ContactAccordion } from "@/components/features/contact/ContactAccordion";
import { Photo } from "@/components/ui/Photo";
import { CONTACT_PAGE } from "@/content/pages";
import { clamp, useScrollProgress } from "@/lib/scroll";

/**
 * Contact page screen 1, Amazónico's "Find us" split exactly: a photo column
 * and a plain text column on the page's own jungle ground, the fixed header
 * transparent over both. The section is capped to one screen on desktop —
 * the photo stays pinned (`sticky`) and the text column scrolls internally
 * if an open accordion row needs more room than that, so the hero never
 * pushes the next section down. As the screen scrolls away, the photo
 * drifts down a little slower than the scroll and the text eases up and
 * fades — the same exit feel as the Our Story hero.
 */
export function ContactSplit() {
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
      className="relative flex min-h-svh flex-col overflow-hidden text-cream md:grid md:h-svh md:grid-cols-2"
    >
      <div
        ref={media}
        className="relative h-[42vh] shrink-0 overflow-hidden will-change-transform max-md:mask-b-from-50% max-md:mask-b-to-100% md:sticky md:top-0 md:h-svh md:self-start"
      >
        <Photo
          slot={CONTACT_PAGE.hero.slot}
          sizes="(min-width: 768px) 50vw, 100vw"
          eager
          className="absolute inset-0 h-full w-full object-[50%_65%] md:object-center"
        />
      </div>
      <div
        ref={content}
        className="relative flex min-h-0 flex-col px-5 pb-4 will-change-transform md:min-h-0 md:items-center md:justify-start md:overflow-y-auto md:px-8 md:pt-[max(7rem,13dvh)] md:pb-12"
      >
        <div className="relative w-full md:max-w-[22rem]">
          <h1 className="sr-only">Contact AURA</h1>
          <ContactAccordion items={CONTACT_PAGE.findUs} />
        </div>
      </div>
    </section>
  );
}
