import type { Feature } from "@/content/types";
import { Eyebrow, Pill } from "@/components/ui/Buttons";
import { Photo } from "@/components/ui/Photo";
import { Reveal, RevealText } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

interface SplitFeatureProps {
  feature: Feature;
  /** Photo on the right from `md` up. Below `md` the photo always sits on top. */
  reverse?: boolean;
  /** Skip the scroll-triggered entrance animation and render shown immediately, as static content. */
  immediate?: boolean;
  /** Drop the top padding, so the card sits flush against whatever precedes it. */
  tightTop?: boolean;
}

/**
 * One photo/text card: a contained row (not edge-to-edge) with the photo at a
 * fixed 4:3 aspect and the text beside it, centred as a group on the page.
 */
export function SplitFeature({ feature, reverse, immediate, tightTop }: SplitFeatureProps) {
  return (
    <section
      className={cn(
        "relative z-10 mx-auto max-w-[1440px] px-5 py-4 text-cream md:px-8 md:py-6 lg:py-8",
        tightTop && "pt-0 md:pt-0 lg:pt-0",
      )}
    >
      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-20">
        <div className={cn("relative aspect-[4/3] overflow-hidden md:aspect-[40/33]", reverse && "md:order-2")}>
          <Photo slot={feature.slot} sizes="(min-width: 768px) 50vw, 100vw" className="absolute inset-0 h-full w-full" eager />
        </div>
        <div className="w-full md:max-w-[360px] lg:max-w-[500px]">
          {feature.eyebrow && (
            <Reveal variant="fade" immediate={immediate}>
              <Eyebrow>{feature.eyebrow}</Eyebrow>
            </Reveal>
          )}
          <RevealText
            text={feature.title}
            immediate={immediate}
            className="mt-4 font-display text-[clamp(30px,calc(24px+0.8vw),38px)] leading-[1.2] font-normal tracking-[0.01em] text-balance"
          />
          <div className="mt-6 space-y-4 text-[15px] leading-[1.5] opacity-80">
            {feature.body.map((paragraph, i) => (
              <Reveal key={paragraph} as="p" delay={150 + i * 100} immediate={immediate} className="text-pretty">
                {paragraph}
              </Reveal>
            ))}
          </div>
          {feature.cta && (
            <Reveal delay={400} immediate={immediate} className="mt-8">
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
