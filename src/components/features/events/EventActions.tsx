"use client";

import { useLenis } from "lenis/react";
import { Pill, PillButton, TextLink } from "@/components/ui/Buttons";
import { CONTACT } from "@/content/site";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/scroll";

/** Id of the enquiry form section on the Events page. */
export const ENQUIRE_ID = "enquire";

/**
 * Private Dining's CTAs, weighted by priority rather than treated as three
 * equal pills: Enquire (scrolls to the enquiry form, through Lenis when it's
 * running) is the solid primary action, Call Now a secondary outline pill,
 * and Brochure (PDF, placeholder link for now) a plain text link — the same
 * demoted treatment used elsewhere on the site (Bands, FarmFloat, MediaCard).
 * On mobile Enquire and Call split one row (Enquire first, or full width
 * alone) and Brochure sits underneath, to keep the block short enough for
 * the first screen. From `sm` up everything sits in one row.
 */
export function EventActions({
  enquire,
  brochure,
  call,
  className,
}: {
  enquire: string;
  brochure?: string;
  call?: string;
  className?: string;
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
    <div className={cn("mt-4 flex flex-col gap-4 sm:mt-6 sm:flex-row sm:items-center md:mt-8", className)}>
      <div className="flex gap-3 sm:gap-4">
        <PillButton onClick={toForm} tone="solid" className="flex-1 justify-center px-6 sm:flex-none">
          {enquire}
        </PillButton>
        {call && (
          <Pill href={CONTACT.phoneHref} tone="outline" className="flex-1 justify-center px-6 sm:flex-none">
            {call}
          </Pill>
        )}
      </div>
      {brochure && <TextLink href="#" className="self-start sm:self-auto">{brochure}</TextLink>}
    </div>
  );
}
