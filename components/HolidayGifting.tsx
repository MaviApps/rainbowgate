import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gift, PackageCheck, Palette, Truck } from "lucide-react";
import { festive } from "@/lib/festive";
import { pick } from "@/lib/showcase";
import { asset } from "@/lib/asset";
import FestiveBackdrop from "./FestiveBackdrop";
import StarDivider from "./StarDivider";
import HollySprig from "./HollySprig";
import Ornaments from "./Ornaments";
import HolidayCountdown from "./HolidayCountdown";
import { ProductTrigger } from "./ProductLightbox";

/** Jewel tones cycled across the picks — ruby, sapphire, saffron, pine. */
const JEWELS = ["#9b1b30", "#1f4c80", "#b85c12", "#1b4332"];

const perks = [
  { icon: Palette, label: "Festive branding & sleeves" },
  { icon: Gift, label: "Festive gift wrapping" },
  { icon: PackageCheck, label: "Bulk & mixed hampers" },
  { icon: Truck, label: "Pan-India delivery" },
];

export default function HolidayGifting() {
  if (!festive.enabled) return null;

  const picks = pick(festive.pickIds);

  return (
    <section
      id="holiday-gifting"
      className="relative scroll-mt-24 overflow-hidden bg-festive-deep text-white section-py"
    >
      <FestiveBackdrop tone="pine" snow />
      <HollySprig className="pointer-events-none absolute -left-3 bottom-6 hidden h-24 w-auto md:block" />
      <Ornaments className="pointer-events-none absolute right-4 top-0 hidden h-40 md:block lg:right-16 lg:h-48" />

      <div className="container-px relative">
        <div className="max-w-2xl">
          <p className="font-serif text-sm uppercase tracking-[0.18em] text-gold-light">
            Christmas &amp; New Year
          </p>
          <h2 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">
            Season&apos;s gifting, <span className="text-foil">sorted.</span>
          </h2>
          <StarDivider />
          <p className="mt-5 text-lg leading-relaxed text-white/75">
            Thank your team and clients for the year with gifts they&apos;ll
            keep using in the next one. Pick from our holiday favourites — we
            handle the branding, festive packaging and delivery.
          </p>
          <div className="mt-6">
            <HolidayCountdown />
          </div>
        </div>

        {/* Picks */}
        <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {picks.map((product, i) => (
            <li key={product.id}>
              <ProductTrigger
                items={picks}
                index={i}
                className="w-full text-left group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-200 hover:border-[rgba(201,169,97,0.6)] hover:bg-white/[0.07]"
              >
                <div
                  className="relative aspect-[4/3] overflow-hidden border-b-[3px] bg-white"
                  style={{ borderBottomColor: JEWELS[i % JEWELS.length] }}
                >
                  <Image
                    src={asset(product.thumb)}
                    alt={`${product.name} — code ${product.code}`}
                    fill
                    sizes="(min-width: 1024px) 30vw, 45vw"
                    className="object-contain p-2 transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                  <span
                    className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm"
                    style={{ backgroundColor: JEWELS[i % JEWELS.length] }}
                  >
                    Holiday pick
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h3 className="font-semibold">{product.name}</h3>
                  {product.detail && (
                    <p className="mt-1 line-clamp-2 text-xs text-white/65 sm:text-sm">{product.detail}</p>
                  )}
                  <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-sm">
                    <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[11px] text-gold-light">
                      {product.code}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </ProductTrigger>
            </li>
          ))}
        </ul>

        {/* Perks + CTA */}
        <div className="mt-12 flex flex-col gap-8 border-t border-white/10 pt-10 lg:flex-row lg:items-center lg:justify-between">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4">
            {perks.map((perk) => (
              <li key={perk.label} className="flex items-center gap-3 text-sm text-white/85">
                <perk.icon className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                {perk.label}
              </li>
            ))}
          </ul>
          <Link href={festive.bannerCta.href} className="btn-gold shrink-0 self-start lg:self-auto">
            Get a festive quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
