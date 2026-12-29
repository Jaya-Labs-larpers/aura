"use client";

import { useLenis } from "lenis/react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useReservation } from "@/components/features/reservation/ReservationProvider";
import { PillButton } from "@/components/ui/Buttons";
import { hasPhoto, Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import type { MenuCategory, MenuItem, Slot } from "@/content/types";
import { cn } from "@/lib/cn";
import { subscribeScroll } from "@/lib/scroll";

interface MenuTabsProps {
  title: string;
  menus: { key: string; label: string }[];
  categories: MenuCategory[];
}

/**
 * Title and Food/Drinks tabs over a category list and the open menu's dishes, one category after
 * another in one continuous page scroll, each category's dishes on a white paper sheet. From md up
 * title, tabs and list stay pinned, as does
 * the heading of the category in view; the list marks where the page is and jumps to a category on
 * click. Dishes vanish where they pass under the pinned boxes (`.ground-fixed`). Below md there is
 * no list; the title box and the category heading stay pinned, painting their own ground
 * (`.ground-pinned`).
 * From md up title and list let go when the foot of the list's last name meets the bottom edge of
 * the last card, and scroll away together; below, when the last card has passed. Each pinned box
 * does that with a bottom margin, taken back by the next box's negative top margin.
 * Every category stays in the DOM, and `/menu#<key>` opens on that category.
 */
export function MenuTabs({ title, menus, categories }: MenuTabsProps) {
  const [menu, setMenu] = useState(categories[0].menu);
  const [active, setActive] = useState(categories[0].key);
  const body = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ head: 0, nav: 0 });
  const lenis = useLenis();
  const { show } = useReservation();

  // Open a category's menu and put its heading right under the pinned title. `onlyBack` keeps the
  // page where it is if the heading has not been passed yet.
  const jump = (key: string, onlyBack = false) => {
    const category = categories.find((entry) => entry.key === key);
    if (!category) return;
    flushSync(() => setMenu(category.menu));
    const section = body.current?.querySelector(`[data-category="${key}"]`);
    if (!section || !head.current) return;
    const top = window.scrollY + section.getBoundingClientRect().top - head.current.offsetHeight;
    if (onlyBack && window.scrollY <= top) return;
    if (lenis) lenis.scrollTo(top, { immediate: true });
    else window.scrollTo({ top });
  };

  useEffect(() => {
    const openHash = () => jump(window.location.hash.slice(1));
    // A frame late, so a client-side navigation has settled its own scroll first.
    const frame = requestAnimationFrame(openHash);
    window.addEventListener("hashchange", openHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openHash);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lenis]);

  // Mark the last category whose top has come up to the pinned title.
  useEffect(
    () =>
      subscribeScroll(() => {
        const line = head.current!.offsetHeight + 96;
        const sections = body.current!.querySelectorAll<HTMLElement>("[data-category]:not([hidden])");
        let key = sections[0].dataset.category!;
        sections.forEach((section) => {
          if (section.getBoundingClientRect().top <= line) key = section.dataset.category!;
        });
        setActive(key);
      }),
    [menu],
  );

  // The pinned offsets below follow the header's and list's real heights.
  useEffect(() => {
    const observer = new ResizeObserver(() =>
      setSize({ head: head.current!.offsetHeight, nav: bar.current!.offsetHeight }),
    );
    observer.observe(head.current!);
    observer.observe(bar.current!);
    return () => observer.disconnect();
  }, []);

  // On short screens the list scrolls on its own: keep the marked name in view.
  useEffect(() => {
    const nav = bar.current;
    const name = nav?.querySelector<HTMLElement>("[aria-current]");
    if (nav && name) nav.scrollTop = name.offsetTop - (nav.clientHeight - name.offsetHeight) / 2;
  }, [active]);

  const select = (key: string, onlyBack = false) => {
    window.history.replaceState(null, "", `#${key}`);
    jump(key, onlyBack);
  };

  return (
    <div style={{ "--head": `${size.head}px`, "--nav": `${size.nav}px` } as CSSProperties}>
      <div
        ref={head}
        className="ground-fixed sticky top-0 z-40 mb-(--nav) pt-20 md:mb-[calc(var(--nav)+86px)] md:pt-24 md:pb-8"
      >
        <div aria-hidden className="ground-pinned md:hidden" />
        <div className="grid grid-cols-1 gap-6 px-6 md:grid-cols-[1fr_2fr] md:items-end md:gap-0 md:pr-0 md:pl-8 lg:pl-16">
          <div className="flex items-center justify-between gap-4 md:block">
            <h1 className="font-display text-4xl leading-none md:pr-6 md:pb-3 md:text-5xl">{title}</h1>
            {/* Phones only: booking within reach without scrolling to the end of the menu. */}
            <PillButton onClick={show} className="h-9 shrink-0 px-5 md:hidden">
              Book a table
            </PillButton>
          </div>
          <div className="flex gap-x-8 border-b border-cream/15">
            {menus.map((entry) => (
              <button
                key={entry.key}
                type="button"
                onClick={() => select(categories.find((category) => category.menu === entry.key)!.key, true)}
                aria-current={menu === entry.key || undefined}
                className={cn(
                  "-mb-px border-b-2 pb-3 text-base font-normal whitespace-nowrap transition-colors duration-300 ease-out-expo md:text-lg",
                  menu === entry.key ? "border-cream text-cream" : "border-transparent text-cream/40 hover:text-cream/70",
                )}
              >
                {entry.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div ref={body} className="-mt-(--nav) md:-mt-[calc(var(--nav)+86px)] md:grid md:grid-cols-[1fr_2fr] md:items-start md:pl-8 lg:pl-16">
        {/* A sticky box stops where its bottom margin meets the end of the grid. The last card ends
            96px (`pb-24`) above that and the last name's letters end 10px above the list's own
            bottom, so an 86px margin releases the list with the two level. */}
        <nav
          ref={bar}
          aria-label="Menu categories"
          className="ground-fixed sticky top-(--head) z-40 hidden [scrollbar-width:none] md:mb-[86px] md:block md:pt-4 md:max-h-[calc(100dvh-var(--head)-1rem)] md:overflow-y-auto md:pr-6"
        >
          <div className="flex flex-col gap-4">
            {categories.map((category) => (
              <button
                key={category.key}
                type="button"
                hidden={category.menu !== menu}
                onClick={() => select(category.key)}
                aria-current={active === category.key || undefined}
                className={cn(
                  "border-l-[3px] py-1 pl-4 text-left font-display text-2xl transition-colors duration-300 ease-out-expo",
                  active === category.key
                    ? "border-cream text-cream"
                    : "border-transparent text-cream/45 hover:border-cream/40 hover:text-cream/80",
                )}
              >
                {category.title}
              </button>
            ))}
          </div>
        </nav>

        <div className="px-6 pt-8 pb-24 md:pt-0 md:pr-8 md:pl-0 lg:pr-16">
          {categories.map((category, c) => {
            const first = categories[c - 1]?.menu !== category.menu;
            // Only a menu's last heading has to let go level with the list.
            const last = categories[c + 1]?.menu !== category.menu;
            return (
              <section
                key={category.key}
                data-category={category.key}
                aria-label={category.title}
                hidden={category.menu !== menu}
                className={cn(!first && "mt-12")}
              >
                {/* Pinned under the title until the next category pushes it off. 88px tall from md, so the
                    last one lets go level with the list: list height less 10px and 88px. */}
                <div
                  className={cn(
                    "sticky top-(--head) z-30 -mx-6 mb-3 h-[72px] ground-fixed md:h-[88px] md:px-6 md:pb-4",
                    last ? "md:mb-[max(0px,calc(var(--nav)-98px))]" : "md:mb-2",
                  )}
                >
                  <div aria-hidden className="ground-pinned md:hidden" />
                  <div className="flex h-full items-center gap-4 px-6 md:px-0">
                    <h2 className="font-display text-3xl leading-[1.1] md:text-4xl">{category.title}</h2>
                    <div className="h-px grow bg-gradient-to-r from-bloom/50 to-transparent" />
                  </div>
                </div>
                <div
                  className={cn(
                    "paper grid grid-cols-1 px-4 text-ink md:pr-4 md:pl-6",
                    last && "md:mt-[calc(8px-max(0px,var(--nav)-98px))]",
                  )}
                >
                  {category.items.map((item, i) => (
                    // Fade only: a card that slides in would break the level line on a fast scroll.
                    <Reveal variant="fade" key={`${item.name}-${i}`} delay={(i % 2) * 90}>
                      <DishCard item={item} />
                    </Reveal>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * A dish card with its photo inset at the top right: a 96px square on phones, 200×160 from md. The
 * name shows in full and the description sits at the card's foot, one blank line under the name at
 * least, with the same space below as above the name. From md up the description shows in full; on
 * phones it stops at two lines, and a card with more to read opens on tap: only that card grows,
 * and the photo and text hold their place. A tap on the photo opens it full screen instead.
 */
function DishCard({ item }: { item: MenuItem }) {
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const slot = { label: item.name, photo: item.photo };
  const text = useRef<HTMLParagraphElement>(null);
  const clamped = overflows && !expanded;
  // The gap over the description on the closed card, kept while open so the text holds its place.
  const [gap, setGap] = useState(0);
  const block = useRef<HTMLDivElement>(null);
  const toggle = () => {
    const el = block.current!;
    const above = el.previousElementSibling as HTMLElement;
    if (!expanded) setGap(el.offsetTop - above.offsetTop - above.offsetHeight);
    setExpanded(!expanded);
  };

  useEffect(() => {
    const p = text.current;
    if (!p || expanded) return;
    const observer = new ResizeObserver(() => setOverflows(p.scrollHeight > p.clientHeight + 1));
    observer.observe(p);
    return () => observer.disconnect();
  }, [expanded]);

  return (
    <article
      // The button's own click bubbles up to here, so the whole card and the button toggle once.
      onClick={overflows ? toggle : undefined}
      className={cn(
        "flex overflow-hidden border-b border-ink/15 font-display [--font-display:var(--font-heritage),Georgia,serif]",
        // Fits a two-line name on phones, and the photo with its margins from md.
        "min-h-[132px] md:min-h-[194px]",
        overflows && "cursor-pointer",
      )}
    >
      <div className="flex min-w-0 flex-1 flex-col py-3 pr-3 md:py-4 md:pr-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-base leading-snug text-balance wrap-break-word md:text-lg lg:text-[22px] xl:text-[26px]">{item.name}</h3>
          <span className="w-8 shrink-0 text-right text-base font-medium text-bloom md:w-auto">{item.price.replace(/\.00$|(?<=\.\d)0$/, "")}</span>
        </div>
        {/* On phones the description stops short of the price column: its 32px and the 12px gap. */}
        {item.description && (
          <div
            ref={block}
            style={expanded ? { marginTop: gap } : undefined}
            className={cn("pt-[23px] pr-11 text-base leading-[23px] md:pr-0 md:text-[17px]", !expanded && "mt-auto")}
          >
            <div className="relative">
              {/* The end of the last line fades out to make room for the button on that same line. */}
              <p
                ref={text}
                className={cn(
                  "text-ink/65",
                  !expanded && "max-md:line-clamp-2",
                  clamped &&
                    "mask-no-repeat [mask-image:linear-gradient(black,black),linear-gradient(to_left,transparent_3.75rem,black_5.25rem)] [mask-position:top,bottom] [mask-size:100%_calc(100%-1lh),100%_1lh]",
                )}
              >
                {item.description}
              </p>
              {overflows && (
                <button
                  type="button"
                  aria-expanded={expanded}
                  className={cn("text-[13px] leading-[23px] font-medium text-bloom/60 transition-colors hover:text-bloom", expanded ? "mt-1" : "absolute right-0 bottom-0")}
                >
                  {expanded ? "view less" : "view more"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      {/* Same 16px above, below and beside it. Top-aligned, so the photo stays put when the card opens. */}
      {hasPhoto(slot) ? (
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={(event) => {
            event.stopPropagation();
            setZoomed(true);
          }}
          className="my-4 size-26 shrink-0 cursor-zoom-in self-start md:h-44 md:w-[220px]"
        >
          <Photo slot={slot} sizes="(min-width: 768px) 220px, 104px" className="size-full rounded-lg outline-1 -outline-offset-1 outline-ink/10" />
        </button>
      ) : (
        <Photo slot={slot} sizes="104px" bare className="my-4 size-26 shrink-0 self-start rounded-lg outline-1 -outline-offset-1 outline-ink/10 md:h-44 md:w-[220px]" />
      )}
      {zoomed && <Lightbox slot={slot} onClose={() => setZoomed(false)} />}
    </article>
  );
}

/** A dish photo full screen over a dimmed page. Closes on the button, Escape or a click beside the photo. */
function Lightbox({ slot, onClose }: { slot: Slot; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    dialog.current!.showModal();
    // Onto the dialog itself, so the close button does not open wearing a focus ring.
    dialog.current!.focus();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [lenis]);

  return (
    <dialog
      ref={dialog}
      aria-label={slot.label}
      data-lenis-prevent
      tabIndex={-1}
      onClose={onClose}
      // Kept from the card underneath, which would open or close on it.
      onClick={(event) => {
        event.stopPropagation();
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 m-0 flex h-dvh max-h-none w-full max-w-none cursor-default items-center justify-center bg-black/90 p-6 outline-none backdrop-blur-xs"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-5 right-6 grid size-11 place-items-center rounded-full border border-white/25 bg-white/10 text-2xl leading-none text-white transition-colors hover:bg-bloom"
      >
        ×
      </button>
      <Photo
        slot={slot}
        sizes="92vw"
        eager
        className="h-auto max-h-[88vh] w-auto max-w-[92vw] rounded-xl shadow-2xl motion-safe:animate-[lightbox-in_0.2s_var(--ease-out-expo)]"
      />
    </dialog>
  );
}
