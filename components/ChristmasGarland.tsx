/**
 * Draped pine garland with gold baubles, ruby bows and softly twinkling
 * warm-white lights. Pure SVG + CSS (no JS). Each swag is a fixed-size tile
 * repeated across the width, so nothing stretches on wide screens.
 */
const W = 240; // swag width
const H = 46; // tile height
const SAG = 24; // how far the swag dips

/** Point on the quadratic swag curve at t ∈ [0,1]. */
function at(t: number) {
  return { x: W * t, y: 6 + 4 * t * (1 - t) * SAG };
}

const PATH = `M0 6 Q ${W / 2} ${6 + SAG * 2} ${W} 6`;
const LIGHTS = [0.12, 0.27, 0.42, 0.58, 0.73, 0.88].map((t) => at(t));
const NEEDLES = Array.from({ length: 22 }, (_, i) => {
  const p = at((i + 0.5) / 22);
  const a = ((i * 47) % 360) * (Math.PI / 180);
  return { ...p, dx: Math.cos(a) * 6, dy: Math.sin(a) * 4 };
});

function Swag({ index }: { index: number }) {
  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      className="block shrink-0 overflow-visible"
      aria-hidden="true"
    >
      {/* Pine body: dark core, textured lighter needles on top */}
      <path d={PATH} fill="none" stroke="#123a29" strokeWidth={11} strokeLinecap="round" />
      <path
        d={PATH}
        fill="none"
        stroke="#1f5a3e"
        strokeWidth={13}
        strokeLinecap="round"
        strokeDasharray="1.5 3.5"
      />
      <path
        d={PATH}
        fill="none"
        stroke="#2f7a55"
        strokeWidth={8}
        strokeLinecap="round"
        strokeDasharray="1 5"
        strokeDashoffset={2}
      />
      {NEEDLES.map((n, i) => (
        <line
          key={i}
          x1={n.x}
          y1={n.y}
          x2={n.x + n.dx}
          y2={n.y + n.dy}
          stroke={i % 2 ? "#2a6b4b" : "#174a33"}
          strokeWidth={1.6}
          strokeLinecap="round"
        />
      ))}

      {/* Thin gold bead string */}
      <path
        d={`M0 9 Q ${W / 2} ${9 + SAG * 2} ${W} 9`}
        fill="none"
        stroke="#d9bd7a"
        strokeWidth={0.9}
        strokeDasharray="0.1 4"
        strokeLinecap="round"
        opacity={0.9}
      />

      {/* Warm twinkling lights */}
      {LIGHTS.map((p, i) => (
        <g key={i} className="garland-bulb" style={{ animationDelay: `${((index * 6 + i) * 0.37) % 3}s` }}>
          <circle cx={p.x} cy={p.y + 6} r={6} fill="#ffd98a" opacity={0.28} />
          <circle cx={p.x} cy={p.y + 6} r={2.4} fill="#fff3cf" />
        </g>
      ))}

      {/* Bauble + bow at the hanging point (tile edge) */}
      <g transform={`translate(${W} 6)`}>
        <line x1={0} y1={0} x2={0} y2={14} stroke="#c9a961" strokeWidth={1} />
        <circle cx={0} cy={22} r={7.5} fill={index % 2 ? "#9b1b30" : "#c9a961"} />
        <ellipse cx={-2.6} cy={19.5} rx={1.8} ry={2.6} fill="#fff" opacity={0.45} />
        {/* bow */}
        <path d="M0 0 C -9 -7 -12 3 0 1 C 12 3 9 -7 0 0 Z" fill="#9b1b30" />
        <path d="M0 1 L -5 9 M0 1 L 5 9" stroke="#9b1b30" strokeWidth={2} strokeLinecap="round" />
        <circle cx={0} cy={0.5} r={1.8} fill="#c9a961" />
      </g>
    </svg>
  );
}

export default function ChristmasGarland({
  className = "",
  count = 14,
}: {
  className?: string;
  count?: number;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none flex overflow-hidden ${className}`}>
      {/* start with a half-bauble so the first swag doesn't hang in mid-air */}
      <div className="-ml-[120px] flex">
        {Array.from({ length: count }, (_, i) => (
          <Swag key={i} index={i} />
        ))}
      </div>
    </div>
  );
}
