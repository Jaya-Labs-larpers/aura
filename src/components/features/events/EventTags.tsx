"use client";

import { type CSSProperties, useLayoutEffect, useRef, useState } from "react";
import { type BadgeIcon, IconBadge } from "@/components/ui/IconBadge";
import { BulbIcon, FanIcon, LockIcon, MicIcon, MusicIcon, ScreenIcon, SnowflakeIcon, SunIcon, UmbrellaIcon, UsersIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

/**
 * Matches a capacity/feature tag to its icon (capacity, air-conditioned, KTV,
 * screen/TV, covered, fan-cooled, band stage → music notes, custom
 * lighting, semi-private/private, outdoor).
 * Unrecognised tags render as text only.
 */
function iconFor(tag: string): BadgeIcon | null {
  // Tags carry NBSPs and non-breaking hyphens so they never wrap; normalise before matching.
  const t = tag.replace(/ /g, " ").replace(/‑/g, "-").toLowerCase();
  if (t.startsWith("up to") || t.includes("seated") || t.includes("standing")) return UsersIcon;
  if (t.includes("air-conditioned")) return SnowflakeIcon;
  if (t.includes("ktv")) return MicIcon;
  if (t.includes("screen") || t.includes(" tv ") || t.endsWith(" tv")) return ScreenIcon;
  if (t.includes("covered")) return UmbrellaIcon;
  if (t.includes("fan")) return FanIcon;
  if (t.includes("stage")) return MusicIcon;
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
 * in an `IconBadge`.
 *
 * Below `md`: two equal columns, so every row holds two tags, an odd last tag
 * sits alone bottom-left, and both columns line up across rows and sections.
 * The type is smaller so two tags fit side by side from 375px; on narrower
 * phones a long tag wraps onto a second line inside its column.
 *
 * From `md`: columns all as wide as this section's widest tag (tags never wrap),
 * as many as fit. The server render estimates that width from the longest tag;
 * once mounted (and again when the webfont lands or the viewport crosses `md`)
 * it's replaced with the measured one.
 */
export function EventTags({ tags, className, tone = "bright" }: EventTagsProps) {
  const ref = useRef<HTMLDivElement>(null);
  // ~10px per uppercase, tracked 12px character + badge (30px) + gap (10px): a safe overestimate.
  const longest = Math.max(...tags.map((tag) => tag.length));
  const [colWidth, setColWidth] = useState(40 + longest * 10);

  useLayoutEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");
    const measure = () => {
      const items = ref.current?.children;
      if (!items || !desktop.matches) return;
      const widest = Math.max(...Array.from(items, (item) => item.getBoundingClientRect().width));
      if (widest > 0) setColWidth(Math.ceil(widest));
    };
    measure();
    document.fonts?.ready.then(measure);
    desktop.addEventListener("change", measure);
    return () => desktop.removeEventListener("change", measure);
  }, [tags]);

  return (
    <div
      ref={ref}
      className={cn(
        "mt-5 grid grid-cols-2 gap-x-3 gap-y-3 md:grid-cols-[repeat(auto-fill,min(100%,var(--tag-w)))] md:gap-x-6",
        className,
      )}
      style={{ "--tag-w": `${colWidth}px` } as CSSProperties}
    >
      {tags.map((tag) => {
        const Icon = iconFor(tag);
        return (
          <span key={tag} className="flex min-w-0 items-center gap-2 md:inline-flex md:w-max md:gap-2.5">
            {Icon && <IconBadge icon={Icon} tone={tone} />}
            <span
              className={cn(
                "min-w-0 text-[clamp(11px,2.8vw,12px)] leading-[1.35] font-medium tracking-[0.1em] text-balance uppercase md:text-[12px] md:leading-normal md:tracking-[0.18em] md:whitespace-nowrap",
                tone === "ink" ? "text-ink/70" : tone === "muted" ? "text-cream/70" : "text-cream",
              )}
            >
              {/* NBSPs/non-breaking hyphens keep desktop tags on one line; on phones they may wrap as a last resort. */}
              {tag
                .replace(/ /g, " ")
                .replace(/‑/g, "-")
                .replace(/(\d) - (\d)/g, "$1 - $2")}
            </span>
          </span>
        );
      })}
    </div>
  );
}
