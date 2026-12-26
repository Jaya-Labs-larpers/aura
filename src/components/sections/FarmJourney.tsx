"use client";

import { useLenis } from "lenis/react";
import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import type { FarmJourney as FarmJourneyContent } from "@/content/types";
import { Eyebrow, TextLink } from "@/components/ui/Buttons";
import { FarmMap, type FarmMapHandle } from "@/components/ui/FarmMap";
import { Photo } from "@/components/ui/Photo";
import { clamp, prefersReducedMotion, smoothstep, subscribeScroll } from "@/lib/scroll";

type Props = FarmJourneyContent;

const STEPS = 4;

/** Per-stage DOM nodes the scroll loop animates directly (no React state per frame). */
interface StageRefs {
  text: HTMLElement[];
  photo: HTMLElement[];
}

function hideStyle(): CSSProperties {
  return { opacity: 0, pointerEvents: "none" };
}

/** One stretch of the progress rail, between two diamonds (so no label needs a backing). */
function RailSegment({ index, axis }: { index: number; axis: "x" | "y" }) {
  return (
    <span className={axis === "y" ? "relative my-1 ml-[5px] w-px flex-1 bg-cream/15" : "relative mx-1 h-px flex-1 bg-cream/15"}>
      <span
        data-rail-fill={index}
        data-axis={axis}
        className={`absolute inset-0 bg-bloom ${axis === "y" ? "origin-top" : "origin-left"}`}
        style={{ transform: axis === "y" ? "scaleY(0)" : "scaleX(0)" }}
      />
    </span>
  );
}

/**
 * Farm to Table, one full-screen card: the pasture→plate statement and the
 * farm→AURA map pin to the viewport while four stages (`stages`) crossfade in
 * as the card scrolls past. See docs/farm-to-table-build-handover.md.
 */
export function FarmJourney({ id, eyebrow, title, titleEm, text, cta, map, stages }: Props) {
  const section = useRef<HTMLElement>(null);
  const mapHandleDesktop = useRef<FarmMapHandle>(null);
  const mapHandleMobile = useRef<FarmMapHandle>(null);
  const stageRefs = useRef<StageRefs[]>(
    Array.from({ length: stages.length }, () => ({ text: [], photo: [] })),
  );
  const railDiamonds = useRef<HTMLButtonElement[][]>(Array.from({ length: stages.length }, () => []));
  const railNames = useRef<HTMLElement[][]>(Array.from({ length: stages.length }, () => []));
  const lenis = useLenis();

  useEffect(() => {
    const el = section.current;
    if (!el || prefersReducedMotion()) return;
    let lastStep = -1;
    const fills = el.querySelectorAll<HTMLElement>("[data-rail-fill]");

    const applyStep = (step: number) => {
      if (step === lastStep) return;
      lastStep = step;
      stageRefs.current.forEach((refs, i) => {
        const active = i === step;
        refs.text.forEach((node) => {
          node.style.opacity = active ? "1" : "0";
          node.style.transform = active ? "translateY(0)" : "translateY(12px)";
          node.style.pointerEvents = active ? "auto" : "none";
        });
        refs.photo.forEach((node) => {
          node.style.opacity = active ? "1" : "0";
        });
        railDiamonds.current[i]?.forEach((diamond) => {
          const shape = diamond.firstElementChild as HTMLElement | null;
          if (!shape) return;
          if (active) {
            shape.style.backgroundColor = "var(--color-bloom)";
            shape.style.borderColor = "var(--color-bloom)";
          } else if (i < step) {
            shape.style.backgroundColor = "var(--color-cream)";
            shape.style.borderColor = "var(--color-cream)";
          } else {
            shape.style.backgroundColor = "transparent";
            shape.style.borderColor = "var(--color-cream)";
          }
          const name = diamond.querySelector<HTMLElement>("[data-rail-name]");
          if (name) {
            name.style.fontWeight = active ? "600" : "400";
            name.style.color = active ? "var(--color-cream)" : "color-mix(in oklab, var(--color-cream) 60%, transparent)";
          }
        });
        railNames.current[i]?.forEach((name) => {
          name.style.display = active ? "inline" : "none";
        });
      });
    };

    return subscribeScroll(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp(-rect.top / (rect.height - vh));
      const step = Math.min(STEPS - 1, Math.floor(p * STEPS));
      applyStep(step);

      const z = smoothstep(0.18, 0.32, p);
      mapHandleDesktop.current?.setZoom(z);
      mapHandleMobile.current?.setZoom(z);
      const draw = clamp((p - 0.25) / 0.5);
      mapHandleDesktop.current?.setRouteDraw(draw);
      mapHandleMobile.current?.setRouteDraw(draw);

      fills.forEach((node) => {
        const v = clamp(p * (STEPS - 1) - Number(node.dataset.railFill));
        node.style.transform = node.dataset.axis === "y" ? `scaleY(${v})` : `scaleX(${v})`;
      });
    });
  }, []);

  const goToStep = (i: number) => {
    const el = section.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const targetY = window.scrollY + rect.top + (i / STEPS) * (rect.height - window.innerHeight);
    if (lenis) lenis.scrollTo(targetY);
    else window.scrollTo({ top: targetY, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  const registerText = (i: number) => (node: HTMLElement | null) => {
    if (node && !stageRefs.current[i].text.includes(node)) stageRefs.current[i].text.push(node);
  };
  const registerPhoto = (i: number) => (node: HTMLElement | null) => {
    if (node && !stageRefs.current[i].photo.includes(node)) stageRefs.current[i].photo.push(node);
  };
  const registerDiamond = (i: number) => (node: HTMLButtonElement | null) => {
    if (node && !railDiamonds.current[i].includes(node)) railDiamonds.current[i].push(node);
  };
  const registerRailName = (i: number) => (node: HTMLElement | null) => {
    if (node && !railNames.current[i].includes(node)) railNames.current[i].push(node);
  };

  return (
    <section
      ref={section}
      id={id}
      className="relative h-[400svh] motion-reduce:h-auto"
    >
      <div className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden motion-reduce:static motion-reduce:h-auto">
        {/* ---------- Desktop ---------- */}
        <div className="mx-auto hidden h-full max-w-[1312px] grid-cols-[1fr_108px_1fr] gap-9 px-16 py-14 md:grid motion-reduce:h-auto motion-reduce:py-20">
          <div className="flex h-full flex-col">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="mt-3 font-display text-[clamp(30px,calc(24px+0.8vw),40px)] leading-[1.15] font-normal">
              {title}
              <br />
              <em className="not-italic italic">{titleEm}</em>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-[1.6] text-cream/70">{text}</p>
            <FarmMap labels={map.labels} credit={map.credit} ariaLabel={map.label} ref={mapHandleDesktop} className="mt-6 min-h-0 flex-1" />
          </div>

          <div className="mx-auto flex h-full w-fit flex-col items-start">
            {stages.map((stage, i) => (
              <Fragment key={stage.numeral}>
                {i > 0 && <RailSegment index={i - 1} axis="y" />}
                <button
                  ref={registerDiamond(i)}
                  type="button"
                  onClick={() => goToStep(i)}
                  className="group flex items-center gap-2.5 py-1"
                  aria-label={`Go to stage ${stage.numeral}: ${stage.name}`}
                >
                  <span className="block h-[11px] w-[11px] shrink-0 rotate-45 border border-cream bg-transparent transition-colors duration-300" />
                  <span data-rail-name className="text-[11px] tracking-[0.08em] text-cream/60 transition-colors duration-300">
                    {stage.name}
                  </span>
                </button>
              </Fragment>
            ))}
          </div>

          <div className="relative grid h-full items-center motion-reduce:items-stretch">
            {stages.map((stage, i) => (
              <div
                key={stage.numeral}
                className="[grid-area:1/1] motion-reduce:static motion-reduce:mb-16 motion-reduce:[grid-area:auto]"
              >
                <div
                  ref={registerPhoto(i)}
                  className="aspect-[560/340] max-h-[34svh] w-full transition-opacity duration-[600ms] ease-out-expo motion-reduce:opacity-100"
                  style={i === 0 ? undefined : hideStyle()}
                >
                  <Photo slot={stage.slot} sizes="(min-width: 768px) 44vw, 90vw" className="h-full w-full" />
                </div>
                <div
                  ref={registerText(i)}
                  className="mt-6 transition-[opacity,transform] duration-[400ms] ease-out-expo motion-reduce:translate-y-0 motion-reduce:opacity-100"
                  style={i === 0 ? undefined : { ...hideStyle(), transform: "translateY(12px)" }}
                >
                  <Eyebrow>{stage.eyebrow}</Eyebrow>
                  <h3 className="mt-2 font-display text-[32px] leading-[1.2]">{stage.title}</h3>
                  <p className="mt-3 text-[16px] leading-[1.6] text-cream/70">{stage.body}</p>
                  <div className="mt-6 flex items-center justify-between text-[11px] tracking-[0.1em] text-cream/50 uppercase">
                    <span>
                      {String(i + 1).padStart(2, "0")} / {String(stages.length).padStart(2, "0")}
                    </span>
                    {i === stages.length - 1 ? (
                      <TextLink href={cta.href} className="lowercase tracking-normal">
                        {cta.label}
                      </TextLink>
                    ) : (
                      <span>Scroll</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- Mobile ---------- */}
        <div className="flex h-full flex-col px-5 py-5 md:hidden motion-reduce:h-auto">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-2 font-display text-[28px] leading-[1.15] font-normal">
            {title}
            <br />
            <em className="not-italic italic">{titleEm}</em>
          </h2>
          <p className="mt-3 hidden text-[14px] leading-[1.5] text-cream/70 md:block">{text}</p>

          <FarmMap labels={map.labels} credit={map.credit} ariaLabel={map.label} ref={mapHandleMobile} className="mt-3 aspect-[342/190] max-h-[16svh] w-full shrink-0" />

          <div className="mt-2 flex shrink-0 items-center px-1">
            {stages.map((stage, i) => (
              <Fragment key={stage.numeral}>
                {i > 0 && <RailSegment index={i - 1} axis="x" />}
                <button
                  ref={registerDiamond(i)}
                  type="button"
                  onClick={() => goToStep(i)}
                  className="flex items-center gap-1.5 px-1"
                  aria-label={`Go to stage ${stage.numeral}: ${stage.name}`}
                >
                  <span className="block h-[9px] w-[9px] shrink-0 rotate-45 border border-cream bg-transparent transition-colors duration-300" />
                  <span ref={registerRailName(i)} className="hidden text-[10px] tracking-[0.08em] text-cream/70">
                    {stage.name}
                  </span>
                </button>
              </Fragment>
            ))}
          </div>

          <div className="relative mt-2 grid flex-1">
            {stages.map((stage, i) => (
              <div key={stage.numeral} className="[grid-area:1/1] motion-reduce:static motion-reduce:mb-12 motion-reduce:[grid-area:auto]">
                <div
                  ref={registerPhoto(i)}
                  className="aspect-[342/150] w-full max-h-[14svh] transition-opacity duration-[600ms] ease-out-expo motion-reduce:opacity-100"
                  style={i === 0 ? undefined : hideStyle()}
                >
                  <Photo slot={stage.slot} sizes="90vw" className="h-full w-full" />
                </div>
                <div
                  ref={registerText(i)}
                  className="mt-2 transition-[opacity,transform] duration-[400ms] ease-out-expo motion-reduce:translate-y-0 motion-reduce:opacity-100"
                  style={i === 0 ? undefined : { ...hideStyle(), transform: "translateY(12px)" }}
                >
                  <Eyebrow>{stage.eyebrow}</Eyebrow>
                  <h3 className="mt-1 font-display text-[19px] leading-[1.25]">{stage.title}</h3>
                  <p className="mt-1 text-[13px] leading-[1.45] text-cream/70">{stage.body}</p>
                  {i === stages.length - 1 && (
                    <TextLink href={cta.href} className="mt-2 inline-block">
                      {cta.label}
                    </TextLink>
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
