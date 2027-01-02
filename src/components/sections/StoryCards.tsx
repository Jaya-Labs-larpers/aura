import type { StoryCard } from "@/content/types";
import { Eyebrow, Pill } from "@/components/ui/Buttons";
import { Photo } from "@/components/ui/Photo";
import { Slideshow } from "@/components/ui/Slideshow";
import { cn } from "@/lib/cn";

/** Sets `**words**` in bold. */
function withBold(text: string) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-semibold">{part}</strong> : part));
}

/**
 * Stacked cards, text beside a picture block, laid out like the Events splits
 * (`EventSplit`): each card fills one screen minus the header, with no gap between
 * cards, and the picture fills its part edge to edge. From `md` up the two sit side
 * by side; below it the picture is on top and takes whatever height the text leaves.
 */
export function StoryCards({ id, cards }: { id?: string; cards: StoryCard[] }) {
  return (
    <section id={id} className="relative z-10 flex scroll-mt-20 flex-col text-cream lg:scroll-mt-16">
      {cards.map((card) => (
        <div key={card.title} className="flex min-h-[calc(100svh-4rem)] w-full flex-col md:grid md:grid-cols-2">
          <div className="px-5 py-6 md:flex md:items-center md:px-6 md:py-16 lg:px-[30px] lg:py-[clamp(40px,9svh,90px)]">
            <div className="mx-auto w-full max-w-[545px] text-center md:max-w-[360px] lg:max-w-[640px]">
              <Eyebrow>{card.eyebrow}</Eyebrow>
              <h2 className="mt-3 font-display text-[28px] leading-[1.2] font-normal text-balance max-md:[@media(max-height:700px)]:text-[24px] lg:mt-5 lg:text-[clamp(34px,3.5vw,52px)]">
                {card.title}
              </h2>
              <div className="mt-3 space-y-3 text-[14px] leading-[1.5] text-pretty opacity-85 max-md:[@media(max-height:700px)]:text-[13px] md:mt-6 md:space-y-6 md:leading-[1.6] lg:text-[clamp(14px,1.25vw,18px)] lg:leading-[1.65]">
                {[card.body].flat().map((paragraph) => (
                  <p key={paragraph}>{withBold(paragraph)}</p>
                ))}
              </div>
              {card.cta && (
                <Pill href={card.cta.href} tone="outline" className="mt-5 md:mt-6">
                  {card.cta.label}
                </Pill>
              )}
            </div>
          </div>
          <div className={cn("relative order-first min-h-[120px] flex-1 overflow-hidden md:min-h-0", !card.photoFirst && "md:order-last")}>
            {card.slideshow ? (
              <div className="absolute inset-0">
                <Slideshow slots={card.photos} sizes="(min-width: 1024px) 90vw, 100vw" />
              </div>
            ) : card.photos.length > 1 ? (
              // 2 × 8 on tablet portrait, where a 4 × 4 would cut the photos into slivers.
              <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-2 md:grid-cols-2 md:grid-rows-8 lg:grid-cols-4 lg:grid-rows-4 lg:gap-[11px]">
                {card.photos.map((photo) => (
                  <div key={photo.label} className="relative overflow-hidden">
                    <Photo slot={photo} sizes="(min-width: 1024px) 22vw, 25vw" className="absolute inset-0 h-full w-full" />
                  </div>
                ))}
              </div>
            ) : (
              <Photo slot={card.photos[0]} sizes="(min-width: 1024px) 90vw, 100vw" className="absolute inset-0 h-full w-full" />
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
