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
}

/**
 * One row of the About page's Wagyu story, laid out like the Events page's
 * space splits: two 50% columns at least one screen tall from `md`; below it
 * the photo stacks on top at 26:21.
 */
export function SplitFeature({ feature, reverse, immediate }: SplitFeatureProps) {
  return (
    <section className="relative grid overflow-hidden bg-ivory text-ink md:min-h-svh md:grid-cols-2">
      <div className={cn("relative aspect-[26/21] overflow-hidden md:aspect-auto", reverse && "md:order-2")}>
        <Reveal variant="clip" immediate={immediate} className="absolute inset-0">
          <Photo slot={feature.slot} sizes="(min-width: 768px) 50vw, 100vw" className="h-full w-full" eager={immediate} />
        </Reveal>
      </div>
      <div className="relative flex items-center px-5 py-[68px] md:justify-center md:px-6 md:py-16 lg:px-[30px] lg:py-[90px]">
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
