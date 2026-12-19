"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { PROGRAM_CATEGORIES, ProgramLevel } from "@/data/cgcData";
import { SlantedBorder } from "@/components/SlantedBorder";

const LEVEL_FILTERS: Array<"All" | ProgramLevel> = ["All", "UG", "PG", "Lateral Entry"];

export function ProgramFinder() {
  const [selectedId, setSelectedId] = useState(PROGRAM_CATEGORIES[0].id);
  const [levelFilter, setLevelFilter] = useState<"All" | ProgramLevel>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const activeCategory = useMemo(
    () => PROGRAM_CATEGORIES.find((c) => c.id === selectedId) ?? PROGRAM_CATEGORIES[0],
    [selectedId]
  );

  // When searching across all categories, show unified results; otherwise show selected category courses
  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return PROGRAM_CATEGORIES.flatMap((cat) =>
        cat.courses
          .filter(
            (course) =>
              (levelFilter === "All" || course.level === levelFilter) &&
              (course.name.toLowerCase().includes(q) || cat.title.toLowerCase().includes(q))
          )
          .map((course) => ({ ...course, categoryTitle: cat.title }))
      );
    }

    return activeCategory.courses
      .filter((course) => levelFilter === "All" || course.level === levelFilter)
      .map((course) => ({ ...course, categoryTitle: activeCategory.title }));
  }, [activeCategory, levelFilter, searchQuery]);

  return (
    <section
      id="programs"
      aria-labelledby="programs-heading"
      className="relative border-t border-[#111C29]/10 bg-[#F7F6F2] py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header Row */}
        <div className="grid items-end gap-6 lg:grid-cols-12" data-animate="fade-up">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0755DB]">
              <span className="h-2 w-2 bg-[#F8CD42]" aria-hidden="true" />
              <span>Academic Programs • 8 Disciplines</span>
            </span>
            <h2 id="programs-heading" className="display-section mt-3 text-[#111C29]">
              Programs built for{" "}
              <span className="text-[#0755DB]">future leadership.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#475569]">
              Curricula aligned with contemporary professional ecosystems across undergraduate,
              postgraduate, and lateral-entry pathways.
            </p>
          </div>
        </div>

        {/* Search & Level Filter Controls */}
        <div className="mt-8 flex flex-col gap-4 border-y border-[#111C29]/12 py-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0755DB]" />
            <label htmlFor="program-search" className="sr-only">
              Search courses by keyword
            </label>
            <input
              id="program-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search B.Tech AI, MBA, B.Pharm, Hotel Management..."
              className="min-h-11 w-full border border-[#111C29]/20 bg-white pl-10 pr-4 text-sm text-[#111C29] placeholder:text-[#475569]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Degree level filter">
            {LEVEL_FILTERS.map((level) => {
              const active = levelFilter === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setLevelFilter(level)}
                  aria-pressed={active}
                  className={`min-h-11 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${
                    active
                      ? "bg-[#111C29] text-white"
                      : "border border-[#111C29]/15 bg-white text-[#111C29] hover:border-[#0755DB] hover:text-[#0755DB]"
                  }`}
                >
                  {level}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Split Layout: Category Tabs + Course List on Left, Sticky Editorial Image on Right */}
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          {/* Left 7 Cols: 8 Category Selector + Filtered Courses */}
          <div className="lg:col-span-7">
            <div
              className="grid grid-cols-2 gap-2 sm:grid-cols-4"
              role="tablist"
              aria-label="Academic program categories"
            >
              {PROGRAM_CATEGORIES.map((cat, idx) => {
                const isSelected = cat.id === activeCategory.id && !searchQuery.trim();
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedId(cat.id);
                    }}
                    className={`group relative flex min-h-14 flex-col justify-between border p-3 text-left transition-all duration-200 ${
                      isSelected
                        ? "bg-electric-gradient border-[#0755DB] text-white shadow-md"
                        : "border-[#0755DB]/18 bg-gradient-to-br from-white via-[#F6F9FF] to-[#E9F0FE] text-[#111C29] hover:border-[#0755DB] hover:from-[#F2F7FF] hover:to-[#DCE8FE]"
                    }`}
                  >
                    <span
                      className={`text-[10px] font-bold uppercase tracking-widest ${
                        isSelected ? "text-[#FFE899]" : "text-[#475569]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="mt-1 text-xs font-bold leading-tight sm:text-sm">
                      {cat.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Course Directory */}
            <div className="mt-6 border border-[#111C29]/12 bg-white p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#111C29]/10 pb-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#111C29]">
                    {searchQuery.trim()
                      ? `Search Results (${filteredCourses.length})`
                      : activeCategory.title}
                  </h3>
                  {!searchQuery.trim() && (
                    <p className="mt-1 text-sm text-[#475569]">{activeCategory.tagline}</p>
                  )}
                </div>
                {!searchQuery.trim() && (
                  <a
                    href={activeCategory.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#0755DB] hover:underline"
                  >
                    Explore Discipline <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>

              {filteredCourses.length > 0 ? (
                <ul className="mt-4 divide-y divide-[#111C29]/10">
                  {filteredCourses.map((course) => (
                    <li key={`${course.categoryTitle}-${course.name}-${course.level}`}>
                      <a
                        href={course.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-h-12 items-center justify-between gap-4 py-3 text-sm font-medium text-[#111C29] transition-colors hover:text-[#0755DB]"
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-block bg-[#F7F6F2] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0755DB]">
                            {course.level}
                          </span>
                          <span className="font-semibold">{course.name}</span>
                          {searchQuery.trim() && (
                            <span className="text-xs text-[#475569]">
                              • {course.categoryTitle}
                            </span>
                          )}
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#475569] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#0755DB]" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="py-8 text-center">
                  <p className="text-sm text-[#475569]">
                    No courses match this filter combination. Switch to &ldquo;All&rdquo; to view all
                    available tracks.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setLevelFilter("All");
                      setSearchQuery("");
                    }}
                    className="mt-3 min-h-11 bg-[#0755DB] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right 5 Cols: Sticky Editorial Preview (2:1 matches 421x208 course photos natively without blur) */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="relative bg-white border border-[#111C29]/12 p-4 sm:p-5 shadow-md">
              <div className="relative">
                <div className="pointer-events-none absolute -left-2 top-2 -bottom-2 right-2">
                  <SlantedBorder variant="right" />
                </div>
                <div className="clip-slant-right relative aspect-[2/1] w-full overflow-hidden bg-[#E5E8EC]">
                  <Image
                    key={activeCategory.id}
                    src={activeCategory.image}
                    alt={activeCategory.imageAlt}
                    fill
                    quality={92}
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              <div className="mt-6 bg-[#111C29] p-5 sm:p-6 text-white">
                <div className="flex items-center justify-between gap-3">
                  <span className="bg-golden-gradient inline-block px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#111C29]">
                    {activeCategory.courses.length} Tracks
                  </span>
                  <a
                    href={activeCategory.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#F8CD42] hover:underline"
                  >
                    Discipline Overview <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
                <h4 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                  {activeCategory.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {activeCategory.tagline}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeCategory.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-medium text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
