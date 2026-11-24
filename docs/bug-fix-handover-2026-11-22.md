# Bug fix handover — 2026-11-22

This is a work order to fix the bugs in `docs/bug-crawl-2026-11-22.md`. Read that report first. It has the evidence, repro steps and line numbers. This file says what to fix, in what order, and what not to touch.

## Before you start

- Branch: `redesign`. The crawl ran at `dc3eeb3`.
- `src/app/(home)/events/page.tsx` has an uncommitted change that is not part of the crawl. Do not revert it. Ask the user about it if it blocks you.
- Read `AGENTS.md`. Next.js 16 differs from older versions. Read the relevant guide in `node_modules/next/dist/docs/` before you change routing or layouts.
- Follow the project rules:
  - Copy, links and contact details live in `src/content/`. Components do not hard-code them.
  - Use design tokens from `globals.css`, not hex values.
  - Motion respects `prefers-reduced-motion`.
- Do not invent or change client content. The "Do not fix" list below applies.
- Run `npm run check` (lint, typecheck, build) after each group of fixes.
- Commit only when the user asks.

## Decisions to confirm with the user first

Ask these in one message before you start H1, M6, M8 or M9.

1. **H1, the `/reservation` URL.** Recommended: replace the legacy page with a new-design page at `src/app/(home)/reservation/page.tsx` that renders `BookingForm`. Then delete the `(classic)` route group and its dead code (L10). The other choice is to delete the route and change `RESERVE.href`. That choice leaves no working URL for direct visits or for visitors without JavaScript.
2. **H2 / M6, the cocktail link target.** The Bar menu (`bar-menu`) has 0 items and shows "coming soon". Ask whether "Discover our Signature Cocktails" should link to `/menu/bar-menu` now or stay on `/menu` until the bar menu arrives.
3. **M8, the Terms checkbox.** There is no terms page. Ask whether to remove the checkbox, or to keep it and wait for the client's terms text and URL.
4. **M9, "View Brochure".** Ask whether to hide the button until the client sends a brochure PDF.

## Fix order

### 1. High

**H4 — Escape in a picker closes the overlay.**
- `DatePicker.tsx:122-126` already calls `event.preventDefault()` on Escape. Make the overlay's handler (`ReservationOverlay.tsx:34-39`) ignore events where `event.defaultPrevented` is true.
- Check that `CountryPicker.tsx:96` also calls `preventDefault()`.
- Test: open Reservations, open the date picker, press Escape. Only the calendar closes. Press Escape again. The overlay closes.

**H3 — No time slots late in the day.**
- In `BookingForm.tsx`, compute "today" and "minutes now" in the `Asia/Phnom_Penh` time zone (use `Intl.DateTimeFormat` with `timeZone`), not the device clock.
- If no slots are left today, default the date to tomorrow. Today must also be blocked or marked as full in the date picker.
- Use the helpers in `src/lib/dates.ts` and remove the copies of `isoDate` and `displayDate` at `BookingForm.tsx:46-53` (part of L10).
- Test: fake a clock after 22:00 Phnom Penh time. The form must offer a valid date and time with no manual change. Also test with the device set to another time zone.

**H2 — Home page menu links go nowhere.**
- Menu pages are routes (`/menu/[category]`), not anchors. Category keys come from `src/content/menu.json`.
- Change the links in `src/content/home.ts`:
  - `:108` "Explore our Steak Menu": change `/menu#menu-signature` to `/menu/steaks`.
  - `:124` "See Our Local Specialties": change `/menu#menu-main-course` to `/menu/mains`.
  - `:116` "Discover our Signature Cocktails": use the answer to decision 2.
- Test: each link opens the correct tab and category on desktop and mobile.

**H1 — The legacy `/reservation` page.**
- Use the answer to decision 1.
- If you use the recommended choice:
  - Build the new page in the `(home)` layout. Reuse `BookingForm`. Take the title and copy from `src/content/`.
  - Delete `src/app/(classic)/`, including the empty `contact/` folder.
  - Delete the legacy-only code: `src/components/site/*`, `src/components/reservation/*`, `src/components/menu/MenuTabs.tsx`, `src/lib/site.ts`, `src/lib/utils.ts`, `src/types/site.ts`.
  - Before you delete each file, grep for imports. Check that nothing in the new site uses it.
- The Reserve buttons must still open the overlay when JavaScript is on.
- Test: load `/reservation` directly. It must use the new design and show no `/team` link and no 10 PM hours. Also check `out/reservation.html` after the build.

### 2. Medium

- **M1 — Overlay focus.**
  - In `ReservationProvider.show()`, save `document.activeElement` before the page becomes `inert`.
  - When the overlay opens, move focus to the dialog or its first field.
  - When the overlay closes, return focus to the saved element.
  - Keep Tab inside the dialog.
- **M7 — Second footer phone number.** At `Footer.tsx:72`, make `+855 98 663 389` a `tel:` link, the same as the first number. If it is hard-coded there, move it to `src/content/site.ts`.
- **M2 — Offer text is cut off.** In `Offers.tsx:77` and `:83`, remove or relax `line-clamp`, or widen the title column. Do not shorten the copy. The copy is client content. Test every slide at 1440 px and 390 px.
- **M3 — Mobile menu category is below the screen.** After a category tap on mobile, scroll to the category heading, not to the top. Do this only on the stacked layout, below the `md` breakpoint. Use Lenis `scrollTo` with the heading element. Keep the desktop behaviour.
- **M4 — Leaf covers text.**
  - Put the footer `PlateLeaf` (`Footer.tsx:18`) behind the text (z-index), reduce its opacity, or move it away from the Opening Hours block.
  - Do the same for the leaf marks on "Recognised by our guests" (Our Story) and "Plan your event at AURA" (Events) on mobile.
- **M5 — Placeholder captions.** Give `Placeholder.tsx` a caption colour that contrasts with its own background, not `currentColor`. Check the Set A/B/C and Bar Menu panes and the Executive Chef card.
- **M6 — Lunch link.** Leave it alone until the lunch menu arrives. The TODO is at `home.ts:135`. If the user wants it now, `/menu/set-a` shows "coming soon".
- **M8, M9.** Use the answers to decisions 3 and 4.

### 3. Low

- **L1 — Tap targets.** Make the hit area at least 24 × 24 px, and the visible dot can stay small. Do this for:
  - the offer dots and the events slider dots (`SplitSlider.tsx:82`)
  - the menu tabs (`MenuShell.tsx:92-106`)
  - the footer bottom links
  - the contact checkbox
- **L2 — Text under 11 px.** Raise the sizes listed in the report to 11 px or more. Let the menu price note wrap instead of truncate.
- **L3 — Clipped phone placeholder.** Let the `PhoneField.tsx` input shrink correctly (`min-w-0`), or use a shorter placeholder format. Test at 390 px and at the narrowest desktop column.
- **L4 — Invisible slider arrows.** Show the `SplitSlider` previous and next controls on touch and hover, not only on keyboard focus.
- **L5 — Mobile menu and inert.** Make the page behind the mobile menu `inert` while the menu is open, the same as `ReservationInert`.
- **L6 — Same-day events.** Ask the user whether a minimum lead time is needed before you change anything.
- **L7 — Page titles.** If H1 creates a new page, use the "Page · AURA" template.
- **L8 — No footer on Events and Menu.** Ask the user if this is intended. Do not change it without a yes.
- **L9 — Nav contrast on Contact.** Add a scrim or text shadow behind the header nav at the top of `/contact` only. Alternatively, start the header in its solid state there.
- **L10 — Dead code.** Delete it with H1. Also remove the unused `eslint-disable` at `MenuShell.tsx:76`.

## Do not fix (client sign-off needed)

These are content questions. Do not change them. List them for the user at the end.

1. Opening hours: 11:30 AM – 01:00 AM against 10:00 PM (`home.ts:167`).
2. The "Getting up" placeholder text (`home.ts:170`).
3. The Tripadvisor URL goes to the Tripadvisor home page (`site.ts:29`, `home.ts:154`).
4. Venue capacity: 160 / 250–300 (`events.ts:83`, `:162`). The spaces add up to 156. The earlier handover said 165 / 200.
5. "See NYE Highlights" goes to `/events` (`home.ts:82`).
6. The Our Story placeholders: Executive Chef name and bio, and the wireframe photos.
7. The "Join the Team" CV address is `sales@auracambodia.asia`.

## Done when

- `npm run check` passes, with no new lint warnings.
- Each fixed item passes its test at 1440 × 900 and at 390 × 844 (touch). Use a headless browser or DevTools device mode.
- These still work as they did in the crawl's "Checked, no issue found" list:
  - the mobile menu
  - the overlay open/close and scroll restore
  - form validation and the confirmation message
  - reduced motion
  - the `<noscript>` fallback
- No horizontal overflow and no console errors on any route.
- A short reply to the user lists:
  - what was fixed
  - what was skipped and why
  - the open questions: the decisions above, L6, L8 and the "Do not fix" list
