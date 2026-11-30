"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { categoryBySlug, itemLabel, type CatalogItem } from "@/lib/catalog-meta";
import { site } from "@/lib/site";
import { asset } from "@/lib/asset";

function waLink(item: CatalogItem) {
  const base = site.whatsapp.href.split("?")[0];
  const text = `Hi Rainbow Gate, I'd like a quote for ${itemLabel(item)}.`;
  return `${base}?text=${encodeURIComponent(text)}`;
}

/** Full-screen product viewer: big zoomable image + details + quote actions. */
export function ProductLightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: CatalogItem[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const item = items[index];
  const cat = categoryBySlug(item.category);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  const step = useCallback(
    (d: number) => {
      setZoom(false);
      onIndex((index + d + items.length) % items.length);
    },
    [index, items.length, onIndex],
  );

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, step]);

  const pointAt = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(10,20,15,0.85)] p-2 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-full w-full max-w-6xl flex-col overflow-y-auto rounded-2xl bg-surface text-ink shadow-2xl md:h-[88vh] md:flex-row md:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div
          className={`relative h-[50vh] shrink-0 overflow-hidden bg-white md:h-auto md:flex-1 ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}
          onClick={(e) => {
            pointAt(e);
            setZoom((z) => !z);
          }}
          onMouseMove={(e) => zoom && pointAt(e)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(item.image)}
            alt={`${item.name}${item.code ? ` — code ${item.code}` : ""}`}
            className="absolute inset-0 h-full w-full object-contain transition-transform duration-200 ease-out"
            style={{ transform: zoom ? "scale(2.2)" : "scale(1)", transformOrigin: origin }}
            draggable={false}
          />
          <span className="pointer-events-none absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs text-white">
            {zoom ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
            {zoom ? "Tap to zoom out" : "Tap image to zoom"}
          </span>
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="Previous product"
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-ink shadow hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="Next product"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-ink shadow hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Details */}
        <div className="flex w-full flex-col gap-4 border-t border-border p-5 sm:p-6 md:w-[360px] md:shrink-0 md:overflow-y-auto md:border-l md:border-t-0">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 z-10 rounded-full bg-white/95 p-2 text-ink shadow hover:bg-white"
          >
            <X className="h-5 w-5" />
          </button>

          <p className="eyebrow pr-10">
            {cat?.name}
            {item.group && item.group !== cat?.name ? ` · ${item.group}` : ""}
          </p>
          <h2 className="font-serif text-2xl leading-tight md:text-3xl">{item.name}</h2>
          {item.code && (
            <p className="text-sm text-ink-muted">
              Product code{" "}
              <span className="rounded-md bg-[#f3ece0] px-2 py-0.5 font-mono text-ink">{item.code}</span>
            </p>
          )}

          {item.detail && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">What&apos;s included</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {item.detail.split(" · ").map((d) => (
                  <li key={d} className="rounded-full border border-border bg-bg px-2.5 py-1 text-xs">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="text-sm leading-relaxed text-ink-muted">
            Part of our {cat?.name ?? "gifting"} range.{" "}
            {item.fit === "cover"
              ? "The product sheet in the image shows sizes, materials and features — tap the image to zoom in."
              : "Tap the image to zoom in. Ask us for available sizes, colours and finishes."}
          </p>

          <div className="rounded-xl border border-[#eadfc9] bg-[#fbf6ec] p-4">
            <p className="text-sm font-semibold">Make it yours</p>
            <ul className="mt-2 space-y-1.5 text-sm text-ink-muted">
              <li>✦ Your logo — printed, engraved or embossed</li>
              <li>✦ Custom packaging and branded inserts</li>
              <li>✦ Slab pricing for bulk quantities</li>
              <li>✦ Pan-India delivery</li>
            </ul>
          </div>

          <div className="mt-auto flex flex-col gap-2.5 pt-2">
            <Link href={`/contact?product=${encodeURIComponent(itemLabel(item))}`} className="btn-primary">
              Request a quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={waLink(item)} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Ask on WhatsApp
            </a>
            <Link
              href={`/products/${item.category}/`}
              className="text-center text-sm font-medium text-brand hover:text-brand-soft"
            >
              See all {cat?.name ?? "similar products"} →
            </Link>
          </div>
          {items.length > 1 && (
            <p className="text-center text-xs text-ink-muted">
              {index + 1} of {items.length}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Wraps any card markup in a button that opens the product viewer.
 * Pass the whole list so visitors can flick through with the arrows.
 */
export function ProductTrigger({
  items,
  index,
  className,
  children,
}: {
  items: CatalogItem[];
  index: number;
  className?: string;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  return (
    <>
      <button type="button" onClick={() => setOpen(index)} className={className}>
        {children}
      </button>
      {open !== null && <ProductLightbox items={items} index={open} onClose={close} onIndex={setOpen} />}
    </>
  );
}
