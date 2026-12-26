"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import farmMapData from "@/content/farm-map.json";
import type { FarmJourney } from "@/content/types";
import { cn } from "@/lib/cn";

type MapLabels = FarmJourney["map"]["labels"];
type Rect = [number, number, number, number];

const DATA = farmMapData as {
  viewBox: Rect;
  outline: string;
  lake: string;
  rivers: Record<"mekong" | "tonlesap" | "bassac", { d: string; width: number }>;
  route: string;
  points: Record<"farm" | "phnomPenh" | "siemReap" | "lakeLabel" | "mekongLabel" | "countryLabel", { x: number; y: number }>;
  views: { country: Rect; corridor: Rect };
};

const [, , VB_W, VB_H] = DATA.viewBox;

export interface FarmMapHandle {
  /** 0 = country view, 1 = corridor view. */
  setZoom: (z: number) => void;
  /** 0 = undrawn, 1 = fully drawn to Phnom Penh. */
  setRouteDraw: (draw: number) => void;
}

interface FarmMapProps {
  labels: MapLabels;
  credit: string;
  ariaLabel: string;
  className?: string;
  /** Static corridor view, route fully drawn, pin arrived — for prefers-reduced-motion. */
  reduced?: boolean;
}

/** `fill` 0 fits the whole view inside the box (no hard crop on the ground), 1 covers the box. */
function viewTransform(view: Rect, boxW: number, boxH: number, fill: number) {
  const [vx, vy, vw, vh] = view;
  const fit = Math.min(boxW / vw, boxH / vh);
  const scale = boxW && boxH ? fit + (Math.max(boxW / vw, boxH / vh) - fit) * fill : 1;
  return { scale, tx: -vx * scale + (boxW - vw * scale) / 2, ty: -vy * scale + (boxH - vh * scale) / 2 };
}

function lerpRect(a: Rect, b: Rect, t: number): Rect {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t];
}

const LABEL_POINTS = ["farm", "city", "siemReap", "lake", "mekong", "country"] as const;
type LabelKey = (typeof LABEL_POINTS)[number];
const LABEL_SOURCE: Record<LabelKey, keyof typeof DATA.points> = {
  farm: "farm",
  city: "phnomPenh",
  siemReap: "siemReap",
  lake: "lakeLabel",
  mekong: "mekongLabel",
  country: "countryLabel",
};

/**
 * The farm → AURA map: a baked hillshade/tint land raster (`farm-map-land*.webp`)
 * under an inline SVG overlay (outline, lake, rivers, the farm→AURA route) built
 * from `farm-map.json`. `FarmJourney`'s single scroll loop drives this through
 * the imperative handle, so nothing here re-renders per frame.
 */
export const FarmMap = forwardRef<FarmMapHandle, FarmMapProps>(function FarmMap(
  { labels, credit, ariaLabel, className, reduced },
  ref,
) {
  const box = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const routeOver = useRef<SVGPathElement>(null);
  const ppPin = useRef<SVGCircleElement>(null);
  const labelRefs = useRef<Partial<Record<LabelKey, HTMLSpanElement | null>>>({});

  function setZoom(z: number) {
    const el = box.current;
    const lyr = layer.current;
    if (!el || !lyr) return;
    const view = lerpRect(DATA.views.country, DATA.views.corridor, z);
    const { scale, tx, ty } = viewTransform(view, el.clientWidth, el.clientHeight, z);
    lyr.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
    // No fade on the whole country; it comes in as the zoomed land starts to fill the box.
    const lift = (1 - Math.min(1, z * 4)) * 70;
    el.style.maskImage = `radial-gradient(ellipse farthest-side, black ${72 + lift}%, transparent ${100 + lift}%)`;
    for (const key of LABEL_POINTS) {
      const span = labelRefs.current[key];
      if (!span) continue;
      const pt = DATA.points[LABEL_SOURCE[key]];
      span.style.transform = `translate(${pt.x * scale + tx}px, ${pt.y * scale + ty}px)`;
    }
  }

  function setRouteDraw(draw: number) {
    if (routeOver.current) routeOver.current.style.strokeDashoffset = String(1 - draw);
    if (ppPin.current) {
      ppPin.current.classList.toggle("fill-bloom", draw >= 0.98);
      ppPin.current.classList.toggle("fill-ivory", draw < 0.98);
    }
  }

  useImperativeHandle(ref, () => ({ setZoom, setRouteDraw }), []);

  // Reduced motion: no scroll loop drives this map, so lay it out once (and on resize).
  useEffect(() => {
    if (!reduced) return;
    const apply = () => {
      setZoom(1);
      setRouteDraw(1);
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, [reduced]);

  return (
    <figure className={cn("relative isolate overflow-hidden", className)}>
      {/* Edges feathered so the zoomed land melts into the ground instead of ending as a box. */}
      <div
        ref={box}
        className="absolute inset-x-0 top-0 bottom-8 [clip-path:inset(0_2px)] md:bottom-5"
      >
        <div ref={layer} className="absolute top-0 left-0 origin-top-left will-change-transform" style={{ width: VB_W, height: VB_H }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/site/farm-map-land.webp"
            srcSet="/images/site/farm-map-land-2000.webp 2000w, /images/site/farm-map-land.webp 4000w"
            sizes="(min-width: 768px) 50vw, 100vw"
            alt=""
            width={VB_W}
            height={VB_H}
            draggable={false}
            className="block h-full w-full"
          />
          <svg
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
            style={{ overflow: "visible" }}
          >
            <title>{ariaLabel}</title>
            <path d={DATA.outline} fill="none" stroke="var(--color-ink)" strokeOpacity={0.45} strokeWidth={1} vectorEffect="non-scaling-stroke" />
            <path d={DATA.lake} className="fill-river/20 stroke-river/55" strokeWidth={1} vectorEffect="non-scaling-stroke" />
            {(["mekong", "tonlesap", "bassac"] as const).map((key) => (
              <path
                key={key}
                d={DATA.rivers[key].d}
                fill="none"
                className="stroke-river/60"
                strokeWidth={DATA.rivers[key].width}
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
              />
            ))}
            <path
              d={DATA.route}
              fill="none"
              stroke="var(--color-ink)"
              strokeOpacity={0.3}
              strokeWidth={1.2}
              strokeDasharray="3 3"
              vectorEffect="non-scaling-stroke"
            />
            <path
              ref={routeOver}
              d={DATA.route}
              fill="none"
              className="stroke-bloom"
              strokeWidth={2.4}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1}
              vectorEffect="non-scaling-stroke"
            />
            {/* Siem Reap: small ink dot, no icon. */}
            <circle cx={DATA.points.siemReap.x} cy={DATA.points.siemReap.y} r={2} className="fill-ink" vectorEffect="non-scaling-stroke" />
            {/* Farm: bloom dot with a soft ring. */}
            <circle cx={DATA.points.farm.x} cy={DATA.points.farm.y} r={11} className="fill-bloom/40" vectorEffect="non-scaling-stroke" />
            <circle cx={DATA.points.farm.x} cy={DATA.points.farm.y} r={4} className="fill-bloom" vectorEffect="non-scaling-stroke" />
            {/* Phnom Penh: ivory until the route arrives, then bloom. */}
            <circle
              ref={ppPin}
              cx={DATA.points.phnomPenh.x}
              cy={DATA.points.phnomPenh.y}
              r={4}
              className="fill-ivory"
              stroke="var(--color-ink)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      </div>

      {/* Each anchor's outer span is positioned by JS alone (transform = translate(px,py));
          the inner span carries the anchor offset and type, so the two transforms compose
          instead of the JS write clobbering a Tailwind-utility transform on the same node. */}
      <span
        ref={(el) => {
          labelRefs.current.farm = el;
        }}
        className="pointer-events-none absolute top-0 left-0 block"
      >
        <span className="block -translate-y-1/2 translate-x-[14px] font-display text-[12px] text-bloom italic">{labels.farmNote}</span>
      </span>
      <span
        ref={(el) => {
          labelRefs.current.city = el;
        }}
        className="pointer-events-none absolute top-0 left-0 block"
      >
        <span className="block -translate-y-full translate-x-[10px] font-display text-[12px] text-ink/80 italic">{labels.cityNote}</span>
      </span>
      <span
        ref={(el) => {
          labelRefs.current.siemReap = el;
        }}
        className="pointer-events-none absolute top-0 left-0 hidden md:block"
      >
        <span className="block -translate-y-1/2 translate-x-[8px] font-sans text-[10px] tracking-[0.18em] text-ink/75 uppercase">{labels.siemReap}</span>
      </span>
      <span
        ref={(el) => {
          labelRefs.current.lake = el;
        }}
        className="pointer-events-none absolute top-0 left-0 block"
      >
        <span className="block -translate-1/2 font-display text-[12px] text-river italic">{labels.lake}</span>
      </span>
      <span
        ref={(el) => {
          labelRefs.current.mekong = el;
        }}
        className="pointer-events-none absolute top-0 left-0 block"
      >
        <span className="block -translate-1/2 font-display text-[12px] text-river italic">{labels.mekong}</span>
      </span>
      <span
        ref={(el) => {
          labelRefs.current.country = el;
        }}
        className="pointer-events-none absolute top-0 left-0 hidden md:block"
      >
        <span className="block font-sans text-[10px] tracking-[0.18em] text-ink/75 uppercase">{labels.country}</span>
      </span>

      <figcaption className="absolute bottom-0 left-0 pb-[2px] text-[10px] text-cream/50">{credit}</figcaption>
    </figure>
  );
});
