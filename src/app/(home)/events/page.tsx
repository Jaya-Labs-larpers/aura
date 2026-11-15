import type { Metadata } from "next";
import { EventActions } from "@/components/features/events/EventActions";
import { EventEnquiry } from "@/components/features/events/EventEnquiry";
import { EventGrid } from "@/components/sections/EventGrid";
import { EventHero } from "@/components/sections/EventHero";
import { EventSplit } from "@/components/sections/EventSplit";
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
        <EventHero title={intro.title} slot={intro.slides[0]} className="h-[42svh] min-h-[200px] sm:h-[48svh] md:h-[60svh] md:min-h-[320px]" />
        <IntroCopy />
      </div>
      {/* md:min-h matches the main page's reservation+footer trick: one svh minus the
          solid header's height (py-3 + h-10 button = 4rem), so this card's close over
          the sticky hero stops flush under the header instead of overshooting it. */}
      <EventSplit {...spaces.buyout} className="z-10 md:min-h-[calc(100svh-4rem)]" />
      {spaces.items.map((space, i) => (
        <EventSplit key={space.value} {...space} flip={i % 2 === 0} />
      ))}
      <EventGrid {...occasions} />
      <EventGrid {...included} />
      <EventEnquiry {...EVENTS.enquiry} />
    </>
  );
}

/**
 * Below the hero, laid out like Zuma's private dining intro: a short section
 * heading and lead paragraph on the left, Enquire / Call on the right. On
 * mobile the two stack and `justify-between` pins the bottom group (the
 * second line + CTA) toward the bottom of the screen at the same offset
 * (`pb-8`) as the main page hero's CTA. The lead line runs large on mobile
 * to fill the extra space; the second line moves down to sit right above
 * the CTA instead, so it's rendered twice (once per breakpoint) rather than
 * reflowed with CSS order. Desktop keeps the original two-column grid.
 */
function IntroCopy() {
  const { heading, body, enquire, call } = EVENTS.intro;
  return (
    <section className="flex min-h-0 flex-1 flex-col justify-between gap-6 overflow-hidden px-5 pt-6 pb-8 text-cream sm:gap-8 md:grid md:grid-cols-[3fr_2fr] md:content-center md:justify-normal md:gap-16 md:px-[30px] md:py-12">
      <div>
        <p className="text-[15px] font-medium tracking-[0.08em] text-cream/70 sm:text-[16px]">{heading}</p>
        <p className="mt-4 text-balance font-display text-[clamp(26px,calc(14px+4vw),38px)] leading-[1.2] font-normal tracking-[0.01em] md:mt-3 md:text-[clamp(17px,calc(12px+1.1vw),26px)] md:leading-[1.25]">
          {body[0]}
        </p>
        {body[1] && (
          <p className="hidden text-pretty text-[15px] leading-[1.47] text-cream/60 md:mt-4 md:block">{body[1]}</p>
        )}
      </div>
      <div className="md:pt-2">
        {body[1] && (
          <p className="mb-4 text-pretty text-[16px] leading-[1.45] text-cream/60 sm:text-[17px] md:hidden">
            {body[1]}
          </p>
        )}
        <EventActions enquire={enquire} call={call} />
      </div>
    </section>
  );
}
