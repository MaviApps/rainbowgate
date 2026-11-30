"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppFloatingButton";
import HollySprig from "./HollySprig";
import Snowfall from "./Snowfall";
import Twinkles from "./Twinkles";
import HolidayCountdown from "./HolidayCountdown";

const KEY = "rg-festive-popup-seen";

type Cta = { label: string; href: string };

export interface FestivePopupProps {
  /** ISO date-time; the popup stays hidden before this moment. */
  startsAt: string;
  delaySeconds: number;
  showAgainAfterHours: number;
  eyebrow: string;
  title: string;
  text: string;
  points: readonly string[];
  offer: string;
  image?: { src: string; alt: string };
  primaryCta: Cta;
  secondaryCta: Cta;
  whatsappHref: string;
}

/** Remembered per browser; storage can be unavailable (private mode), so guard it. */
function seenRecently(hours: number) {
  if (hours <= 0) return false; // 0 = show on every page load
  try {
    const t = Number(window.localStorage.getItem(KEY));
    return Boolean(t) && Date.now() - t < hours * 3_600_000;
  } catch {
    return false;
  }
}
function markSeen() {
  try {
    window.localStorage.setItem(KEY, String(Date.now()));
  } catch {
    /* ignore */
  }
}

export default function FestivePopupClient(p: FestivePopupProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false); // for the enter animation
  const closeRef = useRef<HTMLButtonElement>(null);

  // Don't interrupt someone who is already filling in the contact form.
  const suppressed = pathname?.startsWith("/contact");

  useEffect(() => {
    if (suppressed || seenRecently(p.showAgainAfterHours)) return;
    const start = Date.parse(p.startsAt);
    const untilStart = Number.isNaN(start) ? 0 : start - Date.now();
    // Too far ahead to wait on this page (browser timers max out at ~24 days).
    if (untilStart > 2_000_000_000) return;
    const t = setTimeout(() => {
      setOpen(true);
      markSeen();
      requestAnimationFrame(() => setShown(true));
    }, Math.max(untilStart, 0) + p.delaySeconds * 1000);
    return () => clearTimeout(t);
  }, [suppressed, p.startsAt, p.delaySeconds, p.showAgainAfterHours]);

  const close = useCallback(() => {
    setShown(false);
    setTimeout(() => setOpen(false), 200);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="festive-popup-title"
      onClick={close}
      className={`fixed inset-0 z-[70] flex items-end justify-center p-3 transition-colors duration-200 sm:items-center sm:p-6 ${
        shown ? "bg-[rgba(10,20,15,0.6)] backdrop-blur-[2px]" : "bg-transparent"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative grid max-h-[92vh] w-full max-w-3xl overflow-y-auto overflow-x-hidden rounded-2xl sm:max-h-none sm:overflow-hidden text-white shadow-2xl ring-1 ring-[#c9a961]/40 transition-all duration-300 ease-out motion-reduce:transition-none sm:grid-cols-[0.9fr_1.1fr] ${
          shown ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-[0.97] opacity-0"
        }`}
      >
        {/* Ribbon stripe across the top */}
        <div aria-hidden="true" className="ribbon-stripe absolute inset-x-0 top-0 z-20 h-1.5" />

        {/* Mobile photo strip */}
        {p.image && (
          <div className="relative h-36 bg-white sm:hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image.src} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,42,31,0.85)] to-transparent" />
            <HollySprig className="absolute -left-1 bottom-1 h-14 w-auto" />
          </div>
        )}

        {/* Image panel */}
        <div className="relative hidden bg-white sm:block">
          {p.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.image.src} alt={p.image.alt} className="absolute inset-0 h-full w-full object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,42,31,0.55)] via-transparent to-transparent" />
          <HollySprig className="absolute -right-2 bottom-3 h-20 w-auto drop-shadow-md" flip />
          {/* Gold seal */}
          <div className="absolute bottom-5 left-5 flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-[#ead9a8] bg-[linear-gradient(135deg,#9b1b30,#5c0f1f)] text-center shadow-lg">
            <span className="font-serif text-[11px] uppercase tracking-widest text-gold-light">Season</span>
            <span className="font-serif text-xl leading-none text-white">2026</span>
            <span className="text-[10px] text-gold-light">✦ ✦ ✦</span>
          </div>
        </div>

        {/* Content panel */}
        <div className="relative overflow-hidden bg-[linear-gradient(160deg,#143a2b_0%,#0f2a1f_60%,#0a1f17_100%)] p-6 pt-8 sm:p-8">
          <div aria-hidden="true" className="bg-stars pointer-events-none absolute inset-0 opacity-60" />
          <Twinkles count={6} />
          <Snowfall className="text-white" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_0%,rgba(201,169,97,0.25),transparent_50%),radial-gradient(ellipse_at_0%_100%,rgba(155,27,48,0.35),transparent_50%)]"
          />
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-3 top-4 z-30 rounded-full bg-white/10 p-2 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="relative">
            <p className="font-serif text-xs uppercase tracking-[0.2em] text-gold-light">✦ {p.eyebrow}</p>
            <h2 id="festive-popup-title" className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
              <span className="text-foil">{p.title}</span>
            </h2>

            {p.offer && (
              <p className="mt-4 inline-block rounded-lg border border-dashed border-[#ead9a8]/70 bg-[rgba(155,27,48,0.55)] px-3 py-2 text-sm font-semibold text-gold-light">
                🎁 {p.offer}
              </p>
            )}

            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">{p.text}</p>

            <ul className="mt-4 space-y-2 text-sm">
              {p.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2 text-white/90">
                  <span aria-hidden="true" className="mt-0.5 text-gold-light">✦</span>
                  {pt}
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <HolidayCountdown />
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <Link href={p.primaryCta.href} onClick={close} className="btn-gold">
                {p.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={p.secondaryCta.href}
                onClick={close}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                {p.secondaryCta.label}
              </Link>
            </div>
            <a
              href={p.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="mt-4 inline-flex items-center gap-2 text-sm text-white/75 hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              Prefer WhatsApp? Message us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
