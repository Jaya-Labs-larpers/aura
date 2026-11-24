"use client";

import { createContext, useContext, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";

interface ReservationContextValue {
  open: boolean;
  show: () => void;
  hide: () => void;
  /** The element focused right before `show()`, so the overlay can hand focus back on close. */
  triggerRef: RefObject<HTMLElement | null>;
}

const ReservationContext = createContext<ReservationContextValue | null>(null);

/** Holds whether the reservation overlay is open, for any Reserve CTA on the page to trigger. */
export function ReservationProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);
  const value = useMemo(
    () => ({
      open,
      show: () => {
        triggerRef.current = document.activeElement as HTMLElement | null;
        setOpen(true);
      },
      hide: () => setOpen(false),
      triggerRef,
    }),
    [open],
  );
  return <ReservationContext.Provider value={value}>{children}</ReservationContext.Provider>;
}

export function useReservation() {
  const ctx = useContext(ReservationContext);
  if (!ctx) throw new Error("useReservation must be used within <ReservationProvider>");
  return ctx;
}
