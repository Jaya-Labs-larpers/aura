"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/scroll";

/**
 * Takes a form's place once an enquiry is sent: what was asked for, and how
 * AURA will follow up. Frontend only — no request is made, see `fakeSubmit`.
 */
export function EnquiryConfirmation({
  rows,
  heading,
  nextStep,
  again,
  onReset,
  variant = "light",
}: {
  rows: [string, string][];
  heading: string;
  nextStep: string;
  again: string;
  onReset: () => void;
  /** "light" for the glaze ground (default); "dark" for a green card or page. */
  variant?: "light" | "dark";
}) {
  const dark = variant === "dark";
  const reducedMotion = prefersReducedMotion();
  const [visible, setVisible] = useState(reducedMotion);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
    if (reducedMotion) return;
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, [reducedMotion]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "mt-6 flex flex-col items-center text-center sm:mt-8",
        !reducedMotion && "transition-[opacity,transform] duration-700 ease-out-expo",
        visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
      )}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-bloom/10 ring-1 ring-bloom/20">
        <CheckIcon className="h-6 w-6 text-bloom" />
      </span>
      <h3 ref={headingRef} tabIndex={-1} className="mt-5 font-display text-2xl leading-tight outline-none md:text-3xl">
        {heading}
      </h3>

      <dl
        className={cn(
          "mt-7 w-full max-w-md rounded-2xl border px-5 text-[14px]",
          dark ? "divide-y divide-cream/15 border-cream/15 bg-cream/[0.06]" : "divide-y divide-ink/10 border-ink/12 bg-ink/[0.04] shadow-[0_1px_2px_rgba(16,35,30,0.04)]",
        )}
      >
        {rows.map(([term, value]) => (
          <div key={term} className="flex justify-between gap-4 py-3">
            <dt className="opacity-60">{term}</dt>
            <dd className="text-right font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 max-w-md text-[14px] opacity-80">{nextStep}</p>

      <button
        type="button"
        onClick={onReset}
        className={cn(
          "mt-6 inline-flex h-11 items-center rounded-full border px-6 text-[13px] font-medium transition-colors duration-500 ease-out-expo hover:border-bloom hover:bg-bloom hover:text-cream",
          dark ? "border-cream" : "border-ink",
        )}
      >
        {again}
      </button>
    </div>
  );
}
