"use client";

import { useLenis } from "lenis/react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { Placeholder } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import type { MenuCategory, MenuItem } from "@/content/types";
import { cn } from "@/lib/cn";

/** Descriptions longer than this are clamped to two lines behind "Show more". */
const CLAMP_AT = 90;

interface MenuTabsProps {
  title: string;
  menus: { key: string; label: string }[];
  categories: MenuCategory[];
}

/**
 * Title and Main/Drink tabs over a category list and one category's card grid. The page has one
 * scroll: title, tabs and list stay pinned (list left from md up, a top bar below), as does the
 * category heading from md up, and cards vanish where they pass under them (`.ground-fixed`).
 * Below md the header box alone paints that ground, for the bar too (`.ground-pinned`).
 * From md up all let go when the foot of the list's last name meets the bottom edge of the last
 * card, and scroll away together; below, when the last card has passed. Each pinned box does that
 * with a bottom margin, taken back by the next box's negative top margin. Every category stays in
 * the DOM, and `/menu#<key>` opens on that category.
 */
export function MenuTabs({ title, menus, categories }: MenuTabsProps) {
  const [active, setActive] = useState(categories[0].key);
  const activeMenu = categories.find((category) => category.key === active)?.menu;
  const body = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ head: 0, nav: 0 });
  const lenis = useLenis();

  const scrollPage = (top: number) => {
    if (lenis) lenis.scrollTo(top, { immediate: true });
    else window.scrollTo({ top });
  };

  // Start the newly opened category at its top. A link opens desktop at the page title.
  const rewind = (fromLink: boolean) => {
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    if (fromLink && desktop) return scrollPage(0);
    if (!body.current || !head.current) return;
    const pinned = head.current.offsetHeight;
    const { top } = body.current.getBoundingClientRect();
    if (fromLink || top < pinned) scrollPage(window.scrollY + top - pinned);
  };

  useEffect(() => {
    const openHash = () => {
      const key = window.location.hash.slice(1);
      if (!categories.some((category) => category.key === key)) return;
      setActive(key);
      rewind(true);
    };
    // A frame late, so a client-side navigation has settled its own scroll first.
    const frame = requestAnimationFrame(openHash);
    window.addEventListener("hashchange", openHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openHash);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories, lenis]);

  // The pinned offsets below follow the header's and list's real heights.
  useEffect(() => {
    const observer = new ResizeObserver(() =>
      setSize({ head: head.current!.offsetHeight, nav: bar.current!.offsetHeight }),
    );
    observer.observe(head.current!);
    observer.observe(bar.current!);
    return () => observer.disconnect();
  }, []);

  // On narrow screens the category bar scrolls sideways: keep the open one in view.
  useEffect(() => {
    const nav = bar.current;
    const tab = nav?.querySelector<HTMLElement>("[aria-current]");
    if (nav && tab) nav.scrollLeft = tab.offsetLeft - (nav.clientWidth - tab.offsetWidth) / 2;
  }, [active]);

  const select = (key: string) => {
    setActive(key);
    window.history.replaceState(null, "", `#${key}`);
    rewind(false);
  };

  return (
    <div style={{ "--head": `${size.head}px`, "--nav": `${size.nav}px` } as CSSProperties}>
      <div
        ref={head}
        className="ground-fixed sticky top-0 z-40 mb-(--nav) pt-20 md:mb-[calc(var(--nav)+86px)] md:pt-24 md:pb-8"
      >
      <div aria-hidden className="ground-pinned md:hidden" />
      <div className="grid grid-cols-1 gap-6 px-6 md:grid-cols-[1fr_2fr] md:items-end md:gap-0 md:pr-0 md:pl-8 lg:pl-16">
        <h1 className="font-display text-4xl leading-none md:pr-6 md:pb-3 md:text-5xl">{title}</h1>
        <div className="flex gap-x-8 border-b border-cream/15">
          {menus.map((menu) => (
            <button
              key={menu.key}
              type="button"
              onClick={() => select(categories.find((category) => category.menu === menu.key)!.key)}
              aria-current={activeMenu === menu.key || undefined}
              className={cn(
                "-mb-px border-b-2 pb-3 text-base font-semibold whitespace-nowrap transition-colors duration-300 ease-out-expo md:text-lg",
                activeMenu === menu.key ? "border-cream text-cream" : "border-transparent text-cream/40 hover:text-cream/70",
              )}
            >
              {menu.label}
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
          className="ground-fixed sticky top-(--head) z-40 overflow-x-auto [scrollbar-width:none] border-b border-cream/10 md:mb-[86px] md:max-h-[calc(100dvh-var(--head)-1rem)] md:overflow-y-auto md:border-0 md:pr-6"
        >
          <div className="flex w-max gap-7 px-6 py-4 whitespace-nowrap md:w-auto md:flex-col md:gap-4 md:p-0 md:whitespace-normal">
            {categories.map((category) => (
              <button
                key={category.key}
                type="button"
                hidden={category.menu !== activeMenu}
                onClick={() => select(category.key)}
                aria-current={active === category.key || undefined}
                className={cn(
                  "border-b-2 pb-2 text-left text-[13px] font-medium tracking-wide transition-colors duration-300 ease-out-expo md:border-b-0 md:border-l-[3px] md:py-1 md:pl-4 md:font-display md:text-2xl md:font-normal md:tracking-normal",
                  active === category.key
                    ? "border-bloom text-cream md:border-cream"
                    : "border-transparent text-cream/45 hover:text-cream/80 md:hover:border-cream/40",
                )}
              >
                {category.title}
              </button>
            ))}
          </div>
        </nav>

        <div className="px-6 pt-8 pb-24 md:pt-0 md:pr-8 md:pl-0 lg:pr-16">
          {categories.map((category) => (
            <section key={category.key} aria-label={category.title} hidden={active !== category.key}>
              {/* 64px tall from md, so it lets go level with the list: list height less 10px and 64px. */}
              <div className="mb-8 flex items-center gap-4 ground-fixed md:sticky md:top-(--head) md:z-30 md:-mx-6 md:mb-[max(0px,calc(var(--nav)-74px))] md:h-16 md:px-6 md:pb-6">
                <h2 className="font-display text-3xl leading-[1.1] md:text-4xl">{category.title}</h2>
                <div className="h-px grow bg-gradient-to-r from-bloom/50 to-transparent" />
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-[calc(8px-max(0px,var(--nav)-74px))] xl:grid-cols-3">
                {category.items.map((item, i) => (
                  // Fade only: a card that slides in would break the level line on a fast scroll.
                  <Reveal variant="fade" key={`${item.name}-${i}`} delay={(i % 3) * 90} className="h-full">
                    <DishCard item={item} />
                  </Reveal>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

function DishCard({ item }: { item: MenuItem }) {
  const [expanded, setExpanded] = useState(false);
  const long = (item.description?.length ?? 0) > CLAMP_AT;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-cream/10 bg-cream/5 p-4 shadow-xl transition-colors duration-300 hover:border-bloom">
      <Placeholder slot={{ label: item.name }} bare className="mb-4 h-56 w-full rounded-xl" />
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-lg leading-snug">{item.name}</h3>
        <span className="text-sm font-medium text-bloom">${item.price}</span>
      </div>
      {item.description && (
        <p className={cn("text-[13px] leading-relaxed text-cream/70", long && !expanded && "line-clamp-2")}>
          {item.description}
        </p>
      )}
      {long && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="mt-2 self-start text-[11px] font-medium tracking-wide text-bloom"
        >
          {expanded ? "Show less" : "Show more"}
        </button>
      )}
    </article>
  );
}
