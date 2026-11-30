import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CatalogItem } from "@/lib/catalog-meta";
import { asset } from "@/lib/asset";
import { festive } from "@/lib/festive";

export const isHolidayPick = (item: CatalogItem) =>
  festive.enabled && (festive.pickIds as readonly string[]).includes(item.id);

/** Visual body of a product card — shared by links and buttons. */
export function ProductCardBody({ item, cta = "View details" }: { item: CatalogItem; cta?: string }) {
  return (
    <>
      <div className="relative aspect-[4/3] overflow-hidden bg-white">
        <Image
          src={asset(item.thumb)}
          alt={`${item.name}${item.code ? ` — code ${item.code}` : ""}`}
          fill
          sizes="(min-width: 1024px) 24vw, (min-width: 640px) 32vw, 48vw"
          className={`transition-transform duration-300 ease-out group-hover:scale-105 ${
            item.fit === "cover" ? "object-cover" : "object-contain p-2"
          }`}
        />
        {isHolidayPick(item) && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-[linear-gradient(135deg,#9b1b30,#5c0f1f)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-light shadow-sm sm:text-[11px]">
            ✦ Holiday pick
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3.5 text-left sm:p-4">
        <h3 className="text-sm font-semibold leading-snug text-ink sm:text-base">{item.name}</h3>
        {item.detail && (
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
            {item.detail}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          {item.code ? (
            <span className="rounded-md bg-[#f3ece0] px-2 py-0.5 font-mono text-[11px] text-ink-muted">
              {item.code}
            </span>
          ) : (
            <span />
          )}
          <span className="inline-flex items-center gap-1 text-xs font-medium text-brand sm:text-sm">
            {cta}
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </>
  );
}

export const cardClass =
  "group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#c9a961] hover:shadow-md";

/** Card that links to the product's category page. */
export default function ProductCard({ item }: { item: CatalogItem }) {
  return (
    <Link href={`/products/${item.category}/`} className={cardClass}>
      <ProductCardBody item={item} cta="Browse" />
    </Link>
  );
}
