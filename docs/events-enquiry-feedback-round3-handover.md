# Events enquiry form — feedback round 3 handover

Status check on 2026-11-22 against `redesign` @ dc3eeb3. The earlier fixes landed in commit 1cd5750 (2026-11-16).
Scope: the Private Events → Event enquiries form (`/events`, section `#enquire`).

## Summary

| # | Client item | Status | Action |
|---|---|---|---|
| 1 | Side padding | Done | None. Re-check by eye only. |
| 2 | Date / Type of event text cuts off | Partly done | Fix the placeholder (needs copy sign-off) and the tablet widths. |
| 3 | Country code priority list | Partly done | Remove Canada. |
| 4 | Scrollbar arrow cut by corner radius | Done | None. |
| 5 | "Please fill in this field" callout | Not done | Replace the native bubble with brand-styled messages. |

## Open work

### A. Remove Canada from the priority list (item 3)

- File: `src/components/features/forms/CountryPicker.tsx:18`
- Current: `["KH", "CN", "VN", "SG", "TW", "TH", "LA", "AU", "US", "CA", "FR"]`
- Change: remove `"CA"`. Keep the rest of the order. China already sits second, NZ is already gone, and the divider after the list already exists (line 193).
- Canada stays in the alphabetical list below the divider. That happens without extra code, because `defaultOrder` adds every country that is not a priority entry.
- Check: open the picker. The first screen shows Cambodia, China, Vietnam, Singapore, Taiwan, Thailand. The divider now sits after France.

### B. "Type of event" placeholder cuts off (item 2)

- Copy: `src/content/events.ts:210`, `typePlaceholder: "e.g. year-end party, client dinner, birthday"`
- The text is about 288px wide at 15px. It cuts off at these widths:
  - 1280: 282px available
  - 1024: 216px available
  - 768: 199px available
- At 1366 and wider it fits.
- **This is client copy. Do not change it without sign-off from the user (Sak).** The proposed text is "e.g. corporate dinner". Another option is "e.g. client dinner, birthday", which is about 190px.
- Do not fix this with a smaller font or an ellipsis. The client asked for shorter text.

### C. Date / Start time cut off at tablet widths (item 2)

- File: `src/components/features/events/EventEnquiry.tsx:157`. The row is `grid grid-cols-[3fr_2fr]`, and the form is `md:grid-cols-[0.7fr_1.3fr_0.7fr]` (line 152).
- The date fits at 1280 and wider. At 768 and 1024 it cuts off:
  - Date text plus icon needs about 137px. Only about 137px is available, with no room to spare.
  - The Start time select gets 45px at 768 and 63px at 1024. "Select" and the arrow do not fit.
- The cause is the first column, which is only 0.7fr wide from `md` (768px) up.
- Options. Choose the smallest fix that works:
  1. Stack Date above Start time below `lg`. Use `grid-cols-1 lg:grid-cols-[3fr_2fr]`. This is the simplest fix.
  2. Delay the 3-column form to `lg`, and stack or use 2 columns at `md`. This is a bigger layout change, so check alignment with the other columns (see `docs/events-copy-structure-handover.md` §8).
- Keep the desktop layout (1280 and wider) the same as now.

### D. Brand-styled validation message (item 5)

- Now: the form has no custom validation. `src` contains no `noValidate`, `onInvalid` or `setCustomValidity`. Chrome shows its own orange "Please fill in this field" bubble.
- You cannot restyle the browser bubble with CSS. Replace it:
  1. Add `noValidate` to the `<form>` (`EventEnquiry.tsx:150`).
  2. In `onSubmit`, run `form.checkValidity()`. If it fails, find the invalid fields (`form.querySelectorAll(":invalid")`). Show a message under each field and focus the first one.
  3. Clear a field's message when the user edits it (`onInput` / `onChange`).
- Required fields:
  - Start time (select)
  - Guests (number, min 1)
  - Type of event
  - First name
  - Last name
  - Email (type check too)
  - Contact via (select)
  - Phone: check what `PhoneField` requires
- Date already has its own path: `dateFieldRef.current?.focus()` at line 91.
- Brand style:
  - Use tokens only, not raw hex (AGENTS.md).
  - The `Notice` "warn" variant in `src/components/features/forms/Field.tsx:59` uses `border-bloom` (#d92b78, the brand accent). Use it as the reference.
  - Suggested style: a small message under the field, about 12px, `text-bloom`, and the field underline turns `border-bloom`. Keep it subtle, because bloom is "use sparingly".
- Message text is copy. Put it in `src/content/events.ts` (for example "Please fill in this field" and "Please enter a valid email"). Confirm the wording with Sak.
- Accessibility: link each message with `aria-describedby`, and set `aria-invalid` on the field. Respect reduced motion if you animate the message.
- Prefer a shared helper in `src/components/features/forms/` that other enquiry forms can reuse. Only wire it into the events form unless Sak asks for more.

## Already done (no work)

- **Item 1, padding.** The section is `px-6 md:px-8` (line 120) and the form has `md:px-8` (line 152). Phone gutter is 24px. On desktop the fields sit about 64px in.
- **Item 4, scrollbar arrow.** The listbox has `mb-1.5` (`CountryPicker.tsx:188`). The down arrow is fully visible, about 6px above the rounded corner.

## Testing notes

- Dev server: `npm run dev` on :3000. Before you hand back, run `npm run check` (lint, typecheck, build).
- In the Chrome MCP, `resize_window` does not change the viewport (it stays at 1536×864). To test 1280, 1024, 768 and 390, load the page in a same-origin `<iframe>` at the target width.
- An unrelated uncommitted change exists in `src/app/(home)/events/page.tsx` (`<EventActions ... className="mt-6" />`). Leave it alone, and do not commit it with this work unless Sak says so.
- Sign-off needed before you ship: B (placeholder copy) and D (message wording).
