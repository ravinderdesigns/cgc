"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SALARY_TIERS } from "@/data/cgcData";
import { SlantedBorder } from "@/components/SlantedBorder";

interface PlacementMetric {
  value: string;
  unit?: string;
  label: string;
}

interface PlacementSpotlight {
  id: string;
  name: string;
  shortLabel: string;
  meta: string;
  image: string;
  alt: string;
  isPosterCard: boolean;
  spotlightTag: string;
  summary: string;
  matchedTier?: string;
  metrics: [PlacementMetric, PlacementMetric, PlacementMetric];
}

const PLACEMENT_SPOTLIGHTS: PlacementSpotlight[] = [
  {
    id: "overview",
    name: "Campus Placements",
    shortLabel: "Overview",
    meta: "CRC & 360° Training Outcomes",
    image: "/assets/testimonials/haya.webp",
    alt: "Smiling CGC Landran student prepared for global career opportunities",
    isPosterCard: false,
    spotlightTag: "Campus Placement Record • CRC & 360° Training",
    summary:
      "Industry-aligned 360° pre-placement training driving record offers across Fortune 500 technology, consulting, and core recruiters.",
    metrics: [
      { value: "₹1.14 Cr", unit: "PA", label: "Highest Package" },
      { value: "10,000+", label: "Placement Offers" },
      { value: "1,300+", label: "Recruiters" },
    ],
  },
  {
    id: "pramurta",
    name: "Pramurta Sinha",
    shortLabel: "Pramurta • 1.14 Cr",
    meta: "B.Tech CSE • ₹1.14 Cr PA • Kaiju Labs",
    image: "/assets/placements/pramurta.webp",
    alt: "CGC Landran placement highlight — Pramurta Sinha, 1.14 Cr PA",
    isPosterCard: true,
    spotlightTag: "Top Package Spotlight • Pramurta Sinha",
    summary:
      "Selected by Kaiju Labs with CGC Landran's highest ₹1.14 Cr PA package from the B.Tech Computer Science & Engineering cohort.",
    matchedTier: "20+ LPA",
    metrics: [
      { value: "₹1.14 Cr", unit: "PA", label: "Package Offered" },
      { value: "Kaiju Labs", label: "Recruiter" },
      { value: "B.Tech CSE", label: "Academic Program" },
    ],
  },
  {
    id: "chirag",
    name: "Chirag Goyal",
    shortLabel: "Chirag • 44.15 LPA",
    meta: "B.Tech CSE • 44.15 LPA • Amazon",
    image: "/assets/placements/chirag.webp",
    alt: "CGC Landran placement highlight — Chirag Goyal, 44.15 LPA at Amazon",
    isPosterCard: true,
    spotlightTag: "Top Recruiter Spotlight • Chirag Goyal",
    summary:
      "Secured a 44.15 LPA software engineering offer at Amazon through structured coding prep and 360° technical mentorship.",
    matchedTier: "20+ LPA",
    metrics: [
      { value: "₹44.15", unit: "LPA", label: "Package Offered" },
      { value: "Amazon", label: "Recruiter" },
      { value: "B.Tech CSE", label: "Academic Program" },
    ],
  },
  {
    id: "nirnay",
    name: "Nirnay Tewary",
    shortLabel: "Nirnay • 20 LPA",
    meta: "MBA • 20 LPA • Meetmux",
    image: "/assets/placements/nirnay.png",
    alt: "CGC Landran placement highlight — Nirnay Tewary, 20 LPA",
    isPosterCard: true,
    spotlightTag: "Management Spotlight • Nirnay Tewary",
    summary:
      "Management graduate selected by Meetmux at 20 LPA, highlighting CGC Landran's corporate readiness across MBA specializations.",
    matchedTier: "20+ LPA",
    metrics: [
      { value: "₹20", unit: "LPA", label: "Package Offered" },
      { value: "Meetmux", label: "Recruiter" },
      { value: "MBA", label: "Academic Program" },
    ],
  },
  {
    id: "ansh",
    name: "Ansh Thakral",
    shortLabel: "Ansh • 16 LPA",
    meta: "B.Tech ECE • 16 LPA • Meetmux",
    image: "/assets/placements/ansh.webp",
    alt: "CGC Landran placement highlight — Ansh Thakral, 16 LPA",
    isPosterCard: true,
    spotlightTag: "Engineering Spotlight • Ansh Thakral",
    summary:
      "B.Tech Electronics & Communication Engineering achiever placed at Meetmux with a 16 LPA high-growth tech package.",
    matchedTier: "15+ LPA",
    metrics: [
      { value: "₹16", unit: "LPA", label: "Package Offered" },
      { value: "Meetmux", label: "Recruiter" },
      { value: "B.Tech ECE", label: "Academic Program" },
    ],
  },
];

export function PlacementSection() {
  const [activeSpot, setActiveSpot] = useState(0);
  const pillRailRef = useRef<HTMLDivElement>(null);
  const total = PLACEMENT_SPOTLIGHTS.length;
  const current = PLACEMENT_SPOTLIGHTS[activeSpot];

  const selectSpot = (nextIdx: number) => {
    const wrapped = (nextIdx + total) % total;
    setActiveSpot(wrapped);
    const rail = pillRailRef.current;
    const btn = rail?.children[wrapped] as HTMLElement | undefined;
    btn?.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
  };

  return (
    <section
      id="placements"
      aria-labelledby="placements-heading"
      className="relative overflow-hidden bg-[#F7F6F2] py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Left Interactive Placement Spotlight Card — Connected Controls + Scalable Pill Strip */}
        <div className="relative min-w-0 lg:col-span-5" data-animate="mask-reveal">
          <div className="mx-auto max-w-[440px]">
            {/* Fixed-height visual stage so overview & portrait cards stay aligned */}
            <div className="relative flex h-[410px] items-center justify-center sm:h-[430px]">
              {current.isPosterCard ? (
                <div className="relative h-full w-full max-w-[290px] border-2 border-[#0755DB] bg-white p-2 shadow-xl">
                  <div className="relative h-full w-full overflow-hidden">
                    <Image
                      key={current.id}
                      src={current.image}
                      alt={current.alt}
                      fill
                      quality={92}
                      sizes="290px"
                      className="object-contain"
                    />
                  </div>
                </div>
              ) : (
                <div className="relative h-full w-full py-3">
                  <div className="pointer-events-none absolute -top-1 bottom-4 left-4 right-0">
                    <SlantedBorder variant="left" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="clip-slant-left bg-golden-gradient pointer-events-none absolute bottom-0 left-0 z-20 h-9 w-32"
                  />
                  <div className="clip-slant-left relative h-full w-full overflow-hidden bg-[#E5E8EC] shadow-xl">
                    <Image
                      key={current.id}
                      src={current.image}
                      alt={current.alt}
                      fill
                      quality={92}
                      sizes="(max-width: 1024px) 92vw, 440px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Directly Connected Spotlight Caption + Scalable Carousel Controls */}
            <div className="mt-4 border border-[#111C29]/12 bg-white p-3.5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0755DB]">
                    Placement Spotlight • 0{activeSpot + 1} / 0{total}
                  </p>
                  <p className="truncate font-display text-sm font-bold text-[#111C29] sm:text-base">
                    {current.name} <span className="font-normal text-[#475569]">— {current.meta}</span>
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => selectSpot(activeSpot - 1)}
                    aria-label="Previous placement spotlight"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#111C29]/20 bg-[#F7F6F2] text-[#111C29] transition-colors hover:border-[#0755DB] hover:text-[#0755DB]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => selectSpot(activeSpot + 1)}
                    aria-label="Next placement spotlight"
                    className="bg-electric-gradient flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform hover:scale-105"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable Pill Strip — Scales cleanly even with 10–50+ achievers */}
              <div
                ref={pillRailRef}
                className="no-scrollbar mt-3 flex gap-2 overflow-x-auto border-t border-[#111C29]/10 pt-3"
                role="tablist"
                aria-label="Select placement spotlight"
              >
                {PLACEMENT_SPOTLIGHTS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeSpot}
                    onClick={() => selectSpot(idx)}
                    className={`min-h-11 shrink-0 px-3 py-1.5 text-xs font-semibold transition-colors ${
                      idx === activeSpot
                        ? "bg-electric-gradient text-white shadow-sm"
                        : "border border-[#111C29]/15 bg-[#F7F6F2] text-[#111C29] hover:border-[#0755DB]"
                    }`}
                  >
                    {item.shortLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Editorial Stats, Active Spotlight Details, Salary Tiers & CTAs */}
        <div className="min-w-0 lg:col-span-7" data-animate="fade-up">
          <h2 id="placements-heading" className="display-section text-[#111C29]">
            Where ambition
            <br />
            meets opportunity.
          </h2>

          {/* Dynamic Spotlight Sync Panel (updates when slider changes) */}
          <div
            key={current.id}
            aria-live="polite"
            className="mt-6 border-b border-[#111C29]/12 pb-8"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="bg-electric-gradient inline-block px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                {current.spotlightTag}
              </span>
              {current.matchedTier && (
                <span className="bg-golden-gradient inline-block px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#111C29]">
                  {current.matchedTier} Tier
                </span>
              )}
            </div>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
              {current.summary}
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {current.metrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`flex flex-col justify-between ${
                    idx > 0 ? "sm:border-l sm:border-[#111C29]/15 sm:pl-6" : ""
                  }`}
                >
                  <p
                    className={`font-display font-bold tracking-tight ${
                      idx === 0
                        ? "text-4xl text-[#0755DB] sm:text-5xl"
                        : "text-2xl text-[#111C29] sm:text-3xl lg:text-4xl"
                    }`}
                  >
                    {metric.value}
                    {metric.unit && (
                      <span className="ml-1.5 text-xl sm:text-2xl">{metric.unit}</span>
                    )}
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#111C29]">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Salary Package Categories & Company Counts */}
          <div
            className="mt-6 grid grid-cols-2 gap-4 border-b border-[#111C29]/12 pb-7 sm:grid-cols-5"
            data-animate-group
          >
            {SALARY_TIERS.map((item, idx) => {
              const isMatched = current.matchedTier === item.tier;
              const isDimmed = Boolean(current.matchedTier) && !isMatched;
              return (
                <div
                  key={item.tier}
                  data-animate-item
                  className={`transition-opacity duration-200 ${
                    idx > 0 ? "sm:border-l sm:border-[#111C29]/12 sm:pl-4" : ""
                  } ${isDimmed ? "opacity-45" : "opacity-100"}`}
                >
                  <p
                    className={`font-display text-lg font-bold ${
                      isMatched ? "text-[#0755DB]" : "text-[#111C29]"
                    }`}
                  >
                    {item.tier}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#475569]">{item.companies}</p>
                </div>
              );
            })}
          </div>

          {/* CTAs & Caption */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.cgc.edu.in/placements"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-electric-gradient inline-flex min-h-12 items-center gap-2.5 px-6 py-3 text-sm font-bold text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span>Placements</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="https://www.cgc.edu.in/360-degree-training"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2.5 border border-[#0755DB] bg-white px-6 py-3 text-sm font-bold text-[#0755DB] transition-colors duration-200 hover:bg-[#0755DB] hover:text-white"
              >
                <span>360° Training</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <p className="text-xs italic text-[#475569]">Institution-reported figures.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
