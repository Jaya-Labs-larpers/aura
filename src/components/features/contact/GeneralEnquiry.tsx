"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import { useReservation } from "@/components/features/reservation/ReservationProvider";
import { DatePicker } from "@/components/features/forms/DatePicker";
import { EnquiryConfirmation } from "@/components/features/forms/EnquiryConfirmation";
import { CONTROL, Field, SubmitButton, fakeSubmit } from "@/components/features/forms/Field";
import { PhoneField } from "@/components/features/forms/PhoneField";
import { Eyebrow } from "@/components/ui/Buttons";
import { ArrowIcon, ChevronIcon } from "@/components/ui/Icons";
import { RevealText } from "@/components/ui/Reveal";
import { DEFAULT_COUNTRY } from "@/content/countries";
import { CONTACT_PAGE } from "@/content/pages";
import { CONTACT } from "@/content/site";
import type { EnquiryField, EnquiryFormTopic, EnquiryLinkTopic, EnquiryTopic } from "@/content/types";
import { cn } from "@/lib/cn";
import { buildTimeSlots, displayDate, noop, todaySnapshot } from "@/lib/dates";
import { prefersReducedMotion } from "@/lib/scroll";

const HERO = CONTACT_PAGE.hero;
const ENQUIRY = CONTACT_PAGE.enquiry;
const TOPICS: EnquiryTopic[] = ENQUIRY.topics;
const FORM_TOPICS = TOPICS.filter((topic): topic is EnquiryFormTopic => "rows" in topic);
const LINK_TOPICS = TOPICS.filter((topic): topic is EnquiryLinkTopic => "action" in topic);
const DEFAULT_TOPIC = FORM_TOPICS[0].value;
const SLOTS = buildTimeSlots(ENQUIRY.timeSlots);
const plain = (text: string) => text.replace(/ /g, " ");
const topicFromUrl = () => new URLSearchParams(window.location.search).get("topic") ?? "";

interface EnquirySummary {
  topicLabel: string;
  rows: [string, string][];
  contactMethod: string;
}

/**
 * One button standing in for the old row of topic pills: "What is this
 * about?" opens a dropdown of the reasons to choose from, plus the two
 * link/button topics at the bottom. Positioning follows the same
 * fixed-viewport pattern as `CountryPicker`/`DatePicker`.
 */
function TopicPicker({ value, onChange }: { value: string; onChange: (next: string) => void }) {
  const { show } = useReservation();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const [position, setPosition] = useState<{ top: number; left: number; width: number } | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const reducedMotion = prefersReducedMotion();

  const openPopover = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      const width = Math.min(360, window.innerWidth - 24);
      const left = Math.min(Math.max(rect.left, 12), window.innerWidth - width - 12);
      const upward = rect.bottom + 420 > window.innerHeight && rect.top > 420;
      setOpenUpward(upward);
      setPosition({ left, width, top: upward ? rect.top - 8 : rect.bottom + 8 });
    }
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
    const onKeyDown = (event: KeyboardEvent) => {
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

  const pick = (next: string) => {
    onChange(next);
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div className="relative">
      <button
        type="button"
        ref={buttonRef}
        onClick={() => (open ? setOpen(false) : openPopover())}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(CONTROL, "flex items-center justify-between gap-2 text-left")}
      >
        <span className="truncate">{ENQUIRY.topicsLegend}</span>
        <ChevronIcon className={cn("h-3 w-3 shrink-0 opacity-60 transition-transform", open && "rotate-180")} />
      </button>

      {open && position && (
        <div style={{ position: "fixed", top: position.top, left: position.left, width: position.width }} className="z-20">
          <div className={cn(openUpward && "-translate-y-full")}>
            <div
              ref={popoverRef}
              role="listbox"
              aria-label={ENQUIRY.topicsLegend}
              className={cn(
                "flex flex-col overflow-hidden rounded-2xl bg-jungle text-cream shadow-lg ring-1 ring-cream/15",
                !reducedMotion && "transition-[opacity,transform] duration-300 ease-out-expo",
                visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
              )}
            >
              <div className="max-h-[22rem] overflow-y-auto p-1.5 [scrollbar-width:thin] [scrollbar-color:rgba(245,240,230,0.35)_transparent]">
                {FORM_TOPICS.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    role="option"
                    aria-selected={t.value === value}
                    onClick={() => pick(t.value)}
                    className={cn(
                      "flex w-full flex-col rounded-lg px-3 py-2 text-left transition-colors",
                      t.value === value ? "bg-cream/15" : "hover:bg-cream/10",
                    )}
                  >
                    <span className="text-[14px] font-medium">{plain(t.label)}</span>
                    <span className="text-[12px] opacity-60">{t.blurb}</span>
                  </button>
                ))}
              </div>
              <div className="border-t border-cream/15 p-1.5">
                {LINK_TOPICS.map((t) =>
                  t.action.kind === "link" ? (
                    <Link
                      key={t.value}
                      href={t.action.link.href}
                      className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-[14px] transition-colors hover:bg-cream/10"
                    >
                      {t.label}
                      <ArrowIcon className="h-3 w-3 shrink-0" />
                    </Link>
                  ) : (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        show();
                      }}
                      className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-[14px] transition-colors hover:bg-cream/10"
                    >
                      {t.label}
                      <ArrowIcon className="h-3 w-3 shrink-0" />
                    </button>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * The contact page's hero and its one form for every non-event enquiry,
 * combined into a single full-screen jungle-ground section (sticky, so the
 * reserve card and footer slide up over it like the main page). The visitor
 * picks a topic first; the topic changes the first column only (see
 * docs/contact-enquiry-form-plan.md). "Private event" and "Table
 * reservation" are plain links/buttons, not part of the topic radio group —
 * they hand off to the forms that already exist for those jobs.
 */
export function GeneralEnquiry() {
  const today = useSyncExternalStore(noop, todaySnapshot, () => "");
  // `?topic=` preselection, read the same hydration-safe way as `today`: "" on the server,
  // the real value on the client. Applied to `topicValue` during render, not an effect — see
  // https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
  const requestedTopic = useSyncExternalStore(noop, topicFromUrl, () => "");
  const resolvedTopic = FORM_TOPICS.some((topic) => topic.value === requestedTopic) ? requestedTopic : DEFAULT_TOPIC;
  const [topicValue, setTopicValue] = useState(resolvedTopic);
  const [appliedTopic, setAppliedTopic] = useState(resolvedTopic);
  if (resolvedTopic !== appliedTopic) {
    setAppliedTopic(resolvedTopic);
    setTopicValue(resolvedTopic);
  }
  const [dates, setDates] = useState<Record<string, string>>({});
  const [contactMethod, setContactMethod] = useState("");
  const [countryIso2, setCountryIso2] = useState(DEFAULT_COUNTRY.iso2);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<EnquirySummary | null>(null);

  const topic = FORM_TOPICS.find((t) => t.value === topicValue) ?? FORM_TOPICS[0];
  const fields = topic.rows.flat();

  const renderField = (field: EnquiryField) => {
    switch (field.kind) {
      case "text":
        return (
          <Field key={field.name} label={field.label}>
            <input type="text" name={field.name} required={field.required} placeholder={field.placeholder} className={CONTROL} />
          </Field>
        );
      case "number":
        return (
          <Field key={field.name} label={field.label}>
            <input type="number" name={field.name} min={field.min} required defaultValue={field.defaultValue} className={CONTROL} />
          </Field>
        );
      case "select":
        return (
          <Field key={field.name} label={field.label}>
            <select name={field.name} required={field.required} defaultValue="" className={cn(CONTROL, "[color-scheme:light]")}>
              <option value="" disabled className="bg-glaze text-ink">
                Select
              </option>
              {field.options.map((option) => (
                <option key={option} value={option} className="bg-glaze text-ink">
                  {plain(option)}
                </option>
              ))}
            </select>
          </Field>
        );
      case "time":
        return (
          <Field key={field.name} label={field.label}>
            <select name={field.name} required={field.required} defaultValue="" className={cn(CONTROL, "[color-scheme:light]")}>
              <option value="" disabled className="bg-glaze text-ink">
                Select
              </option>
              {SLOTS.map((slot) => (
                <option key={slot.value} value={slot.value} className="bg-glaze text-ink">
                  {slot.label}
                </option>
              ))}
            </select>
          </Field>
        );
      case "date":
        return (
          <Field key={field.name} label={field.label}>
            <DatePicker
              name={field.name}
              value={dates[field.name] ?? (field.required ? today : "")}
              today={today}
              required={field.required ?? false}
              onChange={(value) => setDates((prev) => ({ ...prev, [field.name]: value }))}
              className={cn(CONTROL, "whitespace-nowrap")}
            />
          </Field>
        );
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (name: string) => String(data.get(name) ?? "");
    const format = (field: EnquiryField) => {
      const value = read(field.name);
      if (!value) return "—";
      if (field.kind === "date") return displayDate(value);
      if (field.kind === "time") return SLOTS.find((slot) => slot.value === value)?.label ?? value;
      return value;
    };
    const rows: [string, string][] = topic.summary.map((name) => {
      const field = fields.find((f) => f.name === name)!;
      return [plain(field.label.replace(" (optional)", "")), format(field)];
    });
    setLoading(true);
    fakeSubmit(() => {
      setLoading(false);
      setSummary({ topicLabel: plain(topic.label), rows, contactMethod });
      form.reset();
      setDates({});
      setContactMethod("");
      setCountryIso2(DEFAULT_COUNTRY.iso2);
    });
  };

  return (
    <section className="relative z-0 flex flex-col bg-jungle px-5 pt-20 pb-4 text-cream md:sticky md:top-0 md:h-screen md:overflow-hidden md:px-8 md:pt-24 md:pb-5">
      <div className="ground" />
      <div className="relative mx-auto flex w-full max-w-[81rem] flex-1 flex-col md:overflow-y-auto">
        <div className="mx-auto flex max-w-xl shrink-0 flex-col items-center text-center">
          <Eyebrow>{HERO.eyebrow}</Eyebrow>
          <RevealText text={HERO.title} className="mt-1.5 font-display text-3xl leading-[1.1] md:text-5xl" />
          {HERO.text && <p className="mt-2 max-w-md text-[13px] opacity-75 md:text-sm">{HERO.text}</p>}
        </div>
        <div className="mt-4 shrink-0 border-t border-cream/15" />

        {summary ? (
          <EnquiryConfirmation
            variant="dark"
            rows={[["Topic", summary.topicLabel], ...summary.rows]}
            heading={ENQUIRY.done.heading}
            nextStep={ENQUIRY.done.nextStep.replace("{method}", summary.contactMethod)}
            again={ENQUIRY.done.again}
            onReset={() => setSummary(null)}
          />
        ) : (
          <>
            <div className="mt-4 shrink-0">
              <TopicPicker value={topicValue} onChange={setTopicValue} />
              <p className="mt-2 text-[13px] opacity-70">{topic.blurb}</p>
            </div>

            <form onSubmit={onSubmit} className="mt-4 grid grid-cols-1 gap-y-5 md:grid-cols-3 md:gap-x-6 md:gap-y-0">
              <div key={topic.value} className="flex flex-col gap-4">
                <Eyebrow className="mb-2 text-[13px] font-semibold tracking-[0.18em] opacity-100">{plain(topic.label)}</Eyebrow>
                {topic.rows.map((row, i) => (
                  <div key={i} className={row.length === 2 ? "grid grid-cols-2 items-end gap-4" : ""}>
                    {row.map(renderField)}
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4">
                <Eyebrow className="mb-2 text-[13px] font-semibold tracking-[0.18em] opacity-100">{ENQUIRY.columns.yours}</Eyebrow>

                <div className="grid grid-cols-2 items-end gap-4">
                  <Field label="First name">
                    <input type="text" name="firstName" autoComplete="given-name" required placeholder="First name" className={CONTROL} />
                  </Field>
                  <Field label="Last name">
                    <input type="text" name="lastName" autoComplete="family-name" required placeholder="Last name" className={CONTROL} />
                  </Field>
                </div>

                <div className="grid grid-cols-2 items-end gap-4">
                  <Field label="Phone number">
                    <PhoneField countryIso2={countryIso2} onCountryChange={setCountryIso2} />
                  </Field>
                  <Field label="Email address">
                    <input type="email" name="email" autoComplete="email" required placeholder="Your email" className={CONTROL} />
                  </Field>
                </div>

                <div className={cn("grid items-end gap-4", topic.company === "hidden" ? "grid-cols-1" : "grid-cols-2")}>
                  {topic.company !== "hidden" && (
                    <Field label={topic.companyLabel ?? (topic.company === "required" ? "Company" : "Company (optional)")}>
                      <input
                        type="text"
                        name="company"
                        autoComplete="organization"
                        required={topic.company === "required"}
                        placeholder="Company name"
                        className={CONTROL}
                      />
                    </Field>
                  )}
                  <Field label={ENQUIRY.contactViaLabel}>
                    <select
                      name="contactMethod"
                      required
                      value={contactMethod}
                      onChange={(event) => setContactMethod(event.target.value)}
                      className={cn(CONTROL, "[color-scheme:light]")}
                    >
                      <option value="" disabled className="bg-glaze text-ink">
                        Select
                      </option>
                      {ENQUIRY.contactMethods.map((method) => (
                        <option key={method} value={method} className="bg-glaze text-ink">
                          {method}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <Eyebrow className="mb-2 text-[13px] font-semibold tracking-[0.18em] opacity-100">{ENQUIRY.columns.message}</Eyebrow>
                <textarea
                  name="message"
                  aria-label="Message"
                  rows={3}
                  placeholder={plain(topic.messagePlaceholder)}
                  className="flex-1 resize-none rounded-md border border-cream/15 bg-cream/5 px-4 py-3 text-[15px] placeholder:text-[13px] placeholder:text-current/40 placeholder:leading-[1.5] focus:border-cream/20 focus:outline-none [scrollbar-width:thin] [scrollbar-color:rgba(245,240,230,0.35)_transparent]"
                />
              </div>

              <div className="md:col-start-3 md:mt-3">
                <SubmitButton loading={loading} idle={ENQUIRY.submit} busy={ENQUIRY.sending} className="w-full" />
              </div>
            </form>
          </>
        )}

        <p className="mt-4 shrink-0 text-center text-[13px] opacity-60">
          {ENQUIRY.contactLead}{" "}
          <span className="whitespace-nowrap">
            <a href={CONTACT.phoneHref} className="underline underline-offset-4 decoration-cream/40 hover:decoration-cream">
              {CONTACT.phone}
            </a>
          </span>{" "}
          ·{" "}
          <span className="whitespace-nowrap">
            <a href={`mailto:${CONTACT.email}`} className="underline underline-offset-4 decoration-cream/40 hover:decoration-cream">
              {CONTACT.email}
            </a>
          </span>
        </p>
      </div>
    </section>
  );
}
