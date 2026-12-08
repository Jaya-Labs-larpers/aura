"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from "react";
import { ContactMethodPills, PhoneLabel, useContactMethod } from "@/components/features/forms/ContactMethodPills";
import { EnquiryConfirmation } from "@/components/features/forms/EnquiryConfirmation";
import { CONTROL, Field, SubmitButton, fakeSubmit } from "@/components/features/forms/Field";
import { OptionPicker } from "@/components/features/forms/OptionPicker";
import { PhoneField } from "@/components/features/forms/PhoneField";
import { useReservation } from "@/components/features/reservation/ReservationProvider";
import { Eyebrow, Pill, PillButton } from "@/components/ui/Buttons";
import { CheckIcon, CopyIcon } from "@/components/ui/Icons";
import { RevealText } from "@/components/ui/Reveal";
import { DEFAULT_COUNTRY } from "@/content/countries";
import { CONTACT_PAGE } from "@/content/pages";
import { CONTACT } from "@/content/site";
import { cn } from "@/lib/cn";

const ENQUIRY = CONTACT_PAGE.enquiry;

// The embed's `!1d<meters>` segment sets the map's visible span; halving it
// per step approximates one Google Maps zoom level, without a Maps JS API
// key, by just reloading the iframe at a new value. The center never changes
// — the map is pinned in place and can't be panned, only zoomed (mouse wheel
// or pinch), via the pointer-events-none iframe + gesture overlay below.
const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.9113582445484!2d104.92960147020452!3d11.55821209086198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109512fcec13b39%3A0xe0ab8387945c330a!2sAURA%20-%20Phnom%20Penh!5e0!3m2!1sen!2skh!4v1795157484985!5m2!1sen!2skh";
const MAP_BASE_SPAN = 3908.9113582445484;
const ZOOM_MIN = -3;
const ZOOM_MAX = 6;

function spanAtStep(step: number) {
  return MAP_BASE_SPAN * Math.pow(2, -step);
}

function mapSrcAt(step: number) {
  return MAP_SRC.replace(/!1d[\d.]+/, `!1d${spanAtStep(step)}`);
}

interface Point {
  x: number;
  y: number;
}

function pointerDistance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}
function pointerMidpoint(a: Point, b: Point): Point {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

interface EnquirySummary {
  name: string;
  email: string;
  phone: string;
  contactMethod: string;
  subject: string;
}

// Pill radios for "Reach me on" — same shape, animation and fill-order logic
// as the reservation and private-event forms' contact-method pills.
const PILL =
  "inline-flex h-7 shrink-0 cursor-pointer items-center rounded-full border border-cream/30 px-2.5 text-[11px] font-medium tracking-wide transition-colors duration-500 ease-out-expo hover:border-cream has-checked:border-cream has-checked:bg-cream has-checked:text-jungle has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-cream";

// Subtle box, matching the private event form's message-field treatment.
const TEXTAREA =
  "h-24 w-full resize-none rounded-md border border-cream/15 bg-cream/5 px-4 py-3 text-[15px] placeholder:text-cream/40 transition-colors focus:border-cream/30 focus:outline-none focus:ring-0 [scrollbar-width:thin] [scrollbar-color:rgba(245,240,230,0.35)_transparent]";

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
  const contact = useContactMethod();
  const [countryIso2, setCountryIso2] = useState(DEFAULT_COUNTRY.iso2);
  const [subject, setSubject] = useState("");
  const [mapCopied, setMapCopied] = useState(false);
  const [zoomStep, setZoomStep] = useState(0);
  const [mapLoading, setMapLoading] = useState(false);
  const subjectRef = useRef<HTMLButtonElement>(null);
  const formColumnRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapIframeRef = useRef<HTMLIFrameElement>(null);
  const mapTitleRef = useRef<HTMLDivElement>(null);
  // Only wheel/pointer handlers read these; they never drive a render.
  const wheelLockRef = useRef(false);
  const pinchRef = useRef<{ pointers: Map<number, Point>; startDist: number }>({
    pointers: new Map(),
    startDist: 0,
  });

  const stepZoom = (delta: number) => {
    setMapLoading(true);
    setZoomStep((step) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, step + delta)));
  };

  // Mouse wheel zooms in/out; throttled so one wheel tick is one step rather
  // than flooding the iframe with reloads.
  const onMapWheel = (e: ReactWheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (wheelLockRef.current) return;
    wheelLockRef.current = true;
    stepZoom(e.deltaY < 0 ? 1 : -1);
    setTimeout(() => {
      wheelLockRef.current = false;
    }, 180);
  };

  // Two-finger pinch zooms (live scale preview while held, committed as a
  // zoom step on release); a single finger or mouse drag does nothing, so
  // the map's position never moves, only its zoom level.
  const onMapPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const g = pinchRef.current;
    g.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (g.pointers.size === 2) {
      const pts = [...g.pointers.values()];
      g.startDist = pointerDistance(pts[0], pts[1]);
    }
  };

  const onMapPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const g = pinchRef.current;
    if (!g.pointers.has(e.pointerId) || g.pointers.size !== 2) return;
    g.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const rect = mapRef.current?.getBoundingClientRect();
    const el = mapIframeRef.current;
    if (!rect || !el) return;
    const pts = [...g.pointers.values()];
    const scale = pointerDistance(pts[0], pts[1]) / g.startDist;
    const mid = pointerMidpoint(pts[0], pts[1]);
    el.style.transformOrigin = `${mid.x - rect.left}px ${mid.y - rect.top}px`;
    el.style.transform = `scale(${scale})`;
  };

  const onMapPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const g = pinchRef.current;
    if (g.pointers.size === 2) {
      const pts = [...g.pointers.values()];
      const scale = pointerDistance(pts[0], pts[1]) / g.startDist;
      stepZoom(Math.log2(scale));
    }
    g.pointers.delete(e.pointerId);
    if (mapIframeRef.current) mapIframeRef.current.style.transform = "";
  };

  const onMapPointerCancel = (e: ReactPointerEvent<HTMLDivElement>) => {
    pinchRef.current.pointers.delete(e.pointerId);
    if (mapIframeRef.current) mapIframeRef.current.style.transform = "";
  };

  const copyMapUrl = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.googleMaps);
      setMapCopied(true);
      setTimeout(() => setMapCopied(false), 2000);
    } catch {
      // Clipboard API unavailable (e.g. insecure context) — fail silently.
    }
  };

  // Keep the map+CTAs block the same total height as the form column so the
  // two sides align, instead of the map's own fixed/clamp height drifting
  // out of sync. The map grows to fill whatever space the CTAs leave. The
  // "Our Location" title and its margin sit above this block but aren't
  // part of the form column, so they're subtracted from the target height.
  useEffect(() => {
    const formColumn = formColumnRef.current;
    const map = mapRef.current;
    const title = mapTitleRef.current;
    if (!formColumn || !map || !title) return;
    const isDesktop = () => window.matchMedia("(min-width: 768px)").matches;
    const sync = () => {
      const titleGap = title.offsetHeight + parseFloat(getComputedStyle(map.parentElement!).marginTop || "0");
      map.parentElement!.style.height = isDesktop() ? `${Math.max(0, formColumn.offsetHeight - titleGap)}px` : "";
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(formColumn);
    observer.observe(title);
    window.addEventListener("resize", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, [summary]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!contact.ensureChosen()) return;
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
      contact.reset();
      setCountryIso2(DEFAULT_COUNTRY.iso2);
      setSubject("");
    });
  };

  return (
    <section className="relative grid overflow-hidden text-cream md:grid-cols-2">
      <div className="relative flex min-h-svh flex-col justify-center overflow-y-auto px-5 py-10 [scrollbar-width:none] md:min-h-0 md:items-center md:justify-start md:px-8 md:py-[clamp(24px,6dvh,96px)]">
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
                <Eyebrow className="opacity-85">{ENQUIRY.legend}</Eyebrow>

                <Field label={ENQUIRY.fields.name} className="gap-2">
                  <input type="text" name="name" autoComplete="name" required placeholder={ENQUIRY.placeholders.name} className={CONTROL} />
                </Field>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-x-4">
                  <Field label={<PhoneLabel text={ENQUIRY.fields.phone} required={contact.phoneRequired} />} className="gap-2">
                    <PhoneField
                      countryIso2={countryIso2}
                      onCountryChange={setCountryIso2}
                      placeholder={ENQUIRY.placeholders.phone}
                      required={contact.phoneRequired}
                      onChange={contact.onPhoneChange}
                    />
                  </Field>

                  <Field label={ENQUIRY.fields.email} className="gap-2">
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      placeholder={ENQUIRY.placeholders.email}
                      onChange={(event) => contact.onEmailChange(event.target.value)}
                      className={CONTROL}
                    />
                  </Field>
                </div>

                <ContactMethodPills state={contact} legend={ENQUIRY.reachMeOn} methods={ENQUIRY.contactMethods} pillClassName={PILL} />

                <Field label={ENQUIRY.fields.subject} className="gap-2">
                  <OptionPicker
                    ref={subjectRef}
                    name="subject"
                    options={ENQUIRY.subjects.map((subjectOption) => ({ value: subjectOption, label: subjectOption }))}
                    value={subject}
                    onChange={setSubject}
                    ariaLabel="Choose a subject"
                    className={CONTROL}
                  />
                </Field>

                <Field label={ENQUIRY.fields.message} className="gap-2">
                  <textarea name="message" rows={6} placeholder={ENQUIRY.placeholders.message} className={TEXTAREA} />
                </Field>

                <SubmitButton loading={loading} idle={ENQUIRY.submit} busy={ENQUIRY.sending} className="mt-1 w-full sm:w-auto sm:self-end" />
              </form>
            </>
          )}
        </div>
      </div>
      <div className="relative flex min-w-0 flex-col overflow-y-auto p-6 [scrollbar-width:none] md:h-full md:justify-start md:px-10 md:py-[clamp(24px,6dvh,96px)]">
        <div ref={mapTitleRef}>
          <RevealText text={CONTACT_PAGE.map.title} className="font-display text-[28px] leading-[1.15] md:text-3xl" />
        </div>
        <div className="mt-8 flex flex-col gap-4 md:mt-12">
          <div ref={mapRef} className="relative aspect-auto h-[55vh] w-full overflow-hidden rounded-sm border border-cream/10 shadow-[0_4px_24px_rgba(4,32,26,0.35)] md:h-auto md:min-h-[clamp(100px,22dvh,252px)] md:flex-1">
            <iframe
              src={mapSrcAt(zoomStep)}
              onLoad={() => setMapLoading(false)}
              title="Map: AURA on Bassac Lane, BKK1"
              className={cn(
                "pointer-events-none absolute inset-0 h-full w-full border-0 transition-[opacity,transform] duration-500 ease-out-expo motion-reduce:transition-none",
                mapLoading ? "scale-105 opacity-0" : "scale-100 opacity-100",
              )}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <button
              type="button"
              onClick={copyMapUrl}
              className="absolute right-2 top-2 flex h-8 w-[136px] items-center justify-center gap-1.5 rounded-full bg-jungle/80 text-[11px] font-medium text-cream backdrop-blur-sm transition-colors duration-300 hover:bg-bloom/90"
            >
              {mapCopied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
              {mapCopied ? "Copied" : "Copy Location Link"}
            </button>
            <div className="absolute bottom-2 right-2 flex flex-col overflow-hidden rounded-full bg-jungle/80 backdrop-blur-sm">
              <button
                type="button"
                onClick={() => {
                  setMapLoading(true);
                  setZoomStep((step) => Math.min(ZOOM_MAX, step + 1));
                }}
                disabled={zoomStep >= ZOOM_MAX}
                aria-label="Zoom in"
                className="flex h-8 w-8 items-center justify-center text-[15px] font-medium text-cream transition-colors duration-300 hover:bg-bloom/90 disabled:opacity-40 disabled:hover:bg-transparent"
              >
                +
              </button>
              <div className="h-px bg-cream/20" />
              <button
                type="button"
                onClick={() => {
                  setMapLoading(true);
                  setZoomStep((step) => Math.max(ZOOM_MIN, step - 1));
                }}
                disabled={zoomStep <= ZOOM_MIN}
                aria-label="Zoom out"
                className="flex h-8 w-8 items-center justify-center text-[15px] font-medium text-cream transition-colors duration-300 hover:bg-bloom/90 disabled:opacity-40 disabled:hover:bg-transparent"
              >
                −
              </button>
            </div>
          </div>
          <div className="flex shrink-0 flex-col justify-center gap-5">
            {ctas.map((cta) => (
              <div key={cta.label} className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
                <p className="w-full min-w-0 whitespace-nowrap text-center font-display text-[clamp(15px,5vw,19px)] text-cream leading-[1.25] md:w-auto md:text-left md:text-[16px] lg:text-2xl">
                  {cta.title}
                </p>
                <div className="flex w-full items-center justify-center gap-5 md:contents">
                  {cta.learnMore && (
                    <a
                      href={cta.learnMore.href}
                      className="group relative inline-block shrink-0 text-[11px] font-medium tracking-wide text-cream/45 underline underline-offset-4 decoration-cream/30 transition-colors duration-500 ease-out-expo hover:text-cream hover:decoration-cream md:text-[13px] md:text-cream/70"
                    >
                      {cta.learnMore.label}
                    </a>
                  )}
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
