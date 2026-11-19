import type { TeamMember } from "@/content/types";
import { Eyebrow } from "@/components/ui/Buttons";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

interface TeamGridProps {
  eyebrow: string;
  title: string;
  members: readonly TeamMember[];
}

/** The Our Story team section: the chef and the general manager, one photo and a short paragraph each. */
export function TeamGrid({ eyebrow, title, members }: TeamGridProps) {
  return (
    <section className="relative z-10 bg-ivory py-[clamp(60px,calc(-8.38px+8.9153vw),120px)] text-ink">
      <div className="relative mx-auto max-w-2xl px-5 text-center">
        <Reveal variant="fade">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(28px,calc(19px+1.2vw),40px)] leading-[1.2] font-normal tracking-[0.01em] text-balance">
            {title}
          </h2>
          <span aria-hidden className="mx-auto mt-7 block h-px w-14 bg-rim" />
        </Reveal>
      </div>
      <div className="relative mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-12 px-6 md:mt-24 md:grid-cols-2 md:gap-16 md:px-12">
        {members.map((member, i) => (
          <Reveal key={member.name} variant="soft" delay={i * 80}>
            <div className="aspect-[4/5] overflow-hidden bg-moss">
              <Photo
                slot={member.slot}
                sizes="(min-width: 768px) 38vw, 90vw"
                className="h-full w-full"
              />
            </div>
            <Eyebrow className="mt-6">{member.role}</Eyebrow>
            <p className="mt-2 font-display text-2xl leading-tight md:text-3xl">{member.name}</p>
            <p className="mt-4 text-pretty text-[15px] leading-relaxed text-ink/70">{member.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
