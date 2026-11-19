# Contact page redesign — proposal / handover

Status on 2026-11-18: **proposal, not built.** Items marked **[SIGN-OFF]** need the user or client to confirm before build.

Read first: `AGENTS.md`, this file. Reference: https://www.amazonicorestaurant.com/dubai/contact/ (inspected live in Chrome on 2026-11-18).

Supersedes the layout in `docs/contact-enquiry-form-plan.md`. The topic-chip form in that plan is **parked**: the client asked to simplify, so the form stays one short general form.

## Client comment (verbatim summary)

1. First screen like Amazónico: photo LHS, collapsible sections RHS. Include Gift Vouchers.
2. Remove the dynamic fade. This page is logistics, not "wow".
3. Contact form goes below, on the 2nd screen.
4. Google Map embed: is it good / required? Who does it best?
5. *(no item 5 in the comment)*
6. Too much duplication (Contact, Get in Touch, Reach out to us, Reservations side by side). Simplify drastically.
7. Reservations item: two buttons — **Book a Table** (standard booking form) and **Event Enquiries** (events form, as is).
8. Add a **Join the Team** section.

## What is there today (`src/app/(home)/contact/page.tsx`)

- `GeneralEnquiry` (`src/components/features/contact/GeneralEnquiry.tsx`): one sticky `h-dvh` jungle section with
  - title block "Contact / Get in Touch" (`RevealText`),
  - LHS accordion: Find Us · Opening Hours · Good to Know · Reservations & Enquiries · Press & Media,
  - RHS form "Reach out to us / We'll be in touch soon / Contact Details",
  - bottom line "Or call us directly via phone · email".
- Then `ReserveCard` ("Plan Your AURA Experience": Book a table / WhatsApp / Telegram) and `Footer` slide up over the sticky section.
- Copy in `CONTACT_PAGE` (`src/content/pages.ts:166`).

Duplication count today: 4 headings for one job (Get in Touch, Reach out to us, Contact Details, Reservations & Enquiries), phone + email shown 3 times (accordion, bottom line, footer), booking shown 2 times (accordion CTA, ReserveCard).

## Amazónico reference — measured

| Part | Value |
|---|---|
| Section | `section.split`: `grid-template-columns: 50% 50%`, `min-height: 100svh`. No title on screen. |
| Header | Transparent, sits over the photo and the green half. |
| Image half | One photo, `position:absolute; inset:0; object-fit:cover`. Photo does **not** change per row. |
| Text half | Flex, centred both ways. Padding = header height top/bottom, page margin sides (90px / 30px at 1472px wide). |
| Content column | `max-width: 350px`. Body colour beige at 60 %. |
| Accordion row | `border-top: 1px solid beige/60`; last row also `border-bottom`. |
| Row button | Grid `1fr 30px`, `padding: 24px 0`. Chevron right, rotates on open (0.6s ease-out). |
| Row title | Serif (Playfair Display), 18px → fluid → 24px at 1440px, weight 400, full beige. |
| Row body | Sans 15px / 22px, beige 60 %. `margin-top: -14px; padding-bottom: 24px`. |
| Behaviour | **One row open at a time. First row ("Find Us") open on load.** |
| Rows | Find Us (address, parking, phone, email) · Opening times · Dress code & Children · Press & Media · Gift Vouchers (link to their voucher shop) |
| Mobile ≤767px | One column. Photo on top at `aspect-ratio: 26/21`. Accordion below, full width, top-aligned. |
| Below | Other-locations cards, then footer. No form, no map. Booking is the header "Reservations" button only. |
| Motion | None on the split section apart from the accordion open/close. |

## Map — recommendation (comment 4)

**Do not embed a Google Map. Use a "Get directions" link.**

Who we checked (2026-11-18):

| Site | Map on contact page | How they give directions |
|---|---|---|
| Amazónico Dubai | No | Address in "Find Us" row; Google Maps link in footer |
| Sexy Fish London | No | "Directions" link (Google Maps) under the address, beside the enquiry form |
| Zuma | No | Location pages, no map |
| COYA Dubai | No | No map; WhatsApp button |

Why not embed:

- None of the reference brands do it. It reads as a template look, not editorial.
- A Google Maps iframe loads ~1 MB of third-party script and sets cookies. It slows the page and needs consent wording.
- On phones the map traps scroll and pinch.
- Guests use the map app anyway. A link opens Google Maps (or Apple Maps) with the route ready.

Best practice (Sexy Fish does it best): put **Get directions →** directly under the address. AURA already has `CONTACT.googleMaps`. The home page `Location` section and the footer also carry the address and the link, so the page loses nothing.

Option if the client still wants a visual: a **static, styled map image** (our colours, one pin) inside the Find Us row, linked to Google Maps. No iframe, no script. **[SIGN-OFF]** default = no map image.

## New page — 3 screens

```
SCREEN 1  (100svh, split 50/50, header transparent over it)
┌───────────────────────────┬───────────────────────────┐
│                           │  ─────────────────────    │
│                           │  Find Us              ⌃   │  ← open on load
│                           │  14 St 308, Tonle Bassac  │
│        PHOTO              │  Chamkar Mon, Phnom Penh  │
│   (venue, full bleed,     │  +855 92 663 389          │
│    under the header)      │  sales@auracambodia.asia  │
│                           │  Get directions →         │
│                           │  ─────────────────────    │
│                           │  Opening Hours        ⌄   │
│                           │  ─────────────────────    │
│                           │  Reservations         ⌄   │
│                           │  ─────────────────────    │
│                           │  Press & Media        ⌄   │
│                           │  ─────────────────────    │
│                           │  Gift Vouchers        ⌄   │
│                           │  ─────────────────────    │
└───────────────────────────┴───────────────────────────┘
SCREEN 2  Contact form (simple, one title)
SCREEN 3  Join the Team (split, flipped: text LHS, photo RHS)
FOOTER
```

### Screen 1 — "Find us" split (comments 1, 2, 6, 7)

- New component `src/components/sections/ContactSplit.tsx` (server shell + small client accordion). Replaces `GeneralEnquiry`'s top half.
- LHS photo: `<Photo>` with `CONTACT_PAGE.hero.slot` (`venue/02-venue-image.jpg`, already published). **[SIGN-OFF]** photo choice; alternatives already published: `venue/01`, `03`, `05`, `12`, `14`, `18`–`25`.
- RHS: `bg-jungle text-cream` with the `.ground` texture (our version of Amazónico's leaf-pattern green). Content column `max-w-[22rem]`, centred, padding-top = header height.
- **No visible title.** One `<h1 className="sr-only">Contact AURA</h1>` for SEO and screen readers, as Amazónico shows no title. **[SIGN-OFF]** alternative: small eyebrow "Contact" above the rows.
- Accordion: single-open, first row open on load. Row = `border-t border-cream/40` (+ `border-b` on last), button `py-6`, title `font-display` 18→24px, body 15px `text-cream/60`, chevron rotates. Height animates with the existing `grid-rows-[0fr]→[1fr]` pattern, `ease-out-expo`. Respect `prefers-reduced-motion` (no height transition).
- Mobile: photo first at `aspect-[26/21]`, accordion below, full width. Not sticky, not `h-dvh`.

Rows (copy lives in `CONTACT_PAGE.findUs`, reads `CONTACT` / `HOURS` / `SOCIALS` from `src/content/site.ts`):

| # | Row | Body | Actions |
|---|---|---|---|
| 1 | **Find Us** (open) | `CONTACT.addressLines`, `CONTACT.phone`, `CONTACT.email` (tel/mailto links) | Text link **Get directions →** (`CONTACT.googleMaps`). Small WhatsApp + Telegram links (moved here from `ReserveCard`). |
| 2 | **Opening Hours** | `HOURS` rows + the two non-duplicate "Good to Know" lines: "Bar & rooftop lounge open until 1:00 AM nightly", "Open-air garden, indoor & outdoor seating". Drop "Dinner service 5–10 PM" (already in `HOURS`). | — |
| 3 | **Reservations** | One line. Draft: "Book a table online, or tell us about a private event." **[SIGN-OFF]** | Two pills: **Book a Table** → `useReservation().show()` (standard booking overlay). **Event Enquiries** → `/events#enquire` (events form as is). |
| 4 | **Press & Media** | "For press and media enquiries, contact sales@auracambodia.asia." (current copy) | mailto link |
| 5 | **Gift Vouchers** | Draft: "Treat someone to an evening at AURA. Ask us about gift vouchers." **[SIGN-OFF]** | **[SIGN-OFF]** Does AURA sell vouchers? Online shop link? If no shop: mailto `CONTACT.email` subject "Gift voucher". |

"Good to Know" stops being its own row (merged into Opening Hours). "Reservations & Enquiries" becomes "Reservations". Net: 5 rows, same count as Amazónico.

Not added (no source, do not invent): dress code, children policy, parking. **[SIGN-OFF]** client can supply any of these as an extra row.

### Screen 2 — Contact form (comments 3, 6)

- Reuse the current form fields and logic from `GeneralEnquiry` (name, email, phone with country, message, terms, `fakeSubmit`, `EnquiryConfirmation`). Move them into `src/components/features/contact/ContactForm.tsx`; delete `GeneralEnquiry.tsx` once both new parts exist.
- **One heading only.** Draft: "Send us a message" + one line "We reply within one working day." **[SIGN-OFF]** reply-time claim — fallback "We'll get back to you soon."
- Drop: eyebrow "Contact", title "Get in Touch", "Reach out to us", legend "Contact Details", bottom line "Or call us directly via…" (phone/email already in Find Us).
- Layout: centred single column, `max-w-2xl`, light ground (`bg-glaze text-ink`, same family as the Events form) so screen 1 → 2 reads as a clear change. Name full width; email + phone two columns from `md`; message; terms; submit.
- Section id `#message` so other pages can link to it.

### Screen 3 — Join the Team (comment 8)

- New `src/components/sections/JoinTeam.tsx`: same split as screen 1 but **flipped** (text LHS, photo RHS on `md+`; photo first on mobile). Jungle ground, so it bookends the page.
- Copy (all drafts, **[SIGN-OFF]**):
  - Title: "Join the Team"
  - Text: "We're always looking for warm, curious people for our kitchen, bar and floor. Send us your CV and tell us a little about yourself."
  - Button: **Email your CV** → `mailto:sales@auracambodia.asia?subject=Careers` (frontend only, no upload — same decision as 2026-11-15 careers note).
- **[SIGN-OFF]** separate careers inbox? Default = `CONTACT.email`.
- Photo: team or kitchen shot. **[SIGN-OFF]** — reuse a published `venue/*` or a TeamGrid photo from Our Story. Until picked, `<Placeholder>`.
- Section id `#careers`.

### Removed from the page (comment 6)

- `ReserveCard` ("Plan Your AURA Experience") — duplicates the Reservations row. WhatsApp/Telegram move into Find Us.
- The sticky slide-over (form pinned, card + footer slide over it).
- `CONTACT_PAGE.enquiry.findUs` "Good to Know" row; `CONTACT_PAGE.hero.title/text` "Get in Touch" (keep `hero.slot`; page `<title>` becomes "Contact").

## Motion (comment 2)

- **No `Reveal` / `RevealText` anywhere on this page.** No sticky, no parallax, no scroll-linked effects.
- Only motion kept: accordion open/close and chevron rotate (functional), button hovers. All off under `prefers-reduced-motion`.

## Content changes (`src/content/pages.ts` → `CONTACT_PAGE`)

```ts
export const CONTACT_PAGE = {
  meta: { title: "Contact", description: "Address, hours, reservations and enquiries for AURA Phnom Penh." },
  hero: { slot: { label: "Contact photo", photo: "venue/02-venue-image.jpg" } },
  findUs: [ /* 5 rows above; Reservations row gets `actions: [{ kind: "reserve", label: "Book a Table" }, { href: "/events#enquire", label: "Event Enquiries" }]` */ ],
  message: { title, text, fields, placeholders, terms, submit, sending, done },
  team: { title, text, cta: { label: "Email your CV", href: "mailto:…?subject=Careers" }, slot },
};
```

- Extend `ContactInfoItem` (`src/content/types.ts:90`): replace single `cta` with `actions?: (Link | { kind: "reserve"; label: string })[]` so the Reservations row can hold two buttons, one of which opens the overlay instead of linking.
- `metadata` in `page.tsx` reads `CONTACT_PAGE.meta`.

## Page file

```tsx
// src/app/(home)/contact/page.tsx
<ContactSplit />   // screen 1
<ContactForm />    // screen 2, #message
<JoinTeam />       // screen 3, #careers
<Footer />
```

## Open questions for sign-off

1. Gift vouchers: does AURA sell them? Shop URL, or email?
2. Join the Team: copy OK? Careers inbox = sales@? Photo?
3. Screen 1 photo: keep `venue/02`?
4. No visible title on screen 1 (Amazónico style) — OK?
5. Map: link only (recommended) vs static map image.
6. Reservations row line + form heading/reply-time copy.
7. Any dress code / children / parking info to add as a row?

## Verify after build

- `npm run check` passes.
- 1440 / 1024 / 768 / 390 widths: screen 1 fits one viewport on desktop with Find Us open; no horizontal scroll on phone.
- Only one accordion row open at a time; keyboard (Enter/Space) toggles; `aria-expanded` / `aria-controls` set.
- Book a Table opens the overlay; Event Enquiries lands on the events form.
- No `Reveal`/`RevealText` import left in the contact components.
- `prefers-reduced-motion`: accordion opens without animation.
