/**
 * Hand-edited product names/details. Keyed by catalog item id
 * ("<category>/<id>", see lib/catalog.ts). Anything set here wins over the
 * generated value — use it to give products proper names, e.g.
 *
 *   "bluetooth-speakers/3010": { name: "Basspod Bluetooth Speaker" },
 */
import type { CatalogItem } from "./catalog-meta";

export const nameOverrides: Record<string, Partial<Pick<CatalogItem, "name" | "detail">>> = {};
