import { Pill } from "@/components/ui/Buttons";
import { CONTACT_PAGE } from "@/content/pages";

/**
 * Contact page careers band: shares the last screen with the footer, like
 * `ReserveCard` on the other pages. Forest ground uses `.leaf-card` (not
 * `.ground`, which bakes in the jungle fill) so the forest tone shows.
 */
export function JoinTeam() {
  const { title, lines, cta } = CONTACT_PAGE.team;
  return (
    <section
      id="careers"
      className="relative z-10 shrink-0 overflow-hidden bg-forest px-6 py-16 text-center text-cream md:px-12 md:py-14"
    >
      <div className="leaf-card" />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center">
        <h2 className="font-display text-4xl leading-[1.1] md:text-5xl">{title}</h2>
        <div className="mt-4 flex flex-col gap-2 text-[15px] leading-[22px] text-cream/60">
          {lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <Pill href={cta.href} className="mt-7 hover:border-bloom hover:bg-bloom hover:text-cream">
          {cta.label}
        </Pill>
      </div>
    </section>
  );
}
