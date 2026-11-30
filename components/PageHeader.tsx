import { festive } from "@/lib/festive";
import FestiveBackdrop from "./FestiveBackdrop";
import Ornaments from "./Ornaments";
import StarDivider from "./StarDivider";
import HollySprig from "./HollySprig";

/**
 * Shared header band for inner pages (Products, About, Contact).
 * Festive season: deep pine with gold stars, snow and hanging ornaments.
 * Otherwise: the original light ivory header.
 */
export default function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  const on = festive.enabled;

  return (
    <section className={`relative overflow-hidden ${on ? "text-white" : "bg-bg"}`}>
      <FestiveBackdrop tone="pine" snow />
      {on && (
        <Ornaments className="pointer-events-none absolute right-6 top-0 hidden h-36 md:block lg:right-20 lg:h-44" />
      )}
      {on && (
        <HollySprig className="pointer-events-none absolute -left-3 bottom-4 hidden h-20 w-auto md:block" />
      )}
      <div className="container-px relative py-16 md:py-24">
        {eyebrow && (
          <p
            className={
              on
                ? "font-serif text-sm uppercase tracking-[0.18em] text-gold-light"
                : "eyebrow"
            }
          >
            {eyebrow}
          </p>
        )}
        <h1
          className={`mt-4 max-w-3xl font-serif text-5xl leading-tight tracking-tight md:text-6xl ${
            on ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h1>
        <StarDivider />
        {children && (
          <div
            className={`mt-6 max-w-2xl text-lg leading-relaxed ${
              on ? "text-white/75" : "text-ink-muted"
            }`}
          >
            {children}
          </div>
        )}
      </div>
      {on && <div aria-hidden="true" className="ribbon-stripe relative h-1.5" />}
    </section>
  );
}
