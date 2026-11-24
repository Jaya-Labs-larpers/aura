import type { Metadata } from "next";
import { EventActions } from "@/components/features/events/EventActions";
import { EventEnquiry } from "@/components/features/events/EventEnquiry";
import { EventGrid } from "@/components/sections/EventGrid";
import { EventHero } from "@/components/sections/EventHero";
import { EventSplit } from "@/components/sections/EventSplit";
import { OccasionStrip } from "@/components/sections/OccasionStrip";
import { EVENTS } from "@/content/events";

export const metadata: Metadata = {
  title: EVENTS.meta.title,
  description: EVENTS.meta.description,
};

/** Opens like Zuma's private dining page: a short full-bleed photo hero, then Amazónico-style split sections, photo side alternating. */
export default function EventsPage() {
  const { intro, spaces, occasions, included } = EVENTS;
  return (
    <>
      {/* Zuma's masthead holds the top half of the first screen, the intro copy the bottom half — together
          exactly one screen, so Spaces never shows until the visitor scrolls. Sticky + z-0, like the main
          page's Location, so the next section (opaque, z-10) slides up over it instead of just scrolling past. */}
      <div className="sticky top-0 z-0 flex h-svh flex-col overflow-hidden">
        <EventHero
          title={intro.title}
          slot={intro.slides[0]}
          className="min-h-[140px] flex-1 md:h-[60svh] md:min-h-[320px] md:flex-none"
        />
        <IntroCopy />
      </div>
      <EventSplit
        {...spaces.buyout}
        className="z-10"
        actions={
          <div className="mt-6">
            <p className="text-pretty text-cream">{spaces.buyout.tagline}</p>
            <EventActions enquire={spaces.buyout.enquire} className="mt-6" />
          </div>
        }
      />
      {spaces.items.map((space, i) => (
        <EventSplit
          key={space.value}
          {...space}
          flip={i % 2 === 0}
          fadeOut={i === spaces.items.length - 1}
        />
      ))}
      <OccasionStrip {...occasions} />
      <EventGrid {...included} />
      <EventEnquiry {...EVENTS.enquiry} />
    </>
  );
}

/**
 * Below the hero, laid out like Zuma's private dining intro. On mobile the
 * copy and CTAs take only the height they need and the hero photo above
 * absorbs the rest of the screen, so the CTAs always land inside the first
 * screen whatever the phone's height; the second line is dropped there (the
 * buyout section right below says the same). On desktop the lead line runs
 * the full width so it holds to 3 lines, and the second line and the CTAs
 * follow it in the same left-aligned column.
 */
function IntroCopy() {
  const { body, enquire, brochure, call } = EVENTS.intro;
  return (
    <section className="flex flex-none flex-col gap-5 px-5 pt-4 pb-6 text-cream md:min-h-0 md:flex-1 md:justify-center md:gap-4 md:overflow-hidden md:pl-16 md:pr-[30px] md:py-6">
      <div>
        <p className="text-pretty font-display text-[clamp(18px,calc(11px+2vw),22px)] leading-[1.35] font-normal tracking-[0.01em] md:text-balance md:text-[clamp(15px,1.45vw,22px)] md:leading-[1.25]">
          {body[0]}
        </p>
      </div>
      <div>
        {body[1] && (
          <p className="hidden text-pretty text-[15px] leading-[1.47] text-cream/60 md:block">
            {body[1]}
          </p>
        )}
        <EventActions enquire={enquire} brochure={brochure} call={call} className="md:mt-7" />
      </div>
    </section>
  );
}
