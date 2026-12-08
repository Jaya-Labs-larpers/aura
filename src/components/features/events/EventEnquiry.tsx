"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { ENQUIRE_ID } from "@/components/features/events/EventActions";
import { ContactMethodPills, PhoneLabel, useContactMethod } from "@/components/features/forms/ContactMethodPills";
import { DatePicker, type DatePickerHandle } from "@/components/features/forms/DatePicker";
import { EnquiryConfirmation } from "@/components/features/forms/EnquiryConfirmation";
import { CONTROL, Field, SubmitButton, fakeSubmit } from "@/components/features/forms/Field";
import { GuestStepper } from "@/components/features/forms/GuestStepper";
import { OptionPicker } from "@/components/features/forms/OptionPicker";
import { PhoneField } from "@/components/features/forms/PhoneField";
import { Eyebrow } from "@/components/ui/Buttons";
import { LeafTone, PlateLeaf } from "@/components/ui/LeafMotif";
import { RevealText } from "@/components/ui/Reveal";
import { DEFAULT_COUNTRY } from "@/content/countries";
import { CONTACT } from "@/content/site";
import { buildTimeSlots, displayDate, noop, todaySnapshot } from "@/lib/dates";
import { cn } from "@/lib/cn";

// Pill radios for "Contact via" — same shape, animation and fill-order logic
// as the reservation form's "Reach me on" pills, recolored for this page's
// light (glaze) background.
const PILL =
  "inline-flex h-7 cursor-pointer items-center rounded-full border border-ink/25 px-2.5 text-[11px] font-medium tracking-wide text-ink transition-colors duration-500 ease-out-expo hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-glaze has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-ink";

interface TimeSlots {
  from: string;
  to: string;
  stepMinutes: number;
}

interface EnquiryDone {
  heading: string;
  nextStep: string;
  summaryLabels: { date: string; time: string; guests: string; type: string };
  again: string;
}

interface EventEnquiryProps {
  eyebrow: string;
  title: string;
  columns: { details: string; yours: string; message: string };
  guestsLabel: string;
  contactViaLabel: string;
  contactLead: string;
  typePlaceholder: string;
  contactMethods: readonly string[];
  defaultGuests: number;
  timeSlots: TimeSlots;
  message: string;
  submit: string;
  sending: string;
  done: EnquiryDone;
}

interface EnquirySummary {
  date: string;
  time: string;
  guests: string;
  type: string;
  contactMethod: string;
}

/**
 * Closing band on the Events page — replaces the Footer, taking its glaze
 * tone and label/divider patterns (no leaf motifs). Sized to one viewport on
 * desktop; mobile gets the same treatment but may scroll if it can't fit.
 * Three columns — event details, your details, message — with rows that
 * line up across columns on desktop (see docs/events-copy-structure-handover.md §8).
 */
export function EventEnquiry({
  eyebrow,
  title,
  columns,
  guestsLabel,
  contactViaLabel,
  contactLead,
  typePlaceholder,
  contactMethods,
  defaultGuests,
  timeSlots,
  message,
  submit,
  sending,
  done,
}: EventEnquiryProps) {
  const today = useSyncExternalStore(noop, todaySnapshot, () => "");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(defaultGuests);
  const [start, setStart] = useState("");
  const contact = useContactMethod();
  const [countryIso2, setCountryIso2] = useState(DEFAULT_COUNTRY.iso2);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<EnquirySummary | null>(null);
  const dateFieldRef = useRef<DatePickerHandle>(null);
  const startRef = useRef<HTMLButtonElement>(null);

  const slots = buildTimeSlots(timeSlots);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!date && !today) {
      dateFieldRef.current?.focus();
      return;
    }
    if (!start) {
      startRef.current?.focus();
      return;
    }
    if (!contact.ensureChosen()) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "");
    const next: EnquirySummary = {
      date: displayDate(date || today),
      time: slots.find((slot) => slot.value === start)?.label ?? start,
      guests: read("guests"),
      type: read("type"),
      contactMethod: contact.method,
    };
    setLoading(true);
    fakeSubmit(() => {
      setLoading(false);
      setSummary(next);
      form.reset();
      setDate("");
      setGuests(defaultGuests);
      setStart("");
      contact.reset();
      setCountryIso2(DEFAULT_COUNTRY.iso2);
    });
  };

  return (
    <section
      id={ENQUIRE_ID}
      className="relative flex min-h-dvh scroll-mt-20 flex-col justify-center overflow-hidden bg-glaze px-6 py-10 text-ink sm:py-12 md:min-h-[calc(100dvh-4rem)] md:px-8 md:py-10"
    >
      <LeafTone clear="radial-gradient(ellipse 60% 65% at 50% 48%, transparent 38%, #000 94%)" />
      <div className="relative mx-auto w-full max-w-[81rem]">
        <div className="relative">
          {/* Clear band above the title and divider — the only space with no text or form fields to overlap. */}
          <PlateLeaf
            sizes="(min-width: 768px) 14vw, 90px"
            className="pointer-events-none absolute -top-14 right-0 h-auto w-16 rotate-[8deg] opacity-40 mix-blend-multiply sm:-top-8 sm:w-28 md:-top-10 md:w-36"
          />
          <div className="mx-auto flex max-w-xl flex-col items-center text-center">
            <Eyebrow>{eyebrow}</Eyebrow>
            <RevealText text={title} className="mt-2 font-display text-4xl leading-[1.1] md:text-5xl" />
          </div>
          <div className="mt-6 border-t border-ink/15 sm:mt-8 md:mt-6" />

          {summary ? (
            <EnquiryConfirmation
              rows={[
                [done.summaryLabels.date, summary.date],
                [done.summaryLabels.time, summary.time],
                [done.summaryLabels.guests, summary.guests],
                [done.summaryLabels.type, summary.type],
              ]}
              heading={done.heading}
              nextStep={done.nextStep.replace("{method}", summary.contactMethod)}
              again={done.again}
              onReset={() => setSummary(null)}
            />
          ) : (
            <form
              onSubmit={onSubmit}
              className="mt-8 grid grid-cols-1 gap-y-8 sm:mt-10 md:mt-9 lg:grid-cols-[0.7fr_1.3fr_0.7fr] lg:gap-x-6 lg:gap-y-0 lg:px-8"
            >
              <div className="flex flex-col gap-5 md:gap-4">
                <Eyebrow className="mb-4 text-[14px] font-semibold tracking-[0.18em] opacity-100">{columns.details}</Eyebrow>

                <div className="grid grid-cols-[3fr_2fr] items-end gap-4">
                  <Field label="Date">
                    <DatePicker
                      ref={dateFieldRef}
                      name="date"
                      value={date || today}
                      today={today}
                      onChange={setDate}
                      className={cn(CONTROL, "whitespace-nowrap")}
                    />
                  </Field>
                  <Field label="Start time">
                    <OptionPicker
                      ref={startRef}
                      name="start"
                      options={slots}
                      value={start}
                      onChange={setStart}
                      ariaLabel="Choose a start time"
                      variant="light"
                      className={CONTROL}
                    />
                  </Field>
                </div>

                <Field label={guestsLabel}>
                  <GuestStepper name="guests" value={guests} onChange={setGuests} min={1} className={CONTROL} />
                </Field>

                <Field label="Type of event">
                  <input type="text" name="type" required placeholder={typePlaceholder} className={CONTROL} />
                </Field>
              </div>

              <div className="flex flex-col gap-5 md:gap-4">
                <Eyebrow className="mb-4 text-[14px] font-semibold tracking-[0.18em] opacity-100">{columns.yours}</Eyebrow>

                <div className="grid grid-cols-2 items-end gap-4">
                  <Field label="First name">
                    <input type="text" name="firstName" autoComplete="given-name" required placeholder="First name" className={CONTROL} />
                  </Field>
                  <Field label="Last name">
                    <input type="text" name="lastName" autoComplete="family-name" required placeholder="Last name" className={CONTROL} />
                  </Field>
                </div>

                <div className="grid grid-cols-2 items-end gap-4">
                  <Field label={<PhoneLabel text="Phone" required={contact.phoneRequired} />}>
                    <PhoneField
                      countryIso2={countryIso2}
                      onCountryChange={setCountryIso2}
                      required={contact.phoneRequired}
                      onChange={contact.onPhoneChange}
                    />
                  </Field>
                  <Field label="Email address">
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      placeholder="Your email"
                      onChange={(event) => contact.onEmailChange(event.target.value)}
                      className={CONTROL}
                    />
                  </Field>
                </div>

                {/* Pills beside Company only where the column fits all of them; stacked below it in the narrower lg three-column layout. */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end lg:grid-cols-1 xl:grid-cols-[minmax(0,1fr)_auto]">
                  <Field label="Company (optional)">
                    <input type="text" name="company" autoComplete="organization" placeholder="Company name" className={CONTROL} />
                  </Field>
                  <ContactMethodPills state={contact} legend={contactViaLabel} methods={contactMethods} pillClassName={PILL} />
                </div>
              </div>

              <div className="flex flex-col gap-5">
                <Eyebrow className="mb-4 text-[14px] font-semibold tracking-[0.18em] opacity-100">{columns.message}</Eyebrow>
                <textarea
                  name="message"
                  aria-label="Message"
                  rows={6}
                  placeholder={message}
                  className="flex-1 resize-none rounded-md border border-ink/15 bg-ink/5 px-4 py-3 text-[15px] placeholder:text-[13px] placeholder:text-current/40 placeholder:leading-[1.5] focus:border-ink/15 focus:outline-none [scrollbar-width:thin] [scrollbar-color:rgba(16,35,30,0.3)_transparent]"
                />
              </div>

              <div className="lg:col-start-3 lg:mt-6">
                <SubmitButton
                  loading={loading}
                  idle={submit}
                  busy={sending}
                  variant="light"
                  className="w-full hover:border-bloom hover:bg-bloom hover:text-cream"
                />
              </div>
            </form>
          )}

          <p className="mt-6 text-center text-[13px] opacity-60 sm:mt-8 md:mt-5">
            {contactLead}{" "}
            <span className="whitespace-nowrap">
              <a href={CONTACT.phoneHref} className="underline underline-offset-4 decoration-ink/40 hover:decoration-ink">
                {CONTACT.phone}
              </a>
            </span>{" "}
            <span className="whitespace-nowrap">
              ·{" "}
              <a href={`mailto:${CONTACT.email}`} className="underline underline-offset-4 decoration-ink/40 hover:decoration-ink">
                {CONTACT.email}
              </a>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
