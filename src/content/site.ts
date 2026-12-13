import type { Link } from "./types";

/** Brand, navigation and contact details used across every page. */
export const SITE = {
  name: "AURA",
  location: "Phnom Penh",
  description:
    "Elevated rooftop dining above Bassac Lane, showcasing artisanal mixology and charcoal-grilled Kampong Chhnang grass-fed Wagyu with exceptional service.",
  logo: "/images/brand/aura-logo.png",
  favicon: "/images/brand/aura-logo-favicon.jpg",
  footerParagraphs: [
    "Inspired by Phnom Penh's rooftop nights and the warmth of Khmer hospitality, AURA blends Mekong Modern cuisine with craft cocktails and a garden setting above Bassac Lane.",
    "AURA is a place for discovery, celebration, and connection — charcoal-grilled Wagyu, hand-shaken cocktails, and an open-air garden lounge in the heart of Phnom Penh.",
  ],
  // Verified against the live Google Maps listing 2026-11-17. Re-check before push.
  // The strip only renders once these are filled in.
  rating: {
    score: "4.7",
    reviews: "1,000",
    source: "Google",
    href: "https://maps.app.goo.gl/NYRN24Ri7BGRSwZ6A",
  },
  // Verified against the live listing 2026-11-13. Re-check score/reviews/award before push.
  tripadvisor: {
    score: "4.9",
    reviews: "228",
    rank: "#19 of 1,700 Restaurants in Phnom Penh",
    award: "Travelers' Choice 2026",
    href: "https://www.tripadvisor.com/",
  },
} as const;

export const NAV: Link[] = [
  { href: "/our-story", label: "Our Story" },
  { href: "/menu", label: "Menu" },
  { href: "/events", label: "Private Events" },
  { href: "/contact", label: "Contact Us" },
];

export const RESERVE: Link = { href: "/reservation", label: "Reservations" };

export const CONTACT = {
  addressLines: ["2nd Floor, Street 29 & Street 308", "Sangkat Tonle Bassac, Khan Chamkarmon, Phnom Penh"],
  // The same address split into fields, for search engines (schema.org PostalAddress). Matches the Google Maps listing exactly.
  postal: {
    streetAddress: "2nd Floor, Street 29 & Street 308, Sangkat Tonle Bassac, Khan Chamkarmon",
    addressLocality: "Phnom Penh",
    postalCode: "120101",
    addressCountry: "KH",
  },
  phone: "+855 92 663 389",
  phoneAlt: "+855 98 663 389",
  phoneHref: "tel:+85592663389",
  phoneAltHref: "tel:+85598663389",
  email: "sales@auracambodia.asia",
  googleMaps: "https://maps.app.goo.gl/NYRN24Ri7BGRSwZ6A",
} as const;

export const HOURS = [
  { label: "Monday – Sunday", value: "11:30 AM – 01:00 AM" },
  { label: "Lunch", value: "11:30 AM – 03:30 PM" },
  { label: "Dinner", value: "05:00 PM – 01:00 AM" },
] as const;

export type SocialIcon = "facebook" | "instagram" | "tiktok" | "whatsapp" | "telegram" | "linkedin";

export const SOCIALS: { label: string; href: string; icon: SocialIcon }[] = [
  { label: "Instagram", href: "https://www.instagram.com/aura_phnompenh_/", icon: "instagram" },
  { label: "Facebook", href: "https://www.facebook.com/Aura.PhnomPenh/", icon: "facebook" },
  { label: "TikTok", href: "https://www.tiktok.com/@aura.phnompenh", icon: "tiktok" },
  { label: "WhatsApp", href: "https://wa.me/85598663389", icon: "whatsapp" },
  { label: "Telegram", href: "https://t.me/auraphnompenh", icon: "telegram" },
];
