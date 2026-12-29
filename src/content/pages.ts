import { EVENTS } from "./events";
import { CONTACT, HOURS, RESERVE, SOCIALS } from "./site";
import type { ContactInfoItem, FarmJourney, Link, PressItem, Slot, StoryCard, StoryHeroContent, TeamMember } from "./types";

export const OUR_STORY = {
  hero: {
    title: "About AURA",
    description:
      "AURA is a rooftop restaurant and bar on Bassac Lane, Phnom Penh. Cambodian favourites, charcoal-grilled steaks and cocktails.",
    text: [
      "Welcome to AURA, our rooftop restaurant and bar on Bassac Lane since December 2023. We cook Cambodian favourites in a fresh way, ",
      { text: "grill steaks over charcoal", href: "/menu" },
      " and shake cocktails by hand. Come for lunch, stay for dinner, or ",
      { text: "celebrate with us", href: "/events" },
      ". We're happy to have you.",
    ],
    slot: { label: "Our Story hero", photo: "site/exterior-storefront-street.jpg", position: "center 20%" },
    menuCta: { label: "Explore the Menu", href: "/menu" },
    reserveCta: RESERVE,
  } satisfies StoryHeroContent,
  philosophy: {
    eyebrow: "Mekong Modern",
    title: "What we care about",
    body: [
      "We love Cambodian food. We start with good ingredients from local farms, then cook the dishes you know, like fish amok and beef saraman, in a fresh way. We call it Mekong Modern.",
      "We care just as much about how you feel. Come as you are, sit back among the plants and take your time. We'll look after the rest.",
    ],
    photos: [{ label: "AURA's kitchen team in their aprons at the open kitchen", photo: "site/heart-of-the-house.jpg" }],
    photoFirst: true,
  } satisfies StoryCard,
  slides: [
    {
      eyebrow: "Farm to Table",
      title: "From Cambodian farms to your table",
      body: [
        "Our Khmer Wagyu comes from one farm in Kampong Chhnang, the first to raise this beef in Cambodia.",
        "We age it for at least 14 days, cut it by hand and cook it over charcoal, ready for you to share.",
      ],
      cta: { label: "Explore the Menu", href: "/menu" },
      photos: [
        { label: "Khmer Wagyu tomahawk served at the table", photo: "menu/signature/charcoal-grilled-khmer-wagyu-tomahawk-table.jpg" },
        { label: "Fish amok", photo: "menu/main-course/fish-amok.jpg" },
        { label: "Grilled tiger prawns platter", photo: "menu/signature/grilled-tiger-prawns-platter.jpg" },
        { label: "Seafood tower", photo: "menu/main-course/seafood-tower.jpg" },
        { label: "Charcoal-grilled Khmer Wagyu rib-eye with tek bror hok", photo: "menu/main-course/charcoal-grilled-local-khmer-wagyu-rib-eye-tek-bror-hok.jpg" },
        { label: "Kompot pepper cream brûlée", photo: "menu/dessert/kompot-pepper-cream-brulee.jpg" },
        { label: "Authentic beef saraman", photo: "menu/main-course/authentic-beef-saraman.jpg" },
        { label: "Fresh oysters", photo: "menu/appetizers/fresh-oysters.jpg" },
        { label: "Wild mushroom cream soup", photo: "menu/soup/wild-mushroom-cream-soup.jpg" },
        { label: "Wagyu rib-eye and seafood board", photo: "menu/signature/wagyu-ribeye-seafood-board.webp" },
        { label: "Oven-baked rosemary chicken half", photo: "menu/sharing-platters/oven-baked-rosemary-chicken-half.jpg" },
        { label: "Fresh fruits platter", photo: "menu/dessert/fresh-fruits-platter.jpg" },
        { label: "Khmer platter for four", photo: "menu/sharing-platters/khmer-platters-4-people.jpg" },
        { label: "Charcoal-grilled Khmer Wagyu rib-eye (200g)", photo: "menu/signature/charcoal-grilled-khmer-wagyu-rib-eye-200g.jpg" },
        { label: "Beef carpaccio", photo: "menu/appetizers/beef-carpaccio.jpg" },
        { label: "Aura combo", photo: "menu/signature/aura-combo.jpg" },
      ],
    },
    {
      eyebrow: "Celebration",
      title: "Celebrate with us",
      body: [
        "A birthday, a work party or dinner with old friends: we love having you.",
        "Enjoy live music, let us bring out a surprise cake, or book the whole place for your night.",
      ],
      cta: { label: "Plan Your Celebration", href: "/events" },
      // The same photos as the Events page's "Whatever the occasion" cards.
      photos: EVENTS.occasions.items.map(({ title, photo }) => ({ label: title, photo })),
      slideshow: true,
      photoFirst: true,
    },
  ] satisfies [StoryCard, StoryCard],
  team: {
    eyebrow: "Our Team",
    title: "The people behind AURA",
    members: [
      {
        name: "Chamroeun Pok",
        role: "General Manager",
        text: "Chamroeun has worked in Cambodian hospitality for over 20 years, including at Raffles Hotel Le Royal, Malis and Hard Rock Cafe. As our General Manager, she leads the team with warmth and care, so you feel welcome from the moment you arrive.",
        slot: { label: "AURA's General Manager, Chamroeun Pok", photo: "site/pok-cham-roeun.jpg", position: "center 5%" },
      },
    ] satisfies TeamMember[],
  },
  // Off the page for now: only `FarmJourney` reads this.
  farm: {
    id: "farm-to-table",
    eyebrow: "Farm to Table",
    title: "Discover Khmer Wagyu",
    titleEm: "from pasture to plate",
    text: "All our beef is raised on a single specialist farm in the lowlands of Kampong Chhnang, the first producer of Cambodia-bred Wagyu. Patiently aged, precision-cut and prepared with pride, every steak is a masterclass in local Khmer heritage.",
    cta: { label: "See Menus", href: "/menu" } satisfies Link,
    map: {
      label: "Map of Cambodia: our farm in Kampong Chhnang and AURA in Phnom Penh, joined by the Tonle Sap river",
      credit: "Map data © OpenStreetMap contributors, geoBoundaries · Terrain: SRTM (NASA) via AWS Terrain Tiles",
      labels: {
        country: "Cambodia",
        farm: "Kampong Chhnang",
        farmNote: "our farm",
        city: "Phnom Penh",
        cityNote: "AURA",
        siemReap: "Siem Reap",
        lake: "Tonle Sap",
        mekong: "Mekong",
      },
    },
    stages: [
      {
        numeral: "I",
        name: "Origin",
        eyebrow: "I · The Origin",
        title: "Quality begins on the pasture",
        body: "The cattle roam open pasture for two years, grazing on grass enriched with corn, cassava and rice bran. A year or more of grain finishing follows, with molasses in the daily feed, until the marbling is fine, even and wonderfully full of flavour.",
        slot: { label: "Our herd on the Kampong Chhnang pasture" },
      },
      {
        numeral: "II",
        name: "Evolution",
        eyebrow: "II · The Evolution",
        title: "Carefully aged and expertly cut",
        body: "After harvest, each carcass rests for at least 14 days while time deepens its flavour and tenderness. Every steak is then cut by hand and trimmed to the right weight and thickness for its character, before it meets our glowing charcoal grill.",
        slot: { label: "Beef resting in the ageing room, or the butcher at work" },
      },
      {
        numeral: "III",
        name: "Craft",
        eyebrow: "III · The Craft",
        title: "Seared over Cambodian charcoal",
        body: "Every steak meets the intense heat of locally sourced charcoal, which builds a deep, caramelised crust and a gentle smokiness. We keep it simple, so the true character of the beef shines through clearly on every plate we serve at AURA.",
        slot: { label: "Charcoal-grilled Khmer Wagyu rib-eye", photo: "menu/main-course/charcoal-grilled-local-khmer-wagyu-rib-eye-tek-bror-hok.jpg" },
      },
      {
        numeral: "IV",
        name: "Destination",
        eyebrow: "IV · The Destination",
        title: "A place at the table",
        body: "Every cut on our menu has its own texture and depth of flavour, from lean and delicate to bold and generous. Tell us how you like your steak, and our team will gladly suggest the right cut for you to enjoy with us here at AURA tonight.",
        slot: { label: "Khmer Wagyu tomahawk served at the table", photo: "menu/signature/charcoal-grilled-khmer-wagyu-tomahawk-table.jpg" },
      },
    ],
  } satisfies FarmJourney,
  close: {
    title: "What Our Guests Say",
    reviewsLabel: "reviews",
    // Print-media accolades, added when the client supplies them.
    press: [] as PressItem[],
  },
};

export const MENU_PAGE = {
  title: "Our Menu",
  text: "A carefully curated selection of dishes that celebrate seasonal ingredients and culinary artistry.",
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
        "Arriving by car? Free valet parking is available on St. 29 — our team will be glad to welcome you at AURA's ground floor, west side of the building.",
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
