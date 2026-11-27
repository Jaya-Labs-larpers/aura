import { Pill } from "@/components/ui/Buttons";
import { Photo } from "@/components/ui/Photo";
import { CONTACT_PAGE } from "@/content/pages";

/**
 * Contact page screen of its own, Zuma's "join the team" section: a big
 * centered heading, a wide team photo, a short line and a paragraph below
 * it, and a centered CTA. The photo is the only flexible piece (flex-1,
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

      <div className="mt-6 min-h-[160px] w-full max-w-[1200px] flex-1 md:mt-6 md:max-h-[420px]">
        <div className="relative h-full w-full overflow-hidden">
          <Photo slot={slot} sizes="(min-width: 768px) 1200px, 100vw" className="absolute inset-0 h-full w-full" />
        </div>
      </div>

      <div className="mt-6 max-w-[800px] shrink-0">
        <p className="font-display text-base italic text-cream md:text-lg">{lines[0]}</p>
        <p className="mt-2 text-[14px] leading-[1.5] text-cream/70">{lines[1]}</p>
      </div>

      <div className="mt-5 shrink-0">
        <Pill
          href={cta.href}
          tone="white"
          className="h-auto rounded-none px-4 py-[13px] text-xs uppercase tracking-wide hover:border-bloom hover:bg-bloom hover:text-cream"
        >
          {cta.label}
        </Pill>
      </div>
    </section>
  );
}
