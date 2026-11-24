import NextLink from "next/link";
import Image from "next/image";
import { SITE } from "@/content/site";
import type { Link, PressItem } from "@/content/types";
import { Eyebrow } from "@/components/ui/Buttons";
import { MenuCover } from "@/components/features/menu/MenuCover";
import { ArrowIcon, GoogleIcon } from "@/components/ui/Icons";
import { LeafTone, PlateLeaf } from "@/components/ui/LeafMotif";

interface StoryProps {
  eyebrow: string;
  lead: string;
  reviewsLabel: string;
  menu: { label: string; cta: Link };
  press: readonly PressItem[];
}

export function Story({ eyebrow, lead, reviewsLabel, menu, press }: StoryProps) {
  const google = SITE.rating;
  const ta = SITE.tripadvisor;
  const stats = [
    {
      href: ta.href,
      score: ta.score,
      source: "Tripadvisor",
      reviews: ta.reviews,
      mark: (
        <Image
          src="/images/badges/tripadvisor-travelers-choice-2026.svg"
          alt={`Tripadvisor ${ta.award}`}
          width={395}
          height={446}
          className="h-full w-auto"
        />
      ),
    },
    {
      href: google.href,
      score: google.score,
      source: google.source,
      reviews: google.reviews,
      mark: <GoogleIcon className="h-8 w-8 md:h-9 md:w-9" />,
    },
  ];
  return (
    // Sticky + z-0, like the main page's Location (and Contact's hero): the
    // reserve card and footer (z-10) scroll up over it instead of just
    // scrolling past, closing the page the same way everywhere. Two columns:
    // the ratings as the headline proof, the menu cover as the next step.
    // Sticky from md up only: stacked on a phone it is taller than the
    // screen, so it flows at its natural height there. Press mentions, once
    // the client has any, run full width below both columns.
    <section id="credentials" className="relative z-0 scroll-mt-20 overflow-hidden bg-glaze text-ink md:sticky md:top-0 md:h-dvh">
      <LeafTone clear="radial-gradient(ellipse 70% 75% at 50% 58%, transparent 45%, #000 100%)" />
      <PlateLeaf
        sizes="(min-width: 768px) 220px, 160px"
        className="absolute top-20 right-4 h-auto w-24 rotate-[-14deg] opacity-15 mix-blend-multiply md:top-24 md:right-10 md:w-[200px] md:opacity-40"
      />
      <div className="relative mx-auto flex h-full max-w-7xl flex-col content-center px-6 pt-20 pb-16 md:pt-16 md:pb-0 md:justify-center md:px-12">
        <div className="grid gap-12 md:grid-cols-12 md:items-center md:gap-8">
          <div className="md:col-span-7">
            <Eyebrow className="text-ink/60">{eyebrow}</Eyebrow>
            <h2 className="mt-5 max-w-xl font-display text-[2rem] leading-[1.1] md:text-5xl">{lead}</h2>
            <div className="mt-8 grid grid-cols-2 border-t border-ink/15 md:mt-12">
              {stats.map((stat, i) => (
                <a
                  key={stat.source}
                  href={stat.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex flex-col gap-3 pt-6 transition-opacity duration-500 ease-out-expo hover:opacity-75 md:pt-8 ${i === 0 ? "border-r border-ink/15 pr-5" : "pl-5 md:pl-8"}`}
                >
                  <span className="flex h-10 items-end md:h-14">{stat.mark}</span>
                  <span className="font-display text-[2.75rem] leading-none md:text-7xl">{stat.score}</span>
                  <span className="text-sm">
                    <span className="font-medium">{stat.source}</span>
                    <span className="block opacity-60 md:inline">
                      <span className="hidden md:inline"> · </span>
                      {stat.reviews} {reviewsLabel}
                    </span>
                  </span>
                </a>
              ))}
            </div>
            <p className="mt-6 text-sm opacity-60">{ta.rank}</p>
          </div>

          <div className="md:col-span-5 md:col-start-8 md:justify-self-end">
            <NextLink href={menu.cta.href} className="group flex items-end gap-5 md:flex-col md:items-start md:gap-6">
              <span className="block w-44 shadow-[0_4px_24px_rgba(4,32,26,0.35)] md:w-full">
                <MenuCover label={menu.label} className="aspect-[3/4] w-full rounded-sm" />
              </span>
              <span className="relative inline-flex items-center gap-2 pb-1 text-sm font-medium tracking-wide after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-current after:opacity-35">
                {menu.cta.label}
                <ArrowIcon className="h-3 w-3" />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
                />
              </span>
            </NextLink>
          </div>
        </div>

        {press.length > 0 && (
          <div className="mt-10 w-full border-t border-ink/15 pt-6 md:mt-12">
            <Eyebrow className="text-ink/60">As featured in</Eyebrow>
            <div className="mt-4 flex flex-wrap items-center gap-6">
              {press.map((item) =>
                item.logo ? (
                  <a key={item.name} href={item.href} target="_blank" rel="noreferrer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.logo} alt={item.name} className="h-8 w-auto opacity-70" />
                  </a>
                ) : item.href ? (
                  <a key={item.name} href={item.href} target="_blank" rel="noreferrer" className="text-sm opacity-70">
                    {item.name}
                  </a>
                ) : (
                  <span key={item.name} className="text-sm opacity-70">
                    {item.name}
                  </span>
                ),
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
