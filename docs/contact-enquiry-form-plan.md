# Contact page: general enquiry form — plan

Status on 2026-11-15: proposal. Not built. Topic list and all copy below need client sign-off before build.

Read first: `AGENTS.md`, this file. Model to copy: the Events enquiry form, `src/components/features/events/EventEnquiry.tsx`, with its copy in `EVENTS.enquiry` (`src/content/events.ts:172`).

## What is there today

- `/contact` is still a **classic** page: `src/app/(classic)/contact/page.tsx`.
- It uses raw hex colours (`#083B2C`, `#D92B78`), hard-coded copy and address, and `CONTACT` from the old `@/lib/site`.
- Its form (`src/components/contact/ContactForm.tsx`) has four fields: name, email, subject, message. It does not ask who the visitor is or what they need.
- The map is an OpenStreetMap iframe that opens Google Maps on double-click (`src/components/contact/MapCard.tsx`).
- `CONTACT_PAGE.hero` already exists in `src/content/pages.ts:98`. Its photo `venue/02-venue-image.jpg` is not published, so it renders as a placeholder. That is fine (wireframe stage).
- A second, unused copy of the form exists at `src/components/features/contact/ContactForm.tsx`.

## The idea

One form for every non-event enquiry. The visitor picks a **topic** first. The topic changes the first column ("details") only. "Your details" and "Message" stay the same for every topic, as on the Events form.

Two topics do not show fields. They send the visitor to the form that already exists for that job:

- **Private event or buyout** → link to `/events#enquire`.
- **Table reservation** → opens the reservation overlay (`useReservation()` from `ReservationProvider`).

This stops the contact form from duplicating the Events and Reservation forms.

## Proposed topics

Copy and options are drafts. The client must confirm each topic, and which ones AURA actually wants to receive.

| # | Topic chip | Who it is for | Details column (topic fields) | Company field |
|---|---|---|---|---|
| 1 | General question | Anyone | Subject (text) | Optional |
| 2 | Tour & travel groups | Tour operators, travel agents, DMCs, schools | Date · Arrival time · Group size · Meal (Lunch / Dinner / Drinks & bites) · One-off or recurring | **Required**, label "Agency / company" |
| 3 | Business & partnerships (B2B) | Corporate accounts, hotels and concierges, suppliers, brand collaborations | Enquiry type (Corporate account / Hotel & concierge / Supplier / Brand collaboration / Other) · Website (optional) | **Required** |
| 4 | Press & creators | Journalists, photographers, content creators | Outlet or handle · Request (Interview / Photo or film shoot / Review visit / Other) · Deadline (date, optional) | Optional, label "Publication" |
| 5 | Special request | A guest with a booking or a planned visit | Visit date · Booking name (optional) · Request (Dietary or allergy / Accessibility / Celebration or surprise / Seating / Other) | Hidden |
| 6 | Feedback | Past guests | Visit date (optional) · Type (Compliment / Suggestion / Complaint) | Hidden |
| 7 | Careers | Job seekers | Area (Kitchen / Bar / Service / Management / Other) · Available from (date) | Hidden |
| → | Private event or buyout | — | Link card → `/events#enquire` | — |
| → | Table reservation | — | Button → reservation overlay | — |

Notes:

- **Careers** (confirmed 2026-11-15): the site is frontend only, so the form cannot take a CV upload. The message placeholder asks the visitor to email the CV to `CONTACT.email`.
- **Inbox** (confirmed 2026-11-15): every topic goes to `sales@auracambodia.asia` (`CONTACT.email`). No per-topic inboxes.
- **Tour groups**: do not show commission rates, net rates or set-menu prices. Those are business terms the client has not given us.
- Candidates left out on purpose, until the client asks: gift vouchers, lost property, filming permits. We do not know that AURA offers them.

## Layout

Same visual system as the Events form, so the two read as one family:

```
┌──────────────────────────────────────────────────────────────────┐
│                       CONTACT (eyebrow)                          │
│                  How can we help? (display title)                │
│ ──────────────────────────────────────────────────────────────── │
│ ( General ) ( Tour groups ) ( B2B ) ( Press ) ( Special request )│
│ ( Feedback ) ( Careers )   ( Private event → ) ( Reserve → )     │
│ One line on who this topic is for.                               │
│                                                                  │
│ TOPIC DETAILS        │ YOUR DETAILS           │ MESSAGE          │
│ fields for the topic │ First / Last name      │ ┌──────────────┐ │
│ (1–4 rows)           │ Phone (+country)/Email │ │              │ │
│                      │ Company / Contact via  │ └──────────────┘ │
│                      │                        │ [ Send enquiry ] │
│                                                                  │
│        Or call us directly via +855 … · sales@auracambodia.asia  │
└──────────────────────────────────────────────────────────────────┘
```

- Ground: `bg-glaze text-ink`, `LeafTone` behind, like `EventEnquiry`.
- Topic chips: a radio group (`<fieldset>` + `<legend>` + visually styled `<input type="radio">`), not buttons. Selected chip = `bg-ink text-glaze`; others = ink outline. Chips wrap on mobile. Arrow chips (`→`) are links/buttons, not radios.
- Default topic: "General question".
- Changing topic keeps the values in "Your details" and "Message". Topic fields that are not shown are unmounted, so they are not required or submitted.
- Desktop: three columns. Mobile: one column, in the same order.
- The section may be taller than one viewport (the chip row adds height). Do not force `h-dvh`.

## Page order

```
1. PageHero         CONTACT_PAGE.hero            existing content, photo stays a placeholder
2. Visit us band    address, both phones, email, hours, socials, "Open in Google Maps"
3. GeneralEnquiry   CONTACT_PAGE.enquiry         new
4. Footer           components/layout/Footer     unchanged
```

- Band 2 replaces the classic info column and the OSM iframe. It reads only from `CONTACT`, `HOURS` and `SOCIALS` in `src/content/site.ts`. One row of four blocks on desktop, stacked on mobile, on `bg-jungle text-cream`.
- Footer repeats some contact details. Keep it for now, the same as About. Review call once built.

## Deep links

`/contact?topic=group` (and `business`, `press`, `request`, `feedback`, `careers`) preselects a topic. Other pages and emails can then link straight to the right form.

- The site is a static export. Read the query on the client after mount. Check the Next 16 guide in `node_modules/next/dist/docs/` before choosing `useSearchParams` (it needs a `<Suspense>` boundary in a static export) over reading `window.location.search` in an effect.
- An unknown value falls back to "General question".
- Optional, out of scope here: point the Footer or menu "Contact" links at a topic.

## Build

### 1. Share the Events form parts (no visual change to Events)

Move these out of `EventEnquiry.tsx` so both forms use one copy:

| Part | From | To |
|---|---|---|
| `CONTROL` class | `EventEnquiry.tsx:63` | `components/features/forms/Field.tsx` (export) |
| `isoDate`, `toMinutes`, `buildTimeSlots`, `displayDate`, `todaySnapshot`, `noop` | `EventEnquiry.tsx:67-97` | `src/lib/dates.ts` (new) |
| Phone input + `CountryPicker` wrapper | `EventEnquiry.tsx:234-246` | `components/features/forms/PhoneField.tsx` (new) |
| `EnquiryConfirmation` | `EventEnquiry.tsx:325` | `components/features/forms/EnquiryConfirmation.tsx`; takes `rows: [string, string][]`, `heading`, `nextStep`, `again`, `onReset` |

The Events page must look and behave the same after this step. Check it before going on.

### 2. Types in `src/content/types.ts`

```ts
type EnquiryField =
  | { kind: "text"; name: string; label: string; placeholder?: string; required?: boolean }
  | { kind: "select"; name: string; label: string; options: readonly string[]; required?: boolean }
  | { kind: "date"; name: string; label: string; required?: boolean }
  | { kind: "time"; name: string; label: string; required?: boolean }
  | { kind: "number"; name: string; label: string; min: number; defaultValue: number };

interface EnquiryFormTopic {
  value: string;               // also the ?topic= key
  label: string;               // chip text
  blurb: string;               // one line under the chips
  rows: EnquiryField[][];      // each inner array = one row, 1 or 2 fields
  company: "required" | "optional" | "hidden";
  companyLabel?: string;       // default "Company (optional)"
  messagePlaceholder: string;
  summary: string[];           // field names shown in the confirmation
}

interface EnquiryLinkTopic {
  value: string;
  label: string;
  blurb: string;
  action: { kind: "link"; link: Link } | { kind: "reserve"; label: string };
}

type EnquiryTopic = EnquiryFormTopic | EnquiryLinkTopic;
```

`rows` keeps the two-per-row pairs of the Events form (Date + Arrival time, etc.).

### 3. Copy in `src/content/pages.ts`

Add `CONTACT_PAGE.enquiry`, shaped like `EVENTS.enquiry`: `eyebrow`, `title`, `columns` (`yours`, `message`; the details heading comes from the topic label), `topicsLegend`, `topics: EnquiryTopic[]`, `contactViaLabel`, `contactMethods` (same three as Events), `timeSlots` (opening hours: 11:30–00:30), `contactLead`, `submit`, `sending`, `done` (`heading`, `nextStep` with `{method}`, `again`).

Draft title: "How can we help?". Draft done heading: "Message sent". Next step (confirmed 2026-11-15): "We'll reply soon via {method}." — no fixed reply time.

Use `NBSP` in short labels where the Events copy does, so chips and summary rows do not break badly.

### 4. Component `src/components/features/contact/GeneralEnquiry.tsx`

- Client component. State: `topic`, `contactMethod`, `countryIso2`, `loading`, `summary`.
- Renders the chip radio group, then the three columns from the selected topic's `rows` with a small `renderField(field)` switch (`text` / `select` / `date` → `DatePicker` / `time` → slot `<select>` / `number`).
- A link topic shows a short card in place of the columns: blurb + one button (`Link` or `useReservation().open`-style call — check the real API in `ReservationProvider.tsx`).
- Submit: `fakeSubmit`, then `EnquiryConfirmation` with rows = `Topic` + the topic's `summary` fields (date and time formatted with `displayDate` / slot label).
- Motion: title uses `RevealText`; confirmation fade respects `prefersReducedMotion()`, as in Events.
- No hard-coded copy, links or contact details in the component.

Replace the unused `src/components/features/contact/ContactForm.tsx` with this file.

### 5. Page `src/app/(home)/contact/page.tsx`

New file. `metadata` from `CONTACT_PAGE.hero`. Order as in "Page order". Use tokens only (`bg-jungle`, `text-cream`, `bg-glaze`, `text-ink`, `font-display`, `ease-out-expo`).

### 6. Remove the classic page

- Delete `src/app/(classic)/contact/page.tsx`, `src/components/contact/ContactForm.tsx`, `src/components/contact/MapCard.tsx`.
- Remove `@source "../../components/contact";` from `src/app/(classic)/classic.css:7`.
- Leave `(classic)/reservation` alone.

## Acceptance

- `npm run check` passes.
- `/contact` renders from `(home)`; no raw hex values in the new files.
- Every topic chip works by keyboard (arrow keys move through the radios) and shows its own fields.
- Switching topic keeps name, phone, email and message.
- Hidden topic fields are not required (submit works with them empty).
- "Private event" goes to the Events enquiry; "Table reservation" opens the reservation overlay.
- `?topic=group` preselects Tour & travel groups; `?topic=xyz` falls back to General.
- Confirmation shows the topic and its summary rows, and "Send another" returns to an empty form.
- Events enquiry looks and works the same as before step 1.
- With `prefers-reduced-motion`, nothing animates.

## Open items for the client

Decided 2026-11-15: Careers stays in; confirmation says "reply soon" (no time promise); all topics go to the sales inbox.

Still open:

- Any topic missing (e.g. gift vouchers)?
- Confirm each topic's options (meal types, B2B enquiry types, request types).
- Tour groups: any minimum group size, or fixed group meal times, to show in the blurb?
- Hero photo for `/contact`: still a placeholder; publish one only when asked.
