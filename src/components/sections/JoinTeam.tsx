import { Pill } from "@/components/ui/Buttons";
import { Reveal, RevealText } from "@/components/ui/Reveal";
import { CONTACT_PAGE } from "@/content/pages";

/**
 * Contact page careers band: shares the last screen with the footer, like
 * `ReserveCard` on the other pages. Forest ground uses `.leaf-card` (not
 * `.ground`, which bakes in the jungle fill) so the forest tone shows.
 */
export function JoinTeam() {
  const { title, cta } = CONTACT_PAGE.team;
  return (
    <section
      id="careers"
      className="relative z-10 shrink-0 overflow-hidden bg-forest px-6 py-16 text-center text-cream md:px-12 md:py-14"
    >
      <div className="leaf-card" />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center">
        <RevealText text={title} className="font-display text-4xl leading-[1.1] md:text-5xl" />
        <Reveal delay={300} className="mt-7">
          <Pill href={cta.href} className="hover:border-bloom hover:bg-bloom hover:text-cream">
            {cta.label}
          </Pill>
        </Reveal>
      </div>
    </section>
  );
}
