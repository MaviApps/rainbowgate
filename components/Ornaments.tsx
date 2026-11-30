/**
 * Hanging bauble ornaments — decorative only. Positioned by the parent.
 * Colours come from the brand palette: forest green, cranberry, warm gold.
 */
const BAUBLES = [
  { x: 30, len: 70, r: 18, fill: "#9b1b30", delay: "0s" },
  { x: 90, len: 120, r: 24, fill: "#c9a961", delay: "-1.5s" },
  { x: 150, len: 50, r: 14, fill: "#1b4332", delay: "-3s" },
  { x: 205, len: 95, r: 20, fill: "#9b1b30", delay: "-4.5s" },
];

export default function Ornaments({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      <svg viewBox="0 0 240 170" className="h-full w-auto overflow-visible">
        {BAUBLES.map((b, i) => (
          <g
            key={i}
            className="ornament-sway"
            style={{ animationDelay: b.delay, transformBox: "fill-box" }}
          >
            {/* string */}
            <line x1={b.x} y1={0} x2={b.x} y2={b.len} stroke="#c9a961" strokeWidth={1.2} />
            {/* cap */}
            <rect x={b.x - 5} y={b.len - 2} width={10} height={7} rx={1.5} fill="#c9a961" />
            {/* bauble */}
            <circle cx={b.x} cy={b.len + 5 + b.r} r={b.r} fill={b.fill} />
            {/* shine */}
            <ellipse
              cx={b.x - b.r * 0.35}
              cy={b.len + 5 + b.r * 0.6}
              rx={b.r * 0.22}
              ry={b.r * 0.35}
              fill="#ffffff"
              opacity={0.35}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
