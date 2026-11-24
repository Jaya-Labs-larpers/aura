"use client";

import { useState, type FormEvent } from "react";
import { EnquiryConfirmation } from "@/components/features/forms/EnquiryConfirmation";
import { CONTROL, Field, SubmitButton, fakeSubmit } from "@/components/features/forms/Field";
import { useReservation } from "@/components/features/reservation/ReservationProvider";
import { Eyebrow, Pill, PillButton } from "@/components/ui/Buttons";
import { RevealText } from "@/components/ui/Reveal";
import { CONTACT_PAGE } from "@/content/pages";

const ENQUIRY = CONTACT_PAGE.enquiry;

interface EnquirySummary {
  name: string;
  email: string;
  subject: string;
}

/**
 * Contact page screen 2: the simple general enquiry form on the left; on the
 * right, a quarter-page map top-right, with two full-width callout cards
 * below it (private events, reservations) filling the rest of the column,
 * kept clear of the section's edges.
 *
 * Sticky + z-0 from md up, like Story's "credentials" section: Join the Team
 * and the footer (z-10) slide up over it into one full-screen close. Desktop
 * only — the form is taller than one mobile screen, so phones keep natural
 * flow and every field stays reachable.
 */
export function ContactEnquiry() {
  const ctas = CONTACT_PAGE.map.ctas;
  const { show } = useReservation();
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<EnquirySummary | null>(null);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (name: string) => String(data.get(name) ?? "");
    const next: EnquirySummary = { name: read("name"), email: read("email"), subject: read("subject") };
    setLoading(true);
    fakeSubmit(() => {
      setLoading(false);
      setSummary(next);
      form.reset();
    });
  };

  return (
    <section className="relative z-0 grid overflow-hidden text-cream md:sticky md:top-0 md:h-dvh md:grid-cols-2">
      <div className="relative flex flex-col overflow-y-auto px-5 py-10 [scrollbar-width:none] md:items-center md:justify-center md:px-8 md:py-[clamp(24px,8dvh,96px)]">
        <div className="relative w-full max-w-[26rem]">
          {summary ? (
            <EnquiryConfirmation
              variant="dark"
              rows={[
                ["Name", summary.name],
                ["Email", summary.email],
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

              <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
                <Eyebrow className="text-[13px] font-semibold tracking-[0.18em] opacity-100">{ENQUIRY.legend}</Eyebrow>

                <div className="grid grid-cols-2 gap-x-4">
                  <Field label={ENQUIRY.fields.name}>
                    <input type="text" name="name" autoComplete="name" required placeholder={ENQUIRY.placeholders.name} className={CONTROL} />
                  </Field>

                  <Field label={ENQUIRY.fields.email}>
                    <input type="email" name="email" autoComplete="email" required placeholder={ENQUIRY.placeholders.email} className={CONTROL} />
                  </Field>
                </div>

                <Field label={ENQUIRY.fields.subject}>
                  <select name="subject" required defaultValue="" className={CONTROL}>
                    <option value="" disabled className="bg-jungle">
                      Select
                    </option>
                    {ENQUIRY.subjects.map((subject) => (
                      <option key={subject} value={subject} className="bg-jungle">
                        {subject}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label={ENQUIRY.fields.message}>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder={ENQUIRY.placeholders.message}
                    className="h-36 w-full resize-none border-0 border-b border-current/25 bg-transparent px-0 py-3 text-[15px] placeholder:text-current/40 focus:border-current/25 focus:outline-none focus:ring-0 [scrollbar-width:thin] [scrollbar-color:rgba(245,240,230,0.35)_transparent]"
                  />
                </Field>

                <label className="flex items-start gap-2 text-[13px] opacity-70">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                    <input type="checkbox" name="terms" required className="h-4 w-4 accent-cream" />
                  </span>
                  {ENQUIRY.terms}
                </label>

                <SubmitButton loading={loading} idle={ENQUIRY.submit} busy={ENQUIRY.sending} className="mt-1 w-full sm:w-auto sm:self-start" />
              </form>
            </>
          )}
        </div>
      </div>
      <div className="relative flex min-w-0 flex-col overflow-y-auto p-6 [scrollbar-width:none] md:h-full md:justify-center md:px-10 md:py-[clamp(20px,5dvh,40px)]">
        <div className="flex flex-col gap-4 md:mt-[clamp(24px,10dvh,96px)]">
          <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-sm shadow-[0_4px_24px_rgba(4,32,26,0.35)] md:aspect-auto md:h-[clamp(200px,44dvh,504px)]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.9113582445484!2d104.92960147020452!3d11.55821209086198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109512fcec13b39%3A0xe0ab8387945c330a!2sAURA%20-%20Phnom%20Penh!5e0!3m2!1sen!2skh!4v1795157484985!5m2!1sen!2skh"
              title="Map: AURA on Bassac Lane, BKK1"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="flex shrink-0 flex-col justify-center gap-5">
            {ctas.map((cta) => (
              <div key={cta.label} className="flex flex-row items-center justify-between gap-3 md:gap-4">
                <p className="min-w-0 flex-1 font-display text-[13px] text-cream/70 leading-[1.25] md:w-auto md:flex-none md:text-2xl md:text-cream">{cta.title}</p>
                {cta.href ? (
                  <Pill href={cta.href} tone="white" className="h-9 w-36 shrink-0 justify-center px-4 text-[12px] md:h-11 md:w-44 md:px-6 md:text-[13px]">
                    {cta.label}
                  </Pill>
                ) : (
                  <PillButton tone="white" onClick={show} className="h-9 w-36 shrink-0 justify-center px-4 text-[12px] md:h-11 md:w-44 md:px-6 md:text-[13px]">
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
