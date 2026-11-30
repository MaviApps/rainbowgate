/**
 * Elegant holly sprig — two glossy leaves, three berries and a pine twig.
 * Decorative; position it from the parent.
 */
export default function HollySprig({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 90"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      {/* pine twig behind */}
      <g stroke="#1f5a3e" strokeWidth={1.6} strokeLinecap="round">
        <path d="M8 70 L70 30" stroke="#5b4026" strokeWidth={2} />
        {Array.from({ length: 12 }, (_, i) => {
          const x = 12 + i * 5;
          const y = 67 - i * 3.2;
          return (
            <g key={i}>
              <line x1={x} y1={y} x2={x - 2} y2={y - 9} stroke={i % 2 ? "#2f7a55" : "#1f5a3e"} />
              <line x1={x} y1={y} x2={x + 7} y2={y + 4} stroke={i % 2 ? "#1f5a3e" : "#2f7a55"} />
            </g>
          );
        })}
      </g>
      {/* holly leaves */}
      <path
        d="M58 44 C 62 34 70 36 72 28 C 78 32 84 28 88 32 C 86 38 94 42 92 48 C 84 46 80 52 74 50 C 72 46 64 48 58 44 Z"
        fill="#1b4d35"
        stroke="#0f2a1f"
        strokeWidth={0.8}
      />
      <path d="M60 44 C 70 40 80 40 90 46" fill="none" stroke="#3d8a62" strokeWidth={0.9} />
      <path
        d="M58 46 C 54 56 60 60 56 68 C 62 68 66 74 72 72 C 72 66 80 64 78 58 C 72 58 70 52 64 52 C 62 50 60 50 58 46 Z"
        fill="#245e42"
        stroke="#0f2a1f"
        strokeWidth={0.8}
      />
      <path d="M58 48 C 62 56 68 62 74 68" fill="none" stroke="#4a9a70" strokeWidth={0.9} />
      {/* berries */}
      <circle cx={57} cy={44} r={5} fill="#9b1b30" />
      <circle cx={64} cy={40} r={4.4} fill="#b3203a" />
      <circle cx={63} cy={48} r={4} fill="#7e1527" />
      <circle cx={55.5} cy={42.3} r={1.3} fill="#fff" opacity={0.6} />
      <circle cx={62.8} cy={38.6} r={1.1} fill="#fff" opacity={0.6} />
    </svg>
  );
}
