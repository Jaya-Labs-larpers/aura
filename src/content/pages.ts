import { EVENTS } from "./events";
import { CONTACT, HOURS, RESERVE, SOCIALS } from "./site";
import type { ContactInfoItem, FarmJourney, Link, PressItem, Slot, StoryCard, StoryHeroContent, TeamMember } from "./types";

export const OUR_STORY = {
  hero: {
    metaTitle: "About AURA",
    title: "About AURA",
    description:
      "AURA is a rooftop restaurant and bar above Bassac Lane, Phnom Penh. Khmer dishes, Khmer Wagyu grilled over charcoal and craft cocktails.",
    intro: "AURA is a rooftop restaurant and bar above Bassac Lane in BKK1, Phnom Penh. Across two levels surrounded by greenery, five distinct spaces offer a table for every occasion.",
    // The lede from the client's "Welcome to AURA" slide, joined into one sentence.
    text: [
      "Discover ",
      { text: "Mekong Modern", href: "/menu" },
      ", where the heritage of Cambodian cuisine meets craft cocktails and the open, cosmopolitan spirit of today’s Phnom Penh. A place to experience local culture, enjoy good company and ",
      { text: "celebrate life’s moments", href: "/events" },
      ".",
    ],
    slot: { label: "Aerial view of AURA's rooftop restaurant and bar at night, Bassac Lane", photo: "site/about-hero.jpg", position: "center 80%" },
    menuCta: { label: "Explore the Menu", href: "/menu" },
    reserveCta: RESERVE,
  } satisfies StoryHeroContent,
  philosophy: {
    eyebrow: "Mekong Modern",
    title: "Rooted in Cambodia, open to the world",
    body: [
      "Founded in 2023 by Khmer and European hospitality entrepreneurs, AURA was created to bring Cambodia's rich Khmer heritage and local pride together with the growing cosmopolitan lifestyle of Phnom Penh.",
      "The idea was simple: honour local ingredients and traditions, and give them a contemporary voice that shares the best of Cambodia with the world. We call it **Mekong Modern**, and it begins with what Cambodia grows and raises.",
    ],
    photos: [
      { label: "AURA's kitchen team in their aprons at the open kitchen", photo: "site/heart-of-the-house.jpg" },
      { label: "View down AURA's rooftop staircase over Phnom Penh at dusk", photo: "site/hero-slide-4.jpg", position: "50% 60%" },
      { label: "AURA's rooftop bar among the plants", photo: "site/rooftop-bar-day.jpg" },
    ],
    slideshow: true,
    photoFirst: true,
  } satisfies StoryCard,
  slides: [
    {
      eyebrow: "Farm to Table",
      title: "Khmer Wagyu and local produce",
      body: "We proudly source most of our produce from local farmers, artisan producers and sustainable fisheries. Our Khmer Wagyu comes from a single farm in Kampong Chhnang, aged for at least 14 days, cut by hand and grilled over local charcoal, ready to share.",
      cta: { label: "Explore the Menu", href: "/menu" },
      photos: [
        { label: "Khmer Wagyu tomahawk served at the table", photo: "menu/signature/charcoal-grilled-khmer-wagyu-tomahawk-table.jpg" },
        { label: "Fish amok", photo: "menu/main-course/fish-amok.jpg" },
        { label: "Grilled tiger prawns platter", photo: "menu/signature/grilled-tiger-prawns-platter.jpg" },
        { label: "Seafood tower", photo: "menu/main-course/seafood-tower.jpg" },
        { label: "Charcoal-grilled Khmer Wagyu rib-eye with tek bror hok", photo: "menu/main-course/charcoal-grilled-local-khmer-wagyu-rib-eye-tek-bror-hok.jpg" },
        { label: "Kompot pepper cream brûlée", photo: "menu/dessert/kompot-pepper-cream-brulee.jpg" },
        { label: "Authentic beef saraman", photo: "menu/main-course/authentic-beef-saraman.jpg" },
        { label: "Charcoal-grilled Khmer Wagyu striploin (250g)", photo: "menu/main-course/charcoal-grilled-local-khmer-wagyu-striploin-250g.jpg" },
        { label: "Wild mushroom cream soup", photo: "menu/soup/wild-mushroom-cream-soup.jpg" },
        { label: "Wagyu rib-eye and seafood board", photo: "menu/signature/wagyu-ribeye-seafood-board.webp" },
        { label: "Oven-baked rosemary chicken half", photo: "menu/sharing-platters/oven-baked-rosemary-chicken-half.jpg" },
        { label: "Fresh fruits platter", photo: "menu/dessert/fresh-fruits-platter.jpg" },
        { label: "Khmer platter for four", photo: "menu/sharing-platters/khmer-platters-4-people.jpg" },
        { label: "Charcoal-grilled Khmer Wagyu rib-eye (200g)", photo: "menu/signature/charcoal-grilled-khmer-wagyu-rib-eye-200g.jpg" },
        { label: "Fresh oysters", photo: "menu/appetizers/fresh-oysters.jpg" },
        { label: "Charcoal-grilled Khmer Wagyu tomahawk (1kg)", photo: "menu/signature/charcoal-grilled-khmer-wagyu-tomahawk-1kg.jpg" },
      ],
    },
    {
      eyebrow: "Celebration",
      title: "A Place to Celebrate Life",
      body: [
        "Some of life's best moments happen around a table. A romantic evening, a long-awaited reunion or simply a night out with good company. At AURA, we believe every occasion is worth making time for, with good food, thoughtful drinks and the warmth of Khmer hospitality.",
        "From intimate night dates and birthday parties to private gatherings and corporate celebrations, our five distinct spaces bring people together for moments worth remembering. Whatever brings you here, there's always a reason to celebrate life.",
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
        text: "Chamroeun has over 20 years in hospitality, including at Raffles Hotel Le Royal, Malis and Hard Rock Cafe. As our General Manager, she oversees every event and leads the team that welcomes you.",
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
