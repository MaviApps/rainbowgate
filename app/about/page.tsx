import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import WhyUs from "@/components/WhyUs";
import PhotoMosaic from "@/components/PhotoMosaic";
import PageHeader from "@/components/PageHeader";
import FestiveBackdrop from "@/components/FestiveBackdrop";
import { festive } from "@/lib/festive";

/** Festive stat colours — ruby, sapphire, saffron, pine. */
const STAT_COLORS = ["text-ruby", "text-sapphire", "text-saffron", "text-brand"];

export const metadata: Metadata = {
  title: "About",
  description:
    "Rainbow Gate is a Chennai-based corporate gifting company helping HR, admin, and marketing teams across India source, brand, and deliver gifts since 2018.",
  alternates: { canonical: "/about" },
};

const stats = [
  { value: "2018", label: "Gifting since" },
  { value: "200+", label: "Companies served" },
  { value: "7–14 days", label: "Typical delivery" },
  { value: "Pan-India", label: "Shipping reach" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About us" title="A Chennai team that ships on time." />

      {/* Story */}
      <section className="bg-surface py-14 md:py-20">
        <div className="container-px grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <PhotoMosaic ids={["combos/2107", "bags/2975", "bluetooth-speakers/3016", "combos/2558"]} />
          <div className="max-w-xl space-y-5 text-lg leading-relaxed text-ink-muted">
            <p>
              Rainbow Gate has been helping HR, admin, and marketing teams
              across India source, brand, and deliver corporate gifts since
              2018. Based in St. Thomas Mount, Chennai, we serve clients from
              one-time event gifting to ongoing employee appreciation programs.
            </p>
            <p>
              We keep the process refreshingly simple: tell us the occasion,
              headcount, and budget, and we come back with curated options,
              mockups with your logo, and transparent slab pricing — usually
              within a single working day.
            </p>
            <p>
              From there, we handle everything — printing, custom packaging,
              quality checks, and dispatch — so the gift lands looking the way
              you imagined, on the date you promised.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-bg py-14 md:py-20">
        <div className="container-px">
          <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, i) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd
                  className={`font-serif text-4xl md:text-5xl ${
                    festive.enabled ? STAT_COLORS[i % STAT_COLORS.length] : "text-brand"
                  }`}
                >
                  {stat.value}
                </dd>
                <p className="mt-2 text-sm text-ink-muted">{stat.label}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Values — reuse the homepage value props for consistency */}
      <WhyUs />

      {/* CTA */}
      <section
        className={`relative overflow-hidden section-py text-white ${festive.enabled ? "" : "bg-brand"}`}
      >
        <FestiveBackdrop tone="ruby" snow />
        <div className="container-px relative text-center">
          <h2 className="mx-auto max-w-2xl font-serif text-3xl tracking-tight md:text-4xl">
            Let&apos;s plan your next gift.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Whether it&apos;s 20 hampers or 2,000 onboarding kits, we&apos;d love
            to help. Reach us by form, phone, or WhatsApp.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className={
                festive.enabled
                  ? "btn-gold"
                  : "inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-brand transition-colors hover:bg-white/90"
              }
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={site.phone.href}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              {site.phone.display}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
