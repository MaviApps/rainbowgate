import { festive } from "@/lib/festive";
import Snowfall from "./Snowfall";
import Twinkles from "./Twinkles";

export type Tone = "pine" | "ruby" | "sapphire" | "cream";

/**
 * Decorative seasonal background layer for a section.
 * Place inside a `relative overflow-hidden` section, before the content
 * (content should be `relative` so it sits above).
 *
 * - Deep jewel-tone gradient (or warm cream)
 * - Soft coloured glows in the other jewel tones
 * - A faint scatter of gold stars, optional snow
 *
 * Renders nothing when the festive season is switched off.
 */
const BASE: Record<Tone, string> = {
  pine: "bg-[linear-gradient(160deg,#143a2b_0%,#0f2a1f_55%,#0a1f17_100%)]",
  ruby: "bg-[linear-gradient(160deg,#7a1428_0%,#5c0f1f_60%,#420a16_100%)]",
  sapphire: "bg-[linear-gradient(160deg,#173b66_0%,#0e2340_60%,#0a1a31_100%)]",
  cream: "bg-[linear-gradient(180deg,#fbf6ec_0%,#f8efdf_100%)]",
};

const GLOWS: Record<Tone, string> = {
  pine:
    "bg-[radial-gradient(ellipse_at_15%_0%,rgba(201,169,97,0.22),transparent_45%),radial-gradient(ellipse_at_90%_20%,rgba(155,27,48,0.35),transparent_45%),radial-gradient(ellipse_at_70%_100%,rgba(31,76,128,0.35),transparent_50%)]",
  ruby:
    "bg-[radial-gradient(ellipse_at_85%_0%,rgba(201,169,97,0.25),transparent_45%),radial-gradient(ellipse_at_0%_100%,rgba(227,116,22,0.22),transparent_50%)]",
  sapphire:
    "bg-[radial-gradient(ellipse_at_10%_10%,rgba(201,169,97,0.2),transparent_45%),radial-gradient(ellipse_at_95%_90%,rgba(155,27,48,0.3),transparent_45%)]",
  cream:
    "bg-[radial-gradient(ellipse_at_90%_0%,rgba(201,169,97,0.18),transparent_45%),radial-gradient(ellipse_at_0%_100%,rgba(155,27,48,0.07),transparent_45%),radial-gradient(ellipse_at_50%_50%,rgba(31,76,128,0.04),transparent_60%)]",
};

export default function FestiveBackdrop({
  tone,
  snow = false,
  stars = true,
}: {
  tone: Tone;
  snow?: boolean;
  stars?: boolean;
}) {
  if (!festive.enabled) return null;
  const dark = tone !== "cream";

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className={`absolute inset-0 ${BASE[tone]}`} />
      <div className={`absolute inset-0 ${GLOWS[tone]}`} />
      {stars && (
        <div className={`bg-stars absolute inset-0 ${dark ? "opacity-60" : "opacity-30"}`} />
      )}
      {dark && <Twinkles />}
      {snow && <Snowfall className={dark ? "text-white" : "text-[#c9a961]"} />}
    </div>
  );
}
