"use client";

import { useEffect, useState } from "react";

type Left = { label: string; d: number; h: number; m: number; s: number };

/**
 * Live countdown to Christmas (25 Dec, 00:00 local time), then to New Year's
 * Day. Ticks every second; computed in the browser so it's always current.
 */
function compute(now: Date): Left | null {
  const y = now.getFullYear();
  const christmas = new Date(y, 11, 25);
  const newYear = new Date(y + 1, 0, 1);
  let target: Date;
  let label: string;
  if (now < christmas) {
    target = christmas;
    label = "until Christmas";
  } else if (now < newYear) {
    target = newYear;
    label = "until New Year";
  } else {
    return null;
  }
  let ms = target.getTime() - now.getTime();
  const d = Math.floor(ms / 86_400_000);
  ms -= d * 86_400_000;
  const h = Math.floor(ms / 3_600_000);
  ms -= h * 3_600_000;
  const m = Math.floor(ms / 60_000);
  ms -= m * 60_000;
  const s = Math.floor(ms / 1000);
  return { label, d, h, m, s };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function HolidayCountdown() {
  const [left, setLeft] = useState<Left | null>(null);

  useEffect(() => {
    const tick = () => setLeft(compute(new Date()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  // Nothing until mounted (avoids a build-time date), and nothing off-season.
  if (!left) return null;

  const units: [string, string][] = [
    [String(left.d), left.d === 1 ? "day" : "days"],
    [pad(left.h), "hrs"],
    [pad(left.m), "min"],
    [pad(left.s), "sec"],
  ];

  return (
    <div className="inline-flex flex-col gap-2">
      <div className="flex items-stretch gap-2 sm:gap-3" role="timer" aria-live="off">
        {units.map(([v, u], i) => (
          <div key={u} className="flex items-center gap-2 sm:gap-3">
            <div className="flex min-w-[3.6rem] flex-col items-center rounded-xl border border-[#c9a961]/40 bg-[linear-gradient(180deg,rgba(255,255,255,0.10),rgba(255,255,255,0.03))] px-2.5 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:min-w-[4.25rem]">
              <span className="font-serif text-2xl leading-none text-[#ead9a8] tabular-nums sm:text-3xl">{v}</span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/60">{u}</span>
            </div>
            {i < units.length - 1 && (
              <span aria-hidden="true" className="font-serif text-xl text-[#c9a961]/70">
                :
              </span>
            )}
          </div>
        ))}
      </div>
      <p className="text-sm text-white/75">
        <span aria-hidden="true" className="text-[#ead9a8]">✦</span> {left.label}
      </p>
      <span className="sr-only">
        {left.d} days {left.h} hours {left.m} minutes {left.label}
      </span>
    </div>
  );
}
