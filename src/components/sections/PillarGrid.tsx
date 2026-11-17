import type { EventGridItem } from "@/content/types";
import { Eyebrow } from "@/components/ui/Buttons";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

interface PillarGridProps {
  eyebrow: string;
  title: string;
  items: readonly EventGridItem[];
}

/**
 * Four full-bleed rows, alternating photo/text sides each row. The photo
 * takes the larger share of the row; text sits in the remaining panel.
 * Used for the Our Story page's four pillars.
 */
export function PillarGrid({ eyebrow, title, items }: PillarGridProps) {
  return (
    <section className="relative overflow-hidden py-[clamp(60px,calc(-8.38px+8.9153vw),120px)] text-cream">
      <div className="relative mx-auto max-w-2xl px-5 text-center">
        <Reveal variant="fade">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(28px,calc(19px+1.2vw),40px)] leading-[1.2] font-normal tracking-[0.01em] text-balance">
            {title}
          </h2>
          <span aria-hidden className="mx-auto mt-7 block h-px w-14 bg-rim" />
        </Reveal>
      </div>
      <div className="relative mt-16 flex flex-col lg:mt-28">
        {items.map((item, i) => {
          const reversed = i % 2 === 1;
          return (
            <Reveal
              key={item.title}
              variant="soft"
              className={`flex flex-col lg:flex-row lg:min-h-[85vh] ${reversed ? "lg:flex-row-reverse" : ""}`}
            >
              <div className="group relative aspect-[4/3] overflow-hidden bg-moss lg:aspect-auto lg:w-[62%]">
                <Photo slot={{ label: item.title }} sizes="(min-width: 1024px) 62vw, 100vw" bare className="h-full w-full" />
              </div>
              <div className="flex items-center justify-center px-6 py-12 lg:w-[38%] lg:px-14">
                <div className="max-w-sm">
                  <p className="font-display text-2xl leading-tight text-cream md:text-3xl">{item.title}</p>
                  <p className="mt-4 text-pretty text-[16px] leading-[1.6] text-cream/70">{item.text}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
