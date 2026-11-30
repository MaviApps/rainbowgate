import Image from "next/image";
import { asset } from "@/lib/asset";
import { pick } from "@/lib/showcase";

/**
 * 2×2 mosaic of real catalog photos — used where a single "team" photo
 * would go until real workshop photography is available.
 */
export default function PhotoMosaic({ ids }: { ids: string[] }) {
  const items = pick(ids).slice(0, 4);
  return (
    <div className="grid aspect-square grid-cols-2 gap-3">
      {items.map((item, i) => (
        <div
          key={item.id}
          className={`relative overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-[#c9a961]/25 ${
            i === 1 ? "translate-y-6" : i === 2 ? "-translate-y-6" : ""
          }`}
        >
          <Image
            src={asset(item.thumb)}
            alt={`${item.name}${item.detail ? ` — ${item.detail}` : ""}`}
            fill
            sizes="(min-width: 1024px) 22vw, 45vw"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}
