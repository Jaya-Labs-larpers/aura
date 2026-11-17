"use client";

import { useState, type FormEvent } from "react";
import { EnquiryConfirmation } from "@/components/features/forms/EnquiryConfirmation";
import { CONTROL, Field, SubmitButton, fakeSubmit } from "@/components/features/forms/Field";
import { PhoneField } from "@/components/features/forms/PhoneField";
import { Eyebrow, Pill } from "@/components/ui/Buttons";
import { ArrowIcon, ChevronIcon } from "@/components/ui/Icons";
import { RevealText } from "@/components/ui/Reveal";
import { DEFAULT_COUNTRY } from "@/content/countries";
import { CONTACT_PAGE } from "@/content/pages";
import { CONTACT } from "@/content/site";

const HERO = CONTACT_PAGE.hero;
const ENQUIRY = CONTACT_PAGE.enquiry;

interface EnquirySummary {
  name: string;
  email: string;
  phone: string;
}

/**
 * Contact page hero/form section: "Find us" accordion on the left, one simple
 * enquiry form on the right. Sized to fit one screen on every breakpoint with
 * all accordion rows closed (the default); opening a row scrolls within the
 * section instead of growing the page. Sticky at every breakpoint, so the
 * reserve card and footer slide up over it, phone included.
 */
export function GeneralEnquiry() {
  const [countryIso2, setCountryIso2] = useState(DEFAULT_COUNTRY.iso2);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<EnquirySummary | null>(null);
  const [openIndex, setOpenIndex] = useState(-1);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (name: string) => String(data.get(name) ?? "");
    const next: EnquirySummary = { name: read("name"), email: read("email"), phone: read("phone") };
    setLoading(true);
    fakeSubmit(() => {
      setLoading(false);
      setSummary(next);
      form.reset();
      setCountryIso2(DEFAULT_COUNTRY.iso2);
    });
  };

  return (
    <section className="relative z-0 sticky top-0 flex h-dvh flex-col overflow-hidden bg-jungle px-5 pt-16 pb-3 text-cream md:px-8 md:pt-24 md:pb-5">
      <div className="ground" />
      <div className="relative mx-auto flex w-full max-w-[81rem] flex-1 flex-col overflow-y-auto">
        <div className="mx-auto flex max-w-xl shrink-0 flex-col items-center text-center">
          <Eyebrow>{HERO.eyebrow}</Eyebrow>
          <RevealText text={HERO.title} className="mt-1.5 font-display text-2xl leading-[1.1] md:text-4xl" />
        </div>
        <div className="mt-3 shrink-0 border-t border-cream/15 md:mt-4" />

        <div className="mt-3 grid grid-cols-1 gap-x-12 gap-y-3 md:mt-8 md:grid-cols-2 md:gap-y-8">
          <div className="flex flex-col divide-y divide-cream/15 md:justify-center">
            {ENQUIRY.findUs.map((item, index) => {
              const open = openIndex === index;
              const panelId = `find-us-panel-${index}`;
              return (
                <div key={item.title} className="flex flex-col first:pt-0 last:pb-0">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                    className="flex w-full items-center justify-between gap-3 py-2 text-left md:py-4"
                  >
                    <h3 className="font-display text-base md:text-xl">{item.title}</h3>
                    <ChevronIcon
                      className={`h-4 w-4 shrink-0 opacity-70 transition-transform duration-300 ease-out-expo ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows] duration-500 ease-out-expo ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="flex flex-col gap-1 overflow-hidden">
                      <div className="pb-3.5 md:pb-4">
                        {item.lines.map((line) => (
                          <p key={line} className="text-[13px] opacity-70 md:text-sm">
                            {line}
                          </p>
                        ))}
                        {item.link && (
                          <a
                            href={item.link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-1 inline-flex w-fit items-center gap-1.5 text-[13px] underline underline-offset-4 decoration-cream/40 hover:decoration-cream"
                          >
                            {item.link.label}
                            <ArrowIcon className="h-3 w-3" />
                          </a>
                        )}
                        {item.cta && (
                          <div className="mt-3 border-t border-cream/15 pt-3">
                            <Pill href={item.cta.href} tone="outline" className="h-9 px-4 text-[12px]">
                              {item.cta.label}
                            </Pill>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div>
            {summary ? (
              <EnquiryConfirmation
                variant="dark"
                rows={[
                  ["Name", summary.name],
                  ["Email", summary.email],
                  ["Phone", summary.phone],
                ]}
                heading={ENQUIRY.done.heading}
                nextStep={ENQUIRY.done.nextStep}
                again={ENQUIRY.done.again}
                onReset={() => setSummary(null)}
              />
            ) : (
              <>
                <RevealText text={ENQUIRY.title} className="font-display text-2xl leading-[1.1] font-bold md:text-4xl" />
                <p className="mt-1 text-[13px] opacity-70 md:mt-1.5 md:text-sm">{ENQUIRY.text}</p>

                <form onSubmit={onSubmit} className="mt-2 flex flex-col gap-2 md:mt-5 md:gap-4">
                  <Eyebrow className="text-[13px] font-semibold tracking-[0.18em] opacity-100">{ENQUIRY.legend}</Eyebrow>

                  <Field label={ENQUIRY.fields.name}>
                    <input type="text" name="name" autoComplete="name" required placeholder={ENQUIRY.placeholders.name} className={CONTROL} />
                  </Field>

                  <div className="grid grid-cols-2 items-end gap-3 md:gap-4">
                    <Field label={ENQUIRY.fields.email}>
                      <input type="email" name="email" autoComplete="email" required placeholder={ENQUIRY.placeholders.email} className={CONTROL} />
                    </Field>
                    <Field label={ENQUIRY.fields.phone}>
                      <PhoneField countryIso2={countryIso2} onCountryChange={setCountryIso2} />
                    </Field>
                  </div>

                  <Field label={ENQUIRY.fields.message}>
                    <textarea
                      name="message"
                      rows={2}
                      placeholder={ENQUIRY.placeholders.message}
                      className="w-full resize-none border-0 border-b border-current/25 bg-transparent px-0 py-3 text-[15px] placeholder:text-current/40 focus:border-current/25 focus:outline-none focus:ring-0 [scrollbar-width:thin] [scrollbar-color:rgba(245,240,230,0.35)_transparent]"
                    />
                  </Field>

                  <label className="flex items-start gap-2 text-[13px] opacity-70">
                    <input type="checkbox" name="terms" required className="mt-0.5 h-4 w-4 shrink-0 accent-cream" />
                    {ENQUIRY.terms}
                  </label>

                  <SubmitButton loading={loading} idle={ENQUIRY.submit} busy={ENQUIRY.sending} className="mt-1 w-full sm:w-auto" />
                </form>
              </>
            )}
          </div>
        </div>

        <p className="mt-2 shrink-0 text-center text-[13px] opacity-60 md:mt-4">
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
