"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { CAMPUS_LIFE_ITEMS } from "@/data/cgcData";
import { prefersReducedMotion } from "@/lib/animations";

export function CampusLifeGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const programmaticUntil = useRef(0);

  const count = CAMPUS_LIFE_ITEMS.length;

  const selectCategory = (idx: number) => {
    const clamped = Math.max(0, Math.min(count - 1, idx));
    programmaticUntil.current = Date.now() + 550;
    setActiveIndex(clamped);
    const rail = railRef.current;
    if (!rail) return;
    const cards = rail.querySelectorAll<HTMLElement>("[data-campus-card]");
    const target = cards[clamped];
    if (target) {
      rail.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
    }
  };

  const handleRailScroll = () => {
    if (Date.now() < programmaticUntil.current) return;
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = rail.scrollWidth - rail.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = rail.scrollLeft / maxScroll;
    setActiveIndex(Math.round(ratio * (count - 1)));
  };

  // Subtle desktop GSAP scroll-driven entrance on the gallery track (skipped on mobile)
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (!isDesktop || !railRef.current || !sectionRef.current) return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !railRef.current || !sectionRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const cards = railRef.current?.querySelectorAll("[data-campus-card]");
        if (cards?.length) {
          gsap.fromTo(
            cards,
            { y: 22 },
            {
              y: 0,
              duration: 0.65,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 88%",
                once: true,
                fastScrollEnd: true,
              },
            }
          );
        }
      }, sectionRef);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const current = CAMPUS_LIFE_ITEMS[activeIndex];

  return (
    <section
      id="campus-life"
      ref={sectionRef}
      aria-labelledby="campus-life-heading"
      className="overflow-hidden border-t border-[#111C29]/10 bg-[#F7F6F2] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div data-animate="fade-up">
          <h2 id="campus-life-heading" className="display-section text-[#111C29]">
            More than
            <br />
            a <span className="text-[#0755DB]">classroom.</span>
          </h2>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Left 7-Category Interactive List matching reference */}
          <div className="lg:col-span-4">
            <ul className="divide-y divide-[#111C29]/12 border-y border-[#111C29]/12">
              {CAMPUS_LIFE_ITEMS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => selectCategory(idx)}
                      aria-current={isActive ? "true" : undefined}
                      className={`flex min-h-12 w-full items-center justify-between py-3 text-left text-sm transition-colors sm:text-base ${
                        isActive
                          ? "font-bold text-[#0755DB]"
                          : "font-medium text-[#111C29]/80 hover:text-[#0755DB]"
                      }`}
                    >
                      <span>{item.title}</span>
                      {isActive && <ArrowRight className="h-4 w-4 shrink-0 text-[#0755DB]" />}
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="mt-5 text-sm leading-relaxed text-[#475569]">{current.description}</p>
          </div>

          {/* Right Slanted Gallery Strip (Desktop interactive + Mobile native scroll-snap) */}
          <div className="min-w-0 lg:col-span-8">
            <div
              ref={railRef}
              onScroll={handleRailScroll}
              className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
            >
              {CAMPUS_LIFE_ITEMS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-campus-card
                    onClick={() => selectCategory(idx)}
                    className={`group clip-slant-card relative aspect-[16/10] w-[84vw] shrink-0 snap-start overflow-hidden bg-[#E5E8EC] text-left transition-all duration-300 sm:w-[340px] lg:w-[380px] ${
                      isActive ? "ring-2 ring-[#0755DB]" : "opacity-90 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      quality={90}
                      sizes="(max-width: 640px) 84vw, 380px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111C29]/85 via-[#111C29]/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <span aria-hidden="true" className="text-[11px] font-bold uppercase tracking-widest text-[#F8CD42]">
                        0{idx + 1}
                      </span>
                      <p className="mt-1 font-display text-lg font-bold leading-tight">
                        {item.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Counter + Progress + Prev/Next Controls matching reference */}
            <div className="mt-5 flex items-center justify-between gap-6">
              <div className="flex flex-1 items-center gap-4">
                <span className="shrink-0 font-display text-sm font-bold text-[#0755DB]">
                  0{activeIndex + 1} <span className="text-[#475569]">/ 0{count}</span>
                </span>
                <div className="h-1 flex-1 bg-[#111C29]/10">
                  <div
                    className="bg-electric-gradient h-full transition-all duration-300"
                    style={{ width: `${((activeIndex + 1) / count) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => selectCategory(activeIndex - 1)}
                  aria-label="Previous campus life category"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#111C29]/20 bg-white text-[#111C29] transition-colors hover:border-[#0755DB] hover:text-[#0755DB]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => selectCategory(activeIndex + 1)}
                  aria-label="Next campus life category"
                  className="bg-electric-gradient flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform hover:scale-105"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
