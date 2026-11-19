"use client";

import { useState, type FormEvent } from "react";
import { EnquiryConfirmation } from "@/components/features/forms/EnquiryConfirmation";
import { CONTROL, Field, SubmitButton, fakeSubmit } from "@/components/features/forms/Field";
import { PhoneField } from "@/components/features/forms/PhoneField";
import { Eyebrow } from "@/components/ui/Buttons";
import { Placeholder } from "@/components/ui/Placeholder";
import { RevealText } from "@/components/ui/Reveal";
import { DEFAULT_COUNTRY } from "@/content/countries";
import { CONTACT_PAGE } from "@/content/pages";

const ENQUIRY = CONTACT_PAGE.enquiry;

interface EnquirySummary {
  name: string;
  email: string;
  phone: string;
}

/**
 * Contact page screen 2: map placeholder on the left, the simple general
 * enquiry form on the right, mirroring `ContactSplit`'s columns.
 */
export function ContactEnquiry() {
  const [countryIso2, setCountryIso2] = useState(DEFAULT_COUNTRY.iso2);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<EnquirySummary | null>(null);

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
    <section className="relative grid overflow-hidden text-cream md:min-h-svh md:grid-cols-2">
      <div className="relative aspect-[26/21] md:aspect-auto">
        <Placeholder slot={CONTACT_PAGE.map.slot} className="absolute inset-0" />
      </div>
      <div className="relative flex flex-col bg-jungle px-5 py-10 md:items-center md:justify-center md:px-8 md:py-24">
        <div className="ground" />
        <div className="relative w-full max-w-[26rem]">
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
              <RevealText text={ENQUIRY.title} className="font-display text-[28px] leading-[1.15] md:text-3xl" />
              <p className="mt-2 text-[15px] leading-[22px] text-cream/60">{ENQUIRY.text}</p>

              <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
                <Eyebrow className="text-[13px] font-semibold tracking-[0.18em] opacity-100">{ENQUIRY.legend}</Eyebrow>

                <Field label={ENQUIRY.fields.name}>
                  <input type="text" name="name" autoComplete="name" required placeholder={ENQUIRY.placeholders.name} className={CONTROL} />
                </Field>

                <div className="grid grid-cols-2 items-end gap-4">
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

                <SubmitButton loading={loading} idle={ENQUIRY.submit} busy={ENQUIRY.sending} className="mt-1 w-full sm:w-auto sm:self-start" />
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
