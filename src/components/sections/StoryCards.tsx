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
 * Stacked cards, text beside a picture block. Every card's block is
 * the same size: a 4 × 4 grid or a slideshow for several photos, one image for a single photo.
 * On desktop each card is sized like the Events splits (`EventSplit`): one screen minus the
 * header, the block filling its half edge to edge.
 */
export function StoryCards({ id, cards, className }: { id?: string; cards: StoryCard[]; className?: string }) {
  return (
    <section
      id={id}
      className={cn("relative z-10 flex scroll-mt-20 flex-col gap-8 pb-8 text-cream md:gap-[9vh] md:pb-[9vh] lg:scroll-mt-16 lg:gap-0 lg:pb-0", className)}
    >
      {cards.map((card) => (
        <div key={card.title}>
          <div className="w-full lg:grid lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2">
            <div className="px-[clamp(24px,8vw,64px)] lg:flex lg:items-center lg:px-[30px] lg:py-16">
              <div className="mx-auto w-full max-w-[545px] lg:max-w-[640px] text-center">
                <Eyebrow>{card.eyebrow}</Eyebrow>
                <h2 className="mt-3 font-display text-[28px] leading-[1.2] font-normal text-balance lg:mt-5 lg:text-[clamp(34px,3.5vw,52px)]">
                  {card.title}
                </h2>
                <div className="mt-3 space-y-3 text-[14px] leading-[1.6] text-pretty opacity-85 lg:mt-5 lg:text-[clamp(14px,1.25vw,18px)] lg:leading-[1.65]">
                  {[card.body].flat().map((paragraph) => (
                    <p key={paragraph}>{withBold(paragraph)}</p>
                  ))}
                </div>
                {card.cta && (
                  <Pill href={card.cta.href} tone="outline" className="mt-5 lg:mt-8">
                    {card.cta.label}
                  </Pill>
                )}
              </div>
            </div>
            <div className={cn("mx-auto mt-4 w-full max-w-[555px] lg:relative lg:mt-0 lg:max-w-none", card.photoFirst && "lg:order-first")}>
              {card.slideshow ? (
                <div className="relative aspect-[555/381] overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
                  <Slideshow slots={card.photos} sizes="(min-width: 1024px) 90vw, 100vw" />
                </div>
              ) : card.photos.length > 1 ? (
                <div className="grid grid-cols-4 gap-2 lg:absolute lg:inset-0 lg:grid-rows-4 lg:gap-[11px]">
                  {card.photos.map((photo) => (
                    <div key={photo.label} className="relative aspect-[3/2] overflow-hidden lg:aspect-auto">
                      <Photo slot={photo} sizes="(min-width: 1024px) 22vw, 25vw" className="absolute inset-0 h-full w-full" />
                    </div>
                  ))}
                </div>
              ) : (
                // 555 × 381 matches the grid's shape below desktop.
                <div className="relative aspect-[555/381] overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
                  <Photo slot={card.photos[0]} sizes="(min-width: 1024px) 90vw, 100vw" className="absolute inset-0 h-full w-full" />
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
