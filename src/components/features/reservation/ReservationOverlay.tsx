"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { BookingForm } from "@/components/features/reservation/BookingForm";
import { useReservation } from "@/components/features/reservation/ReservationProvider";
import { CloseIcon } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { RESERVATION } from "@/content/reservation";
import { cn } from "@/lib/cn";

/**
 * Full-screen reservation overlay, laid over whatever page is open (the header
 * included). The X closes it with the same fade/rise used to open it, back to
 * that page exactly as it was left — nothing underneath ever unmounts.
 *
 * The image/form split mirrors the contact page's hero+accordion screen: below
 * 1180px the photo is a flexible band (flex-1, floored at a min-height) that
 * yields space to the form instead of claiming a fixed aspect ratio, so the two
 * fit one screen together whenever the form is short enough, and the form's own
 * overflow-y-auto is only a fallback once it isn't. Side-by-side with the photo
 * filling the row's height from 1180px up — past every tablet's width, including
 * iPad Pro 12.9" portrait (1024px), so only genuinely wide screens get the desktop
 * split. A close button stays pinned to the viewport corner (not to the scrolling
 * content) at every size.
 */
export function ReservationOverlay() {
  const { open, hide, triggerRef } = useReservation();
  const lenis = useLenis();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open, lenis]);

  // The button that opened the overlay becomes inert (and loses focus) the moment it opens,
  // so move focus into the dialog; on close, hand it back to that button rather than <body>.
  useEffect(() => {
    if (open) dialogRef.current?.focus();
    else triggerRef.current?.focus();
  }, [open, triggerRef]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) hide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, hide]);

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={RESERVATION.title}
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "fixed inset-0 z-[60] overflow-hidden bg-jungle text-cream transition-[clip-path] duration-700 ease-in-out-quart",
        open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]",
      )}
    >
      {/* Fixed so the pattern stays put while the form scrolls, same as the body's green ground. */}
      <div aria-hidden="true" className="leaf-card -z-10" style={{ position: "fixed" }} />

      {/* Pinned to the viewport corner, not the scroll container below — stays over
          whatever is currently in view as the content scrolls under it. */}
      <button
        type="button"
        onClick={hide}
        aria-label="Close"
        className="fixed top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-cream/50 bg-jungle/40 text-cream backdrop-blur-md transition-colors duration-300 hover:border-cream hover:bg-jungle/70 sm:top-8 sm:right-6 sm:h-12 sm:w-12 md:right-8 lg:right-12"
      >
        <CloseIcon className="h-5 w-5" />
      </button>

      <div className="h-full overflow-hidden">
        <div className="flex h-full flex-col min-[1180px]:grid min-[1180px]:grid-cols-2 min-[1180px]:grid-rows-1">
          <div className="relative min-h-[96px] flex-1 overflow-hidden max-[1179px]:mask-b-from-50% max-[1179px]:mask-b-to-100% max-[1179px]:max-h-[36vh] min-[1180px]:aspect-auto min-[1180px]:h-full">
            <Photo
              slot={RESERVATION.hero}
              sizes="(min-width: 1180px) 50vw, 100vw"
              className="absolute inset-0 h-full w-full object-cover"
              eager
            />
          </div>

          {/* shrink-0 below 1024px: sized by its own content so the photo (flex-1 above)
              yields space to it first. Scrolls natively (Lenis is stopped while open) only
              once the form still outgrows what's left of a short viewport.
              data-lenis-prevent: Lenis still calls preventDefault on wheel/touch while stopped
              (lenis.mjs onVirtualScroll), which would otherwise block this native scroll entirely. */}
          <div
            data-lenis-prevent
            className="relative flex shrink-0 flex-col overflow-y-auto px-4 pt-2 pb-6 sm:px-6 sm:pt-5 sm:pb-8 md:px-10 min-[1180px]:min-h-0 min-[1180px]:px-16 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.25)_transparent]"
          >
            <div className="min-[1180px]:my-auto">
              <h2 className="font-display text-lg leading-tight uppercase sm:text-2xl min-[1180px]:text-4xl">
                {RESERVATION.title}
              </h2>
              <p className="mt-1 max-w-lg truncate text-[12px] opacity-80 sm:overflow-visible sm:text-[15px] sm:whitespace-normal">
                {RESERVATION.text}
              </p>

              <div className="mt-3 sm:mt-7">
                <BookingForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
