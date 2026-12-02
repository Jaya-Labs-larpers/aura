import { notFound } from "next/navigation";
import { Fragment } from "react";
import MENU from "@/content/menu.json";
import type { MenuData, MenuItem } from "@/content/types";
import { LeafTone, PlateLeaf } from "@/components/ui/LeafMotif";
import { Photo } from "@/components/ui/Photo";

const DATA = MENU as MenuData;

const TAG_MARK: Record<NonNullable<MenuItem["tags"]>[number], string> = { chef: "♡", khmer: "♦", v: "(V)" };
const TAG_LABEL: Record<NonNullable<MenuItem["tags"]>[number], string> = {
  chef: "Chef's recommendation",
  khmer: "Khmer speciality",
  v: "Vegetarian",
};

export function generateStaticParams() {
  return DATA.categories.map((category) => ({ menu: category.menu, category: category.key }));
}

export async function generateMetadata({ params }: PageProps<"/menu/[menu]/[category]">) {
  const { menu, category: key } = await params;
  const category = DATA.categories.find((c) => c.key === key && c.menu === menu);
  // Every category page folds its canonical back to the main /menu hub: they're all views
  // of the one menu, not separate documents search engines should index on their own.
  return { title: category?.title ?? "Menu", alternates: { canonical: "/menu" } };
}

/** One category's items, filling the right pane in place of its hover-preview photo. */
export default async function CategoryMenuPage({ params }: PageProps<"/menu/[menu]/[category]">) {
  const { menu, category: key } = await params;
  const category = DATA.categories.find((c) => c.key === key && c.menu === menu);
  if (!category) notFound();

  return (
    <div className="md:grid md:h-full md:grid-cols-[1fr_1fr] md:items-stretch md:overflow-hidden md:rounded-sm md:border md:border-ink/10">
      {/* The photo sits on the right of the menu paper, Zuma-style, matching the sidebar's
          height exactly (the row fills the rest of the viewport, set by MenuShell). Mobile
          stacks it above the paper instead. Same technique as EventHero: the image's own
          alpha is masked out over its lower half, melting it into the glaze behind rather
          than drawing a flat gradient on top of it (which left a visible seam). */}
      <div className="relative h-[45vh] bg-glaze md:order-2 md:h-full">
        <Photo
          slot={{ label: `${category.title} photo`, photo: category.photo, position: category.position }}
          sizes="(min-width: 768px) 40vw, 100vw"
          className="h-full w-full mask-b-from-50% mask-b-to-100% md:mask-none"
        />
      </div>

      {/* The menu paper: one glaze card throughout — header and footer share the same fill,
          told apart by the leaf-tone wash (faint at top and bottom, clear behind the list).
          Fixed to the sidebar/photo height on desktop, Zuma-style, with its own internal
          scroll instead of growing the page past one screen. */}
      <div
        data-lenis-prevent-md
        className="menu-scroll relative isolate flex flex-col bg-glaze text-ink md:order-1 md:h-full md:overflow-y-auto md:overscroll-contain"
      >
        {/* flex-1: pads the pane out to full height so the footer legend lands at the
            bottom (via mt-auto) instead of right under a short item list. The header and
            items themselves stay pinned to the top regardless of how many items there are. */}
        <div className="flex flex-1 flex-col">
          <div className="relative px-6 pt-10 pb-8 md:px-12 lg:px-16">
            <LeafTone clear="linear-gradient(to bottom, transparent 0%, #000 18%, transparent 42%)" />
            <PlateLeaf
              sizes="80px"
              className="pointer-events-none absolute top-6 right-6 w-14 rotate-[-12deg] opacity-45 mix-blend-multiply md:top-10 md:right-10 md:w-16"
            />
            <div className="relative">
              <h1 id="menu-category-heading" className="font-display text-4xl leading-[1.1] md:text-5xl">{category.title}</h1>
              {category.note && <p className="mt-4 text-sm italic opacity-60">{category.note}</p>}

              <ul className="mt-10">
                {category.items.map((item, i) => (
                  <Fragment key={item.name}>
                    {item.group && item.group !== category.items[i - 1]?.group && (
                      <li aria-hidden="true" className="flex items-center gap-4 pt-10 pb-2 first:pt-0">
                        <span aria-hidden="true" className="h-px flex-1 bg-ink/15" />
                        <span className="shrink-0 font-display text-sm tracking-[0.08em] uppercase opacity-80">{item.group}</span>
                        <span aria-hidden="true" className="h-px flex-1 bg-ink/15" />
                      </li>
                    )}
                    <li className="py-6 first:pt-0">
                      <div className="flex items-baseline gap-3">
                        <h3 className="font-display text-xl md:text-2xl">{item.name}</h3>
                        <span aria-hidden="true" className="h-px flex-1 translate-y-[-0.3em] border-b border-dotted border-ink/25" />
                        <span className="shrink-0 font-display text-base tabular-nums">{item.price}</span>
                      </div>
                      {(item.tags?.length || item.description) && (
                        <div className="mt-2 max-w-lg">
                          {item.tags?.map((tag) => (
                            <span key={tag} title={TAG_LABEL[tag]} className="mr-2 align-middle text-sm opacity-60">
                              {TAG_MARK[tag]}
                            </span>
                          ))}
                          {item.description && <p className="inline text-sm leading-relaxed opacity-70">{item.description}</p>}
                        </div>
                      )}
                    </li>
                  </Fragment>
                ))}
              </ul>
              {category.footnote && <p className="mt-10 text-sm italic opacity-50">{category.footnote}</p>}
            </div>
          </div>
        </div>

        {DATA.legend && (
          <div className="relative mt-auto border-t border-ink/8 bg-glaze px-4 pt-6 pb-4 font-mono text-[11px] leading-relaxed md:px-12 md:pb-12 lg:px-16 lg:pb-16">
            <LeafTone clear="linear-gradient(to top, #000 55%, transparent 100%)" />
            <div className="relative space-y-2">
              {/* Each mark sits in a fixed-width, left-aligned column so the two rows' marks
                  line up vertically at the same starting point regardless of how many
                  characters the mark itself has ("♡" vs "(V)"). */}
              <p className="flex flex-wrap gap-x-5 gap-y-1.5 opacity-70">
                {DATA.legend.symbols.map((tag) => (
                  <span key={tag.mark} className="inline-flex shrink-0 items-baseline gap-1.5">
                    <span className="w-4 shrink-0 text-left opacity-100">{tag.mark}</span>
                    {tag.label}
                  </span>
                ))}
              </p>
              <p className="flex flex-wrap gap-x-5 gap-y-1.5 opacity-70">
                {DATA.legend.allergens.map((tag) => (
                  <span key={tag.mark} className="inline-flex shrink-0 items-baseline gap-1.5">
                    <span className="w-4 shrink-0 text-left opacity-100">{tag.mark}</span>
                    {tag.label}
                  </span>
                ))}
              </p>
              {/* Bleeds past the card's own side padding (negative margin, matched to the
                  footer's own px-* above) so this has the most room to stay on one line; the
                  left padding adds that same px-* back so its text starts at the same point
                  as the two rows' marks above. Wraps rather than truncating where it doesn't fit. */}
              <p className="-mx-4 pt-2 pl-4 pr-1 text-[11px] tracking-tight italic opacity-55 md:-mx-12 md:pl-12 lg:-mx-16 lg:pl-16">
                {DATA.legend.note}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
