import { LeafMark } from "@/components/ui/LeafMotif";
import { cn } from "@/lib/cn";

/**
 * Printed menu cover standing in for a photo: the brand's forest ground,
 * grain and leaf tile (`.leaf-card`, shared with the Reserve band), an
 * inset rule frame, and the selected menu's name between two bloom rules
 * under the logo's signature dot. Swapped in place of the menu's hero photo
 * in `MenuShell`.
 */
export function MenuCover({ label, className }: { label: string; className?: string }) {
  return (
    <div className={cn("relative flex items-center justify-center overflow-hidden bg-forest", className)}>
      <div className="leaf-card" />
      <LeafMark className="absolute -right-12 -bottom-12 h-64 w-64 text-cream/[0.04] md:h-80 md:w-80" />
      <LeafMark className="absolute -top-12 -left-12 h-64 w-64 rotate-180 text-cream/[0.04] md:h-80 md:w-80" />
      <div className="absolute inset-6 border border-cream/15 md:inset-10" />
      <div className="relative flex flex-col items-center gap-6 px-8 text-center">
        <span className="h-2.5 w-2.5 rounded-full bg-bloom" />
        <span className="h-px w-16 bg-bloom" />
        <span className="font-display text-4xl leading-tight text-cream md:text-6xl">{label}</span>
        <span className="h-px w-16 bg-bloom" />
      </div>
    </div>
  );
}
