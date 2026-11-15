"use client";

import { type CSSProperties, useLayoutEffect, useRef, useState } from "react";
import { type BadgeIcon, IconBadge } from "@/components/ui/IconBadge";
import { BulbIcon, FanIcon, LockIcon, MicIcon, ScreenIcon, SnowflakeIcon, StageIcon, SunIcon, UmbrellaIcon, UsersIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

/**
 * Matches a capacity/feature tag to the icon used for it in AURA's
 * corporate events deck (capacity, air-conditioned, KTV, presentation
 * screen, covered, fan-cooled, band stage, custom lighting, semi-private/private, outdoor).
 * Unrecognised tags render as text only.
 */
function iconFor(tag: string): BadgeIcon | null {
  // Tags carry NBSPs and non-breaking hyphens so they never wrap; normalise before matching.
  const t = tag.replace(/ /g, " ").replace(/‑/g, "-").toLowerCase();
  if (t.startsWith("up to") || t.includes("seated") || t.includes("standing")) return UsersIcon;
  if (t.includes("air-conditioned")) return SnowflakeIcon;
  if (t.includes("ktv")) return MicIcon;
  if (t.includes("screen")) return ScreenIcon;
  if (t.includes("covered")) return UmbrellaIcon;
  if (t.includes("fan")) return FanIcon;
  if (t.includes("stage")) return StageIcon;
  if (t.includes("lighting")) return BulbIcon;
  if (t.includes("private")) return LockIcon;
  if (t.includes("outdoor")) return SunIcon;
  return null;
}

interface EventTagsProps {
  tags: readonly string[];
  className?: string;
  /** "bright" (default) for the space splits' full-cream tags; "muted" for a dimmer line on dark; "ink" for a glaze card. */
  tone?: "bright" | "muted" | "ink";
}

/**
 * Capacity/feature line under a space title, each tag flagged with its icon
 * in an `IconBadge`. Laid out as a grid whose columns are all as wide as this
 * section's widest tag (tags never wrap inside), so every line starts its
 * tags at the same x and the gap between columns is the same on every line.
 * The server render estimates that width from the longest tag; once mounted
 * (and again when the webfont lands) it's replaced with the measured one.
 */
export function EventTags({ tags, className, tone = "bright" }: EventTagsProps) {
  const ref = useRef<HTMLDivElement>(null);
  // ~10px per uppercase, tracked 12px character + badge (30px) + gap (10px): a safe overestimate.
  const longest = Math.max(...tags.map((tag) => tag.length));
  const [colWidth, setColWidth] = useState(40 + longest * 10);

  useLayoutEffect(() => {
    const measure = () => {
      const items = ref.current?.children;
      if (!items) return;
      const widest = Math.max(...Array.from(items, (item) => item.getBoundingClientRect().width));
      if (widest > 0) setColWidth(Math.ceil(widest));
    };
    measure();
    document.fonts?.ready.then(measure);
  }, [tags]);

  return (
    <div
      ref={ref}
      className={cn("mt-5 grid grid-cols-[repeat(auto-fill,min(100%,var(--tag-w)))] gap-x-6 gap-y-3", className)}
      style={{ "--tag-w": `${colWidth}px` } as CSSProperties}
    >
      {tags.map((tag) => {
        const Icon = iconFor(tag);
        return (
          <span key={tag} className="inline-flex w-max items-center gap-2.5">
            {Icon && <IconBadge icon={Icon} tone={tone} />}
            <span
              className={cn(
                "text-[12px] font-medium tracking-[0.18em] text-balance uppercase",
                tone === "ink" ? "text-ink/70" : tone === "muted" ? "text-cream/70" : "text-cream",
              )}
            >
              {tag}
            </span>
          </span>
        );
      })}
    </div>
  );
}
