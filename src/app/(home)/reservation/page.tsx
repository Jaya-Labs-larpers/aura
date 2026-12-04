import type { Metadata } from "next";
import { BookingForm } from "@/components/features/reservation/BookingForm";
import { Photo } from "@/components/ui/Photo";
import { RESERVATION } from "@/content/reservation";

export const metadata: Metadata = {
  title: RESERVATION.title,
};

/**
 * Standalone fallback for direct visits to /reservation — bookmarks, search
 * results, shared links, or JavaScript off. Same copy and form as the
 * overlay (`<ReservationOverlay>`), which is what Reserve buttons open when
 * JavaScript is on; this page never replaces that.
 */
export default function ReservationPage() {
  return (
    <div className="bg-jungle text-cream">
      <div aria-hidden="true" className="leaf-card -z-10" style={{ position: "fixed" }} />
      <div className="grid min-h-[calc(100svh-5rem)] grid-rows-[auto_1fr] pt-20 lg:grid-cols-2 lg:grid-rows-1 lg:pt-24">
        <div className="relative aspect-[16/10] overflow-hidden max-lg:mask-b-from-50% max-lg:mask-b-to-100% lg:aspect-auto lg:h-full">
          <Photo slot={RESERVATION.hero} sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
        </div>

        <div className="relative flex flex-col px-4 py-6 sm:px-6 md:px-10 lg:px-16">
          <div className="lg:my-auto">
            <p className="text-[11px] font-medium tracking-[0.28em] uppercase opacity-70">{RESERVATION.eyebrow}</p>
            <h1 className="mt-1 font-display text-2xl leading-[1.05] font-normal tracking-[0.01em] text-shadow-md text-shadow-jungle/30 sm:text-3xl lg:text-4xl">{RESERVATION.title}</h1>
            <p className="mt-2 max-w-lg text-[14px] opacity-80 sm:text-[15px]">{RESERVATION.text}</p>

            <div className="mt-4 sm:mt-7">
              <BookingForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
