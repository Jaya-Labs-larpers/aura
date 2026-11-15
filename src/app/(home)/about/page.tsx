import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { ReserveCard } from "@/components/sections/Bands";
import { IntroBlock } from "@/components/sections/IntroBlock";
import { SplitFeature } from "@/components/sections/SplitFeature";
import { SplitHero } from "@/components/sections/SplitHero";
import { SourceMap } from "@/components/sections/SourceMap";
import { Story } from "@/components/sections/Story";
import { ABOUT } from "@/content/pages";
import { HOME } from "@/content/home";

export const metadata: Metadata = {
  title: ABOUT.hero.title,
  description: ABOUT.hero.text,
};

/** Page hero, then the Wagyu story (modelled on the AURA steak-menu one-pager). */
export default function AboutPage() {
  return (
    <>
      <SplitHero {...ABOUT.hero} />
      <IntroBlock {...ABOUT.beef} />
      <SourceMap {...ABOUT.sourceMap} />
      {ABOUT.beefFeatures.map((feature, i) => (
        <SplitFeature key={feature.title} feature={feature} reverse={i % 2 === 1} immediate />
      ))}
      <SplitFeature feature={ABOUT.place} reverse={false} />
      <IntroBlock {...ABOUT.team} />
      <Story {...ABOUT.close} />
      <div className="flex flex-col md:min-h-[calc(100dvh-4rem)]">
        <ReserveCard {...HOME.reserve} />
        <Footer />
      </div>
    </>
  );
}
