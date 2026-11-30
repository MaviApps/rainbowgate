import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { collections, categoriesInCollection, catalogItems } from "@/lib/catalog";
import { asset } from "@/lib/asset";
import { festive } from "@/lib/festive";
import PageHeader from "@/components/PageHeader";
import FestiveBackdrop from "@/components/FestiveBackdrop";
import StarDivider from "@/components/StarDivider";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse Rainbow Gate's corporate gifting catalog — combo gift sets, bottles and flasks, bags, diaries, pens, speakers, card holders and more. Every product can carry your logo.",
  alternates: { canonical: "/products/" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader eyebrow="Catalog" title="Corporate gifts, ready to brand.">
        <p>
          {catalogItems.length}+ products across {collections.length} collections. Every
          product can be personalised with your logo and packaging — open any item for
          its full details, then request a quote or message us on WhatsApp with the
          product code.
        </p>
      </PageHeader>

      {/* Quick jump */}
      <nav
        aria-label="Collections"
        className="sticky top-16 z-30 border-b border-border bg-[#fffdf8]/95 backdrop-blur md:top-20"
      >
        <div className="container-px flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {collections.map((c) => (
            <a
              key={c.slug}
              href={`#${c.slug}`}
              className="shrink-0 rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-ink transition-colors hover:border-[#c9a961]"
            >
              {c.name}
            </a>
          ))}
        </div>
      </nav>

      {collections.map((col, ci) => {
        const cats = categoriesInCollection(col.slug);
        return (
          <section
            key={col.slug}
            id={col.slug}
            className={`relative scroll-mt-32 overflow-hidden section-py ${ci % 2 ? "bg-surface" : "bg-bg"}`}
          >
            {ci % 2 === 0 && <FestiveBackdrop tone="cream" />}
            <div className="container-px relative">
              <div className="max-w-2xl">
                <h2 className="font-serif text-3xl tracking-tight text-ink md:text-4xl">{col.name}</h2>
                <StarDivider />
                <p className="mt-4 text-ink-muted">{col.blurb}</p>
              </div>
              <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
                {cats.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/products/${cat.slug}/`}
                      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c9a961] hover:shadow-md"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-white">
                        <Image
                          src={asset(cat.cover)}
                          alt={`${cat.name} — example product`}
                          fill
                          sizes="(min-width: 1024px) 30vw, 48vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-4 sm:p-5">
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="font-serif text-xl text-ink sm:text-2xl">{cat.name}</h3>
                          <span className="shrink-0 text-xs text-ink-muted sm:text-sm">
                            {cat.count} items
                          </span>
                        </div>
                        <p className="mt-1.5 hidden text-sm text-ink-muted sm:block">{cat.blurb}</p>
                        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-brand">
                          Browse
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      {/* Closing CTA */}
      <section className={`relative overflow-hidden section-py text-white ${festive.enabled ? "" : "bg-brand"}`}>
        <FestiveBackdrop tone="ruby" snow />
        <div className="container-px relative text-center">
          <h2 className="font-serif text-4xl tracking-tight md:text-5xl">Don&apos;t see what you need?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
            We source well beyond this catalog. Tell us the occasion, quantity and budget —
            we&apos;ll come back with options.
          </p>
          <Link
            href="/contact"
            className={
              festive.enabled
                ? "btn-gold mt-8"
                : "mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-brand transition-colors hover:bg-white/90"
            }
          >
            Request a custom quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
