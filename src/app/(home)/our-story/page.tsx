import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { ReserveCard } from "@/components/sections/Bands";
import { StoryCards } from "@/components/sections/StoryCards";
import { Story } from "@/components/sections/Story";
import { StoryHero } from "@/components/sections/StoryHero";
import { HOME } from "@/content/home";
import { OUR_STORY } from "@/content/pages";

export const metadata: Metadata = {
  title: { absolute: OUR_STORY.hero.metaTitle },
  description: OUR_STORY.hero.description,
};

/** Intro → Mekong Modern → farm to table → celebration → credentials → plan your experience. */
export default function OurStoryPage() {
  return (
    <>
      <div className="md:flex md:h-screen md:flex-col">
        <StoryHero {...OUR_STORY.hero} />
        <div className="flex justify-center px-6 pt-0 pb-4 md:flex-1 md:items-center md:py-0">
          <span aria-hidden className="h-px w-2/3 max-w-xl bg-bloom" />
        </div>
      </div>
      <StoryCards cards={[OUR_STORY.philosophy]} />
      {/* No bottom padding: the reviews section spaces itself equally above and below. */}
      <StoryCards id="farm-to-table" cards={OUR_STORY.slides} className="pb-0 md:pb-0" />
      <Story {...OUR_STORY.close} />
      {/* Reserve card + footer share the last screen, like the other pages. */}
      <div className="flex flex-col md:min-h-[calc(100dvh-4rem)]">
        <ReserveCard {...HOME.reserve} />
        <Footer />
      </div>
    </>
  );
}
