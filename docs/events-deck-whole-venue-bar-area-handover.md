# Events deck — add Whole Venue + Bar Area slides, align Space & Event Service icons

For the next session. Target file: `AURA_Corporate_Events_Deck_v318.pptx` (currently in
`C:\Users\WORLDTECH COMPUTER\Downloads\`). Source of truth for all content below:
`D:\Sak\Projects\AURA\aura\src\content\events.ts` (live site, `npm run dev` → `/events`),
cross-checked against the deck's own slide 15 ("Event Services") and slides 17–22 ("Spaces").

Save the edited file as a new version, e.g. `AURA_Corporate_Events_Deck_v319.pptx`. Do not
overwrite v318.

## Decisions already confirmed with the client (apply as-is, don't re-ask)

1. **Event Services icon #10 — content swap approved.** The deck's "Logo Signage" tile is
   replaced by "Live Music / MC Stage" (title + subtext + icon), matching the website exactly.
   This removes "Logo Signage" from the complimentary grid. The deck's paid add-ons "Stage &
   Décor" and "DJ or Live Band" (separate card, right side of slide 15) are left untouched.
2. **Other 11 Event Services items — title only.** Rename the 11 other titles to the website's
   wording. Leave every one of their subtext lines exactly as currently printed in the deck
   (do not reword subtext to match the website, even where it now reads slightly redundant —
   e.g. title becomes `Large LED TV (75")` but the subtext stays `75-inch screen, for slides &
   videos`).
3. **No "Best for" line on the new Bar Area slide.** The deck's per-space template (slides
   18–21) has never carried a "Best for" line — only the slide-17 overview table does. Match
   that template exactly; the website's Bar Area "Best for" text (`Happy hours, networking
   nights, cocktail receptions`) is dropped from this slide.
4. **Photo frames with no matching real photo become placeholders**, not a duplicated photo.
   Fill every frame that has a real source photo; for any frame left over, insert a plain
   placeholder graphic at the exact same position/size/frame styling as the template (so the
   layout never changes), clearly marked e.g. "PHOTO PLACEHOLDER" so it's obvious a photo is
   still needed.

## Assumptions made while compiling this doc (flag if wrong, don't silently change)

- **New-slide title casing**: the website's buyout object calls itself `"The whole venue"`
  (sentence case). The deck titles every other space in title case (`The Terrasse`, `The Main
  Deck`). This doc uses **"The Whole Venue"** for the new slide title, to match the deck's own
  style. "Bar Area" needs no change (already title case on the website).
- **Insertion order**: new slides are added as **Whole Venue, then Bar Area**, immediately after
  slide 21 (Upper Rooftop) and before the floor-plan slide — i.e. they become slides 22–23, and
  everything from the old slide 22 onward shifts by +2. This follows the order you named them in
  ("Whole Venue" and "Bar Area") rather than the website's on-page order (which puts the
  whole-venue buyout split before Pavilion).
- **Whole Venue's website tagline** (`"Planning a large company party or celebration? Make the
  whole venue yours for a special night."`) is added as a **third body paragraph** on the new
  slide (the template's body box will need to grow slightly to fit 3 paragraphs instead of 1–2).
  The website's CTA button text ("Enquire on Venue Buyout") is a web-only interaction element —
  it is **not** added to the slide.
- **Slide 17 (Spaces overview table) and the floor-plan slide (old 22, new 24) are NOT edited.**
  They're in scope only if you tell me otherwise — see "Slides affected" below, including two
  numeric inconsistencies worth your attention.

---

## 1. New slide: "The Whole Venue"

Insert as **slide 22**, cloned from the slide 18–21 template (same shape names, positions,
fonts, "Icon circle" autoshape styling — do not touch its fill/theme color).

| Shape | Content |
|---|---|
| Eyebrow | `5 · SPACES` (same text/position as slides 18–21) |
| Title | `The Whole Venue` |
| Body (paragraph 1) | `Two levels, five spaces, from intimate private dining functions to large scale corporate parties.` |
| Body (paragraph 2) | `Every space on both levels, with the stage, the bar and the kitchen, reserved for your guests alone. Your logo at the door, and no other guests but yours.` |
| Body (paragraph 3 — added, see Assumptions) | `Planning a large company party or celebration? Make the whole venue yours for a special night.` |
| Tag 1 | `160 seated` — icon: **UsersIcon** (capacity) |
| Tag 2 | `250-300 standing` — icon: **UsersIcon** (capacity) |
| Slide number | `22` |

Photos (template has 3 frames: 1 large top-right `Photo`, 2 small bottom-row `Picture 48`/`Picture 49`):

| Frame | Source |
|---|---|
| Large (top-right) | `D:\Sak\Projects\AURA\aura\assets-original\home\hero-slide-2.jpg` |
| Small, bottom-left | `D:\Sak\Projects\AURA\aura\assets-original\home\hero-slide-3.jpg` |
| Small, bottom-right | **Placeholder** — no third photo exists for this space on the website. Insert a placeholder graphic sized to the `Picture 49` / `Photo frame` box (L=6.79in T=3.9in W=5.94in H=2.95in, matching slide 18's geometry), labelled "PHOTO PLACEHOLDER". |

## 2. New slide: "Bar Area"

Insert as **slide 23**, same template, directly after the new Whole Venue slide.

| Shape | Content |
|---|---|
| Eyebrow | `5 · SPACES` |
| Title | `Bar Area` |
| Body | `The Main Deck bar, wrapped in greenery and city views. A relaxed, sociable setting built for drinks in hand and easy conversation, with a mix of bar seating, standing tables and customizable free space to mingle.` |
| Tag 1 | `Up to 10 seated` — icon: **UsersIcon** |
| Tag 2 | `50 standing` — icon: **UsersIcon** |
| Slide number | `23` |
| Best-for line | **None** (see Decision 3) |

Photos (3 frames, only 1 real photo available):

| Frame | Source |
|---|---|
| Large (top-right) | `D:\Sak\Projects\AURA\aura\assets\photos\spaces\main-deck-bar-night.jpg` |
| Small, bottom-left | **Placeholder**, same geometry as slide 18's `Picture 48` / its `Photo frame` (L=0.6in T=3.9in W=5.94in H=2.95in). Label "PHOTO PLACEHOLDER". |
| Small, bottom-right | **Placeholder**, same geometry as slide 18's `Picture 49` / its `Photo frame` (L=6.79in T=3.9in W=5.94in H=2.95in). Label "PHOTO PLACEHOLDER". |

---

## 3. Icon alignment — Space slides (existing 4 + the 2 new ones)

**Text on the 4 existing slides (18–21, now shifting to the same slide numbers — they are not
moved, only the slides after them renumber) does not change at all.** Only the icon graphic
inside each "Icon circle" autoshape is redrawn to match the website's SVG exactly — same line
art, same thin stroke weight (`stroke-width: 1.5`, 24×24 viewBox, no fill except the one small
dot in `FanIcon`/`WifiIcon`/`SpeakerIcon` noted below). Keep every "Icon circle" shape's own
fill/stroke color and size exactly as it is now — only the icon artwork inside changes.

| Slide | Tag (unchanged text) | Icon to draw |
|---|---|---|
| 18 — AURA Pavilion | `Up to 25` | UsersIcon |
| | `Air-conditioned` | SnowflakeIcon |
| | `In-room KTV` | MicIcon |
| | `TV` | ScreenIcon |
| 19 — The Terrasse | `Up to 20` | UsersIcon |
| | `Covered` | UmbrellaIcon |
| | `Fan-cooled` | FanIcon |
| | `Semi-private` | LockIcon |
| 20 — The Main Deck | `Seats 60 · Stands 150` | UsersIcon |
| | `Outdoor` | SunIcon |
| | `Fan-cooled` | FanIcon |
| | `Live band stage` | MusicIcon |
| 21 — Upper Rooftop | `Up to 25 each` | UsersIcon |
| | `Covered` | UmbrellaIcon |
| | `Fan-cooled` | FanIcon |
| | `Private` | LockIcon |
| 22 — The Whole Venue (new) | `160 seated` | UsersIcon |
| | `250-300 standing` | UsersIcon |
| 23 — Bar Area (new) | `Up to 10 seated` | UsersIcon |
| | `50 standing` | UsersIcon |

Note: slide 20's current icon for "Live band stage" (checked — it's already a two-note music
glyph, essentially the same shape family as `MusicIcon` below) is the closest match already;
just redraw it precisely to the path given below rather than leaving the deck's current
version, so every music icon across the deck is pixel-identical.

## 4. Icon alignment — Event Services (slide 15)

Circle styling (`Icon circle` autoshape: 0.44in diameter, same fill/theme) does not change.
Only the icon graphic inside, and the 12 titles, per Decisions 1–2 above.

| Position (unchanged) | Current title | New title | New icon | Subtext |
|---|---|---|---|---|
| Row1·Col1 | Event Planner | **Dedicated Event Planner** | ClipboardIcon | unchanged: "Yours from start to finish" |
| Row1·Col2 | Layout Customization | **Customizable Layout** | LayoutIcon | unchanged: "Your layout, plus a check-in desk" |
| Row1·Col3 | Table Styling | **Elegant Table Styling** | FlowerIcon | unchanged: "Decorative dining setting" |
| Row2·Col1 | Valet Parking Service | **Free Valet Parking** | CarIcon | unchanged: "A hassle-free arrival" |
| Row2·Col2 | Logo Signage | **Live Music / MC Stage** | MusicIcon | **replaced**: "A dedicated spot for performers" |
| Row2·Col3 | Branded Lighting | **Bespoke LED Venue Lighting** | BulbIcon | unchanged: "The venue lit in your colours" |
| Row3·Col1 | Menus & Name Cards | **Custom Menu & Place Cards** | BookIcon | unchanged: "Personalised for each guest" |
| Row3·Col2 | Event Photography | **Event Photography** (no change) | CameraIcon | unchanged: "Shots of the night to keep" |
| Row3·Col3 | Wi-Fi | **Free WiFi** | WifiIcon | unchanged: "Fast connection for all guests" |
| Row4·Col1 | Large-size TV Screen | **Large LED TV (75")** | ScreenIcon | unchanged: "75-inch screen, for slides & videos" |
| Row4·Col2 | Professional Sound System | **Hi-Fi Sound System** | SpeakerIcon | unchanged: "Speakers and a microphone" |
| Row4·Col3 | Karaoke (KTV) | **In-House Karaoke (KTV)** | MicIcon | unchanged: "In the AURA Pavilion" |

The "ADD-ONS, UPON REQUEST" card (Event MC / DJ or Live Band / Stage & Décor / Full Branding) —
**not touched**, titles, subtext and icons all stay exactly as they are.

## 5. Icon artwork reference (exact SVGs to match, from the live site's `Icons.tsx`)

Every icon: `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.5"`,
round line caps/joins where noted. Redraw each as a vector (not a raster import) sized to fit
inside the existing 0.44in icon circle the same way the current icons do (roughly 55% of the
circle's diameter, centered).

```
UsersIcon:
  <circle cx="9" cy="8.2" r="3.2"/>
  <path d="M3.5 19.5v-1.3a4 4 0 0 1 4-4h3a4 4 0 0 1 4 4v1.3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M15.8 5.3a3.2 3.2 0 0 1 0 5.9M18.7 19.5v-1.3a4 4 0 0 0-2.7-3.8" stroke-linecap="round" stroke-linejoin="round"/>

SnowflakeIcon (stroke-linecap round on all):
  <path d="M12 3v18M4.9 7.5l14.2 9M19.1 7.5 4.9 16.5"/>
  <path d="M12 6.2 9.9 4.5M12 6.2l2.1-1.7M12 17.8l-2.1 1.7M12 17.8l2.1 1.7"/>
  <path d="M7.4 9.1 5.2 7.9M7.4 9.1l-1.2 2.2M16.6 9.1l2.2-1.2M16.6 9.1l1.2 2.2M7.4 14.9l-2.2 1.2M7.4 14.9l-1.2-2.2M16.6 14.9l2.2 1.2M16.6 14.9l-1.2 2.2"/>

MicIcon:
  <circle cx="8" cy="7" r="3.3"/>
  <path d="M8.46 10.08 18.76 20.18 19.24 19.82 10.54 8.52Z" stroke-linejoin="round"/>
  <path d="M6 6.2 10 7.8M6.6 8.4 9.6 9.6" stroke-linecap="round"/>

ScreenIcon:
  <rect x="3" y="4.5" width="18" height="12" rx="1.8"/>
  <path d="M9 20.5h6M12 16.5v4" stroke-linecap="round"/>

UmbrellaIcon:
  <path d="M3.3 13A8.7 8.7 0 0 1 20.7 13Z" stroke-linejoin="round"/>
  <path d="M12 13v6.8a2 2 0 0 1-3.6 1.2M12 2.5v2" stroke-linecap="round"/>

FanIcon:
  <path d="M10.8 16.4a6.1 6.1 0 0 1-8.6-7l5.4 1.4a6.1 6.1 0 0 1 7-8.6l-1.4 5.4a6.1 6.1 0 0 1 8.6 7l-5.4-1.4a6.1 6.1 0 0 1-7 8.6l1.4-5.4Z" stroke-linejoin="round"/>
  <circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none"/>

LockIcon:
  <rect x="5" y="11" width="14" height="9" rx="2.2"/>
  <path d="M8 11V7.5a4 4 0 0 1 8 0V11" stroke-linecap="round"/>

SunIcon (stroke-linecap round on all):
  <circle cx="12" cy="12" r="4.3"/>
  <path d="M12 2.8v2.3M12 18.9v2.3M4.4 12H2M22 12h-2.4M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18"/>

MusicIcon:
  <path d="M9 18V5l12-2v13" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="6" cy="18" r="3"/>
  <circle cx="18" cy="16" r="3"/>

WifiIcon:
  <path d="M3 9.5a13 13 0 0 1 18 0M6.3 13a8.3 8.3 0 0 1 11.4 0M9.6 16.4a3.6 3.6 0 0 1 4.8 0" stroke-linecap="round"/>
  <circle cx="12" cy="19.5" r="0.9" fill="currentColor" stroke="none"/>

ClipboardIcon:
  <rect x="5" y="4.5" width="14" height="17" rx="2"/>
  <path d="M9 4.5V3.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1M9 13.5l2 2 4-4.5" stroke-linecap="round" stroke-linejoin="round"/>

LayoutIcon:
  <rect x="3" y="3" width="7" height="9" rx="1"/>
  <rect x="14" y="3" width="7" height="5" rx="1"/>
  <rect x="14" y="12" width="7" height="9" rx="1"/>
  <rect x="3" y="16" width="7" height="5" rx="1"/>

SpeakerIcon:
  <rect x="6" y="3" width="12" height="18" rx="2"/>
  <circle cx="12" cy="14" r="3"/>
  <circle cx="12" cy="7.5" r="0.9" fill="currentColor" stroke="none"/>

CameraIcon:
  <path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2.3l1.4-2h5.6l1.4 2h2.3A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5Z" stroke-linejoin="round"/>
  <circle cx="12" cy="13" r="3.2"/>

FlowerIcon:
  <circle cx="12" cy="9" r="2"/>
  <path d="M12 7a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5ZM14 9a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0ZM10 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM12 11a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z"/>
  <path d="M12 16v6M12 20c-1.5-2-3.5-2.5-5-2 .5 1.6 2.4 3 5 2M12 20c1.5-2 3.5-2.5 5-2-.5 1.6-2.4 3-5 2" stroke-linecap="round" stroke-linejoin="round"/>

BookIcon:
  <path d="M12 6.5c-1.6-1.4-4.2-2-8-2v13.5c3.8 0 6.4.6 8 2 1.6-1.4 4.2-2 8-2V4.5c-3.8 0-6.4.6-8 2ZM12 6.5V20" stroke-linecap="round" stroke-linejoin="round"/>

BulbIcon:
  <path d="M9 17.5v-1.3c0-1-.6-1.8-1.4-2.5A5.8 5.8 0 0 1 6 9.3 6 6 0 0 1 18 9.3c0 1.7-.7 3.3-1.6 4.4-.8.7-1.4 1.5-1.4 2.5v1.3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M9.5 20.5h5M10 17.5h4" stroke-linecap="round"/>

CarIcon:
  <path d="M4 16v-3.4c0-.6.2-1.1.5-1.6l1.9-2.8A2 2 0 0 1 8 7.3h8a2 2 0 0 1 1.6.9l1.9 2.8c.3.5.5 1 .5 1.6V16H4ZM5 11h14M4 16h16" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="7.5" cy="16.5" r="1.8"/>
  <circle cx="16.5" cy="16.5" r="1.8"/>
```

---

## 6. Slide renumbering (insertion shifts everything from old slide 22 onward by +2)

Total slide count goes from 33 to 35. Update every footer "Slide number" textbox and every
internal page cross-reference below:

| Old # | New # | Slide | Internal page references to fix |
|---|---|---|---|
| 22 | 24 | Floor plan | footer `22`→`24` |
| 23 | 25 | Booking steps | footer `23`→`25` |
| 24 | 26 | Get in touch | footer `24`→`26` |
| 25 | 27 | Appendix TOC | footer `25`→`27`; body: `YEAR-END PARTIES 27`→`29`, `WHOLE-VENUE BUYOUT 28`→`30`, `CHRISTMAS EVE SET MENU 29`→`31`, `NEW YEAR'S EVE SET MENU 30`→`32`, `FESTIVE BANQUET MENU 31`→`33`, `LOCAL BUFFET SELECTION 32`→`34`, `INTERNATIONAL BUFFET SELECTION 33`→`35` |
| 26 | 28 | Golden Season intro | footer `26`→`28`; body: same 5 page references as above (`27`→`29`, `28`→`30`, `29`→`31`, `30`→`32`, `31`→`33`) |
| 27 | 29 | Private Year-end Parties | footer `27`→`29`; body: `Get in touch, page 24`→`page 26`; `The buyout night, page 28`→`page 30`. (`Three packages, page 14` and `12 free extras, page 15` are unchanged — both before the insertion point.) |
| 28 | 30 | The whole-venue buyout (Golden Season) | footer `28`→`30`; body: `Floor plan, page 22`→`page 24`. (`12 free extras, page 15` unchanged.) |
| 29 | 31 | Christmas Eve set menu | footer `29`→`31` |
| 30 | 32 | New Year's Eve set menu | footer `30`→`32` |
| 31 | 33 | Festive Banquet | footer `31`→`33` |
| 32 | 34 | Local buffet selection | footer `32`→`34` |
| 33 | 35 | International buffet selection | footer `33`→`35` |

Also fix the contents page:

- **Slide 2 (Contents)**: `BOOKING 23`→`25`, `APPENDIX 25`→`27`. (`ABOUT AURA 3`, `EVENTS WE HOST
  6`, `FOOD & DRINKS 7`, `EVENT SERVICES 15`, `SPACES 17` are unchanged — all before the
  insertion point.)
- **Slide 17 (Spaces overview table)**: its own footer `17` is unchanged. Its one internal
  reference, `Floor plan, page 22`, → `page 24`.

Slides 1, 3–17 (through the Spaces overview) and the new slides 18–21 (Pavilion, Terrasse, Main
Deck, Upper Rooftop — unmoved, same numbers) need no footer changes.

---

## 7. Slides affected — summary for sign-off

**Changed:**
- Slide 15 (Event Services): 1 icon + its title/subtext fully swapped (Logo Signage → Live
  Music/MC Stage); 11 other titles reworded; all 12 icons redrawn to the website's exact SVGs.
- Slides 18–21 (Pavilion, Terrasse, Main Deck, Upper Rooftop): **text untouched**; only their
  14 tag icons redrawn.
- 2 new slides inserted (22: The Whole Venue, 23: Bar Area), content per sections 1–2 above.
- Slides old-22 through old-33 (12 slides): footer page number +2, plus the specific internal
  page cross-references listed in section 6.
- Slide 2 (Contents): 2 page-number references updated.

**Not changed — flagging for your call, not doing automatically:**
- **Slide 17 (Spaces overview table)** lists only 4 individual spaces + one "Whole-venue
  buyout" summary row; it has no "Bar" row. We are not adding one, since you only asked for the
  two new *detail* slides. Let me know if you also want a "Bar Area" row added here for
  consistency.
- **Floor-plan slide (old 22, new 24)** already shows `Bar: 10` (matches the website's "up to
  10 seated") and `Whole venue, seated 125 / standing 200` (does **not** match the website's
  current `160 seated / 250–300 standing`). Per your instruction not to change existing Space
  slide descriptions, this is left as-is — flagging the mismatch only.
- Golden Season appendix (slides 26–30, new numbers): its own "whole-venue buyout" copy (125
  seated/200 standing, different wording entirely) is festive/seasonal content, explicitly out
  of scope — not touched beyond the page-number renumbering in section 6.
- Food & Drinks section (slides 7–14) and Dietary needs (slide 16): untouched, as before.

## 8. Build checklist for the executing session

1. Duplicate slide 21 twice to get two blank templates; move them to positions 22 and 23.
2. Fill in content per sections 1–2.
3. Redraw the 16 tag icons (14 existing + 2×2 new) and the 12 Event Services icons per sections
   3–5; keep every "Icon circle" shape's own styling untouched.
4. Apply the Event Services title/subtext changes from section 4 to slide 15.
5. Renumber every footer and fix every internal page cross-reference per section 6.
6. Save as a new version file; do not overwrite v318.
7. Spot-check: open the new slides 22–23 side-by-side with slide 21 — same fonts, same margins,
   same icon-circle size/position grid, same photo-frame borders. Open slide 15 and confirm all
   12 circles still sit on the same grid with no row/column shifted.
