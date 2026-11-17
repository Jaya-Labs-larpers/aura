import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { ReserveCard } from "@/components/sections/Bands";
import { Identity } from "@/components/sections/Identity";
import { IntroBlock } from "@/components/sections/IntroBlock";
import { PhotoStrip } from "@/components/sections/PhotoStrip";
import { PillarGrid } from "@/components/sections/PillarGrid";
import { SourceMap } from "@/components/sections/SourceMap";
import { SplitFeature } from "@/components/sections/SplitFeature";
import { SplitHero } from "@/components/sections/SplitHero";
import { Story } from "@/components/sections/Story";
import { HOME } from "@/content/home";
import { OUR_STORY } from "@/content/pages";

export const metadata: Metadata = {
  title: OUR_STORY.hero.title,
  description: OUR_STORY.hero.text,
};

/** Gap → founding → Mekong Modern → what it means → reviews and booking. */
export default function OurStoryPage() {
  return (
    <>
      <SplitHero {...OUR_STORY.hero} />
      <IntroBlock {...OUR_STORY.gap} />
      <SplitFeature feature={OUR_STORY.founding} />
      <div className="relative z-10">
        <Identity {...OUR_STORY.identity} />
        <PhotoStrip slots={OUR_STORY.identityStrip} />
        <PillarGrid {...OUR_STORY.pillars} />
      </div>
      <SourceMap {...OUR_STORY.sourceMap} />
      <Story {...OUR_STORY.close} />
      <div className="flex flex-col md:min-h-[calc(100dvh-4rem)]">
        <ReserveCard {...HOME.reserve} />
        <Footer />
      </div>
    </>
  );
}
