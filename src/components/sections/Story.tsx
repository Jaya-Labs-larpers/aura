import NextLink from "next/link";
import Image from "next/image";
import { SITE } from "@/content/site";
import type { Link } from "@/content/types";
import { Eyebrow } from "@/components/ui/Buttons";
import { MenuCover } from "@/components/features/menu/MenuCover";
import { ArrowIcon, GoogleIcon } from "@/components/ui/Icons";
import { LeafTone, PlateLeaf } from "@/components/ui/LeafMotif";

interface StoryProps {
  eyebrow: string;
  lead: string;
  reviewsLabel: string;
  menu: { label: string; cta: Link };
}

export function Story({ eyebrow, lead, reviewsLabel, menu }: StoryProps) {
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
          height={500}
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
    // Sticky + z-0 at every breakpoint, like the main page's Location (and
    // Contact's hero): the reserve card and footer (z-10) scroll up over it
    // instead of just scrolling past, closing the page the same way
    // everywhere, phone included. Two columns: the ratings as the headline
    // proof, the menu cover as the next step. Sized to fit one phone screen
    // at md:'s content, scaled down.
    <section id="credentials" className="relative z-0 scroll-mt-20 sticky top-0 h-dvh overflow-hidden bg-glaze text-ink">
      <LeafTone clear="radial-gradient(ellipse 70% 75% at 50% 58%, transparent 45%, #000 100%)" />
      <PlateLeaf
        sizes="(min-width: 768px) 220px, 160px"
        className="absolute top-20 right-4 h-auto w-24 rotate-[-14deg] opacity-40 mix-blend-multiply md:top-24 md:right-10 md:w-[200px]"
      />
      <div className="relative mx-auto grid h-full max-w-7xl content-center gap-6 px-6 pt-10 pb-8 md:grid-cols-12 md:gap-8 md:px-12 md:pt-16 md:pb-0 md:items-center">
        <div className="md:col-span-4">
          <Eyebrow className="text-ink/60">{eyebrow}</Eyebrow>
          <h2 className="mt-3 max-w-xl font-display text-[1.6rem] leading-[1.15] md:mt-5 md:text-5xl md:leading-[1.1]">{lead}</h2>
          <div className="mt-5 grid grid-cols-2 border-t border-ink/15 md:mt-12">
            {stats.map((stat, i) => (
              <a
                key={stat.source}
                href={stat.href}
                target="_blank"
                rel="noreferrer"
                className={`flex flex-col gap-2 pt-4 transition-opacity duration-500 ease-out-expo hover:opacity-75 md:gap-3 md:pt-8 ${i === 0 ? "border-r border-ink/15 pr-5" : "pl-5 md:pl-8"}`}
              >
                <span className="flex h-8 items-end md:h-14">{stat.mark}</span>
                <span className="font-display text-[2.1rem] leading-none md:text-7xl">{stat.score}</span>
                <span className="text-xs md:text-sm">
                  <span className="font-medium">{stat.source}</span>
                  <span className="block opacity-60 md:inline">
                    <span className="hidden md:inline"> · </span>
                    {stat.reviews} {reviewsLabel}
                  </span>
                </span>
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs opacity-60 md:mt-6 md:text-sm">{ta.rank}</p>
        </div>

        <div className="md:col-span-8 md:col-start-5 md:justify-self-end">
          <NextLink
            href={menu.cta.href}
            className="group flex flex-col items-center gap-4 md:items-start md:gap-6"
          >
            <span className="block w-full max-w-xs shadow-[0_4px_24px_rgba(4,32,26,0.35)] md:h-[62vh] md:w-auto md:max-w-none">
              <MenuCover label={menu.label} className="aspect-[4/3] w-full rounded-sm md:h-full md:w-auto" />
            </span>
            <span className="relative inline-flex items-center gap-2 pb-1 text-xs font-medium tracking-wide after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-current after:opacity-35 md:text-sm">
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
    </section>
  );
}
