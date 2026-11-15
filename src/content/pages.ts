import { CONTACT } from "./site";
import type { EnquiryTopic, Feature, Link, PageHero, Slot } from "./types";

const NBSP = " ";

export const ABOUT = {
  hero: {
    eyebrow: "About",
    title: "Our Story",
    // [YEAR] not confirmed in any content file — get from client before shipping.
    text: "A rooftop garden restaurant and lounge in the heart of Bassac Lane. Founded in [YEAR], AURA opened with one idea: Khmer cooking deserves a modern stage. We call it Mekong Modern — Khmer-rooted, world-open, from the charcoal grill to the garden bar.",
    slot: { label: "About hero", photo: "site/where-it-all-began.jpg" },
  } satisfies PageHero,
  // Copy and section order from the AURA Wagyu story one-pager (AURA_Menu_Combined_v14.pdf, page 1).
  // Its four photos are all marked "placeholder image" in the source, so no `photo` is set here yet.
  beef: {
    eyebrow: "Our Beef",
    title: "Discover Khmer Wagyu, from pasture to plate",
    text: "Raised on a single specialist farm in Kampong Chhnang, Cambodia's first Wagyu producer. Patiently aged and precision-cut, every steak honours local Khmer heritage.",
  },
  sourceMap: {
    eyebrow: "On The Map",
    title: "Where our Wagyu comes from",
    caption: "The farm sits in Kampong Chhnang, on the Tonle Sap River north of Phnom Penh.",
    pins: [
      { label: "Kampong Chhnang", sub: "The farm", x: 545, y: 463 },
      { label: "Phnom Penh", sub: "AURA", x: 680, y: 600 },
    ],
    lake: { label: "Tonle Sap Lake", x: 480, y: 340 },
  },
  beefFeatures: [
    {
      eyebrow: "I · The Origin",
      title: "Quality begins on the pasture",
      body: [
        "The cattle roam open pasture for two years, grazing on grass enriched with corn, cassava and rice bran. A year or more of grain finishing follows, with molasses in the daily feed, until the marbling is fine, even and wonderfully full of flavour.",
      ],
      slot: { label: "Our own herd on the Kampong Chhnang pasture" },
    },
    {
      eyebrow: "II · The Evolution",
      title: "Carefully aged and expertly cut",
      body: [
        "After harvest, each carcass rests for at least 14 days while time deepens its flavour and tenderness. Every steak is then cut by hand and trimmed to the right weight and thickness for its character, before it meets our glowing charcoal grill.",
      ],
      slot: { label: "Our butcher at work, or the herd in the stables" },
    },
    {
      eyebrow: "III · The Craft",
      title: "Seared over Cambodian charcoal",
      body: [
        "Every steak meets the intense heat of locally sourced charcoal, which builds a deep, caramelised crust and a gentle smokiness. We keep it simple, so the true character of the beef shines through clearly on every plate we serve at AURA.",
      ],
      slot: { label: "A Khmer Wagyu cut over our charcoal grill" },
    },
    {
      eyebrow: "IV · The Destination",
      title: "A place at the table",
      body: [
        "Every cut on our menu has its own texture and depth of flavour, from lean and delicate to bold and generous. Tell us how you like your steak, and our team will gladly suggest the right cut for you to enjoy with us here at AURA tonight.",
      ],
      slot: { label: "A finished AURA steak, served at the table" },
    },
  ] satisfies Feature[],
  place: {
    eyebrow: "The Place",
    title: "Up From St 308",
    body: [
      "Up from St 308, the street falls away into a garden lounge among the plants, built around the charcoal grill — open air, with the Phnom Penh skyline beyond.",
    ],
    slot: { label: "AURA's rooftop garden lounge, arrival view from St 308" },
  } satisfies Feature,
  team: {
    eyebrow: "The Team",
    title: "From the Grill to the Garden Bar",
    text: "From the grill to the garden bar, AURA's team brings Khmer hospitality to every table.",
  },
  close: {
    eyebrow: "AURA, Phnom Penh",
    lead: "Recognised by our guests, on Tripadvisor and Google.",
    reviewsLabel: "reviews",
    menu: {
      label: "Main",
      cta: { label: "See Menus", href: "/menu" } satisfies Link,
    },
  },
};

export const MENU_PAGE = {
  hero: {
    eyebrow: "Menu",
    title: "Our Menus",
    text: "Seasonal ingredients, charcoal fire and crafted cocktails — à la carte, sharing platters and the bar.",
    slot: { label: "Menu hero", photo: "site/welcome-experience-1.webp" },
  } satisfies PageHero,
};

export const RESERVATION = {
  title: "Reserve Your Table",
  text: "Book online for lunch, dinner or late-night drinks. Groups larger than 8, please call us directly.",
  slot: { label: "Reservation panel", photo: "venue/12-venue-image.jpg" } satisfies Slot,
  policies: [
    { title: "Party Size", text: "We welcome parties from 1 to 120 guests. For groups larger than 8, please contact us directly." },
    { title: "Cancellation", text: "Please give at least 24 hours' notice. Same-day cancellations may incur a fee." },
    { title: "Special Requests", text: "Dietary needs, allergies and occasions — note them in the form and we'll prepare." },
  ],
};

export const CONTACT_PAGE = {
  hero: {
    eyebrow: "Contact",
    title: "Get in Touch",
    text: "Questions, feedback or special requests — our team is here to help.",
    slot: { label: "Contact hero", photo: "venue/02-venue-image.jpg" },
  } satisfies PageHero,
  // Draft copy — not yet signed off by the client. See docs/contact-enquiry-form-plan.md.
  enquiry: {
    eyebrow: "Contact",
    title: "How can we help?",
    columns: {
      yours: "Your details",
      message: "Message",
    },
    topicsLegend: "What is this about?",
    topics: [
      {
        value: "general",
        label: "General question",
        blurb: "For anyone with a question for the AURA team.",
        rows: [[{ kind: "text", name: "subject", label: "Subject", placeholder: "What's this about?", required: true }]],
        company: "optional",
        messagePlaceholder: "Tell us a bit more…",
        summary: ["subject"],
      },
      {
        value: "group",
        label: `Tour${NBSP}& travel groups`,
        blurb: "For tour operators, travel agents, DMCs and schools.",
        rows: [
          [
            { kind: "date", name: "date", label: "Date", required: true },
            { kind: "time", name: "arrivalTime", label: `Arrival${NBSP}time`, required: true },
          ],
          [
            { kind: "number", name: "groupSize", label: `Group${NBSP}size`, min: 1, defaultValue: 10 },
            { kind: "select", name: "meal", label: "Meal", options: ["Lunch", "Dinner", `Drinks${NBSP}&${NBSP}bites`], required: true },
          ],
          [{ kind: "select", name: "frequency", label: `One-off${NBSP}or recurring`, options: ["One-off visit", "Recurring visits"], required: true }],
        ],
        company: "required",
        companyLabel: `Agency${NBSP}/ company`,
        messagePlaceholder: "Any dietary needs, routing or timing details.",
        summary: ["date", "arrivalTime", "groupSize", "meal"],
      },
      {
        value: "business",
        label: `Business${NBSP}& partnerships`,
        blurb: "For corporate accounts, hotels, suppliers and brand collaborations.",
        rows: [
          [
            {
              kind: "select",
              name: "enquiryType",
              label: `Enquiry${NBSP}type`,
              options: [`Corporate${NBSP}account`, `Hotel${NBSP}&${NBSP}concierge`, "Supplier", `Brand${NBSP}collaboration`, "Other"],
              required: true,
            },
          ],
          [{ kind: "text", name: "website", label: "Website (optional)", placeholder: "yourcompany.com" }],
        ],
        company: "required",
        messagePlaceholder: "Tell us about your company and what you'd like to discuss.",
        summary: ["enquiryType"],
      },
      {
        value: "press",
        label: `Press${NBSP}& creators`,
        blurb: "For journalists, photographers and content creators.",
        rows: [
          [{ kind: "text", name: "outlet", label: `Outlet${NBSP}or handle`, placeholder: "Publication, channel or @handle", required: true }],
          [
            {
              kind: "select",
              name: "request",
              label: "Request",
              options: ["Interview", `Photo${NBSP}or film shoot`, `Review${NBSP}visit`, "Other"],
              required: true,
            },
          ],
          [{ kind: "date", name: "deadline", label: "Deadline (optional)" }],
        ],
        company: "optional",
        companyLabel: "Publication",
        messagePlaceholder: "What are you working on, and what do you need from us?",
        summary: ["outlet", "request"],
      },
      {
        value: "request",
        label: `Special${NBSP}request`,
        blurb: "For a guest with a booking or a planned visit.",
        rows: [
          [{ kind: "date", name: "visitDate", label: `Visit${NBSP}date`, required: true }],
          [{ kind: "text", name: "bookingName", label: "Booking name (optional)", placeholder: "Name on the reservation" }],
          [
            {
              kind: "select",
              name: "request",
              label: "Request",
              options: [`Dietary${NBSP}or allergy`, "Accessibility", `Celebration${NBSP}or surprise`, "Seating", "Other"],
              required: true,
            },
          ],
        ],
        company: "hidden",
        messagePlaceholder: "Tell us more about what you'd like us to arrange.",
        summary: ["visitDate", "request"],
      },
      {
        value: "feedback",
        label: "Feedback",
        blurb: "For past guests.",
        rows: [
          [{ kind: "date", name: "visitDate", label: "Visit date (optional)" }],
          [{ kind: "select", name: "type", label: "Type", options: ["Compliment", "Suggestion", "Complaint"], required: true }],
        ],
        company: "hidden",
        messagePlaceholder: "Tell us about your visit.",
        summary: ["type"],
      },
      {
        value: "careers",
        label: "Careers",
        blurb: "For job seekers.",
        rows: [
          [
            {
              kind: "select",
              name: "area",
              label: "Area",
              options: ["Kitchen", "Bar", "Service", "Management", "Other"],
              required: true,
            },
          ],
          [{ kind: "date", name: "availableFrom", label: `Available${NBSP}from`, required: true }],
        ],
        company: "hidden",
        messagePlaceholder: `Tell us about yourself, and email your CV to ${CONTACT.email}.`,
        summary: ["area", "availableFrom"],
      },
      {
        value: "event",
        label: `Private${NBSP}event`,
        blurb: "Planning a buyout or a private event at AURA?",
        action: { kind: "link", link: { label: `Go to the events enquiry${NBSP}form`, href: "/events#enquire" } },
      },
      {
        value: "reserve",
        label: `Table${NBSP}reservation`,
        blurb: "Booking a table for lunch, dinner or drinks?",
        action: { kind: "reserve", label: "Reserve a table" },
      },
    ] satisfies EnquiryTopic[],
    contactViaLabel: "Contact via",
    contactMethods: ["WhatsApp", "Telegram", "Email"],
    timeSlots: { from: "11:30", to: "00:30", stepMinutes: 30 },
    contactLead: `Or call us directly${NBSP}via`,
    submit: "Send enquiry",
    sending: "Sending…",
    done: {
      heading: "Message sent",
      nextStep: `We'll reply soon via {method}.`,
      again: `Send another${NBSP}enquiry`,
    },
  },
};
