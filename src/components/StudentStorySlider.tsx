"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { STUDENT_STORIES } from "@/data/cgcData";
import { SlantedBorder } from "@/components/SlantedBorder";

export function StudentStorySlider() {
  const [index, setIndex] = useState(0);
  const pointerStart = useRef<number | null>(null);
  const count = STUDENT_STORIES.length;
  const current = STUDENT_STORIES[index];

  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  const onPointerDown = (e: React.PointerEvent) => {
    pointerStart.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (pointerStart.current === null) return;
    const diff = e.clientX - pointerStart.current;
    if (diff > 45) prev();
    else if (diff < -45) next();
    pointerStart.current = null;
  };

  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="bg-cinematic-gradient relative overflow-hidden py-14 text-white sm:py-20 lg:py-24"
    >
      {/* Subtle Modern Gradient Glow Accents (zero-cost radial gradients, no blur filter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(102,57,239,0.28) 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(7,85,219,0.35) 0%, transparent 70%)" }}
      />

      <div
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10"
      >
        {/* Left Display Headline */}
        <div className="lg:col-span-3" data-animate="fade-up">
          <h2 id="stories-heading" className="display-section text-white">
            Real
            <br />
            stories.
            <br />
            Real
            <br />
            <span className="relative inline-block text-[#F8CD42]">
              futures.
              <svg
                aria-hidden="true"
                viewBox="0 0 180 14"
                className="mt-1 h-3 w-36"
                fill="none"
              >
                <path
                  d="M3 10 Q 90 2 177 8"
                  stroke="#F8CD42"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>

        {/* Center Angled Portrait Card matching Reference (10:9 fits 489x432 portraits natively) */}
        <div className="relative lg:col-span-4">
          <div className="relative mx-auto max-w-[390px] py-3">
            <div className="pointer-events-none absolute -left-2 -top-1 bottom-3 right-2">
              <SlantedBorder variant="left" stroke="rgba(248, 205, 66, 0.85)" />
            </div>

            {/* Yellow bottom-right accent block */}
            <div
              aria-hidden="true"
              className="clip-slant-left bg-golden-gradient pointer-events-none absolute -bottom-1 right-2 z-20 h-8 w-28"
            />

            <div className="clip-slant-left relative aspect-[10/9] w-full overflow-hidden bg-[#071B38] shadow-2xl">
              {STUDENT_STORIES.map((story, idx) => (
                <div
                  key={story.id}
                  className={`absolute inset-0 transition-all duration-500 ${
                    idx === index
                      ? "z-10 scale-100 opacity-100"
                      : "pointer-events-none z-0 scale-105 opacity-0"
                  }`}
                >
                  <Image
                    src={story.portrait}
                    alt={`${story.name} — CGC Landran alumni story`}
                    fill
                    quality={92}
                    sizes="(max-width: 1024px) 90vw, 390px"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Quote, Employer Badge & Controls */}
        <div className="lg:col-span-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span
                aria-hidden="true"
                className="block font-display text-6xl font-bold leading-none text-[#F8CD42]"
              >
                &ldquo;
              </span>
              <p className="-mt-3 text-sm font-bold uppercase tracking-wider text-white/90">
                Student story
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous student story"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-[#F8CD42] hover:text-[#F8CD42]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next student story"
                className="bg-golden-gradient flex h-11 w-11 items-center justify-center rounded-full text-[#111C29] shadow-md transition-transform hover:scale-105"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <blockquote className="mt-5 min-h-[120px] text-base leading-relaxed text-white/90 sm:text-lg">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5">
            <div>
              <p className="font-display text-xl font-bold text-white">{current.name}</p>
              {current.detail && (
                <p className="mt-0.5 text-xs font-semibold text-[#F8CD42]">{current.detail}</p>
              )}
            </div>

            <div className="border border-white/20 bg-white px-3 py-1.5 shadow-sm">
              <Image
                src={current.companyLogo}
                alt={current.companyAlt}
                width={96}
                height={34}
                className="h-7 w-auto object-contain"
              />
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="mt-5 flex items-center justify-end" role="tablist" aria-label="Student testimonials">
            {STUDENT_STORIES.map((story, idx) => (
              <button
                key={story.id}
                type="button"
                role="tab"
                aria-selected={idx === index}
                aria-label={`Read story from ${story.name}`}
                onClick={() => setIndex(idx)}
                className="flex h-11 w-11 items-center justify-center"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all duration-200 ${
                    idx === index ? "bg-golden-gradient w-6" : "w-2.5 bg-white/30 hover:bg-[#F8CD42]/80"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
