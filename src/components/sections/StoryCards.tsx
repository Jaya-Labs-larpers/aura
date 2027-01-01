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
 */
export function StoryCards({ id, cards, className }: { id?: string; cards: StoryCard[]; className?: string }) {
  return (
    <section
      id={id}
      className={cn("relative z-10 flex scroll-mt-20 flex-col gap-8 pb-8 text-cream md:gap-[9vh] md:pb-[9vh]", className)}
    >
      {cards.map((card) => (
        <div key={card.title} className="lg:px-6">
          <div className="w-full lg:mx-auto lg:grid lg:max-w-[1360px] lg:grid-cols-2 lg:items-center lg:gap-10">
            <div className="px-[clamp(24px,8vw,64px)] lg:px-0">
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
            <div className={cn("mx-auto mt-4 w-full max-w-[555px] lg:mt-0 lg:max-w-[660px]", card.photoFirst && "lg:order-first")}>
              {card.slideshow ? (
                <div className="relative aspect-[555/381] overflow-hidden">
                  <Slideshow slots={card.photos} sizes="(min-width: 1024px) 660px, 100vw" />
                </div>
              ) : card.photos.length > 1 ? (
                <div className="grid grid-cols-4 gap-2 lg:gap-[11px]">
                  {card.photos.map((photo) => (
                    <div key={photo.label} className="relative aspect-[3/2] overflow-hidden">
                      <Photo slot={photo} sizes="(min-width: 1024px) 157px, 25vw" className="absolute inset-0 h-full w-full" />
                    </div>
                  ))}
                </div>
              ) : (
                // 555 × 381 matches the grid's shape on desktop.
                <div className="relative aspect-[555/381] overflow-hidden">
                  <Photo slot={card.photos[0]} sizes="(min-width: 1024px) 660px, 100vw" className="absolute inset-0 h-full w-full" />
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
