# About page: implementation handover

Status on 2026-11-15: content plan accepted. Not built. Build it in the next session as one task.

Read first: `AGENTS.md`, this file. Page: `src/app/(home)/about/page.tsx`. Copy: `src/content/pages.ts` (`ABOUT`). Types: `src/content/types.ts`. Site facts: `SITE` in `src/content/site.ts`. Sections used: `PageHero`, `IntroBlock`, `SplitFeature`, `Story` (all in `src/components/sections/`).

Benchmark/design source (18 reference venues, 12 content blocks, AURA's recommended 6-block stack): https://claude.ai/artifact/9ZbWGorRJistiezgVmNWGx

**No head chef yet.** `ABOUT` must not name or imply one. This also means `TEAM` in `pages.ts:79-86` ("Chef Dun Sophol, Executive Chef") is wrong and needs fixing — out of scope for this task, flagged below under Open items.

**No photos.** Every new slot is a labelled placeholder (`slot: { label: "…" }`, no `photo` key). `Photo`/`Placeholder` already render a placeholder with no `photo` set — no component change needed.

## Where this comes from

The benchmark artifact charted 18 venues' About pages across 12 content blocks (identity, name meaning, origin, founder/chef, sourcing, craft, place, team, local makers, mission, awards, practical info) and found:

- Every page opens with one identity line. Place and origin come next most often.
- Full sourcing/farm storytelling is rare (7 of 18) — AURA's Kampong Chhnang Wagyu story already puts it in that group, and it's the one story no other Phnom Penh rooftop can tell.
- Rooftop-only competitors (Ozone, Level 43, CÉ LA VI) stop at 3 blocks: identity and the view. A short, specific story beats them.
- The benchmark's own 6-block stack assumed no Team page and used a GM/chef bio block. AURA already has a separate `/team` page (`site.ts:38`, `pages.ts:70-110`), so that block is replaced here with a short line + link out, not a duplicate bio.

## Target page order

```
1. Page hero                PageHero      unchanged
2. Our Story                IntroBlock    NEW — origin/name, placeholders for year + meaning
3. Our Beef intro            IntroBlock    unchanged
4. Farm to Flame (4 steps)   SplitFeature  unchanged (loop over ABOUT.beefFeatures)
5. The Place                 SplitFeature  NEW — single instance, not in the loop
6. The Team                  IntroBlock    NEW — one line + link to /team, no names
7. Close (ratings)           Story         NEW — reuses the unused home-page Story component
8. Footer                    Footer        unchanged
```

Sections 2, 3 and 6 are all `IntroBlock` on the same plain `bg-jungle` ground. Three in a row risks feeling repetitive. If that reads flat in review, the fallback is to fold section 2's content into the `PageHero`'s existing `text` field instead of a separate block — flagged as a layout call for review, not pre-decided here.

## Build

### 1. Copy in `src/content/pages.ts`

Add these fields to the `ABOUT` object (keep `hero`, `beef`, `beefFeatures` as they are).

**`ABOUT.story`** (new, section 2 — `IntroBlock`)

```ts
story: {
  eyebrow: "Our Story",
  title: "A Modern Stage for Khmer Cooking",
  text: "AURA opened in [YEAR] with one idea: Khmer cooking deserves a modern stage. We call it Mekong Modern — Khmer-rooted, world-open. [NAME MEANING, if any — omit the sentence if there is none]",
},
```

Borrowed phrasing: "Khmer-rooted, world-open" (`home.ts:31`), "Mekong Modern" (`home.ts:14`). `[YEAR]` and `[NAME MEANING]` are not in any content file — get these from the client before filling in. If no meaning exists, cut that sentence rather than leave the bracket in.

**`ABOUT.place`** (new, section 5 — single `SplitFeature`, `Feature` type)

```ts
place: {
  eyebrow: "The Place",
  title: "Up From St 308",
  body: [
    "Up from St 308, the street falls away into a garden lounge among the plants, built around the charcoal grill — open air, with the Phnom Penh skyline beyond.",
  ],
  slot: { label: "AURA's rooftop garden lounge, arrival view from St 308" },
} satisfies Feature,
```

Borrowed: "An open-air lounge among the plants, built around the charcoal grill" (`home.ts:151`), address "St 308" (`site.ts:45`, `CONTACT.addressLines`). The design canvas's draft line also had "Khmer timber" in this spot — left out here because it isn't confirmed anywhere in content; add it back only if the client confirms it.

**`ABOUT.team`** (new, section 6 — `IntroBlock`)

```ts
team: {
  eyebrow: "The Team",
  title: "From the Grill to the Garden Bar",
  text: "From the grill to the garden bar, AURA's team brings Khmer hospitality to every table.",
  ctas: [{ label: "Meet the Team", href: "/team" }],
},
```

No names, no chef, no GM — deliberately generic until Team page facts are fixed (see Open items). Title is deliberately different from the Team page's own H1 ("The People of AURA", `pages.ts:73`) so the two pages don't duplicate a heading.

**`ABOUT.close`** (new, section 7 — `Story` component)

```ts
close: {
  eyebrow: "AURA, Phnom Penh",
  lead: "Rooftop garden dining above Bassac Lane.",
  body: "An open-air lounge among the plants, built around the charcoal grill: Kampong Chhnang Wagyu, Fish Amok and Saraman.",
  award: { label: "Tripadvisor 4.9 · Travelers' Choice 2026", href: SITE.tripadvisor.href } satisfies Link,
},
```

Borrowed verbatim from `HOME.story` (`home.ts:148-156`) — that section exists in content but is not currently rendered on the home page (dropped in commit `8c58acd`). Reusing its exact copy and the `Story` component here, not inventing new copy. `Story` also renders `SITE.rating` (Google 4.7/998) internally, no extra prop needed.

Needs `import { SITE } from "@/content/site";` at the top of `pages.ts` for `SITE.tripadvisor.href` — check it isn't already imported under a different alias before adding.

### 2. `src/app/(home)/about/page.tsx`

```tsx
import { Footer } from "@/components/layout/Footer";
import { IntroBlock } from "@/components/sections/IntroBlock";
import { PageHero } from "@/components/sections/PageHero";
import { SplitFeature } from "@/components/sections/SplitFeature";
import { Story } from "@/components/sections/Story";
import { ABOUT } from "@/content/pages";

export default function AboutPage() {
  return (
    <>
      <PageHero {...ABOUT.hero} />
      <IntroBlock {...ABOUT.story} />
      <IntroBlock {...ABOUT.beef} />
      <section className="bg-ivory px-5 py-24 text-ink md:px-8 md:py-36">
        <div className="mx-auto flex max-w-7xl flex-col gap-24 md:gap-36">
          {ABOUT.beefFeatures.map((feature, i) => (
            <SplitFeature key={feature.title} feature={feature} reverse={i % 2 === 1} />
          ))}
          <SplitFeature feature={ABOUT.place} reverse={false} />
        </div>
      </section>
      <IntroBlock {...ABOUT.team} />
      <Story {...ABOUT.close} />
      <Footer />
    </>
  );
}
```

`ABOUT.place` sits inside the same `bg-ivory` wrapper as the beef steps so it shares their spacing (`gap-24 md:gap-36`), not a new `<section>`. `reverse={false}` continues the loop's alternation (last beef step at `i=3` is `reverse={true}`).

### 3. Types — no change needed

`Feature`, `PageHero`, `Slot`, `Link` (`types.ts`) already cover every new field. `IntroBlockProps.ctas` already exists (`IntroBlock.tsx:9`) and is unused by `ABOUT.beef` today, so no type change there either.

## Acceptance

- `npm run check` passes (lint + typecheck + build).
- Page order matches "Target page order" above.
- No photo is published for `ABOUT.place`'s slot — it renders as a labelled placeholder, same as the four beef steps do today.
- No name, chef, or GM title appears anywhere on the page.
- `[YEAR]` and `[NAME MEANING]` are either filled in with real client-confirmed facts or the bracketed sentence is removed — never shipped as literal bracket text.

## Open items for the client / next session

- **Opening year** and **meaning of the name "AURA"** — not in any content file. Needed for `ABOUT.story`.
- **"Khmer timber" in the arrival description** — appeared in the design canvas's draft line, not confirmed anywhere in committed content. Confirm or drop.
- **Fix `TEAM` in `pages.ts:79-86`**: it currently names "Chef Dun Sophol" as Executive Chef, which contradicts "no head chef yet." This is a separate task from the About build, but should land before either page goes live — the two pages would otherwise contradict each other.
- **Layout call**: three `IntroBlock` sections in a row (Our Story, Our Beef, The Team) on the same green ground — review once built; fallback is folding "Our Story" into the `PageHero` `text` field instead.
- **Ratings on About**: `ABOUT.close` reuses the Google/Tripadvisor copy that was written for the home page but dropped from it (`8c58acd`). Confirm the client is fine seeing it surface on About instead, since it was deliberately removed from Main.
