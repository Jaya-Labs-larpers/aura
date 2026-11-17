import type { EventGridIcon, EventGridItem } from "@/content/types";
import { Eyebrow } from "@/components/ui/Buttons";
import { type BadgeIcon, IconBadge } from "@/components/ui/IconBadge";
import {
  BookIcon,
  BulbIcon,
  CameraIcon,
  CarIcon,
  ClipboardIcon,
  FlowerIcon,
  MicIcon,
  ScreenIcon,
  SignpostIcon,
  SpeakerIcon,
  UsersIcon,
  WifiIcon,
} from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

/** Service icons as in AURA's corporate events deck, slide "Event services". Shared with `OccasionStrip`. */
export const ICONS: Record<EventGridIcon, BadgeIcon> = {
  wifi: WifiIcon,
  screen: ScreenIcon,
  planner: ClipboardIcon,
  sound: SpeakerIcon,
  karaoke: MicIcon,
  camera: CameraIcon,
  layout: UsersIcon,
  styling: FlowerIcon,
  menus: BookIcon,
  signage: SignpostIcon,
  lighting: BulbIcon,
  valet: CarIcon,
};

interface EventGridProps {
  eyebrow: string;
  title: string;
  text?: string | readonly string[];
  items: readonly EventGridItem[];
}

/**
 * A centred intro over a left-aligned item grid, on the home page's plain
 * jungle ground. Used for the Events page's Event Services grid (12 items,
 * each with a deck icon in the same `IconBadge` the space tags use) and for
 * the Our Story page's four pillars (no icons, text only).
 */
export function EventGrid({ eyebrow, title, text, items }: EventGridProps) {
  return (
    <section className="relative overflow-hidden px-5 py-[clamp(60px,calc(-8.38px+8.9153vw),120px)] text-cream">
      <div className="ground" aria-hidden />
      <div className="relative mx-auto max-w-6xl">
        <Reveal variant="fade" className="mx-auto max-w-2xl text-center">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(28px,calc(19px+1.2vw),40px)] leading-[1.2] font-normal tracking-[0.01em] text-balance">
            {title}
          </h2>
          {text && (
            <p className="mt-3 text-pretty text-[15px] leading-[1.47] text-cream/60">
              {Array.isArray(text)
                ? text.map((line, i) => (
                    <span key={i}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))
                : text}
            </p>
          )}
          <span aria-hidden className="mx-auto mt-7 block h-px w-14 bg-rim" />
        </Reveal>
        <div
          className={
            items.length > 4
              ? "mt-12 grid grid-cols-1 gap-y-4 md:grid-cols-3 md:gap-x-8 md:gap-y-9 lg:grid-cols-4 lg:gap-x-5"
              : "mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
          }
        >
          {items.map((item, i) => {
            const Icon = item.icon && ICONS[item.icon];
            return Icon ? (
              <Reveal
                key={item.title}
                variant="soft"
                delay={i * 60}
                className="flex flex-row items-center gap-3 border-t border-cream/15 pt-5"
              >
                <IconBadge icon={Icon} />
                <p className="line-clamp-2 font-display text-base leading-tight text-cream md:text-lg">
                  {item.title}
                </p>
              </Reveal>
            ) : (
              <Reveal key={item.title} variant="soft" delay={i * 60} className="border-t border-cream/15 pt-5">
                <p className="font-display text-xl leading-[1.3] text-balance text-cream">{item.title}</p>
                <p className="mt-2 text-pretty text-[15px] leading-[1.47] text-cream/60">{item.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
