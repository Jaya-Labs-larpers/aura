import { type BadgeIcon, IconBadge } from "@/components/ui/IconBadge";
import { FanIcon, LockIcon, MicIcon, ScreenIcon, SnowflakeIcon, SunIcon, UmbrellaIcon, UsersIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

/**
 * Matches a capacity/feature tag to the icon used for it in AURA's
 * corporate events deck (capacity, air-conditioned, KTV, presentation
 * screen, covered, fan-cooled, semi-private/private, outdoor). Unrecognised
 * tags render as text only.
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
 * in an `IconBadge`. One tag per row, so every badge sits in the same left
 * column on every breakpoint — a wrapped `flex-wrap` row can't guarantee
 * that, since a later row's items start wherever the row before it ended.
 */
export function EventTags({ tags, className, tone = "bright" }: EventTagsProps) {
  return (
    <div className={cn("mt-5 flex flex-col gap-y-3", className)}>
      {tags.map((tag) => {
        const Icon = iconFor(tag);
        return (
          <span key={tag} className="inline-flex items-center gap-2.5">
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
