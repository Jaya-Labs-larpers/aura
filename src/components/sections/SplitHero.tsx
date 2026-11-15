import type { PageHero as PageHeroContent } from "@/content/types";
import { Eyebrow } from "@/components/ui/Buttons";
import { Parallax } from "@/components/ui/Parallax";
import { Photo } from "@/components/ui/Photo";
import { Reveal, RevealText } from "@/components/ui/Reveal";

/**
 * Split-screen opener: text on dark green beside an arch motif, full-height photo alongside.
 * Sticky + z-0, like Location/Story elsewhere: the next section (z-10) slides up over it.
 */
export function SplitHero({ eyebrow, title, text, slot }: PageHeroContent) {
  return (
    <section className="sticky top-0 z-0 flex h-[100svh] flex-col overflow-hidden pt-24 text-cream md:h-screen md:flex-row md:pt-28">
      <div className="relative flex shrink-0 flex-col items-center justify-end overflow-hidden px-6 pb-16 md:flex-1 md:justify-center md:pb-0 md:w-1/2 md:px-16">
        <div className="relative max-w-md text-center md:text-left">
          {eyebrow && (
            <Reveal variant="fade">
              <Eyebrow>{eyebrow}</Eyebrow>
            </Reveal>
          )}
          <RevealText
            as="h1"
            text={title}
            delay={150}
            className="mt-4 font-display text-4xl leading-[1.05] md:text-6xl"
          />
          {text && (
            <Reveal variant="blur" delay={450}>
              <p className="mt-5 text-sm leading-relaxed opacity-80 md:mt-6 md:text-base">{text}</p>
            </Reveal>
          )}
        </div>
      </div>
      <Reveal variant="clip" className="min-h-0 flex-1 md:w-1/2">
        <Parallax className="h-full w-full">
          <Photo slot={slot} sizes="(min-width: 768px) 50vw, 100vw" className="h-full w-full" />
        </Parallax>
      </Reveal>
    </section>
  );
}
