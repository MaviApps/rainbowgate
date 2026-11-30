import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  categoriesInCollection,
  categoryBySlug,
  collections,
  itemsInCategory,
} from "@/lib/catalog";
import PageHeader from "./PageHeader";
import FestiveBackdrop from "./FestiveBackdrop";
import CatalogGrid from "./CatalogGrid";

export function categoryMetadata(slug: string): Metadata {
  const cat = categoryBySlug(slug);
  if (!cat) return {};
  return {
    title: `${cat.name} — Corporate Gifts`,
    description: `${cat.blurb} ${cat.count} options, customisable with your logo. Bulk corporate gifting from Chennai with pan-India delivery.`,
    alternates: { canonical: `/products/${cat.slug}/` },
  };
}

/** Body of every /products/<category>/ page. */
export default function CategoryPage({ slug }: { slug: string }) {
  const cat = categoryBySlug(slug);
  if (!cat) return null;
  const items = itemsInCategory(cat.slug);
  const collection = collections.find((c) => c.slug === cat.collection);
  const siblings = categoriesInCollection(cat.collection).filter((c) => c.slug !== cat.slug);

  return (
    <>
      <PageHeader eyebrow={collection?.name ?? "Catalog"} title={cat.name}>
        <p>
          {cat.blurb} {items.length} options — tap any product to see it large, with its
          full details and product code.
        </p>
      </PageHeader>

      <section className="relative overflow-hidden section-py bg-bg">
        <FestiveBackdrop tone="cream" />
        <div className="container-px relative">
          <Link
            href={`/products/#${cat.collection}`}
            className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brand-soft"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All products
          </Link>
          <CatalogGrid items={items} groups={cat.groups} />

          {siblings.length > 0 && (
            <div className="mt-16 border-t border-border pt-10">
              <p className="eyebrow">More in {collection?.name}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {siblings.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/products/${s.slug}/`}
                    className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-ink transition-colors hover:border-[#c9a961]"
                  >
                    {s.name} <span className="text-ink-muted">({s.count})</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
