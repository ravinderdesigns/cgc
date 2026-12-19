"use client";

import React from "react";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { CGC_CONTACT } from "@/data/cgcData";
import { useApplicationModal } from "@/components/ModalContext";

export function AdmissionCTA() {
  const { openModal: onOpenModal } = useApplicationModal();
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-cinematic-gradient relative overflow-hidden py-14 text-white sm:py-16 lg:py-20"
    >
      {/* Subtle Decorative Pathway Curve */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M520 250 C 600 120, 740 80, 960 -10"
          stroke="#FFFFFF"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-10">
        <div data-animate="fade-up">
          <h2 id="final-cta-heading" className="display-section text-white">
            Your next chapter
            <br />
            <span className="relative inline-block">
              starts here.
              <svg
                aria-hidden="true"
                viewBox="0 0 260 14"
                className="mt-1.5 h-3 w-48 sm:w-64"
                fill="none"
              >
                <path
                  d="M3 10 Q 130 2 257 8"
                  stroke="#F8CD42"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onOpenModal("apply")}
            className="bg-golden-gradient inline-flex min-h-12 items-center gap-2.5 px-7 py-3.5 text-sm font-bold text-[#111C29] shadow-lg transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span>Apply Now</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <a
            href={CGC_CONTACT.portalUrls.contactUs}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2.5 border border-white/60 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-colors duration-200 hover:border-[#F8CD42] hover:text-[#F8CD42]"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Talk to a Counsellor</span>
          </a>
        </div>
      </div>
    </section>
  );
}
