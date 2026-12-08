import { CONTACT, HOURS, RESERVE, SOCIALS } from "./site";
import type { ContactInfoItem, Feature, Link, PageHero, PressItem, Slot, StoryHeroContent, TeamMember } from "./types";

export const OUR_STORY = {
  hero: {
    title: "Our Story",
    text: "In 2023, Khmer and European founders opened AURA on a rooftop above Bassac Lane, giving Phnom Penh's own voice a seat at the table. That promise now has a name: Mekong Modern, Khmer flavour carried by modern technique, Wagyu grilled over Kampong Chhnang charcoal, and cocktails poured from Cambodia's own stills. Live music, farm-grown produce and a warm welcome built a rooftop the whole city now calls its own.",
    slot: { label: "Our Story hero", photo: "site/exterior-storefront-street.jpg" },
    menuCta: { label: "Check Menus", href: "/menu" },
    reserveCta: RESERVE,
  } satisfies StoryHeroContent,
  gap: {
    eyebrow: "Phnom Penh, 2023",
    title: "The city changed. Its tables hadn't.",
    body: [
      "While Phnom Penh has long drawn its tables from everywhere, Khmer family kitchens, French colonial dining rooms, imported Western chains, the city's own voice had no seat at the table. Its skyline had changed, its crowd had changed, but nothing on a menu spoke for the Phnom Penh of today.",
    ],
    slot: { label: "AURA above Bassac Lane, in the heart of a changing city", photo: "site/where-it-all-began.jpg" },
  } satisfies Feature,
  founding: {
    eyebrow: "Where it began",
    title: "Three founders, one rooftop",
    body: [
      "Khmer and European entrepreneurs set out to build that table, opening AURA on a rooftop above Bassac Lane, in the heart of BKK1.",
      "The rooftop grew into a home for live bands and local musicians, a kitchen drawing produce from Cambodian farms, and a bar pouring from the country's own craft distilleries. Phnom Penh's professional community found a seat at our table too, from InterNations evenings to company toasts.",
      "That promise found its name: Mekong Modern — the trademark of our table. Khmer flavour carried by modern technique, Wagyu grilled over charcoal from Kampong Chhnang, and cocktails poured from Cambodia's own stills.",
    ],
    slot: { label: "The founders' rooftop above Bassac Lane, where AURA began", photo: "site/venue-aura-phnom-penh.jpg" },
  } satisfies Feature,
  identity: {
    eyebrow: "Mekong Modern",
    title: "Mekong Modern. Khmer-rooted, world-open.",
    body: [
      "We honour Cambodian ingredients and traditions, and give them a contemporary voice that shares the best of Cambodia with the world.",
    ],
    slot: { label: "AURA's kitchen team at the pass", photo: "site/our-philosophy.jpg" },
  } satisfies Feature,
  team: {
    eyebrow: "Our Team",
    title: "The people behind AURA",
    members: [
      {
        name: "[Executive Chef name]",
        role: "Executive Chef",
        text: "[One short paragraph about AURA's Executive Chef: client to supply. AURA is between chefs, so no name or photo goes live until the new chef is confirmed.]",
        slot: { label: "AURA's Executive Chef" },
      },
      {
        name: "Chamroeun Pok",
        role: "General Manager",
        text: "With over 20 years of experience in Cambodia's hospitality industry, Chamroeun brings expertise from renowned establishments including Raffles Hotel Le Royal, Malis and Hard Rock Cafe. As General Manager of AURA, she leads her team with warmth, professionalism and attention to detail, ensuring every guest enjoys a welcoming and memorable dining experience.",
        slot: { label: "AURA's General Manager, Chamroeun Pok", photo: "site/pok-cham-roeun.jpg" },
      },
    ] satisfies TeamMember[],
  },
  farm: {
    title: "Farm to Table",
    body: [
      "Our Wagyu is raised in Kampong Chhnang, our fish and produce drawn from sustainable farms and fisheries along the Mekong, and our cocktails poured from local distilleries with native botanicals like lemongrass and Kampot pepper.",
    ],
    cta: { label: "See Menus", href: "/menu" } satisfies Link,
    slots: [
      { label: "A Cambodian farm that supplies AURA's kitchen" },
      { label: "Fishers bringing in the catch from a sustainable fishery" },
      { label: "Wagyu cattle on the farm in Kampong Chhnang" },
      { label: "Lemongrass, Kampot pepper and other native botanicals" },
    ],
  },
  sourceMap: {
    eyebrow: "A Cambodian Delicacy",
    title: "Wagyu, raised where the Tonle Sap runs deepest",
    caption: "North of Phnom Penh, where the Mekong meets the Tonle Sap, one farm in Kampong Chhnang raises Cambodia's own Wagyu — a delicacy born of this river, not imported to it.",
    mapLabel: "Map of Cambodia showing Kampong Chhnang province",
    note: "From Kampong Chhnang to Bassac Lane: Cambodia's Wagyu, at AURA's table.",
  },
  close: {
    eyebrow: "AURA, Phnom Penh",
    lead: "Recognised by our guests, on Tripadvisor and Google.",
    reviewsLabel: "reviews",
    menu: { label: "Our Menus", cta: { label: "See Menus", href: "/menu" } satisfies Link },
    // Print-media accolades, added when the client supplies them.
    press: [] as PressItem[],
  },
  // Not rendered on Our Story any more (Option A storyline, 2026-11-17).
  // Kept for the Menu page's Wagyu story, which still needs client sign-off.
  // Copy and section order from the AURA Wagyu story one-pager (AURA_Menu_Combined_v14.pdf, page 1).
  // Its four photos are all marked "placeholder image" in the source, so no `photo` is set here yet.
  beef: {
    eyebrow: "A Farm-to-Table Culinary Experience",
    title: "Discover Khmer Wagyu, from pasture to plate",
    text: "Raised on a single specialist farm in Kampong Chhnang, Cambodia's first Wagyu producer. Patiently aged and precision-cut, every steak honours local Khmer heritage.",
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

const WHATSAPP = SOCIALS.find((social) => social.icon === "whatsapp")!;
const TELEGRAM = SOCIALS.find((social) => social.icon === "telegram")!;

export const CONTACT_PAGE = {
  meta: {
    title: "Contact",
    description: "Find AURA Phnom Penh: address, opening hours, reservations, gift vouchers and careers.",
  },
  hero: { slot: { label: "Contact photo", photo: "site/rooftop-bar-signage-guests.jpg" } satisfies Slot },
  findUs: [
    {
      title: "Find Us",
      lines: [
        CONTACT.addressLines[0],
        CONTACT.addressLines[1],
        "Arriving by car? We offer free valet parking — our team will welcome you at AURA's ground floor, west side of the building.",
      ],
      actions: [
        { kind: "link", label: "Get directions →", href: CONTACT.googleMaps, external: true },
        { kind: "link", label: "WhatsApp", href: WHATSAPP.href, external: true },
        { kind: "link", label: "Telegram", href: TELEGRAM.href, external: true },
      ],
    },
    {
      title: "Opening Hours",
      lines: [
        ...HOURS.map((hours) => `${hours.label}: ${hours.value}`),
        "Our bar and rooftop lounge stay open until 1:00 AM every night.",
      ],
    },
    {
      title: "Reservations",
      lines: ["Join us for lunch, dinner or drinks — reserve your table online, or let us help you plan a private celebration."],
      actions: [
        { kind: "reserve", label: "Book a Table" },
        { kind: "pill", label: "Event Enquiries", href: "/events#enquire" },
      ],
    },
    {
      title: "Dress Code & Children",
      lines: [
        "There's no dress code at AURA — come as you are.",
        "Children are always welcome. As a rooftop lounge and bar, the music lifts as the evening goes on, so earlier is the easy time to bring little ones.",
      ],
    },
    {
      title: "Gift Vouchers",
      lines: ["Treat someone special — let your partner or loved ones experience Mekong Modern Dining at AURA."],
      actions: [
        { kind: "link", label: "Telegram", href: TELEGRAM.href, external: true },
        { kind: "link", label: "Email", href: `mailto:${CONTACT.email}?subject=Gift%20voucher` },
      ],
    },
    {
      title: "Press & Media",
      lines: [["For press and media enquiries, please write to us at ", { text: CONTACT.email, href: `mailto:${CONTACT.email}` }, "."]],
    },
  ] satisfies ContactInfoItem[],
  map: {
    title: "Our Location",
    slot: { label: "Map: AURA on Bassac Lane, BKK1" } satisfies Slot,
    ctas: [
      {
        eyebrow: "Private Events",
        title: "Looking to Host a Private Event?",
        label: "Event Enquiries",
        href: "/events#enquire",
        learnMore: { label: "Learn more", href: "/events" },
      },
    ],
  },
  enquiry: {
    title: "Contact Us",
    text: "We'll be in touch soon.",
    legend: "Contact Details",
    fields: {
      name: "Full Name",
      email: "Email Address",
      phone: "Phone",
      subject: "Subject",
      message: "Message",
    },
    placeholders: {
      name: "Full Name",
      email: "Your Email",
      phone: "12 345678",
      message: "Your message",
    },
    reachMeOn: "Preferred Contact Method",
    contactMethods: ["Email", "Phone", "WhatsApp", "Telegram"],
    subjects: ["General Enquiry", "Events & Private Dining", "Press & Media", "Careers", "Feedback"],
    terms: "I agree to the Terms & Conditions",
    submit: "Submit",
    sending: "Sending…",
    done: {
      heading: "Message sent",
      nextStep: "We'll be in touch soon.",
      again: "Send another message",
    },
  },
  team: {
    title: "Join the Team",
    slot: { label: "AURA's kitchen team huddled together, hands stacked in the kitchen", photo: "site/kitchen-team-hands-in-huddle.jpg" } satisfies Slot,
    lines: [
      "We're always on the lookout for exceptional people. Whether it's the kitchen, front of house, or our support office, there's a place for you here. Start your AURA journey and help shape something special in Phnom Penh.",
    ],
    cta: { label: "Get in Touch", href: `mailto:${CONTACT.email}?subject=Careers` } satisfies Link,
  },
};
