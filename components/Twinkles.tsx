/**
 * A scatter of gold four-point stars that gently twinkle (CSS only).
 * Deterministic positions so the static export and browser always match.
 */
const STARS = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 41 + 7) % 100,
  top: (i * 29 + 11) % 100,
  size: 8 + ((i * 13) % 4) * 4, // 8–20px
  delay: ((i * 0.53) % 4).toFixed(2),
  dur: (3 + ((i * 7) % 4)).toFixed(1),
}));

export default function Twinkles({
  className = "",
  color = "#e8cf8f",
  count = STARS.length,
}: {
  className?: string;
  color?: string;
  count?: number;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {STARS.slice(0, count).map((s, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="twinkle absolute"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            color,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
          }}
        >
          <path fill="currentColor" d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
        </svg>
      ))}
    </div>
  );
}
