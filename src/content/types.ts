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
  | "signage"
  | "lighting"
  | "valet";

/** One item in an `EventGrid` section (occasions, included extras). */
export interface EventGridItem {
  title: string;
  text: string;
  icon?: EventGridIcon;
}

/** A bookable space on the Events page. Copy follows AURA's corporate events deck. */
export interface EventSpace {
  /** Option value in the enquiry form's space list. */
  value: string;
  title: string;
  /** Capacity first, then setting and features, shown as one line under the title. */
  tags: string[];
  body: string[];
  bestFor: string;
  slides: Slot[];
}

export type EnquiryField =
  | { kind: "text"; name: string; label: string; placeholder?: string; required?: boolean }
  | { kind: "select"; name: string; label: string; options: readonly string[]; required?: boolean }
  | { kind: "date"; name: string; label: string; required?: boolean }
  | { kind: "time"; name: string; label: string; required?: boolean }
  | { kind: "number"; name: string; label: string; min: number; defaultValue: number };

/** A topic in the Contact page's general enquiry form that shows its own fields. */
export interface EnquiryFormTopic {
  /** Also the `?topic=` key. */
  value: string;
  /** Chip text. */
  label: string;
  /** One line under the chips. */
  blurb: string;
  /** Each inner array is one row, 1 or 2 fields. */
  rows: EnquiryField[][];
  company: "required" | "optional" | "hidden";
  companyLabel?: string;
  messagePlaceholder: string;
  /** Field names shown in the confirmation. */
  summary: string[];
}

/** A topic that hands the visitor to a form that already exists (Events enquiry, reservation overlay). */
export interface EnquiryLinkTopic {
  value: string;
  label: string;
  blurb: string;
  action: { kind: "link"; link: Link } | { kind: "reserve"; label: string };
}

export type EnquiryTopic = EnquiryFormTopic | EnquiryLinkTopic;

export interface PageHero {
  eyebrow?: string;
  title: string;
  text?: string;
  slot: Slot;
}

export interface MenuItem {
  name: string;
  price: string;
  description?: string;
  /** Sits above the item as a small subheading when it differs from the previous item's, e.g. "Beef" within Mains. */
  group?: string;
  /** Small marks after the name: chef's recommendation, Khmer speciality, vegetarian. */
  tags?: ("chef" | "khmer" | "v")[];
}

export interface MenuCategory {
  key: string;
  title: string;
  /** Which top-level menu this category belongs to, e.g. "steak" or "main". */
  menu: string;
  /** Line under the category title, e.g. the steak sides' "Additional side 5". */
  note?: string;
  /** Hover-preview photo shown over the hub's right pane; omitted categories keep the hub photo on hover. */
  photo?: string;
  items: MenuItem[];
  /** Fine print at the end of the category, e.g. the steak breed note. */
  footnote?: string;
}

export interface MenuData {
  /** The top-level menu switcher, e.g. Steak Menu / Main Menu. */
  menus: {
    key: string;
    label: string;
    /** This menu's hub photo, shown in the right pane until a category is picked. */
    photo?: string;
    /** Selected by default when the hub loads with no category active. Exactly one menu should set this. */
    default?: boolean;
  }[];
  categories: MenuCategory[];
  /** Shown once after the last category: the symbol/allergen key and the pricing & dietary note. */
  legend?: {
    /** Chef's pick / Khmer speciality — its own line, apart from the allergen marks. */
    symbols: { mark: string; label: string }[];
    allergens: { mark: string; label: string }[];
    note: string;
  };
}
