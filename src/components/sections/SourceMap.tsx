import { Eyebrow } from "@/components/ui/Buttons";
import { PinIcon } from "@/components/ui/Icons";
import { Reveal, RevealText } from "@/components/ui/Reveal";

interface SourceMapProps {
  eyebrow: string;
  title: string;
  caption: string;
  /** Accessible label for the map graphic. */
  mapLabel: string;
  /** Short line under the legend, naming AURA and the farm without pinning them on the map. */
  note: string;
}

/**
 * Map/text split, sized like the Events page's space splits: two 50% columns
 * capped to one screen minus the solid header's height (4rem). The map is a
 * real vector (boundary + river data, `docs/source-map-hifi-plan.md`), not a
 * photo, so it sits padded and contained on the ivory ground rather than
 * bleeding to the edge; AURA and the farm aren't pinned, just named in the
 * note under the legend.
 */
export function SourceMap({ eyebrow, title, caption, mapLabel, note }: SourceMapProps) {
  return (
    <section className="relative grid overflow-hidden bg-ivory text-ink md:min-h-[calc(100svh-4rem)] md:grid-cols-2">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden p-4 md:aspect-auto md:p-8">
        <Reveal variant="fade" className="h-full w-full">
          {/* Static vector; next/image cannot build a srcset for a static export without a loader. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/site/cambodia-source-map.svg"
            alt={mapLabel}
            className="h-full w-full object-contain"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </Reveal>
        <p className="absolute bottom-3 left-3 text-[10px] text-ink/35 md:bottom-4 md:left-4">
          Map data © OpenStreetMap contributors, geoBoundaries
        </p>
      </div>
      <div className="relative flex items-center px-5 py-[68px] md:justify-center md:px-6 md:py-16 lg:px-[30px] lg:py-[90px]">
        <div className="w-full md:max-w-[360px] lg:max-w-[500px]">
          <Reveal variant="fade">
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <RevealText text={title} className="mt-4 font-display text-[clamp(30px,calc(24px+0.8vw),38px)] leading-[1.2] font-normal tracking-[0.01em] text-balance" />
          <Reveal as="p" delay={150} className="mt-6 text-[15px] leading-relaxed text-ink/70 text-pretty">
            {caption}
          </Reveal>

          <Reveal delay={250} className="mt-8 flex flex-col gap-3 text-[13px] text-ink/60">
            <span className="inline-flex items-center gap-2">
              <PinIcon className="h-4 w-4 text-ink" />
              Farm &amp; restaurant
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-[3px] w-5 rounded-full bg-river/70" />
              Mekong &amp; Tonle Sap rivers
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full border border-bloom bg-bloom/75" />
              Kampong Chhnang province
            </span>
          </Reveal>

          <Reveal as="p" delay={350} className="mt-5 text-[13px] leading-relaxed text-ink/55 text-pretty">
            {note}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
