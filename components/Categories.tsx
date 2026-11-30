import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { collections, categoriesInCollection, itemById } from "@/lib/catalog";
import { collectionCovers } from "@/lib/showcase";
import { asset } from "@/lib/asset";
import { festive } from "@/lib/festive";
import FestiveBackdrop from "./FestiveBackdrop";
import StarDivider from "./StarDivider";

/** Festive scrims — ruby, sapphire, pine, saffron — cycled across tiles. */
const SCRIMS = [
  "from-[rgba(92,15,31,0.88)]",
  "from-[rgba(14,35,64,0.88)]",
  "from-[rgba(15,42,31,0.88)]",
  "from-[rgba(120,55,8,0.88)]",
];

/** Collections featured on the homepage, in order. */
const HOME = ["gift-sets", "drinkware", "office-desk", "bags-travel", "tech", "brands"];

export default function Categories() {
  const tiles = HOME.map((slug) => collections.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map((c) => {
      const cats = categoriesInCollection(c.slug);
      const cover = itemById(collectionCovers[c.slug] ?? "")?.thumb ?? cats[0]?.cover;
      const count = cats.reduce((n, x) => n + x.count, 0);
      return { ...c, cover, count, cats };
    });
  const offers = collections.find((c) => c.slug === "offers");

  return (
    <section className="relative overflow-hidden section-py bg-bg">
      <FestiveBackdrop tone="cream" />
      <div className="container-px relative">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">What we make</p>
            <h2 className="mt-4 font-serif text-4xl tracking-tight text-ink md:text-5xl">
              Gifts for every occasion.
            </h2>
            <StarDivider />
          </div>
          <Link href="/products/" className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brand-soft">
            View full catalog
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map((c, i) => (
            <li key={c.slug}>
              <Link
                href={c.cats.length === 1 ? `/products/${c.cats[0].slug}/` : `/products/#${c.slug}`}
                className={`group block overflow-hidden rounded-xl border shadow-sm transition-all duration-200 ease-out hover:shadow-lg ${
                  festive.enabled ? "border-[#eadfc9] hover:border-[#c9a961]" : "border-border"
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-white">
                  {c.cover && (
                    <Image
                      src={asset(c.cover)}
                      alt={`${c.name} — example from our range`}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                  )}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t via-[rgba(0,0,0,0.05)] via-45% to-transparent ${
                      festive.enabled ? SCRIMS[i % SCRIMS.length] : "from-ink/75"
                    }`}
                  />
                  <div className="absolute bottom-5 left-5 right-5">
                    {festive.enabled && (
                      <span aria-hidden="true" className="mb-2 block h-px w-10 bg-[#c9a961]" />
                    )}
                    <h3 className="font-serif text-2xl text-white md:text-[1.7rem]">{c.name}</h3>
                    <p className="mt-1 text-sm text-white/80">
                      {c.cats.length > 1
                        ? c.cats.slice(0, 3).map((x) => x.name).join(" · ")
                        : `${c.count} products`}
                    </p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {offers && (
          <Link
            href="/products/#offers"
            className="group mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-[#c9a961]/50 bg-[linear-gradient(90deg,rgba(155,27,48,0.08),rgba(201,169,97,0.12))] px-6 py-5 sm:flex-row sm:items-center"
          >
            <div>
              <p className="font-serif text-xl text-ink">{offers.name}</p>
              <p className="text-sm text-ink-muted">{offers.blurb}</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-festive">
              See offers
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
