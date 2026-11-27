import { Pill } from "@/components/ui/Buttons";
import { Photo } from "@/components/ui/Photo";
import { CONTACT_PAGE } from "@/content/pages";

/**
 * Contact page screen of its own, Zuma's "join the team" section: a big
 * centered heading, a wide team photo, a short line and a paragraph below
 * it, and a centered CTA. Sticky + z-0, like the main page's Location, so
 * the Reserve card + footer (z-10) slide up over it instead of just
 * scrolling past.
 */
export function JoinTeam() {
  const { title, slot, lines, cta } = CONTACT_PAGE.team;
  return (
    <section
      id="careers"
      className="sticky top-0 z-0 flex h-dvh flex-col items-center justify-center overflow-hidden px-6 py-16 text-center text-cream md:px-12"
    >
      <h2 className="font-display text-4xl leading-[1.1] md:text-6xl">{title}</h2>

      <div className="mt-8 w-full max-w-[1200px] md:mt-10">
        <div className="relative aspect-[9/10] w-full overflow-hidden md:aspect-[25/9]">
          <Photo slot={slot} sizes="(min-width: 768px) 1200px, 100vw" className="absolute inset-0 h-full w-full" />
        </div>
      </div>

      <div className="mt-8 max-w-[800px] md:mt-10">
        <p className="font-display text-lg italic text-cream md:text-xl">{lines[0]}</p>
        <p className="mt-3 text-[15px] leading-[1.6] text-cream/70">{lines[1]}</p>
      </div>

      <div className="mt-7">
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
