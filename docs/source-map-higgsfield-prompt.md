# Source map: Higgsfield prompt

Replaces the hand-drawn SVG in `src/components/sections/SourceMap.tsx` (Our Story → "On The Map") with a hi-fi map of Cambodia. Kampong Chhnang, the source of our Wagyu, is highlighted.

The geography must be correct. The map is a restyle of a real locator map, not a new drawing. The model changes colour and finish only. Every outline, border, lake and river stays where the reference puts it.

## What must stay right

Check each point on every render. If one fails, regenerate. Do not fix geography by eye.

| # | Feature | What is correct | Common AI failure |
|---|---|---|---|
| 1 | Country outline | Same as the reference: Dangrek escarpment along the north, the bulge of Ratanakiri and Mondulkiri in the north-east, the coast in the south-west. | Rounded or simplified outline, lost coastline detail. |
| 2 | Province borders | Keep every border from the reference as it is. Do not add, merge, move or remove any. | Borders invented, merged or smoothed into blobs. |
| 3 | Tonle Sap lake | One elongated lake running north-west to south-east. Widest in the north-west, narrowing to a tip in the south-east. Dry-season size (about 2,500–3,000 km²), so it is clearly smaller than Kampong Chhnang (about 5,500 km²). | Lake swells to flood-season size, becomes an oval, turns round or splits. |
| 4 | Kampong Chhnang | The exact dark-red shape. A rounded mass on the west bank of the Tonle Sap river, with a smaller lobe across the river in the north-east. It sits at the south-east tip of the lake. | Lobe lost, province shifted west of the river, or drawn as a circle. |
| 5 | Tonle Sap river | Leaves the south-east tip of the lake, runs south-east through the north-east corner of Kampong Chhnang, and reaches the Mekong at Phnom Penh. | River drawn beside the province instead of through it, or hidden by the highlight. |
| 6 | Phnom Penh confluence | The Tonle Sap river, the upper Mekong, the lower Mekong and the Bassac meet at one point. | The four arms meet at different points. |
| 7 | Mekong | Enters from Laos in the north-east, runs south past Stung Treng, Kratie and Kampong Cham to Phnom Penh, then south-east into Vietnam. The widest river on the map. | Straightened course, wrong width order. |
| 8 | Phu Quoc | The large island off the south coast near Kampot belongs to Vietnam. Draw it like the neighbouring countries, never in Cambodia's sand colour. | Island coloured as Cambodia. This is politically sensitive. |
| 9 | Proportions | No stretch. North is up. The lake and the province keep their width-to-height ratios from the reference. | The model stretches a near-square map to fill 16:9. |

## Prepare the reference

The proportions in point 9 depend on this step.

1. Get a high-resolution copy. The downloaded `Cambodia_Kampong_Chhnang_locator_map.svg.webp` is only 500 px wide, so the model must guess fine detail. Open the file's page on Wikimedia Commons and download the PNG at 2,000 px or larger.
2. Put the map on a 16:9 canvas filled with `#fcfaf6`. Do not resize it to fit. Scale the map so its height is 80 % of the canvas height, and centre it. The map then covers about 50 % of the canvas width.
3. Export at 3840 × 2160 and upload that as the reference.

Because the canvas already has the final shape, the model has no reason to stretch or move the map.

## Settings

| Setting | Value |
|---|---|
| Model | Nano Banana Pro, in edit / reference mode. Seedream 4 as a backup. |
| Reference | The padded 16:9 reference from the step above. |
| Aspect ratio | 16:9 (the same as the reference). |
| Resolution | 4K (3840 × 2160). Do not go lower than 2560 × 1440. |
| Batch | 4. Pick the render that passes all nine checks. |

## Prompt

```text
Restyle the reference map. This is an edit, not a new drawing.

Keep all geometry exactly as it is in the reference: the outline of Cambodia, every province border, the coastline and islands, the Tonle Sap lake, every river line and the dark red Kampong Chhnang province. Do not move, resize, rotate, stretch, smooth, simplify or redraw any line or shape. Do not add or remove any river, lake, island or province. The canvas is already 16:9 with ivory margins. Keep the map at its current size and position, with north up.

Change only the colours and the surface finish.

Background: flat warm ivory #fcfaf6. Replace the light blue sea and the grey neighbouring countries with very faint ivory tints. Neighbouring land (Thailand, Laos and Vietnam, including the Vietnamese island of Phu Quoc off the south coast) is a barely visible warm grey #efebe3 with a hairline edge. The sea is a barely visible cool tint #f1f3ef. All four image edges fade into flat #fcfaf6, with no frame, border, vignette or shadow.

Cambodia: warm sand #e6dcc3 with a fine matte paper grain. Add very low-contrast hillshade on the existing terrain only: the Cardamom and Elephant mountains in the south-west, the Dangrek escarpment along the northern border and the eastern highlands. The hillshade must not change any outline. The national border is a thin, crisp line in #10231e at about 50 % opacity. Keep every province border as a hairline in #10231e at about 15 % opacity.

Water: recolour every water feature exactly where it already is, in muted jade-teal #3f7f78 with a lighter inner highlight #8fb9b0. The Tonle Sap lake keeps its exact outline and size: an elongated lake from north-west to south-east, widest in the north-west and narrowing to its south-east tip, where the Tonle Sap river leaves it. Fill the lake with flat teal and a very subtle water texture, with no waves and no swelling. Every river keeps its exact course and relative width: the Mekong is the widest, the Bassac and the Tonle Sap river are thinner, and the tributaries are hairlines. At Phnom Penh, the Tonle Sap river, the Mekong and the Bassac meet at one point.

Kampong Chhnang: keep its exact outline, including the smaller lobe east of the Tonle Sap river. Fill it with rich magenta-crimson #d92b78 at about 80 % opacity, with a crisp 100 % #d92b78 outline and a very soft glow in the same colour. The glow must not spill into the lake. The Tonle Sap river stays clearly visible on top of the fill. This is the only saturated colour in the image and the focal point.

Style: refined, minimal luxury editorial cartography, like a map printed in a high-end restaurant book. Top-down and flat, with no perspective. Matte finish, soft even light, clean vector edges.

No text of any kind: no labels, country names, city names, letters, numbers, compass, legend, scale bar, pins, icons, roads or grid lines. Labels are added later in the website code.
```

## Negative prompt (if the model has a field for it)

```text
redrawn geography, distorted borders, simplified coastline, smoothed outline, stretched map, rotated map, moved provinces, merged provinces, invented rivers, missing rivers, enlarged lake, round lake, flooded lake, extra lakes, text, labels, letters, typography, watermark, logo, compass, legend, scale bar, pins, markers, icons, roads, grid, frame, border, vignette, drop shadow, 3D tilt, perspective, globe, satellite photo, saturated blue water, neon, heavy texture, dark background, cluttered
```

## Check the output before use

1. In an image editor, put the padded reference on top of the render at 50 % opacity.
2. The outline, the lake and the Kampong Chhnang shape must line up. A drift of a few pixels at 4K is fine. A changed shape is not.
3. Go through the nine points in "What must stay right".
4. Confirm there is no text in the image.
5. Confirm the edges are flat `#fcfaf6`. If they are not, fade them in the editor.

The highlight uses bloom `#d92b78`, the brand accent that the legend chip already uses. For a true red as in the reference, use `#b3263a` in the prompt and the legend.

## If the geography will not hold

Image models redraw shapes. Even in edit mode, they can move borders or reshape the lake. If two batches fail the overlay check, do not use AI geometry.

Use this approach instead:

- The Wikimedia source is an SVG with real vector paths. Copy the paths for Cambodia, the lake, the rivers and Kampong Chhnang into `SourceMap.tsx`, and colour them with the site tokens. The geography is then exactly right at every size.
- Optional: use Higgsfield only for a paper-and-hillshade texture with no geography in it, and place it under the SVG.

Check the licence on the file's Wikimedia Commons page. Many locator maps there are CC BY-SA, which requires a credit and a share-alike licence for the derived map. This applies to both approaches.

## How it goes into the page

1. Save the chosen render as `assets/photos/site/cambodia-source-map.png`, then run `npm run photos`.
2. In `SourceMap.tsx`, replace the drawn SVG layers (country, rivers, province, panel `rect`) with the image. Keep the SVG on top only for the pins, labels, route and compass, so the copy stays in `src/content/pages.ts`.
3. Sizing:
   - Desktop: the map block becomes one full screen, `h-[100svh]`, full-bleed, image `object-cover`. The country sits in the central 50–60 % of the width, so 16:10 and 21:9 screens crop only empty paper.
   - Mobile: a phone screen is portrait, and `object-cover` would cut off the country. Use `object-contain` at full width instead. The ivory edges blend into the section, so the image looks seamless.
   - The SVG overlay uses the same `viewBox` as the image (`0 0 3840 2160`) and the same fit (`cover` / `contain`), so the pins stay in the right places.
4. Measure the new pin positions for Kampong Chhnang, Phnom Penh and the lake label on the final image, then update `ABOUT.sourceMap` in `src/content/pages.ts`.
5. Legend: change the river chip from forest to the jade-teal `#3f7f78`. Add it as a token in `globals.css`, for example `--color-river`.
