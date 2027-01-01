/**
 * A media position on the page. While the site is in wireframe stage every slot
 * renders as a labelled placeholder; `photo` records the image planned for it,
 * relative to `assets/photos/`.
 */
export interface Slot {
  label: string;
  photo?: string;
  /** CSS `object-position`, for a published photo whose default crop cuts off the subject. */
  position?: string;
  /** Object-position override below the `md` breakpoint only; desktop keeps the default/`position` crop. */
  mobilePosition?: "left" | "right" | "top" | "bottom";
  /** Reverses the hero's Ken Burns zoom (zoom out instead of in), for a slide the zoom-in crops. */
  zoomOut?: boolean;
}

export interface Link {
  label: string;
  href: string;
}

export interface Feature {
  eyebrow?: string;
  title: string;
  body: string[];
  slot: Slot;
  cta?: Link;
  cta2?: Link;
}

/** One of Our Story's picture cards (`StoryCards`). */
export interface ScrollSlide {
  eyebrow: string;
  title: string;
  body: string;
  cta: Link;
  photos: Slot[];
}

/** What `StoryCards` renders: a `ScrollSlide` that may run to several paragraphs and skip the button. */
export interface StoryCard extends Omit<ScrollSlide, "body" | "cta"> {
  /** `**double asterisks**` set words in bold. */
  body: string | string[];
  cta?: Link;
  /** Picture left of the text from `lg` up; it stays below the text on small screens. */
  photoFirst?: boolean;
  /** Cross-fade through `photos` one at a time instead of showing them as a grid. */
  slideshow?: boolean;
}

/** A MediaCard slot that can override the card's title/body/cta while it's active. */
export interface MediaCardSlot extends Slot {
  title?: string;
  body?: string[];
  cta?: Link;
}

export interface MediaCard {
  title: string;
  /** Concept/story paragraph, then a shorter semicolon-list paragraph — Amazónico's menu-card copy shape. */
  body: [string, string];
  cta: Link;
  /** Crossfades through the slots in order, same autoplay move as the Offers carousel. Each slot may override title/body/cta. */
  slots: MediaCardSlot[];
}

/** Icon keys the `EventGrid` can draw in front of an item, after the corporate events deck's service icons. */
export type EventGridIcon =
  | "wifi"
  | "screen"
  | "planner"
  | "sound"
  | "karaoke"
  | "camera"
  | "layout"
  | "styling"
  | "menus"
  | "stage"
  | "lighting"
  | "valet";

/** One item in an `EventGrid` section (included extras). */
export interface EventGridItem {
  title: string;
  text: string;
  icon?: EventGridIcon;
}

/** One card in the Events page's Occasions carousel — an `EventGridItem` with its own photo. */
export interface OccasionCard extends EventGridItem {
  photo: string;
  position?: string;
}

/** A bookable space on the Events page. Copy follows AURA's corporate events deck. */
export interface EventSpace {
  /** Option value in the enquiry form's space list. */
  value: string;
  title: string;
  /** Capacity first, then setting and features, shown as one line under the title. */
  tags: string[];
  /** Small note under the tags, for a capacity that's configurable seated or standing. */
  capacityNote?: string;
  body: string[];
  bestFor: string;
  slides: Slot[];
}

/** One piece of a Contact row's line: plain text, or a run of text with its own link (e.g. an email mid-sentence). */
export type ContactLinePart = string | { text: string; href: string };

/** A Contact row's line: a plain sentence, or a mix of text and inline links. */
export type ContactLine = string | readonly ContactLinePart[];

/** A CTA inside a Contact row: a link, a `Pill` button, or a `PillButton` that opens the reservation overlay. */
export type ContactAction =
  | { kind: "link"; label: string; href: string; external?: boolean }
  | { kind: "pill"; label: string; href: string }
  | { kind: "reserve"; label: string };

/** One accordion row in the Contact page's "Find us" column. */
export interface ContactInfoItem {
  title: string;
  lines: readonly ContactLine[];
  actions?: readonly ContactAction[];
}

/** A person in the Our Story team section. */
export interface TeamMember {
  name: string;
  role: string;
  text: string;
  slot: Slot;
}

/** A print or online press mention in the Our Story credentials section. */
export interface PressItem {
  name: string;
  href?: string;
  /** Path under `public/`, e.g. a publication's logo. Name shows as text when absent. */
  logo?: string;
}

export interface PageHero {
  eyebrow?: string;
  title: string;
  text?: string;
  slot: Slot;
}

/** Our Story's opener: full-bleed photo with an overlapping card holding the founding
 *  story and the Menu/Reservations CTAs. */
export interface StoryHeroContent {
  /** Browser-tab title; `title` is the on-page heading. */
  metaTitle: string;
  title: string;
  /** Meta description; `text` carries inline links, so it can't double as one. */
  description: string;
  /** Plain "what is AURA" sentence above `text`, for search snippets. */
  intro: string;
  text: readonly ContactLinePart[];
  slot: Slot;
  menuCta: Link;
  reserveCta: Link;
}

/** One step of the Farm to Table scroll journey (Our Story's `FarmJourney`). */
export interface FarmStage {
  numeral: string;
  name: string;
  eyebrow: string;
  title: string;
  body: string;
  slot: Slot;
}

/** Our Story's Farm to Table card: statement, map and a four-stage scroll journey. */
export interface FarmJourney {
  id: string;
  eyebrow: string;
  title: string;
  titleEm: string;
  text: string;
  cta: Link;
  map: {
    label: string;
    credit: string;
    labels: {
      country: string;
      farm: string;
      farmNote: string;
      city: string;
      cityNote: string;
      siemReap: string;
      lake: string;
      mekong: string;
    };
  };
  stages: FarmStage[];
}

export interface MenuItem {
  /** Rest of the dish's full name (cut, style), set in brackets after `name`. */
  note?: string;
  name: string;
  /** US dollars, without the sign. */
  price: string;
  description?: string;
  /** Path inside `assets/photos/`. */
  photo?: string;
}

export interface MenuCategory {
  /** Tab id, also the `/menu#<key>` anchor. */
  key: string;
  title: string;
  /** Which top-level menu it sits in, a `menus[].key`. */
  menu: string;
  items: MenuItem[];
}
