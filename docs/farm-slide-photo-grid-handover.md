# Our Story, Farm to Table slide: photo grid handover

Status on 2026-12-26: not built. One session, one task.

Read first: `AGENTS.md`, then this file.

## Goal

Change the photos on the **Farm to Table** slide to the reference grid: 4 × 4 small dish photos. Copy the reference's photo **size and placement** exactly.

Do not copy the reference's light background, fonts, centred text or button style. Keep AURA's text, colours and `Pill`.

## Reference

Desktop:

![Desktop reference: text on the left, 4 × 4 dish grid on the right](reference/farm-grid-desktop.png)

Mobile:

![Mobile reference: text, then button, then a full-width 4 × 4 dish grid](reference/farm-grid-mobile.png)

## Current state (uncommitted)

- Page: `src/app/(home)/our-story/page.tsx`.
- Component: `src/components/sections/ScrollSlides.tsx`. One pinned card, two slides, scroll moves slide 2 in from the left.
- Content: `OUR_STORY.slides[0]` in `src/content/pages.ts`. It has 6 photos in a 3 × 2 grid that fills 60.2% of the card. This is what changes.
- Slide 2 (Celebration, one photo) does **not** change.

## Measurements

Desktop screenshot pixels are divided by 1.25 (assumed Windows 125% scaling). Mobile is 1:1.

| | Desktop (screenshot) | Desktop (CSS, build this) | Mobile (398 px wide) |
|---|---|---|---|
| Columns × rows | 4 × 4 | 4 × 4 | 4 × 4 |
| Tile | 163 × 108.5 | 130 × 87 | 93.5 × 62 |
| Tile ratio | 3:2 | 3:2 | 3:2 |
| Gap (both directions) | 14 | 11 | 8 (about 2% of grid width) |
| Grid size | 694 × 473 | 555 × 378 | 398 × 272 |
| Two columns + gap | 694 + 37 + 694 | 555 + 30 + 555 (1140 total) | one column |

## Placement

**Desktop (`lg` and up)**

- A centred container, max width 1140 px, with two equal columns and a 30 px gap.
- Left column: eyebrow, title, text, button.
- Right column: the grid. It is **not** full-bleed. It does not touch the screen edges.
- Centre both columns vertically. The grid centre matches the text block centre.

**Mobile (below `lg`)**

- Order: eyebrow, title, text, button, **then** the grid. (Today the photos come first.)
- The grid is edge to edge: no side padding.
- The grid sits directly under the button. Centre the whole group vertically in the card.

**Tablet (768 to 1023 px)**

- Same as mobile. Cap the grid at 555 px and centre it.

## Build notes

- Tiles: `aspect-[3/2]`, `Photo` with `absolute inset-0 h-full w-full`. No radius, border or shadow.
- Grid: `grid grid-cols-4 gap-2 lg:gap-[11px]`. Do not set a height. Do not use `flex-1`.
- `sizes="(min-width: 1024px) 130px, 25vw"`.
- **Trap:** each slide panel moves by `translate3d(±100%)`. Keep the panel `absolute inset-0` at full width. Put the 1140 px container **inside** the panel. If you narrow the panel, the other slide stays partly visible.
- The current photo wrapper has `lg:order-2`, `flex-1` and `motion-reduce:aspect-[3/2]`. These suit slide 2 only. Give the grid slide its own classes.
- The dots sit at the bottom of the card (about 32 px). Keep that space free under the grid on mobile.

### Fit budget at 360 × 640 (card height 576 px)

| Part | Height |
|---|---|
| Top padding | 16 |
| Text and button (current sizes) | 261 |
| Space above grid | 16 |
| Grid (tile 84.75 × 56.5, gap 7) | 247 |
| Dots area | 32 |
| Total | 572 |

Only 4 px are spare. Do not add padding or enlarge the type on mobile.

## Photos

The reference needs 16. All of these are already published (`src/content/photos.json`), so do **not** run `npm run photos`. Paths are under `menu/`. Read them row by row.

| Row | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | `signature/charcoal-grilled-khmer-wagyu-tomahawk-table.jpg` | `main-course/fish-amok.jpg` | `signature/grilled-tiger-prawns-platter.jpg` | `main-course/seafood-tower.jpg` |
| 2 | `main-course/charcoal-grilled-local-khmer-wagyu-rib-eye-tek-bror-hok.jpg` | `dessert/kompot-pepper-cream-brulee.jpg` | `main-course/authentic-beef-saraman.jpg` | `appetizers/fresh-oysters.jpg` |
| 3 | `soup/wild-mushroom-cream-soup.jpg` | `signature/wagyu-ribeye-seafood-board.webp` | `sharing-platters/oven-baked-rosemary-chicken-half.jpg` | `dessert/fresh-fruits-platter.jpg` |
| 4 | `sharing-platters/khmer-platters-4-people.jpg` | `signature/charcoal-grilled-khmer-wagyu-rib-eye-200g.jpg` | `appetizers/beef-carpaccio.jpg` | `signature/aura-combo.jpg` |

- Give each photo a `label` with the dish name (it is the alt text).
- The default centre crop at 3:2 works for all 16.

## Checks

1. `npm run check` passes.
2. `npm run dev`, then Our Story at 1536 × 864, 1280 × 720, 390 × 844 and 360 × 640.
   - Desktop: tiles measure about 130 × 87, gaps 11.
   - Mobile: the grid touches both edges, and nothing is cut off or under the dots.
   - Scrolling still moves slide 2 in fully, with no strip of slide 1 left.
3. Reduced motion on: the two slides stack, and the grid stays 4 × 4.
4. Do not commit. The user commits.
