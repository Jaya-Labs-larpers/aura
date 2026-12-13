"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Channel = "Email" | "Phone";

/**
 * State behind the contact-method pills: which channels the guest has started
 * (any digit in phone — email's pills show from the start, since every form
 * using this hook requires email), and the chosen method. Emptying a channel
 * clears a method that relied on it.
 */
export function useContactMethod() {
  const [method, setMethodState] = useState("");
  const [hasPhone, setHasPhone] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const ref = useRef<HTMLFieldSetElement>(null);

  const onPhoneChange = (digits: string) => {
    const has = digits.length > 0;
    setHasPhone(has);
    if (!has && method !== "Email") setMethodState("");
  };
  const onEmailChange = (value: string) => {
    const has = value.trim().length > 0;
    if (!has && method === "Email") setMethodState("");
  };
  // Email/phone typed before hydration, or restored by the browser on Back,
  // never fired onChange — read them once on mount so the pills still show.
  useEffect(() => {
    const fields = ref.current?.form?.elements;
    const email = fields?.namedItem("email");
    const phone = fields?.namedItem("phone");
    if (email instanceof HTMLInputElement && email.value) onEmailChange(email.value);
    if (phone instanceof HTMLInputElement && phone.value) onPhoneChange(phone.value.replace(/\D/g, ""));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount-only sync
  }, []);

  const setMethod = (value: string) => {
    setMethodState(value);
    setInvalid(false);
  };
  /** Submit guard: while no method is chosen, flags the pills, focuses them and returns false. */
  const ensureChosen = () => {
    if (method) return true;
    setInvalid(true);
    ref.current?.focus();
    return false;
  };
  const reset = () => {
    setMethodState("");
    setHasPhone(false);
    setInvalid(false);
  };

  return {
    method,
    setMethod,
    phoneRequired: method !== "" && method !== "Email",
    hasPhone,
    invalid,
    ref,
    onPhoneChange,
    onEmailChange,
    ensureChosen,
    reset,
  };
}

/**
 * The phone field's label. " (optional)" only hides once a phone method makes
 * the number required, so the label never rewraps and nothing below it moves.
 */
export function PhoneLabel({ text, required }: { text: string; required: boolean }) {
  return (
    <>
      {text}
      <span className={cn(required && "invisible")}> (optional)</span>
    </>
  );
}

/**
 * Pill radios for how the guest wants to be reached. The legend always shows and
 * the row's height is always reserved, so nothing below moves when pills appear;
 * Email's pills are shown from the start (every form using this requires email),
 * Phone's widen in once the guest starts a phone number, so pills already shown
 * never move.
 */
export function ContactMethodPills({
  state,
  legend,
  methods,
  pillClassName,
  gapClassName = "gap-1.5",
  className,
}: {
  state: ReturnType<typeof useContactMethod>;
  legend: string;
  methods: readonly string[];
  pillClassName: string;
  gapClassName?: string;
  className?: string;
}) {
  const { method, setMethod, hasPhone, invalid, ref } = state;
  const shown: Record<Channel, boolean> = { Email: true, Phone: hasPhone };
  const order: Channel[] = ["Email", "Phone"];
  const pills: Record<Channel, readonly string[]> = {
    Email: methods.filter((value) => value === "Email"),
    Phone: methods.filter((value) => value !== "Email"),
  };

  return (
    <fieldset ref={ref} tabIndex={-1} data-invalid={invalid || undefined} className={cn("outline-none", className)}>
      <legend className="text-[11px] font-medium tracking-[0.2em] uppercase opacity-60">{legend}</legend>
      {/* An invisible copy of every pill shares the live row's cell, so the row
          is always sized for all pills shown together and never resizes. Where
          they don't fit on one line, both wrap by channel group alike. */}
      <div className="mt-2 grid">
        <div aria-hidden className={cn("invisible col-start-1 row-start-1 flex flex-wrap", gapClassName)}>
          {(["Email", "Phone"] as const).map((channel) => (
            <div key={channel} className={cn("flex", gapClassName)}>
              {pills[channel].map((value) => (
                <span key={value} className={cn(pillClassName, "shrink-0")}>
                  {value}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className={cn("col-start-1 row-start-1 flex flex-wrap items-center", gapClassName)}>
          {order.map((channel) => (
            <div
              key={channel}
              inert={!shown[channel]}
              className={cn(
                "grid transition-all duration-500 ease-out-expo",
                shown[channel] ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0",
              )}
            >
              {/* Clip (not hidden) plus a margin, so a pill's focus ring isn't cut off. */}
              <div className={cn("flex min-w-0 items-center overflow-clip [overflow-clip-margin:6px]", gapClassName)}>
                {pills[channel].map((value) => (
                  <label key={value} className={cn(pillClassName, "shrink-0 [[data-invalid]_&]:border-bloom")}>
                    <input
                      type="radio"
                      name="contactMethod"
                      value={value}
                      checked={method === value}
                      onChange={() => setMethod(value)}
                      className="sr-only"
                    />
                    {value}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </fieldset>
  );
}
