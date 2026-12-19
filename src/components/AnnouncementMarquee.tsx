"use client";

import React, { useState } from "react";
import { Pause, Play } from "lucide-react";

const ANNOUNCEMENTS = [
  "ADMISSIONS OPEN 2027",
  "EXPLORE YOUR FUTURE",
  "APPLY NOW",
  "BUILDING CAREERS",
  "TRANSFORMING LIVES",
];

function MarqueeSequence({
  prefix,
  hidden = false,
}: {
  prefix: string;
  hidden?: boolean;
}) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className={`${
        hidden ? "announcement-duplicate " : ""
      }flex shrink-0 items-center gap-7 pr-7 sm:gap-[40px] sm:pr-[40px]`}
    >
      {ANNOUNCEMENTS.map((item) => (
        <span
          key={`${prefix}-${item}`}
          className="inline-flex shrink-0 items-center gap-7 whitespace-nowrap sm:gap-[40px]"
        >
          <span>{item}</span>
          <span aria-hidden="true" className="text-white/95">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

/**
 * Full-width seamless CSS-only announcement ribbon rendered directly below the hero section.
 * Uses GPU-composited translate3d keyframes with pause-on-hover, keyboard focus pause,
 * an accessible pause/play toggle, and strict prefers-reduced-motion fallback.
 */
export function AnnouncementMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Campus Admissions Announcements"
      className="announcement-wrapper bg-announcement-gradient relative flex h-[44px] min-h-[44px] w-full max-w-full items-center overflow-hidden border-y border-white/15 font-display text-[12px] font-semibold uppercase tracking-[1px] text-white sm:text-[13px] motion-reduce:h-auto"
    >
      <div className="min-w-0 flex-1 overflow-hidden">
        <div
          className={`announcement-track items-center ${paused ? "is-paused" : ""}`}
        >
          {/* Half A: primary semantic copy + fill copy so ultrawide monitors never see empty space */}
          <MarqueeSequence prefix="a1" />
          <MarqueeSequence prefix="a2" hidden />
          {/* Half B: identical duplicate half for seamless -50% wrap */}
          <MarqueeSequence prefix="b1" hidden />
          <MarqueeSequence prefix="b2" hidden />
        </div>
      </div>

      {/* Soft Gradient Fade + Accessible Pause/Play Toggle */}
      <div className="relative z-10 flex h-full shrink-0 items-center bg-[#5E3AED]/95 pl-2 pr-3 sm:pr-4">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 inset-y-0 w-8 bg-gradient-to-r from-transparent to-[#5E3AED]"
        />
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={
            paused
              ? "Resume campus announcements marquee"
              : "Pause campus announcements marquee"
          }
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white transition-colors hover:bg-white hover:text-[#0755DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:gap-1.5 sm:px-2.5"
        >
          {paused ? (
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span className="hidden text-[11px] font-semibold tracking-[0.5px] sm:inline">
            {paused ? "Play" : "Pause"}
          </span>
        </button>
      </div>
    </section>
  );
}
