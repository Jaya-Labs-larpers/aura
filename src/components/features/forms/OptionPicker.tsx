"use client";

import { forwardRef, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { ChevronIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/scroll";

export interface Option {
  value: string;
  label: string;
}

interface OptionPickerProps {
  name: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
  placeholder?: string;
  className?: string;
  /** "dark" for a cream-on-green card or page (default); "light" for the glaze ground. */
  variant?: "dark" | "light";
}

/**
 * Shared custom listbox for single-choice fields across the enquiry forms —
 * contact, reservation, private events — in the same spirit as the phone
 * field's country picker and the date picker: a label trigger that opens a
 * popover of label rows, rather than a plain native <select>. Keeps every
 * field on the same popover treatment and the same scroll/resize anchoring
 * rules instead of relying on browser-styled <option> elements.
 */
export const OptionPicker = forwardRef<HTMLButtonElement, OptionPickerProps>(function OptionPicker(
  { name, options, value, onChange, ariaLabel, placeholder = "Select", className, variant = "dark" },
  ref,
) {
  const dark = variant === "dark";
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const [position, setPosition] = useState<{ top: number; left: number; width: number } | null>(null);
  const [highlighted, setHighlighted] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const reducedMotion = prefersReducedMotion();

  const selected = options.find((option) => option.value === value);

  // Flip upward when there isn't room below (but there is above) — same
  // heuristic as the country and date pickers, against the listbox's capped
  // max-height (max-h-64 plus its padding).
  const computePosition = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const estimatedHeight = 268;
    const upward = rect.bottom + estimatedHeight > window.innerHeight && rect.top > estimatedHeight;
    setOpenUpward(upward);
    setPosition({ left: rect.left, width: rect.width, top: upward ? rect.top - 8 : rect.bottom + 8 });
  };

  const openPopover = () => {
    computePosition();
    setHighlighted(Math.max(0, options.findIndex((option) => option.value === value)));
    setVisible(reducedMotion);
    setOpen(true);
  };

  // Re-anchor to the trigger button on scroll/resize instead of staying
  // pinned to the viewport spot it opened at; close once the trigger scrolls
  // out of view entirely.
  useEffect(() => {
    if (!open) return;
    let ticking = false;
    const onTrack = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const rect = buttonRef.current?.getBoundingClientRect();
        if (!rect || rect.bottom < 0 || rect.top > window.innerHeight) {
          setOpen(false);
          return;
        }
        computePosition();
      });
    };
    window.addEventListener("scroll", onTrack, { passive: true, capture: true });
    window.addEventListener("resize", onTrack);
    return () => {
      window.removeEventListener("scroll", onTrack, { capture: true });
      window.removeEventListener("resize", onTrack);
    };
  }, [open]);

  useEffect(() => {
    if (!open || reducedMotion) return;
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, [open, reducedMotion]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (popoverRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const pick = (optionValue: string) => {
    onChange(optionValue);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onButtonKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (!open && (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openPopover();
      return;
    }
    if (!open) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlighted((i) => Math.min(i + 1, options.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlighted((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (options[highlighted]) pick(options[highlighted].value);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        ref={(node) => {
          buttonRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        onClick={() => (open ? setOpen(false) : openPopover())}
        onKeyDown={onButtonKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(className, "flex items-center gap-2 text-left")}
      >
        <span className={cn("flex-1 truncate", !selected && "text-current/40")}>{selected?.label ?? placeholder}</span>
        <ChevronIcon className="h-3.5 w-3.5 shrink-0 opacity-60" />
      </button>
      <input type="hidden" name={name} value={value} />

      {open && position && (
        <div style={{ position: "fixed", top: position.top, left: position.left, width: position.width }} className="z-20">
          <div className={cn(openUpward && "-translate-y-full")}>
            <div
              ref={popoverRef}
              role="listbox"
              aria-label={ariaLabel}
              className={cn(
                "flex max-h-64 flex-col gap-0.5 overflow-y-auto rounded-xl p-1.5 shadow-lg ring-1 [scrollbar-width:thin]",
                dark
                  ? "bg-jungle text-cream ring-cream/15 [scrollbar-color:rgba(245,240,230,0.35)_transparent]"
                  : "bg-glaze text-ink ring-ink/10 [scrollbar-color:rgba(16,35,30,0.3)_transparent]",
                !reducedMotion && "transition-[opacity,transform] duration-300 ease-out-expo",
                visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
              )}
            >
              {options.map((option, index) => (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={option.value === value}
                  onMouseEnter={() => setHighlighted(index)}
                  onClick={() => pick(option.value)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[14px] transition-colors",
                    index === highlighted ? (dark ? "bg-cream/10" : "bg-ink/10") : dark ? "hover:bg-cream/5" : "hover:bg-ink/5",
                  )}
                >
                  <span className="flex-1 truncate">{option.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
