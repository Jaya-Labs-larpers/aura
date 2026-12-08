import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { FarmFloat } from "@/components/sections/FarmFloat";
import { SourceMap } from "@/components/sections/SourceMap";
import { SplitFeature } from "@/components/sections/SplitFeature";
import { Story } from "@/components/sections/Story";
import { StoryHero } from "@/components/sections/StoryHero";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { OUR_STORY } from "@/content/pages";

export const metadata: Metadata = {
  title: OUR_STORY.hero.title,
  description: OUR_STORY.hero.text,
};

/** Intro → storyline → team → farm to table → credentials → plan your experience. */
export default function OurStoryPage() {
  return (
    <>
      <div className="md:flex md:h-screen md:flex-col">
        <StoryHero {...OUR_STORY.hero} />
        <div className="flex justify-center px-6 pt-0 pb-4 md:flex-1 md:items-center md:py-0">
          <span aria-hidden className="h-px w-2/3 max-w-xl bg-bloom" />
        </div>
      </div>
      <SplitFeature feature={OUR_STORY.gap} immediate tightTop />
      <SplitFeature feature={OUR_STORY.founding} reverse immediate />
      <SplitFeature feature={OUR_STORY.identity} immediate />
      <TeamGrid {...OUR_STORY.team} />
      <FarmFloat id="farm-to-table" {...OUR_STORY.farm} />
      <SourceMap {...OUR_STORY.sourceMap} />
      <Story {...OUR_STORY.close} />
      <Footer />
    </>
  );
}
