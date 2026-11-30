import { festive } from "@/lib/festive";
import FestiveBannerRotator from "./FestiveBannerRotator";

/** Slim seasonal announcement bar shown above the header. */
export default function FestiveBanner() {
  if (!festive.enabled) return null;

  return (
    <div className="relative overflow-hidden bg-[linear-gradient(90deg,#5c0f1f_0%,#9b1b30_35%,#9b1b30_65%,#5c0f1f_100%)] text-white">
      <div aria-hidden="true" className="bg-stars absolute inset-0 opacity-50" />
      <div className="container-px relative py-2 text-center text-[13px] leading-snug sm:text-sm">
        <FestiveBannerRotator messages={festive.bannerMessages} />
      </div>
      <div aria-hidden="true" className="rule-gold relative h-px" />
    </div>
  );
}
