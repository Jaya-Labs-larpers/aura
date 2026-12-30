"use client";

import { useLenis } from "lenis/react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useReservation } from "@/components/features/reservation/ReservationProvider";
import { PillButton } from "@/components/ui/Buttons";
import { CloseIcon } from "@/components/ui/Icons";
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
 * another in one continuous page scroll, each dish on its own white paper card. From md up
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
                    "grid grid-cols-1 items-start gap-5 xl:grid-cols-2",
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
 * A dish as its own card: name, description and, at the foot, the price; the photo fills the right
 * edge from top to bottom. Every card has the same height, with room for a long name and two
 * lines of description. A longer description fades out into "view more", and a tap opens that card
 * only. A tap on the photo opens it full screen instead.
 */
function DishCard({ item }: { item: MenuItem }) {
  const [zoomed, setZoomed] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const text = useRef<HTMLParagraphElement>(null);
  const slot = { label: item.name, photo: item.photo };
  // Wider than the box: a landscape photo cropped to a tall box is drawn at the box's height.
  const photo = <Photo slot={slot} sizes="320px" bare className="absolute inset-0 size-full" />;

  useEffect(() => {
    const p = text.current;
    if (!p || expanded) return;
    const observer = new ResizeObserver(() => setOverflows(p.scrollHeight > p.clientHeight + 1));
    observer.observe(p);
    return () => observer.disconnect();
  }, [expanded]);

  return (
    <article className="paper flex min-h-[160px] overflow-hidden rounded-[4px] font-display text-ink shadow-[0_2px_4px_rgb(0_0_0/0.25)] [--font-display:var(--font-heritage),Georgia,serif] md:min-h-[168px]">
      <div
        // The button's own click bubbles up to here, so the text and the button toggle once.
        onClick={overflows ? () => setExpanded(!expanded) : undefined}
        className={cn("flex min-w-0 flex-1 flex-col p-2.5 md:p-3", overflows && "cursor-pointer")}
      >
        <h3 className="text-lg leading-[1.2] font-semibold wrap-break-word md:text-xl md:leading-[1.2] xl:text-lg xl:leading-[1.2] 2xl:text-xl 2xl:leading-[1.2]">{item.name}</h3>
        {item.description && (
          <div className="relative mt-2 text-base leading-[21px]">
            {/* The end of the last line fades out to make room for the button on that same line. */}
            <p
              ref={text}
              className={cn(
                "text-ink/70",
                !expanded && "line-clamp-2",
                overflows &&
                  !expanded &&
                  "mask-no-repeat [mask-image:linear-gradient(black,black),linear-gradient(to_left,transparent_3.75rem,black_5.25rem)] [mask-position:top,bottom] [mask-size:100%_calc(100%-1lh),100%_1lh]",
              )}
            >
              {item.description}
            </p>
            {overflows && (
              <button
                type="button"
                aria-expanded={expanded}
                className={cn("text-[13px] leading-[21px] font-medium text-ink", expanded ? "mt-1" : "absolute right-0 bottom-0")}
              >
                {expanded ? "view less" : "view more"}
              </button>
            )}
          </div>
        )}
        <p className="mt-auto pt-2 text-right text-base leading-none font-bold md:text-xl md:leading-none">
          {item.price.replace(/\.00$|(?<=\.\d)0$/, "")}
        </p>
      </div>
      {hasPhoto(slot) ? (
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => setZoomed(true)}
          className="relative w-[100px] shrink-0 cursor-zoom-in focus-visible:-outline-offset-2 md:w-[180px] xl:w-[130px]"
        >
          {photo}
        </button>
      ) : (
        <div className="relative w-[100px] shrink-0 md:w-[180px] xl:w-[130px]">{photo}</div>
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
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 m-0 flex h-dvh max-h-none w-full max-w-none cursor-default items-center justify-center bg-black/90 p-6 outline-none backdrop-blur-xs"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-cream/50 bg-jungle/40 text-cream backdrop-blur-md transition-colors duration-300 hover:border-cream hover:bg-jungle/70 sm:top-8 sm:right-6 sm:h-12 sm:w-12 md:right-8 lg:right-12"
      >
        <CloseIcon className="h-5 w-5" />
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
