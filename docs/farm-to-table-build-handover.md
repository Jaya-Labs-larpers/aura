# Farm to Table card: build handover

Status on 2026-12-15: lowfi approved for build (Option A, scroll-pinned journey). Not built. Do it in one session, in two parts: **Part 1 map**, then **Part 2 website**.

Read first: `AGENTS.md`, then this file. Lowfi canvas: https://claude.ai/artifact/FhTGWb3fMsH18orAPApXvn (Option A boards = the target; Option B = rejected alternative; "Map · two states" = map behaviour).

Copy source: the client's steak menu, `AURA_pilot steak_menu_v11.pdf`, page 2 ("Discover Khmer Wagyu from pasture to plate").

## Goal

Client feedback (Our Story, comment 6): Farm to Table must be **one card**. It must show a real farm-to-table journey, and it must hold the map. The current map is "complicated and looks like AI slop". The client does not want the whole province in pink.

Today Our Story shows Farm to Table as two sections: `FarmFloat` (statement + four floating photos) and `SourceMap` (map + legend). This build replaces both with one full-screen card, `FarmJourney`.

## Rules for this task

- **Copy lives in `src/content/pages.ts`** (`OUR_STORY.farm`). Components never hard-code copy.
- **Use only the copy in this file.** It is the PDF text, word for word. Do not edit, shorten or add claims. Do not add a distance in km, a farm name or a farm address.
- **Design tokens only** in components (`bg-ivory`, `text-ink`, `bg-bloom`, `text-river`, `font-display`, `ease-out-expo`). Raw colours are allowed only inside the baked map image (Part 1).
- **Motion:** scroll effects subscribe to `src/lib/scroll.ts` and write styles or data attributes directly. No React state per frame. Respect `prefers-reduced-motion`.
- **Photos:** use only the two published photos named below. The other two slots stay labelled placeholders.
- Do not commit. The user commits.
- The working tree has uncommitted changes from other tasks (`git status`). Do not touch files this task does not name.

## Part 1: the map (hi-fi, natural)

### Why the current map fails

`public/images/site/cambodia-source-map.svg` uses real data, but the styling reads as generated: a pink province with a glow, 25 province lines, shaded neighbour countries, edge fades, four rivers' worth of tributaries. Too many layers compete, and the one thing the card needs (farm → AURA) is not drawn at all.

### Target look

A printed-atlas map, like the small map on the PDF page, but drawn from real data. Quiet land with real terrain, clear water, two places, one route. It must look like a cartographer made it, not an image model.

**Do:**

- Real geometry only (same sources as `docs/source-map-hifi-plan.md`).
- Land with soft hypsometric tint + light hillshade from a real DEM, so the Cardamom Mountains, Dangrek escarpment and eastern plateau show as gentle relief and the Tonle Sap plain stays flat and pale.
- Water in the site's river teal, with real widths where OSM has bank polygons (Mekong, lake).
- Labels set in the site fonts, in the PDF's style: spaced capitals for places, italic serif for water and notes.

**Never:** glow, blur, drop shadow, gradient wash, edge fade, paper or grain texture, watercolour filter, neon or saturated fills, province fills or province lines, neighbour countries, 3D tilt, pulsing rings, bouncy easing, emoji or icon-font pins, invented coastline or river shapes.

### Build (in `D:\Sak\Motion\projects\aura-source-map`)

Add a new script `build_farm_map.py`. Do not change `build_map.py` or its outputs.

1. **Frame.** Web Mercator, north up, same formula as `map-anchors.json`. Crop to the Cambodia mainland bounding box plus 4 % margin on each side. Width 4000 px. Land outside the national outline is transparent.
2. **DEM.** Download AWS Terrain Tiles (terrarium PNG, `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png`, public, no key) at zoom 9 for the frame. The tiles are already Web Mercator, so crop and resample only. Decode elevation: `(R*256 + G + B/256) - 32768`.
3. **Land layer** (raster, clipped to the geoBoundaries ADM0 outline):
   - Hypsometric tint, smooth ramp: 0–15 m `#dfe4d0` (pale sage, the floodplain), 80 m `#e9e4d0`, 300 m `#e6dcc3` (site sand), 800 m+ `#dccfb2`.
   - Hillshade: azimuth 315°, altitude 45°, vertical exaggeration 3. Blend multiply at 14 %. Clamp so the plain never goes darker than the 80 m tint.
   - Mask water bodies (OSM `gis_osm_water_a_free_1`, lake and Mekong banks) out of the land layer, so the vector water reads clean on top.
   - Export `farm-map-land.webp` (quality 82, target under 600 KB) and a 2000 px version `farm-map-land-2000.webp`.
4. **Vector overlay data** → `farm-map.json`, all in the same pixel frame:
   - `viewBox` of the full frame.
   - `outline`: ADM0 mainland outline (simplify to 0.8 px).
   - `lake`: the Tonle Sap lake polygon. `rivers`: Mekong, Tonle Sap river, Bassac only (OSM waterways, simplify 0.8 px). Give each a `width` key: Mekong `2`, Tonle Sap `1.4`, Bassac `1.2`. No other tributaries.
   - `route`: the OSM Tonle Sap river centreline from Kampong Chhnang town to the Phnom Penh confluence, as one path, start at the farm end. This is the farm → AURA line. Do not draw it by hand.
   - `points` (px): `farm` (Kampong Chhnang town until the client gives the farm location), `phnomPenh` (confluence), `siemReap` (town centre).
   - `views`: `country` (the whole frame) and `corridor` (a box holding the lake's south-east tip, the farm and Phnom Penh with about 12 % padding, aspect 4:3), each as `[x, y, w, h]`.
5. **Check renders** (`renders/farm-map-check-country.png`, `renders/farm-map-check-corridor.png`): land + overlay composited at 1120 px and at the corridor zoom. Check:
   - Relief reads as gentle texture at 560 css px, never as noise. The Tonle Sap plain is the palest area.
   - At the corridor zoom the land raster is still sharp at 2× DPR (if not, raise the width to 6000 px and re-check size).
   - Rivers meet at one point at Phnom Penh. The route sits exactly on the Tonle Sap river.
   - No artefacts at the coast or the border.
6. Copy `farm-map-land.webp`, `farm-map-land-2000.webp` and `farm-map.json` into the AURA repo: images to `public/images/site/`, JSON to `src/content/farm-map.json`.

Credit line (ODbL + DEM): `Map data © OpenStreetMap contributors, geoBoundaries · Terrain: SRTM (NASA) via AWS Terrain Tiles`.

## Part 2: the website

### 1. Content: `src/content/pages.ts`

Replace `OUR_STORY.farm` and delete `OUR_STORY.sourceMap`, `OUR_STORY.beef` and `OUR_STORY.beefFeatures` (nothing else reads them; `beefFeatures` holds the same PDF text and moves into `stages`). New `farm`:

```ts
farm: {
  id: "farm-to-table",
  eyebrow: "Farm to Table",
  title: "Discover Khmer Wagyu",
  titleEm: "from pasture to plate",
  text: "All our beef is raised on a single specialist farm in the lowlands of Kampong Chhnang, the first producer of Cambodia-bred Wagyu. Patiently aged, precision-cut and prepared with pride, every steak is a masterclass in local Khmer heritage.",
  cta: { label: "See Menus", href: "/menu" } satisfies Link,
  map: {
    label: "Map of Cambodia: our farm in Kampong Chhnang and AURA in Phnom Penh, joined by the Tonle Sap river",
    credit: "Map data © OpenStreetMap contributors, geoBoundaries · Terrain: SRTM (NASA) via AWS Terrain Tiles",
    labels: {
      country: "Cambodia",
      farm: "Kampong Chhnang",
      farmNote: "our farm",
      city: "Phnom Penh",
      cityNote: "AURA",
      siemReap: "Siem Reap",
      lake: "Tonle Sap",
      mekong: "Mekong",
    },
  },
  stages: [
    {
      numeral: "I",
      name: "Origin",
      eyebrow: "I · The Origin",
      title: "Quality begins on the pasture",
      body: "The cattle roam open pasture for two years, grazing on grass enriched with corn, cassava and rice bran. A year or more of grain finishing follows, with molasses in the daily feed, until the marbling is fine, even and wonderfully full of flavour.",
      slot: { label: "Our herd on the Kampong Chhnang pasture" },
    },
    {
      numeral: "II",
      name: "Evolution",
      eyebrow: "II · The Evolution",
      title: "Carefully aged and expertly cut",
      body: "After harvest, each carcass rests for at least 14 days while time deepens its flavour and tenderness. Every steak is then cut by hand and trimmed to the right weight and thickness for its character, before it meets our glowing charcoal grill.",
      slot: { label: "Beef resting in the ageing room, or the butcher at work" },
    },
    {
      numeral: "III",
      name: "Craft",
      eyebrow: "III · The Craft",
      title: "Seared over Cambodian charcoal",
      body: "Every steak meets the intense heat of locally sourced charcoal, which builds a deep, caramelised crust and a gentle smokiness. We keep it simple, so the true character of the beef shines through clearly on every plate we serve at AURA.",
      slot: { label: "Charcoal-grilled Khmer Wagyu rib-eye", photo: "menu/main-course/charcoal-grilled-local-khmer-wagyu-rib-eye-tek-bror-hok.jpg" },
    },
    {
      numeral: "IV",
      name: "Destination",
      eyebrow: "IV · The Destination",
      title: "A place at the table",
      body: "Every cut on our menu has its own texture and depth of flavour, from lean and delicate to bold and generous. Tell us how you like your steak, and our team will gladly suggest the right cut for you to enjoy with us here at AURA tonight.",
      slot: { label: "Khmer Wagyu tomahawk served at the table", photo: "menu/signature/charcoal-grilled-khmer-wagyu-tomahawk-table.jpg" },
    },
  ],
},
```

Add a `FarmStage` type (and a `FarmJourney` type for the whole object) to `src/content/types.ts`. Both photos are already published; do not run `npm run photos`.

### 2. Component: `src/components/sections/FarmJourney.tsx` (new, client)

Structure: an outer `<section id>` that is tall enough to scroll through four steps, and an inner sticky card of one screen.

- Outer: `relative h-[400svh] bg-ivory text-ink`.
- Inner: `sticky top-16 h-[calc(100svh-4rem)] overflow-hidden` (match the header offset the other full-screen sections use).

**Desktop (md and up)**, from the lowfi board "A · Desktop · step I":

- Grid inside `max-w-[1312px]`, padding `px-16 py-14`: `[left 1fr] [rail 96–120px] [right 1fr]`, gap 36 px.
- Left column: eyebrow, `h2` (title on line 1, `titleEm` in italic on line 2, `font-display`), intro text, then the map filling the rest of the column height, with the credit in 10 px under it.
- Rail: a 1 px vertical line with four diamonds (11 px squares rotated 45°), each with its numeral and `name`. States: upcoming = ink outline, passed = ink fill, active = bloom fill + semibold name. A bloom line grows over the grey line up to the active diamond.
- Right column, vertically centred: photo (`aspect-[560/340]`), eyebrow, `h3` (`font-display`, about 32 px), body (16 px, 1.6), then a footer row: `01 / 04` on the left; on steps I–III a small "Scroll" hint, on step IV the `cta` as a `TextLink`.

**Mobile**, from "A · Mobile · step I / III":

- Stack: eyebrow, `h2` (28 px), map (`aspect-[342/190]`), horizontal rail (four diamonds in a row, numerals only, the active one also shows `name`), photo (`aspect-[342/150]`), eyebrow, `h3` (21 px), body (14 px, 1.5).
- The intro text shows from `md` up only (`hidden md:block`); it does not fit one mobile screen with the stage text. This is an open question for the client (end of file).
- `cta` shows under the body on step IV.

**Stages:** render all four stages in the DOM, stacked in one grid cell (`grid` + `[grid-area:1/1]`). Only the active stage is visible. Hide the others with `opacity-0` and `pointer-events-none` only (no `aria-hidden`), so screen readers read all four in order.

**Map component** (`src/components/ui/FarmMap.tsx`): a box holding the land `<img>` (`srcset` with both WebP widths) and an absolutely positioned inline `<svg>` with the same `viewBox`, built from `farm-map.json`:

- Outline: ink, 45 % opacity, 1 px, `vector-effect="non-scaling-stroke"`.
- Lake: `fill-river/20`, edge `stroke-river/55`, 1 px. Rivers: river colour, 60 % opacity, their `width` in px (non-scaling).
- Route: two copies of the `route` path. Under: ink 30 %, 1.2 px, dotted. Over: bloom, 2.4 px, round caps, `pathLength="1"`, `stroke-dasharray="1"`, `stroke-dashoffset` driven by scroll.
- Pins: farm = bloom dot (8 px) with a 22 px bloom ring at 40 %. Phnom Penh = ivory dot with ink edge until the route arrives, then bloom. Siem Reap = 4 px ink dot. No icons.
- Labels as SVG `<text>` sized in px through a scale factor (or HTML spans placed from the same coordinates): places in `font-sans` capitals, `tracking-[0.18em]`, 10 px, ink 75 %; `farmNote`, `cityNote`, lake and Mekong in `font-display` italic 12 px (water in river colour). Labels must not collide at 342 px wide; hide `siemReap` and `country` below `md` if they do.
- Zoom: the image and the SVG sit in one wrapper. The scroll loop sets the wrapper's `transform` (translate + scale) to move from the `country` view to the `corridor` view. Labels keep their size (counter-scale them, or position HTML labels from computed coordinates).

### 3. Scroll behaviour

Use `subscribeScroll` directly (as `Location.tsx` does). Per frame:

- `p = clamp(-rect.top / (rect.height - innerHeight))` for the outer section.
- `step = min(3, floor(p * 4))`. Write it to the section as `data-step` only when it changes. All stage, rail and photo visibility comes from CSS on `data-step` (`group-data-[step=2]:…`), with a 400 ms opacity + 12 px rise for text and a 600 ms crossfade for photos, `ease-out-expo`.
- Zoom: `z = smoothstep(0.18, 0.32, p)`, interpolate the wrapper transform from `country` to `corridor`.
- Route: `draw = clamp((p - 0.25) / 0.5)`, set `stroke-dashoffset = 1 - draw`. Full at step IV.
- Phnom Penh pin switches to bloom when `draw >= 0.98`.
- Rail clicks: each diamond is a `<button>` that scrolls the window to the start of its step (`scrollTo` with smooth behaviour, which `SmoothScroll` already handles).

### 4. Reduced motion and no-JS

CSS only, so it works before hydration:

- `motion-reduce:h-auto` on the outer section, `motion-reduce:static motion-reduce:h-auto` on the inner card.
- Map shows the `corridor` view with the route fully drawn (default state for reduced motion).
- Stages un-stack: `motion-reduce:[grid-area:auto]`, all `opacity-100`, as a vertical list (the PDF's zig-zag: photo and text alternate sides on desktop). The rail is hidden.

### 5. Page and clean-up

- `src/app/(home)/our-story/page.tsx`: replace `<FarmFloat …/>` and `<SourceMap …/>` with `<FarmJourney {...OUR_STORY.farm} />`.
- Delete `src/components/sections/FarmFloat.tsx` and `src/components/sections/SourceMap.tsx`. Update the comment in `src/components/features/events/EventActions.tsx:17` that names `FarmFloat`.
- Delete `public/images/site/cambodia-source-map.svg` (only `SourceMap` used it). Keep `PinIcon` (other code may use it; check before deleting).

## Checks

1. `npm run check` passes.
2. `npm run dev`, Our Story, scroll the card at 1440×900, 1280×720, 390×844 and 360×640:
   - The card pins, steps I → IV change at even scroll distances, nothing jumps.
   - No text is cut off at 1280×720 or 360×640. If step text overflows, shrink the photo (`max-h-[34svh]`), never the text.
   - Map zooms once (I → II), the route draws along the river (II → III), Phnom Penh turns pink at the end.
   - Labels never overlap each other or the pins.
3. Turn on reduced motion (DevTools → Rendering): no pinning, four stages listed, map static with the route drawn.
4. Tab through the rail buttons and the CTA; focus is visible.
5. Map files: land WebP under 600 KB, JSON under 60 KB.

## Open with the client (do not block the build)

- The farm's exact location, for the pin (it sits on Kampong Chhnang town until then).
- Photos for stage I (herd on pasture) and stage II (ageing room or butcher).
- The old Farm to Table text also mentioned fish, produce and local spirits. The PDF journey is beef only. Keep a line for the rest, or drop it?
- Mobile drops the intro paragraph to fit one screen. OK?
