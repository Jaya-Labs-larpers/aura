# Our Story page: build handover (Option B, "brief order")

Status on 2026-11-18: the user picked Option B. Not built. Build it in one session as one task.

Read first: `AGENTS.md`, then this file. This file replaces the section order in `docs/our-story-build-handover.md` (Option A, already built in commit 1172d53). Use that older file for background only.

## Goal

The client's brief lists five things the page must say, in this order:

1. Intro
2. Team: the GM and, above all, the Chef (Sophol). A photo and one short paragraph each.
3. Farm to Table: this section needs stunning photos.
4. Cred: Tripadvisor and Google reviews now. Print-media awards later.
5. Plan your experience.

The page that is live now covers 1 and 5. It has no team section. Farm to Table is spread over three places (photo strip, pillar 1, Wagyu map) and has no real photos. The ratings share a screen with a "See Menus" button. After this build, the page has one chapter per brief item, and nothing else.

## Rules for this task

- **Copy lives in `src/content/pages.ts`** (`OUR_STORY`). Components must not hard-code copy.
- **Use only the copy in this file.** Do not invent copy, facts, names, dates, bios or claims. Where this file gives a `[bracketed placeholder]`, render it as written. The client fills it in later.
- **Photos:** publish only `site/chef-dun-sophol.jpg` (step 4). Every other new slot gets a label only (no `photo` key), so `<Photo>` shows a labelled placeholder.
- **Design tokens only** (`bg-ivory`, `text-ink`, `bg-moss`, `bg-rim` and so on), no raw hex values.
- Every entrance uses `<Reveal>` / `<RevealText>`, so `prefers-reduced-motion` keeps working.
- Do not commit. The user commits.
- `src/content/events.ts` has uncommitted changes from another task. Do not touch it.

## Target page order

```
#   Brief item       Section                 Component          Content key              Status
01  (opener)         Hero                    SplitHero          OUR_STORY.hero           unchanged
02  1. Intro         The gap                 IntroBlock         OUR_STORY.gap            unchanged
02  1. Intro         The founding            SplitFeature       OUR_STORY.founding       copy trimmed
02  1. Intro         Mekong Modern           Identity           OUR_STORY.identity       unchanged
03  2. Team          Chef + GM               TeamGrid (NEW)     OUR_STORY.team           NEW
04  3. Farm to Table Full-bleed photo card   MediaCard          OUR_STORY.farm           NEW
04  3. Farm to Table Wagyu map               SourceMap          OUR_STORY.sourceMap      unchanged
05  4. Cred          Ratings (+ press later) Story              OUR_STORY.close          menu column removed, press row added
06  5. Plan          Reserve card + footer   ReserveCard        HOME.reserve             unchanged
```

Backgrounds after the hero: green ground (02) → ivory (03) → photo card on the green ground (04) → ivory map (04) → glaze (05) → reserve card.

These leave the page:

- `PhotoStrip` with `OUR_STORY.identityStrip`. The home page still uses `PhotoStrip`. Keep the component.
- `PillarGrid` with `OUR_STORY.pillars`. Only Our Story uses `PillarGrid`, so delete `src/components/sections/PillarGrid.tsx`.

Where the four pillar ideas go:

- Pillar 1 (Cambodian soil) and pillar 3 (local spirit) become the Farm to Table body.
- Pillar 2 (world's techniques) belongs in the chef's paragraph, which the client will write.
- Pillar 4 (Khmer warmth) is what the team section shows.

## Build

### 1. Content: `src/content/pages.ts`

**`hero`, `gap`, `identity`, `sourceMap`:** no change.

**`founding`:** delete the two Tripadvisor mentions only, because the Cred section now owns them. Change nothing else.

- `body[2]`: delete `, and Tripadvisor crowned us with its Travelers' Choice` and end the sentence after `company toasts.`
- `body[3]`: delete the last sentence, `Tripadvisor returned with its Travelers' Choice, for the second year running.`

Result:

```ts
"2025 opened behind the bar, where we raised a glass with two of Cambodia's own craft distilleries to pour their spirit into ours. Phnom Penh's professional community found a seat at our table too, from InterNations evenings to company toasts.",
"In 2026, that promise finally found its name: Mekong Modern. Khmer flavour, modern technique, Wagyu grilled over charcoal from the pastures of Kampong Chhnang, and cocktails poured from local spirit.",
```

**`identityStrip` and `pillars`:** delete both. Remove `EventGridItem` from the type import if nothing else in the file uses it.

**`team`** (new, after `identity`):

```ts
team: {
  eyebrow: "Our Team",
  title: "The people behind AURA",
  members: [
    {
      name: "Dun Sophol",
      role: "Executive Chef",
      text: "[One short paragraph about Chef Sophol: client to supply]",
      slot: { label: "Executive Chef Dun Sophol", photo: "site/chef-dun-sophol.jpg", position: "8% 50%" },
    },
    {
      name: "[General Manager name]",
      role: "General Manager",
      text: "[One short paragraph about the General Manager: client to supply]",
      slot: { label: "AURA's General Manager" },
    },
  ] satisfies TeamMember[],
},
```

The name and title come from the photo (`assets/photos/site/chef-dun-sophol.jpg` shows "Executive Chef DUN SOPHOL"). The chef comes first because the brief puts the chef first.

**`farm`** (new, after `team`, `MediaCard` props):

```ts
farm: {
  title: "Farm to Table",
  body: [
    "Produce from local farms and sustainable fisheries, including Wagyu raised in Kampong Chhnang.",
    "Craft cocktails from local distilleries, with native botanicals like lemongrass and Kampot pepper.",
  ],
  cta: { label: "See Menus", href: "/menu" } satisfies Link,
  slots: [
    { label: "A Cambodian farm that supplies AURA's kitchen" },
    { label: "Fishers bringing in the catch from a sustainable fishery" },
    { label: "Wagyu cattle on the farm in Kampong Chhnang" },
    { label: "Lemongrass, Kampot pepper and other native botanicals" },
  ],
},
```

The body is pillar 1 and pillar 3, word for word. The CTA is the "See Menus" link that moves out of the Cred section. Do not reuse the home page's Taste photos (tomahawk, cocktail pour, prawns). They show plated food, not farms, and the home page already uses them in the same card. The four placeholders mark the farm shoot the client must supply.

**`close`:** delete `menu`. Add `press` as an empty list:

```ts
close: {
  eyebrow: "AURA, Phnom Penh",
  lead: "Recognised by our guests, on Tripadvisor and Google.",
  reviewsLabel: "reviews",
  // Print-media accolades, added when the client supplies them.
  press: [] as PressItem[],
},
```

The Wagyu leftovers (`beef`, `beefFeatures`) at the end of `OUR_STORY` stay as they are.

### 2. Types: `src/content/types.ts`

Add:

```ts
/** A person in the Our Story team section. */
export interface TeamMember {
  name: string;
  role: string;
  text: string;
  slot: Slot;
}

/** A print or online press mention in the Our Story credentials section. */
export interface PressItem {
  name: string;
  href?: string;
  /** Path under `public/`, e.g. a publication's logo. Name shows as text when absent. */
  logo?: string;
}
```

### 3. New component: `src/components/sections/TeamGrid.tsx`

Props: `eyebrow: string; title: string; members: readonly TeamMember[]`.

Layout:

- `<section>` on `bg-ivory text-ink`, `relative z-10`, with the same vertical padding as the old `PillarGrid` (`py-[clamp(60px,calc(-8.38px+8.9153vw),120px)]`).
- Centred header, copied from the old `PillarGrid` header: `Eyebrow`, `h2` in `font-display`, then the short `bg-rim` rule.
- Below it, a grid: 1 column on a phone, 2 columns from `md`. Cap it at `max-w-5xl`, centred, with a gap of about `gap-12 md:gap-16`.
- Each member, in one `<Reveal variant="soft">` (add a small stagger delay per index):
  - The photo: `aspect-[4/5]`, `overflow-hidden bg-moss`, `<Photo slot={member.slot} … />` filling it, with a correct `sizes`.
  - The role as an `Eyebrow`, then the name in `font-display` (about `text-2xl md:text-3xl`), then the text at `text-[15px] leading-relaxed text-ink/70`.
- Add a doc comment in the style of the other sections ("The Our Story team: …").

Then delete `src/components/sections/PillarGrid.tsx`. Copy its header markup into `TeamGrid` before you delete it.

### 4. Publish the chef photo

```
node scripts/photos.mjs src/content/pages.ts
```

Every other photo in `pages.ts` is already published, so the only new entry must be `site/chef-dun-sophol.jpg`. Check `git status`: only `src/content/photos.json` and `public/images/photos/site/chef-dun-sophol*` may change. If anything else appears, stop and tell the user.

**The crop matters.** The source is a 2400×1288 graphic, not a plain photo. The chef stands in the left third. The right half has the name "DUN SOPHOL" in large type, Khmer script and an AURA logo baked into the image. The 4:5 frame must show only the chef. `position: "8% 50%"` is the starting value. Check it in the browser at 390 px, 768 px and desktop widths. If any baked-in text or logo shows, adjust the x value. Do not edit the image file.

### 5. `src/components/sections/Story.tsx` (the Cred section)

- Remove the `menu` prop, the whole right-hand column (`MenuCover` and the "See Menus" link), and the imports that only that column used (`NextLink`, `MenuCover`, `ArrowIcon`, `Link` if unused).
- The section now has one column. Centre it: lead, the two rating stats, the Tripadvisor rank line. Keep the badge, the scores and the links exactly as they are.
- Keep `sticky top-0 h-dvh` and `z-0`, so the reserve card still scrolls up over it.
- Add a `press: readonly PressItem[]` prop. When it has items, render a row under the rank line: a thin `border-ink/15` rule, a small eyebrow "As featured in", then each item's logo (`<img>`, about `h-8`, `opacity-70`) or its name as text, linked when `href` is set (`target="_blank" rel="noreferrer"`). When the list is empty, render nothing. No empty heading, no gap.
- Update the comment above the `<section>`: it no longer has a menu column.

### 6. `src/app/(home)/our-story/page.tsx`

```tsx
import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { ReserveCard } from "@/components/sections/Bands";
import { Identity } from "@/components/sections/Identity";
import { IntroBlock } from "@/components/sections/IntroBlock";
import { MediaCard } from "@/components/sections/MediaCard";
import { SourceMap } from "@/components/sections/SourceMap";
import { SplitFeature } from "@/components/sections/SplitFeature";
import { SplitHero } from "@/components/sections/SplitHero";
import { Story } from "@/components/sections/Story";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { HOME } from "@/content/home";
import { OUR_STORY } from "@/content/pages";

export const metadata: Metadata = {
  title: OUR_STORY.hero.title,
  description: OUR_STORY.hero.text,
};

/** Intro → team → farm to table → credentials → plan your experience. */
export default function OurStoryPage() {
  return (
    <>
      <SplitHero {...OUR_STORY.hero} />
      <IntroBlock {...OUR_STORY.gap} />
      <SplitFeature feature={OUR_STORY.founding} />
      <div className="relative z-10">
        <Identity {...OUR_STORY.identity} />
      </div>
      <TeamGrid {...OUR_STORY.team} />
      <div className="relative z-10">
        <MediaCard id="farm-to-table" {...OUR_STORY.farm} />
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

Check the seams in the browser: Identity → Team (green to ivory), Team → MediaCard, MediaCard → SourceMap. If a band of the wrong colour shows between sections, or anything shows through, fix it in this file's wrappers. Do not change `MediaCard`, which the home page shares.

## Acceptance

- `npm run check` passes (lint, typecheck, build).
- The page shows exactly the sections in the target table, in that order.
- None of these appear on the page: "What it means at the table", "Mekong Modern, in practice", the photo strip, the "See Menus" menu-cover column in the ratings section.
- "Tripadvisor" appears only in the Cred section, not in the founding text.
- The team section shows the chef first, with the real photo cropped to the chef only (no baked-in name text or logo), at 390 px, tablet and desktop widths. The GM shows a labelled placeholder.
- The Farm to Table card shows its four labelled placeholders, cycles through them, and its "See Menus" link goes to `/menu`.
- With `press: []` the Cred section shows no press row. Test once with a temporary dummy item to see the row, then set it back to `[]`.
- The home page looks exactly as before (it shares `Identity`, `PhotoStrip` and `MediaCard`).
- No horizontal scroll at 390 px.
- With `prefers-reduced-motion` on: no entrance motion, and the Farm to Table card does not auto-advance (existing `MediaCard` behaviour).
- `git status` shows changes only in: `src/content/pages.ts`, `src/content/types.ts`, `src/content/photos.json`, `public/images/photos/site/chef-dun-sophol*`, `src/components/sections/TeamGrid.tsx` (new), `src/components/sections/PillarGrid.tsx` (deleted), `src/components/sections/Story.tsx`, `src/app/(home)/our-story/page.tsx`, plus the existing `src/content/events.ts` change from before.

## Open with the client (tell the user when you finish; do not block the build)

- **"Intro (as per RHS)":** the brief points at an "RHS" that no file in the repo explains. The intro copy stays as it is until the user says what RHS refers to.
- **Names on the site:** the old spec said "no founder or chef names". This build shows the chef's name. Confirm the client is happy with that.
- **Chef paragraph, GM name, GM photo and GM paragraph.**
- **Farm to Table photos:** a farm, a fishery, the Wagyu farm, botanicals. None exist in the repo. This is the brief's main ask for that section.
- **Draft copy:** "Our Team", "The people behind AURA", "Farm to Table", "As featured in".
- **Founding trim:** the two Tripadvisor sentences were removed, not reworded.
- **Press list,** when the client has one (name, link, logo).
- **Claims** still on the page and still awaiting sign-off: "local farms and sustainable fisheries", "local distilleries".
