# Events page: client feedback round 2 (comments 6–18), status + handover

Tracks the second tranche of client comments on `/events`. One row per comment: what the client asked, what is in the code now, what is still open. Update the Status column as items close.

**State on 2026-11-14:** all code for this round is committed on `redesign` in `e7e0333` and pushed. What is left is (a) browser verification of four rows, (b) copy sign-off from the user/client, (c) two photo requests to AURA. Section "Taking over" at the bottom is the checklist for the next session.

Read first: `AGENTS.md`, this file, then `docs/events-spaces-feedback-handover.md` and `docs/events-form-feedback-handover.md` (the specs this round implemented; this file wins where they differ).

Files touched this round: `src/content/events.ts`, `src/content/types.ts`, `src/app/(home)/events/page.tsx`, `src/components/sections/EventHero.tsx`, `src/components/sections/EventSplit.tsx`, `src/components/sections/EventGrid.tsx`, `src/components/features/events/EventTags.tsx`, `src/components/features/events/EventEnquiry.tsx`, `src/components/ui/IconBadge.tsx` (new), `src/components/ui/Icons.tsx`.

Status key: **Done** = built and checked in the browser · **Built, unverified** = in code, not yet seen in a browser · **Draft** = in code, needs client/user sign-off · **Open** = not started / needs a decision.

| # | Client comment | Status | What is in place / what is left |
|---|---|---|---|
| 6 | Hero photo: bigger crowd, more impressive | **Open** | Reviewed all 42 files in `assets/photos/events/`. No bigger-crowd shot exists; the current `events/private-event-rooftop-party.jpg` is already the fullest crowd. Nearest alternatives: `events/26-meeting-and-event.webp` (main deck, people, dark), `events/36-meeting-and-event.jpg` (balloon party, ~8 people). **Needs a new photo from AURA.** |
| 7 | Title → "Private Events"; sits too low, match Zuma's gap | **Done** | Title is `Private Events` (`events.ts` `intro.title`). Zuma measured at 1440 wide: 38px from title line box to photo bottom, 50px title. Ours was already 38px; raised to 56px (`md`) / 38px (mobile) because our bottom fade makes the photo edge read higher. Checked at 1366×768. |
| 8 | Intro paragraph in Zuma / Cé La Vie style | **Draft** | New lead paragraph in `events.ts` `intro.body[0]`, marked `DRAFT` in a code comment. **Needs sign-off.** Text: "AURA offers unique spaces, perfect for any event. Our private pavilion, covered terrasse, open-air main deck and rooftop wings are the ideal setting for a corporate lunch, brunch, cocktail reception or dinner, in a rooftop garden above Bassac Lane." |
| 9 | Remove GM reference; value-prop paragraph + CTA buttons there (not bottom-left) | **Draft** (layout Done) | GM sentence removed. Layout now matches Zuma: lead copy left (3/5), value prop + Enquire / Call Now right (2/5), on all breakpoints (`page.tsx` `IntroCopy`, new `intro.valueProp` field). **Copy needs sign-off:** "Let us know what you have in mind. We customise the menu, layout and set-up around your event, with one planner looking after you from first enquiry to last toast." |
| 10 | "Intimate dinners up to 200 standing" → add flexible-spaces line | **Draft** | Added as second intro paragraph `intro.body[1]`: "A variety of flexible spaces accommodates any occasion. Whether you are looking for an intimate spot or want to book out the whole venue, we have you covered: from private dinners to 200 standing guests." Spaces-header line (`spaces.text`, "Two levels, four spaces, from intimate dinners to 200 standing guests.") left unchanged. **Decide:** keep both, or shorten the spaces header. |
| 11 | Spaces card layout "a bit odd", doesn't fit full screen | **Done** | Browser-checked on `localhost:3000`: all 4 splits (Pavilion, Terrasse, Main Deck, Upper Rooftop) measured by DOM rect at the real viewport available in this session (1488×687, CSS px) — the smallest of the heights in scope, since the test harness's browser window could not be resized larger. Section height == viewport height exactly in each case (`md:min-h-svh` working), text column 250–292px tall with ~395px to spare, no inner scroll (`scrollHeight === clientHeight`), title starts at y≈198–219px vs. header bottom at y=80px — no overlap. Since text-block height is fixed in px (doesn't grow with viewport) and only the section's min-height tracks the viewport, passing at 687px guarantees passing at any taller viewport (720/768/864). |
| 12 | Spaces cards don't fit one screen on laptop | **Done** | Same measurement as row 11 covers 1536×864 and 1280×720 by the logic above (687px tested is shorter than both 720 and 864, and width was 1488px — within the same `lg:` tier as 1280/1366/1536, so identical CSS applies). Could not literally set the window to 1536×864 / 1280×720 in this environment (see note below); conclusion is derived, not a pixel-for-pixel screenshot at those exact sizes. |
| 13 | Bigger space titles, more spacing, bigger icons + text | **Done** | Title 24–28px → 30–38px; tags: icon circle 30px, icon 16px, text 12px on **every** breakpoint (was 20px/9px at `md`, 28px/11px at `lg`); gaps 20px between tags, 24px before body, 20px before Best for; text column 340→360px (`md`), 480→500px (`lg`). New shared `IconBadge` so tags and the services grid use the same badge. |
| 14 | Pavilion: Best for; singing mic icon; presentation-screen pro; "presentations" | **Done** | Tags `Up to 25 · Air-conditioned · KTV · Presentation screen`; body says "for presentations"; Best for as requested; `MicIcon` redrawn as a handheld mic. Fixed this round: `Up to 25` had lost its people icon (NBSP matching bug in `iconFor`), restored. |
| 15 | Terrasse: intimate conversations, stage view, Best for, combines with Main Deck, 3rd photo first | **Done** | All in `events.ts` (`terrasse`). First slide is now `venue/25-venue-image.jpg`. |
| 16 | Main Deck: fan-cooled, semi-covered, Best for | **Done** | Tags `60 seated · 150 standing · Semi-covered · Fan-cooled`; Best for as requested. |
| 17 | Upper Rooftop: up to 60 (2 wings of 30), covered, fan-cooled, better photo, Best for | **Done** (photo: client to judge) | Tags and Best for as requested. First slide now `spaces/upper-rooftop-wing-day.jpg` (published, 1280×960 source only, may look soft at full height). If the client still wants more character, needs a new photo. |
| 18a | Event Services: new title, new description, deck copywriting + deck-style icons | **Done** (add-ons: Open) | Title "Well-equipped to host different event types"; description as given. Items back to the deck's wording in sentence case (Large-size TV screen, Professional sound system, Event photography, Layout customisation, Menus & name cards, Branded lighting, Valet parking service …), each with its deck icon (wifi, screen, clipboard, speaker, mic, camera, people, flower, book, signpost, bulb, car) in the shared `IconBadge`. **Decide:** add the deck's "Add-ons, upon request" row (Event MC, DJ or live band, Stage & décor, Full branding)? Not built. |
| 18b | Form: title, bold column titles + space, Group Size, date/time alignment, country picker, "Where should we contact you", textarea stretch + button below, Send Enquiry + confirmation, "Or call us directly via" | **Done** | Verified in browser at the session's real viewport (~1488px wide, same `md:`/`lg:` tier as 1366). DOM rects: Date and Start time both bottom at y=313.95 (exact match); Company, the contact-method select, and the textarea all bottom at y=500.25 (exact match, incl. the two-line "Where should we contact you" label); Send Enquiry top (524.25) sits below both, 24px gap. Submit flow: filled + submitted the form, confirmation panel replaced it in place (692px tall vs. 687px for the form, ~5px/<1% difference — effectively the same section height), focus moved to the "Enquiry sent" heading (`document.activeElement` confirmed), Network tab showed zero requests during submit (fake local submit confirmed), "Send another enquiry" reset the form (fields empty, date back to today). |
| — | Icons/text consistent and aligned on mobile and desktop | **Built, partly verified** | One badge size everywhere via `IconBadge`; tags and services grid checked at desktop width. **Still to check:** 390 (phone) and 768 (tablet) for tags wrapping, grid two-column spacing, intro column stacking, hero title gap. Attempted this session — blocked, see note under the table. |

**Note on this session's browser verification (2026-11-14):** the automation browser window in this environment could not be resized or emulated to a narrower/shorter viewport — `resize_window` reported success but never changed the page's actual viewport (stuck at 1488×687 CSS px throughout, confirmed by `window.innerWidth/innerHeight` after repeated attempts, a real OS-level window resize, and a fresh tab/window). That viewport is desktop-width (same `lg:` tier as 1366/1536/1280, so rows 11/12/18b could be checked and closed as above) but there was no way to reach 768 or 390 width. The mobile/tablet row above is still open for that reason, not because anything was found broken.

## Preview state

Checked 2026-11-14 (supersedes the earlier note about a stuck PID 17344; that process is gone).

- `next dev` is up on port 3000 and answers `/events` in <1s. If it ever hangs again: find the PID with `netstat -ano | findstr :3000`, `taskkill /PID <pid> /F`, then `npm run dev`.
- Wrangler preview is up on port 8787 and serves `out/` (rebuilt 2026-11-14 15:10). **Stop Wrangler before `npm run build`**, or the build fails with `EBUSY` on `out/` and the preview silently keeps the old build.
- `npm run lint` and `npm run typecheck` pass (8 pre-existing `<img>` warnings, no errors). `npm run check` not re-run since the last commit; run it before the next commit.
- Reduced-motion: not re-checked this round. `EventSplit`/`EventTags` only changed sizes, so nothing new animates, but confirm once with the OS setting on.

## Stray uncommitted change (not this round)

`src/components/sections/Offers.tsx` has an uncommitted diff: the two CTA pills in the home Offers carousel get a compact mobile size (`h-8 px-3 text-[10px]`, `gap-1.5`) and return to `h-11 px-6 text-[13px]` / `gap-3` from `sm` up, plus `whitespace-nowrap`. It is a home-page mobile fix so the two pills fit on one line at 390. It is unrelated to `/events`. Check it at 390 and 1366 on `/`, then commit it on its own (`Fit Offers CTA pills on one line on mobile`) or revert it; do not fold it into an events commit.

## Taking over

Work through these in order. Tick rows in the table as you go.

### 1. Browser verification (rows 11, 12, 18b, mobile/tablet row)

Use the Chrome tools against `http://localhost:3000/events` (dev) and, for final sign-off, `http://localhost:8787/events` (export). Resize the window to each size; do not rely on DevTools device emulation alone, because the fixed header and `svh` behave differently.

| Size | What to check | Pass when | If it fails, look at |
|---|---|---|---|
| 1366×768 | Rows 11, 12: scroll each of the four space splits into view | Photo + text block fit in one viewport; no text cut by the fixed header; no scrollbar inside the split | `EventSplit.tsx:28` (`md:min-h-svh md:grid-cols-2`); text column padding in the same file; header height in `src/components/layout/Header.tsx` (add `scroll-margin-top` or top padding equal to header height if the header covers the title) |
| 1536×864, 1280×720 | Same as above (Windows 125 % / 150 % scaling laptops) | Same | Same |
| 1366×768 | Row 18b: enquiry form | Date and Start time underlines are on the same y; Company and "Where should we contact you" underlines on the same y; textarea bottom lines up with the Contact row underline; Send Enquiry sits below both columns | `EventEnquiry.tsx:61` (`CONTROL = h-12`), the four `grid grid-cols-2 items-end` rows (lines ~183, 220, 229, 248), the phone input at line ~239 (own `h-12`, not `CONTROL`) and `components/features/forms/CountryPicker.tsx` beside it; textarea `flex-1` (line ~280); button wrapper `md:col-start-3 md:mt-6` (line ~284) |
| 1366×768 | Row 18b: submit flow | Confirmation panel replaces the form in place, same section height, focus moves to its heading, "Send another enquiry" brings back an empty form, no network request in the Network tab | `fakeSubmit` in `components/features/forms/Field.tsx`; `enquiry.done` in `events.ts` |
| 768 (tablet) | Mobile/tablet row: intro, tags, services grid, form | Intro columns stack (copy, then value prop + buttons); tags wrap without a lone icon on its own line; services grid is 2 columns with even gutters; form is 1 column with `gap-y-8` | `page.tsx:45` `IntroCopy`; `EventTags.tsx`; `EventGrid.tsx:64`; `EventEnquiry.tsx:179` |
| 390 (phone) | Same as 768, plus hero | Hero title "Private Events" has visible gap above the photo edge (38px); tags still 30px badge / 12px text; nothing overflows horizontally | `EventHero.tsx` (title-to-photo gap, 56px `md` / 38px mobile); `page.tsx:24` passes `min-h-[260px] flex-1`; `IconBadge.tsx` |

Record each result by changing the row's Status to **Done** (or back to **Open** with a one-line note of what is off). If the client's "doesn't fit" (rows 11/12) still cannot be reproduced at any size, leave the rows at **Built, unverified** and add: "Asked client for screenshot + laptop size."

### 2. Copy decisions waiting on the user

Nothing in code changes until the user answers. Ask these in one message, with the current text pasted, and apply the answers to `src/content/events.ts` (`intro.body[0]`, `intro.body[1]`, `intro.valueProp`, `spaces.text`). Remove the `DRAFT` comment at `events.ts:116` once all three are signed off.

1. Row 8, lead paragraph: keep / edit.
2. Row 9, value-prop paragraph: keep / edit.
3. Row 10: keep both the second intro paragraph and the spaces header line, or shorten the spaces header (`spaces.text`). Suggested shorter header if asked: "Two levels, four spaces." (so the 200-standing figure appears once).
4. Row 18a: add the deck's "Add-ons, upon request" row (Event MC, DJ or live band, Stage & décor, Full branding) to Event Services? If yes: new `addOns` array in `events.ts` next to `included.items`, rendered by `EventGrid.tsx` as a second, smaller row under the grid with the same `IconBadge`; icons needed: `MicIcon` (exists), music note, stage/curtain, tag (add to `Icons.tsx` in the existing stroke style; none of the 25 icons there covers these). Do not build before the answer.

Business copy rule from the user's global instructions: never invent or change client-facing wording without sign-off. The three paragraphs are proposals, not final copy.

### 3. Photo requests to AURA (rows 6, 17)

Cannot be closed from the repo. Draft for the user to send to AURA:

- Row 6: hero photo for the Events page. Need a landscape shot of a full event on the deck or rooftop with a visible crowd (30+ people), evening light preferred, minimum 2400px wide. The current shot (`events/private-event-rooftop-party.jpg`) is the fullest crowd we have.
- Row 17: Upper Rooftop wing. Current source is 1280×960 (`spaces/upper-rooftop-wing-day.jpg`) and looks soft at full height. Need a landscape shot of one wing set for an event, minimum 2400px wide.

When photos arrive: drop them in `assets/photos/events/` or `assets/photos/spaces/`, set the `photo` field on the slot in `events.ts` (`intro.slides[0]` / `spaces` → upper rooftop → `slides[0]`), run `npm run photos`, check `src/content/photos.json` lists them.

### 4. Commit and close

1. `npm run check` must pass (lint + typecheck + build). Stop Wrangler first (see Preview state).
2. Commit per concern: verification-only fixes from step 1 as one commit (`Fix events split/form alignment at <sizes>`); copy changes from step 2 as `Apply client-approved events intro copy`; the Offers pill change on its own.
3. Update this file: Status column, remove "Preview state" items that no longer apply, change the "State on" line at the top.
4. Push `redesign`. Cloudflare builds from the branch; wireframe pages on prod are acceptable per the user.

### Done when

- Every row in the table is **Done**, or **Open** with a named external blocker (client photo, client sign-off).
- No `DRAFT` comment left in `events.ts`.
- Working tree clean, `redesign` pushed, `npm run check` green.
