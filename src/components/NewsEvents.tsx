"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Calendar, Sparkles } from "lucide-react";
import { NEWS_AND_EVENTS, type NewsItem } from "@/data/cgcData";

type FilterTab = "All" | "Event" | "News";

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: "All", label: "All Updates" },
  { id: "Event", label: "Events" },
  { id: "News", label: "News" },
];

export function NewsEvents() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");

  const visibleItems: NewsItem[] =
    activeTab === "All"
      ? NEWS_AND_EVENTS
      : NEWS_AND_EVENTS.filter((item) => item.category === activeTab);

  const showSpotlightLayout = activeTab === "All" && visibleItems.length >= 4;
  const featured = visibleItems[0];
  const gridItems = showSpotlightLayout ? visibleItems.slice(1) : visibleItems;

  return (
    <section
      id="news"
      aria-labelledby="news-heading"
      className="border-t border-[#111C29]/10 bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Modern Editorial Header + Category Filter Bar */}
        <div
          className="flex flex-col justify-between gap-6 border-b border-[#111C29]/12 pb-8 lg:flex-row lg:items-end"
          data-animate="fade-up"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0755DB]">
              <span className="h-2 w-2 bg-[#F8CD42]" aria-hidden="true" />
              <span>Campus Pulse • News &amp; Events</span>
            </div>
            <h2
              id="news-heading"
              className="mt-3 font-display text-[clamp(2.15rem,4.1vw,3.75rem)] font-bold leading-[1.02] tracking-tight text-[#111C29]"
            >
              What&apos;s happening{" "}
              <span className="text-[#0755DB]">at CGC.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:shrink-0 lg:flex-nowrap">
            <div
              role="tablist"
              aria-label="Filter campus news and events"
              className="inline-flex border border-[#111C29]/12 bg-[#F7F6F2] p-1"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-11 px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${
                      isSelected
                        ? "bg-electric-gradient text-white shadow-sm"
                        : "text-[#475569] hover:text-[#0755DB]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <a
              href="https://www.cgc.edu.in/news"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 border border-[#111C29]/18 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#111C29] transition-colors hover:border-[#0755DB] hover:bg-[#0755DB] hover:text-white"
            >
              <span>All News</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Horizontal Featured Lead Story (All Updates view) */}
        {showSpotlightLayout && featured && (
          <article className="group mt-8" data-animate="mask-reveal">
            <a
              href={featured.href}
              target="_blank"
              rel="noopener noreferrer"
              className="grid overflow-hidden border border-[#0755DB]/20 bg-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0755DB] lg:grid-cols-12"
            >
              {/* Wide 3.1:1 Banner Showcase */}
              <div className="relative aspect-[3.1/1] w-full overflow-hidden bg-[#071B38] lg:col-span-7 lg:h-full lg:aspect-auto lg:min-h-[268px]">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  loading="eager"
                  quality={92}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              {/* Cinematic Blue Story Panel */}
              <div className="bg-cinematic-gradient relative flex flex-col justify-between p-6 text-white sm:p-7 lg:col-span-5">
                <div
                  aria-hidden="true"
                  className="bg-golden-gradient absolute left-0 top-0 h-1.5 w-28"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="bg-golden-gradient inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#111C29]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Featured {featured.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-white/80">
                      <Calendar className="h-3.5 w-3.5 text-[#F8CD42]" aria-hidden="true" />
                      {featured.date}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                    {featured.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                    {featured.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F8CD42]">
                    Read Full Story
                  </span>
                  <span className="bg-golden-gradient flex h-8 w-8 items-center justify-center rounded-full text-[#111C29] transition-transform duration-200 group-hover:translate-x-1">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </a>
          </article>
        )}

        {/* Balanced Story Cards Grid (3 cols on All, 2 cols on Filtered) */}
        <div
          className={`mt-6 grid gap-6 ${
            showSpotlightLayout ? "md:grid-cols-3" : "md:grid-cols-2"
          }`}
          data-animate-group
        >
          {gridItems.map((item) => (
            <article key={item.id} data-animate-item className="group flex">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full flex-col overflow-hidden border border-[#111C29]/12 bg-gradient-to-b from-white to-[#F7F6F2] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0755DB] hover:shadow-lg"
              >
                {/* Native 3.1:1 Banner Media Header */}
                <div className="relative aspect-[3.1/1] w-full overflow-hidden border-b border-[#111C29]/10 bg-[#071B38]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    quality={92}
                    sizes={
                      showSpotlightLayout
                        ? "(max-width: 768px) 100vw, 33vw"
                        : "(max-width: 768px) 100vw, 50vw"
                    }
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Crisp White Card Content */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-block px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          item.category === "Event"
                            ? "bg-golden-gradient text-[#111C29]"
                            : "bg-electric-gradient text-white"
                        }`}
                      >
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#475569]">
                        <Calendar className="h-3 w-3 text-[#0755DB]" aria-hidden="true" />
                        {item.date}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#111C29] transition-colors group-hover:text-[#0755DB]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {item.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#111C29]/10 pt-3.5 text-xs font-bold uppercase tracking-wider text-[#0755DB]">
                    <span>Read Story</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
