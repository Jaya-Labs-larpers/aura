"use client";

import { useState } from "react";
import { useReservation } from "@/components/features/reservation/ReservationProvider";
import { Pill, PillButton } from "@/components/ui/Buttons";
import { ChevronIcon } from "@/components/ui/Icons";
import type { ContactAction, ContactInfoItem, ContactLine } from "@/content/types";
import { cn } from "@/lib/cn";

function Line({ line }: { line: ContactLine }) {
  if (typeof line === "string") return <p>{line}</p>;
  return (
    <p>
      {line.map((part, index) =>
        typeof part === "string" ? (
          part
        ) : (
          <a
            key={index}
            href={part.href}
            className="underline underline-offset-4 decoration-cream/40 hover:decoration-cream"
          >
            {part.text}
          </a>
        ),
      )}
    </p>
  );
}

function Actions({ actions }: { actions?: readonly ContactAction[] }) {
  const { show } = useReservation();
  if (!actions?.length) return null;
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2.5">
      {actions.map((action) => {
        if (action.kind === "reserve") {
          return (
            <PillButton key={action.label} onClick={show}>
              {action.label}
            </PillButton>
          );
        }
        if (action.kind === "pill") {
          return (
            <Pill key={action.label} href={action.href} tone="outline">
              {action.label}
            </Pill>
          );
        }
        return (
          <a
            key={action.label}
            href={action.href}
            target={action.external ? "_blank" : undefined}
            rel={action.external ? "noreferrer" : undefined}
            className="text-[13px] font-medium tracking-wide underline underline-offset-4 decoration-cream/40 hover:decoration-cream"
          >
            {action.label}
          </a>
        );
      })}
    </div>
  );
}

/**
 * The Contact page's "Find us" accordion: one row open at a time, Find Us
 * open on load. Height animates via the grid-template-rows trick so the
 * section can grow past one screen without clipping or scrolling.
 */
export function ContactAccordion({ items }: { items: readonly ContactInfoItem[] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="flex flex-col">
      {items.map((item, index) => {
        const open = index === openIndex;
        const buttonId = `find-us-button-${index}`;
        const panelId = `find-us-panel-${index}`;
        return (
          <div key={item.title} className={cn("border-t border-cream/40", index === items.length - 1 && "border-b")}>
            <button
              type="button"
              id={buttonId}
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenIndex(open ? -1 : index)}
              className="grid w-full grid-cols-[1fr_30px] items-center py-6 text-left"
            >
              <span className="font-display text-[18px] leading-[1.2] md:text-2xl">{item.title}</span>
              <ChevronIcon
                className={cn(
                  "h-4 w-4 justify-self-end opacity-70 transition-transform duration-300 ease-out-expo motion-reduce:transition-none",
                  open && "rotate-180",
                )}
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid transition-[grid-template-rows] duration-500 ease-out-expo motion-reduce:transition-none",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="-mt-2 flex flex-col gap-2 pb-6 text-[15px] leading-[22px] text-cream/60">
                  {item.lines.map((line, lineIndex) => (
                    <Line key={lineIndex} line={line} />
                  ))}
                  <Actions actions={item.actions} />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
