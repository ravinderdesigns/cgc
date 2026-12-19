"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, LogIn } from "lucide-react";
import { CGC_CONTACT, HERO_SLIDES } from "@/data/cgcData";
import { useApplicationModal } from "@/components/ModalContext";
import { SlantedBorder } from "@/components/SlantedBorder";

export function HeroSlider() {
  const { openModal: onOpenModal } = useApplicationModal();
  const [activeSlide, setActiveSlide] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const pointerStart = useRef<number | null>(null);

  const slideCount = HERO_SLIDES.length;

  const onPointerDown = (e: React.PointerEvent) => {
    pointerStart.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (pointerStart.current === null) return;
    const diff = e.clientX - pointerStart.current;
    if (diff > 45) setActiveSlide((prev) => (prev - 1 + slideCount) % slideCount);
    else if (diff < -45) setActiveSlide((prev) => (prev + 1) % slideCount);
    pointerStart.current = null;
  };

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideCount);
    }, 6000);
    return () => clearInterval(timer);
  }, [slideCount, activeSlide, reducedMotion]);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section
      id="top"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      className="relative overflow-hidden bg-[#F7F6F2] pb-10 pt-5 sm:pt-8 lg:min-h-[calc(100vh-110px)] lg:pb-16 lg:pt-12"
    >
      {/* Subtle Cobalt Blue Pathway Line Graphic */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M-40 610 C 210 530, 380 680, 650 560 C 890 450, 1080 180, 1490 95"
          stroke="#0755DB"
          strokeWidth="1.5"
          strokeOpacity="0.32"
        />
        <circle cx="1290" cy="148" r="5.5" fill="#F8CD42" />
      </svg>

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-6 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left Editorial Typography & Conversion Actions */}
        <div className="relative z-10 lg:col-span-6">
          {/* Admissions 2027 Entry Bar */}
          <div className="inline-flex flex-wrap items-center gap-2.5 border border-[#111C29]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#111C29] sm:gap-3 sm:px-3.5 sm:py-2">
            <span className="inline-flex items-center gap-1.5 text-[#0755DB]">
              <span className="h-2 w-2 rounded-full bg-[#F8CD42]" aria-hidden="true" />
              Admissions 2027 Open
            </span>
            <span className="h-3.5 w-px bg-[#111C29]/20" aria-hidden="true" />
            <a
              href={CGC_CONTACT.portalUrls.applicantLogin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#111C29] underline-offset-4 hover:text-[#0755DB] hover:underline"
            >
              <LogIn className="h-3.5 w-3.5" />
              Existing Applicant Login
            </a>
          </div>

          <h1 className="display-hero mt-4 text-[#111C29] sm:mt-6">
            The future
            <br />
            is yours to
            <br />
            <span className="relative inline-block text-[#0755DB]">
              create
              <span className="text-[#F8CD42]">.</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 220 14"
                className="mt-1 h-2.5 w-36 sm:h-3 sm:w-56"
                fill="none"
              >
                <path
                  d="M3 10 Q 110 2 217 7"
                  stroke="#F8CD42"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#475569] sm:mt-5 sm:text-lg">
            {current.caption} At Chandigarh Group of Colleges, Landran, 25 years of NAAC A+
            academic rigor meets 3,300+ patents and 10,000+ career offers.
          </p>

          {/* Primary CTAs */}
          <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenModal("apply")}
              className="bg-electric-gradient inline-flex min-h-11 items-center gap-2.5 px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 sm:min-h-12 sm:px-7 sm:py-3.5"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="h-4 w-4 text-[#F8CD42]" />
            </button>

            <a
              href="#programs"
              className="inline-flex min-h-11 items-center gap-2.5 border border-[#111C29]/25 bg-white px-6 py-3 text-sm font-bold text-[#111C29] transition-all duration-200 hover:border-[#0755DB] hover:text-[#0755DB] sm:min-h-12 sm:px-7 sm:py-3.5"
            >
              <span>Explore Programs</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Slide Navigation Controls + Animated Progress */}
          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#111C29]/12 pt-4 sm:mt-10 sm:gap-5 sm:pt-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev - 1 + slideCount) % slideCount)}
                aria-label="Previous hero slide"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#111C29]/20 bg-white text-[#111C29] transition-colors hover:border-[#0755DB] hover:text-[#0755DB]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev + 1) % slideCount)}
                aria-label="Next hero slide"
                className="bg-electric-gradient flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform hover:scale-105"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex min-w-[140px] max-w-xs flex-1 flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#111C29]">
                <span>0{activeSlide + 1} / 0{slideCount}</span>
                <span className="ml-2 truncate text-[#475569]">{current.eyebrow}</span>
              </div>
              <div className="h-1 w-full overflow-hidden bg-[#111C29]/10">
                <div
                  key={activeSlide}
                  className="hero-progress bg-electric-gradient h-full w-full"
                />
              </div>
            </div>

            <div className="flex items-center" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  aria-label={`Show slide ${idx + 1}: ${s.eyebrow}`}
                  onClick={() => setActiveSlide(idx)}
                  className="flex h-11 w-11 items-center justify-center"
                >
                  <span
                    className={`block h-2.5 transition-all duration-200 ${
                      idx === activeSlide
                        ? "bg-electric-gradient w-6"
                        : "w-2.5 bg-[#111C29]/25 hover:bg-[#0755DB]/60"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Asymmetric Cobalt-Blue Geometric & Photo Composition */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-[640px] py-3 sm:py-6">
            {/* Offset Unbroken 4-Sided Cobalt Blue Geometric Frame */}
            <div className="pointer-events-none absolute -right-2 top-0 bottom-5 left-4 sm:left-5">
              <SlantedBorder variant="left" />
            </div>

            {/* Yellow Geometric Accent Slash */}
            <div
              aria-hidden="true"
              className="clip-slant-left bg-golden-gradient pointer-events-none absolute bottom-0 left-0 z-20 h-9 w-28 sm:h-12 sm:w-40"
            />

            {/* Masked Main Photographic Frame (16:9 matches 1200x600 natively for crisp rendering) */}
            <div
              className="clip-slant-left relative aspect-[16/9] w-full overflow-hidden bg-[#E5E8EC] shadow-xl"
            >
              {HERO_SLIDES.map((slide, idx) => (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                    idx === activeSlide ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    quality={90}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    priority={idx === 0}
                    loading={idx === 0 ? "eager" : "lazy"}
                    fetchPriority={idx === 0 ? "high" : "auto"}
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#111C29]/30 via-transparent to-[#0755DB]/10" />
                </div>
              ))}
            </div>

            {/* Floating Editorial Metric Pill */}
            <div className="relative z-20 -mt-5 ml-auto mr-2 flex w-fit items-center gap-4 border border-[#111C29]/10 bg-white px-4 py-2.5 shadow-lg sm:-mt-7 sm:mr-6 sm:px-5 sm:py-3.5">
              <div>
                <p className="font-display text-lg font-bold text-[#0755DB] sm:text-2xl">NAAC A+</p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#475569] sm:text-[11px]">
                  25 Years • Landran
                </p>
              </div>
              <span className="h-7 w-px bg-[#111C29]/15 sm:h-8" aria-hidden="true" />
              <div>
                <p className="font-display text-lg font-bold text-[#111C29] sm:text-2xl">₹1.14 Cr</p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#475569] sm:text-[11px]">
                  Highest Package
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
