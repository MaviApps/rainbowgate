import { festive } from "@/lib/festive";
import { itemById } from "@/lib/catalog";
import { site } from "@/lib/site";
import { asset } from "@/lib/asset";
import FestivePopupClient from "./FestivePopupClient";

/**
 * Seasonal offer popup. Server wrapper: resolves the photo and links here so
 * the client part stays tiny (no catalog data shipped to the browser).
 */
export default function FestivePopup() {
  const cfg = festive.popup;
  if (!festive.enabled || !cfg.enabled) return null;

  const item = itemById(cfg.imageId);
  const wa = `${site.whatsapp.href.split("?")[0]}?text=${encodeURIComponent(
    "Hi Rainbow Gate, I'd like details on your Christmas & New Year corporate hampers and welcome kits.",
  )}`;

  return (
    <FestivePopupClient
      startsAt={cfg.startsAt}
      delaySeconds={cfg.delaySeconds}
      showAgainAfterHours={cfg.showAgainAfterHours}
      eyebrow={cfg.eyebrow}
      title={cfg.title}
      text={cfg.text}
      points={cfg.points}
      offer={cfg.offer}
      image={item ? { src: asset(item.image), alt: `${item.name} — festive corporate hamper` } : undefined}
      primaryCta={cfg.primaryCta}
      secondaryCta={cfg.secondaryCta}
      whatsappHref={wa}
    />
  );
}
