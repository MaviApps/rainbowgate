import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredIds, pick } from "@/lib/showcase";
import { ProductCardBody, cardClass } from "./ProductCard";
import { ProductTrigger } from "./ProductLightbox";
import FestiveBackdrop from "./FestiveBackdrop";
import StarDivider from "./StarDivider";

export default function FeaturedProducts() {
  const items = pick(featuredIds);
  return (
    <section className="relative overflow-hidden section-py bg-bg">
      <FestiveBackdrop tone="cream" />
      <div className="container-px relative">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">From our catalog</p>
            <h2 className="mt-4 font-serif text-4xl tracking-tight text-ink md:text-5xl">
              Loved by 200+ companies.
            </h2>
            <StarDivider />
          </div>
          <Link href="/products/" className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brand-soft">
            See all products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {items.map((item, i) => (
            <li key={item.id}>
              <ProductTrigger items={items} index={i} className={cardClass}>
                <ProductCardBody item={item} cta="View" />
              </ProductTrigger>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
