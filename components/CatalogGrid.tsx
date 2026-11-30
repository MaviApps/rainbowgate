"use client";

import { useCallback, useMemo, useState } from "react";
import type { CatalogItem } from "@/lib/catalog-meta";
import { ProductCardBody, cardClass } from "./ProductCard";
import { ProductLightbox } from "./ProductLightbox";

const PAGE = 24;

export default function CatalogGrid({
  items,
  groups,
}: {
  items: CatalogItem[];
  groups: string[];
}) {
  const [group, setGroup] = useState<string>("");
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);
  const visible = useMemo(
    () => (group ? items.filter((i) => i.group === group) : items),
    [items, group],
  );

  const close = useCallback(() => setOpen(null), []);
  return (
    <>
      {groups.length > 1 && (
        <div className="-mx-1 mb-8 flex flex-wrap gap-2" role="toolbar" aria-label="Filter products">
          {["", ...groups].map((g) => {
            const active = g === group;
            const count = g ? items.filter((i) => i.group === g).length : items.length;
            return (
              <button
                key={g || "all"}
                type="button"
                onClick={() => {
                  setGroup(g);
                  setShown(PAGE);
                }}
                aria-pressed={active}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  active
                    ? "border-brand bg-brand text-white"
                    : "border-border bg-surface text-ink hover:border-[#c9a961]"
                }`}
              >
                {g || "All"} <span className={active ? "text-white/70" : "text-ink-muted"}>({count})</span>
              </button>
            );
          })}
        </div>
      )}

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {visible.slice(0, shown).map((item, i) => (
          <li key={item.id}>
            <button type="button" onClick={() => setOpen(i)} className={cardClass}>
              <ProductCardBody item={item} />
            </button>
          </li>
        ))}
      </ul>

      {shown < visible.length && (
        <div className="mt-10 text-center">
          <button type="button" onClick={() => setShown((s) => s + PAGE)} className="btn-secondary">
            Show more ({visible.length - shown} left)
          </button>
        </div>
      )}

      {open !== null && visible[open] && (
        <ProductLightbox items={visible} index={open} onClose={close} onIndex={setOpen} />
      )}
    </>
  );
}
