import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// text-[16px]: iOS Safari auto-zooms the page in on focus for any text input under 16px,
// then snaps back on blur — the "screen pulling back to zoom out" mobile bug.
export const INPUT =
  "w-full rounded-none border-0 border-b border-current/25 bg-transparent px-0 py-3 text-[16px] placeholder:text-current/40 transition-colors focus:border-current focus:outline-none focus:ring-0 aria-invalid:border-bloom aria-invalid:focus:border-bloom [color-scheme:dark]";

/**
 * Every control in an enquiry form at one fixed height. A native <select>
 * lays out ~2px shorter than a text input with the same padding, which is
 * enough to throw row underlines out of line; a fixed height removes the
 * difference. (`INPUT` itself stays height-less because textareas share it.)
 */
export const CONTROL = cn(
  "h-12 w-full rounded-none border-0 border-b border-current/25 bg-transparent px-0 py-3 text-[16px] placeholder:text-current/40 focus:border-current/25 focus:outline-none focus:ring-0",
);

export function Field({ label, className, children }: { label: ReactNode; className?: string; children: ReactNode }) {
  return (
    <label className={cn("relative flex flex-col", className)}>
      {/* flex-col (not block) so a <select>'s inline-level box doesn't pick up baseline descender space the button/input boxes don't — that mismatch is what throws the underlines out of line. */}
      <span className="text-[11px] font-medium tracking-[0.2em] uppercase opacity-60">{label}</span>
      {children}
    </label>
  );
}

/**
 * Replaces the native "please fill out this field" bubble, themed in `bloom`. Absolutely
 * positioned so it overlays instead of shifting layout (parent `Field` is `relative`).
 * Clamped to the field's own width and one line (`truncate`) so it can never spill sideways
 * into a neighboring field or grow tall enough to reach the row below, on any viewport.
 */
export function FieldError({ children }: { children?: string }) {
  if (!children) return null;
  return <p className="absolute top-full left-0 right-0 z-10 mt-0.5 truncate text-[12px] leading-none text-bloom">{children}</p>;
}

export function SubmitButton({
  loading,
  idle,
  busy,
  variant = "dark",
  className,
}: {
  loading: boolean;
  idle: string;
  busy: string;
  /** "dark" for a cream button on a green card (default); "light" for an ink button on the glaze ground. */
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-full border px-8 text-[13px] font-medium transition-colors duration-500 ease-out-expo disabled:cursor-wait disabled:opacity-70",
        variant === "light"
          ? "border-ink bg-ink text-glaze hover:border-ink/70 hover:bg-transparent hover:text-ink"
          : "border-cream bg-cream text-jungle hover:border-forest hover:bg-forest hover:text-cream",
        className,
      )}
    >
      {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />}
      {loading ? busy : idle}
    </button>
  );
}

export function Notice({
  tone = "ok",
  variant = "dark",
  children,
}: {
  tone?: "ok" | "warn";
  /** "dark" for the green card (default); "light" for the glaze ground. */
  variant?: "dark" | "light";
  children: ReactNode;
}) {
  return (
    <p
      role="status"
      className={cn(
        "border-l-2 py-2 pl-4 text-sm",
        variant === "light"
          ? tone === "ok"
            ? "border-rim text-ink/80"
            : "border-bloom text-ink/80"
          : tone === "ok"
            ? "border-emerald-300 text-emerald-100"
            : "border-bloom text-cream/80",
      )}
    >
      {children}
    </p>
  );
}

/**
 * Frontend-only submit: shows the loading state, then a local confirmation.
 * Swap this for a real request when a booking backend is connected.
 */
export function fakeSubmit(done: () => void, ms = 1100) {
  window.setTimeout(done, ms);
}
