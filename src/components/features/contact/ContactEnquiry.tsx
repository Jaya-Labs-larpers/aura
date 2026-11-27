"use client";

import { forwardRef, useEffect, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { EnquiryConfirmation } from "@/components/features/forms/EnquiryConfirmation";
import { CONTROL, Field, SubmitButton, fakeSubmit } from "@/components/features/forms/Field";
import { PhoneField } from "@/components/features/forms/PhoneField";
import { useReservation } from "@/components/features/reservation/ReservationProvider";
import { Eyebrow, Pill, PillButton } from "@/components/ui/Buttons";
import { ChevronIcon, CheckIcon, CopyIcon } from "@/components/ui/Icons";
import { RevealText } from "@/components/ui/Reveal";
import { DEFAULT_COUNTRY } from "@/content/countries";
import { CONTACT_PAGE } from "@/content/pages";
import { CONTACT } from "@/content/site";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/scroll";

const ENQUIRY = CONTACT_PAGE.enquiry;

// One accent per subject, echoing the plate/bloom/river palette elsewhere on
// the site — a colour swatch for the Subject picker, same idea as the flag
// swatch on the phone field's country picker.
const SUBJECT_COLORS: Record<string, string> = {
  "General Enquiry": "var(--color-sand)",
  "Events & Private Dining": "var(--color-plate)",
  "Press & Media": "var(--color-bloom)",
  Careers: "var(--color-river)",
  Feedback: "var(--color-lime)",
};
const subjectColor = (subject: string) => SUBJECT_COLORS[subject] ?? "var(--color-sand)";

interface EnquirySummary {
  name: string;
  email: string;
  phone: string;
  contactMethod: string;
  subject: string;
}

// Small pill radios, matching the reservation form's "Reach me on" treatment.
const PILL =
  "inline-flex h-8 cursor-pointer items-center rounded-full border border-current/30 px-3.5 text-[12px] font-medium tracking-wide transition-colors duration-500 ease-out-expo hover:border-current has-checked:border-cream has-checked:bg-cream has-checked:text-jungle has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-bloom";

// Underline-style, matching the reservation form's CONTROL/INPUT treatment.
const TEXTAREA =
  "max-h-24 w-full resize-none rounded-none border-0 border-b border-current/25 bg-transparent px-0 py-3 text-[15px] placeholder:text-current/40 transition-colors focus:border-current focus:outline-none focus:ring-0 [field-sizing:content] [scrollbar-width:thin] [scrollbar-color:rgba(245,240,230,0.35)_transparent]";

/**
 * Contact page screen 2: the simple general enquiry form on the left; on the
 * right, a quarter-page map top-right, with two full-width callout cards
 * below it (private events, reservations) filling the rest of the column,
 * kept clear of the section's edges.
 *
 * Plain normal-flow section (not sticky) — Join the Team follows it as an
 * ordinary scroll, not a slide-up card.
 */
export function ContactEnquiry() {
  const ctas = CONTACT_PAGE.map.ctas;
  const { show } = useReservation();
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<EnquirySummary | null>(null);
  const [contactMethod, setContactMethod] = useState("");
  const [countryIso2, setCountryIso2] = useState(DEFAULT_COUNTRY.iso2);
  const [subject, setSubject] = useState("");
  const [mapCopied, setMapCopied] = useState(false);
  const subjectRef = useRef<HTMLButtonElement>(null);
  const formColumnRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  const copyMapUrl = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.googleMaps);
      setMapCopied(true);
      setTimeout(() => setMapCopied(false), 2000);
    } catch {
      // Clipboard API unavailable (e.g. insecure context) — fail silently.
    }
  };

  // Keep the map the same height as the form column so the two sides align,
  // instead of the map's own fixed/clamp height drifting out of sync.
  useEffect(() => {
    const formColumn = formColumnRef.current;
    const map = mapRef.current;
    if (!formColumn || !map) return;
    const isDesktop = () => window.matchMedia("(min-width: 768px)").matches;
    const sync = () => {
      map.style.height = isDesktop() ? `${formColumn.offsetHeight / 2}px` : "";
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(formColumn);
    window.addEventListener("resize", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, [summary]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!subject) {
      subjectRef.current?.focus();
      return;
    }
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (name: string) => String(data.get(name) ?? "");
    const localPhone = read("phone");
    const next: EnquirySummary = {
      name: read("name"),
      email: read("email"),
      phone: localPhone ? `${read("phoneCountry")} ${localPhone}` : "",
      contactMethod: read("contactMethod"),
      subject: read("subject"),
    };
    setLoading(true);
    fakeSubmit(() => {
      setLoading(false);
      setSummary(next);
      form.reset();
      setContactMethod("");
      setCountryIso2(DEFAULT_COUNTRY.iso2);
      setSubject("");
    });
  };

  return (
    <section className="relative grid overflow-hidden text-cream md:grid-cols-2">
      <div className="relative flex flex-col overflow-y-auto px-5 py-10 [scrollbar-width:none] md:items-center md:justify-start md:px-8 md:py-[clamp(24px,8dvh,96px)]">
        <div ref={formColumnRef} className="relative w-full max-w-[26rem] md:max-w-[34rem]">
          {summary ? (
            <EnquiryConfirmation
              variant="dark"
              rows={[
                ["Name", summary.name],
                ["Email", summary.email],
                ...(summary.phone ? ([["Phone", summary.phone]] as [string, string][]) : []),
                ...(summary.contactMethod ? ([["Reach me on", summary.contactMethod]] as [string, string][]) : []),
                ["Subject", summary.subject],
              ]}
              heading={ENQUIRY.done.heading}
              nextStep={ENQUIRY.done.nextStep}
              again={ENQUIRY.done.again}
              onReset={() => setSummary(null)}
            />
          ) : (
            <>
              <RevealText text={ENQUIRY.title} className="font-display text-[28px] leading-[1.15] md:text-3xl" />
              <p className="mt-2 text-[15px] leading-[22px] text-cream/60">{ENQUIRY.text}</p>

              <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4 rounded-sm border border-cream/10 bg-forest/15 p-5 shadow-[0_4px_24px_rgba(4,32,26,0.35)] md:p-6">
                <Eyebrow>{ENQUIRY.legend}</Eyebrow>

                <div className="grid grid-cols-2 gap-x-4">
                  <Field label={ENQUIRY.fields.name} className="gap-2">
                    <input type="text" name="name" autoComplete="name" required placeholder={ENQUIRY.placeholders.name} className={CONTROL} />
                  </Field>

                  <Field label={ENQUIRY.fields.email} className="gap-2">
                    <input type="email" name="email" autoComplete="email" required placeholder={ENQUIRY.placeholders.email} className={CONTROL} />
                  </Field>
                </div>

                <Field label={`${ENQUIRY.fields.phone} (optional)`}>
                  <PhoneField countryIso2={countryIso2} onCountryChange={setCountryIso2} placeholder={ENQUIRY.placeholders.phone} required={false} />
                </Field>

                <fieldset>
                  <legend className="text-[11px] font-medium tracking-[0.2em] uppercase opacity-60">{ENQUIRY.reachMeOn}</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {ENQUIRY.contactMethods.map((method) => (
                      <label key={method} className={PILL}>
                        <input
                          type="radio"
                          name="contactMethod"
                          value={method}
                          checked={contactMethod === method}
                          onChange={() => setContactMethod(method)}
                          className="sr-only"
                        />
                        {method}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Field label={ENQUIRY.fields.subject} className="gap-2">
                  <SubjectPicker ref={subjectRef} name="subject" subjects={ENQUIRY.subjects} value={subject} onChange={setSubject} />
                </Field>

                <Field label={ENQUIRY.fields.message} className="gap-2">
                  <textarea name="message" rows={3} placeholder={ENQUIRY.placeholders.message} className={TEXTAREA} />
                </Field>

                <SubmitButton loading={loading} idle={ENQUIRY.submit} busy={ENQUIRY.sending} className="mt-1 w-full sm:w-auto sm:self-end" />
              </form>
            </>
          )}
        </div>
      </div>
      <div className="relative flex min-w-0 flex-col overflow-y-auto p-6 [scrollbar-width:none] md:h-full md:justify-start md:px-10 md:py-[clamp(24px,8dvh,96px)]">
        <RevealText text={CONTACT_PAGE.map.title} className="font-display text-[28px] leading-[1.15] md:text-3xl" />
        <div className="mt-8 flex flex-col gap-4 md:mt-12">
          <div ref={mapRef} className="relative aspect-[32/10] w-full shrink-0 overflow-hidden rounded-sm shadow-[0_4px_24px_rgba(4,32,26,0.35)] md:aspect-auto md:h-[clamp(100px,22dvh,252px)]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.9113582445484!2d104.92960147020452!3d11.55821209086198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109512fcec13b39%3A0xe0ab8387945c330a!2sAURA%20-%20Phnom%20Penh!5e0!3m2!1sen!2skh!4v1795157484985!5m2!1sen!2skh"
              title="Map: AURA on Bassac Lane, BKK1"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <button
              type="button"
              onClick={copyMapUrl}
              className="absolute right-2 top-2 flex h-8 items-center gap-1.5 rounded-full bg-jungle/80 px-3 text-[11px] font-medium text-cream backdrop-blur-sm transition-colors duration-300 hover:bg-bloom/90"
            >
              {mapCopied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
              {mapCopied ? "Copied" : "Copy link"}
            </button>
          </div>
          <div className="flex shrink-0 flex-col justify-center gap-5">
            {ctas.map((cta) => (
              <div key={cta.label} className="flex flex-row items-center justify-between gap-3 md:gap-4">
                <p className="min-w-0 flex-1 font-display text-[13px] text-cream/70 leading-[1.25] md:text-lg md:text-cream lg:w-auto lg:flex-none lg:text-2xl">{cta.title}</p>
                {cta.href ? (
                  <Pill href={cta.href} tone="white" className="h-9 w-36 shrink-0 justify-center px-4 text-[12px] md:h-10 md:w-40 md:px-5 lg:h-11 lg:w-44 lg:px-6 lg:text-[13px]">
                    {cta.label}
                  </Pill>
                ) : (
                  <PillButton tone="white" onClick={show} className="h-9 w-36 shrink-0 justify-center px-4 text-[12px] md:h-10 md:w-40 md:px-5 lg:h-11 lg:w-44 lg:px-6 lg:text-[13px]">
                    {cta.label}
                  </PillButton>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface SubjectPickerProps {
  name: string;
  subjects: readonly string[];
  value: string;
  onChange: (subject: string) => void;
}

/**
 * Subject field as a colour-coded listbox, in the same spirit as the phone
 * field's country picker: a swatch + label trigger that opens a popover of
 * swatch + label rows, rather than a plain native <select>.
 */
const SubjectPicker = forwardRef<HTMLButtonElement, SubjectPickerProps>(function SubjectPicker({ name, subjects, value, onChange }, ref) {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState<{ top: number; left: number; width: number } | null>(null);
  const [highlighted, setHighlighted] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const reducedMotion = prefersReducedMotion();

  const openPopover = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) setPosition({ left: rect.left, width: rect.width, top: rect.bottom + 8 });
    setHighlighted(Math.max(0, subjects.indexOf(value)));
    setVisible(reducedMotion);
    setOpen(true);
  };

  useEffect(() => {
    if (!open || reducedMotion) return;
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, [open, reducedMotion]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (popoverRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const pick = (subject: string) => {
    onChange(subject);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onButtonKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (!open && (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openPopover();
      return;
    }
    if (!open) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlighted((i) => Math.min(i + 1, subjects.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlighted((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      pick(subjects[highlighted]);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        ref={(node) => {
          buttonRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        onClick={() => (open ? setOpen(false) : openPopover())}
        onKeyDown={onButtonKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(CONTROL, "flex items-center gap-2 text-left")}
      >
        {value && <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: subjectColor(value) }} />}
        <span className={cn("flex-1 truncate", !value && "text-current/40")}>{value || "Select"}</span>
        <ChevronIcon className="h-3.5 w-3.5 shrink-0 opacity-60" />
      </button>
      <input type="hidden" name={name} value={value} />

      {open && position && (
        <div style={{ position: "fixed", top: position.top, left: position.left, width: position.width }} className="z-20">
          <div
            ref={popoverRef}
            role="listbox"
            aria-label="Choose a subject"
            className={cn(
              "flex flex-col gap-0.5 overflow-hidden rounded-xl bg-jungle p-1.5 text-cream shadow-lg ring-1 ring-cream/15",
              !reducedMotion && "transition-[opacity,transform] duration-300 ease-out-expo",
              visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
            )}
          >
            {subjects.map((subject, index) => (
              <button
                key={subject}
                type="button"
                role="option"
                aria-selected={subject === value}
                onMouseEnter={() => setHighlighted(index)}
                onClick={() => pick(subject)}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[14px] transition-colors",
                  index === highlighted ? "bg-cream/10" : "hover:bg-cream/5",
                )}
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: subjectColor(subject) }} />
                <span className="flex-1 truncate">{subject}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
});
