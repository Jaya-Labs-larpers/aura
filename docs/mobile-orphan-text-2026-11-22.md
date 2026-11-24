# Mobile orphan text crawl — 2026-11-22

Read-only crawl of mobile text layout (375 × 812, 2x DPR, touch emulation) on `/`, `/events`, `/contact`. No code was changed. This is a work order for another session — it has the evidence and what to fix.

"Orphan" = a short word/phrase stranded alone on the last wrapped line of a heading or paragraph.

## How it was tested

- Chrome DevTools MCP, CDP device emulation (`375x812x2,mobile,touch`) — not `resize_page`, which is skewed by OS display scaling on this machine.
- Per text node: `Range` + `getClientRects()` per word, clustered into visual lines by `top` position, flagged when the last line has 1 word (or ≤2 words ≤10 chars) while earlier lines had more.
- Contact page accordion panels were opened one at a time (single-open accordion) and re-measured in the visible state to rule out false positives from closed (`height:0`/`overflow:hidden`) panels.
- Checked for page-level horizontal overflow (`scrollWidth` vs `innerWidth`) — none found on any of the 3 pages.
- Events carousel's horizontal scroll (drag carousel, `cursor-grab`) is intentional, excluded from findings.

## Findings and fixes needed

### Home (`/`)

| # | Where | Full text | Orphan |
|---|---|---|---|
| 1 | `h1` hero | "Welcome to AURA" | "AURA" alone on line 2 |
| 2 | `p` hero subtitle | "Mekong Modern Rooftop Dining in Phnom Penh" | "Phnom Penh" alone on line 2 |
| 3 | `h2` | "Plan Your AURA Experience" | "Experience" alone |

**Fix:** find these strings in `src/content/home.ts`, insert `&nbsp;` (or a non-breaking-space character) between the last two words so they wrap together, e.g. "Phnom&nbsp;Penh". Verify at 375px that the pairing still fits on one line and doesn't push the line count up elsewhere (320px narrow devices too).

### Private Events (`/events`)

| # | Where | Full text | Orphan |
|---|---|---|---|
| 4 | `p` intro | "...yours, but yours." | "but yours." alone on last (4th) line |
| 5 | `p` "Best for" list item | "...flexible table set-ups" | "set-ups" alone on 3rd line |
| 6 | `h2` | "Plan your event at AURA" | "at AURA" alone on line 2 |
| 7 | `p` footer contact line | "...+855 92 663 389 · sales@auracambodia.asia" | email address alone on line 2 |
| 8 | Occasions carousel card captions (5 of 6 cards) — e.g. "Year-end and Christmas parties, festivals and company milestones.", "Client dinners, appreciation nights and industry mixers.", "Welcome and farewell parties, onboarding and recruitment days.", "Product launches, brand activations and announcements.", "Reserved seating and shareable plates for your whole group." | **Clipped, not just orphaned** — `truncate` (single-line ellipsis, fixed ~230px card width) cuts these mid-sentence |

**Fix (1, 4, 6, 7):** same `&nbsp;` approach in `src/content/events.ts` for items 4, 6, 7. Verify item 4's paragraph still reads correctly across breakpoints (it's long — check it doesn't also orphan at other widths).

**Fix (8) — real content loss, higher priority than the others:** the Occasions carousel caption needs more than one line at mobile widths. In the carousel card component (likely `Offers.tsx` / an Occasions-specific card, grep for `truncate` near the Occasions section), replace `truncate` with `line-clamp-2` (or widen the card) so captions aren't silently cut off. Confirm with design whether 2 lines fits the card's fixed height before shipping.

### Contact (`/contact`)

| # | Where | Full text | Orphan |
|---|---|---|---|
| 9 | FAQ "Reservations" panel | "...or let us help you plan a private celebration." | "private celebration." alone on 3rd line |
| 10 | FAQ "Dress Code & Children", 1st paragraph | "There's no dress code at AURA — come as you are." | "are." alone on line 2 |
| 11 | FAQ "Dress Code & Children", 2nd paragraph | "Children are always welcome, though ours is a restaurant and bar designed with grown-ups in mind." | "mind." alone on last (3rd) line |
| 12 | FAQ "Gift Vouchers" | "Share an evening at AURA with someone special. Gift vouchers are available to purchase..." | "the rest." alone on last (4th) line |

**Fix:** same `&nbsp;` approach, in `src/content/pages.ts` (contact FAQ copy). "Opening Hours", "Press & Media" and "Find Us" panels are clean — no change needed there.

**Not a bug, no fix needed:** `<h1>Contact AURA</h1>` measures `clientWidth: 1` — looks like a visually-hidden (sr-only) duplicate heading next to a visual hero title. Confirm it's intentionally sr-only before touching it; if so, leave alone.

## Checked, no issue found

- No page-level horizontal overflow on `/`, `/events`, or `/contact` at 375px.
- The 22 "overflow" elements flagged mid-crawl on `/events` are the intentional horizontal drag-carousel (`cursor-grab`, `overflow-clip`) — not a bug.

## Done when

- Items 1–3, 4, 6, 7, 9–12: each orphaned line now wraps as 2+ words on its last line at 375px and 320px wide, without pushing extra line breaks earlier in the same text.
- Item 8: Occasions carousel captions show full text (wrapped or on 2 lines), not mid-word/mid-sentence cutoff.
- No new horizontal overflow introduced on any of the 3 pages at 375px.
- Re-check against desktop widths too — a `&nbsp;` fix for mobile must not create a new orphan at 1440px.
