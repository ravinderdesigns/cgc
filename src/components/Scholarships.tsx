import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SCHOLARSHIP_LINKS } from "@/data/cgcData";
import { SlantedBorder } from "@/components/SlantedBorder";

export function Scholarships() {
  return (
    <section
      id="scholarships"
      aria-labelledby="scholarships-heading"
      className="relative overflow-hidden border-t border-[#111C29]/10 bg-[#F7F6F2] py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle Cobalt Pathway Lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 480"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M320 -10 C 370 150, 490 250, 620 270 C 780 295, 920 190, 1450 130"
          stroke="#0755DB"
          strokeWidth="1.5"
          strokeOpacity="0.4"
        />
        <path
          d="M420 490 C 560 400, 660 320, 740 255"
          stroke="#0755DB"
          strokeWidth="1.5"
          strokeOpacity="0.35"
        />
      </svg>

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Left & Center Content */}
        <div className="lg:col-span-7" data-animate="fade-up">
          <div className="grid gap-6 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <h2 id="scholarships-heading" className="display-section text-[#111C29]">
                Education
                <br />
                within
                <br />
                <span className="text-[#0755DB]">reach.</span>
              </h2>
            </div>

            <div className="sm:col-span-5 sm:pt-3">
              <div className="flex items-start gap-3">
                <span className="mt-1 h-7 w-1.5 shrink-0 -skew-x-12 bg-[#F8CD42]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-bold text-[#111C29]">
                    Scholarships &amp; Financial Aid
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    Merit-based scholarships, need-based financial support, alumni progression
                    concessions, and transparent fee options to help families focus on what
                    matters most — student growth.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Clean 4-Column Quick Action Strip matching reference */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#111C29]/12 pt-6 sm:grid-cols-4">
            {SCHOLARSHIP_LINKS.map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex min-h-12 flex-col justify-between py-1 transition-colors ${
                  idx > 0 ? "sm:border-l sm:border-[#111C29]/12 sm:pl-4" : ""
                }`}
              >
                <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#111C29] group-hover:text-[#0755DB]">
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#0755DB] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <span className="mt-1 text-xs text-[#475569]">{item.note}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Right Student Portrait with Yellow Slanted Polygon Backing & Crisp Cobalt Border */}
        <div className="relative lg:col-span-5" data-animate="mask-reveal">
          <div className="relative mx-auto max-w-[400px] pt-4">
            <div
              aria-hidden="true"
              className="clip-slant-left bg-golden-gradient pointer-events-none absolute inset-0 translate-x-2 translate-y-2"
            />
            <div className="pointer-events-none absolute -left-2 top-2 bottom-2 right-2 z-20">
              <SlantedBorder variant="left" />
            </div>
            <div className="clip-slant-left relative aspect-[10/9] overflow-hidden bg-[#E5E8EC] shadow-lg">
              <Image
                src="/assets/testimonials/aman.webp"
                alt="CGC Landran student supported by merit scholarships and financial aid"
                fill
                loading="eager"
                quality={92}
                sizes="(max-width: 1024px) 90vw, 400px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
