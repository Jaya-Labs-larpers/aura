# Build prompt — Contact page (Amazónico style)

You are building the new `/contact` page for the AURA site. Everything below is signed off by the user on 2026-11-19. Build exactly this. Do not add features, sections or copy that are not here.

## Read first

1. `AGENTS.md` (project rules: content in `src/content/`, design tokens, motion rules, Next.js 16 docs in `node_modules/next/dist/docs/`).
2. This file. It **supersedes** `docs/contact-redesign-handover.md` where they differ (no form, placeholders instead of photos, final copy below). Use that older doc only for the Amazónico measurements and the map research.
3. Reference: https://www.amazonicorestaurant.com/dubai/contact/ — open it in a browser and match its first screen closely.

## What the page becomes

```
SCREEN 1  "Find Us" split — min-h-svh, 50/50, transparent header over it
┌──────────────────┬──────────────────────────────┐
│                  │ Find Us                  ⌃   │ ← open on load
│                  │   address, phone, email,     │
│   PLACEHOLDER    │   parking, Get directions →  │
│   (no photo)     │ Opening Hours            ⌄   │
│                  │ Reservations             ⌄   │  [Book a Table] [Event Enquiries]
│                  │ Dress Code & Children    ⌄   │
│                  │ Gift Vouchers            ⌄   │
│                  │ Press & Media             ⌄   │
└──────────────────┴──────────────────────────────┘
SCREEN 2  Join the Team — same split, flipped (text left, placeholder right)
FOOTER
```

- **No contact form.** The user dropped it (Amazónico has none). Enquiries go through phone, email, WhatsApp and Telegram in the Find Us row.
- **No visible page title.** Add `<h1 className="sr-only">Contact AURA</h1>` only.
- **No photos yet.** Both image halves render `<Placeholder>` directly (not `<Photo>`). Keep a `slot` in the content so swapping to `<Photo>` later is a one-line change.
- **No map embed.** "Get directions →" link under the address (`CONTACT.googleMaps`).

## Remove

- `src/components/features/contact/GeneralEnquiry.tsx` — delete.
- `<ReserveCard>` and the sticky slide-over wrapper from `src/app/(home)/contact/page.tsx`. Keep the `ReserveCard` component itself (the home page uses it).
- In `CONTACT_PAGE` (`src/content/pages.ts`): `hero.eyebrow/title/text`, the whole `enquiry` block (form fields, placeholders, terms, submit, sending, contactLead, done, legend, "Get in Touch", "Reach out to us", "Contact Details", "Good to Know").
- Any form helpers that become unused **only on this page** stay (Events uses `Field`, `PhoneField`, `EnquiryConfirmation`). Delete nothing else that another page imports. Run lint to catch dead exports.

## Screen 1 — `src/components/sections/ContactSplit.tsx`

Layout (match Amazónico):

| Part | Spec |
|---|---|
| Section | `grid md:grid-cols-2`, `min-h-svh` (may grow taller when a long row is open — do not clip or scroll inside). Starts at the very top; the fixed header sits transparent over both halves. |
| Image half | `<Placeholder>` filling the half (`absolute inset-0` inside a `relative` cell). Desktop: full height. Mobile (`<md`): on top, `aspect-[26/21]`. |
| Text half | `bg-jungle text-cream` + the existing `.ground` texture div. Flex, content centred both ways on `md+`. Vertical padding ≈ header height so content clears the header; side padding = page margin. Mobile: top-aligned, full width, `px-5 py-10`. |
| Content column | `w-full max-w-[22rem]` (≈350px). |
| Row | `border-t border-cream/40`; last row also `border-b`. |
| Row button | full width, grid `1fr 30px`, `py-6`, left-aligned title, chevron right (`ChevronIcon`), chevron rotates 180° when open. |
| Row title | `font-display`, 18px → 24px (fluid / `md:text-2xl`), normal weight, full cream. |
| Row body | 15px / 22px, `text-cream/60`, `pb-6`, pulled up slightly under the title (`-mt-2`). Links underline-offset, cream on hover. |
| Behaviour | **One row open at a time. Row 1 (Find Us) open on load.** Clicking the open row closes it. |
| Animation | Height via the existing pattern `grid transition-[grid-template-rows] duration-500 ease-out-expo grid-rows-[0fr] ↔ grid-rows-[1fr]` (see the old `GeneralEnquiry.tsx` before deleting it). Add `motion-reduce:transition-none` on the panel and the chevron. |
| a11y | `<button aria-expanded aria-controls>`, panel `id` + `role="region"` + `aria-labelledby`. Enter/Space works (native button). |

Server/client split: the section shell can be a server component; only the accordion needs `"use client"` (it also needs `useReservation()` for Book a Table).

### Rows and final copy

Copy is signed off. Use it **verbatim** (hospitality tone). Put it in `CONTACT_PAGE.findUs` and read `CONTACT`, `HOURS`, `SOCIALS` from `src/content/site.ts` — do not hard-code address, phone, email or links.

1. **Find Us** (open on load)
   - `CONTACT.addressLines` (2 lines)
   - `CONTACT.phone` as `tel:` link (`CONTACT.phoneHref`), `CONTACT.email` as `mailto:` link
   - "Arriving by car? A member of our team is at the entrance to help you park."
   - Text link: **Get directions →** → `CONTACT.googleMaps` (new tab)
   - Small text links: **WhatsApp** and **Telegram** from `SOCIALS` (new tab)

2. **Opening Hours**
   - Each `HOURS` row as `label: value`
   - "Our bar and rooftop lounge stay open until 1:00 AM every night."
   - "Dine in our open-air garden, or settle in indoors."

3. **Reservations**
   - "Join us for lunch, dinner or drinks — reserve your table online, or let us help you plan a private celebration."
   - Two pills side by side (wrap on narrow):
     - **Book a Table** → `PillButton` calling `useReservation().show()` (standard booking overlay)
     - **Event Enquiries** → `Pill` href `/events#enquire` (events form, unchanged)

4. **Dress Code & Children**
   - "There's no dress code at AURA — come as you are."
   - "Children are always welcome, though ours is a restaurant and bar designed with grown-ups in mind."

5. **Gift Vouchers**
   - "Share an evening at AURA with someone special. Gift vouchers are available to purchase — simply email us and our team will take care of the rest."
   - "We also love to welcome guests back, and may offer a voucher after your meal — on a first visit, for example, or above a minimum spend."
   - Text link: **Email us about gift vouchers →** → `mailto:${CONTACT.email}?subject=Gift%20voucher`
   - Do **not** add amounts, minimum-spend figures or terms. None were given.

6. **Press & Media**
   - "For press and media enquiries, please write to us at {CONTACT.email}." — email as `mailto:` link

### Content type

Replace `ContactInfoItem` in `src/content/types.ts` (only `pages.ts` uses it) with something that can hold text lines, text links and buttons, including a button that opens the reservation overlay instead of linking. Suggested:

```ts
export type ContactAction =
  | { kind: "link"; label: string; href: string; external?: boolean }   // underlined text link
  | { kind: "pill"; label: string; href: string }                        // Pill button
  | { kind: "reserve"; label: string };                                  // PillButton → useReservation().show()

export interface ContactInfoItem {
  title: string;
  lines: readonly string[];
  actions?: readonly ContactAction[];
}
```

Phone/email/press lines need inline `tel:`/`mailto:` links — handle with an optional `href` per line, or a small `{ text, href? }` line type. Pick one, keep it simple.

## Screen 2 — `src/components/sections/JoinTeam.tsx`

- Same split as screen 1, **flipped**: text half left, `<Placeholder>` right on `md+`; placeholder on top on mobile (`aspect-[26/21]`).
- Text half: `bg-forest text-cream` with `.ground`, so it reads as a new section after screen 1 (both are green; forest is the darker token already used by `ReserveCard`). Same `max-w-[22rem]` column, centred.
- No accordion. Content:
  - Title (`h2`, `font-display`, same size as a row title or one step larger): **Join the Team**
  - "Hospitality is at the heart of everything we do. If you're warm, curious and love looking after people — in the kitchen, behind the bar or on the floor — we'd love to hear from you."
  - "Send us your CV and a few words about yourself."
  - Pill: **Email your CV** → `mailto:${CONTACT.email}?subject=Careers`
- Section `id="careers"`, `min-h-svh` on `md+`, natural height on mobile.
- Content in `CONTACT_PAGE.team` with its own `slot`.

## Content shape (`src/content/pages.ts`)

```ts
export const CONTACT_PAGE = {
  meta: {
    title: "Contact",
    description: "Find AURA Phnom Penh: address, opening hours, reservations, gift vouchers and careers.",
  },
  hero: { slot: { label: "Contact photo", photo: "venue/02-venue-image.jpg" } },   // rendered as <Placeholder> for now
  findUs: [ /* 6 rows above */ ] satisfies ContactInfoItem[],
  team: {
    title: "Join the Team",
    lines: [ /* 2 lines above */ ],
    cta: { label: "Email your CV", href: `mailto:${CONTACT.email}?subject=Careers` },
    slot: { label: "Join the Team photo", photo: "…" },   // any planned path; rendered as <Placeholder>
  },
};
```

## Page file — `src/app/(home)/contact/page.tsx`

```tsx
export const metadata: Metadata = { title: CONTACT_PAGE.meta.title, description: CONTACT_PAGE.meta.description };

<ContactSplit />   // screen 1
<JoinTeam />       // screen 2, #careers
<Footer />
```

## Motion

- **No `Reveal`, `RevealText`, sticky, parallax or scroll-linked effects** anywhere on this page. The client said the fades are "too much for a logistics page".
- Only motion: accordion height, chevron rotate, button/link hovers. All off under `prefers-reduced-motion`.

## Do not

- Do not add a form, map iframe, static map image, page title, eyebrow or extra section.
- Do not change the copy above or invent facts (voucher amounts, parking details, kids' menus, reply times).
- Do not publish photos (`npm run photos`) for this page.
- Do not commit unless the user asks.

## Verify

- `npm run check` passes (lint + typecheck + build).
- Run the dev server and check in a browser at 1440, 1024, 768 and 390 px wide:
  - Screen 1 looks like Amazónico's first screen: placeholder left, green accordion right, header transparent over it, content clears the header.
  - Find Us open on load; only one row open at a time; keyboard toggles rows.
  - Book a Table opens the booking overlay; Event Enquiries lands on the events form.
  - Mobile: placeholder on top, accordion full width below, no horizontal scroll.
  - Join the Team: flipped on desktop, placeholder first on mobile; Email your CV opens a mail draft with subject "Careers".
- `grep -r "Reveal" src/components/sections/ContactSplit.tsx src/components/sections/JoinTeam.tsx` returns nothing.
- With reduced motion on (DevTools → Rendering → emulate), rows open without animation.
- Report back: files changed/added/deleted, screenshots at 1440 and 390, anything that did not match this spec.
