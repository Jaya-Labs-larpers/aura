import type { Link as LinkType, MediaCardSlot } from "@/content/types";
import { TextLink } from "@/components/ui/Buttons";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

interface FarmFloatProps {
  id: string;
  title: string;
  body: string[];
  cta: LinkType;
  slots: MediaCardSlot[];
}

/** Desktop zig-zag lift per slot, in source order; mobile stays flat. */
const LIFT = ["md:-translate-y-8", "md:translate-y-10", "md:-translate-y-4", "md:translate-y-14"];

/**
 * Farm to Table: a statement over the jungle leaf ground (`.ground`, same
 * pattern as `OccasionStrip`), with the four slots floating above it —
 * no card, no crop — staggered into a zig-zag instead of sitting in a row.
 */
export function FarmFloat({ id, title, body, cta, slots }: FarmFloatProps) {
  return (
    <section id={id} className="relative overflow-hidden py-[clamp(60px,calc(-8.38px+8.9153vw),120px)] text-cream">
      <div className="ground" aria-hidden />
      <Reveal variant="fade" className="relative mx-auto max-w-2xl px-5 text-center">
        <h2 className="font-display text-[clamp(28px,calc(19px+1.2vw),40px)] leading-[1.2] font-normal tracking-[0.01em] text-balance">
          {title}
        </h2>
        {body.map((paragraph, i) => (
          <p key={i} className={cn("text-pretty text-[15px] leading-[1.47]", i === 0 ? "mt-4 text-cream/80" : "mt-2 text-cream/60")}>
            {paragraph}
          </p>
        ))}
        <span aria-hidden className="mx-auto mt-7 block h-px w-14 bg-rim" />
        <TextLink href={cta.href} className="mt-6 inline-block">
          {cta.label}
        </TextLink>
      </Reveal>

      <div className="relative mx-auto mt-16 grid max-w-[1440px] grid-cols-2 gap-x-3 gap-y-10 px-4 md:mt-28 md:grid-cols-4 md:items-center md:gap-x-5 md:px-8">
        {slots.map((slot, i) => (
          <Reveal
            key={slot.photo ?? slot.label}
            variant="up"
            delay={i * 90}
            className={cn("aspect-[3/4]", LIFT[i % LIFT.length])}
          >
            <Photo
              slot={slot}
              sizes="(min-width: 768px) 24vw, 47vw"
              fit="contain"
              bare
              className="h-full w-full drop-shadow-[0_18px_34px_rgba(0,0,0,0.4)]"
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
