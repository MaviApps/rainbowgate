/**
 * Lightweight CSS-only snowfall. No JS, no randomness at render time (so the
 * static export and the browser always agree), and hidden automatically for
 * visitors who prefer reduced motion (see .snowflake in globals.css).
 *
 * Tint it with a text colour on the wrapper, e.g. className="text-white/80".
 */
const FLAKES = Array.from({ length: 36 }, (_, i) => {
  // Deterministic pseudo-random spread based on the index.
  const left = (i * 37) % 100;
  const size = 3 + ((i * 7) % 5); // 3–7px
  const duration = 9 + ((i * 13) % 10); // 9–18s
  const delay = -((i * 11) % 18); // negative = already mid-fall on load
  const opacity = 0.35 + ((i * 17) % 50) / 100; // 0.35–0.84
  return { left, size, duration, delay, opacity };
});

export default function Snowfall({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
