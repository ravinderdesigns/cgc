"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { INSTITUTIONS } from "@/data/cgcData";

export function InstitutionSlider() {
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0 });

  const scrollToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(INSTITUTIONS.length - 1, index));
    setActiveIdx(clamped);
    const rail = railRef.current;
    if (!rail) return;
    const cards = rail.querySelectorAll<HTMLElement>("[data-inst-card]");
    const target = cards[clamped];
    if (target) {
      rail.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = rail.scrollWidth - rail.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = rail.scrollLeft / maxScroll;
    setActiveIdx(Math.round(ratio * (INSTITUTIONS.length - 1)));
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const rail = railRef.current;
    if (!rail) return;
    setDragging(true);
    dragState.current = { startX: e.clientX, scrollLeft: rail.scrollLeft };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging || !railRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    railRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const stopDrag = () => setDragging(false);

  return (
    <section
      id="institutions"
      aria-labelledby="institutions-heading"
      className="relative overflow-hidden border-t border-[#111C29]/10 bg-white py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6" data-animate="fade-up">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0755DB]">
              <span className="h-2 w-2 bg-[#F8CD42]" aria-hidden="true" />
              <span>6 Constituent Colleges</span>
            </span>
            <h2 id="institutions-heading" className="display-section mt-3 text-[#111C29]">
              Our <span className="text-[#0755DB]">Institutions.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold tracking-widest text-[#475569]">
              0{activeIdx + 1} / 0{INSTITUTIONS.length}
            </span>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIdx - 1)}
              aria-label="Previous institution"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#111C29]/20 bg-[#F7F6F2] text-[#111C29] transition-colors hover:border-[#0755DB] hover:text-[#0755DB]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIdx + 1)}
              aria-label="Next institution"
              className="bg-electric-gradient flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform hover:scale-105"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Draggable Horizontal Scroll-Snap Rail */}
        <div
          ref={railRef}
          onScroll={handleScroll}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={stopDrag}
          onPointerLeave={stopDrag}
          className={`no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 ${
            dragging ? "cursor-grabbing select-none" : "cursor-grab"
          }`}
        >
          {INSTITUTIONS.map((inst) => (
            <article
              key={inst.id}
              data-inst-card
              className="group flex w-[84vw] shrink-0 snap-start flex-col border border-[#111C29]/12 bg-[#F7F6F2] transition-colors duration-200 hover:border-[#0755DB] sm:w-[370px] lg:w-[400px]"
            >
              <div className="relative aspect-[2/1] w-full overflow-hidden bg-[#E5E8EC]">
                <Image
                  src={inst.image}
                  alt={inst.name}
                  fill
                  quality={92}
                  sizes="(max-width: 640px) 84vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="bg-golden-gradient absolute left-4 top-4 px-2.5 py-1 text-xs font-bold tracking-wider text-[#111C29]">
                  {inst.shortCode}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0755DB]">
                    {inst.established}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#111C29]">
                    {inst.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{inst.focus}</p>
                </div>

                <a
                  href={inst.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-11 items-center justify-between border-t border-[#111C29]/10 pt-4 text-sm font-bold text-[#111C29] transition-colors group-hover:text-[#0755DB]"
                >
                  <span>Visit Institution Page</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mt-4 h-1 w-full bg-[#111C29]/10">
          <div
            className="bg-electric-gradient h-full transition-all duration-300"
            style={{ width: `${((activeIdx + 1) / INSTITUTIONS.length) * 100}%` }}
          />
        </div>
      </div>
    </section>
  );
}
