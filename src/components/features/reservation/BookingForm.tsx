"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { DatePicker } from "@/components/features/forms/DatePicker";
import { Field, FieldError, INPUT, fakeSubmit } from "@/components/features/forms/Field";
import { OptionPicker } from "@/components/features/forms/OptionPicker";
import { PhoneField } from "@/components/features/forms/PhoneField";
import { ClockIcon } from "@/components/ui/Icons";
import { DEFAULT_COUNTRY } from "@/content/countries";
import { RESERVATION } from "@/content/reservation";
import { CONTACT } from "@/content/site";
import { addDays, displayDate, phnomPenhNow, toMinutes } from "@/lib/dates";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/scroll";

// Boxed variant for the booking-detail fields (space/date/time/guests), next to
// the shared underline-style INPUT used for the contact fields — the two field
// treatments the Céla Vi VIP-table form mixes on a single narrow column.
const FIELD_BOX =
  "w-full rounded-lg border border-cream/15 bg-cream/[0.06] px-3 py-1.5 sm:py-2 text-[14px] text-cream placeholder:text-cream/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors focus:border-cream/70 focus:bg-cream/[0.1] focus:outline-none focus:ring-0 [color-scheme:dark]";

// Time shares an icon-left treatment on top of FIELD_BOX; OptionPicker
// supplies its own chevron on the right.
const FIELD_BOX_ICON = cn(FIELD_BOX, "pl-9");

// Side-by-side segmented toggle for the venue choice (Indoor / Outdoor) — a pair
// of buttons in one row instead of a dropdown, to save vertical space.
const TOGGLE_BTN =
  "flex h-full w-full items-center justify-center rounded-lg border px-3 py-1.5 sm:py-2 text-[14px] font-medium transition-colors";

// Small pill radios (Mobile / WhatsApp / Telegram): the Events form's contact-method pills at this form's scale.
const PILL =
  "inline-flex h-8 cursor-pointer items-center rounded-full border border-cream/30 px-3.5 text-[12px] font-medium tracking-wide transition-colors duration-500 ease-out-expo hover:border-cream has-checked:border-cream has-checked:bg-cream has-checked:text-jungle has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-cream";

// Grows with its content instead of scrolling; a thin cream scrollbar past the cap so
// the native one never shows up against the dark card.
const TEXTAREA = cn(
  INPUT,
  "max-h-24 resize-none [field-sizing:content] [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.3)_transparent]",
);

const TIMES = [
  "11:30", "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
  "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00",
];

const label = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

// Phnom Penh's clock, refreshed every 30s. The server snapshot is empty so the
// static HTML never bakes in the build date, and a guest abroad still sees
// AURA's local time rather than their own device clock's.
const subscribeClock = (onChange: () => void) => {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
};
const clockSnapshot = () => {
  const { iso, minutes } = phnomPenhNow();
  return `${iso} ${minutes}`;
};

interface Summary {
  space: string;
  date: string;
  time: string;
  guests: string;
  name: string;
  email: string;
}

export function BookingForm() {
  const clock = useSyncExternalStore(subscribeClock, clockSnapshot, () => "");
  const [today = "", nowMinutes = "0"] = clock.split(" ");
  const [date, setDate] = useState("");
  const [space, setSpace] = useState<string>(RESERVATION.spaces[0].value);
  const [time, setTime] = useState("");
  const timeRef = useRef<HTMLButtonElement>(null);
  const [contact, setContact] = useState("");
  const [countryIso2, setCountryIso2] = useState(DEFAULT_COUNTRY.iso2);
  const [hasPhone, setHasPhone] = useState(false);
  const [hasEmail, setHasEmail] = useState(false);
  const [fillOrder, setFillOrder] = useState<("Email" | "Phone")[]>([]);
  const phoneContactMethods = RESERVATION.contactMethods.filter((method) => method !== "Email");
  const pillOrder = [...fillOrder, "Email", "Phone"].filter((key, i, all) => all.indexOf(key) === i);

  const onPhoneChange = (digits: string) => {
    const has = digits.length > 0;
    setHasPhone(has);
    setFillOrder((prev) => (has ? (prev.includes("Phone") ? prev : [...prev, "Phone"]) : prev.filter((key) => key !== "Phone")));
    if (!digits && contact !== "Email") setContact("");
  };
  const onEmailChange = (value: string) => {
    const has = value.length > 0;
    setHasEmail(has);
    setFillOrder((prev) => (has ? (prev.includes("Email") ? prev : [...prev, "Email"]) : prev.filter((key) => key !== "Email")));
    if (!value && contact === "Email") setContact("");
  };
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const clearError = (name: string) =>
    setErrors((prev) => (prev[name] ? { ...prev, [name]: "" } : prev));
  // Only suppresses the native bubble here — reportValidity() fires "invalid" for every
  // invalid field in one synchronous native pass, and reading event.currentTarget back out
  // of that loop is unreliable, so the messages are read from the DOM in onSubmit instead.
  const suppressNativeBubble = (event: FormEvent<HTMLInputElement>) => event.preventDefault();

  // Once today's last slot has passed, today is no longer offerable — the
  // picker's floor moves to tomorrow so it's blocked there too.
  const todayHasSlots = !clock || TIMES.some((time) => toMinutes(time) > Number(nowMinutes));
  const minDate = todayHasSlots ? today : addDays(today, 1);
  const selectedDate = date || minDate;

  const times = useMemo(() => {
    if (!clock || selectedDate !== today) return TIMES;
    return TIMES.filter((time) => toMinutes(time) > Number(nowMinutes));
  }, [clock, selectedDate, today, nowMinutes]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!time) {
      timeRef.current?.focus();
      return;
    }
    if (!form.reportValidity()) {
      const invalidFields = form.querySelectorAll<HTMLInputElement>(":invalid:not([type=hidden])");
      setErrors(Object.fromEntries(Array.from(invalidFields, (field) => [field.name, field.validationMessage])));
      invalidFields[0]?.focus();
      return;
    }
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "");
    const next: Summary = {
      space: RESERVATION.spaces.find((option) => option.value === read("space"))?.label ?? read("space"),
      date: displayDate(read("date")),
      time: label(read("time")),
      guests: read("guests"),
      name: read("name"),
      email: read("email"),
    };
    setLoading(true);
    fakeSubmit(() => {
      setLoading(false);
      setSummary(next);
      form.reset();
      setDate("");
      setSpace(RESERVATION.spaces[0].value);
      setTime("");
      setContact("");
      setCountryIso2(DEFAULT_COUNTRY.iso2);
      setHasPhone(false);
      setHasEmail(false);
      setFillOrder([]);
      setErrors({});
    });
  };

  if (summary) return <Confirmation summary={summary} onReset={() => setSummary(null)} />;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 sm:space-y-6">
      <Field label={RESERVATION.spaceLabel}>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          {RESERVATION.spaces.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={space === option.value}
              onClick={() => setSpace(option.value)}
              className={cn(
                TOGGLE_BTN,
                space === option.value
                  ? "border-leaf bg-leaf text-cream"
                  : "border-current/25 bg-transparent hover:border-forest hover:bg-forest hover:text-cream",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
        <input type="hidden" name="space" value={space} />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Date">
          <div className="mt-1">
            <DatePicker name="date" value={selectedDate} today={minDate} onChange={setDate} variant="dark" className={FIELD_BOX} />
          </div>
        </Field>

        <Field label="Time">
          <div className="relative mt-1">
            <ClockIcon className="pointer-events-none absolute top-1/2 left-3 z-10 h-4 w-4 -translate-y-1/2 opacity-60" />
            <OptionPicker
              ref={timeRef}
              name="time"
              options={times.map((slot) => ({ value: slot, label: label(slot) }))}
              value={time}
              onChange={setTime}
              ariaLabel="Choose a time"
              variant="dark"
              className={FIELD_BOX_ICON}
            />
          </div>
        </Field>
      </div>

      <div className="grid grid-cols-[1fr_auto] gap-3">
        <Field label="Full name">
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            placeholder="Your name"
            aria-invalid={!!errors.name}
            onInput={() => clearError("name")}
            onInvalid={suppressNativeBubble}
            className={INPUT}
          />
          <FieldError>{errors.name}</FieldError>
        </Field>
        <Field label="Guests">
          <input
            type="number"
            name="guests"
            min={1}
            max={120}
            required
            placeholder="2"
            aria-invalid={!!errors.guests}
            onInput={() => clearError("guests")}
            onInvalid={suppressNativeBubble}
            className={cn(INPUT, "w-16")}
          />
          <FieldError>{errors.guests}</FieldError>
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label={contact && contact !== "Email" ? "Phone" : "Phone (optional)"}>
          <PhoneField
            countryIso2={countryIso2}
            onCountryChange={setCountryIso2}
            required={!!contact && contact !== "Email"}
            invalid={!!errors.phone}
            onChange={(digits) => {
              clearError("phone");
              onPhoneChange(digits);
            }}
            onInvalid={suppressNativeBubble}
          />
          <FieldError>{errors.phone}</FieldError>
        </Field>
        <Field label="Email">
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            onChange={(event) => {
              clearError("email");
              onEmailChange(event.target.value);
            }}
            onInvalid={suppressNativeBubble}
            className={INPUT}
          />
          <FieldError>{errors.email}</FieldError>
        </Field>
      </div>

      <div>
        <fieldset>
          <legend className="text-[11px] font-medium tracking-[0.2em] uppercase opacity-60">Reach me on</legend>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {pillOrder.map((key) =>
              key === "Email" ? (
                <div
                  key="Email"
                  className={cn(
                    "grid transition-all duration-500 ease-out-expo",
                    hasEmail ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <label className={cn(PILL, "shrink-0")}>
                      <input
                        type="radio"
                        name="contactMethod"
                        value="Email"
                        checked={contact === "Email"}
                        onChange={() => setContact("Email")}
                        className="sr-only"
                      />
                      Email
                    </label>
                  </div>
                </div>
              ) : (
                <div
                  key="Phone"
                  className={cn(
                    "grid transition-all duration-500 ease-out-expo",
                    hasPhone ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0",
                  )}
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    {phoneContactMethods.map((method) => (
                      <label key={method} className={cn(PILL, "shrink-0")}>
                        <input
                          type="radio"
                          name="contactMethod"
                          value={method}
                          checked={contact === method}
                          onChange={() => setContact(method)}
                          className="sr-only"
                        />
                        {method}
                      </label>
                    ))}
                  </div>
                </div>
              ),
            )}
          </div>
        </fieldset>
      </div>

      <Field label={RESERVATION.notes.label}>
        <textarea name="notes" rows={2} placeholder={RESERVATION.notes.placeholder} className={TEXTAREA} />
      </Field>

      <ReserveSubmit loading={loading} />
    </form>
  );
}

// Fixed-height pill rather than the shared full-hugging SubmitButton —
// the Céla Vi form's submit sits right-aligned, not full width.
function ReserveSubmit({ loading }: { loading: boolean }) {
  return (
    <div className="flex justify-end">
      <button
        type="submit"
        disabled={loading}
        className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-cream bg-cream px-7 text-[13px] font-medium text-jungle transition-colors duration-500 ease-out-expo hover:border-bloom hover:bg-bloom hover:text-cream disabled:cursor-wait disabled:opacity-70 sm:h-11"
      >
        {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />}
        {loading ? RESERVATION.sending : RESERVATION.submit}
      </button>
    </div>
  );
}

/**
 * Takes the form's place once a request is sent: what was asked for, where the
 * confirmation goes, what happens next. Frontend only: the email line is copy
 * until a booking backend exists.
 */
function Confirmation({ summary, onReset }: { summary: Summary; onReset: () => void }) {
  const { confirmation } = RESERVATION;
  const reducedMotion = prefersReducedMotion();
  const [visible, setVisible] = useState(reducedMotion);
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
    if (reducedMotion) return;
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, [reducedMotion]);

  const rows: [string, string][] = [
    ["Booking ID", "AURA-01"],
    ["Area", summary.space],
    ["Date", summary.date],
    ["Time", summary.time],
    ["Guests", summary.guests],
    ["Name", summary.name],
    ["Email", summary.email],
  ];

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        !reducedMotion && "transition-[opacity,transform] duration-700 ease-out-expo",
        visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
      )}
    >
      <h3 ref={headingRef} tabIndex={-1} className="font-display text-xl leading-tight outline-none sm:text-2xl">
        {confirmation.title}
      </h3>

      <dl className="mt-4 divide-y divide-cream/10 rounded-xl border border-cream/15 bg-cream/[0.06] px-4 text-[14px]">
        {rows.map(([term, value]) => (
          <div key={term} className="flex justify-between gap-4 py-2">
            <dt className="opacity-60">{term}</dt>
            <dd className="text-right">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-[14px] opacity-85">{confirmation.note}</p>
      <p className="mt-1 text-[14px] opacity-70">
        {confirmation.contactNote}{" "}
        <a href={CONTACT.phoneHref} className="underline underline-offset-4 hover:opacity-100">
          {CONTACT.phone}
        </a>
      </p>

      <button
        type="button"
        onClick={onReset}
        className="mt-5 inline-flex h-10 items-center rounded-full border border-cream/50 px-6 text-[13px] font-medium transition-colors duration-500 ease-out-expo hover:border-cream hover:bg-cream hover:text-jungle"
      >
        {confirmation.again}
      </button>
    </div>
  );
}
