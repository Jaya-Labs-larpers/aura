import type { Link, TeamMember } from "@/content/types";
import { Eyebrow, Pill } from "@/components/ui/Buttons";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

interface TeamGridProps {
  eyebrow: string;
  title: string;
  members: readonly TeamMember[];
  /** Short "join the team" text + CTA, shown below the last member row. */
  join?: { text: string; cta: Link };
}

/** The Our Story team section: one full-bleed photo/text row per member, sides alternating left/right. */
export function TeamGrid({ eyebrow, title, members, join }: TeamGridProps) {
  const heading = (
    <>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 font-display text-[clamp(28px,calc(19px+1.2vw),40px)] leading-[1.2] font-normal tracking-[0.01em] text-balance">
        {title}
      </h2>
      <span aria-hidden className="mx-auto mt-7 block h-px w-14 bg-rim" />
    </>
  );
  return (
    <section className="relative z-10 bg-ivory py-[clamp(60px,calc(-8.38px+8.9153vw),120px)] text-ink">
      <div className="relative mx-auto max-w-2xl px-5 text-center">
        <Reveal variant="fade">{heading}</Reveal>
      </div>
      <div className="relative mt-16 md:mt-24">
        {members.map((member, i) => {
          const imageLeft = i % 2 === 0;
          return (
            <div key={member.name} className={i > 0 ? "mt-16 border-t border-rim pt-16 md:mt-24 md:pt-24" : undefined}>
              <div
                className={cn(
                  "flex flex-col md:flex-row md:items-stretch",
                  !imageLeft && "md:flex-row-reverse",
                )}
              >
                <div className="aspect-[4/5] w-full shrink-0 overflow-hidden rounded-sm bg-moss shadow-[0_4px_24px_-2px_color-mix(in_srgb,var(--color-ink)_8%,transparent)] ring-1 ring-ink/8 md:aspect-auto md:h-[clamp(420px,34vw,620px)] md:w-[38%]">
                  <Photo slot={member.slot} sizes="(min-width: 768px) 38vw, 100vw" className="h-full w-full" />
                </div>
                <div className="flex w-full items-center justify-center px-6 py-10 md:w-[62%] md:px-12 md:py-16 lg:px-20">
                  <div className="max-w-md text-center">
                    <Eyebrow>{member.role}</Eyebrow>
                    <Reveal
                      as="p"
                      variant="soft"
                      className="mt-4 font-display text-[clamp(26px,calc(20px+1vw),36px)] leading-tight"
                    >
                      {member.name}
                    </Reveal>
                    <p className="mt-6 text-pretty text-[15px] leading-relaxed text-ink/70">{member.text}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {join && (
          <div className="mt-16 border-t border-rim px-5 pt-16 text-center md:mt-24 md:pt-24">
            <Reveal variant="soft">
              <p className="mx-auto max-w-md text-pretty text-[15px] leading-relaxed text-ink/70">{join.text}</p>
              <Pill href={join.cta.href} tone="dark" className="mt-6">
                {join.cta.label}
              </Pill>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
