import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CGC_CONTACT } from "@/data/cgcData";

export function VirtualTour() {
  return (
    <section
      id="virtual-tour"
      aria-labelledby="virtual-tour-heading"
      className="relative overflow-hidden bg-[#111C29] text-white"
    >
      <div className="relative min-h-[420px] w-full sm:min-h-[500px] lg:min-h-[560px]">
        <div
          data-parallax="30"
          className="absolute inset-0 scale-105"
        >
          <Image
            src="/assets/campus/virtual_tour.webp"
            alt="Panoramic view of Chandigarh Group of Colleges, Landran campus"
            fill
            quality={92}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Editorial Left Vignette for Crisp Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#111C29]/90 via-[#111C29]/45 to-[#111C29]/30"
        />

        <div className="relative mx-auto flex min-h-[420px] max-w-[1440px] flex-col justify-between px-4 py-14 sm:min-h-[500px] sm:px-6 lg:min-h-[560px] lg:px-10 lg:py-20">
          <div className="max-w-lg" data-animate="fade-up">
            <h2 id="virtual-tour-heading" className="display-section text-white">
              Step
              <br />
              inside.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
              Explore our classrooms, labs, hostels, and green campus spaces — anytime, from
              anywhere with an immersive 360° virtual experience.
            </p>
            <a
              href={CGC_CONTACT.portalUrls.virtualTour}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-golden-gradient mt-7 inline-flex min-h-12 items-center gap-2.5 px-6 py-3.5 text-sm font-bold text-[#111C29] shadow-lg transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>360° Virtual Campus Tour</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Bottom-Right 360° Viewfinder Badge matching reference */}
          <div className="mt-8 self-end">
            <a
              href={CGC_CONTACT.portalUrls.virtualTour}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex flex-col items-center text-center text-white"
            >
              <span className="relative flex items-center justify-center px-4 py-2 font-display text-lg font-bold tracking-wider">
                <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l-2 border-t-2 border-white" />
                <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r-2 border-t-2 border-white" />
                <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 border-white" />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b-2 border-r-2 border-white" />
                360°
              </span>
              <span className="mt-1.5 text-xs font-medium text-white/85 group-hover:text-[#F8CD42]">
                Drag to explore
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
