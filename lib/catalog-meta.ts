/**
 * Catalog metadata (types, collections, categories) — GENERATED.
 * Kept separate from the item list so client components can import it
 * without pulling all 1,000+ products into the browser bundle.
 */
export interface Collection { slug: string; name: string; blurb: string }
export interface CatalogCategory {
  slug: string; name: string; collection: string; blurb: string;
  cover: string; count: number; groups: string[];
}
export interface CatalogItem {
  /** "<category>/<id>" — unique */
  id: string;
  /** Supplier/product code from the file name, e.g. "3010" ("" if none). */
  code: string;
  name: string;
  /** Secondary line, e.g. combo contents or size variant. */
  detail: string;
  /** Sub-group within the category (Drive sub-folder), used as a filter. */
  group: string;
  category: string;
  /** Full image (flyers include specs) — opens on click. */
  image: string;
  /** Card thumbnail (flyers are cropped to their product photo). */
  thumb: string;
  /** "cover" for cropped lifestyle photos, "contain" for product shots. */
  fit: "cover" | "contain";
}

export const collections: Collection[] = [
  {
    "slug": "gift-sets",
    "name": "Gift Sets & Combos",
    "blurb": "Curated boxed sets, hampers and keepsakes \u2014 ready to brand and send."
  },
  {
    "slug": "drinkware",
    "name": "Drinkware",
    "blurb": "Bottles, flasks, mugs and lunch boxes people reach for every day."
  },
  {
    "slug": "office-desk",
    "name": "Office & Desk",
    "blurb": "Diaries, pens, stands, clocks and lamps for a well-kept desk."
  },
  {
    "slug": "bags-travel",
    "name": "Bags & Travel",
    "blurb": "Laptop bags, backpacks, organisers and holders for work and travel."
  },
  {
    "slug": "tech",
    "name": "Tech & Gadgets",
    "blurb": "Speakers, charging cables and gadgets with a practical edge."
  },
  {
    "slug": "brands",
    "name": "Branded Range",
    "blurb": "Popular brands \u2014 Milton, Fuzo, DigiLife, VURQ \u2014 customisable for your team."
  },
  {
    "slug": "offers",
    "name": "Clearance Offers",
    "blurb": "Ready stock at clearance prices. Limited quantities \u2014 ask for availability."
  }
];

export const catalogCategories: CatalogCategory[] = [
  {
    "slug": "combos",
    "name": "Combo Gift Sets",
    "collection": "gift-sets",
    "blurb": "2-in-1 to 6-in-1 boxed sets \u2014 pen, diary, bottle, keychain, card holder and more.",
    "cover": "/catalog/combos/2114-t.jpg",
    "count": 413,
    "groups": [
      "2-in-1 Gift Set",
      "3-in-1 Gift Set",
      "4-in-1 Gift Set",
      "5-in-1 Gift Set",
      "6-in-1 Gift Set",
      "Fancy Gift Set",
      "Gift Box",
      "Hampers"
    ]
  },
  {
    "slug": "eco-friendly",
    "name": "Eco-Friendly",
    "collection": "gift-sets",
    "blurb": "Bamboo, jute, cork and recycled-material gifts.",
    "cover": "/catalog/eco-friendly/2959-t.jpg",
    "count": 82,
    "groups": []
  },
  {
    "slug": "fancy-items",
    "name": "Fancy Items",
    "collection": "gift-sets",
    "blurb": "Distinctive keepsakes that stand out on the desk or shelf.",
    "cover": "/catalog/fancy-items/3017-t.jpg",
    "count": 37,
    "groups": []
  },
  {
    "slug": "keychains",
    "name": "Keychains",
    "collection": "gift-sets",
    "blurb": "Metal, leather and wooden keychains with your logo.",
    "cover": "/catalog/keychains/7026-t.jpg",
    "count": 65,
    "groups": []
  },
  {
    "slug": "bottles",
    "name": "Bottles & Flasks",
    "collection": "drinkware",
    "blurb": "Steel, glass and vacuum-insulated bottles and flasks.",
    "cover": "/catalog/bottles/5083-t.jpg",
    "count": 51,
    "groups": [
      "Glass Water Bottle",
      "Steel Water Bottle",
      "Vacuum Flask"
    ]
  },
  {
    "slug": "lunch-boxes",
    "name": "Lunch Boxes",
    "collection": "drinkware",
    "blurb": "Insulated and steel lunch boxes for the workday.",
    "cover": "/catalog/lunch-boxes/3022-2-t.jpg",
    "count": 9,
    "groups": []
  },
  {
    "slug": "mugs",
    "name": "Mugs",
    "collection": "drinkware",
    "blurb": "Ceramic, steel and travel mugs, printed or engraved.",
    "cover": "/catalog/mugs/6002-t.jpg",
    "count": 38,
    "groups": []
  },
  {
    "slug": "calendars",
    "name": "Calendars",
    "collection": "office-desk",
    "blurb": "Perpetual and desk calendars that last all year.",
    "cover": "/catalog/calendars/3076-t.jpg",
    "count": 7,
    "groups": []
  },
  {
    "slug": "desktop-items",
    "name": "Desktop Items",
    "collection": "office-desk",
    "blurb": "Organisers and accessories for a tidy desk.",
    "cover": "/catalog/desktop-items/3007-t.jpg",
    "count": 46,
    "groups": []
  },
  {
    "slug": "diaries",
    "name": "Diaries & Notebooks",
    "collection": "office-desk",
    "blurb": "Hardcover diaries and notebooks with debossed or printed logos.",
    "cover": "/catalog/diaries/9004-t.jpg",
    "count": 57,
    "groups": []
  },
  {
    "slug": "digital-clocks",
    "name": "Digital Clocks",
    "collection": "office-desk",
    "blurb": "Desk clocks with temperature, alarm and more.",
    "cover": "/catalog/digital-clocks/3008-t.jpg",
    "count": 16,
    "groups": []
  },
  {
    "slug": "lamps",
    "name": "Lamps",
    "collection": "office-desk",
    "blurb": "Desk lamps, some with wireless charging.",
    "cover": "/catalog/lamps/3020-t.jpg",
    "count": 7,
    "groups": []
  },
  {
    "slug": "mobile-stands",
    "name": "Mobile Stands",
    "collection": "office-desk",
    "blurb": "Phone stands and holders for the desk.",
    "cover": "/catalog/mobile-stands/3029-t.jpg",
    "count": 32,
    "groups": []
  },
  {
    "slug": "pen-boxes",
    "name": "Pen Boxes",
    "collection": "office-desk",
    "blurb": "Gift-boxed pens and pen sets.",
    "cover": "/catalog/pen-boxes/8206-t.jpg",
    "count": 11,
    "groups": []
  },
  {
    "slug": "pens",
    "name": "Pens",
    "collection": "office-desk",
    "blurb": "Metal, plastic and eco pens \u2014 laser, screen or UV printed.",
    "cover": "/catalog/pens/8003-t.jpg",
    "count": 80,
    "groups": []
  },
  {
    "slug": "wooden-pen-stands",
    "name": "Wooden Pen Stands",
    "collection": "office-desk",
    "blurb": "Wooden desk organisers and pen stands.",
    "cover": "/catalog/wooden-pen-stands/3077-t.jpg",
    "count": 14,
    "groups": []
  },
  {
    "slug": "bags",
    "name": "Bags",
    "collection": "bags-travel",
    "blurb": "Laptop bags, backpacks, duffles, jute and travel organisers.",
    "cover": "/catalog/bags/2975-t.jpg",
    "count": 35,
    "groups": []
  },
  {
    "slug": "card-holders",
    "name": "Card Holders",
    "collection": "bags-travel",
    "blurb": "Metal, leather, bamboo and cork card holders.",
    "cover": "/catalog/card-holders/4012-t.jpg",
    "count": 23,
    "groups": []
  },
  {
    "slug": "passport-holders",
    "name": "Passport Holders",
    "collection": "bags-travel",
    "blurb": "Travel wallets and passport covers.",
    "cover": "/catalog/passport-holders/2971-t.jpg",
    "count": 4,
    "groups": []
  },
  {
    "slug": "bluetooth-speakers",
    "name": "Bluetooth Speakers",
    "collection": "tech",
    "blurb": "Compact speakers \u2014 wooden, retro, with clocks and lights.",
    "cover": "/catalog/bluetooth-speakers/3016-t.jpg",
    "count": 9,
    "groups": []
  },
  {
    "slug": "charging-cables",
    "name": "Charging Cables",
    "collection": "tech",
    "blurb": "Multi-pin and retractable cables, keychain chargers and kits.",
    "cover": "/catalog/charging-cables/3047-t.jpg",
    "count": 10,
    "groups": []
  },
  {
    "slug": "brands",
    "name": "Branded Range",
    "collection": "brands",
    "blurb": "Milton, Fuzo, DigiLife and VURQ products.",
    "cover": "/catalog/brands/milton-alice-t.jpg",
    "count": 44,
    "groups": [
      "DigiLife",
      "Fuzo",
      "Milton",
      "VURQ"
    ]
  },
  {
    "slug": "clearance",
    "name": "Clearance Stock",
    "collection": "offers",
    "blurb": "Ready stock at clearance prices \u2014 limited quantities.",
    "cover": "/catalog/clearance/3009-t.jpg",
    "count": 22,
    "groups": []
  }
];

export const categoryBySlug = (slug: string) =>
  catalogCategories.find((c) => c.slug === slug);
export const categoriesInCollection = (slug: string) =>
  catalogCategories.filter((c) => c.collection === slug);

/** Label used in quote requests and WhatsApp messages. */
export const itemLabel = (i: CatalogItem) =>
  i.code ? `${i.name} (code ${i.code})` : i.name;
