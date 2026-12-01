import { Pill } from "@/components/ui/Buttons";
import { Photo } from "@/components/ui/Photo";
import { CONTACT_PAGE } from "@/content/pages";

/**
 * Contact page screen of its own, Zuma's "join the team" section: a big
 * centered heading, a short paragraph, a centered CTA, and a wide team
 * photo. The photo is the only flexible piece (flex-1,
 * capped height) so the whole block always fits inside one h-dvh screen,
 * shrinking the crop instead of clipping the heading or CTA on short
 * viewports. Sticky + z-0, like the main page's Location, so the Reserve
 * card + footer (z-10) slide up over it instead of just scrolling past.
 */
export function JoinTeam() {
  const { title, slot, lines, cta } = CONTACT_PAGE.team;
  return (
    <section
      id="careers"
      className="sticky top-0 z-0 flex h-dvh flex-col items-center justify-center overflow-hidden px-6 py-8 text-center text-cream md:px-12 md:py-8"
    >
      <h2 className="shrink-0 font-display text-3xl leading-[1.1] md:text-5xl">{title}</h2>

      <div className="mt-6 max-w-[640px] shrink-0">
        <p className="text-[14px] leading-[1.5] text-cream/70">{lines[0]}</p>
      </div>

      <div className="mt-8 shrink-0">
        <Pill href={cta.href} tone="white">
          {cta.label}
        </Pill>
      </div>

      <div className="mt-8 min-h-[140px] w-full max-w-[1200px] flex-1 max-h-[300px] md:mt-8 md:max-h-[380px]">
        <div className="relative h-full w-full overflow-hidden">
          <Photo slot={slot} sizes="(min-width: 768px) 1200px, 100vw" className="absolute inset-0 h-full w-full" />
        </div>
      </div>
    </section>
  );
}
