"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

interface MobileMenuContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const MobileMenuContext = createContext<MobileMenuContextValue | null>(null);

/** Holds whether Header's full-screen mobile menu is open, so the page behind it can go inert. */
export function MobileMenuProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const value = useMemo(() => ({ open, setOpen }), [open]);
  return <MobileMenuContext.Provider value={value}>{children}</MobileMenuContext.Provider>;
}

export function useMobileMenu() {
  const ctx = useContext(MobileMenuContext);
  if (!ctx) throw new Error("useMobileMenu must be used within <MobileMenuProvider>");
  return ctx;
}

/** Makes `main` unreachable by keyboard/AT while the mobile menu is open, same as ReservationInert. */
export function MobileMenuInert({ children }: { children: ReactNode }) {
  const { open } = useMobileMenu();
  return <div inert={open}>{children}</div>;
}
