"use client";

import { useLenis } from "lenis/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { MenuData } from "@/content/types";
import { MenuCover } from "@/components/features/menu/MenuCover";
import { cn } from "@/lib/cn";

/**
 * Shared frame for /menu and /menu/[menu]/[category]: a sticky left list of
 * categories (Amazónico-style) and a right pane that shows `children` — the
 * hub's intro photo, or a category's items.
 */
export function MenuShell({ data, children }: { data: MenuData; children: ReactNode }) {
  const pathname = usePathname().replace(/\/$/, "");
  const lenis = useLenis();

  // Each category is its own page, not a scroll position within one — land on top of it
  // instead of wherever Lenis's virtual scroll happened to be on the page you clicked from.
  // Skips the first render so loading a menu page directly doesn't jump. This is the only
  // thing that moves scroll on these navigations — the category `<Link>`s below pass
  // `scroll={false}` so Next's own built-in scroll-restoration never runs. Next mounts the
  // new page's scroll handler only once this shell's 300ms fade swap finishes (see `content`
  // below), so its decision is always a navigation late and would otherwise fight this one,
  // intermittently leaving the viewport wherever the previous category had scrolled to.
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  const pathCategory = data.categories.find((category) => pathname.endsWith(`/menu/${category.menu}/${category.key}`));
  const [menuKey, setMenuKey] = useState(
    pathCategory?.menu ?? data.menus.find((menu) => menu.default)?.key ?? data.menus[0]?.key,
  );
  // Keeps the selected tab in sync with real navigation (e.g. browser back/forward landing on
  // a category from a different menu) without reverting a same-route tab click — see `active` below.
  useEffect(() => {
    if (pathCategory && pathCategory.menu !== menuKey) setMenuKey(pathCategory.menu);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
  const categories = data.categories.filter((category) => category.menu === menuKey);
  // Only "active" when the URL's category also belongs to the selected tab — otherwise a tab
  // click while viewing another menu's category would leave that stale category's pane showing.
  const active = pathCategory?.menu === menuKey ? pathCategory.key : undefined;

  // On a category page, the right pane is that category's items (`children`). On the hub
  // (no category picked yet), it's a printed cover naming the selected top menu, swapped by
  // `setMenuKey` below — not `children`, which only changes when the category route changes.
  const hubMenu = data.menus.find((menu) => menu.key === menuKey);
  const pane = useMemo(
    () =>
      active ? children : <MenuCover label={hubMenu?.label ?? "Menu"} className="h-[70vh] w-full md:h-full" />,
    [active, children, hubMenu],
  );
  // Identifies the right pane's current content: the route for a category page, or the
  // selected top menu for the hub — so a tab click fades the pane the same way a nav click does.
  const paneKey = active ? pathname : `hub:${menuKey}`;
  // A category page has its own h1 (the category title); the hub has none, so the title takes it.
  const TitleTag = active ? "p" : "h1";

  // Crossfades the right pane across navigation instead of snapping: the old
  // content (hub photo or a category's items) fades out, then the new one fades in.
  const [content, setContent] = useState(pane);
  const [contentVisible, setContentVisible] = useState(true);
  const [renderedKey, setRenderedKey] = useState(paneKey);

  // Same pane: keep content in sync with no fade (e.g. a hover preview ending).
  // Adjusted during render, not an effect, so it takes effect before paint — see
  // https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
  if (paneKey === renderedKey && content !== pane) setContent(pane);

  useEffect(() => {
    if (paneKey === renderedKey) return;
    // Starts the fade-out transition in response to the pane change; the matching fade-in
    // happens via setContent/setContentVisible(true) once the timer below completes.
    setContentVisible(false);
    const timer = setTimeout(() => {
      setRenderedKey(paneKey);
      setContent(pane);
      setContentVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, [pane, paneKey, renderedKey]);

  return (
    // Unset background: shows the body's patterned green ground, same as the home page.
    // Title + tabs are a normal-flow block under the site's fixed header; the sidebar/pane row
    // below fills the rest of the viewport exactly (flex-1 in a h-dvh column) so it meets the
    // screen's bottom and right edges with no gap, and nothing but the item list (inside the
    // pane) scrolls. Mobile keeps normal page scroll and ends right at the pane, no trailing gap.
    <div className="flex flex-col pt-20 text-cream md:h-dvh md:overflow-hidden md:pt-24">
      {/* Same [1fr_2fr] columns as the row below: the title sits over the category list, the
          menu-type tabs over the pane. Three tiers, each with its own marker: the title (largest),
          the tabs (bold sans in a horizontal row, active one underlined on a shared rule), then
          the categories (serif in a vertical list, active one marked by a left rule). */}
      <div className="grid grid-cols-1 gap-6 px-5 md:grid-cols-[1fr_2fr] md:items-end md:gap-0 md:pr-0 md:pl-8 lg:pl-16">
        <TitleTag className="font-display text-4xl leading-none md:pb-3 md:text-5xl">{data.title}</TitleTag>
        <div className="flex gap-x-6 border-b border-cream/15 md:gap-x-8">
          {data.menus.map((menu) => (
            <button
              key={menu.key}
              type="button"
              onClick={() => setMenuKey(menu.key)}
              aria-current={menuKey === menu.key || undefined}
              className={cn(
                "-mb-px border-b-2 pb-3 font-sans text-base font-semibold whitespace-nowrap transition-colors duration-300 ease-out-expo md:text-lg",
                menuKey === menu.key
                  ? "border-cream text-cream"
                  : "border-transparent text-cream/40 hover:text-cream/70",
              )}
            >
              {menu.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-10 md:flex-1 md:grid-cols-[1fr_2fr] md:gap-0 md:overflow-hidden md:pl-8 lg:pl-16">
        <nav aria-label="Menu categories" className="px-5 md:px-0">
          {/* Desktop trims this to Zuma's plain, compact list — smaller type, left-aligned,
              a left rule marking the active category — instead of the large display type
              that's kept for mobile below. Fills the row's full height, same as the pane. */}
          <ul className="space-y-2 md:h-full md:space-y-4 md:overflow-hidden">
            {categories.map((category) => (
              <li key={category.key}>
                <Link
                  href={`/menu/${category.menu}/${category.key}`}
                  scroll={false}
                  aria-current={active === category.key || undefined}
                  className={cn(
                    "block font-display text-3xl leading-tight transition-colors duration-300 ease-out-expo md:border-l-[3px] md:py-1 md:pl-4 md:text-2xl",
                    active === category.key
                      ? "text-cream md:border-cream"
                      : "text-cream/40 hover:text-cream/80 md:border-transparent md:hover:border-cream/40",
                  )}
                >
                  {category.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative min-h-[70vh] md:h-full md:min-h-0 md:overflow-hidden">
          <div className={cn("h-full transition-opacity duration-300 ease-out-expo", contentVisible ? "opacity-100" : "opacity-0")}>
            {content}
          </div>
        </div>
      </div>
    </div>
  );
}
