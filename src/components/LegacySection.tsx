import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CGC_CONTACT } from "@/data/cgcData";
import { SlantedBorder } from "@/components/SlantedBorder";

export function LegacySection() {
  return (
    <section
      id="legacy"
      aria-labelledby="legacy-heading"
      className="relative overflow-hidden border-t border-[#111C29]/10 bg-white py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left Modern Bento Showcase: 25-Year Milestone + Practical Learning + Campus Aerial */}
        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 gap-4">
            {/* Top-Left: Crisp Vector/Typographic 25 Years Milestone Card */}
            <div
              data-animate="fade-up"
              className="bg-cinematic-gradient relative col-span-12 flex flex-col justify-between overflow-hidden p-5 text-white shadow-lg sm:col-span-5 sm:p-6"
            >
              <div
                aria-hidden="true"
                className="bg-golden-gradient absolute left-0 top-0 h-1.5 w-24"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 -right-6 h-28 w-28 rounded-full"
                style={{ background: "radial-gradient(circle, rgba(255,255,255,0.14) 0%, transparent 70%)" }}
              />

              <div className="relative flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F8CD42]">
                  Est. 2001
                </span>
                <span className="border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/90">
                  2001 – 2026
                </span>
              </div>

              <div className="relative my-4 flex items-baseline gap-2.5 sm:my-0">
                <span className="font-display text-6xl font-bold leading-none tracking-tight text-white sm:text-7xl">
                  25
                </span>
                <div className="leading-tight">
                  <span className="block font-display text-sm font-bold uppercase tracking-[0.14em] text-[#F8CD42]">
                    Years
                  </span>
                  <span className="block text-[11px] font-medium text-white/80">
                    of Excellence
                  </span>
                </div>
              </div>

              <p className="relative border-t border-white/15 pt-3 text-xs font-medium leading-snug text-white/85">
                Silver Jubilee of Trust &amp; Academic Distinction
              </p>
            </div>

            {/* Top-Right: Mentorship & Innovation Lab Photo (2:1 Native Aspect) */}
            <div className="relative col-span-12 sm:col-span-7">
              <div
                data-animate="mask-reveal"
                className="relative aspect-[2/1] h-full w-full overflow-hidden border border-[#0755DB]/25 bg-[#E5E8EC] shadow-md"
              >
                <Image
                  src="/assets/hero/abt3.webp"
                  alt="Faculty mentoring student in modern Apple computer lab at CGC Landran"
                  fill
                  quality={92}
                  sizes="(max-width: 1024px) 100vw, 28vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Bottom Full-Width Row: Iconic CGC Landran Campus Panorama with Slanted Accent */}
            <div className="relative col-span-12 pt-1">
              <div className="relative py-2 pr-2">
                <div className="pointer-events-none absolute -top-0.5 bottom-3 left-3 right-0">
                  <SlantedBorder variant="subtle" />
                </div>
                <div
                  aria-hidden="true"
                  className="clip-slant-left bg-golden-gradient pointer-events-none absolute bottom-0 left-0 z-20 h-7 w-28"
                />
                <div
                  data-animate="mask-reveal"
                  className="clip-slant-subtle relative aspect-[2/1] w-full overflow-hidden bg-[#E5E8EC] shadow-xl"
                >
                  <Image
                    src="/assets/campus/spaces.webp"
                    alt="Aerial view of Chandigarh Group of Colleges Landran campus in Mohali, Punjab"
                    fill
                    quality={92}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Institutional Storytelling */}
        <div className="lg:col-span-6 lg:pl-6" data-animate="fade-up">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0755DB]">
            <span className="h-2 w-2 bg-[#F8CD42]" aria-hidden="true" />
            <span>Established in 2001 • Silver Jubilee Legacy</span>
          </div>

          <h2 id="legacy-heading" className="display-section mt-4 text-[#111C29]">
            25 years of an{" "}
            <span className="text-[#0755DB]">enduring legacy.</span>
          </h2>

          <p className="mt-5 text-lg font-medium leading-snug text-[#111C29]">
            A definitive benchmark of academic excellence and research distinction in Mohali,
            Punjab.
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#475569]">
            CGC Landran exemplifies sustained institutional growth through academic rigor,
            research-driven innovation, global collaborations, strong industry partnerships, and
            a distinguished placement record—collectively defining a legacy of excellence we
            continue to advance.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#111C29]/12 py-5">
            <div>
              <p className="font-display text-2xl font-bold text-[#111C29] sm:text-3xl">2001</p>
              <p className="mt-1 text-xs font-medium text-[#475569]">Founded in Landran</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#0755DB] sm:text-3xl">50+</p>
              <p className="mt-1 text-xs font-medium text-[#475569]">Academic Programs</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#111C29] sm:text-3xl">6</p>
              <p className="mt-1 text-xs font-medium text-[#475569]">Specialized Colleges</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={CGC_CONTACT.portalUrls.overview}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 bg-[#111C29] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#0755DB]"
            >
              <span>Read Institutional Story</span>
              <ArrowUpRight className="h-4 w-4 text-[#F8CD42]" />
            </a>
            <a
              href="https://www.cgc.edu.in/leadershipteam"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#0755DB] underline-offset-4 hover:underline"
            >
              Meet Leadership Team <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
