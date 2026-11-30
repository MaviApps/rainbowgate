/**
 * Christmas & New Year seasonal theme.
 *
 * Flip `enabled` to false (and push) to remove every festive touch at once —
 * the announcement bar, popup, decorations and the "Holiday Gifting" section
 * all read from here. Nothing else needs to change.
 */
export const festive = {
  enabled: true,

  /**
   * Announcement bar messages (top of every page). They take turns every few
   * seconds; add, remove or reorder freely.
   */
  bannerMessages: [
    {
      text: "✨ Wrap up 2026 in style! Explore our curated Christmas & New Year corporate hampers—custom branding available. 🥂",
      cta: { label: "Explore hampers", href: "/products/combos/" },
    },
    {
      text: "🎁 Kick off 2027 with thoughtful client & team appreciation! Pre-order your New Year welcome kits today. ✨",
      cta: { label: "Pre-order now", href: "/contact?product=New%20Year%20welcome%20kits" },
    },
  ],
  bannerCta: { label: "Plan your order", href: "/contact?product=Christmas%20%26%20New%20Year%20gifts" },

  /**
   * Festive offer popup — appears as soon as a visitor arrives (after `delaySeconds`),
   * Set `showAgainAfterHours` to 0 to show it on every page load (including
   * reloads), or e.g. 24 to show it once a day per visitor.
   */
  popup: {
    enabled: true,
    /**
     * The popup starts showing automatically from this moment (India time),
     * checked in each visitor's browser — no rebuild needed. Before it, the
     * popup stays hidden; anyone browsing at midnight sees it at 12:00 am.
     */
    startsAt: "2026-12-01T00:00:00+05:30",
    delaySeconds: 1,
    showAgainAfterHours: 0,
    eyebrow: "Season's Greetings 2026",
    title: "Wrap up 2026 in style",
    text: "Curated Christmas & New Year corporate hampers and welcome kits — branded with your logo and delivered pan-India.",
    points: [
      "Curated Christmas & New Year hampers",
      "Custom branding on every gift",
      "Pre-order New Year welcome kits for 2027",
    ],
    /**
     * Optional offer ribbon, e.g. "Early-bird: 10% off orders placed before 15 Dec".
     * Leave empty ("") to hide it. Only add an offer you actually run.
     */
    offer: "",
    /** Catalog item shown in the popup (ids from lib/catalog.ts). */
    imageId: "combos/2603",
    primaryCta: { label: "Get a festive quote", href: "/contact?product=Christmas%20%26%20New%20Year%20hampers" },
    secondaryCta: { label: "Explore hampers", href: "/products/combos/" },
  },

  /** Hero eyebrow while the season is on. */
  heroEyebrow: "Christmas & New Year Gifting · Chennai",

  /**
   * Products shown in the homepage "Holiday Gifting" section, in order,
   * and badged "Holiday pick" across the catalog. Use ids from lib/catalog.ts.
   */
  pickIds: [
    "combos/2107",
    "combos/2603",
    "combos/2851",
    "combos/2103",
    "combos/2558",
    "combos/1910",
  ],
} as const;
