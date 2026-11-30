import { festive } from "@/lib/festive";
import FestiveBackdrop from "./FestiveBackdrop";
import StarDivider from "./StarDivider";

const steps = [
  {
    n: "01",
    title: "Tell us what you need",
    body: "Share the occasion, headcount, budget, and any branding. A WhatsApp message or a quick call is enough to get started.",
  },
  {
    n: "02",
    title: "Samples and quote in 24 hours",
    body: "We recommend products, send mockups with your logo, and quote transparent slab pricing — usually within a single working day.",
  },
  {
    n: "03",
    title: "We brand, pack, and deliver",
    body: "Approve the sample and we handle printing, custom packaging, and dispatch — with delivery across India in 7–14 days.",
  },
];

export default function HowItWorks() {
  const on = festive.enabled;
  return (
    <section
      id="how-it-works"
      className={`relative scroll-mt-24 overflow-hidden section-py ${on ? "text-white" : "bg-surface"}`}
    >
      <FestiveBackdrop tone="sapphire" />
      <div className="container-px relative">
        <div className="max-w-2xl">
          <p className={on ? "font-serif text-sm uppercase tracking-[0.18em] text-gold-light" : "eyebrow"}>
            Simple process
          </p>
          <h2 className={`mt-4 font-serif text-4xl tracking-tight md:text-5xl ${on ? "text-white" : "text-ink"}`}>
            From requirement to delivery.
          </h2>
          <StarDivider />
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
          {steps.map((step) => (
            <li
              key={step.n}
              className={on ? "rounded-xl border border-white/10 bg-white/[0.04] p-7" : ""}
            >
              <span
                aria-hidden="true"
                className={`font-serif text-6xl leading-none ${on ? "text-foil" : "text-brand"}`}
              >
                {step.n}
              </span>
              <h3 className={`mt-5 text-xl font-semibold ${on ? "text-white" : "text-ink"}`}>
                {step.title}
              </h3>
              <p className={`mt-3 leading-relaxed ${on ? "text-white/70" : "text-ink-muted"}`}>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
