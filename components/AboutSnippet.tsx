import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PhotoMosaic from "./PhotoMosaic";
import FestiveBackdrop from "./FestiveBackdrop";
import StarDivider from "./StarDivider";

export default function AboutSnippet() {
  return (
    <section className="relative overflow-hidden section-py bg-surface">
      <FestiveBackdrop tone="cream" />
      <div className="container-px relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <PhotoMosaic ids={["combos/2603", "bottles/5067", "card-holders/4012", "combos/2114"]} />

        <div className="max-w-xl">
          <h2 className="font-serif text-4xl tracking-tight text-ink md:text-5xl">
            A Chennai team that ships on time.
          </h2>
          <StarDivider />
          <p className="mt-6 text-lg leading-relaxed text-ink-muted">
            Rainbow Gate has been helping HR, admin, and marketing teams across
            India source, brand, and deliver corporate gifts since 2018. Based
            in St. Thomas Mount, Chennai, we serve clients from one-time event
            gifting to ongoing employee appreciation programs.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-1.5 text-base font-medium text-brand transition-colors hover:text-brand-soft"
          >
            Learn more about us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
