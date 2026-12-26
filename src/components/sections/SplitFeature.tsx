import type { Feature } from "@/content/types";
import { Pill } from "@/components/ui/Buttons";
import { Photo } from "@/components/ui/Photo";
import { Reveal, RevealText } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

interface SplitFeatureProps {
  feature: Feature;
  /** Photo on the right from `lg` up. Below `lg` the photo always sits on top. */
  reverse?: boolean;
  /** Skip the scroll-triggered entrance animation and render shown immediately, as static content. */
  immediate?: boolean;
  /** Sit the copy on a filled card. */
  card?: boolean;
}

/**
 * One full-bleed photo/text screen. From `lg` the photo takes 60.2% of the width
 * and at least the full screen height, with the copy centred in the other 39.8%.
 * Below `lg` the photo stacks on top. Proportions follow the client's reference.
 */
export function SplitFeature({ feature, reverse, immediate, card }: SplitFeatureProps) {
  return (
    <section
      className={cn(
        "relative z-10 grid grid-rows-[auto_1fr] text-cream lg:min-h-svh lg:grid-rows-1",
        reverse ? "lg:grid-cols-[39.8%_60.2%]" : "lg:grid-cols-[60.2%_39.8%]",
      )}
    >
      <div className={cn("relative aspect-[7/6] overflow-hidden md:aspect-[3/2] lg:aspect-auto", reverse && "lg:order-2")}>
        <Photo slot={feature.slot} sizes="(min-width: 1024px) 61vw, 100vw" className="absolute inset-0 h-full w-full" eager />
      </div>
      <div
        className={cn(
          "flex flex-col lg:justify-center",
          card
            ? "p-5 md:p-12 lg:items-center lg:px-[3vw] lg:py-16"
            : "px-[clamp(32px,16vw,64px)] pt-[110px] pb-[90px] lg:py-20 lg:pr-[5vw] lg:pl-[11.9vw]",
        )}
      >
        <div className={cn("w-full", card ? "rounded-sm bg-forest px-7 py-10 shadow-[0_4px_24px_rgba(4,32,26,0.35)] md:p-12 lg:max-w-[520px]" : "max-w-[420px]")}>
          <span aria-hidden="true" className="mb-[30px] block h-px w-[66px] bg-cream/70 lg:hidden" />
          {feature.eyebrow && (
            <Reveal variant="fade" immediate={immediate}>
              <p className="relative text-[clamp(14px,0.9vw,17px)] font-semibold tracking-[0.12em] uppercase opacity-85">
                {!card && <span aria-hidden="true" className="absolute top-1/2 right-full mr-[37px] hidden h-px w-[68px] bg-current lg:block" />}
                {feature.eyebrow}
              </p>
            </Reveal>
          )}
          <RevealText
            text={feature.title}
            immediate={immediate}
            className="mt-6 font-display text-[clamp(40px,3.2vw,60px)] leading-[1.2] font-normal text-balance lg:mt-[clamp(24px,2.5vw,48px)] lg:text-[clamp(36px,3.2vw,60px)]"
          />
          <div className="mt-8 space-y-4 text-[19px] leading-[1.75] opacity-85 lg:mt-[clamp(24px,2.4vw,46px)] lg:text-[clamp(15px,1.15vw,22px)] lg:leading-[1.85]">
            {feature.body.map((paragraph, i) => (
              <Reveal key={paragraph} as="p" delay={150 + i * 100} immediate={immediate} className="text-pretty">
                {paragraph}
              </Reveal>
            ))}
          </div>
          {feature.cta && (
            <Reveal delay={400} immediate={immediate} className="mt-[74px]">
              <Pill href={feature.cta.href} tone="outline">
                {feature.cta.label}
              </Pill>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
