import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { RISE_STATS } from "@/data/cgcData";

export function ResearchSection() {
  return (
    <section
      id="rise"
      aria-labelledby="rise-heading"
      className="bg-cinematic-gradient relative overflow-hidden pt-16 text-white sm:pt-20 lg:pt-24"
    >
      {/* Massive Outlined Kinetic RISE Typography Behind Transparent Student Cutout */}
      <div
        data-parallax="28"
        aria-hidden="true"
        className="outline-display pointer-events-none absolute left-[24%] top-2 select-none font-display text-[10rem] font-bold leading-none tracking-tight sm:text-[16rem] lg:text-[22rem]"
      >
        RISE
      </div>

      <div className="relative mx-auto grid max-w-[1440px] items-end gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Left Editorial Narrative & CTA */}
        <div className="relative z-10 pb-12 sm:pb-16 lg:col-span-4 lg:pb-24" data-animate="fade-up">
          <h2 id="rise-heading" className="display-section text-white">
            Ideas
            <br />
            become
            <br />
            <span className="relative inline-block">
              impact
              <span className="text-[#F8CD42]">.</span>
            </span>
          </h2>

          <p className="mt-6 text-sm font-bold uppercase tracking-wider text-[#FFE899]">
            Research &amp; Innovation at CGC
          </p>
          <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-white/85 sm:text-base">
            RISE — a thriving ecosystem that turns curiosity into cutting-edge research,
            patents, start-ups and real-world solutions.
          </p>

          <a
            href="https://www.cgc.edu.in/research"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-7 inline-flex min-h-11 items-center gap-3 border-b-2 border-[#F8CD42] pb-2 text-sm font-bold text-white transition-colors hover:text-[#F8CD42]"
          >
            <span>Explore RISE</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Center Transparent Cutout Student Robotics Group Layered Over RISE Outline */}
        <div className="relative z-10 self-end lg:col-span-5" data-animate="mask-reveal">
          <div className="relative mx-auto w-full max-w-[680px]">
            <Image
              src="/assets/rise/rise_students.webp"
              alt="Students collaborating on a robotics prototype in front of CGC RISE innovation typography"
              width={1200}
              height={675}
              quality={92}
              sizes="(max-width: 1024px) 100vw, 44vw"
              className="h-auto w-full object-contain drop-shadow-[0_18px_36px_rgba(3,45,130,0.4)]"
            />
          </div>
        </div>

        {/* Right Vertical Column of Research Metrics */}
        <div className="relative z-10 pb-12 sm:pb-16 lg:col-span-3 lg:pb-24" data-animate-group>
          <div className="space-y-4">
            {RISE_STATS.map((stat) => (
              <div
                key={stat.label}
                data-animate-item
                className="border-l-2 border-white/35 py-1 pl-5"
              >
                <p
                  data-counter={stat.value}
                  data-prefix={stat.prefix ?? ""}
                  data-suffix={stat.suffix}
                  className="font-display text-3xl font-bold leading-none text-white sm:text-4xl"
                >
                  {stat.prefix ?? ""}
                  {stat.value.toLocaleString("en-IN")}
                  {stat.suffix}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-white/80">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
