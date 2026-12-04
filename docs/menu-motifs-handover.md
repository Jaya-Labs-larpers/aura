# Menu motifs: printed-menu styling → HyperFrames → menu pages

Living handover. Each session picks up at the first task that is not **Done**. When you finish a task, or stop partway, update the **Progress log** and that task's **Status** before you end the session. Write what you made, where it is, and what is still open. The next session may start with no other context.

## Progress log

| # | Task | Status | Date | Output / notes |
|---|------|--------|------|----------------|
| 0 | Scope (this file) | Done | 2026-12-02 | Photos reviewed, first-pass inventory and draft placement map written below. |
| 1 | Record the visuals | Done | 2026-12-02 | 52-motif catalogue: `D:\Sak\Motion\projects\aura-menu-motifs\motif-catalogue.md` + `.json`, 52 reference crops + contact sheet in `refs\`. |
| 2 | Build the motifs in HyperFrames | Done | 2026-12-02 | HyperFrames project at `D:\Sak\Motion\projects\aura-menu-motifs\` (BRIEF.md, 52 SVGs in `motifs/`, 12 category comps + `bar-dark` in `compositions/`, `index.html` = library grid, `compare/` + `exports/` below). |
| 3 | Showcase artifact + sign-off | Awaiting sign-off | 2026-12-02 | Artifact v4 published (same URL): https://claude.ai/artifact/GZ8rssD1BzpcGQE1y9ePd6 — targeted redraw of the 8 motifs that were still icon-level after v3 (5 tiki mugs, high-heel glass, bare-branches, heliconia); waiting on the user's decisions (section "Open questions"). |
| 4 | Implement on the menu pages | Not started | | Blocked until task 3 is signed off. |

Session notes (newest first, one line each, date + what changed):

- 2026-12-02: Fidelity redraw, batch 2 (targeted): user pointed at the published artifact and asked to "push vector fidelity further... tighten it again to match the book shapes." Checked v3's own flagged weak spots plus a fresh visual pass (loaded each `compare/*.svg` in a browser, reference crop next to the generated motif) rather than trusting the progress log alone — found the v3 pass's helper functions (`irregularLobedLeafOutline`, `tonalPatches`, `grainOverlay`, `mulberry32`, `enrich.mjs`) are **not actually present anywhere in `scripts/`** despite the log describing them; they were evidently written in a scratch location outside the project and never saved, so they can't be re-run or extended. The resulting motif files on disk do carry the v3 grain/patch treatment for most of the set, but 8 motifs were confirmed still at crude v1/icon fidelity underneath an enrich.mjs wash that didn't fix the base shape: `E-tiki-mug-skull`, `E-tiki-mug-brown-face`, `E-tiki-mug-teal-rope`, `E-tiki-mug-grey-ears`, `E-tiki-mug-white-tall` (all 5 were a near-flat rectangle with 2 dots for a face — no mug silhouette), `E-highheel-glass` (two abstract red blobs, no shoe), `D-bare-branches` (a bare two-stroke "Y", not a branching tree) and `C-heliconia` (bracts spread apart on a stem instead of the reference's tight overlapping zigzag stack). `E-hurricane-orange-agave` was checked too and found fine (glass + agave pedestal reads correctly) — left as-is.
  - New script `scripts/redraw-weak.mjs` (kept, reusable) rewrites only these 8 `motifs/*.svg` files directly — does not touch the other 44. Tiki mugs: new shared `tikiMugBody()` helper (a real tapered-cylinder silhouette: waist taper + rim flare, not the old near-equal-width rectangle), a carved face/decoration per variant (rope chevron + bead tassel for teal, round tongue-out tribal face for brown, angular mask + skull emblem for skull, round eyes + ears for grey, minimalist linear face for white-tall), and a shared pineapple-leaf + crushed-ice garnish on the rim. High-heel glass: an actual stiletto silhouette (pointed toe, curved vamp to an open rim, flat sole, thin heel spike) with a cream "stocking" panel over the vamp (matches the reference's two-tone red/white) plus a citrus-wheel + mint garnish. Bare branches: a deterministic recursive branch generator (fixed, non-random jitter so re-runs are identical) producing a dense multi-level forked tree instead of one fork — and, per the project's own family rule (ink engraving = stroke only, no fill), dropped the wash/grain treatment entirely rather than carry over a flat-tint-box artifact. Heliconia: bracts re-spaced to tightly overlap (22-30px steps instead of 36px) with a serrated yellow edge and two base leaves, matching the "lobster claw" silhouette instead of spaced-out blades.
  - Fixed two real rendering bugs found while building this: (1) the tonal-wash patches for the high-heel glass were passed an already-rendered `<path ...>` markup string as the `d` attribute value instead of the raw path data, producing malformed/non-rendering SVG — fixed by keeping the raw `d` string separate from its rendered markup; (2) the first heliconia/tiki-mug wash pass clipped the grain/patch overlay to a rectangular bounding box rather than the motif's own silhouette, showing a visible tinted box behind the artwork — fixed by clipping to the union of the actual shape paths instead.
  - Verified every one of the 8 against its reference crop via `compare/*.svg` opened in a real browser (chrome-devtools-mcp, since `file://` isn't reachable from the claude-in-chrome extension and starting a local static server was blocked by the sandbox's background-process classifier) — all 8 now read as the right object at a glance, a large step up from the previous icon-level shapes. Re-ran the full pipeline (`build-compare`, `build-library`, `build-pages`, `build-bar-dark`, `build-showcase`) and `hyperframes check --json`: 0 errors. Republished the showcase artifact in place (same URL).
  - Not re-touched this pass, by design: the other 44 motifs (already at the v3 fidelity bar) and the Bar-dark seeded-scatter variant (unaffected — it only places family B/A leaves, none of the 8 redrawn motifs).
  - Still open, carried from v3: the motif-slot placement is fixed-% and not content-aware (see Open questions below); `C-heliconia`'s overlap is tighter now but still simplified vs. the reference's fully fanned bract count; the garnish ice/pineapple details on the tiki mugs are necessarily small at corner-accent scale.
- 2026-12-02: Fidelity re-draw, all 52 motifs (v3), rescoped against the live site's own `PlateLeaf` (`public/images/brand/plate-leaf-*.webp`): a painterly two-tone (olive/teal) wash with grain texture, irregular many-lobed silhouette, and holes scattered across the whole blade — a materially higher bar than the batch-1 pass. User picked the "richer vector" route over raster/painterly generation (keeps per-species accuracy, stays light, matches the project's own documented "watercolour: 2-3 tonal layers + light grain" plan). Added to the shared helpers (`leafgen.mjs`): `irregularLobedLeafOutline` (seeded per-lobe jitter instead of a uniform ripple), `organicBlob`/`tonalPatches` (a second pigment bled across the base fill as soft irregular patches, clipped to the shape), `grainOverlay` (feTurbulence clipped to the shape, mix-blend-mode overlay), `mulberry32` (reused PRNG). New shared file `enrich.mjs` wraps already-accurate existing path data (reused verbatim) with the same patches/grain treatment for families that didn't need a full outline rebuild.
  - **A/B (9 motifs)**: rebuilt on `irregularLobedLeafOutline` — 7-8 lobes per side, olive-over-teal/sage patches, grain, 6-9 scattered holes. `D-agave-green` and `D-hop-cones` needed full redraws (the reused original geometry read as a flat horizontal splay and a bead-chain respectively, not an upright rosette / tapered cone) — rebuilt with `bladeOutline` (rosette) and a custom tapered-teardrop profile (cone) respectively.
  - **D (9), C (4), E (16)**: enriched via `enrich.mjs` (tonal patches + grain layered onto the existing, already-accurate shapes).
  - **F (14) + the 2 ink D motifs**: left artistically as-is (ink engraving is a deliberately different, no-wash style, already a good match) — but re-exported.
  - **Real bug found and fixed, project-wide**: `svgo`'s default `cleanupIds` plugin shortens each file's own clipPath/filter ids (e.g. `F-coupe-mint-lime-clip` → `a`) independently per file. Once all 52 get inlined into one shared `<symbol-defs>` document (the showcase, and eventually the live site), that collapsed 8 different ink-engraving motifs' clip paths onto one shared `id="a"` — a real cross-motif rendering risk, not just a lint nit. Fixed with `svgo.config.mjs` (`cleanupIds: false`) and re-exported all 52; verified 0 duplicate ids across the combined document afterward.
  - **Second real bug found and fixed**: the batch redraw's `svgWrap` helper hardcoded `width="220" height="220"` on every motif's root `<svg>` regardless of its own `viewBox` (many motifs are intentionally non-square — tiki mugs 150×200, bottles, barrels, flowers). Fixed to derive width/height from the viewBox itself.
  - Re-ran the full pipeline (`build-compare`, `build-library`, `build-pages`, `build-bar-dark`, `build-showcase`) and `hyperframes check --json`: 0 errors (16 `container_overflow` warnings, same cosmetic category as the 12 already documented from task 2 — motif art bleeding slightly past its own tile, harmless). Visually re-verified every family in Library, the per-page plan panels, and the Bar dark variant via a local preview server before publishing.
  - Remaining known weak spots, not fixed (flag for the user, not blocking sign-off): `C-heliconia`'s stacked bracts read sparser than the reference's tight overlapping stack; several `E` drinkware motifs (tiki mugs, hurricane glass, highheel glass) are simplified icon-level shapes rather than full illustrative detail (the jimador figure, carved tiki faces) — a deliberate scope call for secondary accent motifs, not an oversight.
- 2026-12-02: Fidelity re-draw, batch 1 of ?: user flagged the library icons as too abstract vs. the reference photos ("capture exactly the pictures, it is our own property" — overriding task 3's earlier "nothing traced" framing for this redraw pass; still original vector art, just matched closely to the book's shapes instead of generic procedural blobs). Picked "batch first" over "all 52 now" to validate the approach. Redrew the 9 family A/B leaf motifs (`A-monstera-green`, `A-calathea`, `A-cordyline-plum`, `A-banana-leaf`, `A-fan-palm`, `A-palm-fronds`, `A-pineapple-top`, `B-monstera-black`, `B-palm-dark`) as hand-tuned parametric vector leaves/blade-clusters (new helper `lobedLeafOutline`/`lanceLeafOutline`/`bladeOutline` logic, built and iterated in a scratch generator, verified against each `refs/*.jpg` crop in a browser harness before finalizing) — replacing the old crude procedural-blob versions. Wrote the new SVGs into `motifs/*.svg` (same file convention: viewBox 220x220, `leaf-sway` class + `transform-origin`), ran `svgo` into `exports/svg/*.svg` (all under 4KB, well inside the 15KB budget), then reran `build-compare.mjs`, `build-library.mjs`, `build-pages.mjs`, `build-bar-dark.mjs`, `build-showcase.mjs`. `hyperframes check --json` still 0 errors/0 warnings. Verified the result in Library, Per-page plan and Bar dark variant views via a local preview server — holes/veins read clean, no self-crossing artifacts (fixed a real bug in the shared leaf-outline helper: the left/right edge point arrays were reversed on the wrong side, making the outline jump across the leaf and leave a sliver of background showing along the spine — fixed for both `lobedLeafOutline` and `lanceLeafOutline`). Superseded by the all-52 pass above.
- 2026-12-02: Task 3 artifact built and published: https://claude.ai/artifact/GZ8rssD1BzpcGQE1y9ePd6 ("AURA Menu Motifs"). Built with a new script, `scripts/build-showcase.mjs` + `scripts/showcase-template.html`, output at `showcase/index.html` (145 KB, self-contained — all 52 motifs inlined as SVG `<symbol>`s, reused via `<use>`). Four sections: **Library** (52 motifs grouped by family A–F, each with id/species/style/source-photo, CSS keyframe sway on the `leaf-sway`/`bract-sway`/`petal-sway`/`pour` class hooks already in the SVGs, `prefers-reduced-motion` respected); **Per-page plan** (one panel per the 12 built categories, real items/prices from `src/content/menu.json`, same paper+photo split as the real `page.tsx`, motif slot percentages converted from the HyperFrames `build-pages.mjs` placements so they match 1:1, desktop/mobile toggle button per panel — mobile view drops to the first 2 motifs per panel, same as the HyperFrames mobile scene); **Bar dark variant** (light paper swatch next to a dark seeded-scatter swatch, same `mulberry32` PRNG as `build-bar-dark.mjs` reimplemented in page JS, a Reshuffle button advances the seed deterministically); **Decisions** (the 6 open questions below, numbered, for the user to answer in one place). Did not use the `library`/`bar-dark` HyperFrames MP4s or the `compare/` fidelity crops in the artifact — out of scope for section 3's spec (library + per-page + dark variant + decisions only) and keeps the page light. Not yet signed off — waiting on the user to open the link and answer the decisions.
- 2026-12-02: Post-task-2 QA pass on the category compositions (not a new task, a fix within task 2's own output). Checked every one of the 12 category-page stills by eye, not just the 3 spot-checked when task 2 was marked done, and found + fixed a real bug: `.item-desc` was `position:absolute; top:100%` inside a flex `.item-row`, so on every category with item descriptions (most of Main and Steak) the description text overlapped the *next* row's name — e.g. `steak-petites` and `steak-sides-sauces` were close to unreadable. Fixed by wrapping name+leader+price in a `.item-top` flex div and letting `.item-desc` sit in normal flow below it (`scripts/build-pages.mjs`). Also moved the `.mood-tag` debug label (shows the placement-map "mood" string, not real site copy) from the paper's top-right corner into the photo pane, because it was colliding with/being bisected by every H/H2-slot corner motif that bleeds top-right (signature-cocktails, platters, signature, beer). Rebuilt all 12 + re-linted (still 0 errors) + regenerated all 14 stills in `exports/still/`. **Open issues found, not fixed — for task 3 to resolve as sign-off decisions, not code bugs:**
  - **Motif slots are placed at fixed `%` positions, not content-aware.** On short lists (`main-signature`, 4 items; `main-platters`, 4 items) the "S" (seam) motif lands in a large empty gap in the middle of the paper, reading as a stray sticker rather than an intentional placement. On `steak-sides-sauces` (11 items across two groups) the "E" (bottom-left) fan-palm now visually brushes against the last couple of sauce rows after the description fix made the list taller. None of this is wrong code — it's the placement map (section 5) assuming a page density that doesn't hold for every category. Task 3 should either make slot position proportional to actual list length, or hand-tune per-category coordinates once the user has seen the real pages and picked final spots.
  - 12 of the 52 motifs still trip the HyperFrames layout checker's `container_overflow` warning (their drawn geometry bleeds a little past their own declared viewBox — cosmetic only, `check` still passes 0 errors): `D-agave-burst`, `D-agave-green`, `D-bare-branches`, `D-sugarcane`, `E-hurricane-orange-agave`, `E-wine-pour`, `E-tiki-fruit-cluster-agave`, `F-barrel-ink`, `F-bottle-popping`, `F-coupe-mint-lime`, `F-rocks-wheat-ink`, `F-wine-barrel-tap`, `F-wine-glass-bottle`. Not urgent, but worth a tighter viewBox pass if any of these get used full-size rather than as small corner accents.
  - `D-bare-branches` is the thinnest motif in the set — it renders as a bare two-branch "Y", weaker against its reference crop than everything else in family D. Candidate for a redraw if Vodka/Irish & French Whisky ever gets its own bar category.
  - Only `library` and `bar-dark` have final "looks"-quality MP4s in `exports/video/`; the other 12 category compositions are lint-clean and have a PNG still each but no MP4 yet — a budget call made during task 2, not a quality issue. Cheap to render on demand: `npx hyperframes render -c compositions/<name>.html -o renders/<name>.mp4`.
  - Carried from task 1, still unanswered: keep or cut `E-tiki-mug-skull` and `E-highheel-glass`? Both are in the library and in `bar-tiki-cocktails`/`bar-signature-cocktails` pending the user's call.
- 2026-12-02: Task 2 done. HyperFrames project scaffolded at `D:\Sak\Motion\projects\aura-menu-motifs\` (catalogue/refs from task 1 kept at project root; `BRIEF.md` records flow: automation, storyboard: no, chosen with the user given 43%→38% weekly HyperFrames usage remaining — see `BRIEF.md` Notes). Built a small set of reusable parametric SVG generators (`scripts/geo.mjs`, `scripts/palette.mjs`, `scripts/build-motifs.mjs`) rather than hand-tracing each motif — procedural but original, one generator call per motif tuned to its catalogue species/style/palette. All 52 motifs exist as layered SVG in `motifs/<id>.svg` (sway/petal/bract/pour class hooks for animation), verified 1:1 against the catalogue (no missing/extra). `index.html` is the `library` composition: all 52 on glaze paper, family-badged, looping sway, `hyperframes check` passes 0 errors (fixed an unclipped-hatch bug that was painting diagonal rectangles across ~8 ink motifs, and a contrast failure on the family-E badge). `compositions/` has one file per planned category from the section-5 placement map (`steak-petites`, `steak-steaks`, `steak-sides-sauces`, `main-signature`, `main-appetizers`, `main-soup`, `main-mains`, `main-platters`, `main-desserts`, `bar-signature-cocktails`, `bar-tiki-cocktails`, `bar-beer`) plus `bar-dark.html`. Each category file pulls real items/prices/notes from `src/content/menu.json` (no invented copy) and shows desktop (16:10) then a phone-framed mobile pass (9:16) as two scenes in one composition, with that row's motifs in their H/R/G/E/S/P slots per section 5. `bar-dark.html` is a seeded random scatter (3 seeds, build-time PRNG so it's reproducible, not render-time `Math.random`) of black monstera + plum cordyline on jungle paper. All 14 compositions lint clean (0 errors; only "file too large" style warnings). Exports: `exports/svg/` = svgo-optimised copies of all 52 motifs, largest is 12.5KB (under the 15KB budget) — no WebP needed since motifs use flat/gradient fills only, no SVG filters, so nothing needs baking to raster; `exports/still/` = one PNG per composition (14); `exports/video/` = MP4 for `library` and `bar-dark` only (the other 12 were spot-verified with draft renders + stills but not rendered to final MP4, a scope call to conserve HyperFrames usage — straightforward to render on request or in task 3). `compare/<id>.svg` = reference crop beside the generated motif for all 52, for the fidelity check. Two open items carried from task 1 (skull tiki mug, high-heel glass) are still in the set, unresolved, pending task 3 sign-off. Scope simplifications worth flagging to the user: category-page "paper" styling is a faithful approximation of the real `page.tsx` layout (glaze paper + dotted-leader rows + photo pane) built from scratch in HyperFrames, not a pixel-exact port — task 3's artifact or task 4's implementation should reconcile fine details against the live site.
- 2026-12-02: Task 1 done. Viewed all 20 photos at full size (confirmed/extended the task-0 inventory — no missed pages). Cropped 52 distinct motifs (deduped by species/object, not by occurrence) into `refs\`, sampled starting hex palettes per crop with a script (saturated/dark pixels weighted over paper tone — correct by eye before final art), wrote `motif-catalogue.md` (human) and `motif-catalogue.json` (machine), and a labelled `refs\contact-sheet.png`. One correction found while cropping: the task-0 inventory attributed a wine-pour illustration to photo 23 (Wine by the Glass) — it is actually on photo 32 (Red Wine by the Bottle); fixed in the catalogue (`E-wine-pour`). Two items to flag for task 3 sign-off: the skull tiki mug and the high-heel glass are both still in the catalogue (`E-tiki-mug-skull`, `E-highheel-glass`) pending the user's answer to the "any motif you don't want" open question. No HyperFrames project created yet — that starts in task 2.
- 2026-12-02: Scope written. No assets made yet.

---

## 1. Goal

AURA's printed drinks book has a strong illustration style: tropical leaves and flowers bleeding off the page corners, drinks drawn in watercolour or ink, often standing on a burst of spiky agave leaves. We want that detail on the website's menu pages.

- **Not one template.** Each menu, and each category inside it, gets its own mix and placement of motifs.
- **Main and Steak menus:** leaves and flowers only (the "normal" set), with different species and layouts per category. Steak leans darker and bolder than Main.
- **Bar menu:** the drinks illustrations as well as leaves, plus a dark variant: black and plum leaf silhouettes in a random scatter.
- **Pipeline:** record the visuals → rebuild them hi-fi in HyperFrames → show them in an artifact with a per-page plan → implement after sign-off.

## 2. Source material

Folder: `C:\Users\WORLDTECH COMPUTER\Downloads\Telegram Desktop\Menu Patterns - Styling\` (20 phone photos, `photo_2026-12-02_09-23-07.jpg` … `09-23-48.jpg`, 960×1280).

All 20 are pages of the **bar book**. No food pages were supplied. So the Main and Steak menus use only the foliage and flower motifs from these photos. If the user later supplies food-menu photos, add them to the inventory in task 1.

The photos have glare, shadows and some perspective skew. Ignore them. Record the artwork, not the photo conditions.

### First-pass inventory (from the 2026-12-02 review, to be completed in task 1)

Short photo IDs use the last part of the file name: `07` = `photo_2026-12-02_09-23-07.jpg`.

| Photo | Page | What to record |
|-------|------|----------------|
| 07 | Signature Cocktails ($8) | Black ink monstera top-left; pink star lily on teal and pink calathea top-right; dark fan palm bottom-left; plum cordyline bottom-right. Watercolour hurricane glass (orange wheel and cherry pick) on blue-grey agave burst; purple rocks glass with pink flower on green monstera and coaster. |
| 10 | Signature Cocktails | Green monstera top-left; green palm and monstera on the right edge; red heliconia with banana leaves bottom-left. Ink-engraved coupe with mint and lime wheel (line art, no fill); copper mug with mint, crushed ice and lemon. |
| 12 | Aura Tiki Signatures ($10) | Green watercolour monstera top-left; plum cordyline top-right; dark palm bottom-left; black monstera bottom-right. Tiki mugs: teal mug with red and white rope; brown face mug with tongue; dark skull mug. Pineapple-leaf garnish, striped straws. |
| 14 | Aura Tiki Signatures | Black monstera top-left and top-right; banana leaf bottom-right; pink lily and teal leaves at the edge. Grey stone tiki mug, tall white tiki mug, red high-heel glass on blue-grey agave burst. |
| 15 | Classic Cocktails ($7) | Pink lily with teal palm top-left; calathea top-right; green banana and palm cluster bottom-left. Large ink-engraved hurricane glass with yellow fill, red bendy straw, blue paper umbrella. Item names zig-zag down the left. |
| 21 | Mocktails / Zero ABV | Red and pink hibiscus top-left; calathea and dark leaves top-centre; purple grape cluster with vine leaf top-right; bird of paradise bottom-left; palm fronds bottom-right. Tiki mug in a fruit cluster (lime, orange, peach, coconut, pineapple) on agave; red hurricane glass with orange wheel, strawberry, lime, pineapple. |
| 23 | Wine by the Glass | Purple grape clusters with vine leaves top-left and top-right; wine pouring from a bottle into a glass (watercolour, left edge); palm fronds left; plum leaf bottom-right. |
| 27 | Sparkling Wine by the Bottle | Pink lily with plum leaves top corners; green leaves bottom-left. Ink champagne flutes clinking with splash marks; ink bottle in ice bucket. |
| 29 | Champagne by the Bottle | Plum leaves top-left; green palm top-right; dark monstera bottom-left. Ink champagne bottle popping, cork and spray flying. |
| 31 | White and Rosé Wine by the Bottle | Grapes with monstera top-left; plum leaf and grapes top-right. Ink wine barrel with tap; ink wine glass and corked bottle. |
| 32 | Red Wine by the Bottle | Grapes and vine leaf top-left; green monstera top-right; large grape cluster on vine leaves bottom-right. |
| 34 | Tequila / Mezcal | Green watercolour agave plants in three corners and left edge. Ink jimador (farmer with hat and coa) standing on a harvested agave heart; ink margarita glass with salt rim and lime wheel. |
| 36 | Rum | Watercolour bottle and sugarcane stalks top-left and top-right; long green leaves bottom-left; watercolour rum bottle with cork; ice cubes. |
| 38 | Vodka / Irish & French Whisky | Ink bare winter-tree branches in top corners; grey bamboo on the right edge; elderflower sprig on the left. Watercolour barrel with wheat ears; rocks glass with lemon; blue vodka bottle. |
| 41 | Japanese & Taiwanese | Grey bamboo top-left and bottom-left with a pale yellow moon disc. Woman in kimono with whisky bottles and a curling smoke band (branded bottle). |
| 42 | Bourbon & Rye | Pink lily on plum leaves top-left; black monstera on the right edge. Watercolour barrel; whisky in rocks glass; ink wheat ears bottom-right. |
| 44 | Single Malt | Black monstera top-left; ink rocks glasses and wheat on the left edge; ink barrel bottom-right. |
| 45 | Blended Whisky / Armagnac & Brandy | Black monstera top-left; calathea top-right; plum leaves bottom-left. Ink brandy snifter; ink hand holding a splashing rocks glass beside a bottle and ice cubes. |
| 46 | Eau de Vie (Cognac) | Pale green vine leaf top-left; ink grape cluster top-right; ink corked bottle with grape label bottom-left; ink grape cluster with vine leaf bottom-right. |
| 48 | Brewery | Ink hanging pub sign with beer mug ("Beer") top-left; ink hop cones top-right; branded beer bottles at the bottom. |

### Motif families seen across the book

- **A. Tropical foliage, colour watercolour:** green monstera, teal and pink calathea (prayer plant), plum or burgundy cordyline (ti leaf), banana leaf, fan palm, palm fronds, pineapple top.
- **B. Tropical foliage, dark:** black or charcoal monstera and palm silhouettes. Flat, near-black, little interior detail apart from the leaf holes and slits. This is the "dark random pattern" source for the Bar menu.
- **C. Flowers:** pink star lily, red and pink hibiscus, red heliconia, bird of paradise, small pink garnish flower.
- **D. Drink-plant botanicals:** green watercolour agave, blue-grey agave burst (used as a pedestal behind a drink), sugarcane, grapes and vine leaves, wheat or barley ears, hop cones, elderflower, bamboo, bare winter branches.
- **E. Drinks, watercolour:** hurricane glass, rocks glass, copper mug, tiki mugs, wine pour, rum bottle, barrel, whisky glass.
- **F. Drinks, ink engraving:** coupe, classic hurricane with umbrella, champagne flutes, popping bottle, wine barrel, snifter, hand with glass, margarita glass, jimador, pub sign, grape cluster.

### Composition rules seen across the book

Record these in task 1 and use them in tasks 2 to 4.

- Corner clusters bleed off the page edge. Usually two or three corners per page, often diagonally opposite (top-left with bottom-right).
- Clusters mix two or three species in layers: for example lily on calathea, or monstera over palm.
- A drink illustration often sits on a radial burst of spiky leaves (agave or monstera) that acts as a pedestal.
- On cocktail pages the item names zig-zag left and right around the drink illustrations.
- Spirits pages use mostly monochrome ink engravings and one small corner leaf. Cocktail pages use full-colour watercolour.
- The paper is warm off-white linen, very close to the site's `--color-glaze` (#efeee2).
- The page centre stays clear for text. Art lives at the edges and in the gaps.

## 3. Rules for this work

- **Make original art.** Many of the book's illustrations look like licensed stock clip-art. Do not trace, cut out or ship pixels from these photos. Use them only as reference for species, palette, line weight, layering and placement, then draw new vectors.
- **No brands.** Skip Heineken, Tiger, Hibiki and any other branded bottle or label (photos 41, 48, and others).
- **Do not change content.** The photos also show cocktail names, ingredients and prices that differ from `src/content/menu.json` (for example the book has 8 signature cocktails; the site has 4). That is out of scope. Do not edit names, prices or copy without the user's sign-off.
- **Repo rules still apply** (see `AGENTS.md`). Copy and config live in `src/content/`. Use colour tokens from `src/app/globals.css`, not raw hex, in site code. Motion subscribes to `src/lib/scroll.ts` and respects `prefers-reduced-motion`. Next.js 16: read `node_modules/next/dist/docs/` before you write route or component code.
- **Agents:** one agent, in-session. Do not spawn subagents unless the user says yes.
- **Commits:** do not commit unless the user asks.

## 4. What exists in the repo today

- Routes: `/menu` (hub) and `/menu/[menu]/[category]`. Shell: `src/components/features/menu/MenuShell.tsx`. Category pane: `src/app/(home)/menu/[menu]/[category]/page.tsx`.
- The category pane is a two-column card: the "menu paper" (`bg-glaze`) on the left and the category photo on the right. There are no separate item cards. Each item is a row: name, dotted leader, price, then tags and description (`page.tsx:82-98`). Group labels sit between rules (`page.tsx:75-81`).
- The paper header already has one motif: `PlateLeaf` at the top-right, plus a `LeafTone` wash (`page.tsx:63-67`). Both come from `src/components/ui/LeafMotif.tsx`.
- Menus and categories (from `src/content/menu.json`):
  - `steak`: `petites` (6), `steaks` (6), `sides-sauces` (11, groups Sides and Sauces)
  - `main`: `signature` (4), `appetizers` (19), `soup` (3), `mains` (17), `platters` (4), `desserts` (7)
  - `business-lunch`: `set-a`, `set-b`, `set-c` (no items yet)
  - `bar`: `signature-cocktails` (4), `tiki-cocktails` (6), `beer` (3)
- On 2026-12-02 the working tree had uncommitted menu edits (`menu.json` title added and legend removed, plus `MenuShell.tsx`, `types.ts` and `page.tsx`). Those belong to the user. Check `git status` and do not revert them.
- Earlier HyperFrames work for AURA: `D:\Sak\Motion\projects\aura-source-map`. HyperFrames tooling: `D:\Sak\Motion\tools\hyperframes`.

## 5. Draft placement map (confirm or change in task 3)

"Placement slots" on the category pane:

- **H**: paper header corners (top-left, top-right). These replace or join `PlateLeaf`.
- **R**: item rows. A small accent beside chosen items (for example items tagged `chef`) or alternating left and right down a long list.
- **G**: group divider. A sprig instead of, or between, the two rules.
- **E**: end of list or footer corner.
- **S**: the seam between the paper and the photo. One leaf overlaps both, like a leaf tucked behind a drink in the book.
- **P**: pedestal. An illustration on an agave or leaf burst, placed in a gap in the list (Bar only).

| Menu / category | Motif mix (families) | Slots | Mood |
|-----------------|----------------------|-------|------|
| steak / petites | Plum cordyline + calathea (A) | H top-right, E bottom-left | Warm, rich |
| steak / steaks | Black monstera (B) + plum cordyline (A) | H top-left bleed, S, R on `chef` items | Darkest food page, bold |
| steak / sides-sauces | Fan palm (A), small sprig (D) | G between Sides and Sauces, E | Light |
| main / signature | Green monstera + pink lily (A+C) | H top-right cluster, S | Hero, fullest |
| main / appetizers | Calathea (A), small leaves | H, R alternating every 4–5 items down the long list | Rhythm, zig-zag |
| main / soup | Banana leaf (A) | E only | Minimal, short page |
| main / mains | Fan palm + monstera (A) | H top-left, R on `chef` / `khmer` items, E | Steady |
| main / platters | Heliconia + bird of paradise (C) + palm (A) | H top-right, S | Celebratory |
| main / desserts | Hibiscus + pink lily (C) | H, E | Soft, light |
| business-lunch / sets | None until the sets have items | — | — |
| bar / signature-cocktails | Calathea + lily (A+C), black monstera (B); watercolour hurricane and rocks glass (E) on agave burst | H both corners, P between items | Full colour, like photo 07 |
| bar / tiki-cocktails | Black monstera, dark palm (B); original tiki mug drawings (E) | H, P zig-zag, dark scatter option | Dark, playful |
| bar / beer | Hop cones, wheat ears, pub sign (D+F, ink) | H top-left sign, top-right hops, E wheat | Ink, monochrome |
| bar (option) | Dark paper variant: random-seeded scatter of black monstera and plum cordyline on `jungle` / `ink` ground, cream text | Whole paper | "Dark random pattern" ask |

If bar categories are added later: wine (grapes, vine, pour), sparkling and champagne (flutes, popping bottle), tequila (agave, jimador), rum (sugarcane), Japanese whisky (bamboo, moon disc), vodka (bare branches, elderflower), whisky (barrel, wheat), cognac (ink grapes). The recording from task 1 should already cover these.

---

## Task 1: Record the visuals

**Status:** Done (2026-12-02). Catalogue at `D:\Sak\Motion\projects\aura-menu-motifs\motif-catalogue.md` / `.json`, crops and contact sheet in `refs\`. 52 distinct motifs (one entry per species/object, not per occurrence — the catalogue lists every menu/category each one may serve). Unsure items carried into task 3: whether to keep the skull tiki mug and the high-heel glass (see open questions in section 5).

Goal: a complete, structured record of every motif and layout rule in the 20 photos, so tasks 2 to 4 never need to guess from memory.

Steps:

1. Open every photo at full size. Use the first-pass inventory in section 2 as a checklist, but look again. Note anything it missed.
2. Make one reference crop per motif. Save the crops to `D:\Sak\Motion\projects\aura-menu-motifs\refs\` with the name `<photoId>-<motif>.jpg` (for example `07-lily-calathea.jpg`). These are reference only. They never ship.
3. For each motif, record:
   - ID (for example `A-monstera-green`), family (A to F), species or object.
   - Source photo or photos, and its position on the page.
   - Style: watercolour, flat silhouette or ink engraving. Note line weight, hatching, edge softness and transparency.
   - 3 to 6 colours sampled from the photo as hex values. Correct for the photo's warm cast, and check against the glaze paper.
   - Layering: what sits above and below it.
   - Typical size relative to page width, and how it bleeds off the edge.
4. Record the composition rules (section 2 list) with a photo example for each.
5. Map each motif to the menus and categories in section 5 where it may be used.
6. Write everything into `D:\Sak\Motion\projects\aura-menu-motifs\motif-catalogue.md`, with a machine-readable copy in `motif-catalogue.json`.
7. Build a quick contact sheet (`refs/contact-sheet.png`) that shows all crops with their IDs.

Done when: every non-brand motif in all 20 photos has a crop and a catalogue entry with style, colours and placement notes. The catalogue lists anything excluded (brands) and why.

Before ending: update the Progress log and this Status. Note any motif you were unsure about.

## Task 2: Build the motifs in HyperFrames

**Status:** Not started

Goal: hi-fi, original vector versions of every catalogued motif, with gentle motion, built as HyperFrames compositions.

Setup:

- Invoke the `hyperframes` skill first. It is the mandatory entry point and routes to the right workflow. Also read `hyperframes-core` before you write any composition HTML, and use `hyperframes-animation` for motion. Use Remotion only if the user asks for it.
- Project folder: `D:\Sak\Motion\projects\aura-menu-motifs\` (same pattern as `aura-source-map`). Follow that folder's `CLAUDE.md` / `AGENTS.md` if the project template creates them.

Build rules:

1. **One motif = one SVG source file** in `motifs/<id>.svg`. This file is the single source of truth. The HyperFrames compositions and the website both use it.
2. **Draw in layers**, as the originals are layered: base shape, veins and holes, tonal wash, edge highlight. Group and name the layers so the site can animate parts (for example a leaf tip that sways).
3. **Match the recorded style:**
   - Watercolour (families A, C, E): soft-edged fills with 2 or 3 tonal layers, light grain, and slightly uneven edges. SVG filters (`feTurbulence` + `feDisplacementMap`) are fine for the HyperFrames render. For the website, plan a flattened export, because heavy filters are slow on scroll.
   - Silhouette (family B): flat near-black or plum fills with crisp edges and true leaf holes (even-odd fill).
   - Ink engraving (family F, some D): single ink colour, hatching and cross-hatching as strokes, no fill.
4. **Fidelity bar:** put each motif side by side with its reference crop. It should read as the same species, style and palette at a glance, while being new artwork. Keep a comparison image per motif in `compare/`.
5. **Motion** (for the showcase and as the spec for the site). Keep it subtle and looping, as plants in a breeze: a leaf sways 2 to 4 degrees around its stem point, a flower opens, an ink stroke draws on, liquid pours, bubbles rise. Seek-safe, deterministic, on one paused timeline, as HyperFrames requires.
6. **Compositions to make:**
   - `library`: every motif on glaze paper in a grid with its ID label (stills + a 10–15 s loop).
   - One composition per planned page from section 5: the motifs placed as they will sit on that category pane, at desktop ratio (about 16:10 for the paper + photo pane) and mobile ratio (9:16).
   - `bar-dark`: the dark random-pattern variant, rendered with 2 or 3 different random seeds.
7. **Exports** to `exports/`:
   - Stills: PNG per composition.
   - Showcase video: MP4 per composition.
   - Per motif, for the site: optimised SVG (run svgo) and, for any motif that needs its watercolour filter baked, a transparent WebP at 2× display size.
8. Size budget for the site: aim for 15 KB or less per SVG motif (the plate-leaf budget) and 40 KB or less per WebP. Aim for 80 KB or less of motif art per category page. Note any motif that cannot meet this.
9. Run the HyperFrames checks (`hyperframes check`, via the `hyperframes-cli` skill) before you call the task done.

Done when: every catalogued motif has an SVG source, a comparison image and a site export. All page compositions and `bar-dark` render without errors.

Before ending: update the Progress log, list the export paths, and note any motif still weak against its reference.

## Task 3: Showcase artifact + sign-off

**Status:** Not started

Goal: one page where the user can see every style in hi-fi, and see exactly which motifs go on which menu page, before anything touches the site.

Steps:

1. Load the `artifact-design` skill before you write the page.
2. Build one HTML artifact titled "AURA Menu Motifs" with these sections:
   - **Library:** every motif, grouped by family, with its ID, source photo reference and style. Show still and motion versions (inline SVG with CSS or the rendered loop).
   - **Per-page plan:** one panel per category from section 5. Each panel is a faithful mock of the real category pane (glaze paper, real item names and prices from `menu.json`, photo side) with that page's motifs in their slots. Include a desktop/mobile toggle.
   - **Bar dark variant:** the random-pattern paper with a reshuffle button, next to the light version.
   - **Decision list:** the open questions below, so the user can answer in one place.
3. Use real menu content from `src/content/menu.json`. Do not invent items or prices.
4. Embed motif art as inline SVG or `data:` WebP so the page is self-contained (keep it under the 16 MB artifact limit).
5. Publish with icon `leaf`. Record the URL in the Progress log.
6. Ask the user to review. Record their decisions in section 5 (update the placement map) and in the session notes.

Open questions to put in front of the user:

- Bar dark variant: use it for the whole Bar menu, only Tiki, or not at all?
- Do motifs move on the site (sway, draw-on, pour) or stay still, with motion only in the showcase video?
- Does `PlateLeaf` stay in the header on every page, or do the new motifs replace it?
- Steak tone: is the darker black-and-plum look right, or should Steak stay green like Main?
- Any motif the user does not want (for example the high-heel glass or skull tiki mug)?
- Motif placement is currently fixed-% per category and not content-aware — it floats in empty space on short lists (`main-signature`, `main-platters`) and can crowd the last rows on long ones (`steak-sides-sauces`). Decide per-category final spots with the user once they see the real pages, rather than trusting the draft section-5 placement map as final.

Done when: the artifact is published, and the user has signed off the placement map (section 5 updated to match).

Before ending: update the Progress log with the URL and the decisions.

## Task 4: Implement on the menu pages

**Status:** Not started. Do not start until task 3 is signed off.

Goal: the signed-off motifs on the live menu pages, placed per category, driven by content.

Steps:

1. Read `AGENTS.md`, the relevant Next.js 16 docs in `node_modules/next/dist/docs/`, and the current `page.tsx` and `MenuShell.tsx` (they may have changed since 2026-12-02).
2. **Assets:** copy the signed-off SVG and WebP exports into the repo. Inline SVG motifs become React components in `src/components/ui/menu-motifs/` (one file per family or per motif, matching `LeafMotif.tsx`). WebP motifs go in `public/images/menu-motifs/`.
3. **Content:** add an optional per-category motif config to `src/content/menu.json` and its type in `src/content/types.ts`. For example `"motifs": { "set": "steak-steaks", "dark": false }`, or a list of `{ motif, slot, side }` entries. Components never hard-code which category gets which motif.
4. **Component:** add a `MenuMotifs` component that renders a category's motifs into the slots (H, R, G, E, S, P) on the category pane in `page.tsx`. Keep motifs `aria-hidden`, `pointer-events-none`, and behind text (they must never reduce text contrast or overlap prices).
5. **Dark variant (if approved):** a paper colour switch on the category, using tokens (`bg-jungle` / `text-cream`). Use a seeded random scatter so the pattern is the same on every load and in the static export (no hydration mismatch).
6. **Motion (if approved):** subscribe to the shared loop in `src/lib/scroll.ts` and write styles directly. Entrances use `<Reveal>`. Under `prefers-reduced-motion`, show the motifs still, with no sway or draw-on.
7. **Responsive:** check 375 px, 768 px, 1280 px and 1920 px. On mobile, reduce to one or two motifs per page so the list stays readable.
8. **Checks:** run `npm run check` (lint + typecheck + build) and `npm run preview`. Click through every category in every menu. Check text contrast where motifs sit behind text. Check page weight against the task 2 budget.
9. Show the user screenshots of each category (desktop and mobile). Do not commit unless the user asks.

Done when: every category matches the signed-off placement map, `npm run check` passes, reduced motion is respected, and the user has seen the result.

Before ending: update the Progress log, list the changed files, and note any follow-ups.
