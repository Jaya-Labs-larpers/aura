import type { ReactNode } from "react";
import type { Slot } from "@/content/types";
import { EventTags } from "@/components/features/events/EventTags";
import { SplitSlider } from "@/components/features/events/SplitSlider";
import { cn } from "@/lib/cn";

interface EventSplitProps {
  title: string;
  /** Capacity and features, one line under the title. */
  tags?: readonly string[];
  /** Small note under the tags, for a capacity that's configurable seated or standing. */
  capacityNote?: string;
  body: string[];
  /** Closing "Best for" line. */
  bestFor?: string;
  slides: readonly Slot[];
  /** Photo on the right from `md` up. Below `md` the photo always sits on top. */
  flip?: boolean;
  /** Buttons under the copy, each spaced like Amazónico's (42px apart). */
  actions?: ReactNode;
  className?: string;
}

/**
 * One section of the Events page, sized like Amazónico's private dining
 * splits: two 50% columns tall from `md`, capped to one screen minus the
 * solid header's height (py-3 + h-10 button = 4rem) so the whole card fits
 * on a desktop screen; below it the photo stacks on top at 26:21. The copy
 * is static (no scroll reveals).
 */
export function EventSplit({ title, tags, capacityNote, body, bestFor, slides, flip, actions, className }: EventSplitProps) {
  return (
    <section
      className={cn(
        "relative grid overflow-hidden text-cream md:min-h-[calc(100svh-4rem)] md:grid-cols-2",
        className,
      )}
    >
      <div className="ground" aria-hidden />
      <div className={cn("relative aspect-[26/21] overflow-hidden md:aspect-auto", flip && "md:order-2")}>
        <SplitSlider slides={slides} />
      </div>
      <div className="relative flex items-center px-5 py-[68px] md:justify-center md:px-6 md:py-16 lg:px-[30px] lg:py-[90px]">
        {/* One type scale on every breakpoint; only the column width changes. */}
        <div className="w-full text-[15px] leading-[1.5] text-cream/60 md:max-w-[360px] lg:max-w-[500px]">
          <h2 className="font-display text-[clamp(30px,calc(24px+0.8vw),38px)] leading-[1.2] font-normal tracking-[0.01em] text-balance text-cream">
            {title}
          </h2>
          {tags && <EventTags tags={tags} />}
          {capacityNote && <p className="mt-2 text-[12px] text-cream/40">{capacityNote}</p>}
          {body.map((paragraph) => (
            <p key={paragraph} className="mt-6 text-pretty">
              {paragraph}
            </p>
          ))}
          {bestFor && (
            <p className="mt-5 text-pretty">
              <span className="mr-2.5 text-[12px] font-medium tracking-[0.18em] text-cream uppercase">Best for</span>
              {bestFor}
            </p>
          )}
          {actions}
        </div>
      </div>
    </section>
  );
}
