import React from "react";
import Image from "next/image";
import { ACCREDITATIONS } from "@/data/cgcData";

export function AccreditationSection() {
  const primary = ACCREDITATIONS.slice(0, 3);
  const secondary = ACCREDITATIONS.slice(3);

  return (
    <section
      id="accreditations"
      aria-labelledby="accreditations-heading"
      className="relative overflow-hidden border-t border-[#111C29]/10 bg-[#F7F6F2] py-14 sm:py-20"
    >
      {/* Subtle Blue Curve & Yellow Endpoint Dot matching reference */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 120"
        fill="none"
        className="pointer-events-none absolute right-0 top-0 h-28 w-72"
      >
        <path
          d="M320 8 C 210 28, 120 72, 18 52"
          stroke="#0755DB"
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />
        <circle cx="18" cy="52" r="5" fill="#F8CD42" />
      </svg>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Top Row matching reference: "Recognised for excellence." + NAAC A+ | NBA | NIRF */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5" data-animate="fade-up">
            <h2 id="accreditations-heading" className="display-section text-[#111C29]">
              Recognised for{" "}
              <span className="relative inline-block">
                excellence.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 230 14"
                  className="mt-1 h-3 w-44 sm:w-56"
                  fill="none"
                >
                  <path
                    d="M3 10 Q 115 3 227 8"
                    stroke="#F8CD42"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </div>

          <div
            className="grid gap-6 sm:grid-cols-3 lg:col-span-7"
            data-animate-group
          >
            {primary.map((item, idx) => (
              <div
                key={item.id}
                data-animate-item
                className={`flex flex-col justify-between ${
                  idx > 0 ? "sm:border-l sm:border-[#111C29]/15 sm:pl-6" : ""
                }`}
              >
                <p className="font-display text-3xl font-bold tracking-tight text-[#111C29] sm:text-4xl">
                  {item.id === "naac" ? (
                    <>
                      NAAC <span className="text-[#0755DB]">A+</span>
                    </>
                  ) : (
                    <span className="text-[#0755DB]">{item.badgeText}</span>
                  )}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                  {item.scope}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Official Institutional Validation Badges Strip */}
        <div
          className="mt-10 grid grid-cols-2 gap-4 border-t border-[#111C29]/12 pt-8 sm:grid-cols-4 lg:grid-cols-7"
          data-animate-group
        >
          {[...primary, ...secondary].map((badge) => (
            <div
              key={badge.id}
              data-animate-item
              className="flex flex-col items-center justify-between border border-[#111C29]/10 bg-white p-4 text-center"
            >
              <Image
                src={badge.image}
                alt={badge.scope}
                width={120}
                height={60}
                className="h-12 w-auto object-contain"
              />
              <span className="mt-2.5 text-[11px] font-semibold text-[#475569]">
                {badge.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
