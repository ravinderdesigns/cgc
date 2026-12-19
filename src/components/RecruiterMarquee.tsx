"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { RECRUITER_LOGOS } from "@/data/cgcData";

export function RecruiterMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Our Recruiters"
      className="border-y border-[#111C29]/10 bg-white py-8 sm:py-10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#111C29]">
              Our Recruiters
            </h3>
            <span className="h-px w-12 bg-[#111C29]/25" aria-hidden="true" />
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? "Resume recruiter logo marquee" : "Pause recruiter logo marquee"}
            className="inline-flex min-h-11 items-center gap-1.5 border border-[#111C29]/15 bg-[#F7F6F2] px-3 py-1.5 text-xs font-semibold text-[#111C29] transition-colors hover:border-[#0755DB] hover:text-[#0755DB]"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span>{paused ? "Play" : "Pause"}</span>
          </button>
        </div>
      </div>

      {/* Seamless CSS Marquee with Reduced-Motion Static Fallback */}
      <div className="marquee-wrapper mt-6 overflow-hidden">
        <div className={`marquee-track items-center gap-10 px-4 ${paused ? "is-paused" : ""}`}>
          {RECRUITER_LOGOS.map((logo) => (
            <div
              key={logo.name}
              className="flex h-14 w-36 shrink-0 items-center justify-center px-3 grayscale-[15%] transition-all duration-200 hover:grayscale-0"
            >
              <Image
                src={logo.src}
                alt={`${logo.name} — CGC Landran recruiter`}
                width={130}
                height={48}
                className="max-h-10 w-auto object-contain"
              />
            </div>
          ))}
          {RECRUITER_LOGOS.map((logo) => (
            <div
              key={`dup-${logo.name}`}
              aria-hidden="true"
              className="marquee-duplicate flex h-14 w-36 shrink-0 items-center justify-center px-3 grayscale-[15%] transition-all duration-200 hover:grayscale-0"
            >
              <Image
                src={logo.src}
                alt=""
                width={130}
                height={48}
                className="max-h-10 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
