# Our Story page: build handover (Option A, "The straight line")

Status on 2026-11-17: storyline Option A picked by the user. Not built. Build it in one session as one task.

Read first: `AGENTS.md`, then this file. Do not read the old `docs/about-page-build-handover.md` as a spec. It describes an earlier version of this page and is superseded.

Storyline proposal with all three options and the reasons for each section: https://claude.ai/artifact/43inukhB3dwMEKZkbMHMt3 (Option A is the one to build).

## Goal

The page must tell one story, in this order:

1. **Gap.** Phnom Penh has excellent Khmer and Western food. Few places join local heritage with the cosmopolitan city Phnom Penh is becoming.
2. **Founding.** In 2023, two Cambodian and one European F&B entrepreneurs came together to change that.
3. **Identity.** Mekong Modern was born: Khmer-rooted, world-open.
4. **Promise.** What Mekong Modern means for a guest. Do not use the word "mission" anywhere.
5. **Close.** Reviews prove it worked, then the booking card.

Today the page reads as a steak page: 6 of its 10 sections are about Wagyu. After this build, the Wagyu is one proof point (the map), not the whole page.

## Rules for this task

- **All copy below is draft.** The user approved the structure, not the words. Use the copy exactly as written here. Do not invent new copy, facts, names, dates or claims. If a slot needs text that is not in this file, leave a `// TODO(copy):` comment and tell the user.
- **No names.** Do not name the founders or any chef.
- **No new photos.** Use only photos that are already published in `src/content/photos.json`. New slots get a label only (no `photo` key), so `<Photo>` renders a labelled placeholder. Do not run `npm run photos` for this page.
- **Copy lives in `src/content/pages.ts`** (`OUR_STORY`). The page and the components must not hard-code copy.
- **Reuse existing components.** The only component change allowed is the small `Identity` change in step 3.
- Do not commit. The user commits.

## Target page order

```
#   Section              Component                       Content key               Status
01  Hero                 SplitHero                       OUR_STORY.hero            copy changed
02  The gap              IntroBlock                      OUR_STORY.gap             NEW
03  The founding         SplitFeature                    OUR_STORY.founding        NEW
04  The identity         Identity (on .ground)           OUR_STORY.identity        NEW
05  What it means        EventGrid (4 text items)        OUR_STORY.pillars         NEW
06  Proof: the Wagyu     SourceMap                       OUR_STORY.sourceMap       unchanged
07  Close                Story + ReserveCard + Footer    OUR_STORY.close           unchanged
```

Backgrounds alternate: jungle (02) → ivory (03) → textured green ground (04–05) → ivory (06) → glaze (07). Do not change this order.

Sections that leave the page (do not render them any more):

- `OUR_STORY.beef` (IntroBlock "Discover Khmer Wagyu…")
- `OUR_STORY.beefFeatures` (the four chapters I–IV)
- `OUR_STORY.place` ("Up From St 308")
- `OUR_STORY.team` ("From the Grill to the Garden Bar")

The ideas from `place` and `team` move into pillar 4 ("Served with Khmer warmth"). The Wagyu chapters will move to the Menu page in a later task (needs client sign-off). See step 1 for what to do with their data.

## Build

### 1. Copy in `src/content/pages.ts`

Change `OUR_STORY` as follows.

**`hero`.** Change `text` only. Keep `eyebrow`, `title` and `slot`. Delete the `[YEAR]` comment above it, because the new text has no year in it.

```ts
text: "A rooftop above Bassac Lane, and an idea about where Phnom Penh is going.",
```

Why: the hero only opens the question. The old text told the whole story in one paragraph and left nothing for the page.

**`gap`** (new, section 02, `IntroBlock` props):

```ts
gap: {
  eyebrow: "Phnom Penh, 2023",
  title: "A city of great kitchens, and one missing table",
  text: "Phnom Penh has always eaten well, from family-run Khmer kitchens to polished Western dining rooms. But few places brought the two together: the heritage of Cambodian cooking and the open, cosmopolitan city Phnom Penh is becoming.",
},
```

Why: this is the problem statement. It praises both sides of the dining scene first, so it reads as an opportunity, not as criticism of other restaurants. "Missing table" sets up section 03.

**`founding`** (new, section 03, `Feature`):

```ts
founding: {
  eyebrow: "Where it began",
  title: "Three founders, one rooftop",
  body: [
    "In 2023, two Cambodian and one European hospitality entrepreneurs set out to build that table. That December, AURA welcomed its first guests on a rooftop above Bassac Lane, in the heart of BKK1.",
  ],
  slot: { label: "The founders on the AURA rooftop" },
} satisfies Feature,
```

Why: the human turn. The founder mix (local roots plus an outside view) is itself proof of the idea. Sources: the user's brief ("two local and a European F&B entrepreneurs", 2023) and `docs/events-deck-copy-scope.md:10` (December 2023, Bassac Lane, BKK1). No photo yet: the client must supply one. Do not reuse `site/where-it-all-began.jpg`, because the hero already uses it.

**`identity`** (new, section 04, `Identity` props):

```ts
identity: {
  title: ["Mekong Modern.", "Khmer-rooted, world-open."] as [string, string],
  body: [
    "We honour Cambodian ingredients and traditions, and give them a contemporary voice that shares the best of Cambodia with the world.",
  ],
},
```

Why: the payoff. Mekong Modern now arrives as the answer to the gap, not as a slogan. The home page uses the same line (`src/content/home.ts:31`), so the brand repeats across pages. The body comes from the events deck (`docs/events-deck-copy-scope.md:10`). No CTA here: the close already links to the menus and to booking.

**`pillars`** (new, section 05, `EventGrid` props, four `EventGridItem`s without icons):

```ts
pillars: {
  eyebrow: "Mekong Modern, in practice",
  title: "What it means at the table",
  items: [
    {
      title: "Rooted in Cambodian soil",
      text: "Most of our produce comes from local farmers, artisan producers and sustainable fisheries. Our Wagyu is raised in Kampong Chhnang, by Cambodia's first Wagyu producer.",
    },
    {
      title: "Cooked with the world's techniques",
      text: "Khmer flavours meet modern technique, from the charcoal grill to dishes made for sharing.",
    },
    {
      title: "Poured with local spirit",
      text: "Craft cocktails from local award-winning distilleries, with native botanicals like lemongrass and Kampot pepper.",
    },
    {
      title: "Served with Khmer warmth",
      text: "A tropical rooftop of plants, marble and rattan, and a team that brings Khmer hospitality to every table, from lunch to late.",
    },
  ] satisfies EventGridItem[],
},
```

Why: this is the "mission" and the value proposition, shown as four concrete things a guest gets. Each one shows one half of "Khmer-rooted, world-open" in action. Sources:

- Pillar 1: `docs/events-deck-copy-scope.md:12` and the existing `OUR_STORY.beef.text`.
- Pillar 2: `docs/events-deck-copy-scope.md:12`.
- Pillar 3: `src/content/home.ts:115`.
- Pillar 4: `docs/events-deck-copy-scope.md:14` and the old `OUR_STORY.team.text`.

Add `EventGridItem` to the type import at the top of `pages.ts`.

**`sourceMap`.** No change. It now sits right after pillar 1's Wagyu sentence and acts as its proof.

**`close`.** No change.

**`beef` and `beefFeatures`.** Keep both objects exactly as they are, but move them to the end of `OUR_STORY` with this comment above them:

```ts
// Not rendered on Our Story any more (Option A storyline, 2026-11-17).
// Kept for the Menu page's Wagyu story, which still needs client sign-off.
```

**`place` and `team`.** Delete both. Their ideas now live in pillar 4.

### 2. `src/app/(home)/our-story/page.tsx`

```tsx
import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { ReserveCard } from "@/components/sections/Bands";
import { EventGrid } from "@/components/sections/EventGrid";
import { Identity } from "@/components/sections/Identity";
import { IntroBlock } from "@/components/sections/IntroBlock";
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
        <div className="ground" aria-hidden />
        <div className="relative">
          <Identity {...OUR_STORY.identity} />
          <EventGrid {...OUR_STORY.pillars} />
        </div>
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
```

Why the wrapper: `SplitHero` is `sticky top-0 z-0`. It stays pinned behind the whole page, so every later section must be opaque and must paint above it. `Identity` has no background and no positioning (on the home page it sits on the body's ground). Without the wrapper, the hero photo shows through it. The wrapper gives sections 04 and 05 one shared textured ground, so they read as one block. `EventGrid` keeps its own `.ground` inside; that is harmless.

Check the result in the browser. If the hero still shows through anywhere, or if there is a visible seam between 04 and 05, fix it in this wrapper. Do not change `SplitHero`.

### 3. `src/components/sections/Identity.tsx`

Make `cta` optional, because the Our Story identity has no button:

- `cta: Link;` → `cta?: Link;`
- Render the `<Reveal delay={500} className="mt-10">…</Reveal>` block only when `cta` is set.

The home page still passes `cta`, so it must look exactly the same as before. No other change to this component.

### 4. Types

No change to `src/content/types.ts`. `Feature`, `EventGridItem`, `PageHero` and `Slot` already cover every new field.

### 5. Components that stay as they are

- `EventGrid`: with 4 items and no icons it already renders a 4-up text grid (`sm:grid-cols-2 lg:grid-cols-4`, title plus text). Its doc comment mentions the Events page only. Add one line to say Our Story also uses it.
- `SplitFeature`: its doc comment says "One row of the Our Story page's Wagyu story". Change that to describe a generic photo/text split. Leave the code as it is.
- `SourceMap`, `Story`, `ReserveCard`, `SplitHero`, `IntroBlock`: no change.

## Acceptance

- `npm run check` passes (lint, typecheck, build).
- The page shows sections 01–07 in the order of the table above, and nothing else.
- None of these strings appear on the page: "Discover Khmer Wagyu", "I · The Origin", "Up From St 308", "From the Grill to the Garden Bar", `[YEAR]`.
- The word "mission" does not appear on the page.
- No founder or chef name appears.
- Section 03 shows a labelled placeholder, not a photo.
- The home page `Identity` section looks exactly as it did before (button still there).
- In `npm run dev`, check the page at 390 px wide and at desktop width:
  - The hero does not show through any section.
  - There is no horizontal scroll.
  - The pillars stack to 1 column on a phone, 2 on a tablet and 4 on a desktop.
- With `prefers-reduced-motion` on, the page renders with no entrance motion (the existing `<Reveal>` behaviour).

## Needs client sign-off (tell the user when you finish; do not block the build)

- All the draft copy in step 1.
- The founder description. The brief says "two local and a European F&B entrepreneurs". The events deck says "a mix of Khmer and European hospitality entrepreneurs". The draft uses "two Cambodian and one European hospitality entrepreneurs". Also ask whether the founders should be named.
- The date: "In 2023 … That December" (the events deck gives December 2023).
- These claims on the public site: "Most of our produce comes from local farmers…" and "local award-winning distilleries".
- A founders photo for section 03.
- Moving the four Wagyu chapters (`beef`, `beefFeatures`) to the Menu page. This is a separate task. `src/app/(home)/menu/page.tsx` currently renders nothing (`MenuShell` fills the page), so this needs its own plan.

## Possible later upgrade (not in this task)

Option C in the proposal suggests a redrawn "three rivers, one city" map: the Mekong, Tonle Sap and Bassac meet at Phnom Penh. That map could replace the Wagyu map in section 06 if the client wants more character. Do not build it now.
