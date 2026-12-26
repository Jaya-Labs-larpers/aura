import Image from "next/image";
import { SITE } from "@/content/site";
import type { PressItem } from "@/content/types";
import { Eyebrow } from "@/components/ui/Buttons";
import { GoogleIcon } from "@/components/ui/Icons";
import { Reveal, RevealText } from "@/components/ui/Reveal";

interface StoryProps {
  title: string;
  reviewsLabel: string;
  press: readonly PressItem[];
}

export function Story({ title, reviewsLabel, press }: StoryProps) {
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
      mark: <GoogleIcon className="h-full w-auto aspect-square" />,
    },
  ];
  return (
    // No ground of its own: the title and the two rating logos sit straight on
    // the page's jungle pattern.
    <section
      id="credentials"
      className="relative z-10 scroll-mt-20 px-6 py-16 text-center text-cream md:px-12 md:py-14"
    >
      <div className="relative mx-auto flex max-w-4xl flex-col items-center">
        <RevealText text={title} className="font-display text-4xl leading-[1.1] md:text-5xl" />
        <Reveal delay={300} className="mt-10 grid w-full max-w-md grid-cols-2 gap-6">
          {stats.map((stat) => (
            <a
              key={stat.source}
              href={stat.href}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-center gap-5 text-center transition-opacity duration-500 ease-out-expo hover:opacity-75"
            >
              <span className="flex h-[5.5rem] items-center justify-center">{stat.mark}</span>
              <span className="text-sm leading-relaxed">
                <span className="font-medium">
                  {stat.score} {stat.source}
                </span>
                <span className="block opacity-60">
                  {stat.reviews} {reviewsLabel}
                </span>
              </span>
            </a>
          ))}
        </Reveal>

        {press.length > 0 && (
          <div className="mt-8 w-full border-t border-cream/15 pt-6">
            <Eyebrow className="text-cream/60">As featured in</Eyebrow>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-6">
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
