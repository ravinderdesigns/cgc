import React from "react";
import { GLOBAL_PARTNERSHIP_STATS } from "@/data/cgcData";
import { MAP_ORIGIN, MAP_PARTNERS, WORLD_LAND_PATH } from "@/data/worldMapData";

export function GlobalPartnerships() {
  const [ox, oy] = MAP_ORIGIN.coords;

  return (
    <section
      id="global"
      aria-labelledby="global-heading"
      className="relative overflow-hidden border-t border-[#111C29]/10 bg-white py-14 sm:py-20 lg:py-24"
    >
      {/* Sweeping Cobalt Pathway Line with Yellow Dot matching reference */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 520"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M-20 500 C 130 430, 310 355, 445 252"
          stroke="#0755DB"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
        <circle cx="445" cy="252" r="5.5" fill="#F8CD42" />
      </svg>

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Headline */}
          <div className="lg:col-span-4" data-animate="fade-up">
            <h2 id="global-heading" className="display-section text-[#111C29]">
              Go
              <br />
              beyond
              <br />
              borders<span className="text-[#F8CD42]">.</span>
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-[#475569]">
              Shaping careers through global academic collaborations, semester exchange pathways,
              and international exposure across 24+ countries.
            </p>
          </div>

          {/* Right Geographically Accurate Natural Earth Vector Map + Verified Partner Arcs */}
          <div className="lg:col-span-8">
            <div className="relative mx-auto w-full max-w-3xl">
              <svg
                viewBox="0 0 920 440"
                role="img"
                aria-label="World map illustrating CGC Landran global academic partnerships connecting India with USA, Europe, Argentina, Malaysia, and Australia"
                className="h-auto w-full"
                fill="none"
              >
                {/* Accurate Natural Earth Land Outlines */}
                <path d={WORLD_LAND_PATH} fill="#DDE3EA" />

                {/* Animated Global Connection Arcs from CGC Landran, India */}
                <g stroke="#0755DB" strokeWidth="1.75" strokeLinecap="round" data-draw-group>
                  {MAP_PARTNERS.map((partner) => (
                    <path
                      key={partner.id}
                      d={`M${ox} ${oy} Q ${partner.ctrl[0]} ${partner.ctrl[1]} ${partner.coords[0]} ${partner.coords[1]}`}
                    />
                  ))}
                </g>

                {/* Verified Partner Nodes with Crisp White Halo */}
                {MAP_PARTNERS.map((partner) => (
                  <g key={partner.id}>
                    <title>{partner.label}</title>
                    <circle
                      cx={partner.coords[0]}
                      cy={partner.coords[1]}
                      r="7"
                      fill="#FFFFFF"
                    />
                    <circle
                      cx={partner.coords[0]}
                      cy={partner.coords[1]}
                      r="4.5"
                      fill="#0755DB"
                    />
                  </g>
                ))}

                {/* Origin Node: CGC Landran, Mohali, India */}
                <g>
                  <title>{MAP_ORIGIN.label}</title>
                  <circle cx={ox} cy={oy} r="12" fill="#0755DB" fillOpacity="0.18" />
                  <circle cx={ox} cy={oy} r="7.5" fill="#FFFFFF" />
                  <circle cx={ox} cy={oy} r="5.5" fill="#0755DB" />
                  <circle cx={ox} cy={oy} r="2.2" fill="#F8CD42" />
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom Stats Row matching reference */}
        <div
          className="mt-10 grid items-center gap-6 border-t border-[#111C29]/12 pt-8 sm:grid-cols-2 lg:grid-cols-5"
          data-animate-group
        >
          <div className="lg:col-span-1">
            <p className="font-display text-base font-bold text-[#111C29]">
              Global
              <br />
              Partnerships
            </p>
          </div>
          {GLOBAL_PARTNERSHIP_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              data-animate-item
              className={idx > 0 ? "lg:border-l lg:border-[#111C29]/12 lg:pl-6" : ""}
            >
              <p className="font-display text-3xl font-bold text-[#0755DB] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[#111C29] sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
