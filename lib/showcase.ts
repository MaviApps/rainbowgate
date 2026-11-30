/**
 * Hand-picked catalog items shown on the homepage.
 * Use ids from lib/catalog.ts ("<category>/<id>"). Unknown ids are skipped,
 * so it's safe to edit freely.
 */
import { itemById, type CatalogItem } from "./catalog";

/** Hero collage — first is the large photo, the next two overlap it. */
export const heroIds = ["combos/2107", "combos/2114", "combos/2113"];

/** Image for the Employee Welcome Kit spotlight. */
export const welcomeKitId = "combos/2113";

/** "Bestsellers" grid — a mix across categories. */
export const featuredIds = [
  "combos/1503",
  "bottles/5083",
  "bags/2974",
  "bluetooth-speakers/3016",
  "card-holders/4012",
  "bottles/5067",
  "charging-cables/3047",
  "calendars/3076",
];

/** Cover photo per collection on the homepage "Gifts for every occasion" grid. */
export const collectionCovers: Record<string, string> = {
  "gift-sets": "combos/2114",
  drinkware: "bottles/5083",
  "office-desk": "diaries/9004",
  "bags-travel": "bags/2975",
  tech: "bluetooth-speakers/3016",
  brands: "brands/milton-alice",
};

export const pick =(ids: readonly string[]): CatalogItem[] =>
  ids.map((id) => itemById(id)).filter((i): i is CatalogItem => Boolean(i));
