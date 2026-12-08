"use client";

import { MinusIcon, PlusIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

const HALF_BUTTON =
  "flex flex-1 items-center justify-center transition-colors duration-300 ease-out-expo hover:bg-jungle disabled:cursor-not-allowed disabled:opacity-30";

interface GuestStepperProps {
  name: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  className?: string;
}

/** Replaces the native number-input spinner for guest counts with a split pill: increase on top, decrease below. */
export function GuestStepper({ name, value, onChange, min = 1, max, className }: GuestStepperProps) {
  const step = (delta: number) => {
    const next = value + delta;
    if (next < min || (max != null && next > max)) return;
    onChange(next);
  };

  return (
    <div className={cn("flex items-center justify-between", className)}>
      <span className="tabular-nums">{value}</span>
      <div className="flex h-8 w-7 shrink-0 flex-col overflow-hidden rounded-full bg-forest text-cream">
        <button
          type="button"
          onClick={() => step(1)}
          disabled={max != null && value >= max}
          aria-label="Increase group size"
          className={HALF_BUTTON}
        >
          <PlusIcon className="h-2.5 w-2.5" />
        </button>
        <div className="h-px w-full bg-cream/30" />
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={value <= min}
          aria-label="Decrease group size"
          className={HALF_BUTTON}
        >
          <MinusIcon className="h-2.5 w-2.5" />
        </button>
      </div>
      <input type="hidden" name={name} value={value} />
    </div>
  );
}
