# Source map: hi-fi vector map plan

Replaces the AI-rendered `assets/photos/site/cambodia-source-map.png` with a map built from real boundary and river data. It is rendered with HyperFrames. This doc covers the build only. Putting it on the website is a separate session (see "Hand-off" at the end).

## Why not the old photo

The old photo is an image-model render. It looks right at a glance, but the geometry is invented:

- It is stretched about 8 % wider than real Cambodia (the bounding box is 1.31 : 1; true Web Mercator is about 1.2 : 1).
- The province borders, the lake shape and the Kampong Chhnang shape are approximations, not real borders.

The new map keeps the old photo's **framing** (16:9 canvas, same centre, same height for Cambodia) so it drops into the same slot. It replaces the **geometry** with real data.

## Data sources

| Layer | Source | Licence |
|---|---|---|
| Province borders (25) and country outline | geoBoundaries gbOpen KHM ADM1 / ADM0 (OSM-based, 2017 boundaries) | ODbL 1.0 |
| Tonle Sap lake, Mekong riverbanks, reservoirs | OpenStreetMap via Geofabrik `cambodia-latest-free.shp.zip`, layer `gis_osm_water_a_free_1` | ODbL 1.0 |
| River centrelines (Mekong, Tonle Sap, Bassac, tributaries) | OpenStreetMap via Geofabrik, layer `gis_osm_waterways_free_1` | ODbL 1.0 |
| Neighbouring countries (Thailand, Laos, Vietnam incl. Phu Quoc), rivers outside Cambodia | Natural Earth 10m admin 0 countries, rivers and lake centrelines | Public domain |

ODbL needs a credit on the site: "Map data © OpenStreetMap contributors, geoBoundaries". Put it in small text under the map or in the footer credits.

The Tonle Sap lake polygon is the OSM water body (about 2,480 km²). That is the dry-season size, so the lake stays smaller than Kampong Chhnang, as the old accuracy checklist requires. The flooded-forest marsh around it is left out on purpose.

## Projection and framing

- Projection: Web Mercator, north up, no stretch.
- Canvas: 3840 × 2160 (16:9, the old photo's ratio).
- Fit: the mainland outline is scaled so its height equals the old photo's Cambodia height (95.5 % of canvas height). It is centred on the old photo's Cambodia centre.
- The fit numbers (scale, offsets) go into `map-anchors.json`, so any lat/long can be placed on the image later (pins, labels).

## Style (site tokens)

| Element | Colour | Notes |
|---|---|---|
| Ground | ivory `#fcfaf6` | All four image edges fade into flat ivory. |
| Sea | `#f1f3ef` | Barely visible. Fades out at the edges. |
| Neighbouring land | `#efebe3`, hairline ink 18 % | Includes Phu Quoc (Vietnam). Never sand. |
| Cambodia | sand `#e6dcc3` | Flat fill, no hillshade. |
| National border | ink `#10231e` at 55 % | About 3 px at 4K. |
| Province borders | ink at 30 % | About 2 px at 4K. |
| Water (lake, riverbanks, rivers) | river `#3f7f78` | Mekong widest, then Tonle Sap and Bassac, then tributaries as thin lines at lower opacity. |
| Kampong Chhnang | bloom `#d92b78` at 80 %, outline 100 %, soft glow | The only saturated shape. Rivers stay visible on top. |

No text, pins, compass or legend in the image. The page adds those in code.

## Build steps

All work lives in the HyperFrames project `D:\Sak\Motion\projects\aura-source-map`.

1. Download the data into `data/` (see the table above).
2. Run `python build_map.py`. It:
   - reads the layers, clips rivers to Cambodia, keeps named rivers of 40 km or more plus unnamed reaches of 25 km or more;
   - projects to Web Mercator and fits to the old photo's frame;
   - simplifies lines to 0.5 px at 4K (invisible at any size the site uses);
   - writes `assets/cambodia-source-map.svg` (standalone vector), `index.html` (the HyperFrames composition, SVG inlined) and `map-anchors.json`.
3. Run `npx hyperframes check` on the composition.
4. Run `npx hyperframes snapshot` to render the still at 3840 × 2160.
5. Make the overlay check `renders/overlay-check.png`: the new render over the old photo at 50 %.

## Accuracy checks

Check each point on the render. All are from the old Higgsfield doc (`docs/source-map-higgsfield-prompt.md`).

1. Country outline matches the real border: Dangrek escarpment in the north, the Ratanakiri / Mondulkiri bulge in the north-east, the south-west coast and islands.
2. All 25 province borders are present and unmerged.
3. Tonle Sap lake: one elongated lake, north-west to south-east, widest in the north-west, dry-season size.
4. Kampong Chhnang: the real shape, at the south-east tip of the lake, on both banks of the Tonle Sap river.
5. Tonle Sap river leaves the lake tip, crosses Kampong Chhnang and reaches the Mekong at Phnom Penh.
6. At Phnom Penh the Tonle Sap, upper Mekong, lower Mekong and Bassac meet at one point.
7. Mekong enters from Laos, passes Stung Treng, Kratie and Kampong Cham, then exits into Vietnam. Widest river on the map.
8. Phu Quoc is drawn as Vietnam (neighbour grey), never sand.
9. No stretch. North up.

## Results (built 2026-11-17)

Project: `D:\Sak\Motion\projects\aura-source-map` (HyperFrames 0.9.61, `npx hyperframes check` passes).

| File | What it is |
|---|---|
| `assets/cambodia-source-map.svg` | **Main deliverable.** Standalone vector, viewBox `0 0 3840 2160`, about 730 KB. Layer ids: `context`, `neighbours`, `cambodia`, `provinces`, `kampong-chhnang`, `water`, `national-border`, `kampong-chhnang-outline`. |
| `renders/cambodia-source-map-3840x2160.png` | HyperFrames render of the composition (`npx hyperframes snapshot --at 1`). Edges are flat `#fcfaf6`. |
| `renders/cambodia-source-map-1920x1080.png` | Downscaled preview. |
| `renders/overlay-check.png` | New render over the old photo at 50 %. |
| `renders/zoom-kch-confluence.png`, `renders/zoom-southcoast.png` | 1:1 crops for the detail checks. |
| `map-anchors.json` | Projection parameters and pixel positions: Phnom Penh confluence (1849, 1502), Kampong Chhnang town (1723, 1179), province centre, lake centre, bounding boxes. |
| `index.html` | The HyperFrames composition (SVG inlined, 2 s static). |
| `build_map.py` | Rebuilds everything from `data/`. |

Check results:

- Overlay: the lake, Kampong Chhnang, the Tonle Sap river and the Mekong sit on the old photo's positions. The country is about 8 % narrower than in the photo, because the photo was stretched. The new width is the true one.
- All nine accuracy points pass. Phu Quoc falls at the bottom edge in neighbour grey, under the edge fade.
- Mainland fills the full canvas height (y 0 to 2062), the same as the photo. The north-east corner touches the top edge. If the page needs more air, scale the image down inside its box rather than re-framing the data.

Not done here, by design: no website changes. `SourceMap.tsx` still renders the simplified placeholder `<CambodiaMap>`.

## Hand-off (next session, website)

Do not do this in the build session.

1. Copy `assets/cambodia-source-map.svg` into the AURA repo. Two options:
   - **Recommended:** keep it as a vector. Put it in `public/images/` and render it with a plain `<img>` (or inline it in a component). It is crisp at every size (about 730 KB raw, much less gzipped).
   - Or publish the PNG through the photo pipeline (`assets/photos/site/` → `npm run photos`) and use `<Photo>`.
2. `SourceMap.tsx` currently renders the simplified `<CambodiaMap>` (hand-drawn placeholder). Replace it with the new map.
3. Sizing, from the old doc: desktop full-bleed `object-cover` (the country sits in the central part of the 16:9 frame, so wide screens crop only ivory). Mobile `object-contain` at full width.
4. Pins and labels, if wanted: use `map-anchors.json` (pixel positions in the 3840 × 2160 frame) with an SVG overlay of the same `viewBox` and the same fit.
5. Add the ODbL credit.
6. Optional: delete the old photo and its published WebP files once the new map is live.
