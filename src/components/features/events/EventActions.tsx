"use client";

import { useLenis } from "lenis/react";
import { Pill, PillButton } from "@/components/ui/Buttons";
import { CONTACT } from "@/content/site";
import { prefersReducedMotion } from "@/lib/scroll";

/** Id of the enquiry form section on the Events page. */
export const ENQUIRE_ID = "enquire";

/**
 * Private Dining's buttons, side by side on every breakpoint, same Pill
 * styling as the main page: Enquire scrolls to the enquiry form (through
 * Lenis when it is running), Brochure opens the PDF (placeholder link for
 * now), Call Now dials the venue. On mobile `flex-1` makes the three share
 * the line evenly instead of overflowing or wrapping; from `sm` up they go
 * back to their natural, unequal widths.
 */
export function EventActions({
  enquire,
  brochure,
  call,
}: {
  enquire: string;
  brochure?: string;
  call?: string;
}) {
  const lenis = useLenis();
  const toForm = () => {
    const target = document.getElementById(ENQUIRE_ID);
    if (!target) return;
    if (lenis) lenis.scrollTo(target);
    else
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
  };
  return (
    <div className="mt-3 flex flex-nowrap justify-center gap-2 sm:mt-6 sm:justify-start sm:gap-3 md:mt-12">
      <PillButton
        onClick={toForm}
        tone="outline"
        className="flex-1 hover:border-forest hover:bg-forest sm:flex-none"
      >
        {enquire}
      </PillButton>
      {brochure && (
        <Pill href="#" tone="dark" className="flex-1 hover:bg-cream hover:text-jungle sm:flex-none">
          {brochure}
        </Pill>
      )}
      {call && (
        <Pill
          href={CONTACT.phoneHref}
          tone="solid"
          className="flex-1 hover:border-bloom hover:bg-bloom hover:text-cream sm:flex-none"
        >
          {call}
        </Pill>
      )}
    </div>
  );
}
