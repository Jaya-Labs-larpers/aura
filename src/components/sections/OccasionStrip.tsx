"use client";

import { useEffect, useRef } from "react";
import type { OccasionCard } from "@/content/types";
import { Eyebrow } from "@/components/ui/Buttons";
import { ICONS } from "@/components/sections/EventGrid";
import { IconBadge } from "@/components/ui/IconBadge";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { prefersReducedMotion } from "@/lib/scroll";

interface OccasionStripProps {
  eyebrow: string;
  title: string;
  text?: string | readonly string[];
  items: readonly OccasionCard[];
  /** Auto-scroll speed in px per frame. */
  speed?: number;
}

/**
 * The Events page's "Whatever the occasion" grid, rebuilt as `PhotoStrip`'s
 * endless drifting carousel: same loop/drag/hover mechanics, but each card
 * carries its own photo with the icon and copy overlaid, bottom-anchored
 * like `MediaCard`'s caption.
 */
export function OccasionStrip({ eyebrow, title, text, items, speed = 0.22 }: OccasionStripProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const vp = viewport.current;
    const tr = track.current;
    if (!vp || !tr) return;

    const auto = prefersReducedMotion() ? 0 : speed;
    let x = 0;
    let velocity = 0;
    let lastX = 0;
    let dragging = false;
    let hovering = false;
    let visible = false;
    let frame = 0;

    const tick = () => {
      if (!dragging) {
        if (!hovering) x -= auto;
        x += velocity;
        velocity *= 0.94;
        if (Math.abs(velocity) < 0.02) velocity = 0;
      }
      const loop = tr.scrollWidth / 2;
      if (loop > 0) x = ((x % loop) - loop) % loop;
      tr.style.transform = `translate3d(${x}px, 0, 0)`;
      frame = visible ? requestAnimationFrame(tick) : 0;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(tick);
    });
    observer.observe(vp);

    const onDown = (event: PointerEvent) => {
      dragging = true;
      velocity = 0;
      lastX = event.clientX;
      vp.setPointerCapture(event.pointerId);
      vp.dataset.dragging = "";
    };
    const onMove = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      lastX = event.clientX;
      x += dx;
      velocity = dx;
    };
    const onUp = () => {
      dragging = false;
      delete vp.dataset.dragging;
    };
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") hovering = true;
    };
    const onLeave = () => {
      hovering = false;
    };

    vp.addEventListener("pointerdown", onDown);
    vp.addEventListener("pointermove", onMove);
    vp.addEventListener("pointerup", onUp);
    vp.addEventListener("pointercancel", onUp);
    vp.addEventListener("pointerenter", onEnter);
    vp.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      vp.removeEventListener("pointerdown", onDown);
      vp.removeEventListener("pointermove", onMove);
      vp.removeEventListener("pointerup", onUp);
      vp.removeEventListener("pointercancel", onUp);
      vp.removeEventListener("pointerenter", onEnter);
      vp.removeEventListener("pointerleave", onLeave);
    };
  }, [speed]);

  return (
    <section className="relative overflow-hidden py-[clamp(60px,calc(-8.38px+8.9153vw),120px)] text-cream">
      <div className="ground" aria-hidden />
      <Reveal variant="fade" className="relative mx-auto max-w-2xl px-5 text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-4 font-display text-[clamp(28px,calc(19px+1.2vw),40px)] leading-[1.2] font-normal tracking-[0.01em] text-balance">
          {title}
        </h2>
        {text && (
          <p className="mt-3 text-pretty text-[15px] leading-[1.47] text-cream/60">
            {Array.isArray(text)
              ? text.map((line, i) => (
                  <span key={i}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))
              : text}
          </p>
        )}
        <span aria-hidden className="mx-auto mt-7 block h-px w-14 bg-rim" />
      </Reveal>

      <div
        ref={viewport}
        className="relative mt-12 cursor-grab touch-pan-y select-none data-dragging:cursor-grabbing"
      >
        <div ref={track} className="flex w-max gap-4 will-change-transform">
          {[...items, ...items].map((item, i) => {
            const Icon = item.icon && ICONS[item.icon];
            return (
              <div
                key={i}
                aria-hidden={i >= items.length || undefined}
                className="group relative aspect-[5/4] w-[72vw] shrink-0 overflow-hidden bg-moss sm:w-[44vw] lg:w-[34vw] lg:max-w-[560px]"
              >
                <Photo
                  slot={{ label: item.title, photo: item.photo, position: item.position }}
                  sizes="(min-width: 1024px) min(34vw, 560px), (min-width: 640px) 44vw, 72vw"
                  bare
                  className="h-full w-full transition-transform duration-1000 ease-out-expo group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-jungle/90 via-jungle/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 md:p-6">
                  {Icon && <IconBadge icon={Icon} />}
                  <div>
                    <p className="font-display text-xl leading-tight text-cream md:text-2xl">{item.title}</p>
                    <p className="mt-1.5 text-pretty text-[14px] leading-[1.45] text-cream/70">{item.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
