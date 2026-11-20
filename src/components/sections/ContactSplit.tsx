"use client";

import { useCallback, useRef, useState } from "react";
import { ContactAccordion } from "@/components/features/contact/ContactAccordion";
import { Photo } from "@/components/ui/Photo";
import { CONTACT_PAGE } from "@/content/pages";
import { cn } from "@/lib/cn";
import { clamp, useScrollProgress } from "@/lib/scroll";

/**
 * Contact page screen 1, Amazónico's "Find us" split exactly: a photo column
 * and a plain text column on the page's own jungle ground, the fixed header
 * transparent over both. On mobile the photo gently zooms in while a "Find
 * us" panel is open, tying the two columns together. As the screen scrolls
 * away, the photo drifts down a little slower than the scroll and the text
 * eases up and fades — the same exit feel as the Our Story hero.
 */
export function ContactSplit() {
  const [panelOpen, setPanelOpen] = useState(true);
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
      className="relative grid min-h-svh overflow-hidden text-cream md:grid-cols-2"
    >
      <div ref={media} className="relative aspect-[26/21] overflow-hidden will-change-transform md:aspect-auto">
        <Photo
          slot={CONTACT_PAGE.hero.slot}
          sizes="(min-width: 768px) 50vw, 100vw"
          eager
          className={cn(
            "absolute inset-0 h-full w-full object-[50%_65%] transition-transform duration-700 ease-out-expo motion-reduce:transition-none md:object-center",
            panelOpen && "max-md:scale-110",
          )}
        />
      </div>
      <div
        ref={content}
        className="relative flex flex-col px-5 py-10 will-change-transform md:items-center md:justify-center md:px-8 md:py-24"
      >
        <div className="relative w-full max-w-[22rem]">
          <h1 className="sr-only">Contact AURA</h1>
          <ContactAccordion items={CONTACT_PAGE.findUs} onOpenChange={setPanelOpen} />
        </div>
      </div>
    </section>
  );
}
