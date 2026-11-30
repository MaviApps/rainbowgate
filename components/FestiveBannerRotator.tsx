"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Message = { text: string; cta: { label: string; href: string } };

/** Cross-fades between announcement messages; pauses while hovered/focused. */
export default function FestiveBannerRotator({
  messages,
  interval = 6000,
}: {
  messages: readonly Message[];
  interval?: number;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || messages.length < 2) return;
    const t = setInterval(() => setActive((a) => (a + 1) % messages.length), interval);
    return () => clearInterval(t);
  }, [paused, messages.length, interval]);

  return (
    <div
      className="flex items-center justify-center gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* All messages share one grid cell, so the bar never jumps in height. */}
      <div className="grid" aria-live="polite">
        {messages.map((m, i) => {
          const on = i === active;
          return (
            <p
              key={i}
              aria-hidden={!on}
              className={`col-start-1 row-start-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
                on ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <span className="font-medium">{m.text}</span>
              <Link
                href={m.cta.href}
                tabIndex={on ? 0 : -1}
                className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-gold-light underline-offset-4 hover:underline"
              >
                {m.cta.label}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </p>
          );
        })}
      </div>

      {messages.length > 1 && (
        <div className="hidden shrink-0 items-center gap-1.5 md:flex">
          {messages.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show message ${i + 1}`}
              aria-current={i === active}
              className={`h-1.5 rounded-full transition-all ${
                i === active ? "w-4 bg-gold-light" : "w-1.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
