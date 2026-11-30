import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { asset } from "@/lib/asset";
import { festive } from "@/lib/festive";
import { heroIds, pick } from "@/lib/showcase";
import LeafMotif from "./LeafMotif";
import FestiveBackdrop from "./FestiveBackdrop";
import Ornaments from "./Ornaments";
import Twinkles from "./Twinkles";
import HollySprig from "./HollySprig";

const stats = [
  { value: "200+", label: "companies served" },
  { value: "Since 2018", label: "gifting from Chennai" },
  { value: "Pan-India", label: "delivery" },
];

export default function Hero() {
  const hero = pick(heroIds);
  return (
    <section className="relative overflow-hidden bg-bg">
      <FestiveBackdrop tone="cream" snow />
      {festive.enabled && <Twinkles color="#c9a961" />}
      {festive.enabled && (
        <HollySprig className="pointer-events-none absolute -left-4 top-10 hidden h-24 w-auto rotate-[-8deg] opacity-90 md:block lg:h-28" />
      )}

      {/* Subtle botanical accent, top-right */}
      <LeafMotif className="pointer-events-none absolute -right-10 -top-16 hidden h-80 w-auto rotate-[24deg] text-brand/[0.06] lg:block" />

      <div className="container-px relative grid min-h-[70vh] items-center gap-12 py-16 md:min-h-[80vh] md:py-20 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-xl">
          {festive.enabled ? (
            <p className="inline-flex items-center gap-2 rounded-full border border-[rgba(155,27,48,0.25)] bg-white/70 px-3.5 py-1.5 font-serif text-[11px] uppercase tracking-[0.1em] text-festive sm:text-sm sm:tracking-[0.16em]">
              <span aria-hidden="true">✦</span>
              {festive.heroEyebrow}
            </p>
          ) : (
            <p className="eyebrow">Corporate Gifting · Chennai</p>
          )}

          <h1 className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight text-ink md:text-6xl lg:text-7xl">
            Corporate gifts your team will{" "}
            <span className="relative whitespace-nowrap text-brand">
              actually use.
              <svg
                aria-hidden="true"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-2.5 w-full text-accent"
              >
                <path
                  d="M2 9 C 60 3, 140 3, 298 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-ink-muted">
            Branded, bulk, and delivered fast. From eco-friendly drinkware to
            fully customized gift sets — Rainbow Gate handles personalization,
            packaging, and pan-India delivery so HR and admin teams don&apos;t
            have to.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {festive.enabled ? (
              <>
                <Link href="/#holiday-gifting" className="btn-primary">
                  Explore holiday gifts
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Request a Quote
                </Link>
              </>
            ) : (
              <>
                <Link href="/contact" className="btn-primary">
                  Request a Quote
                </Link>
                <Link href="/products" className="btn-secondary">
                  Browse Catalog
                </Link>
              </>
            )}
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-xl text-ink md:text-2xl">{s.value}</dd>
                <dd className="mt-0.5 text-xs text-ink-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          {festive.enabled && (
            <Ornaments className="pointer-events-none absolute -top-20 left-6 z-10 hidden h-36 lg:block" />
          )}
          {/* Real product collage: one large photo with two overlapping */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-25px_rgba(26,26,26,0.35)] ring-1 ring-black/5 lg:aspect-[5/6]">
              {hero[0] && (
                <Image
                  src={asset(hero[0].image)}
                  alt={`${hero[0].name} — ${hero[0].detail || "branded corporate gift set"}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              )}
            </div>
            {hero.slice(1, 3).map((item, i) => (
              <div
                key={item.id}
                className={`absolute hidden overflow-hidden rounded-xl border-4 border-white bg-white shadow-xl sm:block ${
                  i === 0
                    ? "-right-4 top-8 h-36 w-36 rotate-3 lg:-right-8 lg:h-44 lg:w-44"
                    : "-right-2 bottom-16 h-32 w-32 -rotate-2 lg:-right-6 lg:h-40 lg:w-40"
                }`}
              >
                <Image
                  src={asset(item.thumb)}
                  alt={`${item.name} — ${item.detail || "gift set"}`}
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          {festive.enabled && (
            <div className="absolute -bottom-5 -left-3 rounded-xl border border-[rgba(234,217,168,0.4)] bg-[linear-gradient(135deg,#9b1b30,#5c0f1f)] px-5 py-3 text-white shadow-lg sm:-left-6">
              <p className="text-foil font-serif text-xl leading-tight">Season&apos;s Greetings</p>
              <p className="text-xs text-white/80">Christmas &amp; New Year 2027</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
